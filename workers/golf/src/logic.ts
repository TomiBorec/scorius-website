// Pure parts of the golf proxy — no Workers globals, so node:test can run them
// (workers/golf/test/logic.test.ts).

export const UPSTREAM = 'https://api.golfcourseapi.com/v1/search';
/** 30 days: course data changes rarely, and every hit saved is quota saved. */
export const CACHE_SECONDS = 60 * 60 * 24 * 30;
export const MIN_QUERY = 2;
export const MAX_QUERY = 80;

/**
 * The cache identity of a search: trimmed, whitespace collapsed, lower-cased
 * (the upstream search is case-insensitive). `null` when it's too short or too
 * long to be a real course name.
 */
export function normalizeQuery(raw: string | null): string | null {
  if (raw == null) return null;
  const q = raw.normalize('NFC').trim().replace(/\s+/g, ' ').toLowerCase();
  if (q.length < MIN_QUERY || q.length > MAX_QUERY) return null;
  return q;
}

/** Synthetic URL the Cache API keys the answer by. */
export function cacheKey(query: string): string {
  return `https://golf-cache.scorius.internal/search?q=${encodeURIComponent(query)}`;
}

export function upstreamURL(query: string): string {
  return `${UPSTREAM}?search_query=${encodeURIComponent(query)}`;
}

/**
 * Who the limit counts against: the app's per-install id when it looks like a
 * UUID, otherwise the caller's IP. Prefixed so the two can't collide.
 */
export function clientKey(headers: Headers): string {
  const device = headers.get('x-scorius-device')?.trim().toLowerCase() ?? '';
  if (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(device)) {
    return `d:${device}`;
  }
  return `ip:${headers.get('cf-connecting-ip') ?? 'unknown'}`;
}

/** Only successful JSON answers are cached; errors pass through uncached. */
export function isCacheable(status: number, contentType: string | null): boolean {
  return status === 200 && (contentType ?? '').includes('application/json');
}

export function jsonError(status: number, error: string): Response {
  return new Response(JSON.stringify({ error }), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  });
}
