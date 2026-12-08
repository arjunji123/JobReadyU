// REST APIs & Auth — in-depth notes
const basics = {
  id: 'api-basics', title: 'APIs, Clients, Servers, URLs & JSON', minutes: 22, part: 'Part 1 · The Web Contract',
  summary: 'Start here: what an API is, who talks to whom, how to read a URL, and the JSON format they exchange.',
  blocks: [
    { t: 'h', text: 'What is an API?' },
    { t: 'p', text: '**API** stands for *Application Programming Interface*. It is the list of things one program lets another program ask it to do, plus the exact way to ask. You have used APIs already: `Math.round(4.6)` is a small one. You need to know what to pass and what comes back, not how it works inside.' },
    { t: 'p', text: 'In this topic, "API" means a **web API**: the same idea, but the two programs are on different machines and talk over a network. A food delivery app does not hold the restaurant list. It *asks* an API for it.' },
    { t: 'analogy', title: 'The restaurant counter', text: 'You do not walk into the kitchen and cook. You read the **menu** (what is possible), place an order in the expected form, and get a dish back, or a polite "sold out". The menu and the counter are the API. The kitchen can be completely rebuilt and you would never notice.' },
    { t: 'h', text: 'Client and server' },
    { t: 'p', text: 'The program that **asks** is the **client**. The program that **waits and answers** is the **server**. A browser, a mobile app or a script can be a client. The Express app you built in the Node.js topic is a server. The client always speaks first.' },
    { t: 'diagram', kind: 'seq', title: 'Who asks whom', actors: ['App (client)', 'Your API', 'Database'], messages: [
      { from: 0, to: 1, text: 'Show me product 1' },
      { from: 1, to: 2, text: 'SELECT ... WHERE id = 1' },
      { from: 2, to: 1, text: 'one row', dashed: true },
      { from: 1, to: 0, text: '{"id":1,"name":"Notebook"}', dashed: true },
    ] },
    { t: 'callout', kind: 'remember', title: 'Client and server are roles', text: 'In the picture, your API is a **server** to the app and a **client** to the database. The same program can be both.' },
    { t: 'h', text: 'Anatomy of a URL' },
    { t: 'p', text: 'A **URL** is the address of something on the web. Every API call starts with one, so learn to read it piece by piece.' },
    { t: 'code', lang: 'text', title: 'One URL, six parts', code: `https://api.shop.com:443/v1/products?category=books&sort=price#top
\\___/   \\__________/ \\_/ \\________/ \\_______________________/ \\_/
scheme      host     port    path             query         fragment` },
    { t: 'table', title: 'URL parts', head: ['Part', 'Example', 'Meaning'], rows: [
      ['Scheme', '`https`', 'Which protocol (set of rules) to speak. `https` is the encrypted form of `http`'],
      ['Host', '`api.shop.com`', 'Which server. `api` is a **subdomain** of `shop.com`'],
      ['Port', '`443`', 'Which program on that machine. Usually hidden: 443 for https, 80 for http'],
      ['Path', '`/v1/products`', 'Which thing you want on that server'],
      ['Query', '`?category=books&sort=price`', 'Extra options as `key=value` pairs joined by `&`'],
      ['Fragment', '`#top`', 'A position inside the page. The browser **never sends it** to the server'],
    ] },
    { t: 'code', lang: 'js', title: 'url-parts.js: let JavaScript split it', code: `const url = new URL(
  'https://api.shop.com:443/v1/products?category=books&sort=price#top',
);

console.log(url.protocol);
console.log(url.hostname);
console.log(url.port === '' ? '(default 443)' : url.port);
console.log(url.pathname);
console.log(url.searchParams.get('category'));
console.log(url.hash);
console.log(url.origin);
console.log(encodeURIComponent('tea & coffee'));`, output: `https:
api.shop.com
(default 443)
/v1/products
books
#top
https://api.shop.com
tea%20%26%20coffee`, notes: [
      { line: 7, text: 'The default port for the scheme is reported as an empty string' },
      { line: 11, text: 'Origin = scheme + host + port. You will need this word for CORS' },
      { line: 12, text: 'Spaces and & have special meaning in URLs, so user text must be encoded' },
    ] },
    { t: 'p', text: 'Two kinds of values travel in a URL. A **path parameter** names one specific thing (`/products/17`). A **query parameter** filters or adjusts a list (`/products?category=books`). In Express you read them as `req.params` and `req.query`.' },
    { t: 'hand', text: 'A quick way to choose: if removing the value means you are talking about a **different thing**, it belongs in the path. If you are still talking about the same list, just narrowed or sorted, it belongs in the query.' },
    { t: 'h', text: 'What happens between the two machines' },
    { t: 'diagram', kind: 'flow', title: 'From URL to answer', direction: 'col', steps: [
      { label: 'DNS lookup', sub: 'api.shop.com becomes an IP address, the machine’s number', tone: 'cyan' },
      { label: 'TCP connection', sub: 'a reliable two-way channel to that IP and port', tone: 'violet' },
      { label: 'TLS handshake', sub: 'https only: check the server’s identity, start encrypting', tone: 'amber' },
      { label: 'HTTP request', sub: 'your actual question', tone: 'pink' },
      { label: 'HTTP response', sub: 'the answer', tone: 'green' },
    ] },
    { t: 'p', text: '**HTTP** is the set of rules for writing the question and the answer. The next lecture covers it in detail. The lower layers are explained in the CS Fundamentals topic; for now the picture above is enough.' },
    { t: 'h', text: 'JSON: the common language' },
    { t: 'p', text: 'The client may be written in Swift and the server in JavaScript, so they need a text format both understand. That is usually **JSON** (JavaScript Object Notation). It looks like a JavaScript object, but it is **just text** with stricter rules.' },
    { t: 'table', title: 'JSON rules', head: ['Allowed', 'Not allowed'], rows: [
      ['Objects `{ }` and arrays `[ ]`', 'Functions'],
      ['Strings in **double** quotes', 'Single quotes'],
      ['Keys in double quotes', 'Unquoted keys'],
      ['Numbers, `true`, `false`, `null`', '`undefined`, `NaN`'],
      ['Nesting to any depth', 'Comments and trailing commas'],
    ] },
    { t: 'code', lang: 'js', title: 'json.js: object to text and back', code: `const order = {
  id: 42,
  paid: false,
  items: ['pen', 'notebook'],
  coupon: undefined,
  createdAt: new Date('2026-01-15T10:30:00Z'),
};

const text = JSON.stringify(order);
console.log(text);

const back = JSON.parse(text);
console.log(typeof back.createdAt);

try {
  JSON.parse("{'id': 42}");
} catch (err) {
  console.log(err.name);
}`, output: `{"id":42,"paid":false,"items":["pen","notebook"],"createdAt":"2026-01-15T10:30:00.000Z"}
string
SyntaxError`, notes: [
      { line: 5, text: 'undefined has no JSON form, so this key silently disappears' },
      { line: 9, text: 'stringify: object to text, ready to send' },
      { line: 12, text: 'parse: text back to an object' },
      { line: 13, text: 'A Date does not survive the trip. It comes back as a string' },
      { line: 16, text: 'Single quotes are not valid JSON, so parse throws' },
    ] },
    { t: 'hand', text: 'The two programs cannot pass a live object down a wire, only text. `JSON.stringify` flattens the object into a letter, the letter travels, and `JSON.parse` rebuilds an object on the other side. It is a **copy**: changing it there changes nothing here.' },
    { t: 'h', text: 'Your first complete API call' },
    { t: 'p', text: 'Here is a server and a client in one file, so you can watch both sides. Install Express (`npm install express`), make sure `package.json` has `"type": "module"`, and run it.' },
    { t: 'code', lang: 'js', title: 'first-api.js', code: `import express from 'express';

const app = express();
const products = [{ id: 1, name: 'Notebook', price: 60 }];

app.get('/products/:id', (req, res) => {
  const product = products.find((p) => p.id === Number(req.params.id));
  if (!product) return res.status(404).json({ error: 'not_found' });
  res.json(product);
});

const server = app.listen(3000, async () => {
  // This part plays the client
  const ok = await fetch('http://localhost:3000/products/1');
  console.log(ok.status, ok.headers.get('content-type'));
  console.log(await ok.json());

  const missing = await fetch('http://localhost:3000/products/9');
  console.log(missing.status, await missing.json());
  server.close();
});`, output: `200 application/json; charset=utf-8
{ id: 1, name: 'Notebook', price: 60 }
404 { error: 'not_found' }`, notes: [
      { line: 6, text: 'An endpoint: one method (GET) plus one path' },
      { line: 7, text: 'Path parameters arrive as strings, so convert' },
      { line: 8, text: '404 is the status code for "no such thing"' },
      { line: 14, text: 'fetch is the client. It resolves even for 404, so check the status' },
    ] },
    { t: 'cards', items: [
      { title: 'curl', text: 'Call an API from the terminal: `curl -i http://localhost:3000/products/1`. `-i` also prints the status and headers.' },
      { title: 'Postman / Bruno', text: 'Graphical apps to build requests, save them and share them with your team.' },
      { title: 'Browser DevTools', text: 'The Network tab shows every request a page makes. Your best debugging friend.' },
    ] },
    { t: 'h', text: 'Sending data: your first POST' },
    { t: 'p', text: '`GET` only asks. To create something, the client sends **data** along. A POST request has three things to get right: the **method**, a `Content-Type` header that says what format the data is in, and the **body**, the data itself as text.' },
    { t: 'diagram', kind: 'layers', title: 'What the request is made of', layers: [
      { label: 'POST /products HTTP/1.1', sub: 'method + path: what you want to do', tone: 'violet' },
      { label: 'Content-Type: application/json', sub: 'headers: facts about this request', tone: 'cyan' },
      { label: '(empty line)', sub: 'marks the end of the headers', tone: 'gray' },
      { label: '{"name":"Pen","price":10}', sub: 'body: the JSON text', tone: 'green' },
    ] },
    { t: 'code', lang: 'js', title: 'post-api.js', code: `import express from 'express';

const app = express();
app.use(express.json());
const products = [{ id: 1, name: 'Notebook', price: 60 }];

app.post('/products', (req, res) => {
  const { name, price } = req.body ?? {};
  if (typeof name !== 'string' || typeof price !== 'number') {
    return res.status(400).json({ error: 'name and price are required' });
  }
  const product = { id: products.length + 1, name, price };
  products.push(product);
  res.status(201).json(product);
});

const server = app.listen(3000, async () => {
  const send = async (body, headers) => {
    const res = await fetch('http://localhost:3000/products', {
      method: 'POST', headers, body,
    });
    console.log(res.status, await res.json());
  };
  const json = { 'Content-Type': 'application/json' };

  await send(JSON.stringify({ name: 'Pen', price: 10 }), json);
  await send(JSON.stringify({ name: 'Pen', price: '10' }), json);
  await send(JSON.stringify({ name: 'Pen', price: 10 }));
  server.close();
});`, output: `201 { id: 2, name: 'Pen', price: 10 }
400 { error: 'name and price are required' }
400 { error: 'name and price are required' }`, notes: [
      { line: 4, text: 'Turns a JSON body into req.body. It only acts when Content-Type says JSON' },
      { line: 9, text: 'The server checks every value. The client can send anything' },
      { line: 14, text: '201 means something new was created' },
      { line: 27, text: 'Price sent as text, so the check refuses it' },
      { line: 28, text: 'No Content-Type: the body is never parsed, so both fields look missing' },
    ] },
    { t: 'steps', items: [
      { title: 'The client builds text', text: '`JSON.stringify` turns the object into `{"name":"Pen","price":10}`.' },
      { title: 'It travels', text: 'fetch sends the method, headers and that text over the network to port 3000.' },
      { title: 'Middleware parses', text: '`express.json()` sees the JSON content type and puts a real object in `req.body`.' },
      { title: 'The handler checks and saves', text: 'Types are verified, an id is given, the product is added to the array.' },
      { title: 'The server answers', text: '`res.status(201).json(product)` turns the object back into text, which the client parses with `res.json()`.' },
    ] },
    { t: 'table', title: 'First-API problems', head: ['Symptom', 'Likely cause', 'Fix'], rows: [
      ['`req.body` is `undefined`', 'No `express.json()`, or no JSON `Content-Type`', 'Add both'],
      ['`ECONNREFUSED`', 'The server is not running, or the port is wrong', 'Start it and check the port'],
      ['`Unexpected token \'<\'`', 'You got an HTML page (often a 404) and parsed it as JSON', 'Print `res.status` and `await res.text()` first'],
      ['404 with a URL that looks right', 'Method or path differs from the route', 'Compare both exactly, including `/v1`'],
      ['The browser blocks the call but curl works', 'CORS (covered in the security lecture)', 'Allow your front end’s origin on the server'],
    ] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Add `GET /products?maxPrice=50` that returns only cheaper products, and `DELETE /products/:id` that replies **204** (success, no body). Correct result: after adding the pen, `?maxPrice=50` returns only the pen, the first delete gives 204 and deleting the same id again gives 404. Remember that query values arrive as strings.' },
    { t: 'h', text: 'Words you will meet often' },
    { t: 'table', title: 'Plain-words glossary', head: ['Word', 'Meaning'], rows: [
      ['**Endpoint**', 'One method + path your API answers, such as `GET /products/:id`'],
      ['**Resource**', 'A thing the API manages: a product, an order, a user'],
      ['**Header**', 'A `Name: value` line of extra information sent with a request or response'],
      ['**Body** / payload', 'The actual content being sent, often JSON'],
      ['**Redis**', 'A very fast key-value store kept in memory, often used for temporary data. Keys can expire on their own'],
      ['**Proxy** / load balancer', 'A middle server that receives requests and passes them to your app servers'],
      ['**CDN**', 'Servers around the world that keep copies of responses close to users'],
      ['**Hash**', 'A fixed-size fingerprint of some data. Same input, same output; you cannot work backwards'],
      ['**Token**', 'A string the client sends to prove who it is or what it may do'],
    ] },
    { t: 'hand', text: 'In the code ahead you will see names like `db`, `users` or `orders` that are never defined. They stand for your own database code, so the example can focus on the idea.' },
    { t: 'quiz', q: 'In `https://shop.com/products/17?currency=inr`, what is `currency=inr`?', options: ['A path parameter', 'A query parameter', 'The fragment', 'The port'], answer: 1, why: 'Everything after `?` is the query string. `17` is the path parameter.' },
    { t: 'quiz', q: 'Which of these is valid JSON?', options: ["{'name': 'Asha'}", '{name: "Asha"}', '{"name": "Asha"}', '{"name": "Asha",}'], answer: 2, why: 'JSON needs double-quoted keys and strings and does not allow a trailing comma.' },
    { t: 'qa', title: 'Interview round', items: [
      { q: 'What is an API?', a: 'A defined interface through which one program asks another for data or actions. A web API does this over HTTP, usually exchanging JSON.' },
      { q: 'Difference between a path parameter and a query parameter?', a: 'A path parameter identifies a specific resource (`/users/7`). A query parameter filters, sorts or paginates (`/users?role=mentor`).' },
      { q: 'Is JSON the same as a JavaScript object?', a: 'No. JSON is text with strict syntax and few types. An object is a live value in memory. `JSON.stringify` and `JSON.parse` convert between them.' },
    ] },
    { t: 'keypoints', items: [
      'An API is a contract: what you may ask, how to ask, and what comes back.',
      'The client asks, the server answers. They are roles, not machine types.',
      'URL = scheme, host, port, path, query, fragment. Origin = scheme + host + port.',
      'JSON is text. Use `JSON.stringify` to send and `JSON.parse` to read.',
      'An endpoint is a method plus a path.',
    ] },
  ],
};

const http = {
  id: 'http-deep-dive', title: 'HTTP Deep Dive', minutes: 27, part: 'Part 1 · The Web Contract',
  summary: 'Methods, status codes, headers, caching, cookies and CORS — the protocol every API sits on.',
  blocks: [
    { t: 'h', text: 'HTTP in one picture' },
    { t: 'p', text: 'HTTP is a **request/response** protocol. The client sends a request (**method**, the verb such as GET or POST, plus path, headers and an optional body). The server sends back a response (**status code**, headers and an optional body). Nothing more. Every REST API, every login flow, every "Login with Google" button is just this conversation repeated.' },
    { t: 'p', text: 'HTTP is **stateless**: the server does not remember you between requests. That single fact is why cookies, sessions and tokens exist — they are all tricks to smuggle "who am I" into each request.' },
    { t: 'hand', text: '**Stateless** means every request arrives like a stranger at a counter with no memory. "I logged in a minute ago" means nothing unless the request carries proof with it. That is the whole reason cookies and tokens exist.' },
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
Content-Length: 28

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
      { line: 9, text: 'Status line: version, code, reason phrase' },
      { line: 11, text: 'Location points at the newly created resource' },
    ] },
    { t: 'p', text: 'Read it top to bottom: request line, headers, one **blank line**, body. The response has the same shape. `Authorization: Bearer ...` carries a **token**, a string that proves who is calling. How tokens are made comes in Part 2.' },
    { t: 'analogy', title: 'A posted letter', text: 'The method and path are what you want and from which department. Headers are what is written on the envelope. The body is the letter inside. The status code is the stamp on the reply: done, not found, or we made a mistake.' },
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
    { t: 'hand', text: '**Idempotent** is a lift button: pressing it five times calls the lift once. "Set the address to X" is like that. "Add one more order" is not, because every press adds another. It matters because networks fail and clients retry.' },
    { t: 'callout', kind: 'interview', title: 'PUT vs PATCH vs POST', text: '`PUT /users/7` sends the **complete** user and replaces it; send it twice, same result (idempotent). `PATCH /users/7` sends only changed fields. `POST /users` creates a new one every call, so a retry can create a duplicate. That duplicate problem is why idempotency keys exist (next lecture).' },
    { t: 'quiz', q: 'A client times out on `DELETE /orders/9` and retries it. What is the right way to think about this?', options: ['Dangerous: it may delete two orders', 'Safe to retry: DELETE is idempotent, final state is the same', 'Not allowed: only GET can be retried', 'It must become a POST'], answer: 1, why: 'Idempotent means repeating leaves the same end state. The second call may return 404, but nothing extra is deleted.' },
    { t: 'h', text: 'Status codes you must know cold' },
    { t: 'p', text: 'Pick the code by **who is at fault**. 2xx: all good. 3xx: go elsewhere. 4xx: the client messed up. 5xx: the server messed up. Returning `200` with `{ "error": true }` in the body is the classic beginner crime — monitoring tools, caches and clients all rely on the status line.' },
    { t: 'table', title: 'Status code cheat-sheet', head: ['Code', 'Name', 'When to use'], rows: [
      ['200', 'OK', 'Successful GET / PUT / PATCH with a body'],
      ['201', 'Created', 'POST created something; add `Location` header'],
      ['202', 'Accepted', 'Queued for async processing, not done yet'],
      ['204', 'No Content', 'Success, nothing to return (DELETE, some PUTs)'],
      ['301 / 308', 'Moved Permanently', 'URL changed forever. 308 keeps the method; after 301 a POST may become GET'],
      ['302 / 307', 'Temporary redirect', 'Temporary move. 307 keeps the method; after 302 a POST may become GET'],
      ['304', 'Not Modified', 'Conditional GET: your cached copy is still fine'],
      ['400', 'Bad Request', 'Malformed JSON, missing fields'],
      ['401', 'Unauthorized', 'Really "unauthenticated": no or invalid credentials'],
      ['403', 'Forbidden', 'Authenticated, but not allowed'],
      ['404', 'Not Found', 'Resource does not exist (also used to hide existence)'],
      ['405', 'Method Not Allowed', 'Wrong verb for this URL'],
      ['406', 'Not Acceptable', 'Server cannot produce the format in `Accept`'],
      ['409', 'Conflict', 'Duplicate email, version mismatch'],
      ['412', 'Precondition Failed', 'Resource changed since you read it (`If-Match`)'],
      ['413', 'Content Too Large', 'Request body is over the size limit'],
      ['415', 'Unsupported Media Type', 'Body format not accepted'],
      ['422', 'Unprocessable Content', 'JSON is valid but business validation failed'],
      ['429', 'Too Many Requests', 'Rate limited; send `Retry-After`'],
      ['500', 'Internal Server Error', 'Unhandled bug'],
      ['502 / 503 / 504', 'Bad Gateway / Unavailable / Timeout', 'Proxy or upstream trouble, overloaded, slow upstream'],
    ] },
    { t: 'hand', text: '401 vs 403 is an interview favourite. 401 = "Who are you? I could not identify you." 403 = "I know exactly who you are, but you are not allowed in."' },
    { t: 'h', text: 'Headers that do the real work' },
    { t: 'cards', items: [
      { title: 'Content-Type / Accept', text: 'What the body is, and what the client is willing to receive. Mismatch gives 415 or 406.' },
      { title: 'Authorization', text: 'Proof of identity: `Bearer <token>` or `Basic <base64>`. (Base64 is a way to write bytes as plain letters. It hides nothing.) Never put secrets in URLs; they land in logs and history.' },
      { title: 'Cookie / Set-Cookie', text: 'Server sets, browser replays automatically on matching requests.' },
      { title: 'Cache-Control, ETag', text: 'Control caching and conditional requests.' },
      { title: 'Origin / Access-Control-*', text: 'The CORS family. Browser-enforced cross-site rules.' },
      { title: 'User-Agent, X-Request-Id', text: 'Debugging. A request id that flows through every service saves hours.' },
    ] },
    { t: 'h', text: 'Caching and conditional requests' },
    { t: 'p', text: 'The fastest request is the one you never make. `Cache-Control` tells browsers and CDNs how long a response may be reused. When it expires, the client does not re-download blindly; it asks "has this changed?" using a **validator**: usually an `ETag`, a short version label the server attaches to a response.' },
    { t: 'diagram', kind: 'seq', title: 'Conditional GET with ETag', actors: ['Browser', 'Server'], messages: [
      { from: 0, to: 1, text: 'GET /api/products/5' },
      { from: 1, to: 0, text: '200 OK  ETag: "v7"  Cache-Control: max-age=60', dashed: true },
      { from: 0, to: 1, text: '(after 60s) GET ...  If-None-Match: "v7"' },
      { from: 1, to: 0, text: '304 Not Modified  (no body, tiny)', dashed: true },
    ] },
    { t: 'quiz', q: 'The client sends `If-None-Match` with the ETag it holds, and the data has not changed. What should the server reply?', options: ['200 with the full body again', '404 Not Found', '304 Not Modified with no body', '204, and the client must delete its copy'], answer: 2, why: '304 tells the client its stored copy is still good, which saves sending the body again.' },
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

  // db stands for your database code
  const body = JSON.stringify(product);
  const hash = createHash('sha1').update(body).digest('hex');
  const etag = '"' + hash + '"';

  res.set({
    ETag: etag,
    'Cache-Control': 'public, max-age=60, stale-while-revalidate=30',
  });

  if (req.headers['if-none-match'] === etag) {
    return res.status(304).end();
  }
  res.type('json').send(body);
});`, notes: [
      { line: 12, text: 'A hash of the body is a cheap validator; Express can also do this for you (res.send adds weak ETags by default)' },
      { line: 20, text: 'Client already has this version: send headers only' },
      { line: 17, text: 'Browser can reuse for 60s with zero network, then revalidate' },
    ] },
    { t: 'h', text: 'Cookies: the browser’s memory for your server' },
    { t: 'p', text: 'The server sends `Set-Cookie`. The browser stores it and attaches `Cookie` to every later request to that site. Attributes decide *who can read it* and *when it is sent*. Getting these flags right is half of web auth security.' },
    { t: 'p', text: 'To understand those attributes you need three ideas first. Each gets its full treatment in the security lecture.' },
    { t: 'table', title: 'Three words before cookie flags', head: ['Word', 'Plain meaning'], rows: [
      ['**XSS** (cross-site scripting)', 'An attacker manages to run their JavaScript inside *your* web page'],
      ['**CSRF** (cross-site request forgery)', 'A different website makes your browser send a request to a site where you are logged in, and your cookie goes along'],
      ['**Site**', 'Scheme + main domain. `app.shop.com` and `api.shop.com` are the **same site** (but different origins). `evil.com` is **cross-site**'],
    ] },
    { t: 'code', lang: 'http', title: 'A hardened session cookie', code: `Set-Cookie: __Host-sid=9f8a1c...; Path=/; Max-Age=604800;
  HttpOnly; Secure; SameSite=Lax`, notes: [
      { line: 1, text: '__Host- prefix forces Secure, Path=/ and no Domain: cannot be overwritten by sibling subdomains' },
    ] },
    { t: 'table', title: 'Cookie flags', head: ['Flag', 'Effect', 'Defends against'], rows: [
      ['`HttpOnly`', 'JavaScript cannot read it (`document.cookie`)', 'Token theft via XSS'],
      ['`Secure`', 'Only sent over HTTPS', 'Sniffing on plain HTTP'],
      ['`SameSite=Strict`', 'Never sent on cross-site requests', 'CSRF (strongest, but breaks links from other sites into a logged-in state)'],
      ['`SameSite=Lax`', 'Same-site requests, plus cross-site only when the user navigates there (clicks a link)', 'Most CSRF'],
      ['`SameSite=None; Secure`', 'Sent everywhere (needed for embedded/3rd-party use)', 'Nothing: you must add CSRF defence yourself'],
      ['`Max-Age` / `Expires`', 'Lifetime; omit for a session cookie', 'Long-lived stolen sessions'],
      ['`Domain` / `Path`', 'Scope of where it is sent', 'Over-sharing with subdomains'],
    ] },
    { t: 'callout', kind: 'warn', title: 'Always write SameSite yourself', text: 'Chrome and Edge treat a cookie without `SameSite` as `Lax`, but not every browser does (Safari does not). Never rely on the default.' },
    { t: 'code', lang: 'js', title: 'Setting and clearing a cookie in Express', code: `res.cookie('__Host-sid', sessionId, {
  httpOnly: true,
  secure: true,
  sameSite: 'lax',
  path: '/',
  maxAge: 7 * 24 * 60 * 60 * 1000,
});

res.clearCookie('__Host-sid', {
  httpOnly: true, secure: true, sameSite: 'lax', path: '/',
});`, notes: [
      { line: 6, text: 'Express takes milliseconds here; the header itself uses seconds' },
      { line: 9, text: 'To delete a cookie, repeat the same name and attributes' },
    ] },
    { t: 'h', text: 'CORS, finally explained properly' },
    { t: 'p', text: 'Browsers enforce the **Same-Origin Policy**: JavaScript on `https://app.com` cannot read responses from `https://api.com`. An **origin** is scheme + host + port; change any one and it is cross-origin. **CORS** is the server’s way of saying "I allow that origin to read my responses".' },
    { t: 'callout', kind: 'remember', title: 'CORS is a browser rule, not a server firewall', text: 'curl, Postman and other servers ignore CORS entirely. It protects *users’ browsers*, not your API. Never use it as your only access control.' },
    { t: 'p', text: 'A **simple** request is roughly what a plain HTML form could already send: GET, HEAD or POST, with no custom headers and a form or plain-text content type. The browser sends it directly and only then checks the response headers, so the server **has already run it**. For anything else (a JSON content type, headers like `Authorization`, methods like PUT/DELETE) it first sends a **preflight** `OPTIONS` request to ask permission.' },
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
    // false = send no CORS headers, so the browser blocks the read
    cb(null, !origin || allowed.has(origin));
  },
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
  maxAge: 600,
}));`, notes: [
      { line: 3, text: 'Explicit allow-list. Never reflect any Origin blindly' },
      { line: 11, text: 'No Origin header = same-origin or non-browser client' },
      { line: 15, text: 'Needed if the browser must send cookies. Then Allow-Origin can NOT be * ' },
      { line: 16, text: 'Browser caches the preflight answer for 10 minutes' },
    ] },
    { t: 'callout', kind: 'warn', title: 'The wildcard trap', text: '`Access-Control-Allow-Origin: *` together with credentials is rejected by browsers. And the "fix" of echoing back whatever `Origin` arrives while sending `Allow-Credentials: true` is a real vulnerability: any evil site can then read logged-in users’ data.' },
    { t: 'h', text: 'HTTP versions and TLS in two minutes' },
    { t: 'table', head: ['Version', 'Key idea', 'Why you care'], rows: [
      ['HTTP/1.1', 'Text protocol, one request at a time per connection (keep-alive reuses it)', 'Head-of-line blocking (a slow response holds up those behind it); browsers open ~6 connections per host'],
      ['HTTP/2', 'Binary, multiplexed streams over one TCP connection, header compression', 'Many parallel requests, no sharding hacks'],
      ['HTTP/3', 'Same semantics over QUIC (UDP), TLS 1.3 built in', 'Faster handshakes, no TCP head-of-line blocking, survives network switches'],
    ] },
    { t: 'p', text: '**HTTPS** is HTTP inside **TLS** (Transport Layer Security). TLS gives you encryption (nobody can read), integrity (nobody can change) and server identity (via certificates). Auth tokens over plain HTTP are readable by anyone on the café Wi-Fi, so in production everything is HTTPS, with the `Strict-Transport-Security` (**HSTS**) header telling browsers never to even try HTTP.' },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Run `curl -i` against any public site twice, the second time sending `-H "If-None-Match: <the ETag you got>"`. Correct result: the first reply is 200 with headers you can name, the second is **304** with no body if the server supports ETags. Not every server does, so try another if needed.' },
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
  id: 'rest-design', title: 'REST API Design', minutes: 28, part: 'Part 1 · The Web Contract',
  summary: 'Resources, naming, pagination, filtering, versioning, idempotency keys and a consistent error format.',
  blocks: [
    { t: 'h', text: 'What REST actually is' },
    { t: 'p', text: '**REST** (Roy Fielding, 2000) is an architectural style, not a standard. In practice when someone says "REST API" they mean: **resources identified by URLs, manipulated with HTTP methods, exchanged as JSON, stateless between requests**.' },
    { t: 'analogy', title: 'Restaurant', text: 'Menu items are **resources** (nouns). Waiter actions are **methods**: bring (GET), place order (POST), change order (PUT/PATCH), cancel (DELETE). The waiter does not remember you between visits unless you show your card (token). That is statelessness in a nutshell.' },
    { t: 'cards', items: [
      { title: 'Client–server', text: 'UI and data concerns separated; they evolve independently.' },
      { title: 'Stateless', text: 'Each request carries everything needed. Easy horizontal scaling.' },
      { title: 'Cacheable', text: 'Responses declare whether they can be cached.' },
      { title: 'Uniform interface', text: 'Same verbs, same URL conventions everywhere.' },
      { title: 'Layered', text: 'Proxies, gateways, CDNs sit in between invisibly.' },
    ] },
    { t: 'h', text: 'Naming resources' },
    { t: 'compare', left: { title: 'Verbs in URLs (RPC-ish)', tone: 'bad', items: ['`POST /createUser`', '`GET /getAllOrders`', '`POST /deleteOrder?id=4`', '`GET /user_orders/List`'] }, right: { title: 'Nouns + methods', tone: 'good', items: ['`POST /users`', '`GET /orders`', '`DELETE /orders/4`', '`GET /users/7/orders`'] } },
    { t: 'list', items: [
      'Plural nouns for collections: `/orders`, and `/orders/42` for one item.',
      'Lowercase, hyphens for words: `/order-items` (not camelCase or underscores).',
      'Nest only one level to show ownership: `/users/7/orders`. Deeper than two levels gets painful; use `/orders?userId=7` or link ids.',
      'Actions that do not fit CRUD are fine as sub-resources: `POST /orders/42/cancel`, `POST /auth/login`. Be pragmatic.',
      'Do not leak implementation: no `.php`, no table names, and remember that ids like 1, 2, 3 are easy to guess. Always check that the caller may see that record; random ids (**UUIDs**) are only an extra layer.',
    ] },
    { t: 'table', title: 'CRUD mapping for /orders', head: ['Action', 'Request', 'Success', 'Typical errors'], rows: [
      ['List', '`GET /orders?status=paid&page=2`', '200 + array', '400 bad filter'],
      ['Read', '`GET /orders/42`', '200', '404'],
      ['Create', '`POST /orders`', '201 + `Location`', '400 / 422 / 409'],
      ['Replace', '`PUT /orders/42`', '200 or 204', '404 / 422'],
      ['Update part', '`PATCH /orders/42`', '200', '404 / 422'],
      ['Delete', '`DELETE /orders/42`', '204', '404 (or 204 again, both acceptable)'],
    ] },
    { t: 'p', text: 'The router below uses **zod** for validation, as in the Node.js topic. It also reads `req.user`: assume a login check has already run and filled it. You will build that check in Part 2.' },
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
      errors: parsed.error.issues.map((i) => (
        { field: i.path.join('.'), message: i.message })),
    });
  }
  const data = { ...parsed.data, userId: req.user.id };
  const order = await orders.create(data);
  res.status(201)
    .location(\`/api/v1/orders/\${order.id}\`).json(order);
});

router.get('/:id', async (req, res) => {
  const { id } = req.params;
  const order = await orders.findOne({ id, userId: req.user.id });
  if (!order) {
    return res.status(404).json({ title: 'Order not found', status: 404 });
  }
  res.json(order);
});

export default router;`, notes: [
      { line: 6, text: 'Validate at the edge: never trust req.body' },
      { line: 14, text: '422 = syntactically fine, semantically invalid. Many teams use 400; pick one and stay consistent' },
      { line: 15, text: 'Machine-readable error shape (RFC 9457 style) with per-field details' },
      { line: 24, text: '201 + Location header is the correct create response' },
      { line: 29, text: 'Filtering by userId stops IDOR (insecure direct object reference): reading other people’s orders by changing the id' },
    ] },
    { t: 'h', text: 'Pagination' },
    { t: 'p', text: '**Pagination** means returning a long list in small pages. Never return an unbounded list. Three common strategies behave very differently at scale.' },
    { t: 'table', title: 'Pagination strategies', head: ['Style', 'Request', 'Pros', 'Cons'], rows: [
      ['Offset / limit', '`?limit=20&offset=40` or `?page=3`', 'Simple, can jump to page N', 'Slow for big offsets (DB scans and skips rows); duplicates/skips if data changes while paging'],
      ['Cursor (keyset)', '`?limit=20&after=eyJpZCI6NDJ9`', 'Stable, fast with an index, great for infinite scroll', 'No random page jump; cursor should be opaque'],
      ['Time-based', '`?since=2026-01-01T00:00:00Z`', 'Good for sync / feeds', 'Needs a second column to break ties'],
    ] },
    { t: 'p', text: 'A **cursor** is a bookmark: "give me the rows after this one". Here the bookmark is the last row’s `(created_at, id)` pair, written as Base64 text. (SQL itself is covered in the SQL and PostgreSQL topic.)' },
    { t: 'hand', text: 'Offset pagination says "skip 40 items". If someone adds an item while you read, everything shifts and you see one twice. A cursor says "continue after **this item**", like a bookmark in a book. New pages inserted earlier do not move your bookmark.' },
    { t: 'code', lang: 'js', title: 'Keyset pagination with PostgreSQL', code: `router.get('/', async (req, res) => {
  const asked = Number.parseInt(req.query.limit, 10) || 20;
  const limit = Math.min(Math.max(asked, 1), 100);
  const after = req.query.after ? decodeCursor(req.query.after) : null;

  const where = after ? 'WHERE (created_at, id) < ($2, $3)' : '';
  const params = after ? [after.createdAt, after.id] : [];

  const { rows } = await pool.query(
    \`SELECT id, title, created_at::text AS created_at
       FROM posts \${where}
      ORDER BY created_at DESC, id DESC
      LIMIT $1\`,
    [limit + 1, ...params],
  );

  const items = rows.slice(0, limit);
  const last = items.at(-1);
  res.json({
    items,
    nextCursor: rows.length > limit ? encodeCursor(last) : null,
  });
});

function encodeCursor({ created_at, id }) {
  const json = JSON.stringify({ createdAt: created_at, id });
  return Buffer.from(json).toString('base64url');
}

function decodeCursor(text) {
  try {
    return JSON.parse(Buffer.from(text, 'base64url').toString());
  } catch {
    throw Object.assign(new Error('Bad cursor'), { status: 400 });
  }
}`, notes: [
      { line: 3, text: 'Clamp the limit. Otherwise ?limit=1000000 can overload your server' },
      { line: 6, text: 'Compares the pair as one value: uses an index on (created_at, id) and handles ties' },
      { line: 10, text: 'Keep the time as text: a JS Date would lose the microseconds' },
      { line: 14, text: 'Fetch one extra row to learn whether another page exists' },
      { line: 34, text: 'A tampered cursor is the client’s mistake: answer 400, not 500' },
    ] },
    { t: 'h3', text: 'Watch offset pagination go wrong' },
{ t: 'p', text: 'You can see the difference without a database. Posts are listed newest first, two per page. While you read page 1, somebody publishes a new post.' },
{ t: 'code', lang: 'js', title: 'pages.js', code: `// newest first. A new post arrives between page 1 and page 2
let posts = [50, 40, 30, 20, 10].map((id) => ({ id }));
const ids = (list) => list.map((p) => p.id);

const byOffset = (offset) => ids(posts.slice(offset, offset + 2));
const after = (cursor) =>
  ids(posts.filter((p) => p.id < cursor).slice(0, 2));

const first = byOffset(0);
console.log('page 1       ', first);
posts = [{ id: 60 }, ...posts];
console.log('offset page 2', byOffset(2));
console.log('cursor page 2', after(first.at(-1)));`, output: `page 1        [ 50, 40 ]
offset page 2 [ 40, 30 ]
cursor page 2 [ 30, 20 ]`, notes: [{ line: 5, text: 'Offset counts positions, and positions move when rows are added' }, { line: 7, text: 'The cursor compares values, which do not move' }] },
{ t: 'table', title: 'The list before and after the new post', head: ['Position', '0', '1', '2', '3', '4', '5'], rows: [
  ['While reading page 1', '50', '40', '30', '20', '10', ''],
  ['After post 60 arrives', '60', '50', '40', '30', '20', '10'],
] },
{ t: 'p', text: '"Skip 2" now skips 60 and 50, so post 40 appears a second time. A deletion does the opposite: a post slides up into the page you already read, and you never see it.' },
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
    { t: 'p', text: '**Versioning** means keeping the old behaviour available while you introduce a new one. Once mobile apps use your API, you cannot break it. Version when you must make a **breaking change** (removing/renaming a field, changing meaning). Adding optional fields is non-breaking, so no new version needed.' },
    { t: 'table', head: ['Where', 'Example', 'Notes'], rows: [
      ['URL path', '`/api/v1/orders`', 'Most common, obvious, easy to route and cache. Recommended for beginners.'],
      ['Header', '`Accept: application/vnd.shop.v2+json`', 'Pure but harder to test in a browser'],
      ['Query', '`/orders?version=2`', 'Easy but pollutes cache keys; rare'],
      ['Date-based', '`Stripe-Version: 2025-03-31`', 'Used by Stripe; each account pinned to a date'],
    ] },
    { t: 'hand', text: 'Pro tip: deprecate politely. Send `Deprecation` and `Sunset` headers, log who still calls v1, and give months of notice, not days.' },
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
    { t: 'hand', text: 'The client makes up one ticket number for one **intention** ("pay this order") and reuses it on every retry. The server keeps a notebook: seen this ticket? Then hand back the same answer and charge nothing. A new payment gets a new ticket.' },
    { t: 'p', text: 'The key store is usually **Redis**, a fast in-memory key-value store. Its `SET` with the `NX` option writes only if the key does not exist yet, and `EX` makes the key expire after some seconds.' },
    { t: 'code', lang: 'js', title: 'Idempotency middleware (sketch)', code: `export async function idempotent(req, res, next) {
  const key = req.get('Idempotency-Key');
  if (!key) {
    return res.status(400).json({ title: 'Idempotency-Key required' });
  }

  const redisKey = \`idem:\${req.user.id}:\${key}\`;
  const claimed = await redis.set(
    redisKey, 'processing', { NX: true, EX: 86400 });

  if (!claimed) {
    const saved = await redis.get(redisKey);
    if (saved === 'processing') {
      return res.status(409).json({ title: 'Request in progress' });
    }
    const { status, body } = JSON.parse(saved);
    return res.status(status).json(body);
  }

  const send = res.json.bind(res);
  res.json = (body) => {
    const done = res.statusCode >= 500
      ? redis.del(redisKey)
      : redis.set(redisKey,
          JSON.stringify({ status: res.statusCode, body }),
          { EX: 86400 });
    done.catch(console.error);
    return send(body);
  };
  next();
}`, notes: [
      { line: 7, text: 'Scope keys per user so one user cannot replay another’s' },
      { line: 8, text: 'SET NX is atomic: only one concurrent request wins the claim' },
      { line: 13, text: 'Concurrent duplicate while the first is running: 409, client retries later' },
      { line: 21, text: 'Wrap res.json to persist the final response for replays' },
    ] },
    { t: 'h', text: 'Two people editing the same record' },
    { t: 'p', text: 'Asha and Ravi both open product 5. Asha saves a new price. Ravi, still looking at the old page, saves a new name and silently undoes her change. This is the **lost update** problem. The fix reuses `ETag` from the HTTP lecture: send back the version you read in `If-Match`.' },
    { t: 'diagram', kind: 'seq', title: 'Optimistic locking with If-Match', actors: ['Asha', 'API', 'Ravi'], messages: [
      { from: 0, to: 1, text: 'GET -> ETag "7"' },
      { from: 2, to: 1, text: 'GET -> ETag "7"' },
      { from: 0, to: 1, text: 'PATCH If-Match: "7"' },
      { from: 1, to: 0, text: '200, now "8"', dashed: true },
      { from: 2, to: 1, text: 'PATCH If-Match: "7"' },
      { from: 1, to: 2, text: '412: reload first', dashed: true },
    ] },
    { t: 'quiz', q: 'Ravi saves with `If-Match` holding an old version, after Asha has already saved. What should happen?', options: ['Ravi silently overwrites Asha', 'Both records are kept as duplicates', 'The server crashes', 'The server rejects it with 412 so Ravi can reload and retry'], answer: 3, why: 'The precondition no longer matches, so the update is refused. This is what stops lost updates.' },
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
      { line: 15, text: 'Never send stack traces or SQL errors to clients; log them instead' },
    ] },
    { t: 'quiz', q: 'A user submits a signup form with an email already registered. Best status?', options: ['200 with error:true', '409 Conflict', '500', '404'], answer: 1, why: '409 signals a conflict with current state. (Some teams use 422 here too; what matters is consistency. Also consider user-enumeration risk on login/reset flows.)' },
    { t: 'h', text: 'HATEOAS and Richardson levels, briefly' },
    { t: 'p', text: 'Leonard Richardson’s maturity model: **L0** one endpoint (RPC over HTTP), **L1** resources, **L2** proper HTTP verbs and status codes, **L3** hypermedia links in responses (HATEOAS). Nearly every real API stops at L2. Know L3 exists, and that "true REST" requires it, but do not feel guilty skipping it.' },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Design the endpoints for a library: books, members and loans. Include list filtering, pagination, returning a book and the error body. Correct result: nouns in paths, no `/getBooks`, borrowing is `POST /loans`, a double borrow gives 409, and every error has the same shape.' },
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
  id: 'rest-graphql-grpc-ws', title: 'REST vs GraphQL vs gRPC vs WebSockets', minutes: 24, part: 'Part 1 · The Web Contract',
  summary: 'Four ways services talk. What each is good at, where each hurts, and how to answer "which would you pick?".',
  blocks: [
    { t: 'h', text: 'There is no best protocol, only trade-offs' },
    { t: 'p', text: 'REST is the default for public web APIs. But the moment a mobile app needs 6 calls to render one screen, or two internal services need to talk at 50,000 requests per second, or a chat message must reach you instantly, other tools fit better. Interviewers love this question because it tests judgement, not memorisation.' },
    { t: 'p', text: 'Two words for the picture below. A **microservice** is a small separate server that owns one job (users, orders, payments). An **API gateway** is the single front door that receives outside requests and forwards them to those services.' },
    { t: 'diagram', kind: 'graph', title: 'Where each one lives', nodes: [
      { id: 'web', label: 'Browser / Mobile', x: 10, y: 50 },
      { id: 'gw', label: 'API Gateway (REST or GraphQL)', x: 42, y: 50, tone: 'violet' },
      { id: 'u', label: 'User svc', x: 80, y: 15, tone: 'cyan' },
      { id: 'o', label: 'Order svc', x: 80, y: 50, tone: 'cyan' },
      { id: 'p', label: 'Payment svc', x: 80, y: 85, tone: 'cyan' },
      { id: 'ws', label: 'WebSocket server', x: 42, y: 90, tone: 'pink' },
    ], edges: [
      { from: 'web', to: 'gw', label: 'HTTP/JSON', directed: true },
      { from: 'web', to: 'ws', label: 'wss://', directed: true },
      { from: 'gw', to: 'u', label: 'gRPC', directed: true },
      { from: 'gw', to: 'o', label: 'gRPC', directed: true },
      { from: 'o', to: 'p', label: 'gRPC', directed: true },
    ] },
    { t: 'analogy', title: 'Four ways to get food', text: 'REST is a fixed menu: order dish number 4. GraphQL is a buffet: fill your plate with exactly what you want. gRPC is the pass between two chefs: short, exact calls. A WebSocket is a phone line left open to the kitchen.' },
    { t: 'h', text: 'GraphQL' },
    { t: 'p', text: 'GraphQL (Facebook, open-sourced 2015) exposes **one endpoint**, usually `POST /graphql`, and a typed schema. The client writes a query describing exactly the shape of data it wants, and the server returns exactly that. This avoids **over-fetching** (receiving fields you do not need) and **under-fetching** (needing more calls to get the rest).' },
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
    { t: 'p', text: 'On the server, a **resolver** is the function that produces one field. That creates a trap called the **N+1 problem**: 1 query fetches 50 users, then 50 more queries fetch each user’s orders. **DataLoader** collects those 50 ids and fetches them in one query.' },
    { t: 'hand', text: 'The **N+1** trap in numbers: 1 query fetches 20 orders, then the resolver for "customer" runs once per order, making 20 more. A loader waits a moment, collects all 20 ids and asks once: "give me these customers".' },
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
  User: {
    orders: (user, _, ctx) => ctx.loaders.ordersByUser.load(user.id),
  },
  Mutation: {
    renameUser: (_, { id, name }, ctx) => {
      if (ctx.user?.id !== id) throw new Error('Forbidden');
      return ctx.db.users.update(id, { name });
    },
  },
};

const server = new ApolloServer({ typeDefs, resolvers });
await startStandaloneServer(server, {
  context: async ({ req }) => buildContext(req),
});`, notes: [
      { line: 5, text: 'The schema is the contract. ! means non-null' },
      { line: 14, text: 'DataLoader batches per-request lookups: fixes the N+1 problem' },
      { line: 18, text: 'Authorization lives in resolvers; do it per field/object, not only at the endpoint' },
    ] },
    { t: 'callout', kind: 'warn', title: 'GraphQL gotchas', text: 'Most responses are `200 OK`, even failed ones (look for the `errors` array), HTTP caching is harder (POST), the **N+1 problem** needs batching, and a malicious client can send a deeply nested expensive query. Add depth/complexity limits, persisted queries and disable introspection in production if the API is private.' },
    { t: 'h3', text: 'What actually goes over the wire' },
    { t: 'p', text: 'A GraphQL call is an ordinary POST whose JSON body holds the query text and its **variables** (the values, kept separate so the query itself never changes). The reply has up to two keys: `data` and `errors`. Reading is a `query`; changing something is a `mutation`.' },
    { t: 'codetabs', tabs: [
      { label: 'Request', lang: 'http', code: `POST /graphql
Content-Type: application/json

{
  "query": "mutation Rename($id: ID!, $name: String!) { renameUser(id: $id, name: $name) { id name } }",
  "variables": { "id": "7", "name": "Asha" }
}` },
      { label: 'Success', lang: 'json', code: `{
  "data": { "renameUser": { "id": "7", "name": "Asha" } }
}` },
      { label: 'Failure (often still 200)', lang: 'json', code: `{
  "data": { "renameUser": null },
  "errors": [
    { "message": "Forbidden", "path": ["renameUser"] }
  ]
}` },
    ] },
    { t: 'diagram', kind: 'tree', title: 'One resolver per field, run from the top down', root: { label: 'Query.user(id: 7)', sub: '1 database call', tone: 'violet', children: [
      { label: 'User.name', sub: 'read from the object', tone: 'gray' },
      { label: 'User.orders', sub: '1 call', tone: 'cyan', children: [
        { label: 'Order.items', sub: 'once per order: batch it', tone: 'red' },
      ] },
    ] } },
    { t: 'h', text: 'gRPC' },
    { t: 'p', text: '**RPC** (remote procedure call) means calling a function that runs on another machine. gRPC (Google) uses **Protocol Buffers** (compact binary, schema-first) over **HTTP/2**. You write a `.proto` file; code generators produce typed clients and servers in Go, Java, Python, Node and more. It supports unary calls and **streaming** in either direction.' },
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
    { t: 'steps', items: [
      { title: 'Write the contract', text: '`orders.proto` lists the methods and the shape of each message. Both teams share this file.' },
      { title: 'Generate or load code', text: 'A tool reads the file and gives each language a **stub**: a local object whose methods look like normal functions.' },
      { title: 'Call it', text: '`client.getOrder({ id: "42" })`. The stub packs the message into compact bytes (field number + value, no key names).' },
      { title: 'Send over HTTP/2', text: 'Many calls share one open connection at the same time, so there is no new handshake per call.' },
      { title: 'Run it', text: 'The server unpacks the bytes, runs your `GetOrder` function and sends back an `Order`, or a gRPC status such as `NOT_FOUND` or `DEADLINE_EXCEEDED`.' },
    ] },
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
    { t: 'quiz', q: 'What is the main thing a WebSocket gives you that ordinary request and response does not?', options: ['The server can send messages at any time on the open connection', 'Automatic database storage', 'No need for any authentication', 'Free caching on CDNs'], answer: 0, why: 'The connection stays open and both sides may speak. You still have to authenticate it, and responses are not cached like HTTP.' },
    { t: 'code', lang: 'js', title: 'Tiny chat server with ws', code: `import { WebSocketServer } from 'ws';

const wss = new WebSocketServer({ port: 8080, maxPayload: 16 * 1024 });

wss.on('connection', async (socket, req) => {
  if (req.headers.origin !== 'https://app.jobreadyu.com') {
    return socket.close(4403, 'bad origin');
  }
  const user = await userFromCookie(req.headers.cookie);
  if (!user) return socket.close(4401, 'unauthorized');

  socket.on('message', (raw) => {
    let msg;
    try { msg = JSON.parse(raw); } catch { return; }

    const text = String(msg.text);
    const out = JSON.stringify({ from: user.name, text });
    for (const client of wss.clients) {
      if (client.readyState === 1) client.send(out);
    }
  });
});`, notes: [
      { line: 6, text: 'CORS does not protect WebSockets, so check Origin yourself' },
      { line: 9, text: 'Your login check from Part 2. Browsers send cookies with the handshake' },
      { line: 14, text: 'Bad input must not crash the server' },
      { line: 19, text: '1 means open. Skip sockets that are closing' },
    ] },
    { t: 'callout', kind: 'info', title: 'SSE: the underrated cousin', text: '**Server-Sent Events** are plain HTTP streaming (`text/event-stream`), one-way server to client, auto-reconnect built in. For notifications, progress bars and LLM token streaming, SSE is simpler than WebSockets. Use WebSockets only when the client also needs to push frequently.' },
    { t: 'diagram', kind: 'seq', title: 'Three ways to learn that something changed', actors: ['Browser', 'Server'], messages: [
      { from: 0, to: 1, text: 'Polling: anything new?' },
      { from: 1, to: 0, text: 'no (repeat every few seconds)', dashed: true },
      { from: 0, to: 1, text: 'Long polling: tell me when there is' },
      { from: 1, to: 0, text: '...held open, then: message 18', dashed: true },
      { from: 0, to: 1, text: 'SSE: open one stream' },
      { from: 1, to: 0, text: 'data: 19', dashed: true },
      { from: 1, to: 0, text: 'data: 20', dashed: true },
    ] },
    { t: 'h', text: 'Webhooks: the API calls you' },
    { t: 'p', text: 'Normally you ask a payment company "is it paid yet?" again and again (**polling**). A **webhook** flips this: you register a URL, and *their* server sends a POST to it when something happens.' },
    { t: 'p', text: 'Anyone can POST to a public URL, so the sender signs each message with **HMAC**: a hash that also mixes in a secret that only the two of you know. You recompute it and compare.' },
    { t: 'hand', text: 'The signature is a wax seal made with a secret only you and the sender know. You make your own seal from the **exact bytes** received and compare. If you parse the JSON and write it out again first, spacing may change and the seals no longer match.' },
    { t: 'code', lang: 'js', title: 'verify-webhook.js', code: `import { createHmac, timingSafeEqual } from 'node:crypto';

const SECRET = 'whsec_demo';
const sign = (time, body) =>
  createHmac('sha256', SECRET).update(\`\${time}.\${body}\`).digest('hex');

function verify({ time, body, signature }, now) {
  if (Math.abs(now - time) > 300) return 'too old';
  const expected = Buffer.from(sign(time, body));
  const given = Buffer.from(signature);
  const same = expected.length === given.length &&
    timingSafeEqual(expected, given);
  return same ? 'accepted' : 'bad signature';
}

const body = '{"event":"payment.paid","amount":499}';
const msg = { time: 1000, body, signature: sign(1000, body) };

console.log(verify(msg, 1010));
console.log(verify({ ...msg, body: body.replace('499', '1') }, 1010));
console.log(verify(msg, 5000));`, output: `accepted
bad signature
too old`, notes: [
      { line: 5, text: 'Sign the raw body text, before any JSON parsing' },
      { line: 8, text: 'The timestamp stops an old, captured message being replayed' },
      { line: 12, text: 'Takes the same time wherever the mismatch is, so timing leaks nothing' },
    ] },
    { t: 'callout', kind: 'tip', title: 'Receiving webhooks well', text: 'Verify, store the event, reply `2xx` quickly and do the slow work afterwards. Senders retry, so handle the same event id only once. In Express, use `express.raw()` on this route to get the untouched body.' },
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
    { t: 'hand', text: 'When the interviewer asks "which would you pick?", here is a safe answer: "Default to REST. GraphQL when many clients need flexible data. gRPC between internal services. WebSocket/SSE only where you need real-time push." Then give your reasoning.' },
    { t: 'h3', text: 'Scaling WebSockets' },
    { t: 'p', text: 'Each connection is stateful and pinned to one server. With 3 servers, a message to user A on server 1 must reach user B on server 3, so servers publish through a shared bus (Redis pub/sub, NATS, Kafka). Load balancers need sticky routing or you handle reconnects gracefully with message ids so clients can resume.' },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Pick a style for each and write one sentence of reasoning: (1) a public weather API for outside developers, (2) a mobile home screen mixing profile, orders and offers, (3) a progress bar for a video export, (4) a payment company telling you a charge succeeded, (5) two internal services exchanging stock levels thousands of times a second. A sensible answer: REST, GraphQL, SSE, webhook, gRPC. Another choice is fine if your reason names a real need.' },
    { t: 'table', title: 'Real-time symptoms', head: ['Symptom', 'Likely cause', 'Fix'], rows: [
      ['Socket closes after about a minute of silence', 'A proxy drops idle connections', 'Send ping messages (heartbeats) and reconnect'],
      ['Some users miss messages when you add a second server', 'Each server only knows its own sockets', 'Publish through a shared bus such as Redis'],
      ['Webhook handled twice', 'The sender retried', 'Store event ids and skip ones already seen'],
      ['Signature never matches', 'You verified re-serialised JSON', 'Verify the raw body bytes'],
    ] },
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
  id: 'authn-passwords', title: 'Authentication, Authorization & Passwords', minutes: 26, part: 'Part 2 · Authentication',
  summary: 'AuthN vs AuthZ, why plain-text and fast hashes fail, and how to store passwords with bcrypt or Argon2.',
  blocks: [
    { t: 'h', text: 'Authentication vs Authorization' },
    { t: 'compare', left: { title: 'Authentication (AuthN)', tone: 'neutral', items: ['"Who are you?"', 'Proves identity: password, OTP, passkey, social login', 'Happens first', 'Failure: **401**'] }, right: { title: 'Authorization (AuthZ)', tone: 'neutral', items: ['"What may you do?"', 'Checks roles, permissions, ownership', 'Happens on every protected action', 'Failure: **403**'] } },
    { t: 'analogy', title: 'Airport', text: 'Passport + boarding pass check at the gate is **authentication**. Whether your ticket lets you into the business lounge or only economy is **authorization**. Getting through the gate does not mean you can go everywhere.' },
    { t: 'diagram', kind: 'flow', title: 'Every protected request', direction: 'row', steps: [
      { label: 'Request', sub: 'cookie or token' },
      { label: 'Authenticate', sub: 'who is this?', tone: 'cyan' },
      { label: 'Authorize', sub: 'allowed here?', tone: 'amber' },
      { label: 'Handler', sub: 'business logic', tone: 'green' },
    ], edges: ['401 if unknown', '403 if denied', 'ok'] },
    { t: 'callout', kind: 'remember', title: 'Authentication factors', text: 'Something you **know** (password), **have** (phone, hardware key), **are** (fingerprint). Multi-factor auth (MFA) combines two different categories. Two passwords is not MFA.' },
    { t: 'h', text: 'Ways a caller can prove who they are' },
    { t: 'table', title: 'Common credentials', head: ['Method', 'What is sent', 'Typical use'], rows: [
      ['**Basic auth**', '`username:password` in Base64 on every request', 'Internal tools, quick scripts. HTTPS only'],
      ['**API key**', 'A long random string in a header', 'Identifies a *program*, not a person'],
      ['**Session cookie**', 'A random id the server looks up', 'Websites'],
      ['**Access token** (often a JWT)', '`Authorization: Bearer ...`', 'Mobile apps, service-to-service'],
      ['**OAuth / OpenID Connect**', 'Another provider vouches for the user', '"Login with Google"'],
    ] },
    { t: 'p', text: 'Most apps start with a password, so that comes first. Sessions, JWTs and OAuth each follow in the next lectures.' },
    { t: 'h', text: 'Never store plain passwords' },
    { t: 'p', text: 'Databases leak. SQL injection, a stolen backup, a bribed employee, a misconfigured S3 bucket. If you stored passwords in plain text, every user is compromised everywhere, because people reuse passwords. Your job is to make a leaked database as useless as possible.' },
    { t: 'table', title: 'The evolution of password storage', head: ['Approach', 'Verdict', 'Why'], rows: [
      ['Plain text', 'Catastrophic', 'Leak = everything exposed'],
      ['Encryption (AES)', 'Wrong tool', 'Reversible; if the key leaks all passwords leak. You never need to read a password back'],
      ['`MD5` / `SHA-1` / `SHA-256`', 'Not enough', 'Designed to be FAST: a graphics card (GPU) tries billions of guesses per second. **Rainbow tables** are precomputed hash lists'],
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
    { t: 'hand', text: 'Hashing is not locking something in a box that a key can open. It is blending a fruit: you cannot get the fruit back. To check a login you blend the typed password the same way and compare the two results. That is why a good site can only **reset** your password, never tell you it.' },
    { t: 'h', text: 'Salt, pepper, cost' },
    { t: 'cards', items: [
      { title: 'Salt', text: 'Random bytes per user, stored next to the hash. Two users with the same password get different hashes. Libraries generate and embed it for you.' },
      { title: 'Pepper', text: 'Optional secret kept OUTSIDE the database (an environment variable or a key management service), mixed in using HMAC (a hash with a secret key). Helps if only the database leaks.' },
      { title: 'Cost factor', text: 'Work you force per guess. Raise it as high as your server can bear; a hash should take well under one second.' },
      { title: 'Memory hardness', text: 'Argon2/scrypt need lots of RAM per guess, which makes GPU/ASIC cracking far more expensive.' },
    ] },
    { t: 'hand', text: 'Without a salt, two people with the password "sunshine" have the same stored hash, and an attacker cracks both at once, or looks it up in a ready-made list. A random salt per user makes every hash different. The salt is not secret. Being **unique** is its job.' },
    { t: 'table', title: 'bcrypt vs Argon2id', head: ['', 'bcrypt', 'Argon2id'], rows: [
      ['Age', '1999, battle-tested', '2015 winner of the Password Hashing Competition'],
      ['Memory hard', 'Only slightly (4 KB)', 'Yes, configurable'],
      ['Gotchas', 'Truncates input at **72 bytes**; NUL bytes', 'Needs sensible memory/time parameters'],
      ['Guidance (OWASP)', 'Only for legacy systems; cost factor at least 10', '**First choice**; at least 19 MiB memory, 2 iterations, parallelism 1'],
      ['Node packages', '`bcrypt` (native), `bcryptjs` (pure JS)', '`argon2`'],
    ] },
    { t: 'table', title: 'If you cannot use Argon2id (OWASP minimums)', head: ['Algorithm', 'Settings', 'When'], rows: [
      ['**scrypt**', 'N=2^17, r=8, p=1', 'Built into Node (`node:crypto`)'],
      ['**bcrypt**', 'cost 10 or higher', 'Existing systems'],
      ['**PBKDF2**', 'HMAC-SHA-256, 600,000 iterations', 'When FIPS-140 compliance is required'],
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
      { line: 16, text: 'verify() compares in constant time and reads params from the hash itself' },
      { line: 23, text: 'Algorithm, params and salt are all inside the string, so you can upgrade later' },
    ] },
    { t: 'code', lang: 'js', title: 'Signup and login routes', code: `import { z } from 'zod';
import { hashPassword, verifyPassword } from './password.js';

// used to make "unknown email" as slow as "wrong password"
const DUMMY_HASH = await hashPassword('not-a-real-password');

const signupSchema = z.object({
  email: z.email().toLowerCase(),
  password: z.string().min(15).max(128),
});
const loginSchema = z.object({
  email: z.string().toLowerCase(),
  password: z.string().max(128),
});

router.post('/signup', async (req, res) => {
  const { email, password } = signupSchema.parse(req.body);
  const passwordHash = await hashPassword(password);
  try {
    const user = await users.insert({ email, passwordHash });
    res.status(201).json({ id: user.id });
  } catch (e) {
    if (e.code !== '23505') throw e;
    res.status(409).json({ title: 'Email already registered' });
  }
});

router.post('/login', async (req, res) => {
  const { email, password } = loginSchema.parse(req.body);
  const user = await users.findByEmail(email);
  const hash = user?.passwordHash ?? DUMMY_HASH;
  const ok = await verifyPassword(hash, password);

  if (!user || !ok) {
    return res.status(401).json({ title: 'Invalid email or password' });
  }
  res.json(await startSession(user, res));
});`, notes: [
      { line: 5, text: 'Without this, an unknown email replies faster, which reveals who has an account' },
      { line: 9, text: 'Minimum 15 when the password is the only factor. The maximum stops huge inputs' },
      { line: 23, text: '23505 is the Postgres code for a duplicate value' },
      { line: 35, text: 'Same message for both failures' },
      { line: 37, text: 'Creates the session or tokens: the next lecture builds this' },
      { line: 17, text: 'A failed parse throws a ZodError; your error handler should answer 422' },
    ] },
    { t: 'callout', kind: 'info', title: 'The signup trade-off', text: 'Saying "Email already registered" tells an attacker that the account exists. Many apps accept that for usability, with rate limits. Stricter apps always reply "Check your email" and send the right message there.' },
    { t: 'callout', kind: 'mistake', title: 'Hashing is heavy: protect the login route', text: 'The `argon2` package hashes on Node’s thread pool (4 threads by default), and each hash takes memory. A flood of login attempts can slow other work. Rate-limit logins (shown in the security lecture).' },
    { t: 'quiz', q: 'Why is SHA-256 alone a bad choice for passwords?', options: ['It is broken cryptographically', 'It is too slow', 'It is extremely fast, so attackers can test billions of guesses per second', 'It cannot be salted'], answer: 2, why: 'SHA-256 is a fine general hash but built for speed. Password hashing needs deliberate slowness (and memory hardness).' },
    { t: 'h', text: 'See hashing and salting run' },
    { t: 'p', text: 'You can try the whole idea with nothing but Node. This uses **scrypt** from `node:crypto`, so there is nothing to install.' },
    { t: 'code', lang: 'js', title: 'pw.js', code: `import { randomBytes, scryptSync, timingSafeEqual, createHash } from 'node:crypto';

const COST = { N: 2 ** 17, r: 8, p: 1, maxmem: 256 * 1024 * 1024 };

function hashPassword(password) {
  const salt = randomBytes(16);
  const key = scryptSync(password, salt, 32, COST);
  return salt.toString('hex') + ':' + key.toString('hex');
}

function verifyPassword(stored, attempt) {
  const [saltHex, keyHex] = stored.split(':');
  const key = scryptSync(attempt, Buffer.from(saltHex, 'hex'), 32, COST);
  return timingSafeEqual(key, Buffer.from(keyHex, 'hex'));
}

const fast = (text) => createHash('sha256').update(text).digest('hex');
console.log(fast('sunshine') === fast('sunshine'));

const asha = hashPassword('sunshine');
const ravi = hashPassword('sunshine');
console.log(asha === ravi);
console.log(verifyPassword(asha, 'sunshine'));
console.log(verifyPassword(asha, 'Sunshine'));`, output: `true
false
true
false`, notes: [
      { line: 3, text: 'The work factor. maxmem is raised because N=2^17 needs 128 MB' },
      { line: 8, text: 'Store the salt next to the hash. It is not a secret' },
      { line: 13, text: 'Same password + same salt + same settings gives the same key' },
      { line: 18, text: 'Unsalted: equal passwords give equal hashes, so one crack reveals all' },
      { line: 22, text: 'Salted: equal passwords look completely different' },
    ] },
    { t: 'callout', kind: 'warn', title: 'Sync is for this demo only', text: 'In a server use the async `scrypt` (or the `argon2` calls shown above). `scryptSync` freezes every other request while it works.' },
    { t: 'table', title: 'Password mistakes found in code reviews', head: ['Mistake', 'What goes wrong', 'Fix'], rows: [
      ['`hash(input) === user.hash` with a salted algorithm', 'A new salt gives a new hash, so login always fails', 'Use the library’s `verify` / `compare`'],
      ['Logging `req.body` on the login route', 'Plain passwords sit in log files', 'Never log bodies of auth routes'],
      ['Returning the whole user row', 'The hash reaches the browser', 'Select only the fields you need'],
      ['One shared "salt" constant', 'Equal passwords match again', 'Let the library make a random salt per user'],
      ['Trimming or lowercasing the password', 'Weakens it, and differs between signup and login', 'Hash exactly what was typed (normalise emails, not passwords)'],
    ] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Change `pw.js` to store `scrypt$N$salt$hash`, so the cost travels with each hash, as real libraries do. Then raise N for new users only. Correct result: an old stored string still verifies with its own N, a new one verifies with the new N, and you can detect "this hash is old, re-hash it after a successful login".' },
    { t: 'h', text: 'Password policy that is actually good (2025 view)' },
    { t: 'list', items: [
      '**Length over complexity**: require at least 15 characters if the password is the only factor (8 if combined with MFA) and allow at least 64, spaces and Unicode included. NIST SP 800-63B forbids forced symbol rules and forced periodic changes.',
      'Check against **breached password lists**. The Have I Been Pwned range API lets you send only the first 5 characters of the password’s hash.',
      'Rate-limit and add progressive delays or lockouts per account **and** per IP.',
      'Offer **MFA**, ideally **passkeys** (WebAuthn): phishing-resistant, no shared secret to leak.',
      'Account recovery is part of auth: a weak "forgot password" flow undoes a strong hash.',
    ] },
    { t: 'h', text: 'Forgot password done safely' },
    { t: 'quiz', q: 'A user asks for a password reset for an email that has no account. What should the page say?', options: ['"No account found with this email"', 'The same neutral message it shows for existing accounts', 'Show a server error', 'Create the account silently and log them in'], answer: 1, why: 'A different message would let anyone test which emails are registered. Say that a link was sent if the account exists.' },
    { t: 'steps', items: [
      { title: 'Request', text: 'User enters email. Always reply "if that account exists, we sent a link" so attackers cannot enumerate emails.' },
      { title: 'Generate a token', text: '32 random bytes from `crypto.randomBytes`. Store only its **SHA-256 hash**, with expiry (15-30 min) and single-use flag.' },
      { title: 'Email the link', text: '`https://app.com/reset?token=...`. Over HTTPS only; keep it out of analytics URLs (use `Referrer-Policy: no-referrer`).' },
      { title: 'Set new password', text: 'Verify token hash + expiry, hash the new password, mark token used, **revoke all existing sessions**, notify the user by email.' },
    ] },
    { t: 'hand', text: 'Careful: treat a password reset token like a password. If you store it as plain text and the database leaks, an attacker can reset any account. Store a hash instead.' },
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
  id: 'sessions-vs-jwt', title: 'Sessions vs JWT: Full Flows', minutes: 30, part: 'Part 2 · Authentication',
  summary: 'Server-side sessions, JWT anatomy, access + refresh tokens with rotation, and exactly where to store them.',
  blocks: [
    { t: 'h', text: 'The core problem: remembering a logged-in user' },
    { t: 'p', text: 'HTTP is stateless, yet after login the user expects every request to be "them". There are two families of solutions. **Stateful**: the server keeps a record and gives the client an opaque ID (**session**). **Stateless**: the server gives the client a signed, self-contained proof that it can verify without any lookup (**JWT**).' },
    { t: 'analogy', title: 'Cloakroom ticket or stamped pass', text: 'A session is a cloakroom ticket: a bare number, and the details stay behind the counter, so the counter can cancel it. A JWT is a stamped pass with your details written on it: any guard can read and trust the stamp, but nobody can take it back before it expires.' },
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

router.post('/login', async (req, res, next) => {
  const user = await authenticate(req.body);
  if (!user) {
    return res.status(401).json({ title: 'Invalid credentials' });
  }

  req.session.regenerate((err) => {
    if (err) return next(err);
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
      { line: 11, text: 'Session data lives in Redis; only an id travels to the browser' },
      { line: 15, text: 'Do not create empty sessions for anonymous visitors' },
      { line: 18, text: 'Cookie flags from the HTTP lecture: JS cannot read it; HTTPS only; mostly CSRF-safe' },
      { line: 31, text: 'regenerate() issues a NEW id at login: prevents session fixation attacks' },
      { line: 39, text: 'Deleting the server record = true logout' },
    ] },
    { t: 'p', text: 'The `secret` signs the cookie, so a made-up session id is rejected before any lookup. Redis is the shared store: every copy of your app sees the same sessions.' },
    { t: 'h', text: 'JWT: JSON Web Token' },
    { t: 'p', text: 'Four words get mixed up constantly. Sort them out before looking at a token.' },
    { t: 'table', title: 'Encode, encrypt, hash, sign', head: ['Operation', 'Reversible?', 'Needs a key?', 'Purpose'], rows: [
      ['**Encoding** (Base64URL)', 'Yes, by anyone', 'No', 'Write data as URL-safe text'],
      ['**Encryption**', 'Yes, with the key', 'Yes', 'Keep data secret'],
      ['**Hashing**', 'No', 'No', 'Fingerprint data'],
      ['**Signing** (HMAC or private key)', 'Not applicable', 'Yes', 'Prove who made it and that it is unchanged'],
    ] },
    { t: 'p', text: 'A JWT is three Base64URL strings joined by dots: **header.payload.signature**. The server signs the first two parts with a secret or private key. Anyone can *read* the payload; only the key holder can *create or alter* a valid one.' },
    { t: 'diagram', kind: 'layers', title: 'JWT anatomy: xxxxx.yyyyy.zzzzz', layers: [
      { label: 'HEADER', sub: '{ "alg": "RS256", "typ": "JWT", "kid": "2026-key-1" }: how it was signed, which key', tone: 'pink' },
      { label: 'PAYLOAD (claims)', sub: '{ "sub": "u_7", "role": "user", "iat": 1760000000, "exp": 1760000900, "iss": "api.jobreadyu.com", "aud": "web" }', tone: 'violet' },
      { label: 'SIGNATURE', sub: 'RSASHA256( base64url(header) + "." + base64url(payload), privateKey )', tone: 'cyan' },
    ] },
    { t: 'hand', text: 'A **session** is a cloakroom token: a meaningless number, and the cloakroom holds your coat and details. A **JWT** is a signed ID card: the details are written on it, and the guard only checks the signature. The card needs no lookup, but you cannot take it back once handed out.' },
    { t: 'p', text: 'The fields in the payload are called **claims**. You can build and attack a token with nothing but Node:' },
    { t: 'code', lang: 'js', title: 'jwt-by-hand.js', code: `import { createHmac } from 'node:crypto';

const secret = 'demo-secret-only-for-learning-32bytes';
const encode = (obj) =>
  Buffer.from(JSON.stringify(obj)).toString('base64url');
const sign = (data) =>
  createHmac('sha256', secret).update(data).digest('base64url');

const header = encode({ alg: 'HS256', typ: 'JWT' });
const payload = encode({ sub: 'u_7', role: 'user' });
const signature = sign(header + '.' + payload);

console.log(payload);
console.log(Buffer.from(payload, 'base64url').toString());

const forged = encode({ sub: 'u_7', role: 'admin' });
console.log(sign(header + '.' + forged) === signature);`, output: `eyJzdWIiOiJ1XzciLCJyb2xlIjoidXNlciJ9
{"sub":"u_7","role":"user"}
false`, notes: [
      { line: 11, text: 'The signature covers header and payload together' },
      { line: 14, text: 'No secret needed to read it' },
      { line: 17, text: 'Change one claim and the old signature no longer matches' },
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
      ['Keys', 'One shared secret', 'A pair: the private key signs, the public key can only verify'],
      ['Who can mint tokens', 'Anyone holding the secret', 'Only the auth server'],
      ['Best for', 'Single app that both issues and verifies', 'Microservices, third-party verification, key rotation via JWKS (`/.well-known/jwks.json`)'],
    ] },
    { t: 'p', text: 'In real code use a library. Public keys are often published as a **JWKS** (JSON Web Key Set), a list the verifier downloads.' },
    { t: 'code', lang: 'js', title: 'Sign and verify with jsonwebtoken', code: `import jwt from 'jsonwebtoken';

const ACCESS_SECRET = process.env.JWT_ACCESS_SECRET; // 32+ random bytes

export function signAccessToken(user) {
  return jwt.sign(
    { sub: String(user.id), role: user.role },
    ACCESS_SECRET,
    {
      algorithm: 'HS256', expiresIn: '15m',
      issuer: 'api.jobreadyu.com', audience: 'web',
    },
  );
}

export function requireAuth(req, res, next) {
  const header = req.get('Authorization') ?? '';
  const [scheme, token] = header.split(' ');
  if (scheme !== 'Bearer' || !token) {
    return res.status(401).json({ title: 'Missing token' });
  }

  try {
    req.user = jwt.verify(token, ACCESS_SECRET, {
      algorithms: ['HS256'],
      issuer: 'api.jobreadyu.com',
      audience: 'web',
    });
    next();
  } catch (e) {
    const expired = e.name === 'TokenExpiredError';
    const title = expired ? 'Token expired' : 'Invalid token';
    res.status(401).json({ title });
  }
}`, notes: [
      { line: 7, text: 'Keep the payload small and non-sensitive; it is sent on every request' },
      { line: 10, text: 'Short life (5-15 min) limits damage from theft' },
      { line: 25, text: 'Pin the algorithm list. Otherwise attackers try alg:none or swap RS256 for HS256 using your public key as the secret' },
      { line: 26, text: 'Always validate iss and aud, not just the signature' },
      { line: 31, text: 'Client uses 401 + "expired" as its cue to call the refresh endpoint' },
    ] },
    { t: 'quiz', q: 'Why should verification code name the allowed algorithm, for example `algorithms: ["HS256"]`?', options: ['To make the token smaller', 'To encrypt the payload', 'So the token cannot choose how it gets verified', 'To extend the expiry time'], answer: 2, why: 'The header is written by whoever made the token. The server must decide which algorithm it accepts and reject the rest.' },
    { t: 'diagram', kind: 'seq', title: 'Stateless JWT request', actors: ['Client', 'API (any instance)'], messages: [
      { from: 0, to: 1, text: 'GET /api/me  Authorization: Bearer eyJ...' },
      { from: 1, to: 1, text: 'verify signature, exp, iss, aud (no DB / no Redis)' },
      { from: 1, to: 0, text: '200 {id: 7}', dashed: true },
    ] },
    { t: 'h', text: 'The catch: you cannot revoke a JWT' },
    { t: 'p', text: 'A valid JWT is valid until `exp`. Fired an employee? Banned a user? Their access token still works for up to 15 more minutes. The standard answer is **short-lived access tokens + long-lived refresh tokens**.' },
    { t: 'h', text: 'Access + refresh token flow with rotation' },
    { t: 'list', items: [
      '**Access token**: short life (about 15 minutes), sent with every API call.',
      '**Refresh token**: long life, sent only to the refresh endpoint to get a new access token.',
      '**Family**: all the refresh tokens descended from one login.',
    ] },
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
    { t: 'hand', text: 'Why replace the refresh token every time? So that a stolen copy gives itself away. Each one may be used once. If an already used one shows up again, two people are holding the same token, and you cannot tell which is the thief. So you cancel the whole family and ask for a fresh login.' },
    { t: 'p', text: 'To read the cookie, Express needs the `cookie-parser` middleware, which fills `req.cookies`.' },
    { t: 'code', lang: 'js', title: 'Refresh endpoint with rotation + reuse detection', code: `import { randomBytes, createHash } from 'node:crypto';

const sha256 = (s) => createHash('sha256').update(s).digest('hex');

router.post('/refresh', async (req, res) => {
  const raw = req.cookies.refresh;
  if (!raw) return res.status(401).end();

  const row = await refreshTokens.findByHash(sha256(raw));
  if (!row || row.revokedAt || row.expiresAt < new Date()) {
    return res.status(401).end();
  }

  // UPDATE ... SET used_at = now() WHERE id = $1 AND used_at IS NULL
  const claimed = await refreshTokens.markUsedIfUnused(row.id);
  if (!claimed) {
    await refreshTokens.revokeFamily(row.familyId);
    return res.status(401).json({ title: 'Token reuse detected' });
  }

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
      { line: 21, text: 'Refresh tokens are opaque random strings, not JWTs: nothing to decode, easy to revoke' },
      { line: 9, text: 'Look up by hash; a DB leak does not reveal usable tokens' },
      { line: 17, text: 'A used token coming back = theft or a bug. Kill the family' },
      { line: 32, text: 'path: /auth means the browser sends this cookie only to refresh/logout' },
    ] },
    { t: 'hand', text: 'Race condition alert: two browser tabs refresh at the same moment and the second one looks like "reuse". Real apps allow a tiny grace window (10-30 s) or serialise refresh on the client.' },
    { t: 'h', text: 'Where should the client store tokens?' },
    { t: 'p', text: 'A **SPA** (single-page application, such as a React app) runs in the browser and calls your API with JavaScript. `localStorage` and `sessionStorage` are small browser stores that any script on the page can read.' },
    { t: 'table', title: 'Storage options', head: ['Place', 'XSS can read it?', 'CSRF risk?', 'Verdict'], rows: [
      ['`localStorage` / `sessionStorage`', '**Yes**', 'No (manual header)', 'Easy but one XSS = stolen token. Avoid for long-lived tokens'],
      ['JS memory (variable)', 'Only while running script is on page', 'No', 'Good for the short access token; lost on reload (refresh gets it back)'],
      ['`HttpOnly` cookie', 'No', 'Yes, mitigate with SameSite + CSRF token', '**Best** for refresh token or session id'],
    ] },
    { t: 'callout', kind: 'tip', title: 'A solid default for a SPA + API', text: 'Access JWT in memory (15 min). Refresh token in an `HttpOnly; Secure; SameSite=Strict; Path=/auth` cookie, rotated on use. On page load the app silently calls `/auth/refresh` to get a fresh access token. `SameSite=Strict` works when frontend and API are the same site (`app.shop.com` and `api.shop.com`). In that setup plain cookie sessions are even simpler and just as good.' },
    { t: 'callout', kind: 'info', title: 'Stronger option: backend-for-frontend (BFF)', text: 'For sensitive apps, keep *all* tokens on a small server of your own and give the browser only an `HttpOnly` session cookie. XSS then has no token to steal, although it can still send requests while the page is open.' },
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
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Paste a test JWT (never a real one) into a script and decode its middle part with `Buffer.from(part, "base64url").toString()`. Correct result: you can read every claim without any secret, and changing one character makes your server\'s verify call fail.' },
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
  id: 'otp-magic-oauth', title: 'OTP, Magic Links, OAuth2 & OIDC', minutes: 33, part: 'Part 2 · Authentication',
  summary: 'Passwordless logins, "Login with Google" step by step, PKCE, scopes, and the OAuth vs OIDC difference.',
  blocks: [
    { t: 'h', text: 'Passwordless: OTP and magic links' },
    { t: 'p', text: 'An **OTP** is a one-time password. Indian apps live on it: type your phone number, get 6 digits, done. The idea works because the user proves they control a phone or inbox. It removes password storage and reuse problems, but your OTP flow becomes the new attack surface (brute force, SMS pumping, SIM swap, interception).' },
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
    { t: 'p', text: 'We store an **HMAC** of the code (a hash mixed with a server secret). A plain hash of 6 digits could be reversed by trying all million values. `otpLimiter` is a rate limiter, built in the security lecture.' },
    { t: 'code', lang: 'js', title: 'OTP request and verify', code: `import { randomInt, createHmac, timingSafeEqual } from 'node:crypto';

const hmac = (code) =>
  createHmac('sha256', process.env.OTP_PEPPER).update(code).digest();

router.post('/otp/request', otpLimiter, async (req, res) => {
  const { phone } = phoneSchema.parse(req.body);
  const code = String(randomInt(0, 1_000_000)).padStart(6, '0');

  const h = hmac(code).toString('hex');
  await redis.hSet(\`otp:\${phone}\`, { h, tries: 0 });
  await redis.expire(\`otp:\${phone}\`, 300);
  await sms.send(phone,
    \`\${code} is your JobReadyU code. Valid 5 min. Do not share.\`);

  res.status(202).json({
    message: 'If the number is valid, a code was sent.',
  });
});

router.post('/otp/verify', otpLimiter, async (req, res) => {
  const { phone, code } = req.body;
  const key = \`otp:\${phone}\`;
  const rec = await redis.hGetAll(key);
  if (!rec.h) {
    return res.status(401).json({ title: 'Invalid or expired code' });
  }

  if (await redis.hIncrBy(key, 'tries', 1) > 5) {
    await redis.del(key);
    return res.status(429).json({ title: 'Too many attempts' });
  }

  const stored = Buffer.from(rec.h, 'hex');
  const ok = timingSafeEqual(stored, hmac(String(code)));
  // del returns 1 for only one of two simultaneous correct requests
  if (!ok || (await redis.del(key)) === 0) {
    return res.status(401).json({ title: 'Invalid or expired code' });
  }

  const user = await users.upsertByPhone(phone);
  res.json(await startSession(user, res));
});`, notes: [
      { line: 8, text: 'randomInt is cryptographically secure; Math.random() is NOT acceptable for OTPs' },
      { line: 10, text: 'Store a keyed hash, not the code, and expire quickly' },
      { line: 16, text: 'Identical response whether or not the number exists' },
      { line: 29, text: '6 digits = 1,000,000 possibilities; cap tries or it is brute-forceable' },
      { line: 35, text: 'Constant-time compare and single use' },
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
    { t: 'p', text: '**TOTP** (time-based one-time password) needs no SMS. At setup, your server and the authenticator app share a secret through a QR code. Both then compute a code from *secret + current time*, so they match without talking.' },
    { t: 'h3', text: 'A magic link and a TOTP code, in a few lines' },
{ t: 'p', text: 'The magic link needs two operations: create a token, and consume it **once**. A `Map` stands in for the database.' },
{ t: 'code', lang: 'js', title: 'magic.js', code: `import { randomBytes, createHash } from 'node:crypto';

const links = new Map();                  // stands in for a database table
const sha256 = (s) => createHash('sha256').update(s).digest('hex');

function createLink(email, now) {
  const token = randomBytes(32).toString('base64url');
  links.set(sha256(token), { email, expires: now + 15 * 60_000 });
  return token;                           // goes into the emailed URL
}

function consume(token, now) {
  const key = sha256(token);
  const row = links.get(key);
  links.delete(key);                      // single use
  if (!row || row.expires < now) return null;
  return row.email;
}

const t = createLink('asha@example.com', 0);
console.log(consume('guessed-token', 1000));
console.log(consume(t, 1000));
console.log(consume(t, 2000));
const late = createLink('ravi@example.com', 0);
console.log(consume(late, 16 * 60_000));`, output: `null
asha@example.com
null
null`, notes: [{ line: 8, text: 'Only the hash is stored, so a leaked table cannot be used to log in' }, { line: 15, text: 'In a database, delete and read in one statement so two clicks cannot both win' }] },
{ t: 'p', text: 'The four lines of output are: a guessed token, the real token, the same token a second time, and a token opened after it expired.' },
{ t: 'p', text: 'TOTP is just as small. Time is cut into 30 second steps, the step number is signed with the shared secret, and a few digits are taken from the result. This uses the published test values from **RFC 6238**, so you can check it.' },
{ t: 'code', lang: 'js', title: 'totp.js', code: `import { createHmac } from 'node:crypto';

function totp(secret, seconds, digits = 6) {
  const counter = Buffer.alloc(8);
  counter.writeBigUInt64BE(BigInt(Math.floor(seconds / 30)));
  const mac = createHmac('sha1', secret).update(counter).digest();

  const start = mac[mac.length - 1] & 0x0f;
  const number = mac.readUInt32BE(start) & 0x7fffffff;
  return String(number % 10 ** digits).padStart(digits, '0');
}

const secret = '12345678901234567890';
console.log(totp(secret, 59, 8));
console.log(totp(secret, 60), totp(secret, 89), totp(secret, 90));`, output: `94287082
359152 359152 969429`, notes: [{ line: 5, text: 'Which 30 second step are we in?' }, { line: 8, text: 'The last 4 bits of the MAC choose where to read the number from' }] },
{ t: 'p', text: 'Seconds 60 and 89 fall in the same step and give the same code; second 90 starts a new one. A server usually also accepts the previous step, to forgive small clock differences, and refuses a code that was already used. For real apps use a maintained library.' },
    { t: 'h3', text: 'Passkeys: login without a shared secret' },
    { t: 'p', text: 'A **passkey** is a key pair made by the user’s device for one website. The **private key** stays on the device (or its synced keychain). Your server stores only the **public key**. The browser standard is called **WebAuthn**.' },
    { t: 'diagram', kind: 'seq', title: 'Signing in with a passkey', actors: ['User', 'Device + browser', 'Server'], messages: [
      { from: 1, to: 2, text: 'I want to sign in' },
      { from: 2, to: 1, text: 'random challenge', dashed: true },
      { from: 0, to: 1, text: 'fingerprint / PIN' },
      { from: 1, to: 2, text: 'signed challenge' },
      { from: 2, to: 2, text: 'check with public key' },
      { from: 2, to: 1, text: 'session cookie', dashed: true },
    ] },
    { t: 'p', text: 'A fake site cannot use it, because the browser ties each passkey to the real domain. In Node, the `@simplewebauthn` libraries handle the details.' },
    { t: 'quiz', q: 'Why can a phishing site not reuse your passkey?', options: ['Passkeys are very long passwords the user cannot copy', 'The passkey is sent by SMS each time', 'Fake sites cannot use HTTPS', 'The browser ties the passkey to the real domain, so it will not sign for the fake one'], answer: 3, why: 'The credential is bound to the website it was created for, and the private key never leaves the device to be typed or pasted anywhere.' },
    { t: 'analogy', title: 'A valet key', text: 'OAuth is giving a parking attendant a key that starts the car but does not open the boot. The app gets limited access to your account elsewhere, you never hand over your password, and you can take that key back.' },
    { t: 'h', text: 'OAuth 2.0: delegated authorization' },
    { t: 'hand', text: 'OAuth is a valet key. You give the app a key that does a limited job, such as reading your calendar, not your master key (the password). You can see what it is allowed to do and take that key back later.' },
    { t: 'p', text: 'Before OAuth, "let this app read your Gmail contacts" meant giving it your Google password. **OAuth 2.0** lets you grant an app *limited, revocable access* without sharing credentials. It is an **authorization** framework. Memorise the four roles.' },
    { t: 'cards', items: [
      { title: 'Resource Owner', text: 'The user who owns the data.' },
      { title: 'Client', text: 'Your app, asking for access.' },
      { title: 'Authorization Server', text: 'Google’s login/consent system. Issues tokens.' },
      { title: 'Resource Server', text: 'The API holding the data (Google People API). Accepts access tokens.' },
    ] },
    { t: 'h', text: 'OpenID Connect: login on top of OAuth' },
    { t: 'p', text: 'OAuth alone says "this token may read contacts"; it does not clearly say who the user is. **OpenID Connect (OIDC)** adds an identity layer: the `openid` scope plus an **ID token**, a JWT describing the user (`sub`, `email`, `name`, `iss`, `aud`, `nonce`). **"Login with Google" = OIDC.**' },
    { t: 'compare', left: { title: 'OAuth 2.0', tone: 'neutral', items: ['Authorization: "what can this app access?"', 'Result: **access token** (opaque or JWT) for APIs', 'Scopes like `calendar.readonly`'] }, right: { title: 'OpenID Connect', tone: 'good', items: ['Authentication: "who is this user?"', 'Result: **ID token** (JWT) for your app', 'Scopes: `openid profile email`'] } },
    { t: 'p', text: 'A **scope** is a named permission the app asks for, such as `calendar.readonly`. The user sees the list on the consent screen.' },
    { t: 'h', text: 'Authorization Code flow with PKCE (the one to use)' },
    { t: 'p', text: 'The idea: Google does not hand tokens to the browser. It hands it a short-lived **authorization code**, and your server swaps that code for tokens in a direct server-to-server call.' },
    { t: 'p', text: '**PKCE** (say "pixy") protects the swap. Your app invents a random secret (the **verifier**), sends only its hash (the **challenge**) at the start, and reveals the verifier at the swap. A thief with just the code cannot finish.' },
    { t: 'hand', text: 'The code travels through the browser, where it might be stolen. PKCE is like tearing a ticket in half: you show a fingerprint of your secret at the start and the secret itself at the swap. A thief holding only the code cannot produce the other half.' },
    { t: 'code', lang: 'js', title: 'pkce-demo.js', code: `import { createHash } from 'node:crypto';

const challengeFor = (verifier) =>
  createHash('sha256').update(verifier).digest('base64url');

// Fixed for the demo. Real apps generate a random one per login
const verifier = 'demo-verifier-9c2f7a41b8e04d6fa1c35b7e2d90f4a6';
console.log(challengeFor(verifier));`, output: `EtKDABoYUkhfJobd5DNn9KdnlPqdQgFgnoBfeLS3EEg`, notes: [
      { line: 4, text: 'The S256 method: SHA-256, then Base64URL' },
      { line: 7, text: '43 to 128 characters, kept private until the token request' },
    ] },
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
    { t: 'p', text: 'You never write these steps by hand. A certified library such as `openid-client` does the checks. This example stores its temporary values in the `express-session` session from the previous lecture.' },
    { t: 'code', lang: 'js', title: 'Google login in Express with openid-client', code: `import * as client from 'openid-client';

const config = await client.discovery(
  new URL('https://accounts.google.com'),
  process.env.GOOGLE_CLIENT_ID,
  process.env.GOOGLE_CLIENT_SECRET,
);
const REDIRECT = 'https://api.jobreadyu.com/auth/google/callback';

router.get('/auth/google', async (req, res) => {
  const codeVerifier = client.randomPKCECodeVerifier();
  const codeChallenge =
    await client.calculatePKCECodeChallenge(codeVerifier);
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

  const base = 'https://api.jobreadyu.com';
  const currentUrl = new URL(req.originalUrl, base);
  const tokens =
    await client.authorizationCodeGrant(config, currentUrl, {
    pkceCodeVerifier: saved.codeVerifier,
    expectedState: saved.state,
    expectedNonce: saved.nonce,
  });

  const claims = tokens.claims();
  if (!claims.email_verified) {
    return res.status(403).send('Email not verified');
  }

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
      { line: 12, text: 'PKCE verifier is secret, challenge is its SHA-256: safe to send' },
      { line: 17, text: 'Park the secrets server-side, tied to this browser’s session' },
      { line: 36, text: 'The library exchanges the code and checks state, nonce, signature, iss, aud, exp' },
      { line: 44, text: 'Only trust email if the provider marks it verified' },
      { line: 50, text: 'Key users by (provider, sub): sub never changes, emails do' },
      { line: 57, text: 'After OIDC you issue YOUR OWN session. Google’s token is not your session' },
    ] },
    { t: 'callout', kind: 'remember', title: 'OAuth 2.1 direction (current best practice)', text: 'OAuth 2.1 is still an IETF draft (late 2026) that folds in the published security best practice, **RFC 9700**. Follow it today: always use **Authorization Code + PKCE** (even for confidential clients). The older **Implicit flow** (tokens in the URL fragment) and **Password grant** are dropped. A **public client** (a SPA or mobile app that cannot keep a secret) needs PKCE most of all. For machine-to-machine calls use **Client Credentials**. For TVs/CLI use **Device Code**.' },
    { t: 'table', title: 'Grant types today', head: ['Grant', 'Use for', 'Status'], rows: [
      ['Authorization Code + PKCE', 'Web, SPA, mobile, desktop apps with a user', '**Recommended**'],
      ['Client Credentials', 'Service-to-service, cron jobs, no user', 'Good'],
      ['Device Authorization', 'Smart TV, CLI tools (show code, user approves on phone)', 'Good'],
      ['Refresh Token', 'Get new access tokens silently', 'Good (rotate them)'],
      ['Implicit', 'Old SPAs', 'Deprecated'],
      ['Resource Owner Password', 'Apps typing the user’s password themselves', 'Deprecated'],
    ] },
    { t: 'hand', text: 'Common confusion: do not mistake an access token for an ID token. The ID token is for your app (who logged in). The access token is for the API (what access is granted). Never accept an ID token in your own API.' },
    { t: 'quiz', q: 'What is the main job of the `state` parameter in the OAuth redirect?', options: ['Tells Google which country the user is in', 'Encrypts the authorization code', 'Binds the callback to the browser that started the flow, preventing login CSRF', 'Selects scopes'], answer: 2, why: 'Your app stores a random state before redirecting and compares it on callback. A mismatch means the callback was not initiated by this browser.' },
    { t: 'callout', kind: 'warn', title: 'Linking accounts', text: 'Someone signs up with a password using *your* email before you do. Later you click "Login with Google". If the app merges the two just because the emails match, the attacker keeps their password to your account. Link only when the existing account has proved it owns that email, or after the user signs in to it.' },
    { t: 'h3', text: 'Single sign-on at work: SSO and SAML' },
    { t: 'p', text: '**Single sign-on** (SSO) means one login opens many apps. A company keeps its staff in an **identity provider** (such as Okta or Microsoft Entra ID), and your app asks it who the visitor is. Two standards do this. **OpenID Connect** is the newer, JSON-based one described above. **SAML** is the older, XML-based one that many large companies still require.' },
    { t: 'table', title: 'OpenID Connect or SAML', head: ['', 'OpenID Connect', 'SAML 2.0'], rows: [
      ['Format of the proof', 'ID token (a JWT)', 'Signed XML "assertion"'],
      ['Typical user', 'Consumer apps, mobile, new business apps', 'Existing enterprise systems'],
      ['Mobile friendly', 'Yes', 'Poorly'],
      ['Advice', 'Choose this for new work', 'Support it when a customer needs it, through a proven library or service'],
    ] },
    { t: 'h', text: 'Do you build auth yourself?' },
    { t: 'p', text: 'For real products, consider managed or battle-tested options: **Auth.js**, **Passport.js**, **Clerk**, **Auth0**, **Firebase Auth**, **Supabase Auth**, **Keycloak** (self-hosted). Rolling your own crypto and token logic is how bugs happen. But you must understand the flows to configure and debug any of them, which is exactly why interviewers ask.' },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Draw the Authorization Code flow with PKCE from memory, labelling where `state`, `code_verifier` and `code_challenge` appear. Correct result: the challenge goes in the first redirect, the verifier only in the back channel token request, and `state` is compared when the user returns.' },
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
  id: 'authorization-rbac', title: 'Authorization: RBAC, Permissions & Ownership', minutes: 22, part: 'Part 3 · Authorization & Security',
  summary: 'Roles, permissions, ownership checks, ABAC, multi-tenancy, and the number-one API bug: broken access control.',
  blocks: [
    { t: 'h', text: 'Authorization is where most real breaches happen' },
    { t: 'p', text: '**OWASP** (Open Worldwide Application Security Project) is a non-profit that publishes lists of the most serious risks. It ranks **Broken Access Control** as the #1 web risk, and **BOLA** (Broken Object Level Authorization, another name for IDOR) as #1 on its API Security Top 10. Attackers rarely break your crypto; they change `/orders/42` to `/orders/43` and see if you check.' },
    { t: 'diagram', kind: 'flow', title: 'Three layers of checks', direction: 'row', steps: [
      { label: 'Authenticated?', sub: 'valid session/token', tone: 'cyan' },
      { label: 'Role / permission?', sub: 'may this user type do this action?', tone: 'amber' },
      { label: 'Owns this object?', sub: 'is it THEIR order / tenant?', tone: 'pink' },
    ], edges: ['401 if no', '403 if no'] },
    { t: 'p', text: 'In plain words: **authentication** found out who is calling. **Authorization** now decides whether this caller may do *this action* on *this record*. Nothing does that for you. If you write a route and forget the check, the route simply works for everyone.' },
    { t: 'analogy', title: 'A hotel key card', text: 'Reception checks your ID once and hands you a card (authentication). Every door then reads the card again. Guests open the gym and their own room, cleaners open rooms on their floor, the manager opens everything. A guest card does not open room 43 just because the guest is a real guest.' },
    { t: 'diagram', kind: 'seq', title: 'One request, three questions, in this order', actors: ['Client', 'requireAuth', 'requirePermission', 'Handler', 'Database'], messages: [
      { from: 0, to: 1, text: 'GET /orders/43 + cookie or token' },
      { from: 1, to: 2, text: 'who: req.user = { id: 1, role: "student" } (else 401)' },
      { from: 2, to: 3, text: 'may students read orders? yes (else 403)' },
      { from: 3, to: 4, text: 'find order 43 WHERE user_id = 1' },
      { from: 4, to: 3, text: 'no row', dashed: true },
      { from: 3, to: 0, text: '404 Not Found', dashed: true },
    ] },
    { t: 'p', text: '`req.user` does not appear by magic. `requireAuth` is a middleware you write: it checks the session cookie or token (previous lectures), then stores the identity on `req.user` and calls `next()`. Every check after it reads from there, never from anything the client typed into the body or URL.' },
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
  if (!req.user) return res.status(401).json({ title: 'Log in' });
  if (!can(req.user, permission)) {
    return res.status(403).json({ title: 'Forbidden' });
  }
  next();
};

router.post('/courses',
  requireAuth, requirePermission('course:write'), createCourse);
router.delete('/users/:id',
  requireAuth, requirePermission('user:delete'), deleteUser);`, notes: [
      { line: 1, text: 'In production this usually lives in a DB table so admins can edit it' },
      { line: 8, text: 'Deny by default: unknown role gets an empty list' },
      { line: 14, text: '401 = not logged in, 403 = logged in but not allowed' },
      { line: 22, text: 'Middleware chain reads like a policy: authenticate, then authorize, then act' },
    ] },
    { t: 'h', text: 'Ownership checks (the part people forget)' },
    { t: 'p', text: 'A role says what *kind* of user you are. It does not say that order 43 is yours. For every endpoint that takes an id, the query itself must be scoped to the caller.' },
    { t: 'hand', text: 'Two different questions. "May a **student** view orders at all?" is the role check. "Is order 43 **this** student\'s?" is the ownership check. Passing the first says nothing about the second. The simplest fix is to put the owner id inside the database query.' },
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
    { t: 'code', lang: 'js', title: 'Safe update with a whitelist', code: `const updateProfile = z.strictObject({
  name: z.string().min(1).max(80).optional(),
  avatarUrl: z.url({ protocol: /^https$/ }).optional(),
});

router.patch('/me', requireAuth, async (req, res) => {
  const data = updateProfile.parse(req.body);
  const user = await users.update(req.user.id, data);
  res.json(user);
});`, notes: [
      { line: 1, text: 'strictObject rejects unknown keys like role or isAdmin instead of silently dropping them' },
      { line: 8, text: 'Id comes from the token, never from the body or URL, for "my own profile" endpoints' },
    ] },
    { t: 'quiz', q: 'Why validate an update with a list of allowed fields instead of passing `req.body` to the database?', options: ['So a client cannot set fields such as `role` that they should not control', 'To make the request smaller', 'Because JSON cannot hold roles', 'So the user needs no login'], answer: 0, why: 'The client decides what is in the body. Only pick the fields a user is meant to change.' },
    { t: 'h', text: 'Watch the decisions happen' },
    { t: 'p', text: 'This small script has no server at all, so you can see the rules alone. Run it with `node authz.js`.' },
    { t: 'code', lang: 'js', title: 'authz.js', code: `const ROLE_PERMISSIONS = {
  student: ['course:read', 'submission:create', 'order:read'],
  admin: ['*'],
};
const orders = [
  { id: 42, userId: 1, total: 499 },
  { id: 43, userId: 2, total: 999 },
];

function getOrder(user, id) {
  if (!user) return 401;
  const perms = ROLE_PERMISSIONS[user.role] ?? [];
  if (!perms.includes('*') && !perms.includes('order:read')) return 403;
  const order = orders.find((o) =>
    o.id === id && (user.role === 'admin' || o.userId === user.id));
  return order ? 200 : 404;
}

const asha = { id: 1, role: 'student' };
console.log('no login      ', getOrder(null, 42));
console.log('unknown role  ', getOrder({ id: 9, role: 'guest' }, 42));
console.log('own order     ', getOrder(asha, 42));
console.log('someone else  ', getOrder(asha, 43));
console.log('admin         ', getOrder({ id: 7, role: 'admin' }, 43));`, output: `no login       401
unknown role   403
own order      200
someone else   404
admin          200`, notes: [
      { line: 11, text: 'Question 1: do we know who you are?' },
      { line: 13, text: 'Question 2: may your role do this kind of thing?' },
      { line: 15, text: 'Question 3: is this record yours? Admins are the stated exception' },
    ] },
    { t: 'table', title: 'The same five calls, traced', head: ['Caller and target', 'Logged in?', 'Has `order:read`?', 'Row matches?', 'Reply'], rows: [
      ['Nobody, order 42', 'No', 'Not asked', 'Not asked', '401'],
      ['Guest, order 42', 'Yes', 'No', 'Not asked', '403'],
      ['Asha, order 42', 'Yes', 'Yes', 'Yes, hers', '200'],
      ['Asha, order 43', 'Yes', 'Yes', 'No', '404'],
      ['Admin, order 43', 'Yes', 'Yes', 'Admin rule', '200'],
    ] },
    { t: 'callout', kind: 'info', title: '403 or 404 for someone else’s record?', text: '403 says "it exists, but it is not yours", which tells an attacker that order 43 is real. Many APIs answer **404** for records the caller cannot see. Keep 403 for actions the whole role may not do, such as a student calling the delete-user route.' },
    { t: 'h', text: 'Storing roles and attacks to expect' },
    { t: 'p', text: 'A hard-coded object is fine to start. When admins must create or edit roles without a deploy, move it into tables. A user has roles, and a role has permissions. Both links are many-to-many, so each needs a join table.' },
    { t: 'diagram', kind: 'flow', direction: 'row', title: 'From a user to a yes or no', steps: [
      { label: 'users', sub: 'id, email', tone: 'cyan' },
      { label: 'user_roles', sub: 'user_id, role_id', tone: 'gray' },
      { label: 'roles', sub: 'id, name', tone: 'violet' },
      { label: 'role_permissions', sub: 'role_id, permission', tone: 'gray' },
      { label: 'permission set', sub: 'cached per user', tone: 'green' },
    ] },
    { t: 'table', title: 'Privilege escalation: gaining rights you were not given', head: ['Kind', 'What the attacker does', 'Defence'], rows: [
      ['**Horizontal**', 'Reaches another user with the same role: changes `/orders/42` to `/orders/43`', 'Owner or tenant id inside every query'],
      ['**Vertical**', 'Reaches a higher role: calls `/admin/users`, or sends `{"role":"admin"}`', 'Permission middleware on every route, allow-list of writable fields'],
      ['Forgotten route', 'Finds `/export` or an old `/v1` path with no check', 'Deny by default: apply auth to the whole router, then open public routes on purpose'],
      ['Stale rights', 'Keeps using a token after being demoted', 'Short token life, or re-read the role for sensitive actions'],
    ] },
    { t: 'code', lang: 'js', title: 'Test the refusals, not only the success', code: `import test from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { createApp } from '../src/app.js';
import { tokenFor } from './helpers.js';

const app = createApp();

test('a student cannot read another student\\'s order', async () => {
  const res = await request(app)
    .get('/orders/43')
    .set('Authorization', 'Bearer ' + tokenFor({ id: 1, role: 'student' }));

  assert.equal(res.status, 404);
});`, notes: [
      { line: 3, text: 'supertest sends requests to your app without opening a port' },
      { line: 5, text: 'Your own helper that makes a test login' },
      { line: 14, text: 'Write one such test for every route that takes an id' },
    ] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'In `authz.js`, add a `support` role that may read **any** order but must not create submissions. Add a log line for support reading another user’s order. Correct result: support gets 200 for orders 42 and 43, `guest` still gets 403, Asha still gets 404 for order 43, and only the support reads appear in the log (this log is the start of an **audit trail**).' },
    { t: 'h', text: 'Beyond RBAC' },
    { t: 'p', text: 'Roles are not enough when the rule depends on details such as who, which record, or when. These are the common models.' },
    { t: 'table', head: ['Model', 'Decision based on', 'Example', 'Use when'], rows: [
      ['RBAC', 'User’s role', 'mentors can grade', 'Few stable job functions'],
      ['ABAC', 'Attributes of user, resource, context', 'doctors read records of patients in their own hospital, during shift', 'Fine-grained, many conditions'],
      ['ReBAC', 'Relationships in a graph', 'can edit if member of the doc’s folder’s team (Google Drive, Zanzibar)', 'Sharing, nested resources'],
      ['ACL', 'Per-object list of who may do what', 'file shared with these 3 people', 'Small-scale sharing'],
    ] },
    { t: 'h3', text: 'Multi-tenancy' },
    { t: 'p', text: 'A SaaS serving many companies must never leak data between them. Put `tenantId` on every row, derive it from the authenticated identity (never from a client-sent field), and enforce it centrally: ORM scopes, middleware or **Postgres Row Level Security** so even a forgotten `WHERE` cannot leak.' },
    { t: 'p', text: '**Row Level Security** (RLS) is a filter that the database adds to every query by itself.' },
    { t: 'hand', text: 'Normally every query must remember `WHERE tenant_id = ...`, and one forgotten line leaks data. Row Level Security moves that rule into the database, which adds it itself. Test it with the same database user your app uses, because owners and superusers can bypass it.' },
    { t: 'code', lang: 'sql', title: 'Postgres Row Level Security', code: `ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;

CREATE POLICY tenant_isolation ON invoices
  USING (tenant_id = current_setting('app.tenant_id')::uuid);

-- per request, inside a transaction:
-- SELECT set_config('app.tenant_id', $1, true);`, notes: [
      { line: 1, text: 'Table owners bypass RLS unless you use FORCE ROW LEVEL SECURITY; the app should connect as a non-owner role' },
      { line: 4, text: 'The database itself enforces the filter on every query' },
    ] },
    { t: 'hand', text: 'Golden rule: authorization checks must happen on the server. Hiding a button in the frontend is only UX, not security. An attacker will hit your API directly with curl.' },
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
  id: 'api-security', title: 'API Security: OWASP Essentials', minutes: 32, part: 'Part 3 · Authorization & Security',
  summary: 'Injection, XSS, CSRF, rate limiting, input validation, secrets, headers and the OWASP lists you should be able to recite.',
  blocks: [
    { t: 'analogy', title: 'Securing a house', text: 'No single lock is enough. You have a fence, a door lock, a safe and an alarm, so that one failure does not give away everything. This layered idea is called **defence in depth**, and each section below is one layer.' },
    { t: 'h', text: 'The OWASP lists' },
    { t: 'p', text: 'OWASP publishes two lists interviewers cite. The latest **Top 10 (web)** is the 2025 edition; the latest **API Security Top 10** is from 2023. You do not need to memorise numbering, but know the themes. Rows are in rank order, A01 to A10.' },
    { t: 'table', title: 'OWASP Top 10 (2025 edition) themes', head: ['Risk', 'One-line meaning', 'Your defence'], rows: [
      ['Broken Access Control', 'Users act beyond their rights (IDOR, missing checks, SSRF)', 'Server-side authZ, deny by default'],
      ['Security Misconfiguration', 'Debug on, default creds, open buckets, verbose errors', 'Hardened config, IaC review'],
      ['Software Supply Chain Failures', 'Malicious or vulnerable dependencies and build pipeline', 'Lockfiles, `npm audit`, pinned CI actions, a parts list of dependencies (SBOM)'],
      ['Cryptographic Failures', 'Weak/no encryption, bad hashing, plain HTTP', 'TLS, Argon2/bcrypt, managed keys'],
      ['Injection', 'Untrusted input interpreted as code (SQL, NoSQL, OS command)', 'Parameterised queries, validation'],
      ['Insecure Design', 'Flaws in the plan itself: flows that can be abused', 'Design reviews, abuse cases, rate limits'],
      ['Authentication Failures', 'Weak passwords, no MFA, session flaws', 'The Part 2 lectures'],
      ['Software or Data Integrity Failures', 'Trusting code or data without checking where it came from', 'Verify signatures; never turn untrusted data into live objects or code'],
      ['Security Logging and Alerting Failures', 'Attacks go unnoticed', 'Structured logs, alerts on anomalies'],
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
    { t: 'code', lang: 'js', title: 'NoSQL and command injection', code: `// MongoDB: attacker sends {"resetToken": {"$ne": null}}
const user = await User.findOne({ resetToken: req.body.resetToken });
// matches any user who has a token! Fix: force the type
const schema = z.object({ resetToken: z.string() });
const { resetToken } = schema.parse(req.body);

// OS command injection
import { exec, execFile } from 'node:child_process';
// file = "a.png; rm -rf /" would run a second command
exec(\`convert \${req.query.file} out.png\`);
// arguments are not parsed by a shell
execFile('convert', [safeName, 'out.png']);`, notes: [
      { line: 1, text: 'Operators arrive as objects when you trust req.body shapes' },
      { line: 4, text: 'Schema validation demands a string, so the $ne object is rejected' },
      { line: 9, text: 'exec spawns a shell: metacharacters like ; | && are interpreted' },
      { line: 11, text: 'execFile passes arguments directly. Still validate the filename (allow-list)' },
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
    { t: 'compare', left: { title: 'XSS hole', tone: 'bad', lang: 'js', code: `// comment saved by an attacker:
// <img src=x onerror="steal()">
box.innerHTML = comment;
// the browser builds a real tag
// and runs the code` }, right: { title: 'Safe', tone: 'good', lang: 'js', code: `box.textContent = comment;
// shown as plain characters,
// never run

// React: <p>{comment}</p>
// escapes it for you` } },
    { t: 'code', lang: 'http', title: 'A strict starting Content-Security-Policy', code: `Content-Security-Policy: default-src 'self'; script-src 'self';
  object-src 'none'; base-uri 'self'; frame-ancestors 'none'`, notes: [
      { line: 1, text: 'Only scripts from your own origin run. Inline scripts are blocked' },
      { line: 2, text: 'frame-ancestors stops other sites embedding your page (clickjacking)' },
    ] },
    { t: 'p', text: '(The header is one line on the wire. It is wrapped here to fit your screen.)' },
    { t: 'h', text: 'CSRF: Cross-Site Request Forgery' },
    { t: 'p', text: 'You are logged in to `bank.com`. You open `evil.com`, whose hidden form posts to `bank.com/transfer`. Your browser helpfully attaches your bank cookie. The bank thinks you asked. CSRF abuses the fact that browsers send cookies automatically. It affects **cookie-authenticated** apps; APIs that use only an `Authorization: Bearer` header are not exposed, because the browser never adds that header by itself.' },
    { t: 'hand', text: 'The key detail in **CSRF**: the attacker never sees your cookie. The browser attaches it **by itself** to requests going to your bank, even if another site triggered them. So the defence is to demand something that is not sent automatically, or to stop the cookie travelling cross-site.' },
    { t: 'diagram', kind: 'seq', title: 'CSRF attack and the defence', actors: ['Victim browser', 'evil.com', 'bank.com'], messages: [
      { from: 0, to: 2, text: 'logged in earlier, cookie sid stored' },
      { from: 0, to: 1, text: 'visits evil.com' },
      { from: 1, to: 0, text: 'page auto-submits <form action=bank.com/transfer>', dashed: true },
      { from: 0, to: 2, text: 'POST /transfer + Cookie: sid (sent automatically!)' },
      { from: 2, to: 2, text: 'Defence: SameSite cookie blocks it OR CSRF token missing -> reject' },
      { from: 2, to: 0, text: '403', dashed: true },
    ] },
    { t: 'table', title: 'CSRF defences', head: ['Defence', 'How', 'Notes'], rows: [
      ['`SameSite=Lax/Strict` cookie', 'Browser withholds cookie on cross-site POSTs', 'Set it always, as a second layer. Same-site subdomains still get through'],
      ['Synchronizer CSRF token', 'Random token in session, must be sent in a header/hidden field', 'Classic and robust'],
      ['Signed double-submit cookie', 'Token in a cookie AND header; server compares', 'No server storage. Sign it and tie it to the session'],
      ['Check `Sec-Fetch-Site` / `Origin`', 'Reject state-changing requests from other sites', 'Browser-set headers that page scripts cannot fake'],
      ['Custom header requirement', 'Require a header such as `X-CSRF-Token`', 'Forces a preflight, which your CORS rules refuse'],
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
    { t: 'p', text: '**Rate limiting** means capping how many requests a caller may make in a period. The token bucket is easy to write yourself:' },
    { t: 'code', lang: 'js', title: 'token-bucket.js', code: `function tokenBucket({ capacity, refillPerSecond }) {
  let tokens = capacity;
  let last = 0;
  return (now) => {
    const refill = (now - last) * refillPerSecond;
    tokens = Math.min(capacity, tokens + refill);
    last = now;
    if (tokens < 1) return 429;
    tokens -= 1;
    return 200;
  };
}

const allow = tokenBucket({ capacity: 3, refillPerSecond: 1 });
console.log([0, 0, 0, 0].map(allow));
console.log([2, 2, 2].map(allow));`, output: `[ 200, 200, 200, 429 ]
[ 200, 200, 429 ]`, notes: [
      { line: 5, text: 'Refill for the seconds that passed, never above capacity' },
      { line: 15, text: 'Four requests at second 0: a burst of 3 passes' },
      { line: 16, text: 'Two seconds later, 2 tokens are back' },
    ] },
    { t: 'hand', text: 'Picture a jar that holds a few coins. Each request costs one coin, and coins drip back in at a steady rate. A short burst is fine while coins remain. A script hammering you empties the jar and then only gets in at the drip rate.' },
    { t: 'p', text: 'In production use a library with a shared Redis store.' },
    { t: 'code', lang: 'js', title: 'Rate limiting with express-rate-limit + Redis', code: `import rateLimit, { ipKeyGenerator } from 'express-rate-limit';
import { RedisStore } from 'rate-limit-redis';

const store = (prefix) => new RedisStore({
  sendCommand: (...args) => redis.sendCommand(args),
  prefix,
});

export const apiLimiter = rateLimit({
  windowMs: 60_000,
  limit: 120,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  store: store('rl:api:'),
});

export const loginLimiter = rateLimit({
  windowMs: 15 * 60_000,
  limit: 5,
  skipSuccessfulRequests: true,
  keyGenerator: (req) =>
    \`\${ipKeyGenerator(req.ip)}:\` +
      String(req.body?.email).toLowerCase(),
  store: store('rl:login:'),
  message: { title: 'Too many attempts, try again later' },
});

app.use('/api', apiLimiter);
app.post('/auth/login', loginLimiter, loginHandler);`, notes: [
      { line: 4, text: 'Shared Redis store: limits hold across all server instances' },
      { line: 12, text: 'Returns 429 and RateLimit headers so well-behaved clients can back off' },
      { line: 20, text: 'Only failures count against the budget' },
      { line: 21, text: 'Key by IP + account to slow credential stuffing without locking everyone behind one NAT' },
    ] },
    { t: 'quiz', q: 'You run four API servers. Why keep rate limit counters in a shared store such as Redis?', options: ['Because Express cannot count', 'So the limit applies across all servers, not separately on each one', 'To make passwords stronger', 'So requests skip the servers'], answer: 1, why: 'With counters in each process, a caller could get roughly four times the limit by being spread across servers, and restarts would reset them.' },
    { t: 'callout', kind: 'tip', title: 'Behind a proxy?', text: 'Set `app.set("trust proxy", 1)` so `req.ip` is the real client, not the load balancer. Without it every user shares one bucket. Set it to the real number of proxies: trusting too much lets an attacker fake the `X-Forwarded-For` header.' },
    { t: 'h', text: 'Input validation' },
    { t: 'p', text: 'Validate **everything** that crosses a trust boundary: body, query, params, headers, uploaded files. Use an **allow-list** schema (zod, joi, ajv). Validate type, length, range, format; reject unknown fields; set body-size limits (`express.json({ limit: "100kb" })`). Validation is not a substitute for parameterised queries or output escaping; it is one more layer.' },
    { t: 'code', lang: 'js', title: 'Reusable validation middleware', code: `import { z } from 'zod';

const validate = (schema) => (req, res, next) => {
  const { body, query, params } = req;
  const result = schema.safeParse({ body, query, params });
  if (!result.success) {
    return res.status(422).json({
      title: 'Validation failed',
      errors: result.error.issues.map((i) => (
        { path: i.path.join('.'), message: i.message })),
    });
  }
  res.locals.input = result.data;
  next();
};

const listPosts = z.object({
  query: z.object({
    limit: z.coerce.number().int().min(1).max(100).default(20),
    sort: z.enum(['createdAt', '-createdAt', 'likes'])
      .default('-createdAt'),
  }),
});

app.get('/posts', validate(listPosts), listPostsHandler);`, notes: [
      { line: 4, text: 'One parse for all three input sources' },
      { line: 13, text: 'Store the cleaned data here: in Express 5, req.query is read-only' },
      { line: 19, text: 'coerce turns "20" into 20; max stops resource abuse' },
      { line: 20, text: 'Enum allow-list for sort keys: no user text reaches ORDER BY' },
    ] },
    { t: 'h3', text: 'Mass assignment: the field nobody was meant to send' },
{ t: 'p', text: 'A profile form sends `name`. An attacker adds `role` to the same request. If your code copies the whole body into the record, they have just made themselves an admin.' },
{ t: 'code', lang: 'js', title: 'mass-assignment.js', code: `const user = { id: 7, name: 'Asha', role: 'user' };
const body = JSON.parse('{"name":"Asha K","role":"admin"}');

const unsafe = { ...user, ...body };
console.log(unsafe);

const ALLOWED = ['name'];
const changes = Object.fromEntries(
  Object.entries(body).filter(([key]) => ALLOWED.includes(key)),
);
console.log({ ...user, ...changes });`, output: `{ id: 7, name: 'Asha K', role: 'admin' }
{ id: 7, name: 'Asha K', role: 'user' }`, notes: [{ line: 4, text: 'Everything the client sent wins, including role' }, { line: 7, text: 'Name what may be changed. A zod object schema does the same, dropping unknown keys' }] },
{ t: 'p', text: 'The same rule applies on the way out: choose the fields you return, so that `passwordHash` or internal notes never reach the client.' },
    { t: 'h', text: 'Secrets and configuration' },
    { t: 'list', items: [
      'Never commit secrets (API keys, DB URLs, JWT secrets). Use env vars locally (`.env` in `.gitignore`), and a secret manager (AWS Secrets Manager, GCP Secret Manager, Vault, Doppler) in production.',
      'Committed one by accident? **Rotate it immediately**; deleting the commit does not help, bots scrape GitHub within minutes. Add `gitleaks` or GitHub secret scanning to CI.',
      'Different secrets per environment; least-privilege DB users; short-lived credentials where possible.',
      'Frontend bundles are public. Anything in `NEXT_PUBLIC_*` or `VITE_*` is visible to everyone; never put server secrets there.',
      'Generate real randomness: `openssl rand -base64 48`, not "mysecret123".',
    ] },
    { t: 'table', title: 'Security headers to know', head: ['Header', 'What it does'], rows: [
      ['`Strict-Transport-Security`', 'Use HTTPS only for this site'],
      ['`Content-Security-Policy`', 'Limit where scripts and other content may load from'],
      ['`X-Content-Type-Options: nosniff`', 'Do not guess the content type'],
      ['`Referrer-Policy`', 'Limit how much of your URL is sent to other sites'],
    ] },
    { t: 'h3', text: 'When the caller is a program' },
    { t: 'p', text: 'Machines do not type passwords. A simple option is an **API key**: a long random string, shown once, stored as a hash, limited to certain scopes and easy to revoke. Larger systems use the OAuth **client credentials** flow, where a service swaps its own id and secret for a short-lived access token. Highly sensitive links add **mTLS** (mutual TLS), where both sides present a certificate, not only the server.' },
    { t: 'diagram', kind: 'flow', direction: 'col', title: 'Layers a request must pass', steps: [
      { label: 'HTTPS', sub: 'nobody can read or change it on the way', tone: 'gray' },
      { label: 'Rate limit and body size limit', tone: 'amber' },
      { label: 'Authentication', sub: 'who is calling', tone: 'cyan' },
      { label: 'Validation', sub: 'is the input the right shape', tone: 'violet' },
      { label: 'Authorization', sub: 'may they touch this record', tone: 'pink' },
      { label: 'Parameterised query', sub: 'input never becomes code', tone: 'green' },
    ] },
    { t: 'h3', text: 'SSRF: checking a URL before your server fetches it' },
{ t: 'p', text: 'Suppose users may paste an image URL and your server downloads it. Your server can reach places the user cannot, such as internal admin pages. So allow only hosts you expect.' },
{ t: 'code', lang: 'js', title: 'check-url.js', code: `const ALLOWED_HOSTS = new Set(['images.example.com']);

function checkUrl(text) {
  let url;
  try {
    url = new URL(text);
  } catch {
    return 'rejected: not a URL';
  }
  if (url.protocol !== 'https:') return 'rejected: not https';
  if (!ALLOWED_HOSTS.has(url.hostname)) {
    return 'rejected: host ' + url.hostname;
  }
  return 'ok';
}

console.log(checkUrl('https://images.example.com/cat.png'));
console.log(checkUrl('http://169.254.169.254/latest/meta-data/'));
console.log(checkUrl('https://images.example.com@evil.test/x'));`, output: `ok
rejected: not https
rejected: host evil.test`, notes: [{ line: 6, text: 'Let the URL parser find the host. Never use includes() or startsWith() on the text' }, { line: 19, text: 'Looks like the allowed site, but the part before @ is a user name' }] },
{ t: 'p', text: 'Also fetch with `redirect: \'error\'` (or check every redirect target), otherwise an allowed address can bounce your server to a forbidden one.' },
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
      { line: 16, text: 'Simple Origin check as CSRF defence in depth for cookie auth' },
      { line: 26, text: 'Error handler last: no stack traces to clients' },
    ] },
    { t: 'h3', text: 'Other things to mention' },
    { t: 'cards', items: [
      { title: 'SSRF', text: 'Server-side request forgery. If the server fetches a user-supplied URL, block private ranges and cloud metadata (169.254.169.254); use an allow-list.' },
      { title: 'File uploads', text: 'Check size, magic bytes not just extension, random filenames, store outside web root or in object storage, scan if needed.' },
      { title: 'Dependencies', text: '`npm audit`, Dependabot/Renovate, lockfiles, review new packages. Supply chain is now its own Top-10 category.' },
      { title: 'Logging', text: 'Log auth events and denials with request ids. Never log passwords, tokens or full card numbers.' },
      { title: 'HTTPS + HSTS', text: 'Redirect HTTP to HTTPS and send `Strict-Transport-Security`.' },
      { title: 'Error hygiene', text: 'Generic messages to clients; details to logs.' },
      { title: 'Prototype pollution', text: 'Deep-merging user JSON can write to `__proto__` and change every object. Validate the shape first.' },
      { title: 'ReDoS', text: 'A badly written regular expression can freeze Node on a crafted string. Limit input length.' },
    ] },
    { t: 'quiz', q: 'Your SPA calls the API with `Authorization: Bearer <token>` from memory (no cookies). Which attack is largely NOT applicable?', options: ['XSS', 'CSRF', 'SQL injection', 'Brute force'], answer: 1, why: 'CSRF relies on the browser auto-attaching credentials (cookies). A header the attacker’s page cannot set is not auto-sent. XSS can still steal an in-memory token while the page runs.' },
    { t: 'hand', text: 'Interview tip: whenever you name an attack, state the defence right away. "XSS happens when ..., and the fix is output escaping + CSP + HttpOnly cookies." A definition alone is not enough.' },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Attack your own practice API: send `{"role":"admin"}` in an update, request another user\'s id, post a 5 MB body and call login 50 times in a loop. Correct result: the role is rejected or ignored, you get 404, then 413, then 429. Only ever test systems you own.' },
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
  id: 'openapi-interview', title: 'API Docs, Testing & Interview Playbook', minutes: 23, part: 'Part 4 · Ship & Interview',
  summary: 'OpenAPI/Swagger, testing APIs, observability, and a rapid-fire interview section covering the whole topic.',
  blocks: [
    { t: 'h', text: 'Why documentation is part of the API' },
    { t: 'p', text: 'An undocumented API is a guessing game, and guessing is expensive for every frontend dev, mobile dev and partner. **OpenAPI** (formerly Swagger) is the industry-standard, machine-readable description of a REST API. One YAML or JSON file (YAML is an indentation-based text format) can drive interactive docs, client SDK generation, mock servers, request validation and contract tests.' },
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
      { line: 43, text: 'Document errors too, not only the happy path' },
    ] },
    { t: 'hand', text: 'An OpenAPI file is a menu written so that machines can read it too: each path, what you may send and what comes back. From that single file you get a docs page and client code. It only helps while it matches reality, so check it in your tests or generate it from code.' },
    { t: 'p', text: 'The newest version is OpenAPI 3.2. The example uses 3.1, which tools support very widely and which upgrades easily.' },
    { t: 'h3', text: 'Describing a request body' },
{ t: 'p', text: 'A `POST` needs one more key, `requestBody`: what the client must send. Add this under `paths`, next to `/orders/{id}`.' },
{ t: 'code', lang: 'yaml', title: 'openapi.yaml: creating an order', code: `  /orders:
    post:
      summary: Create an order
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required: [productId, qty]
              additionalProperties: false
              properties:
                productId: { type: string }
                qty: { type: integer, minimum: 1, maximum: 100 }
            example: { productId: p_17, qty: 2 }
      responses:
        '201':
          description: Created
          headers:
            Location:
              schema: { type: string }
          content:
            application/json:
              schema: { $ref: '#/components/schemas/Order' }
        '422':
          description: Validation failed
          content:
            application/problem+json:
              schema: { $ref: '#/components/schemas/Problem' }`, notes: [{ line: 5, text: 'A request without a body is invalid' }, { line: 11, text: 'Unknown fields are rejected, which also blocks mass assignment' }, { line: 15, text: 'The docs page pre-fills its test box with this' }, { line: 24, text: 'Reuses the Order schema declared once under components' }] },
{ t: 'table', title: 'Where each part of a request is described', head: ['Part of the request', 'OpenAPI key'], rows: [
  ['`/orders/{id}`, the id', '`parameters` with `in: path`'],
  ['`?status=paid`', '`parameters` with `in: query`'],
  ['A header such as `Idempotency-Key`', '`parameters` with `in: header`'],
  ['The JSON body', '`requestBody`'],
  ['The token', '`security` and `securitySchemes`'],
] },
    { t: 'h', text: 'Spec-first vs code-first' },
    { t: 'compare', left: { title: 'Spec-first (design-first)', tone: 'good', items: ['Write openapi.yaml, review it with frontend/partners', 'Generate server stubs and clients', 'Contract is the source of truth', 'Best for public/partner APIs and large teams'] }, right: { title: 'Code-first', tone: 'neutral', items: ['Annotate routes/DTOs; spec generated (NestJS Swagger, FastAPI, tsoa, zod-to-openapi)', 'Spec never drifts from the code', 'Fast for small teams', 'Risk: accidental breaking changes unnoticed'] } },
    { t: 'code', lang: 'js', title: 'Serving docs from Express', code: `import swaggerUi from 'swagger-ui-express';
import { readFileSync } from 'node:fs';
import YAML from 'yaml';
const spec = YAML.parse(readFileSync('./openapi.yaml', 'utf8'));

app.get('/openapi.json', (req, res) => res.json(spec));
const ui = swaggerUi.setup(spec, { explorer: true });
app.use('/docs', swaggerUi.serve, ui);`, notes: [
      { line: 6, text: 'Publish the raw spec so tools can generate clients from it' },
      { line: 7, text: 'Interactive "Try it out" docs. Protect or disable in production for private APIs' },
    ] },
    { t: 'callout', kind: 'tip', title: 'Docs that people actually like', text: 'Show a copy-pasteable curl for each endpoint, a real example response, every error code, auth steps, rate limits, pagination rules and a changelog. Postman collections and a sandbox environment beat any amount of prose.' },
    { t: 'analogy', title: 'A product manual', text: 'An API without documentation is an appliance with unlabelled buttons. The OpenAPI file is the manual, written so that both people and tools can read it.' },
    { t: 'diagram', kind: 'flow', direction: 'row', title: 'What one spec file gives you', steps: [
      { label: 'openapi.yaml', sub: 'the single description', tone: 'violet' },
      { label: 'Docs page', sub: 'try calls in the browser', tone: 'cyan' },
      { label: 'Client code', sub: 'generated types and functions', tone: 'amber' },
      { label: 'Checks in CI', sub: 'fail on breaking changes', tone: 'green' },
    ] },
    { t: 'h', text: 'Testing an API' },
    { t: 'p', text: 'Test small pieces often and whole journeys less often. An **integration test** sends real requests through your routes; a **contract test** checks that responses still match the spec.' },
    { t: 'table', title: 'The API test pyramid', head: ['Level', 'What', 'Tools'], rows: [
      ['Unit', 'Pure functions, validators, permission logic', 'Vitest, Jest'],
      ['Integration', 'Route + middleware + real test DB, in-process', 'Supertest + Testcontainers'],
      ['Contract', 'Provider still matches the OpenAPI spec / consumer expectations', 'Schemathesis, Dredd, Pact'],
      ['E2E / smoke', 'Deployed environment, key journeys', 'Playwright, k6, Postman/Newman'],
      ['Security', 'Dependency audit, DAST scan', 'npm audit, OWASP ZAP'],
      ['Load', 'Behaviour under traffic', 'k6, Artillery'],
    ] },
    { t: 'quiz', q: 'Which test sends real requests through your routes, middleware and a test database?', options: ['A unit test', 'An integration test', 'A type check', 'A lint run'], answer: 1, why: 'An integration test checks the pieces working together. A unit test checks one function alone.' },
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
    expect(res.body)
      .toMatchObject({ id: orderOfA.id, status: 'pending' });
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
      { line: 27, text: 'Explicitly test the negative case: another user must not see it' },
    ] },
    { t: 'h', text: 'Observability: knowing what the API is doing' },
    { t: 'cards', items: [
      { title: 'Structured logs', text: 'JSON logs (pino) with requestId, userId, route, status, latency. Not console.log soup.' },
      { title: 'Metrics', text: 'The RED set: Rate, Errors, Duration (p50/p95/p99 latency). Prometheus + Grafana.' },
      { title: 'Tracing', text: 'OpenTelemetry follows a request across services to find the slow hop.' },
      { title: 'Health checks', text: '`/healthz` (alive) and `/readyz` (DB reachable) for load balancers and Kubernetes.' },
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
      { q: 'GET with a request body, allowed?', a: 'HTTP gives a GET body no defined meaning, and some clients and proxies drop or reject it. Use query parameters. For a large search, use POST, or the newer `QUERY` method (RFC 10008, 2026: safe and idempotent with a body) where your tools support it.' },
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
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Write an OpenAPI description for `GET /products/{id}` and `POST /products`, including 400 and 404 replies, and open it in an OpenAPI viewer such as Swagger Editor. Correct result: no validation errors, and a teammate could call the API without asking you anything.' },
    { t: 'qa', title: 'Design and scenario', items: [
      { q: 'Users complain "Login with Google" works but they get logged in as a different account. Cause?', a: 'Likely matching accounts by email without checking `email_verified`, or keying by a mutable field. Key by (provider, sub) and link accounts only through a verified-email flow.' },
      { q: 'Your API gets hammered by one client. What do you do?', a: 'Rate limit by key/IP with 429 + Retry-After, add caching, enforce pagination limits, queue heavy work, consider quotas per plan and an API gateway/WAF; investigate whether it is abuse or a buggy retry loop (exponential backoff + jitter on clients).' },
      { q: 'How do you keep an API backward compatible?', a: 'Additive-only changes, tolerant readers (ignore unknown fields), never repurpose fields, contract tests in CI against the previous spec (oasdiff), and a versioning/deprecation policy.' },
      { q: 'Design rate limiting for a login endpoint.', a: 'Layered: per IP, per account and global; token bucket in Redis with atomic Lua/INCR+EXPIRE; progressive delays after failures; CAPTCHA/MFA step-up; generic errors; alerting on spikes.' },
    ] },
    { t: 'quiz', q: 'A mobile app retries `POST /payments` after a network timeout. What stops a double charge?', options: ['Switch it to GET', 'An Idempotency-Key stored server-side with the first result', 'A longer timeout', 'CORS headers'], answer: 1, why: 'The server recognises the repeated key and returns the stored response instead of charging again.' },
    { t: 'hand', text: 'Last bit of advice: implement all of this yourself once in your own project (signup, login, refresh, Google login, RBAC, rate limiting). Someone who has built it gives interview answers on a completely different level.' },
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
  id: 'api-auth', title: 'REST APIs & Auth', icon: 'lock', color: '#f472b6',
  desc: 'API design, JWT, sessions, OAuth and security basics.', level: 'Intermediate',
  lectures: [basics, http, rest, styles, authn, sessionsJwt, passwordless, rbac, security, docs],
};
