export default {
  id: 'nodejs', title: 'Node.js & Express', icon: '🟢', color: '#34d399', desc: 'JavaScript backend: event loop, Express, middleware.', level: 'Intermediate',
  lectures: [
    // =====================================================================
    {
      id: 'how-node-works', title: 'How Node.js actually works', minutes: 20, part: 'Part 1 · Runtime Internals',
      summary: 'V8, libuv, the single thread and the event loop phases — the stuff every interviewer asks.',
      blocks: [
        { t: 'h', text: 'What Node.js is (and is not)' },
        { t: 'p', text: "Node.js is **not a language** and **not a framework**. It is a *runtime*: a program that lets you run JavaScript outside the browser. You get file access, networking, processes, timers — things a browser tab is never allowed to do." },
        { t: 'p', text: "Under the hood Node is a bundle of a few C/C++ projects glued together. The two that matter for interviews are **V8** (Google's JS engine that compiles JS to machine code) and **libuv** (a C library that gives Node its event loop, thread pool and cross-platform async I/O)." },
        { t: 'diagram', kind: 'layers', title: 'Node.js inside the box', layers: [
          { label: 'Your code', sub: 'app.js, Express, npm packages', tone: 'violet' },
          { label: 'Node core API (JS)', sub: 'fs, http, path, events, stream, crypto', tone: 'cyan' },
          { label: 'C++ bindings', sub: 'bridge between JS and native code', tone: 'pink' },
          { label: 'V8  |  libuv  |  OpenSSL  |  zlib  |  llhttp', sub: 'V8 runs JS, libuv does event loop + thread pool + OS I/O', tone: 'amber' },
          { label: 'Operating system', sub: 'epoll (Linux), kqueue (macOS), IOCP (Windows)', tone: 'gray' },
        ] },
        { t: 'callout', kind: 'interview', title: 'Classic question', text: 'Is Node.js single-threaded? **Your JavaScript runs on one thread**, but Node itself is not: libuv keeps a thread pool (default 4) for file system, DNS lookup, crypto and zlib, and the OS handles network sockets asynchronously. Say this and you are ahead of 80% of candidates.' },
        { t: 'h', text: 'Why a single thread can handle thousands of users' },
        { t: 'p', text: "Most backend work is **waiting** — for the database, a disk read, another API. A thread-per-request server (old-school Java/PHP style) parks one thread for every waiting request. Node instead starts the operation, registers a callback, and moves on to the next request. When the OS says 'data ready', the callback is queued." },
        { t: 'analogy', title: 'Real life me aise samjho', text: "Ek chhota restaurant socho jisme **ek hi waiter** hai. Wo order leta hai, kitchen ko deta hai, aur khade hoke wait nahi karta — agle table pe chala jata hai. Jab kitchen bell bajata hai, wo dish deliver kar deta hai. Waiter = event loop. Kitchen = OS / thread pool. Problem tab hai jab waiter khud 10 minute tak ek table pe baith ke hisaab lagane lage (CPU-heavy code) — poora restaurant ruk jata hai." },
        { t: 'compare', left: { title: 'Thread-per-request', tone: 'neutral', items: ['One thread blocked per waiting request', 'Memory grows with concurrent users (about 1 MB+ per thread stack)', 'Good for CPU-heavy work in parallel', 'Shared-state bugs (locks, races)'] }, right: { title: 'Node event loop', tone: 'good', items: ['One thread, many in-flight requests', 'Tiny memory per connection', 'Great for I/O-heavy APIs, websockets, proxies', 'One slow synchronous function blocks everyone'] } },
        { t: 'h', text: 'The event loop, phase by phase' },
        { t: 'p', text: "The event loop is a `while (true)` loop inside libuv. Every full turn is called a **tick**, and each turn visits fixed phases in order. Each phase owns a FIFO queue of callbacks." },
        { t: 'diagram', kind: 'flow', title: 'One turn of the event loop', direction: 'row', steps: [
          { label: 'timers', sub: 'setTimeout / setInterval whose time is up', tone: 'violet' },
          { label: 'pending callbacks', sub: 'deferred system errors (e.g. TCP)', tone: 'gray' },
          { label: 'idle / prepare', sub: 'internal only', tone: 'gray' },
          { label: 'poll', sub: 'fetch new I/O events, run I/O callbacks; may block here waiting', tone: 'cyan' },
          { label: 'check', sub: 'setImmediate callbacks', tone: 'green' },
          { label: 'close callbacks', sub: "socket.on('close')", tone: 'pink' },
        ], edges: ['', '', '', '', '', 'next tick of loop'] },
        { t: 'diagram', kind: 'layers', title: 'Between every callback: the two "jump the queue" lanes', layers: [
          { label: '1. process.nextTick queue', sub: 'drained first, completely', tone: 'red' },
          { label: '2. Promise microtask queue', sub: 'then / catch / await continuations', tone: 'amber' },
          { label: '3. Next macrotask from the current phase', sub: 'timer cb, I/O cb, immediate cb ...', tone: 'violet' },
        ] },
        { t: 'p', text: "Since Node 11, the nextTick and microtask queues are drained **after each individual callback**, not just between phases. So a resolved promise always beats the next `setTimeout`, even a 0 ms one." },
        { t: 'code', lang: 'js', title: 'order.js', code: `console.log('1: sync start');

setTimeout(() => console.log('5: setTimeout 0'), 0);
setImmediate(() => console.log('6: setImmediate'));

Promise.resolve().then(() => console.log('4: promise microtask'));
process.nextTick(() => console.log('3: nextTick'));

console.log('2: sync end');`, notes: [
          { line: 3, text: 'Goes to the timers phase (minimum delay is really 1 ms)' },
          { line: 4, text: 'Goes to the check phase of the loop' },
          { line: 6, text: 'Microtask: runs right after the current script finishes' },
          { line: 7, text: 'nextTick beats promises - it has its own, higher-priority queue' },
        ], output: `1: sync start
2: sync end
3: nextTick
4: promise microtask
5: setTimeout 0
6: setImmediate` },
        { t: 'callout', kind: 'warn', title: 'Dhyan se', text: "From the **main module**, the order of `setTimeout(0)` vs `setImmediate` is not guaranteed — it depends on how fast the process started (the 1 ms timer may or may not be due). Inside an **I/O callback**, `setImmediate` always fires first because the loop moves from poll straight to check. Examiners love this nuance." },
        { t: 'quiz', q: 'Which prints first: a resolved Promise .then() or process.nextTick() callback queued in the same tick?', options: ['The promise .then()', 'process.nextTick()', 'Random', 'setImmediate'], answer: 1, why: 'The nextTick queue is drained before the promise microtask queue. Both run before the loop moves to the next macrotask.' },
        { t: 'h', text: 'The thread pool: who does the heavy lifting?' },
        { t: 'table', title: 'Where does the work actually run?', head: ['Operation', 'Runs on', 'Notes'], rows: [
          ['TCP / HTTP sockets, pipes', 'OS kernel via epoll/kqueue/IOCP', 'No thread-pool thread consumed. This is why Node scales on connections.'],
          ['`fs.*` (async versions)', 'libuv thread pool', 'File systems have no good non-blocking API on all OSes'],
          ['`dns.lookup` (used by http by default)', 'thread pool', '`dns.resolve*` uses the network instead'],
          ['`crypto.pbkdf2`, `scrypt`, `randomBytes`', 'thread pool', 'bcrypt libs do the same'],
          ['`zlib` compression', 'thread pool', 'gzip of big payloads'],
          ['Your JS (JSON.parse, loops, regex)', '**Main thread**', 'Blocks everything while it runs'],
          ['`worker_threads`', 'Separate V8 isolate per worker', 'For CPU-bound JS (later lecture)'],
        ] },
        { t: 'hand', text: "Thread pool size = 4 by default. Change with the env var UV_THREADPOOL_SIZE (max 1024). 5 simultaneous pbkdf2 calls? The 5th waits. Interview me ye 'trick' demo aata hai.", tone: 'amber' },
        { t: 'h', text: 'Blocking the loop: the one sin in Node' },
        { t: 'p', text: "If your code holds the main thread for 500 ms, **every** other request waits 500 ms — health checks, logins, everything. Typical culprits are `JSON.parse` of a 50 MB body, a sync `fs.readFileSync` in a request handler, nested loops over big arrays, catastrophic regex, and `bcrypt.hashSync`." },
        { t: 'codetabs', tabs: [
          { label: 'Blocks everyone', lang: 'js', code: `import { createServer } from 'node:http';

createServer((req, res) => {
  if (req.url === '/slow') {
    const end = Date.now() + 5000;
    while (Date.now() < end) {}       // CPU spin: nobody else is served
    return res.end('done');
  }
  res.end('fast');
}).listen(3000);`, notes: [{ line: 6, text: 'While this spins, even GET /fast hangs for 5 seconds' }] },
          { label: 'Does not block', lang: 'js', code: `import { createServer } from 'node:http';
import { setTimeout as sleep } from 'node:timers/promises';

createServer(async (req, res) => {
  if (req.url === '/slow') {
    await sleep(5000);                // just waiting: loop is free
    return res.end('done');
  }
  res.end('fast');
}).listen(3000);`, notes: [{ line: 6, text: 'Waiting is free; only computing costs the loop' }] },
        ] },
        { t: 'h', text: 'Running Node: REPL, scripts, and useful flags' },
        { t: 'table', title: 'Day-to-day CLI cheat-sheet', head: ['Command', 'What it does'], rows: [
          ['`node`', 'Opens the REPL (try `.help`, `_` for last result)'],
          ['`node app.js`', 'Runs a file'],
          ['`node --watch app.js`', 'Restarts on file change (stable since v22; v18.11+ experimental). Replaces nodemon for most cases'],
          ['`node --env-file=.env app.js`', 'Loads a .env file natively (v20.6+). No dotenv needed'],
          ['`node --inspect app.js`', 'Debugger on port 9229, attach Chrome DevTools or VS Code'],
          ['`node --test`', 'Runs the built-in test runner'],
          ['`node -p "process.versions"`', 'Quick one-liner that prints a result'],
        ] },
        { t: 'callout', kind: 'tip', title: 'Which Node version?', text: "Use an **LTS** (even-numbered) release in production. As of late 2026 that means Node 22 (Maintenance LTS) and Node 24 (Active LTS). Install with `nvm`, `fnm` or `volta` so you can switch per project, and pin it in `package.json` under `engines` and in a `.nvmrc`." },
        { t: 'qa', title: 'Interview round', items: [
          { q: 'What is the event loop?', a: "A loop provided by libuv that picks up completed async work and runs its callbacks on the single JS thread. It cycles through phases (timers, pending, poll, check, close) and drains nextTick/microtask queues between callbacks, so async operations never need extra JS threads." },
          { q: 'What is the difference between process.nextTick and setImmediate?', a: "Confusing names. `nextTick` runs **before** the loop continues - right after the current operation, ahead of promises. `setImmediate` runs in the **check** phase of the *next* part of the loop, after I/O polling. Overusing nextTick recursively can starve I/O." },
          { q: 'How do you handle CPU-intensive tasks in Node?', a: "Don't run them on the event loop. Use worker_threads, a child process, a job queue (BullMQ) with separate workers, or offload to another service. Chunking with setImmediate is a last resort." },
          { q: 'Is Node good for CPU-heavy apps like video encoding?', a: "Not on the main thread. It excels at I/O-bound work: APIs, real-time chat, streaming, proxies. For heavy CPU, delegate to workers or native tools like ffmpeg." },
        ] },
        { t: 'keypoints', items: [
          'Node = V8 (runs JS) + libuv (event loop, thread pool, async I/O) + core APIs',
          'Your JS is single-threaded; Node as a whole is not (thread pool of 4, OS async sockets)',
          'Loop phases: timers, pending, idle/prepare, poll, check, close',
          'nextTick queue, then promise microtasks, run between every callback',
          'Never block the loop: no sync fs, no heavy loops, no sync crypto in handlers',
          'Use LTS versions; `--watch` and `--env-file` remove the need for nodemon and dotenv in many projects',
        ] },
      ],
    },
    // =====================================================================
    {
      id: 'modules-core-apis', title: 'Modules and core APIs', minutes: 24, part: 'Part 1 · Runtime Internals',
      summary: 'ESM vs CommonJS, plus the core modules you will use daily: fs, path, events, buffers, streams and a raw http server.',
      blocks: [
        { t: 'h', text: 'ESM vs CommonJS' },
        { t: 'p', text: "Node has two module systems. **CommonJS (CJS)** is the original: `require()` and `module.exports`. **ES Modules (ESM)** is the JavaScript standard: `import` and `export`. New projects should use ESM. You will still meet CJS in older codebases and many tutorials." },
        { t: 'codetabs', tabs: [
          { label: 'ESM', lang: 'js', code: `// math.mjs  (or math.js with "type": "module")
export const add = (a, b) => a + b;
export default function multiply(a, b) { return a * b; }

// main.mjs
import multiply, { add } from './math.mjs';   // extension is required
import { readFile } from 'node:fs/promises';  // node: prefix for core modules

const config = await readFile('./config.json', 'utf8'); // top-level await
console.log(add(2, 3), multiply(2, 3));`, notes: [
            { line: 7, text: 'In ESM relative imports MUST include the file extension' },
            { line: 8, text: 'The node: prefix makes it obvious the module is built in' },
            { line: 10, text: 'Top-level await works only in ESM' },
          ] },
          { label: 'CommonJS', lang: 'js', code: `// math.cjs
const add = (a, b) => a + b;
module.exports = { add };

// main.cjs
const { add } = require('./math');          // extension optional
const fs = require('node:fs');

console.log(__dirname, __filename);         // available only in CJS
console.log(add(2, 3));`, notes: [
            { line: 6, text: 'require is synchronous and can be called anywhere, even inside if' },
            { line: 9, text: 'ESM has no __dirname: use import.meta.dirname (Node 20.11+)' },
          ] },
        ] },
        { t: 'table', title: 'ESM vs CJS side by side', head: ['', 'CommonJS', 'ES Modules'], rows: [
          ['Syntax', '`require` / `module.exports`', '`import` / `export`'],
          ['Loading', 'Synchronous, at runtime', 'Static analysis, async loading'],
          ['Enable', 'Default for `.js`, or `.cjs`', '`"type": "module"` in package.json, or `.mjs`'],
          ['Top-level await', 'No', 'Yes'],
          ['`__dirname`', 'Yes', 'No - use `import.meta.dirname` / `import.meta.url`'],
          ['Exports', 'Value copy (snapshot)', 'Live bindings'],
          ['Tree-shaking', 'Hard', 'Easy'],
          ['Interop', '`import()` works from CJS', 'Node 22.12+ can `require()` ESM (without top-level await)'],
        ] },
        { t: 'callout', kind: 'mistake', title: 'Super common error', text: "`SyntaxError: Cannot use import statement outside a module` means Node treated your file as CJS. Fix: add `\"type\": \"module\"` to package.json or rename to `.mjs`. The opposite error, `require is not defined in ES module scope`, means you used `require` in an ESM file." },
        { t: 'h', text: 'Module caching and the wrapper' },
        { t: 'p', text: "A module executes **once**. Node caches the exports, so ten files importing the same module share one instance. That is how a database pool created in `db.js` can be a harmless singleton. Circular imports return whatever was exported *so far*, which is a classic source of `undefined` bugs." },
        { t: 'h', text: 'path: never concatenate strings for file paths' },
        { t: 'code', lang: 'js', title: 'paths.js', code: `import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url)); // portable
// Node 20.11+: const __dirname = import.meta.dirname;

const file = path.join(__dirname, 'uploads', 'avatar.png');
console.log(path.basename(file));            // avatar.png
console.log(path.extname(file));             // .png
console.log(path.resolve('src', '..', 'a')); // absolute path from cwd
console.log(path.parse('/a/b/c.txt'));`, notes: [
          { line: 4, text: 'import.meta.url is a file:// URL; convert it to a path' },
          { line: 7, text: 'join uses the right separator (/ or \\\\) per OS - never do dir + "/" + name' },
          { line: 10, text: 'resolve always returns an absolute path' },
        ], output: `avatar.png
.png
/your/cwd/a
{ root: '/', dir: '/a/b', base: 'c.txt', ext: '.txt', name: 'c' }` },
        { t: 'h', text: 'fs: promises over callbacks, streams over big files' },
        { t: 'p', text: "The `fs` module has three flavours: callback (`fs.readFile`), sync (`fs.readFileSync`) and promise (`fs/promises`). Use the **promise** one in servers. Sync is fine for startup scripts and CLIs, never inside a request handler." },
        { t: 'code', lang: 'js', title: 'notes-store.js', code: `import { readFile, writeFile, mkdir, readdir, stat, rm } from 'node:fs/promises';
import path from 'node:path';

const dir = path.join(import.meta.dirname, 'data');

export async function saveNote(id, note) {
  await mkdir(dir, { recursive: true });          // no error if it exists
  await writeFile(path.join(dir, id + '.json'), JSON.stringify(note, null, 2));
}

export async function loadNote(id) {
  try {
    const raw = await readFile(path.join(dir, id + '.json'), 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    if (err.code === 'ENOENT') return null;       // file not found
    throw err;                                    // anything else is a real bug
  }
}

export async function listNotes() {
  const files = await readdir(dir);
  return files.filter((f) => f.endsWith('.json'));
}`, notes: [
          { line: 7, text: 'recursive:true makes mkdir idempotent' },
          { line: 8, text: 'writeFile replaces the file; use appendFile or flag "a" to append' },
          { line: 13, text: 'Always pass an encoding, otherwise you get a Buffer' },
          { line: 16, text: 'Check err.code (ENOENT, EACCES, EEXIST) instead of message text' },
        ] },
        { t: 'hand', text: "readFile loads the WHOLE file in RAM. 2 GB log file = crash. Bade files ke liye streams use karo (neeche).", tone: 'pink' },
        { t: 'h', text: 'events: the observer pattern built in' },
        { t: 'p', text: "`EventEmitter` is the backbone of Node. Streams, HTTP servers, sockets and process all extend it. You register listeners with `on`, fire them with `emit`." },
        { t: 'code', lang: 'js', title: 'order-events.js', code: `import { EventEmitter } from 'node:events';

class OrderService extends EventEmitter {
  place(order) {
    // ...save to db...
    this.emit('placed', order);       // synchronous call of all listeners
  }
}

const orders = new OrderService();
orders.on('placed', (o) => console.log('email to', o.email));
orders.once('placed', (o) => console.log('first order bonus!', o.id));
orders.on('error', (err) => console.error('order failed:', err.message));

orders.place({ id: 1, email: 'asha@example.com' });
orders.place({ id: 2, email: 'ravi@example.com' });`, notes: [
          { line: 6, text: 'emit runs listeners synchronously, in registration order' },
          { line: 11, text: 'once auto-removes after first call' },
          { line: 12, text: "An 'error' event with NO listener throws and can crash the process" },
        ], output: `email to asha@example.com
first order bonus! 1
email to ravi@example.com` },
        { t: 'callout', kind: 'warn', title: 'Memory leak warning', text: "`MaxListenersExceededWarning: Possible EventEmitter memory leak detected. 11 listeners added` means you keep calling `on()` (often inside a request handler) without ever removing the listener. Move registration out of the handler or use `off()` / `once()`." },
        { t: 'h', text: 'Buffers: raw bytes' },
        { t: 'p', text: "A `Buffer` is a fixed-size chunk of bytes, a subclass of `Uint8Array`. You meet it whenever you deal with files, network packets, images or crypto. Strings are text; buffers are bytes. Encoding tells Node how to convert between the two." },
        { t: 'code', lang: 'js', title: 'buffers.js', code: `const buf = Buffer.from('Namaste 🙏', 'utf8');
console.log(buf);                     // <Buffer 4e 61 ...>
console.log(buf.length);              // 12 bytes, not 9 characters
console.log(buf.toString('base64'));  // TmFtYXN0ZSDwn5mP
console.log(Buffer.from('TmFtYXN0ZQ==', 'base64').toString()); // Namaste

const hex = Buffer.from('hello').toString('hex'); // 68656c6c6f
const empty = Buffer.alloc(8);        // zero-filled, safe
// Buffer.allocUnsafe(8) is faster but may contain old memory - fill it before use`, notes: [
          { line: 3, text: 'Emoji takes 4 bytes in UTF-8: length counts bytes' },
          { line: 4, text: 'Base64 and hex are the common encodings for tokens and hashes' },
          { line: 8, text: 'Prefer alloc over allocUnsafe unless you overwrite every byte' },
        ] },
        { t: 'h', text: 'Streams: process data in chunks' },
        { t: 'analogy', title: 'Real life me aise samjho', text: "Paani ki tanki bharke bhejna (readFile) vs pipe se paani bahane dena (stream). Pipe me tanki jitna memory nahi chahiye — jo aaya, wo aage bhej diya. Jitni badi file, memory utni hi kam." },
        { t: 'table', title: 'The four stream types', head: ['Type', 'Role', 'Example'], rows: [
          ['Readable', 'Source of data', '`fs.createReadStream`, `http` request on server, `process.stdin`'],
          ['Writable', 'Destination', '`fs.createWriteStream`, `http` response, `process.stdout`'],
          ['Duplex', 'Both, independent', 'TCP socket'],
          ['Transform', 'Duplex that modifies data', '`zlib.createGzip()`, crypto ciphers'],
        ] },
        { t: 'code', lang: 'js', title: 'gzip-file.js', code: `import { createReadStream, createWriteStream } from 'node:fs';
import { createGzip } from 'node:zlib';
import { pipeline } from 'node:stream/promises';

try {
  await pipeline(
    createReadStream('server.log'),
    createGzip(),
    createWriteStream('server.log.gz'),
  );
  console.log('compressed');
} catch (err) {
  console.error('pipeline failed', err);
}`, notes: [
          { line: 3, text: 'The promise version of pipeline is the modern default' },
          { line: 6, text: 'pipeline wires the chain AND destroys all streams on error - no leaks' },
          { line: 7, text: 'Reads 64 KB chunks, so a 5 GB file uses a few MB of RAM' },
        ] },
        { t: 'p', text: "**Backpressure** is what makes pipes safe: if the writable side is slower than the readable side, it signals 'pause' so the buffer does not explode. `.pipe()` and `pipeline()` handle that for you. Manual `write()` calls ignoring the return value `false` do not." },
        { t: 'h', text: 'http: a server with zero frameworks' },
        { t: 'p', text: "Express is just a thin layer on top of this. Knowing the raw version lets you answer 'what does Express do for me?' in interviews." },
        { t: 'code', lang: 'js', title: 'raw-server.js', code: `import { createServer } from 'node:http';

const server = createServer(async (req, res) => {
  const url = new URL(req.url, 'http://' + req.headers.host);

  if (req.method === 'GET' && url.pathname === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ ok: true }));
  }

  if (req.method === 'POST' && url.pathname === '/echo') {
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);   // req is a Readable stream
    const body = JSON.parse(Buffer.concat(chunks).toString() || '{}');
    res.writeHead(201, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ youSent: body }));
  }

  res.writeHead(404).end('Not found');
});

server.listen(3000, () => console.log('http://localhost:3000'));`, notes: [
          { line: 4, text: 'Routing is manual: you parse the URL and compare yourself' },
          { line: 12, text: 'The request body arrives as a stream of chunks' },
          { line: 14, text: 'No body parser, no error handling: JSON.parse would crash on bad input' },
          { line: 20, text: 'Fallback 404 - Express gives you this for free' },
        ] },
        { t: 'callout', kind: 'tip', title: 'Built-in fetch', text: "Node 18+ ships a global `fetch` (powered by undici), along with `AbortController`, `URL`, `structuredClone`, `crypto.randomUUID()` and `Blob`. You rarely need `axios` or `node-fetch` anymore for simple calls." },
        { t: 'quiz', q: 'You must copy a 4 GB video from one folder to another in a server. Best approach?', options: ['fs.readFileSync then writeFileSync', 'fs.promises.readFile then writeFile', 'stream.pipeline(createReadStream, createWriteStream)', 'Read it with JSON.parse'], answer: 2, why: 'Streaming keeps memory constant and handles backpressure. The other options load the entire file into memory (or block the loop).' },
        { t: 'qa', items: [
          { q: 'require vs import - what are the real differences?', a: "`require` is synchronous, dynamic and returns a copy of exports. `import` is statically analysed, asynchronous and gives live bindings; it supports top-level await and tree-shaking. ESM needs explicit file extensions and has no `__dirname`." },
          { q: 'What is a Buffer?', a: "A fixed-length block of raw memory outside the V8 heap, exposed as a Uint8Array subclass. Used for binary data: files, sockets, crypto. It converts to and from strings via encodings like utf8, base64 and hex." },
          { q: 'What are streams and why use them?', a: "Abstractions for data that arrives over time. They process data chunk by chunk so memory stays constant, and they support backpressure. Four types: readable, writable, duplex, transform. Use `pipeline` to compose them safely." },
          { q: 'What happens if an EventEmitter emits error with no listener?', a: "Node throws the error. Uncaught, it terminates the process. Always attach an `error` listener to streams and emitters you create." },
        ] },
        { t: 'keypoints', items: [
          'Prefer ESM ("type": "module"), use the `node:` prefix for core modules',
          'ESM needs extensions in relative imports; use `import.meta.dirname` instead of `__dirname`',
          'path.join / path.resolve for paths, `fs/promises` in servers, sync fs only at startup',
          'EventEmitter: `on`, `once`, `emit`, `off`; always handle `error`; watch for listener leaks',
          'Buffer = bytes; always specify an encoding when converting',
          'Streams + `pipeline` for big data, they give constant memory and backpressure',
          'Express is a convenience layer over `http.createServer`',
        ] },
      ],
    },
    // =====================================================================
    {
      id: 'npm-package-json', title: 'npm, package.json and semver', minutes: 16, part: 'Part 2 · Tooling & Express',
      summary: 'Dependencies, lockfiles, scripts and version ranges, so you stop copy-pasting npm commands blindly.',
      blocks: [
        { t: 'h', text: 'What npm gives you' },
        { t: 'p', text: "npm is three things: a **registry** (a giant public database of packages), a **CLI** (`npm install`, `npm run`), and a **convention** (`package.json`). Every Node project starts with `npm init -y`, which creates the manifest." },
        { t: 'code', lang: 'json', title: 'package.json', code: `{
  "name": "notes-api",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "engines": { "node": ">=22" },
  "scripts": {
    "dev": "node --watch --env-file=.env src/server.js",
    "start": "node src/server.js",
    "test": "node --test",
    "lint": "eslint ."
  },
  "dependencies": {
    "express": "^5.1.0",
    "pg": "^8.13.0",
    "zod": "^4.0.0"
  },
  "devDependencies": {
    "eslint": "^9.0.0",
    "supertest": "^7.0.0"
  }
}`, notes: [
          { line: 4, text: 'private:true stops you from publishing the app to npm by accident' },
          { line: 5, text: 'Switches every .js file in this package to ESM' },
          { line: 6, text: 'engines warns (or fails with engine-strict) on the wrong Node version' },
          { line: 8, text: 'npm run dev: watch mode plus native .env loading, no extra packages' },
          { line: 9, text: '"start" and "test" can be run without the word run: npm start, npm test' },
          { line: 14, text: 'dependencies ship to production' },
          { line: 19, text: 'devDependencies are only for building/testing (tests, linters, types)' },
        ] },
        { t: 'h', text: 'Semantic versioning' },
        { t: 'p', text: "A version looks like `MAJOR.MINOR.PATCH`, e.g. `5.1.2`. Patch = bug fix, minor = new feature that keeps working code working, major = breaking change. The symbols in front of the version tell npm which upgrades are acceptable." },
        { t: 'table', title: 'Version range cheat-sheet', head: ['Range', 'Meaning', 'Matches (from 1.4.2)'], rows: [
          ['`1.4.2`', 'Exactly this', '1.4.2 only'],
          ['`^1.4.2`', 'Caret: no change to the leftmost non-zero digit (default)', '1.4.2 up to but not including 2.0.0'],
          ['`~1.4.2`', 'Tilde: patch updates only', '1.4.2 up to but not including 1.5.0'],
          ['`^0.4.2`', 'Caret with 0.x is stricter', '0.4.2 up to but not including 0.5.0'],
          ['`>=1.4 <2`', 'Explicit range', '1.4.0 up to 1.x'],
          ['`*` or `latest`', 'Anything', 'Dangerous in production'],
        ] },
        { t: 'h', text: 'The lockfile is not optional' },
        { t: 'p', text: "`package.json` says *what range* you accept. `package-lock.json` records the **exact** versions installed, including every transitive dependency. Commit it. Then your laptop, your teammate and the CI server all get identical `node_modules`." },
        { t: 'compare', left: { title: 'npm install', tone: 'neutral', items: ['Resolves ranges, may update the lockfile', 'Use on your machine when adding packages', 'Keeps existing node_modules where possible'] }, right: { title: 'npm ci', tone: 'good', items: ['Installs exactly what the lockfile says', 'Fails if package.json and lockfile disagree', 'Deletes node_modules first: clean, repeatable', 'Use in CI and Docker builds'] } },
        { t: 'table', title: 'Commands you will type every week', head: ['Command', 'Purpose'], rows: [
          ['`npm install express`', 'Add a runtime dependency'],
          ['`npm i -D vitest`', 'Add a dev dependency'],
          ['`npm uninstall pkg`', 'Remove it'],
          ['`npm outdated`', 'See which packages have newer versions'],
          ['`npm update`', 'Upgrade within allowed ranges'],
          ['`npm audit` / `npm audit fix`', 'Check known vulnerabilities in your tree'],
          ['`npm ls express`', 'Why is this package installed, and which versions?'],
          ['`npx some-tool`', 'Run a package binary without installing globally'],
          ['`npm run <script>`', 'Run an entry from the scripts field'],
        ] },
        { t: 'hand', text: "node_modules ko kabhi git me commit mat karo. .gitignore me node_modules aur .env dono daalo, pehle din se.", tone: 'amber' },
        { t: 'callout', kind: 'warn', title: 'Supply-chain safety', text: "Every package you add runs code on your machine and in production. Check weekly downloads, maintenance, and name spelling (typosquatting is real, e.g. `expresss`). Avoid tiny packages for one-liners (`is-odd`). Consider `npm install --ignore-scripts` for untrusted packages and review `npm audit` in CI." },
        { t: 'h', text: 'Other package managers' },
        { t: 'p', text: "**pnpm** stores each package once on disk and links it, so installs are fast and disk-light and it blocks phantom dependencies. **Yarn** is the older alternative. **Bun** is a separate runtime with its own installer. Concepts (lockfile, semver, scripts) are identical, so what you learn here transfers. Recent Node versions also bundle **Corepack** for pinning a package manager version per project." },
        { t: 'quiz', q: 'package.json has "lodash": "^4.17.20". Which version can npm install?', options: ['5.0.0', '4.18.1', '3.9.0', 'Only 4.17.20'], answer: 1, why: 'Caret allows any minor/patch update that does not change the major version (4.x.x, at least 4.17.20).' },
        { t: 'qa', items: [
          { q: 'dependencies vs devDependencies?', a: "dependencies are needed at runtime in production. devDependencies are only needed during development/build (test frameworks, linters, TypeScript). `npm install --omit=dev` (or NODE_ENV=production on older setups) skips the latter." },
          { q: 'Why commit package-lock.json?', a: "It pins the exact resolved tree (including nested deps) with integrity hashes, so every environment installs identical code. Without it, 'works on my machine' bugs appear when a transitive dep releases a new version." },
          { q: 'What is the difference between ^ and ~?', a: "Caret allows minor and patch upgrades; tilde allows only patch upgrades. Both keep the major version fixed (for 0.x versions caret behaves like tilde)." },
        ] },
        { t: 'keypoints', items: [
          '`package.json` = manifest + scripts; `package-lock.json` = exact tree, always commit it',
          'semver: MAJOR.MINOR.PATCH; `^` allows minor+patch, `~` allows patch',
          '`npm ci` for CI and Docker, `npm install` for development',
          '`"type": "module"`, `engines` and `scripts` are the fields that matter day to day',
          'Audit dependencies; never commit node_modules or .env',
        ] },
      ],
    },
    // =====================================================================
    {
      id: 'express-fundamentals', title: 'Express fundamentals', minutes: 25, part: 'Part 2 · Tooling & Express',
      summary: 'Routing, the middleware chain, built-in parsers, error handling and the Express 5 changes.',
      blocks: [
        { t: 'h', text: 'Why Express' },
        { t: 'p', text: "Express is a minimal web framework on top of `http`. It gives you three things: **routing** (match method + URL), **middleware** (functions in a pipeline) and a nicer `req`/`res` (`res.json`, `res.status`, `req.params`). Everything else (auth, validation, DB) you bring yourself. Express **5** is now the default on npm (`npm i express`), so this lecture uses its rules." },
        { t: 'code', lang: 'js', title: 'src/server.js', code: `import express from 'express';

const app = express();
app.use(express.json());                      // parse JSON bodies into req.body

const notes = [{ id: 1, title: 'Learn Node', done: false }];

app.get('/api/notes', (req, res) => {
  res.json(notes);
});

app.get('/api/notes/:id', (req, res) => {
  const note = notes.find((n) => n.id === Number(req.params.id));
  if (!note) return res.status(404).json({ error: 'Note not found' });
  res.json(note);
});

app.post('/api/notes', (req, res) => {
  const note = { id: notes.length + 1, title: req.body.title, done: false };
  notes.push(note);
  res.status(201).json(note);
});

const port = process.env.PORT ?? 3000;
app.listen(port, () => console.log('API on port', port));`, notes: [
          { line: 4, text: 'Without this line req.body is undefined in Express 5' },
          { line: 8, text: 'Handler signature: (req, res). Send exactly one response.' },
          { line: 12, text: ':id is a route parameter - always a string, convert it' },
          { line: 14, text: 'return stops the function; forgetting it causes "headers already sent"' },
          { line: 21, text: '201 Created is the right code for successful POST' },
        ] },
        { t: 'h', text: 'Routing in depth' },
        { t: 'table', title: 'Where the request data lives', head: ['Source', 'Property', 'Example URL / request', 'Value'], rows: [
          ['Path params', '`req.params`', '`/users/42` with route `/users/:id`', '`{ id: "42" }`'],
          ['Query string', '`req.query`', '`/search?q=node&page=2`', '`{ q: "node", page: "2" }`'],
          ['Body', '`req.body`', 'POST JSON `{ "name": "Asha" }`', '`{ name: "Asha" }`'],
          ['Headers', '`req.get("x")` / `req.headers`', 'Authorization: Bearer ...', 'string'],
          ['Cookies', '`req.cookies` (needs cookie-parser)', 'Cookie: sid=abc', 'object'],
        ] },
        { t: 'p', text: "Group related routes with `express.Router()` and mount them under a prefix. Routers are mini-apps with their own middleware." },
        { t: 'code', lang: 'js', title: 'src/routes/notes.routes.js', code: `import { Router } from 'express';

const router = Router();

router.get('/', listNotes);
router.post('/', createNote);

router
  .route('/:id')
  .get(getNote)
  .patch(updateNote)
  .delete(deleteNote);

router.param('id', (req, res, next, id) => {
  if (!/^\\d+$/.test(id)) return res.status(400).json({ error: 'id must be numeric' });
  next();
});

export default router;

// in server.js:  app.use('/api/notes', notesRouter);`, notes: [
          { line: 5, text: 'Paths here are relative to the mount point /api/notes' },
          { line: 8, text: 'route() chains verbs on the same path without repeating it' },
          { line: 15, text: 'router.param runs once whenever :id appears, a good place for validation' },
          { line: 21, text: 'Mounting prefix: GET /api/notes/5 reaches getNote' },
        ] },
        { t: 'callout', kind: 'warn', title: 'Express 5 route-syntax changes', text: "Wildcards must be named: `app.get('/*splat', ...)` instead of `'*'`. Optional segments use braces: `/:file{.:ext}`. Regex characters in path strings are no longer supported. Also: `req.query` is a getter, `res.status()` only accepts valid integer codes, and `app.del()` is removed." },
        { t: 'h', text: 'Middleware: the heart of Express' },
        { t: 'p', text: "Middleware is a function `(req, res, next)`. It can read or change `req`/`res`, end the request by responding, or call `next()` to pass control to the next function. Order of `app.use` and route definitions **is** the execution order." },
        { t: 'diagram', kind: 'flow', title: 'The middleware chain (top to bottom, in registration order)', direction: 'row', steps: [
          { label: 'Request', sub: 'GET /api/notes/5', tone: 'gray' },
          { label: 'logger', sub: 'next()', tone: 'violet' },
          { label: 'cors / helmet', sub: 'next()', tone: 'violet' },
          { label: 'express.json()', sub: 'fills req.body', tone: 'violet' },
          { label: 'auth', sub: 'no token? respond 401 and stop', tone: 'amber' },
          { label: 'route handler', sub: 'res.json(...)', tone: 'green' },
          { label: 'Response', tone: 'cyan' },
        ], edges: ['', '', '', 'authorized', '', ''] },
        { t: 'diagram', kind: 'seq', title: 'The onion: what runs when', actors: ['Client', 'logger', 'auth', 'handler', 'errorHandler'], messages: [
          { from: 0, to: 1, text: 'GET /notes/5' },
          { from: 1, to: 2, text: 'next()' },
          { from: 2, to: 3, text: 'next() (token OK)' },
          { from: 3, to: 4, text: 'throw / next(err)' },
          { from: 4, to: 0, text: '500 JSON error', dashed: true },
        ] },
        { t: 'code', lang: 'js', title: 'middleware.js', code: `// 1. Application-level: runs for every request
app.use((req, res, next) => {
  const start = performance.now();
  res.on('finish', () => {
    const ms = (performance.now() - start).toFixed(1);
    console.log(req.method, req.originalUrl, res.statusCode, ms + 'ms');
  });
  next();
});

// 2. Route-level: only protects what you attach it to
function requireAuth(req, res, next) {
  const token = req.get('authorization')?.replace('Bearer ', '');
  if (!token) return res.status(401).json({ error: 'Login required' });
  req.user = verifyToken(token);   // attach data for later handlers
  next();
}
app.get('/api/me', requireAuth, (req, res) => res.json(req.user));

// 3. Path-scoped
app.use('/admin', requireAuth, requireAdmin, adminRouter);`, notes: [
          { line: 4, text: "The 'finish' event fires when the response is sent - measure total time here" },
          { line: 9, text: 'Forgetting next() makes the request hang until the client times out' },
          { line: 14, text: 'Either respond OR call next(): never both' },
          { line: 15, text: 'req.user is how middleware passes data forward' },
          { line: 18, text: 'Multiple middleware can be listed before the final handler' },
        ] },
        { t: 'table', title: 'Middleware you will use in almost every project', head: ['Package / built-in', 'What for'], rows: [
          ['`express.json()` / `express.urlencoded({ extended: true })`', 'Parse JSON and HTML form bodies'],
          ['`express.static("public")`', 'Serve static files'],
          ['`cors`', 'Allow browser calls from another origin'],
          ['`helmet`', 'Sets security headers (HSTS, X-Content-Type-Options, ...)'],
          ['`compression`', 'gzip responses (often better done by nginx/CDN)'],
          ['`express-rate-limit`', 'Throttle abusive clients'],
          ['`morgan` / `pino-http`', 'Request logging'],
          ['`multer`', 'multipart file uploads'],
          ['`cookie-parser`', 'Parse cookies into req.cookies'],
        ] },
        { t: 'quiz', q: 'A middleware neither calls next() nor sends a response. What happens?', options: ['Express skips to the next one', 'The request hangs until the client times out', 'Express returns 500', 'Express returns 404'], answer: 1, why: 'Express has no timeout of its own; control only moves on via next() or a response. Always do one or the other.' },
        { t: 'h', text: 'Error handling' },
        { t: 'p', text: "An error-handling middleware has **four** arguments: `(err, req, res, next)`. Express identifies it by that arity. It must be registered **after** all routes. In Express 4, async handlers that throw were not caught (you needed `next(err)` or a wrapper). In **Express 5**, a rejected promise or thrown error in an async handler is passed to the error handler automatically." },
        { t: 'code', lang: 'js', title: 'errors.js', code: `export class AppError extends Error {
  constructor(status, message, details) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

// controllers can just throw
app.get('/api/notes/:id', async (req, res) => {
  const note = await findNote(req.params.id);       // rejects -> goes to error handler
  if (!note) throw new AppError(404, 'Note not found');
  res.json(note);
});

// 404 for anything unmatched (after all routes)
app.use((req, res) => res.status(404).json({ error: 'Route not found' }));

// central error handler (must be LAST and have 4 params)
app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);            // too late to send JSON
  const status = err.status ?? 500;
  if (status >= 500) console.error(err);            // log real bugs with stack
  res.status(status).json({
    error: status >= 500 ? 'Internal server error' : err.message,
    ...(err.details && { details: err.details }),
  });
});`, notes: [
          { line: 1, text: 'A tiny custom error class carries the HTTP status' },
          { line: 11, text: 'Express 5: async errors flow to the error handler without try/catch' },
          { line: 16, text: 'Catch-all 404 handler sits after the routes' },
          { line: 19, text: 'The 4-parameter signature is what makes it an error handler' },
          { line: 20, text: 'If headers already went out, delegate to default handler' },
          { line: 23, text: 'Never leak stack traces or DB messages to clients on 5xx' },
        ] },
        { t: 'callout', kind: 'mistake', title: 'Express 4 projects', text: "If you maintain Express 4 code, `async` handlers that throw crash the request silently (or the process). Wrap them (`const wrap = (fn) => (req, res, next) => fn(req, res, next).catch(next)`) or use the `express-async-errors` package. In Express 5 this wrapper is unnecessary." },
        { t: 'h', text: 'Request lifecycle end to end' },
        { t: 'diagram', kind: 'flow', title: 'What happens when a user calls POST /api/notes', direction: 'col', steps: [
          { label: 'TCP + HTTP parsed', sub: 'llhttp builds req / res objects', tone: 'gray' },
          { label: 'Global middleware', sub: 'logger, helmet, cors, json body parser', tone: 'violet' },
          { label: 'Router match', sub: 'method + path to the right handler', tone: 'cyan' },
          { label: 'Route middleware', sub: 'auth, validation (zod)', tone: 'amber' },
          { label: 'Controller then service then DB', sub: 'business logic, await db.query', tone: 'green' },
          { label: 'res.status(201).json(...)', sub: 'serialize and send', tone: 'pink' },
        ], edges: ['', '', '', '', ''] },
        { t: 'hand', text: "Status codes yaad rakho: 200 OK, 201 Created, 204 No Content, 400 Bad Request, 401 Unauthenticated, 403 Forbidden, 404 Not Found, 409 Conflict, 422 Unprocessable, 429 Too Many Requests, 500 Server Error.", tone: 'green' },
        { t: 'qa', items: [
          { q: 'What is middleware in Express?', a: "A function with access to req, res and next. It runs in the order registered; it can modify the request/response, end the cycle, or call next(). Examples: logging, auth, body parsing, CORS." },
          { q: 'How does Express recognise an error-handling middleware?', a: "By having exactly four parameters (err, req, res, next). It must be registered after the routes it should handle errors for." },
          { q: 'Difference between app.use and app.get?', a: "`app.use(path, fn)` matches any HTTP method and any path starting with the prefix. `app.get(path, fn)` matches only GET and the full path pattern." },
          { q: 'put vs patch?', a: "PUT replaces the whole resource (idempotent), PATCH changes only the supplied fields. Both are idempotent when designed properly; POST is not." },
        ] },
        { t: 'keypoints', items: [
          'Express = routing + middleware + friendlier req/res over `http`',
          'Order of registration is order of execution; every middleware must respond or call `next()`',
          'req.params (path), req.query (?x=1), req.body (needs `express.json()`)',
          'Use `Router` to split routes; mount with `app.use(prefix, router)`',
          'Error handler has 4 args and goes last; Express 5 forwards async errors automatically',
          'Use correct status codes; never expose stack traces in production',
        ] },
      ],
    },
    // =====================================================================
    {
      id: 'structure-config-validation', title: 'Project structure, config and validation', minutes: 20, part: 'Part 3 · Building Real APIs',
      summary: 'Routes, controllers, services, env config and zod validation: how a clean Node API is laid out.',
      blocks: [
        { t: 'h', text: 'From one file to layers' },
        { t: 'p', text: "Tutorials keep everything in `server.js`. Real projects split responsibilities so each file has one reason to change. The most common beginner-friendly layout is **routes, controllers, services**, plus a data-access layer." },
        { t: 'diagram', kind: 'tree', title: 'A sensible folder structure', root: { label: 'notes-api/', children: [
          { label: 'src/', children: [
            { label: 'server.js', sub: 'listen + graceful shutdown' },
            { label: 'app.js', sub: 'build the express app (testable)' },
            { label: 'config/env.js', sub: 'validated environment' },
            { label: 'routes/', sub: 'URL to controller mapping' },
            { label: 'controllers/', sub: 'HTTP in/out: parse, call, respond' },
            { label: 'services/', sub: 'business rules, no req/res' },
            { label: 'repositories/ or db/', sub: 'SQL / ORM queries' },
            { label: 'middleware/', sub: 'auth, validate, errorHandler' },
          ] },
          { label: 'test/' },
          { label: '.env  .env.example  package.json', sub: '.env is git-ignored' },
        ] } },
        { t: 'diagram', kind: 'flow', title: 'Who does what', direction: 'row', steps: [
          { label: 'Route', sub: 'path + middleware list', tone: 'violet' },
          { label: 'Controller', sub: 'reads req, calls service, sends res', tone: 'cyan' },
          { label: 'Service', sub: 'rules: "email must be unique"', tone: 'amber' },
          { label: 'Repository', sub: 'talks to Postgres', tone: 'green' },
        ], edges: ['calls', 'calls', 'queries'] },
        { t: 'analogy', title: 'Real life me aise samjho', text: "Restaurant: **route** = menu card (kaunsi dish kahan milti hai), **controller** = waiter (order leta hai, dish lata hai), **service** = chef (asli recipe/rules), **repository** = storeroom (saman nikalna). Waiter ko recipe nahi aani chahiye, aur chef ko customer se baat nahi karni chahiye." },
        { t: 'code', lang: 'js', title: 'app.js vs server.js', code: `// src/app.js  - builds the app, does NOT listen
import express from 'express';
import notesRouter from './routes/notes.routes.js';
import { errorHandler, notFound } from './middleware/errors.js';

export function createApp() {
  const app = express();
  app.use(express.json({ limit: '100kb' }));
  app.get('/health', (req, res) => res.json({ status: 'ok' }));
  app.use('/api/notes', notesRouter);
  app.use(notFound);
  app.use(errorHandler);
  return app;
}

// src/server.js - the only file that opens a port
import { createApp } from './app.js';
import { env } from './config/env.js';

const server = createApp().listen(env.PORT, () => console.log('listening on', env.PORT));

process.on('SIGTERM', () => server.close(() => process.exit(0)));`, notes: [
          { line: 6, text: 'A factory function lets tests create a fresh app per test file' },
          { line: 7, text: 'Limit body size: default is 100kb, make it explicit' },
          { line: 8, text: 'A /health endpoint is needed by load balancers and Kubernetes' },
          { line: 19, text: 'Only server.js knows about ports, so supertest can use the app without a real port' },
          { line: 21, text: 'Stop accepting connections and finish in-flight requests on deploys' },
        ] },
        { t: 'code', lang: 'js', title: 'controller + service split', code: `// controllers/notes.controller.js
import * as notesService from '../services/notes.service.js';

export async function createNote(req, res) {
  const note = await notesService.create(req.user.id, req.body); // body already validated
  res.status(201).json(note);
}

// services/notes.service.js
import * as notesRepo from '../repositories/notes.repo.js';
import { AppError } from '../middleware/errors.js';

export async function create(userId, data) {
  const count = await notesRepo.countByUser(userId);
  if (count >= 100) throw new AppError(409, 'Note limit reached');   // business rule
  return notesRepo.insert({ userId, ...data });
}`, notes: [
          { line: 5, text: 'Controller is thin: no business logic, no SQL' },
          { line: 14, text: 'Services know nothing about req/res, so they are easy to unit-test and reuse (CLI, queue worker)' },
        ] },
        { t: 'h', text: 'Configuration and environment variables' },
        { t: 'p', text: "The **12-factor** rule: config that changes between environments (ports, DB URLs, API keys) lives in **environment variables**, not in code. Read them via `process.env`; every value is a **string** (or undefined)." },
        { t: 'codetabs', tabs: [
          { label: '.env', lang: 'bash', code: `PORT=4000
NODE_ENV=development
DATABASE_URL=postgres://postgres:secret@localhost:5432/notes
JWT_SECRET=change-me-to-a-long-random-string
LOG_LEVEL=debug` },
          { label: 'Loading', lang: 'js', code: `// Node 20.6+: no library needed
//   node --env-file=.env src/server.js
//
// Node 21.7 / 20.12+: inside code
process.loadEnvFile();          // reads ./.env

// Older setups: npm i dotenv  then  import 'dotenv/config';
console.log(process.env.PORT);  // '4000'  (a string!)` },
        ] },
        { t: 'callout', kind: 'mistake', title: 'Secrets in git', text: "Committing `.env` (or a key hard-coded in code) is how AWS bills of lakhs happen. Bots scan GitHub within minutes. Commit a `.env.example` with fake values, git-ignore the real file, and rotate any secret that ever leaked, deleting the commit is not enough." },
        { t: 'h', text: 'Validate everything that crosses a boundary with zod' },
        { t: 'p', text: "TypeScript types vanish at runtime and `req.body` can be anything the internet sends. **zod** is a schema library that validates data at runtime *and* gives you the parsed result. Use it for the environment, request bodies, query strings and external API responses." },
        { t: 'code', lang: 'js', title: 'config/env.js', code: `import { z } from 'zod';

const schema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().positive().default(3000),
  DATABASE_URL: z.string().url(),
  JWT_SECRET: z.string().min(32, 'use at least 32 characters'),
  LOG_LEVEL: z.enum(['debug', 'info', 'warn', 'error']).default('info'),
});

const result = schema.safeParse(process.env);
if (!result.success) {
  console.error('Invalid environment:');
  for (const issue of result.error.issues) {
    console.error(' -', issue.path.join('.'), issue.message);
  }
  process.exit(1);               // fail fast at boot, not at 3 AM
}

export const env = result.data;`, notes: [
          { line: 5, text: 'coerce converts the string "4000" to the number 4000' },
          { line: 7, text: 'Custom message for a failed rule' },
          { line: 11, text: 'safeParse never throws; it returns { success, data | error }' },
          { line: 17, text: 'Crashing early with a clear message beats mysterious undefined later' },
        ] },
        { t: 'code', lang: 'js', title: 'middleware/validate.js and usage', code: `import { z } from 'zod';

export const validate = (schemas) => (req, res, next) => {
  for (const key of ['body', 'query', 'params']) {
    if (!schemas[key]) continue;
    const parsed = schemas[key].safeParse(req[key]);
    if (!parsed.success) {
      return res.status(400).json({
        error: 'Validation failed',
        details: parsed.error.issues.map((i) => ({ field: i.path.join('.'), message: i.message })),
      });
    }
    // Express 5: req.query is a getter, so store parsed data on a new property
    req.valid = { ...req.valid, [key]: parsed.data };
  }
  next();
};

// ---- usage ----
const createNoteBody = z.object({
  title: z.string().trim().min(1).max(120),
  tags: z.array(z.string()).max(5).default([]),
  email: z.string().email().optional(),
});

router.post('/', validate({ body: createNoteBody }), async (req, res) => {
  const note = await notesService.create(req.user.id, req.valid.body);
  res.status(201).json(note);
});`, notes: [
          { line: 3, text: 'A middleware factory: takes schemas, returns (req,res,next)' },
          { line: 6, text: 'zod strips unknown keys by default, a free defence against mass assignment' },
          { line: 14, text: 'Never assign to req.query in Express 5; keep parsed values elsewhere' },
          { line: 24, text: 'trim() then min(1) rejects blank-looking titles' },
          { line: 29, text: 'Handler can trust req.valid.body: shape and types are guaranteed' },
        ] },
        { t: 'quiz', q: 'Why validate `process.env` at startup instead of reading it ad hoc?', options: ['It makes Node faster', 'process.env values are strings and may be missing; failing fast gives clear errors and typed values', 'zod encrypts secrets', 'Node requires it'], answer: 1, why: 'Environment variables are untyped strings. A schema converts and checks them once, so the rest of the code can rely on correct values.' },
        { t: 'hand', text: "Rule of thumb: validate at the edge (HTTP, env, queue messages), trust inside. Har function me dobara validate karne ki zaroorat nahi.", tone: 'violet' },
        { t: 'qa', items: [
          { q: 'Why split controller and service?', a: "Separation of concerns. Controllers deal with HTTP (parse, status codes), services hold business logic independent of transport. This makes logic testable without HTTP and reusable from jobs or CLIs." },
          { q: 'Why separate app.js and server.js?', a: "So tests can import the app and make requests (supertest) without binding a port, and so the listening/shutdown logic stays in one place." },
          { q: 'Should NODE_ENV be used for configuration switches?', a: "Only for broad mode (development/test/production). Libraries like Express change behaviour (caching, error detail) on `production`. Specific settings should be their own variables." },
        ] },
        { t: 'keypoints', items: [
          'Layers: route, controller (HTTP), service (rules), repository (DB)',
          'Split `createApp()` from `listen()` for testability and clean shutdown',
          'Config via env vars; load with `--env-file`; commit `.env.example`, never `.env`',
          'Validate env at boot and request data at the edge with zod; `safeParse` + friendly 400s',
          'process.env values are always strings: coerce them',
        ] },
      ],
    },
    // =====================================================================
    {
      id: 'postgres-with-node', title: 'Working with PostgreSQL', minutes: 20, part: 'Part 3 · Building Real APIs',
      summary: 'The pg driver, connection pools, parameterised queries, transactions, and when an ORM helps.',
      blocks: [
        { t: 'h', text: 'Three ways to talk to Postgres' },
        { t: 'table', title: 'Driver vs query builder vs ORM', head: ['Level', 'Examples', 'You write', 'Good for'], rows: [
          ['Driver', '`pg` (node-postgres), `postgres`', 'Raw SQL strings', 'Learning, full control, performance-critical queries'],
          ['Query builder', 'Knex, Kysely', 'JS chain that produces SQL', 'Dynamic filters, type safety (Kysely)'],
          ['ORM', 'Prisma, Drizzle, Sequelize, TypeORM', 'Models / schema DSL', 'CRUD speed, migrations, type-safe results'],
        ] },
        { t: 'p', text: "Start with the `pg` driver so you understand what happens under every ORM. ORMs still send SQL to a connection pool; they just write it for you." },
        { t: 'h', text: 'Connection pool: never open a connection per request' },
        { t: 'p', text: "Opening a Postgres connection costs a TCP handshake, auth and a forked server process. A `Pool` keeps a handful of connections open and lends them out. Create **one pool per process** and share it." },
        { t: 'diagram', kind: 'graph', title: 'Pool between Node and Postgres', nodes: [
          { id: 'r1', label: 'Request A', x: 8, y: 15 }, { id: 'r2', label: 'Request B', x: 8, y: 40 },
          { id: 'r3', label: 'Request C', x: 8, y: 65 }, { id: 'r4', label: 'Request D (waits)', x: 8, y: 88, tone: 'amber' },
          { id: 'pool', label: 'pg.Pool (max 10)', x: 50, y: 50, tone: 'violet' },
          { id: 'db', label: 'PostgreSQL', x: 90, y: 50, tone: 'green' },
        ], edges: [
          { from: 'r1', to: 'pool', directed: true }, { from: 'r2', to: 'pool', directed: true },
          { from: 'r3', to: 'pool', directed: true }, { from: 'r4', to: 'pool', label: 'queued', directed: true },
          { from: 'pool', to: 'db', label: 'reused connections', directed: true },
        ] },
        { t: 'code', lang: 'js', title: 'db/pool.js', code: `import pg from 'pg';
import { env } from '../config/env.js';

export const pool = new pg.Pool({
  connectionString: env.DATABASE_URL,
  max: 10,
  idleTimeoutMillis: 30_000,
  connectionTimeoutMillis: 5_000,
});

pool.on('error', (err) => {
  console.error('Idle client error', err.message);   // do not let this crash the app
});

export const query = (text, params) => pool.query(text, params);`, notes: [
          { line: 6, text: 'max connections per process. Postgres defaults to 100 total, so max x instances must stay below it' },
          { line: 8, text: 'Fail with an error instead of waiting forever for a free connection' },
          { line: 11, text: 'Without this listener an error on an idle client can crash the process' },
        ] },
        { t: 'h', text: 'Parameterised queries: the SQL injection shield' },
        { t: 'compare', left: { title: 'Never do this', tone: 'bad', lang: 'js', code: `// attacker sends  email = "' OR '1'='1"
const sql = "SELECT * FROM users WHERE email = '" + email + "'";
await pool.query(sql);` }, right: { title: 'Always do this', tone: 'good', lang: 'js', code: `await pool.query(
  'SELECT * FROM users WHERE email = $1',
  [email],
);` } },
        { t: 'p', text: "With `$1, $2` placeholders the SQL text and values travel separately; the database never treats user input as code. Placeholders work for **values** only, not for table or column names (whitelist those yourself)." },
        { t: 'code', lang: 'js', title: 'repositories/notes.repo.js', code: `import { query } from '../db/pool.js';

export async function insert({ userId, title, tags }) {
  const { rows } = await query(
    \`INSERT INTO notes (user_id, title, tags)
     VALUES ($1, $2, $3)
     RETURNING id, title, tags, created_at\`,
    [userId, title, tags],
  );
  return rows[0];
}

export async function findPage(userId, { limit, offset }) {
  const { rows } = await query(
    \`SELECT id, title, created_at
       FROM notes
      WHERE user_id = $1
      ORDER BY created_at DESC
      LIMIT $2 OFFSET $3\`,
    [userId, limit, offset],
  );
  return rows;
}

export async function remove(userId, id) {
  const { rowCount } = await query('DELETE FROM notes WHERE id = $1 AND user_id = $2', [id, userId]);
  return rowCount === 1;
}`, notes: [
          { line: 5, text: 'Template literal only for multi-line SQL; values still go in the params array' },
          { line: 7, text: 'RETURNING gives you the inserted row without a second query' },
          { line: 9, text: 'pg returns { rows, rowCount, fields }; destructure what you need' },
          { line: 24, text: 'Check ownership in the WHERE clause: authorisation lives in the query' },
        ] },
        { t: 'callout', kind: 'tip', title: 'Types gotcha', text: "`BIGINT` and `NUMERIC` come back as **strings** (JS numbers cannot hold 64-bit ints safely). `TIMESTAMPTZ` becomes a JS `Date`. `COUNT(*)` is a bigint, so you get `'42'`: cast with `::int` in SQL or `Number()` in JS." },
        { t: 'h', text: 'Transactions: all or nothing' },
        { t: 'p', text: "Pool queries may use different connections each time, so a transaction needs **one dedicated client** checked out of the pool. Always release it in `finally`." },
        { t: 'code', lang: 'js', title: 'transfer-credits.js', code: `import { pool } from './db/pool.js';

export async function transferCredits(fromId, toId, amount) {
  const client = await pool.connect();             // dedicated connection
  try {
    await client.query('BEGIN');
    const { rows } = await client.query(
      'UPDATE accounts SET credits = credits - $1 WHERE id = $2 AND credits >= $1 RETURNING credits',
      [amount, fromId],
    );
    if (rows.length === 0) throw new Error('Insufficient credits');
    await client.query('UPDATE accounts SET credits = credits + $1 WHERE id = $2', [amount, toId]);
    await client.query('COMMIT');
  } catch (err) {
    await client.query('ROLLBACK');                // undo partial work
    throw err;
  } finally {
    client.release();                              // ALWAYS give it back
  }
}`, notes: [
          { line: 4, text: 'pool.connect() checks out one client for the whole transaction' },
          { line: 8, text: 'The check credits >= $1 inside the UPDATE avoids a read-then-write race' },
          { line: 16, text: 'Any failure rolls back both updates' },
          { line: 19, text: 'Forgetting release() leaks connections until the pool is exhausted and the app freezes' },
        ] },
        { t: 'h', text: 'Migrations and ORMs' },
        { t: 'p', text: "Schema changes should be **versioned files** applied in order (migrations), never manual edits in production. Tools: `node-pg-migrate`, Knex migrations, Prisma Migrate, Drizzle Kit. An ORM adds models and typed results; the trade-off is hidden SQL, so learn to read the queries it generates (N+1 problems are the classic trap)." },
        { t: 'codetabs', tabs: [
          { label: 'Prisma', lang: 'js', code: `// schema.prisma defines models; migrate with: npx prisma migrate dev
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

const notes = await prisma.note.findMany({
  where: { userId, title: { contains: 'node', mode: 'insensitive' } },
  orderBy: { createdAt: 'desc' },
  take: 20,
});` },
          { label: 'Drizzle', lang: 'js', code: `import { drizzle } from 'drizzle-orm/node-postgres';
import { and, desc, eq, ilike } from 'drizzle-orm';
import { notes } from './schema.js';

const db = drizzle(process.env.DATABASE_URL);
const rows = await db.select().from(notes)
  .where(and(eq(notes.userId, userId), ilike(notes.title, '%node%')))
  .orderBy(desc(notes.createdAt))
  .limit(20);` },
          { label: 'Raw pg', lang: 'js', code: `const { rows } = await pool.query(
  \`SELECT * FROM notes
    WHERE user_id = $1 AND title ILIKE $2
    ORDER BY created_at DESC LIMIT 20\`,
  [userId, '%node%'],
);` },
        ] },
        { t: 'hand', text: "Interview tip: 'ORM vs raw SQL?' ka answer 'dono, situation ke hisaab se' hota hai. ORM for 90% CRUD, raw SQL for reports and tuned queries. Trade-offs batao, side mat lo.", tone: 'amber' },
        { t: 'quiz', q: 'Your API hangs under load and logs show no errors. Pool max is 10. A likely cause?', options: ['Postgres is down', 'A code path calls pool.connect() and never calls client.release()', 'SELECT queries are too fast', 'Missing semicolons'], answer: 1, why: 'Leaked clients are never returned, so after 10 leaks every new query waits forever for a free connection.' },
        { t: 'qa', items: [
          { q: 'Why use a connection pool?', a: "Creating connections is expensive. A pool reuses a bounded number of them, which cuts latency and protects the database from connection storms. Requests beyond the limit queue instead of overloading Postgres." },
          { q: 'How do you prevent SQL injection?', a: "Use parameterised queries ($1, $2) or an ORM/query builder that does so; never concatenate user input. Whitelist dynamic identifiers like column names for ORDER BY. Add least-privilege DB users." },
          { q: 'What is the N+1 query problem?', a: "Running one query for a list, then one more per item (e.g. fetching each note's author in a loop). Fix with a JOIN, `WHERE id = ANY($1)` batching, or ORM eager loading (`include`)." },
        ] },
        { t: 'keypoints', items: [
          'One shared `pg.Pool` per process; size it so instances x max < DB limit',
          'Always parameterise: `$1` placeholders for values, whitelist identifiers',
          'Transactions need `pool.connect()` + BEGIN/COMMIT/ROLLBACK + `release()` in finally',
          'bigint/numeric arrive as strings; timestamptz arrives as Date',
          'Migrations are versioned files; ORMs trade control for speed of development',
        ] },
      ],
    },
    // =====================================================================
    {
      id: 'async-concurrency-logging', title: 'Async patterns, parallelism, logging and debugging', minutes: 24, part: 'Part 4 · Production Skills',
      summary: 'Promise patterns, worker threads vs cluster vs child processes, structured logging and the debugger.',
      blocks: [
        { t: 'h', text: 'Async patterns you need to know cold' },
        { t: 'p', text: "Node's history went callbacks, then promises, then async/await. Under async/await it is still promises; `await` just pauses *that function* and lets the event loop do other work. The biggest practical mistake is awaiting things one after another when they could run together." },
        { t: 'codetabs', tabs: [
          { label: 'Sequential (slow)', lang: 'js', code: `const user = await getUser(id);          // 120 ms
const orders = await getOrders(id);      // 150 ms
const prefs = await getPrefs(id);        // 80 ms
// total ~350 ms`, notes: [{ line: 2, text: 'These three do not depend on each other, yet they queue up' }] },
          { label: 'Parallel', lang: 'js', code: `const [user, orders, prefs] = await Promise.all([
  getUser(id),
  getOrders(id),
  getPrefs(id),
]);
// total ~150 ms (the slowest)`, notes: [{ line: 1, text: 'Promise.all rejects as soon as ONE fails' }] },
          { label: 'Tolerate failure', lang: 'js', code: `const results = await Promise.allSettled([getUser(id), getOrders(id)]);
for (const r of results) {
  if (r.status === 'fulfilled') use(r.value);
  else console.warn('partial failure:', r.reason.message);
}` },
        ] },
        { t: 'table', title: 'Promise combinators', head: ['Method', 'Resolves when', 'Rejects when'], rows: [
          ['`Promise.all`', 'all fulfil (array of values)', 'any rejects (first rejection)'],
          ['`Promise.allSettled`', 'all finish, never rejects', 'never'],
          ['`Promise.race`', 'first settles (either way)', 'first settles with rejection'],
          ['`Promise.any`', 'first **fulfils**', 'all reject (AggregateError)'],
          ['`Promise.withResolvers()`', 'Node 22+: returns { promise, resolve, reject }', '-'],
        ] },
        { t: 'callout', kind: 'mistake', title: 'forEach does not await', text: "`items.forEach(async (i) => await save(i))` fires everything and returns immediately; errors become unhandled rejections. Use `for (const i of items) await save(i)` for sequential, `await Promise.all(items.map(save))` for parallel (watch out for 10 000 items: batch them or use `p-limit`)." },
        { t: 'code', lang: 'js', title: 'timeout + retry helper', code: `import { setTimeout as sleep } from 'node:timers/promises';

export async function fetchJson(url, { retries = 3, timeoutMs = 4000 } = {}) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(timeoutMs) });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return await res.json();
    } catch (err) {
      if (attempt === retries) throw err;
      await sleep(2 ** attempt * 100);        // exponential backoff: 200, 400, ...
    }
  }
}`, notes: [
          { line: 6, text: 'AbortSignal.timeout cancels the request; without it fetch can hang for minutes' },
          { line: 7, text: 'fetch does NOT reject on 404/500, so check res.ok yourself' },
          { line: 12, text: 'Back off between retries so you do not hammer a struggling service' },
        ] },
        { t: 'h', text: 'Unhandled errors and graceful shutdown' },
        { t: 'p', text: "Since Node 15 an **unhandled promise rejection** crashes the process (exit code 1). That is intentional: after an unknown error, state may be corrupt. Log it and let the process manager (PM2, systemd, Kubernetes) restart you, but first finish in-flight work." },
        { t: 'code', lang: 'js', title: 'shutdown.js', code: `const server = app.listen(port);

process.on('unhandledRejection', (reason) => {
  logger.fatal({ err: reason }, 'unhandledRejection');
  shutdown(1);
});
process.on('uncaughtException', (err) => {
  logger.fatal({ err }, 'uncaughtException');
  shutdown(1);
});
process.on('SIGTERM', () => shutdown(0));   // sent by Docker/K8s on deploy
process.on('SIGINT', () => shutdown(0));    // Ctrl+C

function shutdown(code) {
  server.close(async () => {                // stop new connections, wait for current ones
    await pool.end();                       // close DB pool
    process.exit(code);
  });
  setTimeout(() => process.exit(code || 1), 10_000).unref();  // hard stop after 10s
}`, notes: [
          { line: 10, text: 'SIGTERM is how orchestrators politely ask you to stop' },
          { line: 13, text: 'server.close stops accepting and waits for existing requests' },
          { line: 18, text: 'Safety net so a stuck connection cannot block deploys forever; unref lets the process exit earlier if possible' },
        ] },
        { t: 'h', text: 'Using more than one core' },
        { t: 'p', text: "One Node process uses one CPU core for JS. A 8-core server running one process wastes 7 cores. Three tools exist and interviewers love to compare them." },
        { t: 'table', title: 'worker_threads vs cluster vs child_process', head: ['', '`worker_threads`', '`cluster`', '`child_process`'], rows: [
          ['What it is', 'Threads in the same process, each with own V8 isolate + event loop', 'Multiple Node processes sharing one server port', 'Spawn any program (Node, python, ffmpeg)'],
          ['Memory', 'Separate heaps; can share `SharedArrayBuffer` / transfer ArrayBuffers', 'Fully separate', 'Fully separate'],
          ['Communication', '`postMessage`, shared memory', 'IPC messages', 'stdio, IPC'],
          ['Best for', '**CPU-bound** JS: image resize, parsing, hashing', 'Scaling an HTTP server across cores', 'Running external tools'],
          ['Typical modern choice', 'Worker pool (e.g. `piscina`)', 'PM2 cluster mode or one container per core', 'Calling ffmpeg, git, scripts'],
        ] },
        { t: 'diagram', kind: 'graph', title: 'Cluster: one port, many processes', nodes: [
          { id: 'c', label: 'Clients', x: 8, y: 50 },
          { id: 'p', label: 'Primary process', sub: 'forks workers', x: 40, y: 50, tone: 'violet' },
          { id: 'w1', label: 'Worker 1', x: 78, y: 15, tone: 'green' },
          { id: 'w2', label: 'Worker 2', x: 78, y: 50, tone: 'green' },
          { id: 'w3', label: 'Worker 3', x: 78, y: 85, tone: 'green' },
        ], edges: [
          { from: 'c', to: 'p', label: ':3000', directed: true },
          { from: 'p', to: 'w1', label: 'round robin', directed: true },
          { from: 'p', to: 'w2', directed: true },
          { from: 'p', to: 'w3', directed: true },
        ] },
        { t: 'code', lang: 'js', title: 'worker_threads: hashing off the main thread', code: `// main.js
import { Worker } from 'node:worker_threads';

export function hashInWorker(password) {
  return new Promise((resolve, reject) => {
    const worker = new Worker(new URL('./hash.worker.js', import.meta.url), {
      workerData: { password },
    });
    worker.once('message', resolve);
    worker.once('error', reject);
    worker.once('exit', (code) => code !== 0 && reject(new Error('worker exit ' + code)));
  });
}

// hash.worker.js
import { parentPort, workerData } from 'node:worker_threads';
import { scryptSync, randomBytes } from 'node:crypto';

const salt = randomBytes(16);
const hash = scryptSync(workerData.password, salt, 64);   // heavy, but we are on a worker thread
parentPort.postMessage(salt.toString('hex') + ':' + hash.toString('hex'));`, notes: [
          { line: 6, text: 'Each Worker boots a fresh V8 isolate: pool them instead of creating one per request' },
          { line: 7, text: 'workerData is copied to the worker (structured clone)' },
          { line: 10, text: 'Always handle error AND exit' },
          { line: 20, text: 'Sending the result back with postMessage ends the job' },
        ] },
        { t: 'hand', text: "Cluster = process-level copies, memory share nahi hoti. In-memory sessions/cache cluster me kaam nahi karenge: Redis jaisa shared store use karo. Containers me aajkal log 'ek container = ek process' chalate hain aur orchestrator scale karta hai.", tone: 'pink' },
        { t: 'quiz', q: 'You need to resize 200 uploaded images per minute on an Express server. Best fit?', options: ['Resize inside the route with a sync loop', 'worker_threads (or a queue + worker) with sharp', 'cluster only', 'setTimeout 0'], answer: 1, why: 'Image processing is CPU-bound. Do it off the main thread via a worker pool or a background job; cluster alone just spreads the blocking across processes.' },
        { t: 'h', text: 'Logging that helps at 3 AM' },
        { t: 'p', text: "`console.log` is fine for learning. In production you want **structured logs** (JSON, one object per line) with levels and a **request id**, so tools like Loki, Datadog or CloudWatch can filter them. **pino** is the fast, popular choice; winston is the other common one." },
        { t: 'code', lang: 'js', title: 'logger.js', code: `import pino from 'pino';
import pinoHttp from 'pino-http';
import { randomUUID } from 'node:crypto';
import { env } from './config/env.js';

export const logger = pino({
  level: env.LOG_LEVEL,
  redact: ['req.headers.authorization', 'req.headers.cookie', '*.password'],
});

export const httpLogger = pinoHttp({
  logger,
  genReqId: (req, res) => {
    const id = req.headers['x-request-id'] ?? randomUUID();
    res.setHeader('x-request-id', id);
    return id;
  },
});

// app.use(httpLogger);
// inside a handler:  req.log.info({ noteId }, 'note created');
// logger.error({ err }, 'payment failed');   // pass err in an object so the stack is kept`, notes: [
          { line: 8, text: 'Redact secrets: tokens and passwords must never reach logs' },
          { line: 14, text: 'A request id ties together every log line from one request' },
          { line: 21, text: 'Context object first, message second: that is the pino convention' },
        ] },
        { t: 'table', title: 'Log levels', head: ['Level', 'Use for'], rows: [
          ['`fatal`', 'Process is about to die'],
          ['`error`', 'Operation failed, needs attention'],
          ['`warn`', 'Odd but handled (retry, deprecated usage)'],
          ['`info`', 'Business events: server started, order placed'],
          ['`debug` / `trace`', 'Details for development; off in production'],
        ] },
        { t: 'h', text: 'Debugging properly' },
        { t: 'steps', items: [
          { title: 'Start with the inspector', text: 'Run `node --inspect src/server.js` (or `--inspect-brk` to pause on first line). Open `chrome://inspect` or use the VS Code "JavaScript Debug Terminal" and set breakpoints.' },
          { title: 'Read the stack top-down', text: 'The first frame that is in YOUR code (not node_modules or node:internal) is usually where to look.' },
          { title: 'Set the right env', text: 'NODE_DEBUG=http,net prints core module internals; `DEBUG=express:*` shows Express route matching for packages using the debug library.' },
          { title: 'Reproduce with a small request', text: 'Use curl, Thunder Client or an HTTP file. Add a log with the request id, not a thousand console.logs.' },
          { title: 'Profile if slow', text: '`node --cpu-prof` writes a .cpuprofile you can open in DevTools; `--heap-prof` for memory; `clinic.js` or `0x` for flame graphs.' },
        ] },
        { t: 'qa', items: [
          { q: 'cluster vs worker_threads?', a: "Cluster forks full processes sharing a server port, mainly to use all cores for an HTTP server; memory is not shared. worker_threads runs JS in threads within one process, ideal for CPU-heavy tasks, and can share memory via SharedArrayBuffer. Neither is needed for I/O-bound waiting." },
          { q: 'What happens on an unhandled promise rejection?', a: "Since Node 15 the default mode is `throw`: it becomes an uncaught exception and terminates the process with exit code 1, unless an `unhandledRejection` handler is registered." },
          { q: 'Why structured logging?', a: "JSON logs are machine-parseable: filter by level, request id or user, aggregate, alert. Plain text strings force fragile regexes. Add redaction to avoid leaking secrets." },
        ] },
        { t: 'keypoints', items: [
          'await in sequence only when there is a dependency; otherwise Promise.all / allSettled',
          'fetch needs a timeout (`AbortSignal.timeout`) and a manual `res.ok` check',
          'Handle SIGTERM: stop accepting, drain, close the DB pool, then exit',
          'CPU work: worker_threads or a queue; scaling across cores: cluster, PM2 or multiple containers',
          'Log JSON with pino, include a request id, redact secrets',
          'Debug with `--inspect`, read stacks top-down, profile with `--cpu-prof`',
        ] },
      ],
    },
    // =====================================================================
    {
      id: 'testing-performance-production', title: 'Testing, performance and production readiness', minutes: 24, part: 'Part 4 · Production Skills',
      summary: 'node:test, vitest, supertest, then caching, compression, security headers, health checks and deployment checklists.',
      blocks: [
        { t: 'h', text: 'Why tests matter for backends' },
        { t: 'p', text: "An API is a contract. Tests are the cheapest way to prove the contract still holds after a refactor. A fresher who shows tests in a GitHub project instantly looks more professional." },
        { t: 'diagram', kind: 'layers', title: 'Test pyramid for a Node API', layers: [
          { label: 'End-to-end', sub: 'real DB + real HTTP, few and slow', tone: 'red' },
          { label: 'Integration (API) tests', sub: 'supertest against createApp() with a test DB', tone: 'amber' },
          { label: 'Unit tests', sub: 'services, utils, validators: many, milliseconds each', tone: 'green' },
        ] },
        { t: 'table', title: 'Test runners', head: ['Tool', 'Strength', 'Notes'], rows: [
          ['`node:test` (built in)', 'Zero dependencies, stable since Node 20', 'Run with `node --test`; has `describe/it`, mocks, `--experimental-test-coverage` in older versions, `--test-coverage` flags in newer'],
          ['`vitest`', 'Fast, Jest-compatible API, watch mode, great with TypeScript/ESM', 'Most popular choice for new projects'],
          ['`jest`', 'Huge ecosystem, older', 'ESM support is clunkier'],
          ['`supertest`', 'Fire HTTP requests at an Express app without listening on a port', 'Works with any runner'],
        ] },
        { t: 'code', lang: 'js', title: 'test/pricing.test.js (unit, node:test)', code: `import { describe, it, mock } from 'node:test';
import assert from 'node:assert/strict';
import { applyDiscount } from '../src/services/pricing.js';

describe('applyDiscount', () => {
  it('takes 10 percent off for coupon SAVE10', () => {
    assert.equal(applyDiscount(1000, 'SAVE10'), 900);
  });

  it('throws on negative price', () => {
    assert.throws(() => applyDiscount(-5, 'SAVE10'), { message: /negative/i });
  });

  it('calls the audit logger once', () => {
    const audit = mock.fn();
    applyDiscount(500, 'SAVE10', { audit });
    assert.equal(audit.mock.callCount(), 1);
  });
});`, notes: [
          { line: 2, text: 'assert/strict makes equal behave like ===' },
          { line: 10, text: 'assert.throws also checks message/class' },
          { line: 14, text: 'mock.fn() is a spy from node:test, no sinon needed' },
        ] },
        { t: 'code', lang: 'js', title: 'test/notes.api.test.js (integration, vitest + supertest)', code: `import { describe, it, expect, beforeAll, afterAll, beforeEach } from 'vitest';
import request from 'supertest';
import { createApp } from '../src/app.js';
import { pool } from '../src/db/pool.js';

const app = createApp();

beforeEach(async () => {
  await pool.query('TRUNCATE notes RESTART IDENTITY CASCADE');   // clean slate per test
});
afterAll(() => pool.end());                                      // let the runner exit

describe('POST /api/notes', () => {
  it('creates a note and returns 201', async () => {
    const res = await request(app)
      .post('/api/notes')
      .set('Authorization', 'Bearer ' + testToken)
      .send({ title: 'Buy milk' })
      .expect(201);

    expect(res.body).toMatchObject({ title: 'Buy milk' });
    expect(res.body.id).toBeDefined();
  });

  it('returns 400 for an empty title', async () => {
    const res = await request(app)
      .post('/api/notes')
      .set('Authorization', 'Bearer ' + testToken)
      .send({ title: '' });

    expect(res.status).toBe(400);
    expect(res.body.details[0].field).toBe('title');
  });

  it('returns 401 without a token', async () => {
    await request(app).post('/api/notes').send({ title: 'x' }).expect(401);
  });
});`, notes: [
          { line: 6, text: 'Possible only because app.js does not call listen()' },
          { line: 9, text: 'Use a separate TEST database, never your dev or prod data' },
          { line: 11, text: 'Close the pool, otherwise the test process hangs' },
          { line: 18, text: 'supertest sets up an ephemeral server for each request' },
          { line: 36, text: 'Test the unhappy paths: validation, auth, not found' },
        ] },
        { t: 'callout', kind: 'tip', title: 'What to mock', text: "Mock things you do not own and that are slow or paid: email providers, payment gateways, third-party APIs (MSW or `nock`). Do **not** mock your own database in integration tests; run a real Postgres (Docker or Testcontainers) so SQL bugs show up." },
        { t: 'quiz', q: 'Why does the test setup import createApp() instead of server.js?', options: ['Faster JavaScript', 'It avoids listening on a fixed port and lets supertest manage requests', 'It disables middleware', 'Required by vitest'], answer: 1, why: 'Splitting app creation from listen() prevents port clashes in parallel tests and keeps tests isolated.' },
        { t: 'h', text: 'Performance: measure first' },
        { t: 'p', text: "Premature optimisation wastes weeks. First **measure** with a load tool (`autocannon`, `k6`, `wrk`) and a profiler, then fix the real bottleneck. In API services that is almost always the database, not Node." },
        { t: 'table', title: 'High-impact optimisations, in the order they usually pay off', head: ['Area', 'What to do'], rows: [
          ['Database', 'Add indexes for WHERE/JOIN/ORDER BY columns, kill N+1, paginate, select only needed columns, use `EXPLAIN ANALYZE`'],
          ['Caching', 'Redis for hot reads with TTL; HTTP caching headers (`Cache-Control`, `ETag`) for public data; invalidate on writes'],
          ['Payloads', 'Compress (gzip/brotli, often at nginx/CDN), paginate lists, avoid huge JSON'],
          ['Event loop', 'No sync I/O, no heavy CPU in handlers, stream big responses'],
          ['Parallelism', '`Promise.all` for independent calls; worker threads or queues for CPU/slow tasks'],
          ['Scaling', 'Multiple instances behind a load balancer; keep the app stateless (sessions in Redis/DB)'],
          ['Node itself', 'Use an LTS version, keep dependencies lean, avoid memory leaks (unbounded Maps, listeners)'],
        ] },
        { t: 'code', lang: 'js', title: 'tiny cache-aside with TTL', code: `const cache = new Map();            // fine for one process; use Redis with several instances

export async function getCached(key, ttlMs, loader) {
  const hit = cache.get(key);
  if (hit && hit.expires > Date.now()) return hit.value;

  const value = await loader();     // cache miss: do the expensive work
  cache.set(key, { value, expires: Date.now() + ttlMs });
  return value;
}

// usage
const top = await getCached('top-notes', 30_000, () => notesRepo.findTrending());`, notes: [
          { line: 1, text: 'In-memory cache is per process and unbounded: add a max size (LRU) in real code' },
          { line: 5, text: 'Cache-aside: check cache, fall back to source, then fill cache' },
        ] },
        { t: 'callout', kind: 'interview', title: 'How do you find a memory leak?', text: "Watch `process.memoryUsage().heapUsed` grow over time, take heap snapshots in Chrome DevTools (`--inspect`) at two moments and compare retained objects. Typical sources: global arrays/Maps that only grow, forgotten event listeners, closures holding large objects, un-cleared timers." },
        { t: 'h', text: 'Production readiness checklist' },
        { t: 'diagram', kind: 'flow', title: 'Path to production', direction: 'row', steps: [
          { label: 'Code + tests', sub: 'CI: lint, test, npm audit', tone: 'violet' },
          { label: 'Build image', sub: 'Docker, npm ci --omit=dev', tone: 'cyan' },
          { label: 'Deploy', sub: 'Render / Railway / AWS / K8s', tone: 'amber' },
          { label: 'Load balancer', sub: 'health check /health', tone: 'pink' },
          { label: 'Observe', sub: 'logs, metrics, alerts', tone: 'green' },
        ], edges: ['green build', 'push', 'route traffic', 'monitor'] },
        { t: 'cards', items: [
          { icon: '🔐', title: 'Security', text: 'helmet, CORS allow-list, rate limiting, validate all input, parameterised SQL, bcrypt/argon2 for passwords, `npm audit`, secrets in env/secret manager.' },
          { icon: '⚙️', title: 'Config', text: 'NODE_ENV=production, env validated at boot, no hard-coded URLs, different values per environment.' },
          { icon: '🩺', title: 'Health', text: '/health (liveness) and /ready (checks DB) endpoints; graceful shutdown on SIGTERM.' },
          { icon: '📈', title: 'Observability', text: 'Structured logs with request ids, metrics (Prometheus), error tracking (Sentry), uptime alerts.' },
          { icon: '🔁', title: 'Resilience', text: 'Timeouts on every outgoing call, retries with backoff, process manager or orchestrator restarts, DB pool limits.' },
          { icon: '🧱', title: 'Behind a proxy', text: 'Run behind nginx/ALB; set `app.set("trust proxy", 1)` so req.ip and secure cookies work; terminate TLS at the proxy.' },
        ] },
        { t: 'code', lang: 'dockerfile', title: 'Dockerfile (minimal, production)', code: `FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY package*.json ./
RUN npm ci --omit=dev
COPY src ./src
USER node
EXPOSE 3000
CMD ["node", "src/server.js"]`, notes: [
          { line: 5, text: 'Reproducible install without dev dependencies' },
          { line: 6, text: 'Copy package files first so Docker caches the install layer' },
          { line: 7, text: 'Do not run as root inside the container' },
          { line: 9, text: 'CMD uses node directly (not npm start) so SIGTERM reaches your process' },
        ] },
        { t: 'callout', kind: 'remember', title: 'Rate limiting example', text: "`app.use('/api/auth', rateLimit({ windowMs: 15 * 60 * 1000, limit: 20 }))` : brute-force protection on login routes in 1 line (`express-rate-limit`). Behind a proxy, set `trust proxy` first or every user shares one IP." },
        { t: 'qa', items: [
          { q: 'How would you test an Express endpoint?', a: "Export a createApp() factory, use supertest to send requests without listening on a port, run against a test database reset in beforeEach, and assert status, body and side effects. Cover happy path, validation errors, auth failures and not-found." },
          { q: 'What is the difference between unit and integration tests?', a: "Unit tests check one function/module in isolation with dependencies faked. Integration tests exercise several real parts together (route, middleware, service, database). Use many unit tests and fewer, targeted integration tests." },
          { q: 'How do you make a Node API production ready?', a: "Validate config and input, central error handling, structured logging, health checks, graceful shutdown, security headers + rate limits, timeouts and retries, tests in CI, non-root Docker image, monitoring and alerts, and horizontal scaling with stateless instances." },
        ] },
        { t: 'keypoints', items: [
          'Pyramid: many unit tests, some API tests with supertest, few end-to-end',
          '`node:test` needs no installs; vitest is the popular, faster-DX alternative',
          'Test the unhappy paths and use a real test DB; mock only external services',
          'Measure before optimising; DB indexes, caching and no event-loop blocking win first',
          'Production: helmet, rate limit, health checks, graceful shutdown, structured logs, non-root container',
        ] },
      ],
    },
    // =====================================================================
    {
      id: 'node-interview-prep', title: 'Node.js interview Q&A and mini-project plan', minutes: 18, part: 'Part 5 · Interview Ready',
      summary: 'Rapid-fire answers, tricky output questions, common bugs and a portfolio project outline.',
      blocks: [
        { t: 'h', text: 'Rapid-fire fundamentals' },
        { t: 'qa', title: 'Round 1: concepts', items: [
          { q: 'Explain Node.js architecture in 30 seconds.', a: "Node runs JavaScript on V8. A single main thread executes JS and runs the event loop provided by libuv. Async operations are delegated: network I/O to the OS (epoll/kqueue/IOCP), file/DNS/crypto to a libuv thread pool of 4. When they finish, callbacks are queued and the loop runs them in phases: timers, pending, poll, check, close, with microtasks drained between callbacks." },
          { q: 'Blocking vs non-blocking?', a: "Blocking code (e.g. `readFileSync`, long loops) holds the main thread until done, so no other request is served. Non-blocking code starts the operation, returns immediately and handles the result later via callback/promise, letting the loop keep serving others." },
          { q: 'What is the difference between process.nextTick, Promise.then and setImmediate?', a: "Order: sync code, then nextTick queue, then promise microtasks, then loop phases (timers, poll, check where setImmediate lives). nextTick and promises run between operations; setImmediate runs in the check phase." },
          { q: 'What are the global objects: global, process, module?', a: "`globalThis` (alias `global`) is the top scope. `process` gives environment, args, exit, signals, memory. `module`, `exports`, `require`, `__dirname` are CommonJS wrapper variables (not true globals) and are absent in ESM." },
          { q: 'How does Node handle 10k concurrent connections?', a: "Connections are lightweight sockets monitored by the OS; JS only runs when data is ready. Memory per connection is small compared to threads. The limit becomes CPU work per request and file descriptors, not waiting." },
          { q: 'What is middleware and how does next() work?', a: "A function in the request pipeline. Calling next() hands control to the next middleware/route; next(err) skips to error handlers; not calling it and not responding hangs the request." },
          { q: 'What is CORS and how do you enable it?', a: "Browsers block cross-origin fetches unless the server sends Access-Control-Allow-Origin headers (plus preflight OPTIONS handling for non-simple requests). In Express use the `cors` package with an explicit origin allow-list; never `*` with credentials." },
          { q: 'What is the purpose of package-lock.json, and npm ci?', a: "Lockfile pins exact versions and integrity hashes; `npm ci` installs exactly those for reproducible builds in CI/Docker." },
        ] },
        { t: 'h', text: 'Predict the output' },
        { t: 'code', lang: 'js', title: 'puzzle 1', code: `console.log('A');
setTimeout(() => console.log('B'), 0);
Promise.resolve().then(() => console.log('C'));
process.nextTick(() => console.log('D'));
(async () => {
  console.log('E');
  await null;
  console.log('F');
})();
console.log('G');`, output: `A
E
G
D
C
F
B` },
        { t: 'p', text: "Why: A, E (the async function runs synchronously until its first `await`) and G are sync. Then nextTick (D). Then microtasks in the order queued: the `.then` (C), then the continuation after `await` (F). Finally the timer (B)." },
        { t: 'quiz', q: 'Inside fs.readFile\'s callback, you schedule setTimeout(0) and setImmediate. Which runs first?', options: ['setTimeout', 'setImmediate', 'Random', 'Neither runs'], answer: 1, why: 'After the poll phase (where I/O callbacks run) the loop proceeds to check, where setImmediate lives, before wrapping around to timers.' },
        { t: 'code', lang: 'js', title: 'puzzle 2: spot the bug', code: `app.get('/users/:id', async (req, res) => {
  const user = await db.findUser(req.params.id);
  if (!user) res.status(404).json({ error: 'not found' });
  res.json(user);
});`, notes: [
          { line: 3, text: 'Missing return: after sending 404 the code continues' },
          { line: 4, text: 'Second response throws ERR_HTTP_HEADERS_SENT ("Cannot set headers after they are sent")' },
        ] },
        { t: 'h', text: 'Common bugs checklist' },
        { t: 'table', title: 'Symptom to cause', head: ['Symptom', 'Likely cause', 'Fix'], rows: [
          ['Request hangs forever', 'Middleware without `next()` / response; await never resolves', 'Always respond or call next; add timeouts'],
          ['`Cannot set headers after they are sent`', 'Two responses (missing `return`)', '`return res.json(...)`'],
          ['`req.body` is undefined', 'Missing `express.json()` (Express 5) or wrong Content-Type', 'Register parser before routes'],
          ['`EADDRINUSE`', 'Port already used by another process', '`lsof -i :3000`, kill it or change PORT'],
          ['`ERR_MODULE_NOT_FOUND` for a local file', 'Missing `.js` extension in ESM import', 'Add the extension'],
          ['`Cannot find module` / `require is not defined`', 'CJS/ESM mix-up', 'Pick one; check `"type"` in package.json'],
          ['CORS error in browser', 'Server lacks CORS headers for that origin', '`cors({ origin: [...] })`, handle OPTIONS'],
          ['App slows down over hours', 'Memory leak or leaked DB clients', 'Heap snapshots; always `release()`'],
          ['Unhandled rejection crash', 'Promise without catch (e.g. `forEach(async)`)', '`await Promise.all`, central error handler'],
        ] },
        { t: 'hand', text: "Interview me jab bhi 'Node.js me kya problem aati hai?' puchhe, event loop blocking + memory leaks + unhandled errors ka zikr zaroor karo. Ye senior-level signal hai.", tone: 'violet' },
        { t: 'h', text: 'Machine-coding style questions' },
        { t: 'list', items: [
          '**Build a rate limiter** middleware (fixed window per IP using a Map; mention Redis for multiple instances).',
          '**Implement a simple EventEmitter** (`on`, `off`, `emit`, `once`) using an object of arrays.',
          '**Debounce / throttle** utilities and where they apply on the server.',
          '**Read a large CSV with streams**, transform rows, write results: `pipeline(createReadStream, parser, transform, createWriteStream)`.',
          '**Promise utilities**: write `Promise.all`, `retry(fn, n)`, `pLimit(concurrency)`.',
          '**URL shortener API**: POST /shorten, GET /:code redirect, collision handling, expiry.',
        ] },
        { t: 'code', lang: 'js', title: 'rate limiter (fixed window)', code: `export function rateLimit({ windowMs = 60_000, max = 100 } = {}) {
  const hits = new Map();                              // ip -> { count, resetAt }

  setInterval(() => {                                  // prevent unbounded growth
    const now = Date.now();
    for (const [ip, v] of hits) if (v.resetAt <= now) hits.delete(ip);
  }, windowMs).unref();

  return (req, res, next) => {
    const now = Date.now();
    const entry = hits.get(req.ip);
    if (!entry || entry.resetAt <= now) {
      hits.set(req.ip, { count: 1, resetAt: now + windowMs });
      return next();
    }
    if (++entry.count > max) {
      res.set('Retry-After', Math.ceil((entry.resetAt - now) / 1000));
      return res.status(429).json({ error: 'Too many requests' });
    }
    next();
  };
}`, notes: [
          { line: 2, text: 'In-memory state: works for ONE process. Say "use Redis INCR + EXPIRE for many instances"' },
          { line: 7, text: 'unref() so this timer does not keep the process alive on shutdown' },
          { line: 18, text: '429 + Retry-After is the standard way to tell clients to back off' },
        ] },
        { t: 'h', text: 'Portfolio project that proves you can do this' },
        { t: 'steps', items: [
          { title: 'Notes / Tasks API with auth', text: 'Express 5 + Postgres (`pg`) + zod validation + JWT or session login. Layered folders: routes, controllers, services, repositories.' },
          { title: 'Production touches', text: 'Central error handler, pino logging with request id, helmet + CORS + rate limit, `/health`, graceful shutdown, env validation.' },
          { title: 'Tests', text: 'vitest or node:test with supertest against a Dockerised test Postgres. Aim for happy + unhappy paths on every endpoint. CI runs them on every push.' },
          { title: 'Ship it', text: 'Dockerfile, deploy on Render/Railway/Fly, add Swagger/OpenAPI docs and a README with curl examples and an architecture diagram.' },
          { title: 'Stretch', text: 'Pagination, file upload with streams, a BullMQ job for email, Redis cache for hot reads.' },
        ] },
        { t: 'callout', kind: 'interview', title: 'How to talk about it', text: "Do not say 'I built a CRUD app'. Say: 'I built a REST API with a layered architecture, validated input with zod, handled errors centrally, covered it with integration tests, and deployed it in Docker with health checks.' Same project, very different impression." },
        { t: 'qa', title: 'Round 2: scenario questions', items: [
          { q: 'Your API gets slow only during peak hours. How do you investigate?', a: "Check metrics first: event loop lag, CPU, memory, DB pool wait time, slow-query logs. Reproduce with autocannon/k6. Profile (`--cpu-prof`), look for sync work, N+1 queries, missing indexes, saturated pool. Fix the bottleneck, add caching or scale horizontally." },
          { q: 'How would you design file upload for 1 GB videos?', a: "Do not buffer in memory. Stream to disk/object storage (multer disk storage, busboy) or better: issue a pre-signed S3 URL so the client uploads directly, then store metadata. Validate type and size, scan if needed, process in a background worker." },
          { q: 'How do you secure an Express app?', a: "helmet headers, CORS allow-list, rate limiting, input validation, parameterised queries, password hashing with bcrypt/argon2, short-lived JWT or secure httpOnly cookies, HTTPS, dependency audits, secrets outside code, least-privilege DB user, no stack traces in responses." },
          { q: 'Can Node.js be used for microservices?', a: "Yes: small startup time, light memory, great for I/O services and API gateways. Mind versions/dependency sprawl, add observability, health checks and timeouts between services, and keep CPU-heavy work in separate workers." },
        ] },
        { t: 'keypoints', items: [
          'Lead with the architecture story: V8 + libuv, single JS thread, phases, microtasks',
          'Practise output-order puzzles: sync, nextTick, promises, timers, immediate',
          'Know the common bug table: missing return, missing next, ESM extension, unreleased clients',
          'Prepare 3 machine-coding items: rate limiter, EventEmitter, promise pool',
          'One deployed, tested, documented API beats ten tutorial clones',
        ] },
      ],
    },
  ],
};
