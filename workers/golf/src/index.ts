// Scorius golf-course proxy — see wrangler.toml and docs/GOLF-PROXY.md.
//
//   GET /api/golf/search?q=<course name>
//
// Answers with GolfCourseAPI's own search JSON (the app's decoder stays as it
// is; only the base URL and the missing key change), from the edge cache when
// it can, otherwise from upstream with the secret key, cached for 30 days.

import {
  CACHE_SECONDS,
  cacheKey,
  clientKey,
  isCacheable,
  jsonError,
  normalizeQuery,
  upstreamURL,
} from './logic';

interface Env {
  GOLF_API_KEY: string;
  GOLF_LIMITER: { limit(options: { key: string }): Promise<{ success: boolean }> };
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname !== '/api/golf/search') return jsonError(404, 'not_found');
    if (request.method !== 'GET') return jsonError(405, 'method_not_allowed');

    const query = normalizeQuery(url.searchParams.get('q'));
    if (!query) return jsonError(400, 'bad_query');

    // Cached answers cost the upstream nothing, so they don't count.
    const cache = caches.default;
    const key = new Request(cacheKey(query));
    const cached = await cache.match(key);
    if (cached) return cached;

    const { success } = await env.GOLF_LIMITER.limit({ key: clientKey(request.headers) });
    if (!success) return jsonError(429, 'rate_limited');
    if (!env.GOLF_API_KEY) return jsonError(503, 'not_configured');

    let upstream: Response;
    try {
      upstream = await fetch(upstreamURL(query), {
        headers: { authorization: `Key ${env.GOLF_API_KEY}`, accept: 'application/json' },
      });
    } catch {
      return jsonError(502, 'upstream_unreachable');
    }
    if (!isCacheable(upstream.status, upstream.headers.get('content-type'))) {
      // Don't leak upstream details; the app shows its own error.
      return jsonError(upstream.status === 429 ? 503 : 502, 'upstream_error');
    }

    const response = new Response(upstream.body, {
      status: 200,
      headers: {
        'content-type': 'application/json',
        'cache-control': `public, max-age=${CACHE_SECONDS}`,
      },
    });
    ctx.waitUntil(cache.put(key, response.clone()));
    return response;
  },
};
