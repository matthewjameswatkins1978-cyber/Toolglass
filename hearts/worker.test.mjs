import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { test } from 'node:test';
import worker from './worker.mjs';

const origin = 'https://toolglass.example';
const a = '38a24db1-7bf2-4b1b-8120-a73d6ded3984';
const b = 'ebe7834d-60db-4023-beda-2dd9cd59c785';
const path = '/v1/hearts/articles/example';

function fixture() {
  const db = new DatabaseSync(':memory:');
  db.exec(readFileSync(new URL('./schema.sql', import.meta.url), 'utf8'));
  db.exec("INSERT INTO heart_articles(article) VALUES ('articles/example'), ('reviews/example')");
  const keys = [];
  const env = {
    ALLOWED_ORIGIN: origin,
    HEARTS_SECRET: 'test secret not for deployment',
    HEART_LIMIT: { limit: async ({ key }) => { keys.push(key); return { success: true }; } },
    HEARTS: {
      prepare(sql) {
        return { bind: (...bound) => ({
          query(mode) {
            // node:sqlite uses a parameter object for SQLite's numbered tokens.
            const params = Object.fromEntries(bound.map((v, i) => ['?' + (i + 1), v]));
            return db.prepare(sql)[mode](params);
          },
          async first() { return this.query('get'); },
        }) };
      },
      async batch([write, read]) {
        db.exec('BEGIN');
        try {
          const receipt = write.query('run');
          const results = read.query('all');
          db.exec('COMMIT');
          return [receipt, { results }];
        } catch (error) {
          db.exec('ROLLBACK');
          throw error;
        }
      },
    },
  };
  const send = (method, id, url = path, headers = {}) => worker.fetch(
    new Request('https://api.example' + url, {
      method, headers: {
        Origin: origin, 'CF-Connecting-IP': '192.0.2.44', ...(id && { 'X-Toolglass-Browser': id }), ...headers,
      },
    }), env);
  return { db, env, send, keys };
}

async function expect(res, status, body) {
  assert.equal(res.status, status);
  assert.deepEqual(await res.json(), body);
}
test('separate browsers share one authoritative count; replay and unlike are idempotent', async () => {
  const { send, db, keys } = fixture();
  await expect(await send('GET'), 200, { total: 0 });
  const results = await Promise.all([send('PUT', a), send('PUT', b), send('PUT', a)]);
  const writes = await Promise.all(results.map(r => r.json()));
  assert(writes.every(x => x.liked));
  assert(writes.some(x => x.total === 2));
  await expect(await send('GET'), 200, { total: 2 });
  await expect(await send('DELETE', a), 200, { total: 1, liked: false });
  await expect(await send('DELETE', a), 200, { total: 1, liked: false });
  await expect(await send('GET', b), 200, { total: 1, liked: true });
  await expect(await send('PUT', b, '/v1/hearts/reviews/example'), 200, { total: 1, liked: true });
  const tokens = db.prepare('SELECT browser FROM article_hearts').all().map(x => x.browser);
  assert.equal(new Set(tokens).size, 2, 'same browser gives different digests per article');
  assert(tokens.every(x => /^[a-f\d]{64}$/.test(x)));
  assert(keys.every(x => /^[a-f\d]{64}$/.test(x)));
});

test('denies undeclared IDs, wrong origins and methods, missing keys and rate-limit override', async () => {
  const { send, env, db } = fixture();
  await expect(await send('PUT', a, '/v1/hearts/articles/unknown'), 404, { error: 'Not found' });
  await expect(await send('GET', undefined, path, { Origin: 'https://different.example' }), 403, { error: 'Origin not allowed' });
  await expect(await send('POST', a), 405, { error: 'Method not allowed' });
  await expect(await send('PUT'), 400, { error: 'Invalid browser key' });
  await expect(await send('PUT', 'not-a-uuid'), 400, { error: 'Invalid browser key' });
  await expect(await send('GET', undefined, path + '?anything=1'), 404, { error: 'Not found' });
  env.HEART_LIMIT.limit = async () => ({ success: false });
  await expect(await send('PUT', a), 429, { error: 'Try again shortly' });
  env.HEART_LIMIT = null;
  await expect(await send('PUT', a), 503, { error: 'Hearts unavailable' });
  assert.equal(db.prepare('SELECT count(*) AS n FROM article_hearts').get().n, 0);
});

test('cross-origin preflight is read-only and private totals are not cached', async () => {
  const { send, keys } = fixture();
  const preflight = await send('OPTIONS');
  assert.equal(preflight.status, 204);
  assert.equal(preflight.headers.get('Access-Control-Allow-Origin'), origin);
  assert.equal(preflight.headers.get('Access-Control-Allow-Headers'), 'X-Toolglass-Browser');
  assert.equal(keys.length, 0);
  const get = await send('GET', a);
  assert.equal(get.headers.get('Cache-Control'), 'no-store');
  assert.equal(get.headers.get('Vary'), 'Origin');
});

test('accepts a zero-byte ingress stream but rejects actual payload', async () => {
  const { send, env } = fixture();
  const raw = (method, body) => worker.fetch(new Request('https://api.example' + path, {
    method, body, duplex: 'half',
    headers: { Origin: origin, 'CF-Connecting-IP': '192.0.2.44', 'X-Toolglass-Browser': a },
  }), env);
  await expect(await raw('PUT', new ReadableStream({ start(c) { c.close(); } })), 200, { total: 1, liked: true });
  await expect(await raw('DELETE', new ReadableStream({ start(c) { c.enqueue(new Uint8Array()); c.close(); } })), 200, { total: 0, liked: false });
  await expect(await raw('PUT', 'nope'), 400, { error: 'Unexpected request body' });
  await expect(await send('GET'), 200, { total: 0 });
});
