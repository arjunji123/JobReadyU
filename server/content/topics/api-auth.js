// REST APIs & Auth — in-depth notes
const http = {
  id: 'http-deep-dive', title: 'HTTP Deep Dive', minutes: 22, part: 'Part 1 · The Web Contract',
  summary: 'Methods, status codes, headers, caching, cookies and CORS — the protocol every API sits on.',
  blocks: [
    { t: 'h', text: 'HTTP in one picture' },
    { t: 'p', text: 'HTTP is a **request/response** protocol. The client sends a request (method + path + headers + optional body), the server sends back a response (status + headers + optional body). Nothing more. Every REST API, every login flow, every "Login with Google" button is just this conversation repeated.' },
    { t: 'p', text: 'HTTP is **stateless**: the server does not remember you between requests. That single fact is why cookies, sessions and tokens exist — they are all tricks to smuggle "who am I" into each request.' },
    { t: 'diagram', kind: 'seq', title: 'One HTTP exchange', actors: ['Browser', 'Server'], messages: [
      { from: 0, to: 1, text: 'POST /api/orders  (Content-Type: application/json)' },
      { from: 1, to: 0, text: '201 Created  (Location: /api/orders/42)', dashed: true },
      { from: 0, to: 1, text: 'GET /api/orders/42  (Accept: application/json)' },
      { from: 1, to: 0, text: '200 OK  + JSON body', dashed: true },
    ] },
    { t: 'code', lang: 'http', title: 'A raw request and response', code: `POST /api/orders HTTP/1.1
Host: shop.example.com
Content-Type: application/json
Authorization: Bearer eyJhbGciOi...
Content-Length: 41

{"productId":"p_17","qty":2}

HTTP/1.1 201 Created
Content-Type: application/json
Location: /api/orders/42
Cache-Control: no-store

{"id":42,"status":"pending"}`, notes: [
      { line: 1, text: 'Method + path + protocol version' },
      { line: 2, text: 'Host header is mandatory in HTTP/1.1 (one IP, many sites)' },
      { line: 3, text: 'Tells the server how to parse the body' },
      { line: 4, text: 'Credentials travel in headers, not the URL' },
      { line: 10, text: 'Status line: version, code, reason phrase' },
      { line: 12, text: 'Location points at the newly created resource' },
    ] },
    { t: 'h', text: 'Methods: meaning, safety, idempotency' },
    { t: 'p', text: 'A method tells the server your *intent*. Two properties matter in interviews. **Safe** means the request does not change server state (read-only). **Idempotent** means doing it once or ten times leaves the server in the same final state.' },
    { t: 'table', title: 'HTTP methods cheat-sheet', head: ['Method', 'Typical use', 'Safe', 'Idempotent', 'Body'], rows: [
      ['`GET`', 'Read a resource or list', 'yes', 'yes', 'no (do not send one)'],
      ['`HEAD`', 'Same as GET but headers only', 'yes', 'yes', 'no'],
      ['`POST`', 'Create / run an action', 'no', '**no**', 'yes'],
      ['`PUT`', 'Replace the whole resource', 'no', 'yes', 'yes'],
      ['`PATCH`', 'Partially update', 'no', 'not guaranteed', 'yes'],
      ['`DELETE`', 'Remove', 'no', 'yes', 'rare'],
      ['`OPTIONS`', 'Ask what is allowed (CORS preflight)', 'yes', 'yes', 'no'],
    ] },
    { t: 'callout', kind: 'interview', title: 'PUT vs PATCH vs POST', text: '`PUT /users/7` sends the **complete** user and replaces it; send it twice, same result (idempotent). `PATCH /users/7` sends only changed fields. `POST /users` creates a new one every call, so a retry can create a duplicate. That duplicate problem is why idempotency keys exist (Lecture 2).' },
    { t: 'quiz', q: 'A client times out on `DELETE /orders/9` and retries it. What is the right way to think about this?', options: ['Dangerous: it may delete two orders', 'Safe to retry: DELETE is idempotent, final state is the same', 'Not allowed: only GET can be retried', 'It must become a POST'], answer: 1, why: 'Idempotent means repeating leaves the same end state. The second call may return 404, but nothing extra is deleted.' },
    { t: 'h', text: 'Status codes you must know cold' },
    { t: 'p', text: 'Pick the code by **who is at fault**. 2xx: all good. 3xx: go elsewhere. 4xx: the client messed up. 5xx: the server messed up. Returning `200` with `{ "error": true }` in the body is the classic beginner crime — monitoring tools, caches and clients all rely on the status line.' },
    { t: 'table', title: 'Status code cheat-sheet', head: ['Code', 'Name', 'When to use'], rows: [
      ['200', 'OK', 'Successful GET / PUT / PATCH with a body'],
      ['201', 'Created', 'POST created something; add `Location` header'],
      ['202', 'Accepted', 'Queued for async processing, not done yet'],
      ['204', 'No Content', 'Success, nothing to return (DELETE, some PUTs)'],
      ['301 / 308', 'Moved Permanently', 'URL changed forever (308 keeps the method)'],
      ['302 / 307', 'Temporary redirect', 'Temporary move (307 keeps the method)'],
      ['304', 'Not Modified', 'Conditional GET: your cached copy is still fine'],
      ['400', 'Bad Request', 'Malformed JSON, missing fields'],
      ['401', 'Unauthorized', 'Really "unauthenticated": no or invalid credentials'],
      ['403', 'Forbidden', 'Authenticated, but not allowed'],
      ['404', 'Not Found', 'Resource does not exist (also used to hide existence)'],
      ['405', 'Method Not Allowed', 'Wrong verb for this URL'],
      ['409', 'Conflict', 'Duplicate email, version mismatch'],
      ['415', 'Unsupported Media Type', 'Body format not accepted'],
      ['422', 'Unprocessable Content', 'JSON is valid but business validation failed'],
      ['429', 'Too Many Requests', 'Rate limited; send `Retry-After`'],
      ['500', 'Internal Server Error', 'Unhandled bug'],
      ['502 / 503 / 504', 'Bad Gateway / Unavailable / Timeout', 'Proxy or upstream trouble, overloaded, slow upstream'],
    ] },
    { t: 'hand', text: '401 vs 403 — interview ka favourite. 401 = "tum kaun ho? pehchaan nahi hui". 403 = "pehchaan gaya, par tumhe allowed nahi hai".', tone: 'amber' },
    { t: 'h', text: 'Headers that do the real work' },
    { t: 'cards', items: [
      { icon: '📦', title: 'Content-Type / Accept', text: 'What the body is, and what the client is willing to receive. Mismatch gives 415 or 406.' },
      { icon: '🔑', title: 'Authorization', text: '`Bearer <token>` or `Basic <base64>`. Never put secrets in URLs; they land in logs and history.' },
      { icon: '🍪', title: 'Cookie / Set-Cookie', text: 'Server sets, browser replays automatically on matching requests.' },
      { icon: '🗄️', title: 'Cache-Control, ETag', text: 'Control caching and conditional requests.' },
      { icon: '🌍', title: 'Origin / Access-Control-*', text: 'The CORS family. Browser-enforced cross-site rules.' },
      { icon: '🔎', title: 'User-Agent, X-Request-Id', text: 'Debugging. A request id that flows through every service saves hours.' },
    ] },
    { t: 'h', text: 'Caching and conditional requests' },
    { t: 'p', text: 'The fastest request is the one you never make. `Cache-Control` tells browsers and CDNs how long a response may be reused. When it expires, the client does not re-download blindly; it asks "has this changed?" using a validator.' },
    { t: 'diagram', kind: 'seq', title: 'Conditional GET with ETag', actors: ['Browser', 'Server'], messages: [
      { from: 0, to: 1, text: 'GET /api/products/5' },
      { from: 1, to: 0, text: '200 OK  ETag: "v7"  Cache-Control: max-age=60', dashed: true },
      { from: 0, to: 1, text: '(after 60s) GET ...  If-None-Match: "v7"' },
      { from: 1, to: 0, text: '304 Not Modified  (no body, tiny)', dashed: true },
    ] },
    { t: 'table', title: 'Cache-Control directives', head: ['Directive', 'Meaning'], rows: [
      ['`max-age=3600`', 'Fresh for 3600 seconds, no need to ask the server'],
      ['`s-maxage=600`', 'Same, but only for shared caches (CDN)'],
      ['`public` / `private`', 'CDN may store it / only the user’s browser may'],
      ['`no-cache`', 'You may store it, but **revalidate** before every reuse'],
      ['`no-store`', 'Never store at all (use for tokens, personal data)'],
      ['`immutable`', 'Will never change; ideal for hashed assets like `app.9f3a.js`'],
      ['`stale-while-revalidate=30`', 'Serve stale instantly, refresh in background'],
    ] },
    { t: 'callout', kind: 'mistake', title: 'no-cache does not mean "do not cache"', text: '`no-cache` = store but always revalidate. `no-store` = do not keep it. For authenticated responses add `Cache-Control: private` or `no-store`, otherwise a CDN may serve one user’s data to another.' },
    { t: 'code', lang: 'js', title: 'ETag + Cache-Control in Express', code: `import express from 'express';
import { createHash } from 'node:crypto';

const app = express();

app.get('/api/products/:id', async (req, res) => {
  const product = await db.products.findById(req.params.id);
  if (!product) return res.status(404).json({ error: 'not_found' });

  const body = JSON.stringify(product);
  const etag = '"' + createHash('sha1').update(body).digest('hex') + '"';

  if (req.headers['if-none-match'] === etag) {
    return res.status(304).end();
  }

  res.set({
    ETag: etag,
    'Cache-Control': 'public, max-age=60, stale-while-revalidate=30',
  });
  res.type('json').send(body);
});`, notes: [
      { line: 11, text: 'A hash of the body is a cheap validator; Express can also do this for you (res.send adds weak ETags by default)' },
      { line: 13, text: 'Client already has this version: send headers only' },
      { line: 18, text: 'Browser can reuse for 60s with zero network, then revalidate' },
    ] },
    { t: 'h', text: 'Cookies: the browser’s memory for your server' },
    { t: 'p', text: 'The server sends `Set-Cookie`. The browser stores it and attaches `Cookie` to every later request to that site. Attributes decide *who can read it* and *when it is sent*. Getting these flags right is half of web auth security.' },
    { t: 'code', lang: 'http', title: 'A hardened session cookie', code: `Set-Cookie: __Host-sid=9f8a1c...; Path=/; Max-Age=604800; HttpOnly; Secure; SameSite=Lax`, notes: [
      { line: 1, text: '__Host- prefix forces Secure, Path=/ and no Domain: cannot be overwritten by sibling subdomains' },
    ] },
    { t: 'table', title: 'Cookie flags', head: ['Flag', 'Effect', 'Defends against'], rows: [
      ['`HttpOnly`', 'JavaScript cannot read it (`document.cookie`)', 'Token theft via XSS'],
      ['`Secure`', 'Only sent over HTTPS', 'Sniffing on plain HTTP'],
      ['`SameSite=Strict`', 'Never sent on cross-site requests', 'CSRF (strongest, but breaks links from other sites into a logged-in state)'],
      ['`SameSite=Lax`', 'Sent on top-level GET navigations only', 'Most CSRF; modern browsers default to this'],
      ['`SameSite=None; Secure`', 'Sent everywhere (needed for embedded/3rd-party use)', 'Nothing: you must add CSRF defence yourself'],
      ['`Max-Age` / `Expires`', 'Lifetime; omit for a session cookie', 'Long-lived stolen sessions'],
      ['`Domain` / `Path`', 'Scope of where it is sent', 'Over-sharing with subdomains'],
    ] },
    { t: 'h', text: 'CORS, finally explained properly' },
    { t: 'p', text: 'Browsers enforce the **Same-Origin Policy**: JavaScript on `https://app.com` cannot read responses from `https://api.com`. An **origin** is scheme + host + port; change any one and it is cross-origin. **CORS** is the server’s way of saying "I allow that origin to read my responses".' },
    { t: 'callout', kind: 'remember', title: 'CORS is a browser rule, not a server firewall', text: 'curl, Postman and other servers ignore CORS entirely. It protects *users’ browsers*, not your API. Never use it as your only access control.' },
    { t: 'p', text: 'For "simple" requests the browser just sends the request and checks the response headers. For anything else (JSON body, custom headers like `Authorization`, methods like PUT/DELETE) it first sends a **preflight** `OPTIONS` request to ask permission.' },
    { t: 'diagram', kind: 'seq', title: 'CORS preflight', actors: ['app.com (JS)', 'Browser', 'api.com'], messages: [
      { from: 0, to: 1, text: 'fetch(api.com/orders, PUT + Authorization)' },
      { from: 1, to: 2, text: 'OPTIONS  Origin: app.com  Access-Control-Request-Method: PUT  Access-Control-Request-Headers: authorization' },
      { from: 2, to: 1, text: '204  Allow-Origin: app.com  Allow-Methods: PUT  Allow-Headers: authorization  Max-Age: 600', dashed: true },
      { from: 1, to: 2, text: 'PUT /orders  Origin: app.com  (the real request)' },
      { from: 2, to: 1, text: '200 + Access-Control-Allow-Origin: app.com', dashed: true },
      { from: 1, to: 0, text: 'response handed to your JS', dashed: true },
    ] },
    { t: 'code', lang: 'js', title: 'CORS done right in Express', code: `import cors from 'cors';

const allowed = new Set([
  'https://app.jobreadyu.com',
  'https://admin.jobreadyu.com',
]);

app.use(cors({
  origin(origin, cb) {
    if (!origin || allowed.has(origin)) return cb(null, true);
    cb(new Error('Not allowed by CORS'));
  },
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
  maxAge: 600,
}));`, notes: [
      { line: 3, text: 'Explicit allow-list. Never reflect any Origin blindly' },
      { line: 10, text: 'No Origin header = same-origin or non-browser client' },
      { line: 16, text: 'Needed if the browser must send cookies. Then Allow-Origin can NOT be * ' },
      { line: 17, text: 'Browser caches the preflight answer for 10 minutes' },
    ] },
    { t: 'callout', kind: 'warn', title: 'The wildcard trap', text: '`Access-Control-Allow-Origin: *` together with credentials is rejected by browsers. And the "fix" of echoing back whatever `Origin` arrives while sending `Allow-Credentials: true` is a real vulnerability: any evil site can then read logged-in users’ data.' },
    { t: 'h', text: 'HTTP versions and TLS in two minutes' },
    { t: 'table', head: ['Version', 'Key idea', 'Why you care'], rows: [
      ['HTTP/1.1', 'Text protocol, one request at a time per connection (keep-alive reuses it)', 'Head-of-line blocking; browsers open ~6 connections per host'],
      ['HTTP/2', 'Binary, multiplexed streams over one TCP connection, header compression', 'Many parallel requests, no sharding hacks'],
      ['HTTP/3', 'Same semantics over QUIC (UDP), TLS 1.3 built in', 'Faster handshakes, no TCP head-of-line blocking, survives network switches'],
    ] },
    { t: 'p', text: '**HTTPS** is HTTP inside TLS. TLS gives you encryption, integrity and server identity (via certificates). Auth tokens over plain HTTP are readable by anyone on the café Wi-Fi, so in production everything is HTTPS, with `Strict-Transport-Security` telling browsers never to even try HTTP.' },
    { t: 'qa', title: 'Interview round', items: [
      { q: 'What happens when you type a URL and press Enter (API angle)?', a: 'DNS resolves the host, the client opens a TCP (or QUIC) connection, does the TLS handshake, sends the HTTP request, the server (often behind a load balancer/CDN) routes it to app code, hits cache/DB, and returns a response with status, headers and body, which the browser renders or hands to JavaScript.' },
      { q: 'Difference between 401 and 403?', a: '401: not authenticated (missing/invalid credentials, ideally with `WWW-Authenticate`). 403: authenticated but lacks permission. Some APIs return 404 instead of 403 to avoid revealing that a resource exists.' },
      { q: 'Why is a CORS error shown even though the server responded 200?', a: 'The server did respond, but without the right `Access-Control-Allow-Origin`, so the browser refuses to expose the response to your JS. Check the network tab; fix is on the server, not the frontend.' },
      { q: 'What is the difference between cookies, localStorage and sessionStorage for tokens?', a: 'Cookies are sent automatically and can be HttpOnly (safe from XSS reads) but need CSRF care. localStorage/sessionStorage are readable by any script on the page, so one XSS bug leaks the token; you must attach it manually.' },
    ] },
    { t: 'keypoints', items: [
      'HTTP is stateless request/response; cookies and tokens add identity.',
      'Safe = read-only. Idempotent = repeat-safe. GET/PUT/DELETE are idempotent; POST is not.',
      'Choose status codes by blame: 4xx client, 5xx server. 401 = who are you, 403 = not allowed.',
      '`no-store` forbids storage; `no-cache` forces revalidation; ETag + 304 saves bandwidth.',
      'Cookie flags: HttpOnly, Secure, SameSite, and the __Host- prefix.',
      'CORS is browser-enforced; preflight OPTIONS precedes non-simple requests; never reflect arbitrary origins with credentials.',
    ] },
  ],
};

const rest = {
  id: 'rest-design', title: 'REST API Design', minutes: 22, part: 'Part 1 · The Web Contract',
  summary: 'Resources, naming, pagination, filtering, versioning, idempotency keys and a consistent error format.',
  blocks: [
    { t: 'h', text: 'What REST actually is' },
    { t: 'p', text: '**REST** (Roy Fielding, 2000) is an architectural style, not a standard. In practice when someone says "REST API" they mean: **resources identified by URLs, manipulated with HTTP methods, exchanged as JSON, stateless between requests**.' },
    { t: 'analogy', title: 'Restaurant', text: 'Menu items are **resources** (nouns). Waiter actions are **methods**: bring (GET), place order (POST), change order (PUT/PATCH), cancel (DELETE). The waiter does not remember you between visits unless you show your card (token). Wohi stateless wala funda.' },
    { t: 'cards', items: [
      { icon: '🧩', title: 'Client–server', text: 'UI and data concerns separated; they evolve independently.' },
      { icon: '🪶', title: 'Stateless', text: 'Each request carries everything needed. Easy horizontal scaling.' },
      { icon: '🗄️', title: 'Cacheable', text: 'Responses declare whether they can be cached.' },
      { icon: '📐', title: 'Uniform interface', text: 'Same verbs, same URL conventions everywhere.' },
      { icon: '🧱', title: 'Layered', text: 'Proxies, gateways, CDNs sit in between invisibly.' },
    ] },
    { t: 'h', text: 'Naming resources' },
    { t: 'compare', left: { title: 'Verbs in URLs (RPC-ish)', tone: 'bad', items: ['`POST /createUser`', '`GET /getAllOrders`', '`POST /deleteOrder?id=4`', '`GET /user_orders/List`'] }, right: { title: 'Nouns + methods', tone: 'good', items: ['`POST /users`', '`GET /orders`', '`DELETE /orders/4`', '`GET /users/7/orders`'] } },
    { t: 'list', items: [
      'Plural nouns for collections: `/orders`, and `/orders/42` for one item.',
      'Lowercase, hyphens for words: `/order-items` (not camelCase or underscores).',
      'Nest only one level to show ownership: `/users/7/orders`. Deeper than two levels gets painful; use `/orders?userId=7` or link ids.',
      'Actions that do not fit CRUD are fine as sub-resources: `POST /orders/42/cancel`, `POST /auth/login`. Be pragmatic.',
      'Do not leak implementation: no `.php`, no table names, no sequential ids if enumeration matters (use UUIDs/ULIDs or check authorization strictly).',
    ] },
    { t: 'table', title: 'CRUD mapping for /orders', head: ['Action', 'Request', 'Success', 'Typical errors'], rows: [
      ['List', '`GET /orders?status=paid&page=2`', '200 + array', '400 bad filter'],
      ['Read', '`GET /orders/42`', '200', '404'],
      ['Create', '`POST /orders`', '201 + `Location`', '400 / 422 / 409'],
      ['Replace', '`PUT /orders/42`', '200 or 204', '404 / 422'],
      ['Update part', '`PATCH /orders/42`', '200', '404 / 422'],
      ['Delete', '`DELETE /orders/42`', '204', '404 (or 204 again, both acceptable)'],
    ] },
    { t: 'code', lang: 'js', title: 'A clean Express router for orders', code: `import { Router } from 'express';
import { z } from 'zod';

const router = Router();

const createOrder = z.object({
  productId: z.string().min(1),
  qty: z.number().int().positive().max(100),
});

router.post('/', async (req, res) => {
  const parsed = createOrder.safeParse(req.body);
  if (!parsed.success) {
    return res.status(422).json({
      type: 'https://api.jobreadyu.com/errors/validation',
      title: 'Validation failed',
      status: 422,
      errors: parsed.error.issues.map(i => ({ field: i.path.join('.'), message: i.message })),
    });
  }
  const order = await orders.create({ ...parsed.data, userId: req.user.id });
  res.status(201).location(\`/api/v1/orders/\${order.id}\`).json(order);
});

router.get('/:id', async (req, res) => {
  const order = await orders.findOne({ id: req.params.id, userId: req.user.id });
  if (!order) return res.status(404).json({ title: 'Order not found', status: 404 });
  res.json(order);
});

export default router;`, notes: [
      { line: 6, text: 'Validate at the edge: never trust req.body' },
      { line: 14, text: '422 = syntactically fine, semantically invalid. Many teams use 400; pick one and stay consistent' },
      { line: 17, text: 'Machine-readable error shape (RFC 9457 style) with per-field details' },
      { line: 22, text: '201 + Location header is the correct create response' },
      { line: 27, text: 'Scoping the query by userId prevents IDOR (reading other people’s orders)' },
    ] },
    { t: 'h', text: 'Pagination' },
    { t: 'p', text: 'Never return an unbounded list. Three common strategies, with very different behaviour at scale.' },
    { t: 'table', title: 'Pagination strategies', head: ['Style', 'Request', 'Pros', 'Cons'], rows: [
      ['Offset / limit', '`?limit=20&offset=40` or `?page=3`', 'Simple, can jump to page N', 'Slow for big offsets (DB scans and skips rows); duplicates/skips if data changes while paging'],
      ['Cursor (keyset)', '`?limit=20&after=eyJpZCI6NDJ9`', 'Stable, fast with an index, great for infinite scroll', 'No random page jump; cursor should be opaque'],
      ['Time-based', '`?since=2026-01-01T00:00:00Z`', 'Good for sync / feeds', 'Ties break need a secondary key'],
    ] },
    { t: 'code', lang: 'js', title: 'Keyset pagination with PostgreSQL', code: `router.get('/', async (req, res) => {
  const limit = Math.min(Number(req.query.limit) || 20, 100);
  const after = req.query.after
    ? JSON.parse(Buffer.from(req.query.after, 'base64url').toString())
    : null;

  const { rows } = await pool.query(
    \`SELECT id, title, created_at
       FROM posts
      WHERE ($1::timestamptz IS NULL OR (created_at, id) < ($1, $2))
      ORDER BY created_at DESC, id DESC
      LIMIT $3\`,
    [after?.createdAt ?? null, after?.id ?? null, limit + 1],
  );

  const hasMore = rows.length > limit;
  const items = hasMore ? rows.slice(0, -1) : rows;
  const last = items.at(-1);

  res.json({
    items,
    nextCursor: hasMore
      ? Buffer.from(JSON.stringify({ createdAt: last.created_at, id: last.id })).toString('base64url')
      : null,
  });
});`, notes: [
      { line: 2, text: 'Always cap limit; otherwise ?limit=1000000 is a free DoS' },
      { line: 9, text: 'Row-value comparison on (created_at, id) uses a composite index and handles ties' },
      { line: 13, text: 'Fetch one extra row to know if another page exists' },
      { line: 22, text: 'Cursor is opaque base64 so clients do not depend on its structure' },
    ] },
    { t: 'h', text: 'Filtering, sorting, searching, field selection' },
    { t: 'code', lang: 'http', title: 'Query-string conventions', code: `GET /orders?status=paid&createdAfter=2026-01-01
GET /products?sort=-price,name&limit=20
GET /products?q=wireless+earbuds
GET /users/7?fields=id,name,avatarUrl
GET /orders?status=paid,shipped`, notes: [
      { line: 2, text: 'Minus sign = descending, comma-separated keys' },
      { line: 4, text: 'Sparse fieldsets reduce payload (a taste of GraphQL)' },
      { line: 5, text: 'Comma lists = OR. Whitelist allowed filter/sort fields; never pass them straight into SQL' },
    ] },
    { t: 'h', text: 'Versioning' },
    { t: 'p', text: 'Once mobile apps use your API, you cannot break it. Version when you must make a **breaking change** (removing/renaming a field, changing meaning). Adding optional fields is non-breaking, so no new version needed.' },
    { t: 'table', head: ['Where', 'Example', 'Notes'], rows: [
      ['URL path', '`/api/v1/orders`', 'Most common, obvious, easy to route and cache. Recommended for beginners.'],
      ['Header', '`Accept: application/vnd.shop.v2+json`', 'Pure but harder to test in a browser'],
      ['Query', '`/orders?version=2`', 'Easy but pollutes cache keys; rare'],
      ['Date-based', '`Stripe-Version: 2025-03-31`', 'Used by Stripe; each account pinned to a date'],
    ] },
    { t: 'hand', text: 'Pro tip: deprecate politely. Send `Deprecation` and `Sunset` headers, log who still calls v1, and give months of notice, not days.', tone: 'green' },
    { t: 'h', text: 'Idempotency for POST' },
    { t: 'p', text: 'Mobile networks drop. The user taps "Pay", the request times out, the app retries. Without protection you charge twice. The industry fix: the client generates a unique `Idempotency-Key` per logical operation; the server stores the first result under that key and replays it on repeats.' },
    { t: 'diagram', kind: 'seq', title: 'Idempotent payment', actors: ['App', 'API', 'Key store'], messages: [
      { from: 0, to: 1, text: 'POST /payments  Idempotency-Key: k-81' },
      { from: 1, to: 2, text: 'seen k-81?' },
      { from: 2, to: 1, text: 'no', dashed: true },
      { from: 1, to: 1, text: 'charge card, save result under k-81' },
      { from: 1, to: 0, text: '201 (response lost in transit!)', dashed: true },
      { from: 0, to: 1, text: 'retry: POST /payments  Idempotency-Key: k-81' },
      { from: 1, to: 2, text: 'seen k-81?' },
      { from: 2, to: 1, text: 'yes + stored response', dashed: true },
      { from: 1, to: 0, text: '201 same body, NO second charge', dashed: true },
    ] },
    { t: 'code', lang: 'js', title: 'Idempotency middleware (sketch)', code: `export async function idempotent(req, res, next) {
  const key = req.get('Idempotency-Key');
  if (!key) return res.status(400).json({ title: 'Idempotency-Key header required' });

  const redisKey = \`idem:\${req.user.id}:\${key}\`;
  const claimed = await redis.set(redisKey, 'processing', { NX: true, EX: 86400 });

  if (!claimed) {
    const saved = await redis.get(redisKey);
    if (saved === 'processing') return res.status(409).json({ title: 'Request in progress' });
    const { status, body } = JSON.parse(saved);
    return res.status(status).json(body);
  }

  const send = res.json.bind(res);
  res.json = (body) => {
    redis.set(redisKey, JSON.stringify({ status: res.statusCode, body }), { EX: 86400 });
    return send(body);
  };
  next();
}`, notes: [
      { line: 5, text: 'Scope keys per user so one user cannot replay another’s' },
      { line: 6, text: 'SET NX is atomic: only one concurrent request wins the claim' },
      { line: 10, text: 'Concurrent duplicate while the first is running: 409, client retries later' },
      { line: 16, text: 'Wrap res.json to persist the final response for replays' },
    ] },
    { t: 'h', text: 'Errors, consistently' },
    { t: 'p', text: 'Pick **one** error shape for the whole API. The standard is **Problem Details** (RFC 9457, which replaced RFC 7807) with media type `application/problem+json`. Clients can then write one error handler.' },
    { t: 'code', lang: 'json', title: 'Problem Details response', code: `{
  "type": "https://api.jobreadyu.com/errors/out-of-stock",
  "title": "Product out of stock",
  "status": 409,
  "detail": "Only 1 unit of p_17 left, you requested 2.",
  "instance": "/api/v1/orders",
  "requestId": "req_8f2c1a"
}`, notes: [
      { line: 2, text: 'Stable machine-readable error type (a URI, not shown to users)' },
      { line: 5, text: 'Human-readable explanation specific to this occurrence' },
      { line: 7, text: 'Echo the request id so support can find the logs' },
    ] },
    { t: 'code', lang: 'js', title: 'Central error handler', code: `class HttpError extends Error {
  constructor(status, title, extra = {}) {
    super(title);
    this.status = status;
    this.extra = extra;
  }
}

// must be registered LAST, and must have 4 params
app.use((err, req, res, next) => {
  const status = err.status ?? 500;
  if (status >= 500) logger.error({ err, requestId: req.id });

  res.status(status).type('application/problem+json').json({
    title: status >= 500 ? 'Internal Server Error' : err.message,
    status,
    requestId: req.id,
    ...(status < 500 ? err.extra : {}),
  });
});`, notes: [
      { line: 10, text: 'Express recognises error middleware by its 4-argument signature' },
      { line: 14, text: 'Never send stack traces or SQL errors to clients; log them instead' },
    ] },
    { t: 'quiz', q: 'A user submits a signup form with an email already registered. Best status?', options: ['200 with error:true', '409 Conflict', '500', '404'], answer: 1, why: '409 signals a conflict with current state. (Some teams use 422 here too; what matters is consistency. Also consider user-enumeration risk on login/reset flows.)' },
    { t: 'h', text: 'HATEOAS and Richardson levels, briefly' },
    { t: 'p', text: 'Leonard Richardson’s maturity model: **L0** one endpoint (RPC over HTTP), **L1** resources, **L2** proper HTTP verbs and status codes, **L3** hypermedia links in responses (HATEOAS). Nearly every real API stops at L2. Know L3 exists, and that "true REST" requires it, but do not feel guilty skipping it.' },
    { t: 'qa', title: 'Interview round', items: [
      { q: 'What makes an API RESTful?', a: 'Resource-based URLs, uniform use of HTTP methods and status codes, statelessness, cacheability, client-server separation, and (strictly) hypermedia. Most "REST" APIs are really L2: resources + verbs + status codes.' },
      { q: 'Offset vs cursor pagination?', a: 'Offset is simple but slow on deep pages and unstable under inserts/deletes. Cursor (keyset) uses an indexed column as a bookmark: constant-time, stable, but only next/prev navigation.' },
      { q: 'How do you make POST safe to retry?', a: 'Idempotency keys: client sends a unique key, server stores the first outcome atomically and replays it on duplicates. Alternatively make the operation naturally idempotent (PUT with a client-generated id).' },
      { q: 'How do you version an API without breaking clients?', a: 'Additive changes are non-breaking. For breaking ones, introduce `/v2`, run both, publish a deprecation timeline with `Sunset` headers, monitor v1 traffic, then retire it.' },
      { q: 'PUT vs PATCH?', a: 'PUT replaces the full representation and is idempotent. PATCH applies a partial change (JSON Merge Patch or JSON Patch) and is not guaranteed idempotent.' },
    ] },
    { t: 'keypoints', items: [
      'Nouns for URLs, verbs are HTTP methods. Plural collections, shallow nesting.',
      'Return 201 + Location on create, 204 on empty success, correct 4xx/5xx otherwise.',
      'Paginate everything; prefer cursor pagination for large or changing data; cap limits.',
      'Whitelist filter and sort fields. Never interpolate them into SQL.',
      'Version in the URL for breaking changes; deprecate with Sunset headers.',
      'Idempotency-Key makes POST retry-safe. One error format for all (Problem Details).',
    ] },
  ],
};

const styles = {
  id: 'rest-graphql-grpc-ws', title: 'REST vs GraphQL vs gRPC vs WebSockets', minutes: 16, part: 'Part 1 · The Web Contract',
  summary: 'Four ways services talk. What each is good at, where each hurts, and how to answer "which would you pick?".',
  blocks: [
    { t: 'h', text: 'There is no best protocol, only trade-offs' },
    { t: 'p', text: 'REST is the default for public web APIs. But the moment a mobile app needs 6 calls to render one screen, or two internal services need to talk at 50,000 requests per second, or a chat message must reach you instantly, other tools fit better. Interviewers love this question because it tests judgement, not memorisation.' },
    { t: 'diagram', kind: 'graph', title: 'Where each one lives', nodes: [
      { id: 'web', label: 'Browser / Mobile', x: 10, y: 50 },
      { id: 'gw', label: 'API Gateway (REST or GraphQL)', x: 42, y: 50, tone: 'violet' },
      { id: 'u', label: 'User svc', x: 80, y: 15, tone: 'cyan' },
      { id: 'o', label: 'Order svc', x: 80, y: 50, tone: 'cyan' },
      { id: 'p', label: 'Payment svc', x: 80, y: 85, tone: 'cyan' },
      { id: 'ws', label: 'WebSocket server', x: 42, y: 90, tone: 'pink' },
    ], edges: [
      { from: 'web', to: 'gw', label: 'HTTP/JSON', directed: true },
      { from: 'web', to: 'ws', label: 'ws://', directed: true },
      { from: 'gw', to: 'u', label: 'gRPC', directed: true },
      { from: 'gw', to: 'o', label: 'gRPC', directed: true },
      { from: 'o', to: 'p', label: 'gRPC', directed: true },
    ] },
    { t: 'h', text: 'GraphQL' },
    { t: 'p', text: 'GraphQL (Facebook, open-sourced 2015) exposes **one endpoint**, usually `POST /graphql`, and a typed schema. The client writes a query describing exactly the shape of data it wants, and the server returns exactly that.' },
    { t: 'codetabs', tabs: [
      { label: 'REST (3 calls)', lang: 'http', code: `GET /users/7
GET /users/7/orders?limit=3
GET /orders/42/items

# each response contains many fields you did not need`, notes: [{ line: 1, text: 'Round trips add latency on slow mobile networks' }] },
      { label: 'GraphQL (1 call)', lang: 'graphql', code: `query Dashboard {
  user(id: 7) {
    name
    orders(first: 3) {
      id
      total
      items { title qty }
    }
  }
}`, notes: [{ line: 1, text: 'Client decides the shape; no over-fetching' }, { line: 4, text: 'Nested relations resolved in the same request' }] },
    ] },
    { t: 'code', lang: 'js', title: 'GraphQL server sketch (Apollo)', code: `import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';

const typeDefs = \`#graphql
  type User  { id: ID!  name: String!  orders: [Order!]! }
  type Order { id: ID!  total: Float! }
  type Query { user(id: ID!): User }
  type Mutation { renameUser(id: ID!, name: String!): User }
\`;

const resolvers = {
  Query: { user: (_, { id }, ctx) => ctx.db.users.findById(id) },
  User:  { orders: (user, _, ctx) => ctx.loaders.ordersByUser.load(user.id) },
  Mutation: {
    renameUser: (_, { id, name }, ctx) => {
      if (ctx.user?.id !== id) throw new Error('Forbidden');
      return ctx.db.users.update(id, { name });
    },
  },
};

const server = new ApolloServer({ typeDefs, resolvers });
await startStandaloneServer(server, { context: async ({ req }) => buildContext(req) });`, notes: [
      { line: 5, text: 'The schema is the contract. ! means non-null' },
      { line: 13, text: 'DataLoader batches per-request lookups: fixes the N+1 problem' },
      { line: 16, text: 'Authorization lives in resolvers; do it per field/object, not only at the endpoint' },
    ] },
    { t: 'callout', kind: 'warn', title: 'GraphQL gotchas', text: 'Everything is `200 OK` (errors in an `errors` array), HTTP caching is harder (POST), the **N+1 problem** needs DataLoader, and a malicious client can send a deeply nested expensive query. Add depth/complexity limits, persisted queries and disable introspection in production if the API is private.' },
    { t: 'h', text: 'gRPC' },
    { t: 'p', text: 'gRPC (Google) uses **Protocol Buffers** (compact binary, schema-first) over **HTTP/2**. You write a `.proto` file; code generators produce typed clients and servers in Go, Java, Python, Node and more. It supports unary calls and **streaming** in either direction.' },
    { t: 'code', lang: 'protobuf', title: 'orders.proto', code: `syntax = "proto3";
package shop.v1;

service OrderService {
  rpc GetOrder (GetOrderRequest) returns (Order);
  rpc WatchOrders (WatchRequest) returns (stream Order);
}

message GetOrderRequest { string id = 1; }
message WatchRequest   { string user_id = 1; }
message Order {
  string id = 1;
  int64  total_paise = 2;
  Status status = 3;
  enum Status { PENDING = 0; PAID = 1; SHIPPED = 2; }
}`, notes: [
      { line: 5, text: 'Unary: one request, one response' },
      { line: 6, text: 'Server streaming: one request, many responses over time' },
      { line: 12, text: 'Field numbers (not names) go on the wire; never reuse or renumber them' },
      { line: 13, text: 'Money as integer paise: no floating-point surprises' },
    ] },
    { t: 'p', text: 'gRPC is brilliant between backend services (small, fast, strongly typed). Browsers cannot speak raw gRPC, so a public web client needs gRPC-Web or a REST gateway.' },
    { t: 'h', text: 'WebSockets (and friends)' },
    { t: 'p', text: 'HTTP is request/response: the server cannot talk first. A **WebSocket** starts as a normal HTTP request with `Upgrade: websocket`; after a `101 Switching Protocols`, the TCP connection stays open and either side can send messages any time. Perfect for chat, live scores, collaborative editing, trading tickers, multiplayer games.' },
    { t: 'diagram', kind: 'seq', title: 'WebSocket lifecycle', actors: ['Browser', 'Server'], messages: [
      { from: 0, to: 1, text: 'GET /chat  Upgrade: websocket  Sec-WebSocket-Key: ...' },
      { from: 1, to: 0, text: '101 Switching Protocols', dashed: true },
      { from: 0, to: 1, text: 'frame: {"type":"join","room":"dsa"}' },
      { from: 1, to: 0, text: 'frame: {"type":"msg","from":"Riya","text":"hi"}', dashed: true },
      { from: 1, to: 0, text: 'frame: {"type":"msg","from":"Arjun","text":"hello"}', dashed: true },
      { from: 0, to: 1, text: 'close frame' },
    ] },
    { t: 'code', lang: 'js', title: 'Tiny chat server with ws', code: `import { WebSocketServer } from 'ws';
import jwt from 'jsonwebtoken';

const wss = new WebSocketServer({ port: 8080 });

wss.on('connection', (socket, req) => {
  const token = new URL(req.url, 'http://x').searchParams.get('token');
  let user;
  try { user = jwt.verify(token, process.env.JWT_SECRET); }
  catch { return socket.close(4401, 'unauthorized'); }

  socket.on('message', (raw) => {
    const msg = JSON.parse(raw);
    for (const client of wss.clients) {
      if (client.readyState === 1) client.send(JSON.stringify({ from: user.name, text: msg.text }));
    }
  });
});`, notes: [
      { line: 7, text: 'Browsers cannot set custom headers on WebSocket handshakes, so a short-lived token in the query (or a cookie) is the common approach' },
      { line: 10, text: 'Authenticate once at connect time; reject early' },
      { line: 15, text: 'Check readyState: a closing socket throws on send' },
    ] },
    { t: 'callout', kind: 'info', title: 'SSE: the underrated cousin', text: '**Server-Sent Events** are plain HTTP streaming (`text/event-stream`), one-way server to client, auto-reconnect built in. For notifications, progress bars and LLM token streaming, SSE is simpler than WebSockets. Use WebSockets only when the client also needs to push frequently.' },
    { t: 'h', text: 'Side-by-side' },
    { t: 'table', title: 'Choosing a style', head: ['', 'REST', 'GraphQL', 'gRPC', 'WebSocket'], rows: [
      ['Transport', 'HTTP/1.1-3', 'HTTP (usually POST)', 'HTTP/2', 'TCP after HTTP upgrade'],
      ['Payload', 'JSON (any)', 'JSON', 'Protobuf binary', 'Anything (usually JSON)'],
      ['Contract', 'OpenAPI (optional)', 'Schema (required, typed)', '.proto (required, typed)', 'You invent it'],
      ['Browser support', 'Native', 'Native', 'Needs gRPC-Web', 'Native'],
      ['HTTP caching', 'Excellent', 'Hard', 'None', 'N/A'],
      ['Real-time', 'Polling / SSE', 'Subscriptions', 'Bi-di streaming', 'Native'],
      ['Best for', 'Public APIs, CRUD', 'Many clients, nested data, mobile', 'Internal microservices, low latency', 'Chat, live feeds, games'],
      ['Main risk', 'Over/under-fetching', 'N+1, expensive queries', 'Debuggability, browser story', 'Scaling stateful connections'],
    ] },
    { t: 'quiz', q: 'Two internal microservices exchange millions of small messages per minute and you control both. Best fit?', options: ['REST + JSON', 'GraphQL', 'gRPC', 'WebSockets'], answer: 2, why: 'Binary Protobuf, HTTP/2 multiplexing and generated typed clients make gRPC ideal for internal service-to-service calls.' },
    { t: 'hand', text: 'Interview me "which pick karoge?" ka safe answer: "Default REST. GraphQL jab bahut clients ko flexible data chahiye. gRPC internal services ke beech. WebSocket/SSE sirf jahan real-time push chahiye." Phir reason do.', tone: 'violet' },
    { t: 'h3', text: 'Scaling WebSockets' },
    { t: 'p', text: 'Each connection is stateful and pinned to one server. With 3 servers, a message to user A on server 1 must reach user B on server 3, so servers publish through a shared bus (Redis pub/sub, NATS, Kafka). Load balancers need sticky routing or you handle reconnects gracefully with message ids so clients can resume.' },
    { t: 'qa', title: 'Interview round', items: [
      { q: 'When would you not choose GraphQL?', a: 'Simple CRUD with one client, heavy HTTP/CDN caching needs, file-upload-heavy APIs, or small teams who do not want to manage schema, resolvers, N+1 and query-cost protection.' },
      { q: 'What is the N+1 problem?', a: 'Fetching a list (1 query) then querying related data once per item (N queries). Fix with batching (DataLoader, SQL joins, `IN` queries) or eager loading.' },
      { q: 'Polling vs long-polling vs SSE vs WebSocket?', a: 'Polling asks repeatedly (wasteful). Long-polling holds a request open until data arrives. SSE keeps one HTTP stream open, server to client only. WebSocket is full-duplex over a persistent connection.' },
      { q: 'Why is gRPC fast?', a: 'Compact binary Protobuf encoding, HTTP/2 multiplexing and header compression, persistent connections, and generated code avoiding runtime parsing overhead.' },
    ] },
    { t: 'keypoints', items: [
      'REST is the default. Choose others for a specific reason you can state.',
      'GraphQL: one endpoint, client-shaped responses; watch N+1 and query cost.',
      'gRPC: Protobuf + HTTP/2, ideal for internal service calls and streaming.',
      'WebSocket: persistent full-duplex; SSE is simpler for one-way push.',
      'Stateful connections are the hard part of scaling real-time systems.',
    ] },
  ],
};

const authn = {
  id: 'authn-passwords', title: 'Authentication, Authorization & Passwords', minutes: 20, part: 'Part 2 · Authentication',
  summary: 'AuthN vs AuthZ, why plain-text and fast hashes fail, and how to store passwords with bcrypt or Argon2.',
  blocks: [
    { t: 'h', text: 'Authentication vs Authorization' },
    { t: 'compare', left: { title: 'Authentication (AuthN)', tone: 'neutral', items: ['"Who are you?"', 'Proves identity: password, OTP, passkey, social login', 'Happens first', 'Failure: **401**'] }, right: { title: 'Authorization (AuthZ)', tone: 'neutral', items: ['"What may you do?"', 'Checks roles, permissions, ownership', 'Happens on every protected action', 'Failure: **403**'] } },
    { t: 'analogy', title: 'Airport', text: 'Passport + boarding pass check at the gate is **authentication**. Whether your ticket lets you into the business lounge or only economy is **authorization**. Ek baar gate cross kiya matlab har jagah jaa sakte ho, aisa nahi hota.' },
    { t: 'diagram', kind: 'flow', title: 'Every protected request', direction: 'row', steps: [
      { label: 'Request', sub: 'cookie or token' },
      { label: 'Authenticate', sub: 'who is this?', tone: 'cyan' },
      { label: 'Authorize', sub: 'allowed here?', tone: 'amber' },
      { label: 'Handler', sub: 'business logic', tone: 'green' },
    ], edges: ['401 if unknown', '403 if denied', 'ok'] },
    { t: 'callout', kind: 'remember', title: 'Authentication factors', text: 'Something you **know** (password), **have** (phone, hardware key), **are** (fingerprint). Multi-factor auth (MFA) combines two different categories. Two passwords is not MFA.' },
    { t: 'h', text: 'Never store plain passwords' },
    { t: 'p', text: 'Databases leak. SQL injection, a stolen backup, a bribed employee, a misconfigured S3 bucket. If you stored passwords in plain text, every user is compromised everywhere, because people reuse passwords. Your job is to make a leaked database as useless as possible.' },
    { t: 'table', title: 'The evolution of password storage', head: ['Approach', 'Verdict', 'Why'], rows: [
      ['Plain text', 'Catastrophic', 'Leak = everything exposed'],
      ['Encryption (AES)', 'Wrong tool', 'Reversible; if the key leaks all passwords leak. You never need to read a password back'],
      ['`MD5` / `SHA-1` / `SHA-256`', 'Not enough', 'Designed to be FAST. A GPU tries billions of guesses per second; rainbow tables precomputed'],
      ['Hash + salt', 'Better', 'Random per-user salt kills rainbow tables, but still fast to brute-force'],
      ['**Slow adaptive hash** (Argon2id, scrypt, bcrypt, PBKDF2)', '**Correct**', 'Deliberately expensive, salted, tunable as hardware improves'],
    ] },
    { t: 'diagram', kind: 'seq', title: 'Signup and login with password hashing', actors: ['Client', 'API', 'Database'], messages: [
      { from: 0, to: 1, text: 'POST /signup  {email, password}' },
      { from: 1, to: 1, text: 'hash = argon2id(password + random salt)' },
      { from: 1, to: 2, text: 'INSERT user(email, hash)' },
      { from: 1, to: 0, text: '201 Created', dashed: true },
      { from: 0, to: 1, text: 'POST /login  {email, password}' },
      { from: 1, to: 2, text: 'SELECT hash WHERE email' },
      { from: 2, to: 1, text: 'stored hash (contains salt + params)', dashed: true },
      { from: 1, to: 1, text: 'verify(password, hash) in constant time' },
      { from: 1, to: 0, text: 'session cookie or tokens', dashed: true },
    ] },
    { t: 'h', text: 'Salt, pepper, cost' },
    { t: 'cards', items: [
      { icon: '🧂', title: 'Salt', text: 'Random bytes per user, stored next to the hash. Two users with the same password get different hashes. Libraries generate and embed it for you.' },
      { icon: '🌶️', title: 'Pepper', text: 'Optional secret kept OUTSIDE the database (env/KMS), mixed in via HMAC. Helps if only the DB leaks.' },
      { icon: '⏱️', title: 'Cost factor', text: 'Work you force per guess. Tune so one hash takes roughly 100-500 ms on your server.' },
      { icon: '🧠', title: 'Memory hardness', text: 'Argon2/scrypt need lots of RAM per guess, which makes GPU/ASIC cracking far more expensive.' },
    ] },
    { t: 'table', title: 'bcrypt vs Argon2id', head: ['', 'bcrypt', 'Argon2id'], rows: [
      ['Age', '1999, battle-tested', '2015 winner of the Password Hashing Competition'],
      ['Memory hard', 'Only slightly (4 KB)', 'Yes, configurable'],
      ['Gotchas', 'Truncates input at **72 bytes**; NUL bytes', 'Needs sensible memory/time parameters'],
      ['Guidance (OWASP)', 'Acceptable for legacy; cost factor 10 or higher', '**First choice**; minimum around 19 MiB memory, 2 iterations, 1 parallelism'],
      ['Node packages', '`bcrypt` (native), `bcryptjs` (pure JS)', '`argon2`'],
    ] },
    { t: 'code', lang: 'js', title: 'Password hashing with Argon2id', code: `import argon2 from 'argon2';

const OPTIONS = {
  type: argon2.argon2id,
  memoryCost: 19 * 1024,  // KiB -> 19 MiB (OWASP minimum)
  timeCost: 2,
  parallelism: 1,
};

export async function hashPassword(plain) {
  return argon2.hash(plain, OPTIONS);
}

export async function verifyPassword(hash, plain) {
  try {
    return await argon2.verify(hash, plain);
  } catch {
    return false;
  }
}

// stored string looks like:
// $argon2id$v=19$m=19456,t=2,p=1$<salt>$<hash>`, notes: [
      { line: 4, text: 'argon2id mixes data-dependent and independent access: resists GPU and side-channel attacks' },
      { line: 5, text: 'Raise these over time; start with the OWASP minimum and benchmark on your hardware' },
      { line: 15, text: 'verify() compares in constant time and reads params from the hash itself' },
      { line: 22, text: 'Algorithm, params and salt are all inside the string, so you can upgrade later' },
    ] },
    { t: 'code', lang: 'js', title: 'Signup / login routes with bcrypt', code: `import bcrypt from 'bcrypt';

const COST = 12;
// pre-computed hash used to equalise timing when the email is unknown
const DUMMY_HASH = await bcrypt.hash('not-a-real-password', COST);

router.post('/signup', async (req, res) => {
  const { email, password } = signupSchema.parse(req.body);
  if (password.length < 10) return res.status(422).json({ title: 'Password too short' });

  const passwordHash = await bcrypt.hash(password, COST);
  try {
    const user = await users.insert({ email: email.toLowerCase(), passwordHash });
    res.status(201).json({ id: user.id });
  } catch (e) {
    if (e.code === '23505') return res.status(409).json({ title: 'Email already registered' });
    throw e;
  }
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await users.findByEmail(email.toLowerCase());
  const ok = await bcrypt.compare(password, user?.passwordHash ?? DUMMY_HASH);

  if (!user || !ok) {
    return res.status(401).json({ title: 'Invalid email or password' });
  }
  res.json(await startSession(user, res));
});`, notes: [
      { line: 3, text: 'Cost 12 = 2^12 rounds. Each +1 doubles the work' },
      { line: 5, text: 'Without this, "unknown email" returns faster than "wrong password": a timing side-channel for user enumeration' },
      { line: 8, text: 'NIST guidance: favour length (8+ minimum, 15 for single-factor) over silly composition rules' },
      { line: 13, text: 'Postgres unique-violation code' },
      { line: 22, text: 'bcrypt.compare is constant-time and handles the embedded salt' },
      { line: 25, text: 'Same message for both failures: do not reveal which part was wrong' },
    ] },
    { t: 'callout', kind: 'mistake', title: 'bcrypt is blocking? Not quite, but mind the pool', text: 'The native `bcrypt` package runs hashing on libuv’s threadpool (default 4 threads), so a flood of login attempts can starve other async work like file/DNS operations. Rate-limit logins, and consider a bigger `UV_THREADPOOL_SIZE`. The pure-JS `bcryptjs` is slower and does block the event loop.' },
    { t: 'quiz', q: 'Why is SHA-256 alone a bad choice for passwords?', options: ['It is broken cryptographically', 'It is too slow', 'It is extremely fast, so attackers can test billions of guesses per second', 'It cannot be salted'], answer: 2, why: 'SHA-256 is a fine general hash but built for speed. Password hashing needs deliberate slowness (and memory hardness).' },
    { t: 'h', text: 'Password policy that is actually good (2025 view)' },
    { t: 'list', items: [
      '**Length over complexity**: allow long passphrases (up to 64+ chars, spaces and Unicode OK). NIST SP 800-63B discourages forced symbol rules and periodic rotation.',
      'Check against **breached password lists** (the Have I Been Pwned range API uses k-anonymity, so you send only 5 hash chars).',
      'Rate-limit and add progressive delays or lockouts per account **and** per IP.',
      'Offer **MFA**, ideally **passkeys** (WebAuthn): phishing-resistant, no shared secret to leak.',
      'Account recovery is part of auth: a weak "forgot password" flow undoes a strong hash.',
    ] },
    { t: 'h', text: 'Forgot password done safely' },
    { t: 'steps', items: [
      { title: 'Request', text: 'User enters email. Always reply "if that account exists, we sent a link" so attackers cannot enumerate emails.' },
      { title: 'Generate a token', text: '32 random bytes from `crypto.randomBytes`. Store only its **SHA-256 hash**, with expiry (15-30 min) and single-use flag.' },
      { title: 'Email the link', text: '`https://app.com/reset?token=...`. Over HTTPS only; keep it out of analytics URLs (use `Referrer-Policy: no-referrer`).' },
      { title: 'Set new password', text: 'Verify token hash + expiry, hash the new password, mark token used, **revoke all existing sessions**, notify the user by email.' },
    ] },
    { t: 'hand', text: 'Dhyan se: password reset token ko bhi password ki tarah treat karo. Token seedha DB me store kiya aur DB leak hua toh attacker kisi ka bhi account reset kar dega. Hash karke store karo.', tone: 'pink' },
    { t: 'qa', title: 'Interview round', items: [
      { q: 'Why do we salt passwords?', a: 'A unique random salt per password makes identical passwords hash differently and defeats precomputed rainbow tables, forcing the attacker to crack each hash separately.' },
      { q: 'Encryption vs hashing?', a: 'Encryption is two-way (decrypt with a key). Hashing is one-way. For passwords you only need to *verify*, so use hashing; storing recoverable passwords is a liability.' },
      { q: 'Why bcrypt/Argon2 instead of SHA-256?', a: 'They are intentionally slow and tunable (and Argon2 is memory-hard), making large-scale guessing expensive. SHA-256 is optimised for speed, which helps the attacker.' },
      { q: 'How do you prevent user enumeration?', a: 'Identical responses and timing for existing and non-existing accounts on login, signup-confirmation and reset flows; rate limiting; generic messages.' },
      { q: 'How would you migrate from MD5 to Argon2 without forcing a reset?', a: 'Wrap: store argon2(md5hash) now for everyone. On each successful login, rehash the plain password with Argon2 alone and mark the row upgraded. Verification code picks the scheme from a version column.' },
    ] },
    { t: 'keypoints', items: [
      'AuthN = who you are (401). AuthZ = what you may do (403).',
      'Never store plain or reversibly encrypted passwords; never use fast hashes alone.',
      'Use Argon2id (first choice) or bcrypt; the salt and parameters live inside the stored string.',
      'Same error and equal timing for unknown user and wrong password.',
      'Prefer length, breach checks, rate limits and MFA/passkeys over silly complexity rules.',
      'Reset tokens: random, hashed at rest, short-lived, single-use; revoke sessions after reset.',
    ] },
  ],
};

const sessionsJwt = {
  id: 'sessions-vs-jwt', title: 'Sessions vs JWT: Full Flows', minutes: 25, part: 'Part 2 · Authentication',
  summary: 'Server-side sessions, JWT anatomy, access + refresh tokens with rotation, and exactly where to store them.',
  blocks: [
    { t: 'h', text: 'The core problem: remembering a logged-in user' },
    { t: 'p', text: 'HTTP is stateless, yet after login the user expects every request to be "them". There are two families of solutions. **Stateful**: the server keeps a record and gives the client an opaque ID (**session**). **Stateless**: the server gives the client a signed, self-contained proof that it can verify without any lookup (**JWT**).' },
    { t: 'h', text: 'Session-based auth' },
    { t: 'diagram', kind: 'seq', title: 'Session login flow', actors: ['Browser', 'API', 'Session store (Redis)'], messages: [
      { from: 0, to: 1, text: 'POST /login {email, password}' },
      { from: 1, to: 1, text: 'verify password hash' },
      { from: 1, to: 2, text: 'SET sess:ab12 = {userId:7, role:"user"} EX 7d' },
      { from: 1, to: 0, text: '200  Set-Cookie: sid=ab12; HttpOnly; Secure; SameSite=Lax', dashed: true },
      { from: 0, to: 1, text: 'GET /api/me  Cookie: sid=ab12' },
      { from: 1, to: 2, text: 'GET sess:ab12' },
      { from: 2, to: 1, text: '{userId:7, role:"user"}', dashed: true },
      { from: 1, to: 0, text: '200 {id:7, ...}', dashed: true },
      { from: 0, to: 1, text: 'POST /logout' },
      { from: 1, to: 2, text: 'DEL sess:ab12  (instant revocation)' },
    ] },
    { t: 'code', lang: 'js', title: 'Sessions with express-session + Redis', code: `import session from 'express-session';
import { RedisStore } from 'connect-redis';
import { createClient } from 'redis';

const redis = createClient({ url: process.env.REDIS_URL });
await redis.connect();

app.set('trust proxy', 1);

app.use(session({
  store: new RedisStore({ client: redis, prefix: 'sess:' }),
  name: 'sid',
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  rolling: false,
  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  },
}));

router.post('/login', async (req, res) => {
  const user = await authenticate(req.body);
  if (!user) return res.status(401).json({ title: 'Invalid credentials' });

  req.session.regenerate((err) => {
    if (err) throw err;
    req.session.userId = user.id;
    res.json({ ok: true });
  });
});

router.post('/logout', (req, res) => {
  req.session.destroy(() => {
    res.clearCookie('sid');
    res.status(204).end();
  });
});`, notes: [
      { line: 8, text: 'Behind nginx/ELB, tell Express to trust the proxy or Secure cookies will not be set' },
      { line: 10, text: 'Session data lives in Redis; only an id travels to the browser' },
      { line: 13, text: 'Do not create empty sessions for anonymous visitors' },
      { line: 18, text: 'Flags from Lecture 1: JS cannot read it; HTTPS only; mostly CSRF-safe' },
      { line: 29, text: 'regenerate() issues a NEW id at login: prevents session fixation attacks' },
      { line: 36, text: 'Deleting the server record = true logout' },
    ] },
    { t: 'h', text: 'JWT: JSON Web Token' },
    { t: 'p', text: 'A JWT is three Base64URL strings joined by dots: **header.payload.signature**. The server signs the first two parts with a secret or private key. Anyone can *read* the payload; only the key holder can *create or alter* a valid one.' },
    { t: 'diagram', kind: 'layers', title: 'JWT anatomy: xxxxx.yyyyy.zzzzz', layers: [
      { label: 'HEADER', sub: '{ "alg": "RS256", "typ": "JWT", "kid": "2026-key-1" }: how it was signed, which key', tone: 'pink' },
      { label: 'PAYLOAD (claims)', sub: '{ "sub": "u_7", "role": "user", "iat": 1760000000, "exp": 1760000900, "iss": "api.jobreadyu.com", "aud": "web" }', tone: 'violet' },
      { label: 'SIGNATURE', sub: 'RSASHA256( base64url(header) + "." + base64url(payload), privateKey )', tone: 'cyan' },
    ] },
    { t: 'table', title: 'Registered claims worth knowing', head: ['Claim', 'Meaning', 'Check it?'], rows: [
      ['`sub`', 'Subject: user id', 'Use as identity'],
      ['`exp`', 'Expiry (unix seconds)', '**Always**; libraries do it'],
      ['`iat` / `nbf`', 'Issued at / not before', 'Optional'],
      ['`iss`', 'Issuer', 'Verify equals your auth server'],
      ['`aud`', 'Audience: who it is for', 'Verify; stops tokens being replayed to a different API'],
      ['`jti`', 'Unique token id', 'Needed for revocation lists / replay detection'],
    ] },
    { t: 'callout', kind: 'warn', title: 'JWT is signed, NOT encrypted', text: 'Paste any JWT into jwt.io and you can read it. Never put passwords, card numbers or sensitive PII in the payload. (JWE exists for encrypted tokens but is rarely needed.)' },
    { t: 'table', title: 'HS256 vs RS256 / ES256', head: ['', 'HS256 (HMAC)', 'RS256 / ES256 (asymmetric)'], rows: [
      ['Keys', 'One shared secret', 'Private key signs, public key verifies'],
      ['Who can mint tokens', 'Anyone holding the secret', 'Only the auth server'],
      ['Best for', 'Single app that both issues and verifies', 'Microservices, third-party verification, key rotation via JWKS (`/.well-known/jwks.json`)'],
    ] },
    { t: 'code', lang: 'js', title: 'Sign and verify with jsonwebtoken', code: `import jwt from 'jsonwebtoken';

const ACCESS_SECRET = process.env.JWT_ACCESS_SECRET; // 32+ random bytes

export function signAccessToken(user) {
  return jwt.sign(
    { sub: String(user.id), role: user.role },
    ACCESS_SECRET,
    { algorithm: 'HS256', expiresIn: '15m', issuer: 'api.jobreadyu.com', audience: 'web' },
  );
}

export function requireAuth(req, res, next) {
  const header = req.get('Authorization') ?? '';
  const [scheme, token] = header.split(' ');
  if (scheme !== 'Bearer' || !token) return res.status(401).json({ title: 'Missing token' });

  try {
    req.user = jwt.verify(token, ACCESS_SECRET, {
      algorithms: ['HS256'],
      issuer: 'api.jobreadyu.com',
      audience: 'web',
    });
    next();
  } catch (e) {
    const expired = e.name === 'TokenExpiredError';
    res.status(401).json({ title: expired ? 'Token expired' : 'Invalid token' });
  }
}`, notes: [
      { line: 6, text: 'Keep the payload small and non-sensitive; it is sent on every request' },
      { line: 8, text: 'Short life (5-15 min) limits damage from theft' },
      { line: 18, text: 'Pin the algorithm list. Otherwise attackers try alg:none or swap RS256 for HS256 using your public key as the secret' },
      { line: 19, text: 'Always validate iss and aud, not just the signature' },
      { line: 25, text: 'Client uses 401 + "expired" as its cue to call the refresh endpoint' },
    ] },
    { t: 'diagram', kind: 'seq', title: 'Stateless JWT request', actors: ['Client', 'API (any instance)'], messages: [
      { from: 0, to: 1, text: 'GET /api/me  Authorization: Bearer eyJ...' },
      { from: 1, to: 1, text: 'verify signature, exp, iss, aud (no DB / no Redis)' },
      { from: 1, to: 0, text: '200 {id: 7}', dashed: true },
    ] },
    { t: 'h', text: 'The catch: you cannot revoke a JWT' },
    { t: 'p', text: 'A valid JWT is valid until `exp`. Fired an employee? Banned a user? Their access token still works for up to 15 more minutes. The standard answer is **short-lived access tokens + long-lived refresh tokens**.' },
    { t: 'h', text: 'Access + refresh token flow with rotation' },
    { t: 'diagram', kind: 'seq', title: 'Access / refresh lifecycle', actors: ['Client', 'API', 'DB (refresh tokens)'], messages: [
      { from: 0, to: 1, text: 'POST /auth/login' },
      { from: 1, to: 2, text: 'store hash(refresh R1), family F, expires 30d' },
      { from: 1, to: 0, text: 'access JWT (15m) + Set-Cookie refresh=R1 (HttpOnly, Path=/auth)', dashed: true },
      { from: 0, to: 1, text: 'GET /api/data  Bearer access' },
      { from: 1, to: 0, text: '200', dashed: true },
      { from: 0, to: 1, text: '(15m later) GET /api/data  Bearer expired' },
      { from: 1, to: 0, text: '401 token expired', dashed: true },
      { from: 0, to: 1, text: 'POST /auth/refresh  Cookie: refresh=R1' },
      { from: 1, to: 2, text: 'R1 valid & unused? mark used, store R2 (same family)' },
      { from: 1, to: 0, text: 'new access + Set-Cookie refresh=R2', dashed: true },
      { from: 0, to: 1, text: 'attacker replays R1' },
      { from: 1, to: 2, text: 'R1 already used -> revoke ENTIRE family F' },
      { from: 1, to: 0, text: '401, everyone must log in again', dashed: true },
    ] },
    { t: 'p', text: '**Refresh token rotation**: each refresh returns a brand-new refresh token and invalidates the old one. If an old one ever reappears, someone stole it, so you revoke the whole family. Refresh tokens are stored (hashed) in your DB, which gives you the revocation power JWTs lack.' },
    { t: 'code', lang: 'js', title: 'Refresh endpoint with rotation + reuse detection', code: `import { randomBytes, createHash } from 'node:crypto';

const sha256 = (s) => createHash('sha256').update(s).digest('hex');

router.post('/refresh', async (req, res) => {
  const raw = req.cookies.refresh;
  if (!raw) return res.status(401).end();

  const row = await refreshTokens.findByHash(sha256(raw));
  if (!row || row.expiresAt < new Date()) return res.status(401).end();

  if (row.usedAt) {
    await refreshTokens.revokeFamily(row.familyId);
    return res.status(401).json({ title: 'Token reuse detected' });
  }

  await refreshTokens.markUsed(row.id);

  const next = randomBytes(48).toString('base64url');
  await refreshTokens.insert({
    hash: sha256(next),
    familyId: row.familyId,
    userId: row.userId,
    expiresAt: new Date(Date.now() + 30 * 864e5),
  });

  const user = await users.findById(row.userId);
  res.cookie('refresh', next, {
    httpOnly: true, secure: true, sameSite: 'strict',
    path: '/auth', maxAge: 30 * 864e5,
  });
  res.json({ accessToken: signAccessToken(user) });
});`, notes: [
      { line: 1, text: 'Refresh tokens are opaque random strings, not JWTs: nothing to decode, easy to revoke' },
      { line: 8, text: 'Look up by hash; a DB leak does not reveal usable tokens' },
      { line: 11, text: 'A used token coming back = theft or a bug. Kill the family' },
      { line: 25, text: 'path: /auth means the browser sends this cookie only to refresh/logout' },
    ] },
    { t: 'hand', text: 'Race condition alert: two browser tabs refresh at the same moment and the second one looks like "reuse". Real apps allow a tiny grace window (10-30 s) or serialise refresh on the client.', tone: 'amber' },
    { t: 'h', text: 'Where should the client store tokens?' },
    { t: 'table', title: 'Storage options', head: ['Place', 'XSS can read it?', 'CSRF risk?', 'Verdict'], rows: [
      ['`localStorage` / `sessionStorage`', '**Yes**', 'No (manual header)', 'Easy but one XSS = stolen token. Avoid for long-lived tokens'],
      ['JS memory (variable)', 'Only while running script is on page', 'No', 'Good for the short access token; lost on reload (refresh gets it back)'],
      ['`HttpOnly` cookie', 'No', 'Yes, mitigate with SameSite + CSRF token', '**Best** for refresh token or session id'],
    ] },
    { t: 'callout', kind: 'tip', title: 'A solid default for a SPA + API', text: 'Access JWT in memory (15 min). Refresh token in an `HttpOnly; Secure; SameSite=Strict; Path=/auth` cookie, rotated on use. On page load the app silently calls `/auth/refresh` to get a fresh access token. If your frontend and API share a site, plain cookie sessions are even simpler and just as secure.' },
    { t: 'h', text: 'Sessions vs JWT: honest comparison' },
    { t: 'table', head: ['', 'Server session', 'JWT (stateless)'], rows: [
      ['State', 'Server stores it (Redis/DB)', 'Client carries it; no lookup'],
      ['Revocation', '**Instant** (delete the record)', 'Hard: wait for exp or keep a denylist (then it is stateful again)'],
      ['Scaling', 'Needs shared store across instances', 'Any instance verifies independently'],
      ['Payload size per request', 'Tiny id', 'Larger (hundreds of bytes)'],
      ['Changed permissions', 'Visible immediately', 'Stale until expiry'],
      ['Best for', 'Classic web apps, same-site SPAs, admin panels', 'Microservices, mobile apps, cross-domain APIs, short-lived delegated access'],
    ] },
    { t: 'callout', kind: 'interview', title: 'The mature answer', text: '"JWTs are not better than sessions; they trade revocation for statelessness. If I need instant logout, I keep sessions. If services must verify identity without calling an auth service, I use short-lived JWTs with refresh tokens."' },
    { t: 'quiz', q: 'An access token is valid for 15 minutes. A user’s account is banned at minute 2. What happens with a pure stateless JWT check?', options: ['Request fails immediately', 'The token still works until it expires', 'The server emails the user', 'The refresh token is auto-invalidated and blocks API calls'], answer: 1, why: 'Stateless verification only checks the signature and expiry. Ban takes effect at next refresh (or via a denylist check).' },
    { t: 'qa', title: 'Interview round', items: [
      { q: 'What is session fixation?', a: 'An attacker plants a known session id in the victim’s browser, the victim logs in, and the attacker now shares the authenticated session. Fix: issue a new session id on login (`regenerate`).' },
      { q: 'What is the `alg: none` attack?', a: 'Old libraries accepted tokens whose header says no signature. Attackers forged any payload. Mitigate by whitelisting algorithms at verify time and using up-to-date libraries.' },
      { q: 'Why not store JWT in localStorage?', a: 'Any XSS (including a compromised npm dependency or ad script) can read it and exfiltrate it. HttpOnly cookies are unreadable by JavaScript.' },
      { q: 'How would you implement logout with JWTs?', a: 'Delete client tokens, revoke the refresh token server-side, and optionally put the access token’s `jti` on a short-TTL denylist (Redis) until it would have expired.' },
      { q: 'Does HttpOnly stop CSRF?', a: 'No. HttpOnly stops JS from reading the cookie (XSS theft). The browser still attaches it automatically to cross-site requests, so you need SameSite and/or CSRF tokens.' },
    ] },
    { t: 'keypoints', items: [
      'Sessions: opaque id in a cookie, state in Redis; instant revocation, needs a shared store.',
      'JWT = header.payload.signature; signed not encrypted; verify alg, exp, iss, aud.',
      'You cannot revoke a JWT early; use 5-15 minute access tokens plus rotating, hashed, server-stored refresh tokens.',
      'Reuse of an old refresh token means theft: revoke the whole family.',
      'Prefer HttpOnly cookies for long-lived credentials; keep access tokens in memory.',
      'Regenerate session id on login to stop fixation.',
    ] },
  ],
};

const passwordless = {
  id: 'otp-magic-oauth', title: 'OTP, Magic Links, OAuth2 & OIDC', minutes: 24, part: 'Part 2 · Authentication',
  summary: 'Passwordless logins, "Login with Google" step by step, PKCE, scopes, and the OAuth vs OIDC difference.',
  blocks: [
    { t: 'h', text: 'Passwordless: OTP and magic links' },
    { t: 'p', text: 'Indian apps live on OTP: type your phone number, get 6 digits, done. The idea works because the user proves they control a phone or inbox. It removes password storage and reuse problems, but your OTP flow becomes the new attack surface (brute force, SMS pumping, SIM swap, interception).' },
    { t: 'diagram', kind: 'seq', title: 'Email/phone OTP login', actors: ['App', 'API', 'Redis', 'SMS / Email'], messages: [
      { from: 0, to: 1, text: 'POST /otp/request {phone}' },
      { from: 1, to: 1, text: 'rate-limit check (per phone + per IP)' },
      { from: 1, to: 2, text: 'SET otp:phone = hash(123456), EX 300, attempts=0' },
      { from: 1, to: 3, text: 'send "123456"' },
      { from: 1, to: 0, text: '202 Accepted (same reply for any number)', dashed: true },
      { from: 0, to: 1, text: 'POST /otp/verify {phone, code}' },
      { from: 1, to: 2, text: 'GET otp:phone, attempts++' },
      { from: 2, to: 1, text: 'hash matches & attempts <= 5', dashed: true },
      { from: 1, to: 2, text: 'DEL otp:phone (single use)' },
      { from: 1, to: 0, text: 'session / tokens', dashed: true },
    ] },
    { t: 'code', lang: 'js', title: 'OTP request and verify', code: `import { randomInt, createHmac, timingSafeEqual } from 'node:crypto';

const hmac = (code) => createHmac('sha256', process.env.OTP_PEPPER).update(code).digest();

router.post('/otp/request', otpLimiter, async (req, res) => {
  const { phone } = phoneSchema.parse(req.body);
  const code = String(randomInt(0, 1_000_000)).padStart(6, '0');

  await redis.hSet(\`otp:\${phone}\`, { h: hmac(code).toString('hex'), tries: 0 });
  await redis.expire(\`otp:\${phone}\`, 300);
  await sms.send(phone, \`\${code} is your JobReadyU code. Valid 5 min. Do not share.\`);

  res.status(202).json({ message: 'If the number is valid, a code was sent.' });
});

router.post('/otp/verify', otpLimiter, async (req, res) => {
  const { phone, code } = req.body;
  const key = \`otp:\${phone}\`;
  const rec = await redis.hGetAll(key);
  if (!rec.h) return res.status(401).json({ title: 'Invalid or expired code' });

  if (await redis.hIncrBy(key, 'tries', 1) > 5) {
    await redis.del(key);
    return res.status(429).json({ title: 'Too many attempts' });
  }

  const ok = timingSafeEqual(Buffer.from(rec.h, 'hex'), hmac(String(code)));
  if (!ok) return res.status(401).json({ title: 'Invalid or expired code' });

  await redis.del(key);
  const user = await users.upsertByPhone(phone);
  res.json(await startSession(user, res));
});`, notes: [
      { line: 7, text: 'randomInt is cryptographically secure; Math.random() is NOT acceptable for OTPs' },
      { line: 9, text: 'Store a keyed hash, not the code, and expire quickly' },
      { line: 12, text: 'Identical response whether or not the number exists' },
      { line: 22, text: '6 digits = 1,000,000 possibilities; cap tries or it is brute-forceable' },
      { line: 27, text: 'Constant-time compare and single use' },
    ] },
    { t: 'callout', kind: 'warn', title: 'SMS OTP hazards', text: '**SMS pumping**: bots trigger thousands of OTPs to premium numbers and you pay the bill. Add per-IP/device limits, CAPTCHA, and block unused country codes. SMS is also weak against SIM-swap, so for high-value accounts prefer authenticator apps (TOTP) or passkeys.' },
    { t: 'h3', text: 'Magic links' },
    { t: 'p', text: 'Same idea over email: send a link containing a random single-use token (e.g. 15 min expiry). Clicking it logs the user in. Rules: store only the token **hash**, bind it to the device that requested it if possible (prevents someone forwarding the link), make the GET only show a "Confirm login" button (email scanners prefetch links and would burn a single-use token), and never log full URLs.' },
    { t: 'table', title: 'Second-factor options ranked', head: ['Method', 'Phishable?', 'Notes'], rows: [
      ['SMS OTP', 'Yes, plus SIM swap', 'Better than nothing; convenient'],
      ['TOTP app (Google Authenticator)', 'Yes (user can be tricked to type it)', 'Shared secret + time, 30 s codes'],
      ['Push approval', 'Partly (fatigue attacks)', 'Use number matching'],
      ['Passkey / WebAuthn / FIDO2', '**No**', 'Public-key crypto bound to the real domain; the future'],
    ] },
    { t: 'h', text: 'OAuth 2.0: delegated authorization' },
    { t: 'p', text: 'Before OAuth, "let this app read your Gmail contacts" meant giving it your Google password. **OAuth 2.0** lets you grant an app *limited, revocable access* without sharing credentials. It is an **authorization** framework. Memorise the four roles.' },
    { t: 'cards', items: [
      { icon: '👤', title: 'Resource Owner', text: 'The user who owns the data.' },
      { icon: '📱', title: 'Client', text: 'Your app, asking for access.' },
      { icon: '🔐', title: 'Authorization Server', text: 'Google’s login/consent system. Issues tokens.' },
      { icon: '🗃️', title: 'Resource Server', text: 'The API holding the data (Google People API). Accepts access tokens.' },
    ] },
    { t: 'h', text: 'OpenID Connect: login on top of OAuth' },
    { t: 'p', text: 'OAuth alone says "this token may read contacts"; it does not clearly say who the user is. **OpenID Connect (OIDC)** adds an identity layer: the `openid` scope plus an **ID token**, a JWT describing the user (`sub`, `email`, `name`, `iss`, `aud`, `nonce`). **"Login with Google" = OIDC.**' },
    { t: 'compare', left: { title: 'OAuth 2.0', tone: 'neutral', items: ['Authorization: "what can this app access?"', 'Result: **access token** (opaque or JWT) for APIs', 'Scopes like `calendar.readonly`'] }, right: { title: 'OpenID Connect', tone: 'good', items: ['Authentication: "who is this user?"', 'Result: **ID token** (JWT) for your app', 'Scopes: `openid profile email`'] } },
    { t: 'h', text: 'Authorization Code flow with PKCE (the one to use)' },
    { t: 'diagram', kind: 'seq', title: '"Login with Google" step by step', actors: ['User / Browser', 'Your App (backend)', 'Google Auth Server', 'Google APIs'], messages: [
      { from: 0, to: 1, text: '1. Click "Login with Google"' },
      { from: 1, to: 1, text: '2. make state, nonce, code_verifier; code_challenge = SHA256(verifier)' },
      { from: 1, to: 0, text: '3. 302 to accounts.google.com/o/oauth2/v2/auth?client_id&redirect_uri&scope=openid email profile&state&nonce&code_challenge&response_type=code', dashed: true },
      { from: 0, to: 2, text: '4. user signs in + consents' },
      { from: 2, to: 0, text: '5. 302 to redirect_uri?code=AUTH_CODE&state=...', dashed: true },
      { from: 0, to: 1, text: '6. GET /auth/google/callback?code&state' },
      { from: 1, to: 1, text: '7. check state matches' },
      { from: 1, to: 2, text: '8. POST /token {code, code_verifier, client_id, client_secret}' },
      { from: 2, to: 1, text: '9. access_token + id_token (+ refresh_token)', dashed: true },
      { from: 1, to: 1, text: '10. verify id_token (signature via JWKS, iss, aud, exp, nonce)' },
      { from: 1, to: 3, text: '11. (optional) call API with access_token' },
      { from: 1, to: 0, text: '12. find/create local user, start YOUR session', dashed: true },
    ] },
    { t: 'table', title: 'Why each parameter exists', head: ['Parameter', 'Purpose', 'Attack it stops'], rows: [
      ['`state`', 'Random value stored before redirect, compared on callback', 'CSRF on the callback (attacker logs you into their account)'],
      ['`nonce`', 'Random value echoed inside the ID token', 'ID token replay'],
      ['`code_verifier` / `code_challenge`', 'PKCE: proof the app exchanging the code is the one that started the flow', 'Authorization code interception'],
      ['`redirect_uri` (exact match)', 'Pre-registered callback URL', 'Open-redirect / code theft'],
      ['`scope`', 'What access is requested (minimum necessary)', 'Over-privileged tokens'],
      ['`code` is short-lived and single-use', 'Front-channel carries only the code, tokens go back-channel', 'Tokens leaking via browser history'],
    ] },
    { t: 'code', lang: 'js', title: 'Google login in Express with openid-client', code: `import * as client from 'openid-client';

const config = await client.discovery(
  new URL('https://accounts.google.com'),
  process.env.GOOGLE_CLIENT_ID,
  process.env.GOOGLE_CLIENT_SECRET,
);
const REDIRECT = 'https://api.jobreadyu.com/auth/google/callback';

router.get('/auth/google', async (req, res) => {
  const codeVerifier = client.randomPKCECodeVerifier();
  const codeChallenge = await client.calculatePKCECodeChallenge(codeVerifier);
  const state = client.randomState();
  const nonce = client.randomNonce();

  req.session.oauth = { codeVerifier, state, nonce };

  const url = client.buildAuthorizationUrl(config, {
    redirect_uri: REDIRECT,
    scope: 'openid email profile',
    code_challenge: codeChallenge,
    code_challenge_method: 'S256',
    state,
    nonce,
  });
  res.redirect(url.href);
});

router.get('/auth/google/callback', async (req, res) => {
  const saved = req.session.oauth;
  if (!saved) return res.status(400).send('Login expired');

  const currentUrl = new URL(req.originalUrl, 'https://api.jobreadyu.com');
  const tokens = await client.authorizationCodeGrant(config, currentUrl, {
    pkceCodeVerifier: saved.codeVerifier,
    expectedState: saved.state,
    expectedNonce: saved.nonce,
  });

  const claims = tokens.claims();
  if (!claims.email_verified) return res.status(403).send('Email not verified');

  const user = await users.upsertByOAuth({
    provider: 'google',
    providerId: claims.sub,
    email: claims.email,
    name: claims.name,
  });

  delete req.session.oauth;
  req.session.regenerate(() => {
    req.session.userId = user.id;
    res.redirect('https://app.jobreadyu.com/dashboard');
  });
});`, notes: [
      { line: 3, text: 'Discovery reads Google’s endpoints and JWKS from /.well-known/openid-configuration' },
      { line: 11, text: 'PKCE verifier is secret, challenge is its SHA-256: safe to send' },
      { line: 16, text: 'Park the secrets server-side, tied to this browser’s session' },
      { line: 36, text: 'The library exchanges the code and checks state, nonce, signature, iss, aud, exp' },
      { line: 42, text: 'Only trust email if the provider marks it verified' },
      { line: 44, text: 'Key users by (provider, sub): sub never changes, emails do' },
      { line: 52, text: 'After OIDC you issue YOUR OWN session. Google’s token is not your session' },
    ] },
    { t: 'callout', kind: 'remember', title: 'OAuth 2.1 direction (current best practice)', text: 'Always use **Authorization Code + PKCE** (even for confidential clients). The older **Implicit flow** (tokens in the URL fragment) and **Password grant** are deprecated. For machine-to-machine calls use **Client Credentials**. For TVs/CLI use **Device Code**.' },
    { t: 'table', title: 'Grant types today', head: ['Grant', 'Use for', 'Status'], rows: [
      ['Authorization Code + PKCE', 'Web, SPA, mobile, desktop apps with a user', '**Recommended**'],
      ['Client Credentials', 'Service-to-service, cron jobs, no user', 'Good'],
      ['Device Authorization', 'Smart TV, CLI tools (show code, user approves on phone)', 'Good'],
      ['Refresh Token', 'Get new access tokens silently', 'Good (rotate them)'],
      ['Implicit', 'Old SPAs', 'Deprecated'],
      ['Resource Owner Password', 'Apps typing the user’s password themselves', 'Deprecated'],
    ] },
    { t: 'hand', text: 'Common confusion: access token ko ID token mat samajhna. ID token tumhare app ke liye hai (kaun login hua). Access token API ke liye hai (kya access mil sakta hai). Apni API me ID token accept mat karo.', tone: 'violet' },
    { t: 'quiz', q: 'What is the main job of the `state` parameter in the OAuth redirect?', options: ['Tells Google which country the user is in', 'Encrypts the authorization code', 'Binds the callback to the browser that started the flow, preventing login CSRF', 'Selects scopes'], answer: 2, why: 'Your app stores a random state before redirecting and compares it on callback. A mismatch means the callback was not initiated by this browser.' },
    { t: 'h', text: 'Do you build auth yourself?' },
    { t: 'p', text: 'For real products, consider managed or battle-tested options: **Auth.js**, **Passport.js**, **Clerk**, **Auth0**, **Firebase Auth**, **Supabase Auth**, **Keycloak** (self-hosted). Rolling your own crypto and token logic is how bugs happen. But you must understand the flows to configure and debug any of them, which is exactly why interviewers ask.' },
    { t: 'qa', title: 'Interview round', items: [
      { q: 'OAuth vs OIDC?', a: 'OAuth 2.0 is for delegated authorization (access tokens for APIs). OIDC is an identity layer on top that adds the ID token and standard user claims, so it handles authentication ("Login with Google").' },
      { q: 'Why PKCE?', a: 'It binds the authorization code to a secret generated by the client. Even if an attacker intercepts the code (for example via a malicious app on the device or a leaked redirect), they cannot exchange it without the verifier.' },
      { q: 'Why does the redirect URI have to match exactly?', a: 'Otherwise an attacker could register or abuse a lookalike redirect and receive codes or tokens for victims.' },
      { q: 'Access token vs refresh token vs ID token?', a: 'Access token: short-lived, presented to the resource server. Refresh token: long-lived, used only at the auth server to get new access tokens. ID token: JWT proving the user’s identity to the client app.' },
      { q: 'How do you secure an OTP flow?', a: 'Cryptographically random, hashed at rest, 5 minute expiry, single use, limited attempts, rate limits per identifier and IP, generic responses, CAPTCHA against pumping, and offer stronger factors.' },
    ] },
    { t: 'keypoints', items: [
      'OTP and magic links: random, hashed, short-lived, single-use, attempt-limited; beware SMS pumping.',
      'Passkeys (WebAuthn) are phishing-resistant and the direction of travel.',
      'OAuth 2.0 = delegated authorization; OIDC = authentication on top via ID token.',
      'Use Authorization Code + PKCE with state and nonce; exact redirect URIs.',
      'Key social users by provider + sub, trust only verified emails, then issue your own session.',
    ] },
  ],
};

const rbac = {
  id: 'authorization-rbac', title: 'Authorization: RBAC, Permissions & Ownership', minutes: 16, part: 'Part 3 · Authorization & Security',
  summary: 'Roles, permissions, ownership checks, ABAC, multi-tenancy, and the number-one API bug: broken access control.',
  blocks: [
    { t: 'h', text: 'Authorization is where most real breaches happen' },
    { t: 'p', text: 'OWASP ranks **Broken Access Control** as the #1 web risk, and **BOLA** (Broken Object Level Authorization, i.e. IDOR) as #1 on the API Security Top 10. Attackers rarely break your crypto; they change `/orders/42` to `/orders/43` and see if you check.' },
    { t: 'diagram', kind: 'flow', title: 'Three layers of checks', direction: 'row', steps: [
      { label: 'Authenticated?', sub: 'valid session/token', tone: 'cyan' },
      { label: 'Role / permission?', sub: 'may this user type do this action?', tone: 'amber' },
      { label: 'Owns this object?', sub: 'is it THEIR order / tenant?', tone: 'pink' },
    ], edges: ['401 if no', '403 if no'] },
    { t: 'h', text: 'RBAC: Role-Based Access Control' },
    { t: 'p', text: 'Users get **roles**; roles map to **permissions**. You check permissions, not role names, in code, so adding a new role needs no code change.' },
    { t: 'table', title: 'Roles to permissions matrix', head: ['Permission', 'student', 'mentor', 'admin'], rows: [
      ['`course:read`', 'yes', 'yes', 'yes'],
      ['`course:write`', 'no', 'yes', 'yes'],
      ['`submission:create`', 'yes', 'no', 'no'],
      ['`submission:grade`', 'no', 'yes', 'yes'],
      ['`user:delete`', 'no', 'no', 'yes'],
      ['`billing:read`', 'no', 'no', 'yes'],
    ] },
    { t: 'code', lang: 'js', title: 'Permission middleware', code: `const ROLE_PERMISSIONS = {
  student: ['course:read', 'submission:create'],
  mentor:  ['course:read', 'course:write', 'submission:grade'],
  admin:   ['*'],
};

export function can(user, permission) {
  const perms = ROLE_PERMISSIONS[user.role] ?? [];
  return perms.includes('*') || perms.includes(permission);
}

export const requirePermission = (permission) => (req, res, next) => {
  if (!req.user) return res.status(401).json({ title: 'Login required' });
  if (!can(req.user, permission)) return res.status(403).json({ title: 'Forbidden' });
  next();
};

router.post('/courses', requireAuth, requirePermission('course:write'), createCourse);
router.delete('/users/:id', requireAuth, requirePermission('user:delete'), deleteUser);`, notes: [
      { line: 1, text: 'In production this usually lives in a DB table so admins can edit it' },
      { line: 8, text: 'Deny by default: unknown role gets an empty list' },
      { line: 14, text: '401 vs 403, exactly as in Lecture 4' },
      { line: 19, text: 'Middleware chain reads like a policy: authenticate, then authorize, then act' },
    ] },
    { t: 'h', text: 'Ownership checks (the part people forget)' },
    { t: 'p', text: 'A role says what *kind* of user you are. It does not say that order 43 is yours. For every endpoint that takes an id, the query itself must be scoped to the caller.' },
    { t: 'codetabs', tabs: [
      { label: 'Vulnerable (IDOR)', lang: 'js', code: `router.get('/orders/:id', requireAuth, async (req, res) => {
  const order = await orders.findById(req.params.id);
  res.json(order); // any logged-in user can read ANY order
});`, notes: [{ line: 2, text: 'Authenticated, but never checked ownership' }] },
      { label: 'Fixed', lang: 'js', code: `router.get('/orders/:id', requireAuth, async (req, res) => {
  const order = await orders.findOne({
    id: req.params.id,
    userId: req.user.id, // scope in the query itself
  });
  if (!order) return res.status(404).json({ title: 'Not found' });
  res.json(order);
});`, notes: [{ line: 4, text: 'Filter at the data layer so forgetting is hard' }, { line: 6, text: '404 (not 403) avoids confirming the order exists' }] },
    ] },
    { t: 'callout', kind: 'mistake', title: 'Mass assignment', text: '`User.update(req.body)` lets a client send `{"role":"admin"}` and promote themselves. Whitelist the fields (zod schema, DTO) for each endpoint. This is the OWASP API "BOPLA" (Broken Object Property Level Authorization) family.' },
    { t: 'code', lang: 'js', title: 'Safe update with a whitelist', code: `const updateProfile = z.object({
  name: z.string().min(1).max(80).optional(),
  avatarUrl: z.string().url().optional(),
}).strict();

router.patch('/me', requireAuth, async (req, res) => {
  const data = updateProfile.parse(req.body);
  const user = await users.update(req.user.id, data);
  res.json(user);
});`, notes: [
      { line: 4, text: '.strict() rejects unknown keys like role or isAdmin instead of silently ignoring' },
      { line: 8, text: 'Id comes from the token, never from the body or URL, for "my own profile" endpoints' },
    ] },
    { t: 'h', text: 'Beyond RBAC' },
    { t: 'table', head: ['Model', 'Decision based on', 'Example', 'Use when'], rows: [
      ['RBAC', 'User’s role', 'mentors can grade', 'Few stable job functions'],
      ['ABAC', 'Attributes of user, resource, context', 'doctors read records of patients in their own hospital, during shift', 'Fine-grained, many conditions'],
      ['ReBAC', 'Relationships in a graph', 'can edit if member of the doc’s folder’s team (Google Drive, Zanzibar)', 'Sharing, nested resources'],
      ['ACL', 'Per-object list of who may do what', 'file shared with these 3 people', 'Small-scale sharing'],
    ] },
    { t: 'h3', text: 'Multi-tenancy' },
    { t: 'p', text: 'A SaaS serving many companies must never leak data between them. Put `tenantId` on every row, derive it from the authenticated identity (never from a client-sent field), and enforce it centrally: ORM scopes, middleware or **Postgres Row Level Security** so even a forgotten `WHERE` cannot leak.' },
    { t: 'code', lang: 'sql', title: 'Postgres Row Level Security', code: `ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;

CREATE POLICY tenant_isolation ON invoices
  USING (tenant_id = current_setting('app.tenant_id')::uuid);

-- per request, inside a transaction:
-- SELECT set_config('app.tenant_id', $1, true);`, notes: [
      { line: 1, text: 'Table owners bypass RLS unless you use FORCE ROW LEVEL SECURITY; the app should connect as a non-owner role' },
      { line: 4, text: 'The database itself enforces the filter on every query' },
    ] },
    { t: 'hand', text: 'Golden rule: authorization check server pe hi hoga. Frontend me button hide kar dena sirf UX hai, security nahi. Attacker seedha curl se API hit karega.', tone: 'amber' },
    { t: 'quiz', q: 'User A calls `GET /invoices/981` where invoice 981 belongs to user B, and gets the data. Which vulnerability is this?', options: ['XSS', 'BOLA / IDOR', 'CSRF', 'SQL injection'], answer: 1, why: 'Broken Object Level Authorization: the endpoint authenticated the caller but never verified they own the object.' },
    { t: 'h', text: 'Tokens, scopes and claims' },
    { t: 'p', text: 'For third-party or machine access, tokens carry **scopes** (`orders:read`, `orders:write`). Check them like permissions. Putting `role` in a JWT is convenient, but remember it goes stale until expiry; for sensitive operations re-check the database. Prefer least privilege: issue tokens with the minimum scopes and shortest life that work.' },
    { t: 'qa', title: 'Interview round', items: [
      { q: 'RBAC vs ABAC?', a: 'RBAC grants by role; simple and auditable. ABAC evaluates attributes (user dept, resource owner, time, IP) via policies; more flexible but harder to manage and debug.' },
      { q: 'What is IDOR and how do you prevent it?', a: 'Insecure Direct Object Reference: trusting a client-supplied id. Prevent by scoping queries to the authenticated user/tenant, checking ownership in a central policy layer, and using unguessable ids as defence in depth (never as the only defence).' },
      { q: 'Where should authorization be enforced?', a: 'On the server, as close to the data as possible, on every request, deny by default. Frontend checks are cosmetic.' },
      { q: 'Principle of least privilege?', a: 'Every user, service and token gets only the permissions needed for its task and nothing more; limits blast radius of bugs and compromise.' },
    ] },
    { t: 'keypoints', items: [
      'Three checks: authenticated, permitted by role/permission, owns this object.',
      'Check permissions, not role names; deny by default.',
      'Scope DB queries by user/tenant; use RLS for defence in depth.',
      'Whitelist writable fields to stop mass assignment.',
      'Broken access control and BOLA are the #1 real-world API bugs.',
      'Hiding UI is not security; the server decides.',
    ] },
  ],
};

const security = {
  id: 'api-security', title: 'API Security: OWASP Essentials', minutes: 24, part: 'Part 3 · Authorization & Security',
  summary: 'Injection, XSS, CSRF, rate limiting, input validation, secrets, headers and the OWASP lists you should be able to recite.',
  blocks: [
    { t: 'h', text: 'The OWASP lists' },
    { t: 'p', text: 'OWASP publishes two lists interviewers cite. The **Top 10 (web)** was refreshed in 2025; the **API Security Top 10** is from 2023. You do not need to memorise numbering, but know the themes.' },
    { t: 'table', title: 'OWASP Top 10 (2025 edition) themes', head: ['Risk', 'One-line meaning', 'Your defence'], rows: [
      ['Broken Access Control', 'Users act beyond their rights (IDOR, missing checks)', 'Server-side authZ, deny by default'],
      ['Security Misconfiguration', 'Debug on, default creds, open buckets, verbose errors', 'Hardened config, IaC review'],
      ['Software Supply Chain Failures', 'Malicious or vulnerable dependencies and build pipeline', 'Lockfiles, `npm audit`, pinned CI actions, SBOM'],
      ['Cryptographic Failures', 'Weak/no encryption, bad hashing, plain HTTP', 'TLS, Argon2/bcrypt, managed keys'],
      ['Injection', 'Untrusted input interpreted as code (SQL, NoSQL, OS command)', 'Parameterised queries, validation'],
      ['Insecure Design', 'Missing threat modelling, abusable flows', 'Design reviews, abuse cases, rate limits'],
      ['Authentication Failures', 'Weak passwords, no MFA, session flaws', 'Lectures 4-6'],
      ['Software or Data Integrity Failures', 'Unsigned updates, insecure deserialisation', 'Verify signatures, avoid unsafe deserialisers'],
      ['Logging and Alerting Failures', 'Attacks go unnoticed', 'Structured logs, alerts on anomalies'],
      ['Mishandling of Exceptional Conditions', 'Errors that fail open or leak internals', 'Fail closed, safe error handling'],
    ] },
    { t: 'table', title: 'OWASP API Security Top 10 (2023) highlights', head: ['Code', 'Name', 'Example'], rows: [
      ['API1', 'Broken Object Level Authorization', '`/orders/43` belongs to someone else'],
      ['API2', 'Broken Authentication', 'No rate limit on login; weak JWT validation'],
      ['API3', 'Broken Object Property Level Authorization', 'Mass assignment; response leaks `passwordHash`'],
      ['API4', 'Unrestricted Resource Consumption', 'No rate/size/pagination limits'],
      ['API5', 'Broken Function Level Authorization', 'Normal user calls `DELETE /admin/users/9`'],
      ['API6', 'Unrestricted Access to Sensitive Business Flows', 'Bots buying all concert tickets'],
      ['API7', 'Server-Side Request Forgery', 'Fetching a user-supplied URL reaches cloud metadata'],
      ['API8', 'Security Misconfiguration', 'CORS `*`, verbose errors'],
      ['API9', 'Improper Inventory Management', 'Forgotten `/v1` and staging endpoints still live'],
      ['API10', 'Unsafe Consumption of APIs', 'Blindly trusting third-party responses'],
    ] },
    { t: 'h', text: 'Injection' },
    { t: 'p', text: 'Injection happens when you build a command by gluing user input into a string. The attacker’s input escapes the "data" role and becomes "code".' },
    { t: 'compare', left: { title: 'SQL injection', tone: 'bad', lang: 'js', code: `const q = \`SELECT * FROM users
  WHERE email = '\${email}'\`;
await db.query(q);
// email = ' OR '1'='1' --
// => returns every user` }, right: { title: 'Parameterised', tone: 'good', lang: 'js', code: `await db.query(
  'SELECT * FROM users WHERE email = $1',
  [email],
);
// input is ALWAYS data,
// never parsed as SQL` } },
    { t: 'code', lang: 'js', title: 'NoSQL and command injection', code: `// MongoDB: attacker sends {"email": {"$ne": null}, "password": {"$ne": null}}
const user = await User.findOne({ email: req.body.email, password: req.body.password });
// logs in as the first user! Fix: validate types
const { email, password } = z.object({ email: z.string().email(), password: z.string() }).parse(req.body);

// OS command injection
import { exec, execFile } from 'node:child_process';
exec(\`convert \${req.query.file} out.png\`);          // filename "a.png; rm -rf /" runs 2 commands
execFile('convert', [safeName, 'out.png']);          // args are not parsed by a shell`, notes: [
      { line: 1, text: 'Operators arrive as objects when you trust req.body shapes' },
      { line: 4, text: 'Schema validation forces strings; the $ne object is rejected' },
      { line: 8, text: 'exec spawns a shell: metacharacters like ; | && are interpreted' },
      { line: 9, text: 'execFile passes arguments directly. Still validate the filename (allow-list)' },
    ] },
    { t: 'h', text: 'XSS: Cross-Site Scripting' },
    { t: 'p', text: 'The attacker gets their JavaScript to run on **your** page in a victim’s browser, so it can read the DOM, call your API with the victim’s cookies and steal anything not HttpOnly. Types: **stored** (saved in DB, e.g. a comment), **reflected** (echoed from the URL), **DOM-based** (client code writes untrusted data into the page).' },
    { t: 'list', items: [
      '**Escape on output** in the right context (HTML, attribute, JS, URL). React/Vue escape by default; danger zones are `dangerouslySetInnerHTML`, `v-html`, `innerHTML`, and unsanitised Markdown.',
      'If you must render user HTML, sanitise with **DOMPurify** (client) or `sanitize-html` (server).',
      '**Content-Security-Policy** header as a safety net: block inline scripts and unknown origins.',
      'Cookies `HttpOnly` so XSS cannot read session ids.',
      'APIs returning JSON should send `Content-Type: application/json` and `X-Content-Type-Options: nosniff`.',
    ] },
    { t: 'h', text: 'CSRF: Cross-Site Request Forgery' },
    { t: 'p', text: 'You are logged in to `bank.com`. You open `evil.com`, whose hidden form posts to `bank.com/transfer`. Your browser helpfully attaches your bank cookie. The bank thinks you asked. CSRF abuses the fact that browsers send cookies automatically. It affects **cookie-authenticated** apps; pure `Authorization: Bearer` header APIs are not exposed because the attacker’s page cannot add that header.' },
    { t: 'diagram', kind: 'seq', title: 'CSRF attack and the defence', actors: ['Victim browser', 'evil.com', 'bank.com'], messages: [
      { from: 0, to: 2, text: 'logged in earlier, cookie sid stored' },
      { from: 0, to: 1, text: 'visits evil.com' },
      { from: 1, to: 0, text: 'page auto-submits <form action=bank.com/transfer>', dashed: true },
      { from: 0, to: 2, text: 'POST /transfer + Cookie: sid (sent automatically!)' },
      { from: 2, to: 2, text: 'Defence: SameSite cookie blocks it OR CSRF token missing -> reject' },
      { from: 2, to: 0, text: '403', dashed: true },
    ] },
    { t: 'table', title: 'CSRF defences', head: ['Defence', 'How', 'Notes'], rows: [
      ['`SameSite=Lax/Strict` cookie', 'Browser withholds cookie on cross-site POSTs', 'First line of defence; default in modern browsers'],
      ['Synchronizer CSRF token', 'Random token in session, must be sent in a header/hidden field', 'Classic and robust'],
      ['Double-submit cookie', 'Token in a cookie AND header; server compares', 'Stateless; prefer signed variant'],
      ['Check `Origin` / `Sec-Fetch-Site`', 'Reject state-changing requests from other sites', 'Cheap, good defence in depth'],
      ['Custom header requirement', 'Require `X-Requested-With` or JSON content-type', 'Forces CORS preflight on cross-site calls'],
      ['Never change state on GET', 'Use POST/PUT/DELETE', 'Lax cookies are sent on top-level GETs'],
    ] },
    { t: 'h', text: 'Rate limiting and abuse control' },
    { t: 'p', text: 'Without limits, one script can brute-force logins, scrape your data, run up your cloud bill or knock you over. Limit by IP, user, API key, and by endpoint cost (login and OTP much stricter than reads).' },
    { t: 'table', title: 'Algorithms', head: ['Algorithm', 'Idea', 'Trade-off'], rows: [
      ['Fixed window', 'N requests per minute bucket', 'Simple; burst of 2N at the window edge'],
      ['Sliding window', 'Count over the last 60 s rolling', 'Smoother, more memory'],
      ['Token bucket', 'Bucket refills at rate r, each request takes a token', 'Allows controlled bursts; very common'],
      ['Leaky bucket', 'Requests drain at a fixed rate', 'Smooth output; queueing'],
    ] },
    { t: 'code', lang: 'js', title: 'Rate limiting with express-rate-limit + Redis', code: `import rateLimit from 'express-rate-limit';
import { RedisStore } from 'rate-limit-redis';

const store = (prefix) => new RedisStore({
  sendCommand: (...args) => redis.sendCommand(args),
  prefix,
});

export const apiLimiter = rateLimit({
  windowMs: 60_000,
  limit: 120,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  store: store('rl:api:'),
});

export const loginLimiter = rateLimit({
  windowMs: 15 * 60_000,
  limit: 5,
  skipSuccessfulRequests: true,
  keyGenerator: (req) => \`\${req.ip}:\${(req.body?.email ?? '').toLowerCase()}\`,
  store: store('rl:login:'),
  message: { title: 'Too many attempts, try again later' },
});

app.use('/api', apiLimiter);
app.post('/auth/login', loginLimiter, loginHandler);`, notes: [
      { line: 4, text: 'Shared Redis store: limits hold across all server instances' },
      { line: 10, text: 'Returns 429 and RateLimit headers so well-behaved clients can back off' },
      { line: 20, text: 'Only failures count against the budget' },
      { line: 21, text: 'Key by IP + account to slow credential stuffing without locking everyone behind one NAT' },
    ] },
    { t: 'callout', kind: 'tip', title: 'Behind a proxy?', text: 'Set `app.set("trust proxy", 1)` so `req.ip` is the real client, not the load balancer. Otherwise every user shares one bucket, or an attacker spoofs `X-Forwarded-For`.' },
    { t: 'h', text: 'Input validation' },
    { t: 'p', text: 'Validate **everything** that crosses a trust boundary: body, query, params, headers, uploaded files. Use an **allow-list** schema (zod, joi, ajv). Validate type, length, range, format; reject unknown fields; set body-size limits (`express.json({ limit: "100kb" })`). Validation is not a substitute for parameterised queries or output escaping; it is one more layer.' },
    { t: 'code', lang: 'js', title: 'Reusable validation middleware', code: `import { z } from 'zod';

const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse({ body: req.body, query: req.query, params: req.params });
  if (!result.success) {
    return res.status(422).json({
      title: 'Validation failed',
      errors: result.error.issues.map(i => ({ path: i.path.join('.'), message: i.message })),
    });
  }
  Object.assign(req, result.data);
  next();
};

const listPosts = z.object({
  query: z.object({
    limit: z.coerce.number().int().min(1).max(100).default(20),
    sort: z.enum(['createdAt', '-createdAt', 'likes']).default('-createdAt'),
  }),
});

app.get('/posts', validate(listPosts), listPostsHandler);`, notes: [
      { line: 4, text: 'One parse for all three input sources' },
      { line: 15, text: 'coerce turns "20" into 20; max stops resource abuse' },
      { line: 16, text: 'Enum allow-list for sort keys: no user text reaches ORDER BY' },
    ] },
    { t: 'h', text: 'Secrets and configuration' },
    { t: 'list', items: [
      'Never commit secrets (API keys, DB URLs, JWT secrets). Use env vars locally (`.env` in `.gitignore`), and a secret manager (AWS Secrets Manager, GCP Secret Manager, Vault, Doppler) in production.',
      'Committed one by accident? **Rotate it immediately**; deleting the commit does not help, bots scrape GitHub within minutes. Add `gitleaks` or GitHub secret scanning to CI.',
      'Different secrets per environment; least-privilege DB users; short-lived credentials where possible.',
      'Frontend bundles are public. Anything in `NEXT_PUBLIC_*` or `VITE_*` is visible to everyone; never put server secrets there.',
      'Generate real randomness: `openssl rand -base64 48`, not "mysecret123".',
    ] },
    { t: 'h', text: 'A secure-by-default Express baseline' },
    { t: 'code', lang: 'js', title: 'app.js hardening', code: `import express from 'express';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);

app.use(helmet());
app.use(express.json({ limit: '100kb' }));
app.use(cookieParser());
app.use(corsMiddleware);
app.use('/api', apiLimiter);

app.use((req, res, next) => {
  const origin = req.get('Origin');
  const unsafe = !['GET', 'HEAD', 'OPTIONS'].includes(req.method);
  if (unsafe && origin && !allowedOrigins.has(origin)) {
    return res.status(403).json({ title: 'Bad origin' });
  }
  next();
});

app.use('/api/v1', routes);
app.use(notFound);
app.use(errorHandler);`, notes: [
      { line: 6, text: 'Do not advertise the framework' },
      { line: 9, text: 'Helmet sets HSTS, nosniff, frame protections, CSP defaults and more' },
      { line: 10, text: 'Body size cap prevents memory exhaustion' },
      { line: 15, text: 'Simple Origin check as CSRF defence in depth for cookie auth' },
      { line: 25, text: 'Error handler last: no stack traces to clients' },
    ] },
    { t: 'h3', text: 'Other things to mention' },
    { t: 'cards', items: [
      { icon: '🌐', title: 'SSRF', text: 'If the server fetches a user-supplied URL, block private ranges and cloud metadata (169.254.169.254); use an allow-list.' },
      { icon: '📁', title: 'File uploads', text: 'Check size, magic bytes not just extension, random filenames, store outside web root or in object storage, scan if needed.' },
      { icon: '📦', title: 'Dependencies', text: '`npm audit`, Dependabot/Renovate, lockfiles, review new packages. Supply chain is now its own Top-10 category.' },
      { icon: '🪵', title: 'Logging', text: 'Log auth events and denials with request ids. Never log passwords, tokens or full card numbers.' },
      { icon: '🔒', title: 'HTTPS + HSTS', text: 'Redirect HTTP to HTTPS and send `Strict-Transport-Security`.' },
      { icon: '🔁', title: 'Error hygiene', text: 'Generic messages to clients; details to logs.' },
    ] },
    { t: 'quiz', q: 'Your SPA calls the API with `Authorization: Bearer <token>` from memory (no cookies). Which attack is largely NOT applicable?', options: ['XSS', 'CSRF', 'SQL injection', 'Brute force'], answer: 1, why: 'CSRF relies on the browser auto-attaching credentials (cookies). A header the attacker’s page cannot set is not auto-sent. XSS can still steal an in-memory token while the page runs.' },
    { t: 'hand', text: 'Interview tip: attack bolne ke saath turant defence bolo. "XSS hota hai jab ... , iska fix output escaping + CSP + HttpOnly cookies." Sirf definition se kaam nahi chalta.', tone: 'green' },
    { t: 'qa', title: 'Interview round', items: [
      { q: 'How do you prevent SQL injection?', a: 'Parameterised queries / prepared statements or an ORM that uses them, least-privilege DB accounts, input validation, and never concatenating user input into SQL (including ORDER BY, which needs an allow-list).' },
      { q: 'XSS vs CSRF?', a: 'XSS runs attacker JS inside your site (exploits the user’s trust in the site). CSRF makes the victim’s browser send an unwanted authenticated request (exploits the site’s trust in the browser). XSS can also defeat CSRF tokens.' },
      { q: 'What is credential stuffing and how do you stop it?', a: 'Attackers replay username/password pairs leaked from other sites. Defend with rate limiting per IP and account, breached-password checks, MFA, bot detection and anomaly alerts.' },
      { q: 'What does Helmet do?', a: 'It sets a bundle of security headers: HSTS, X-Content-Type-Options, frame-ancestors/X-Frame-Options, CSP defaults, Referrer-Policy and removes X-Powered-By.' },
      { q: 'What is SSRF?', a: 'Server-Side Request Forgery: tricking your server into requesting internal URLs (cloud metadata, admin panels). Fix with URL allow-lists, DNS/IP checks after resolution, network egress rules and IMDSv2.' },
    ] },
    { t: 'keypoints', items: [
      'Know OWASP themes: access control, injection, auth failures, misconfiguration, supply chain.',
      'Parameterise queries; validate types so objects cannot masquerade as strings.',
      'XSS: escape output, sanitise HTML, CSP, HttpOnly. CSRF: SameSite, tokens, Origin checks.',
      'Rate-limit by cost: strict on login/OTP, shared store, correct proxy settings.',
      'Validate every input with an allow-list schema; cap body sizes and page limits.',
      'Secrets in a manager, never in git or frontend bundles; rotate on leak.',
    ] },
  ],
};

const docs = {
  id: 'openapi-interview', title: 'API Docs, Testing & Interview Playbook', minutes: 20, part: 'Part 4 · Ship & Interview',
  summary: 'OpenAPI/Swagger, testing APIs, observability, and a rapid-fire interview section covering the whole topic.',
  blocks: [
    { t: 'h', text: 'Why documentation is part of the API' },
    { t: 'p', text: 'An undocumented API is a guessing game, and guessing is expensive for every frontend dev, mobile dev and partner. **OpenAPI** (formerly Swagger) is the industry-standard, machine-readable description of a REST API. One YAML/JSON file can drive interactive docs, client SDK generation, mock servers, request validation and contract tests.' },
    { t: 'diagram', kind: 'graph', title: 'One spec, many uses', nodes: [
      { id: 's', label: 'openapi.yaml', x: 15, y: 50, tone: 'violet' },
      { id: 'd', label: 'Swagger UI / Redoc docs', x: 70, y: 10, tone: 'cyan' },
      { id: 'c', label: 'Generated TS client', x: 78, y: 35, tone: 'green' },
      { id: 'm', label: 'Mock server', x: 78, y: 62, tone: 'amber' },
      { id: 'v', label: 'Request validation + tests', x: 70, y: 90, tone: 'pink' },
    ], edges: [
      { from: 's', to: 'd', directed: true }, { from: 's', to: 'c', directed: true },
      { from: 's', to: 'm', directed: true }, { from: 's', to: 'v', directed: true },
    ] },
    { t: 'code', lang: 'yaml', title: 'openapi.yaml (OpenAPI 3.1)', code: `openapi: 3.1.0
info:
  title: JobReadyU API
  version: 1.0.0
servers:
  - url: https://api.jobreadyu.com/v1
components:
  securitySchemes:
    bearerAuth:
      type: http
      scheme: bearer
      bearerFormat: JWT
  schemas:
    Order:
      type: object
      required: [id, status, total]
      properties:
        id:     { type: string, example: ord_42 }
        status: { type: string, enum: [pending, paid, shipped] }
        total:  { type: integer, description: Amount in paise }
    Problem:
      type: object
      properties:
        title:  { type: string }
        status: { type: integer }
security:
  - bearerAuth: []
paths:
  /orders/{id}:
    get:
      summary: Get one order
      parameters:
        - name: id
          in: path
          required: true
          schema: { type: string }
      responses:
        '200':
          description: The order
          content:
            application/json:
              schema: { $ref: '#/components/schemas/Order' }
        '404':
          description: Not found
          content:
            application/problem+json:
              schema: { $ref: '#/components/schemas/Problem' }`, notes: [
      { line: 1, text: 'Version of the spec itself (3.1 aligns with JSON Schema 2020-12)' },
      { line: 8, text: 'Declare how auth works once; Swagger UI then shows an Authorize button' },
      { line: 14, text: 'Reusable schemas via $ref avoid copy-paste drift' },
      { line: 26, text: 'Global security requirement; override per operation for public endpoints' },
      { line: 28, text: 'Paths, then methods, then parameters and every status code you can return' },
      { line: 39, text: 'Document errors too, not only the happy path' },
    ] },
    { t: 'h', text: 'Spec-first vs code-first' },
    { t: 'compare', left: { title: 'Spec-first (design-first)', tone: 'good', items: ['Write openapi.yaml, review it with frontend/partners', 'Generate server stubs and clients', 'Contract is the source of truth', 'Best for public/partner APIs and large teams'] }, right: { title: 'Code-first', tone: 'neutral', items: ['Annotate routes/DTOs; spec generated (NestJS Swagger, FastAPI, tsoa, zod-to-openapi)', 'Spec never drifts from the code', 'Fast for small teams', 'Risk: accidental breaking changes unnoticed'] } },
    { t: 'code', lang: 'js', title: 'Serving docs from Express', code: `import swaggerUi from 'swagger-ui-express';
import YAML from 'yamljs';

const spec = YAML.load('./openapi.yaml');

app.get('/openapi.json', (req, res) => res.json(spec));
app.use('/docs', swaggerUi.serve, swaggerUi.setup(spec, { explorer: true }));`, notes: [
      { line: 6, text: 'Publish the raw spec so tools can generate clients from it' },
      { line: 7, text: 'Interactive "Try it out" docs. Protect or disable in production for private APIs' },
    ] },
    { t: 'callout', kind: 'tip', title: 'Docs that people actually like', text: 'Show a copy-pasteable curl for each endpoint, a real example response, every error code, auth steps, rate limits, pagination rules and a changelog. Postman collections and a sandbox environment beat any amount of prose.' },
    { t: 'h', text: 'Testing an API' },
    { t: 'table', title: 'The API test pyramid', head: ['Level', 'What', 'Tools'], rows: [
      ['Unit', 'Pure functions, validators, permission logic', 'Vitest, Jest'],
      ['Integration', 'Route + middleware + real test DB, in-process', 'Supertest + Testcontainers'],
      ['Contract', 'Provider still matches the OpenAPI spec / consumer expectations', 'Schemathesis, Dredd, Pact'],
      ['E2E / smoke', 'Deployed environment, key journeys', 'Playwright, k6, Postman/Newman'],
      ['Security', 'Dependency audit, DAST scan', 'npm audit, OWASP ZAP'],
      ['Load', 'Behaviour under traffic', 'k6, Artillery'],
    ] },
    { t: 'code', lang: 'js', title: 'Integration tests with Supertest + Vitest', code: `import request from 'supertest';
import { describe, it, expect, beforeAll } from 'vitest';
import { app } from '../src/app.js';

describe('GET /api/v1/orders/:id', () => {
  let tokenA, tokenB, orderOfA;

  beforeAll(async () => {
    ({ token: tokenA } = await createUserAndLogin('a@test.com'));
    ({ token: tokenB } = await createUserAndLogin('b@test.com'));
    orderOfA = await createOrderFor('a@test.com');
  });

  it('returns 401 without a token', async () => {
    await request(app).get(\`/api/v1/orders/\${orderOfA.id}\`).expect(401);
  });

  it('returns the order to its owner', async () => {
    const res = await request(app)
      .get(\`/api/v1/orders/\${orderOfA.id}\`)
      .set('Authorization', \`Bearer \${tokenA}\`)
      .expect(200);
    expect(res.body).toMatchObject({ id: orderOfA.id, status: 'pending' });
  });

  it('hides the order from other users (no IDOR)', async () => {
    await request(app)
      .get(\`/api/v1/orders/\${orderOfA.id}\`)
      .set('Authorization', \`Bearer \${tokenB}\`)
      .expect(404);
  });
});`, notes: [
      { line: 3, text: 'Export the app without calling listen(); supertest starts it on an ephemeral port' },
      { line: 14, text: 'Auth tests are cheap and catch the most expensive bugs' },
      { line: 28, text: 'Explicitly test the negative case: another user must not see it' },
    ] },
    { t: 'h', text: 'Observability: knowing what the API is doing' },
    { t: 'cards', items: [
      { icon: '🪵', title: 'Structured logs', text: 'JSON logs (pino) with requestId, userId, route, status, latency. Not console.log soup.' },
      { icon: '📈', title: 'Metrics', text: 'The RED set: Rate, Errors, Duration (p50/p95/p99 latency). Prometheus + Grafana.' },
      { icon: '🧵', title: 'Tracing', text: 'OpenTelemetry follows a request across services to find the slow hop.' },
      { icon: '❤️', title: 'Health checks', text: '`/healthz` (alive) and `/readyz` (DB reachable) for load balancers and Kubernetes.' },
    ] },
    { t: 'h', text: 'Mega revision: the whole topic on one page' },
    { t: 'table', title: 'Cheat-sheet', head: ['Topic', 'Remember'], rows: [
      ['Methods', 'GET/PUT/DELETE idempotent; POST not; GET/HEAD/OPTIONS safe'],
      ['Status', '201 create, 204 empty, 400/422 bad input, 401 who, 403 no, 404 missing, 409 conflict, 429 rate limit'],
      ['Caching', 'ETag + If-None-Match = 304; no-store vs no-cache; private for user data'],
      ['CORS', 'Browser-only; preflight for non-simple; never reflect origin with credentials'],
      ['Pagination', 'Cap limit; cursor for scale'],
      ['Idempotency', 'Idempotency-Key header + atomic store'],
      ['Passwords', 'Argon2id or bcrypt; salt built-in; same error for unknown user'],
      ['Sessions', 'Opaque id + Redis; regenerate on login; instant revoke'],
      ['JWT', 'signed not encrypted; pin alg; short exp; rotate refresh; httpOnly cookie'],
      ['OAuth/OIDC', 'Code + PKCE + state + nonce; ID token = identity, access token = API'],
      ['AuthZ', 'RBAC + ownership scoped queries; deny by default'],
      ['Security', 'Parameterise, escape, SameSite+CSRF token, rate limit, secrets manager'],
    ] },
    { t: 'h', text: 'Rapid-fire interview round' },
    { t: 'qa', title: 'Fundamentals', items: [
      { q: 'What does stateless mean and why does it matter?', a: 'The server keeps no per-client conversation state between requests; each request has everything needed. It makes horizontal scaling and load balancing trivial, since any instance can serve any request.' },
      { q: 'What is idempotency? Give examples.', a: 'Repeating the call yields the same server state as doing it once. PUT /users/7 with the same body, DELETE /orders/9. POST /orders is not; use an Idempotency-Key to make it safe.' },
      { q: 'GET with a request body, allowed?', a: 'Technically HTTP does not forbid it but its semantics are undefined, many proxies/clients drop it and caches ignore it. Use query params, or POST for a search with a huge payload (or the newer QUERY method where supported).' },
      { q: 'How do you design an API to upload a large file?', a: 'Pre-signed URL: API authorises and returns a short-lived S3/GCS URL, client uploads straight to object storage, then notifies the API (or a webhook fires). Use multipart/resumable uploads for big files.' },
      { q: 'Long-running task, such as video processing: what response?', a: '`202 Accepted` with a job URL (`Location: /jobs/77`). Client polls it, or gets a webhook/SSE/WebSocket notification when done.' },
      { q: 'What are webhooks and how do you secure them?', a: 'Server-to-server HTTP callbacks on events. Verify an HMAC signature header using a shared secret (and timestamp to prevent replay), respond fast with 2xx, process async, and be idempotent because senders retry.' },
    ] },
    { t: 'qa', title: 'Auth and security', items: [
      { q: 'Walk me through what happens at login with JWT access + refresh tokens.', a: 'Verify password hash, issue a 15 min access JWT and a random refresh token (hashed in DB, sent as HttpOnly cookie). Client sends access token as Bearer. On 401-expired it calls /refresh; the server rotates the refresh token and detects reuse. Logout revokes the refresh token family.' },
      { q: 'Session or JWT for your project, and why?', a: 'State your constraint. Single web app with the same-site frontend: cookie sessions (simple, instantly revocable). Multiple services / mobile clients: short JWT + refresh. Show you know the trade-off, not a dogma.' },
      { q: 'How would you secure a public REST API end to end?', a: 'HTTPS + HSTS, strong auth (OAuth/JWT or API keys with scopes), per-object authorization, input validation, parameterised queries, rate limiting, CORS allow-list, security headers, secrets manager, dependency scanning, audit logs, least-privilege DB user and monitoring/alerts.' },
      { q: 'How do you store API keys for third parties?', a: 'Show the key once, store only a hash (SHA-256 is fine for high-entropy keys), include a prefix for lookup and display (`jru_live_ab12...`), support scopes, rotation and revocation, and track last-used time.' },
      { q: 'How do you handle logout everywhere / password change?', a: 'Store a per-user token version or revoke all refresh tokens/sessions for the user; access tokens die within minutes (or check version on sensitive routes).' },
      { q: 'What is the difference between encoding, encryption and hashing?', a: 'Encoding (Base64) is reversible formatting, not security. Encryption is reversible with a key (confidentiality). Hashing is one-way (integrity, password storage). JWT payloads are encoded and signed, not encrypted.' },
    ] },
    { t: 'qa', title: 'Design and scenario', items: [
      { q: 'Users complain "Login with Google" works but they get logged in as a different account. Cause?', a: 'Likely matching accounts by email without checking `email_verified`, or keying by a mutable field. Key by (provider, sub) and link accounts only through a verified-email flow.' },
      { q: 'Your API gets hammered by one client. What do you do?', a: 'Rate limit by key/IP with 429 + Retry-After, add caching, enforce pagination limits, queue heavy work, consider quotas per plan and an API gateway/WAF; investigate whether it is abuse or a buggy retry loop (exponential backoff + jitter on clients).' },
      { q: 'How do you keep an API backward compatible?', a: 'Additive-only changes, tolerant readers (ignore unknown fields), never repurpose fields, contract tests in CI against the previous spec (oasdiff), and a versioning/deprecation policy.' },
      { q: 'Design rate limiting for a login endpoint.', a: 'Layered: per IP, per account and global; token bucket in Redis with atomic Lua/INCR+EXPIRE; progressive delays after failures; CAPTCHA/MFA step-up; generic errors; alerting on spikes.' },
    ] },
    { t: 'quiz', q: 'A mobile app retries `POST /payments` after a network timeout. What stops a double charge?', options: ['Switch it to GET', 'An Idempotency-Key stored server-side with the first result', 'A longer timeout', 'CORS headers'], answer: 1, why: 'The server recognises the repeated key and returns the stored response instead of charging again.' },
    { t: 'hand', text: 'Last advice: apne project me ye sab ek baar khud implement karo (signup, login, refresh, Google login, RBAC, rate limit). Jisne khud banaya hai uska interview answer alag hi level ka hota hai.', tone: 'pink' },
    { t: 'keypoints', title: 'You are done: final recap', items: [
      'OpenAPI 3.1 is the single source of truth for docs, clients, mocks and tests.',
      'Test the negative auth cases explicitly: no token, wrong user, wrong role.',
      'Observe with structured logs, RED metrics and tracing; add health endpoints.',
      'Interview approach: define, give the attack or failure, then give the fix.',
      'Be able to draw the session flow, JWT refresh flow, OAuth code flow and CORS preflight from memory.',
    ] },
  ],
};

export default {
  id: 'api-auth', title: 'REST APIs & Auth', icon: '🔐', color: '#f472b6',
  desc: 'API design, JWT, sessions, OAuth, security basics.', level: 'Intermediate',
  lectures: [http, rest, styles, authn, sessionsJwt, passwordless, rbac, security, docs],
};
