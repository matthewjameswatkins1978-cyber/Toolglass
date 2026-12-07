const articlePath = /^\/v1\/hearts\/(articles|reviews|radar)\/([a-z0-9](?:[a-z0-9-]{0,126}[a-z0-9])?)$/;
const browserId = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const encoder = new TextEncoder();
const read = `SELECT total, EXISTS (
  SELECT 1 FROM article_hearts WHERE article = ?1 AND browser = ?2
) AS liked FROM heart_articles WHERE article = ?1`;
const add = `INSERT OR IGNORE INTO article_hearts(article, browser)
SELECT article, ?2 FROM heart_articles WHERE article = ?1`;
const remove = 'DELETE FROM article_hearts WHERE article = ?1 AND browser = ?2';

async function hashedKey(key, label, value) {
  const signature = await crypto.subtle.sign('HMAC', key, encoder.encode(label + '\0' + value));
  return Array.from(new Uint8Array(signature), b => b.toString(16).padStart(2, '0')).join('');
}

// Cloudflare can represent a bodyless PUT/DELETE as an empty stream.
async function hasPayload(request) {
  if (request.body === null) return false;
  const reader = request.body.getReader();
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) return false;
      if (value.byteLength > 0) {
        void reader.cancel().catch(() => {});
        return true;
      }
    }
  } finally {
    reader.releaseLock();
  }
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin');
    const accepted = Boolean(env.ALLOWED_ORIGIN && origin === env.ALLOWED_ORIGIN);
    const headers = {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      'Vary': 'Origin',
    };
    if (accepted) headers['Access-Control-Allow-Origin'] = origin;
    const json = (status, body, extra) => new Response(JSON.stringify(body), {
      status, headers: { ...headers, ...extra },
    });
    const method = request.method;
    const path = articlePath.exec(new URL(request.url).pathname);
    if (!path || new URL(request.url).search) return json(404, { error: 'Not found' });
    if (!accepted) return json(403, { error: 'Origin not allowed' });
    if (method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: {
        ...headers, 'Access-Control-Allow-Methods': 'GET, PUT, DELETE',
        'Access-Control-Allow-Headers': 'X-Toolglass-Browser',
        'Access-Control-Max-Age': '600',
      } });
    }
    if (!['GET', 'PUT', 'DELETE'].includes(method)) {
      return json(405, { error: 'Method not allowed' }, { Allow: 'GET, PUT, DELETE, OPTIONS' });
    }
    const id = request.headers.get('X-Toolglass-Browser');
    if ((id !== null && !browserId.test(id)) || (method !== 'GET' && !id)) {
      return json(400, { error: 'Invalid browser key' });
    }

    // Obtain the address only from Cloudflare ingress. Never save addresses or log
    // any request identifiers; rate limiting receives short-lived keyed digests.
    const network = request.headers.get('CF-Connecting-IP');
    if (!env.HEARTS || !env.HEART_LIMIT || !env.HEARTS_SECRET || !network) {
      return json(503, { error: 'Hearts unavailable' });
    }
    const article = path[1] + '/' + path[2];
    try {
      const key = await crypto.subtle.importKey('raw', encoder.encode(env.HEARTS_SECRET),
        { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
      const window = Math.floor(Date.now() / 3_600_000);
      const networkKey = await hashedKey(key, 'network/' + window, network);
      const { success } = await env.HEART_LIMIT.limit({ key: networkKey });
      if (!success) return json(429, { error: 'Try again shortly' }, { 'Retry-After': '60' });

      if (await hasPayload(request)) return json(400, { error: 'Unexpected request body' });

      const browser = id ? await hashedKey(key, 'browser/' + article, id) : '';
      const stmt = env.HEARTS.prepare(read).bind(article, browser);
      let row;
      if (method === 'GET') {
        row = await stmt.first();
      } else {
        // D1 executes a batch in one transaction, so total and viewer state
        // describe the mutation in that transaction even under concurrent likes.
        const [, result] = await env.HEARTS.batch([
          env.HEARTS.prepare(method === 'PUT' ? add : remove).bind(article, browser),
          stmt,
        ]);
        row = result.results[0];
      }
      if (!row) return json(404, { error: 'Not found' });
      return json(200, id ? { total: row.total, liked: Boolean(row.liked) } : { total: row.total });
    } catch {
      return json(503, { error: 'Hearts unavailable' });
    }
  },
};
