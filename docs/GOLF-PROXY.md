# Golf-course proxy (Codex #12) — prepared, not deployed

The Scorius app searches GolfCourseAPI directly, with the API key compiled into
the binary (`Shared/GolfCourseAPI.swift` in the app repo). Anyone can extract it
and spend the quota. `workers/golf/` is a small Cloudflare Worker that holds the
key as a secret instead.

**Status: code only.** Nothing is deployed and the key is unchanged. Each step
below needs Tom's OK.

## What it does

`GET https://scorius.app/api/golf/search?q=<name>` →
GolfCourseAPI's own `/v1/search` JSON, unchanged, so the app keeps its decoder.

- **Cache:** the Cache API (edge), keyed by the normalized query (trimmed,
  whitespace collapsed, lower-case), 30 days. Only `200` JSON is cached. A
  cached answer doesn't count against the limit.
- **Limit:** Workers Rate Limiting binding `GOLF_LIMITER`, 20 upstream searches
  a minute per device. The key is the app's random per-install id
  (`X-Scorius-Device`, a UUID), or the IP when that header is missing or
  malformed.
- **Validation:** 2–80 characters, `GET` only; errors are short JSON
  (`bad_query`, `rate_limited`, `upstream_error`, …) and never cached.
- The upstream's error details are not passed through.

Pure parts in `src/logic.ts`, tested by:

```bash
node --import tsx --test workers/golf/test/logic.test.ts
```

## Switching over (in this order)

1. `npx wrangler deploy --config workers/golf/wrangler.toml`, then
   `npx wrangler secret put GOLF_API_KEY --config workers/golf/wrangler.toml`
   (the **current** key at first). Check one search with `curl`.
2. App version N: `GolfCourseAPI` uses `https://scorius.app/api/golf/search?q=`,
   sends `X-Scorius-Device` (a UUID kept in UserDefaults), and no
   `Authorization` header. The key is deleted from the source.
3. Once version N is the one most people use, **rotate the key** in
   GolfCourseAPI and update the secret. Older app versions stop finding courses
   then. That is the price of the leaked key, so wait for adoption first.

Disc golf (`DiscGolfAPI`) is free and keyless, and its attribution string stays
as it is. It doesn't need the proxy.

## Not covered (deliberately)

- No App Attest / DeviceCheck: the per-device id can be faked, so the IP limit
  and the cache are the real protection. Add App Attest only if abuse shows up.
- The course-detail data comes inside the search answer, so there is no second
  endpoint.
