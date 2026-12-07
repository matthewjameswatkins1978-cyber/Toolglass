# Toolglass hearts prototype (not deployed)

One small optional Worker + a dedicated D1 database. This folder does not change the static site, and its schema/data must never share a private workshop database. No account, cookie, tracker, or analytics. A **heart** means one active like per anonymous browser key and article, not a unique verified person.

## Interface
- Canonical IDs: `articles/<slug>`, `reviews/<slug>`, `radar/<slug>`; never use heading, query string, or full domain. A domain change preserves the IDs. Put only approved public IDs in `heart_articles`; unknown IDs return 404 and cannot create rows. No production IDs are seeded by this prototype.
- `GET /v1/hearts/articles/example` returns `{"total":0}`. With `X-Toolglass-Browser` (a client-generated lowercase UUID v4 stored locally and not sent as a URL), GET also returns `liked`.
- `PUT` with the header sets the heart, `DELETE` removes it. No body. Both return the current transaction total and that browser's state. Retries of the same intended state are idempotent. The UI should serialize mutations per article; when opposite requests race, last database execution wins. Don't automatically retry an older intent over a newer one.
- No local storage: show the public total and explain if heart interaction is unavailable. The UI should never substitute a local total or a fake zero on API failure.

## Before staging (operator approval required)
1. Bind `HEARTS` to a dedicated empty D1; apply `schema.sql` once, then explicitly seed the staged/approved stable IDs. Register new IDs alongside publication. Use the D1 primary for read-after-write; do not switch to an unconstrained replica.
2. Bind `ALLOWED_ORIGIN` to the actual site's HTTPS origin, not to a path. Bind `HEARTS_SECRET` as a dedicated durable high-entropy secret; changing it would orphan prior browser identities for unlike, so protect it and plan migration before rotation.
3. Bind required `HEART_LIMIT` (e.g. 30 requests per 60s per keyed ingress network). Worker fails closed if bindings are absent. Keep request logging and observability sampling off for this Worker, and do not log raw browser IDs or IPs at any boundary. D1 persists only the article-scoped browser digest and article ID for active likes; the rate-limiter gets an hourly HMAC, not an IP. Keep this service on a bounded plan; monitor capacity/disable or throttle if warranted rather than silently upgrading.
4. Keep the API origin separate and prefer a dedicated domain for the static publication when possible: a Pages project origin is shared with other projects under the same account, and Origin/CORS only protects browsers. Cloudflare's rate limiter is approximate and per location, not a global expense ceiling or bot proof. Shared-IP readers can be throttled; clearing storage or using multiple browsers can count again. Use edge abuse protection or pause if attacked, not a promise of unique humans.

Writes use SQLite transactional triggers and a bound two-statement D1 batch. Public reads are constant indexed lookups; no COUNT scan of reaction rows. No live Cloudflare cost, quota, rollout, or integration is claimed. References: [D1 batch transactions](https://developers.cloudflare.com/d1/worker-api/d1-database/) and [Worker Rate Limiting](https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/).

## Verification
Run `node --test hearts/worker.test.mjs` with Node 24+ (uses its built-in SQLite). Tests exercise the Worker interface against real SQLite transactions via a D1 API adapter; Cloudflare ingress, bindings, rate limit and multi-isolate visibility still require staging acceptance.

### 7 December staging receipt

A dedicated D1 and a gated, temporary Worker were used with two synthetic article IDs; no production site/reader traffic or private workshop records were used. Real ingress initially represented bodyless writes as empty streams. Accepting empty streams without accepting payloads is covered by the new regression test and was rechecked on real ingress and D1.

Verified two simultaneous browser identities share one total, identical retries count once, unlikes are idempotent, article totals stay isolated, and only article-scoped digests appear in the synthetic database. The real per-location rate binding returned 429s in a bounded burst (6 of 20 requests). CORS preflight and origin rejection were checked by HTTP. The staging Worker endpoint and previews were disabled after verification. No plan or billing configuration was changed; account billing scope was not available to verify a production cost ceiling.

The static site remains unchanged by this backend. Production readiness still requires an opt-in UI, a separate production resource/rate plan with a confirmed spend ceiling, and browser-to-API acceptance with the actual site origin. No fake or locally calculated totals.
