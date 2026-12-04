// Pure parts of the golf proxy (src/logic.ts). Run from the repo root:
//   node --import tsx --test workers/golf/test/logic.test.ts

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cacheKey, clientKey, isCacheable, normalizeQuery, upstreamURL, MAX_QUERY } from '../src/logic';

test('normalizes the query into one cache identity', () => {
  assert.equal(normalizeQuery('  Golf   Club  KARLŠTEJN '), 'golf club karlštejn');
  assert.equal(normalizeQuery('Karlštejn'), normalizeQuery('karlštejn'));
});

test('refuses empty, tiny and huge queries', () => {
  assert.equal(normalizeQuery(null), null);
  assert.equal(normalizeQuery('   '), null);
  assert.equal(normalizeQuery('a'), null);
  assert.equal(normalizeQuery('x'.repeat(MAX_QUERY + 1)), null);
});

test('encodes the query in the cache key and the upstream URL', () => {
  assert.equal(cacheKey('a&b'), 'https://golf-cache.scorius.internal/search?q=a%26b');
  assert.equal(upstreamURL('pebble beach'),
    'https://api.golfcourseapi.com/v1/search?search_query=pebble%20beach');
});

test('limits by device id, falling back to the IP', () => {
  const id = '3F2504E0-4F89-11D3-9A0C-0305E82C3301';
  assert.equal(clientKey(new Headers({ 'x-scorius-device': id, 'cf-connecting-ip': '1.2.3.4' })),
    `d:${id.toLowerCase()}`);
  assert.equal(clientKey(new Headers({ 'x-scorius-device': 'nope', 'cf-connecting-ip': '1.2.3.4' })),
    'ip:1.2.3.4');
  assert.equal(clientKey(new Headers()), 'ip:unknown');
});

test('caches only successful JSON', () => {
  assert.equal(isCacheable(200, 'application/json; charset=utf-8'), true);
  assert.equal(isCacheable(200, 'text/html'), false);
  assert.equal(isCacheable(401, 'application/json'), false);
});
