export default {
  id: 'nodejs', title: 'Node.js & Express', icon: 'nodedotjs', color: '#34d399', desc: 'JavaScript on the server: event loop, Express, middleware.', level: 'Intermediate',
  lectures: [
    // =====================================================================
    {
      id: 'node-getting-started', title: 'Your first server with Node.js', minutes: 23, part: 'Part 1 · Getting Started',
      summary: 'What a server is, how request and response work, installing Node, your first script and your first HTTP server.',
      blocks: [
        { t: 'h', text: 'What is a server?' },
        { t: 'p', text: "So far your JavaScript has probably run inside a web page. But a page cannot keep everyone's data. When you log in, something on another computer has to check your password and send your data back. That something is a **server**: a program that stays running, waits for requests, and answers them." },
        { t: 'p', text: "The program that asks is the **client** (a browser, a mobile app, another program). The client sends a **request**, the server sends back exactly one **response**. Writing the server side is what people call **backend** development." },
        { t: 'diagram', kind: 'seq', title: 'One request, one response', actors: ['Browser', 'Server', 'Database'], messages: [
          { from: 0, to: 1, text: 'GET /api/notes' },
          { from: 1, to: 2, text: 'fetch the notes' },
          { from: 2, to: 1, text: 'rows', dashed: true },
          { from: 1, to: 0, text: '200 OK + JSON', dashed: true },
        ] },
        { t: 'analogy', title: 'In real life', text: "A ticket counter. You (the client) walk up and ask for something specific. The person behind the counter (the server) checks, then hands you a ticket or says no. The counter stays open all day, serving whoever comes next." },
        { t: 'h', text: 'HTTP: the language they speak' },
        { t: 'p', text: "Client and server talk using **HTTP** (HyperText Transfer Protocol), a simple set of rules for what a request and a response look like. An address such as `http://localhost:3000/api/notes?page=2` tells the client where to send it." },
        { t: 'table', title: 'Reading a URL', head: ['Part', 'In the example', 'Meaning'], rows: [
          ['Protocol', '`http`', 'Which rules to use (`https` is the encrypted form)'],
          ['Host', '`localhost`', 'Which computer. `localhost` means your own'],
          ['Port', '`3000`', 'Which program on that computer: a numbered door'],
          ['Path', '`/api/notes`', 'Which thing you want'],
          ['Query', '`?page=2`', 'Extra options for the request'],
        ] },
        { t: 'hand', text: 'The **host** is the building\'s street address, the **port** is the flat number inside it. One computer runs many programs at once, and the port says which of them should get this visitor. On your own machine, `localhost:3000` means "this computer, door 3000".' },
        { t: 'code', lang: 'bash', title: 'What actually travels over the network', code: `# ---- request ----
POST /api/notes HTTP/1.1
Host: localhost:3000
Content-Type: application/json

{"title":"Learn Node"}

# ---- response ----
HTTP/1.1 201 Created
Content-Type: application/json

{"id":1,"title":"Learn Node"}`, notes: [
          { line: 2, text: 'The method (what you want to do) and the path' },
          { line: 4, text: 'A header: extra information as name: value. This one describes the body' },
          { line: 6, text: 'The body: the data being sent. JSON is the usual text format for it' },
          { line: 9, text: 'The status code: did it work?' },
        ] },
        { t: 'table', title: 'Methods and status codes to know first', head: ['Method', 'Means', 'Status', 'Means'], rows: [
          ['`GET`', 'Read something', '`200`', 'OK'],
          ['`POST`', 'Create something', '`201`', 'Created'],
          ['`PUT`', 'Replace it', '`400`', 'Your request is wrong'],
          ['`PATCH`', 'Change part of it', '`404`', 'Not found'],
          ['`DELETE`', 'Remove it', '`500`', 'The server broke'],
        ] },
        { t: 'h', text: 'So what is Node.js?' },
        { t: 'p', text: "JavaScript was born inside the browser. **Node.js** is a program that runs JavaScript directly on a computer, outside any browser. A program that runs your code like this is called a **runtime**. The language is the same one you already know; what changes is what it can reach." },
        { t: 'compare', left: { title: 'In the browser', tone: 'neutral', items: ['`window`, `document`, the DOM', 'Cannot freely read your files', 'Runs on the visitor\'s machine'] }, right: { title: 'In Node.js', tone: 'neutral', items: ['No `window` or `document`', 'Can read files, open ports, talk to databases', 'Runs on your server'] } },
        { t: 'h', text: 'Installing Node' },
        { t: 'p', text: "Node releases come in numbered versions. Pick an **LTS** (Long Term Support) release: it receives bug and security fixes for years. As of December 2026, Node 26 is the active LTS, and 24 and 22 are older LTS lines still in maintenance." },
        { t: 'steps', items: [
          { title: 'Install', text: 'Easiest: download the LTS installer from nodejs.org. Better in the long run: a version manager such as `nvm` or `fnm`, a small tool that lets you switch Node versions per project (`nvm install --lts`).' },
          { title: 'Check it', text: 'Open a **terminal** (the text window where you type commands) and run `node -v` and `npm -v`. Both should print a version number. `npm` is the package installer that comes with Node.' },
          { title: 'Try the REPL', text: 'Type `node` and press Enter. This is the **REPL** (Read, Evaluate, Print, Loop): type `2 + 3`, get `5`. Leave with `.exit` or Ctrl+D.' },
          { title: 'Make a folder', text: '`mkdir hello-node`, then `cd hello-node`, and open that folder in your editor.' },
          { title: 'Create package.json', text: 'Run `npm init -y`, then `npm pkg set type=module`. `package.json` is the project\'s description file. `"type": "module"` lets you use the `import` syntax. The npm lecture explains the rest.' },
        ] },
        { t: 'h', text: 'Your first script' },
        { t: 'code', lang: 'js', title: 'hello.js', code: `const name = process.argv[2] ?? 'stranger';
console.log(\`Hello, \${name}!\`);
console.log('Node version:', process.version);
console.log(typeof window, typeof document);`, notes: [
          { line: 1, text: 'process is a global object about the running program. argv holds the words typed on the command line' },
          { line: 3, text: 'Prints whichever version you installed' },
          { line: 4, text: 'Proof that there is no browser here' },
        ], output: `$ node hello.js Asha
Hello, Asha!
Node version: v22.22.1
undefined undefined` },
        { t: 'table', title: 'The process object, the parts you will use', head: ['Member', 'What it gives you'], rows: [
          ['`process.argv`', 'Array: node path, script path, then your words'],
          ['`process.env`', '**Environment variables**: named text settings handed to a program from outside, e.g. `PORT=4000 node app.js`'],
          ['`process.cwd()`', 'The folder you ran the command from'],
          ['`process.exit(1)`', 'Stop now. The number is the **exit code**: 0 success, anything else failure'],
        ] },
        { t: 'h', text: 'Your first HTTP server' },
        { t: 'p', text: "Node ships with built-in **modules** (ready-made toolboxes). You bring one into your file with `import`. The `node:http` module can create a server. You give it a function, and Node calls that function once for every incoming request. A function you hand over to be called later is a **callback**." },
        { t: 'code', lang: 'js', title: 'server.js', code: `import { createServer } from 'node:http';

const server = createServer((req, res) => {
  console.log(req.method, req.url);

  if (req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    return res.end('Hello from my first server\\n');
  }

  if (req.url === '/api/time') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ now: new Date().toISOString() }));
  }

  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('Not found\\n');
});

server.listen(3000, () => console.log('Open http://localhost:3000'));`, notes: [
          { line: 3, text: 'req = what the client sent. res = what you will send back' },
          { line: 7, text: 'Status code first, then headers' },
          { line: 8, text: 'end() sends the body and finishes the response. return stops the function here' },
          { line: 16, text: 'Anything we did not recognise gets a 404' },
          { line: 20, text: 'Start waiting for requests on port 3000' },
        ] },
        { t: 'hand', text: 'That function is not run when the file starts. You are leaving **instructions** with the server: "each time someone knocks, do this". `req` is what the visitor brought, `res` is your reply. And you must call `res.end()` to say "that is my full answer".' },
        { t: 'p', text: "Run `node server.js`. The terminal does not give you your prompt back, and that is correct: a server stays alive, waiting. Open `http://localhost:3000/api/time` in a browser, or use **curl** (a command-line HTTP client) from a second terminal." },
        { t: 'code', lang: 'bash', title: 'Talking to your server', code: `curl http://localhost:3000/
# Hello from my first server

curl -i http://localhost:3000/nope
# HTTP/1.1 404 Not Found
# Content-Type: text/plain
# ... more headers, then: Not found`, notes: [
          { line: 4, text: '-i also prints the status line and headers. Your best debugging friend' },
        ] },
        { t: 'quiz', q: 'You edit `server.js` while `node server.js` is running, then refresh the browser. Why do you see the old reply?', options: ['The browser cannot reload local pages', 'Node needs the file renamed', 'The running program still holds the code it loaded at start, so restart it', 'The port changes after each edit'], answer: 2, why: 'Node reads your file when it starts. Stop and start it again, or run it with `node --watch` to restart automatically.' },
        { t: 'table', title: 'First-day problems', head: ['You see', 'Why', 'Fix'], rows: [
          ['`EADDRINUSE ... :::3000`', 'Another program already uses port 3000 (often your old server)', 'Stop it with Ctrl+C, or use another port'],
          ['Code changes have no effect', 'Node loaded the file once, at start', 'Restart, or run `node --watch server.js`'],
          ['`Cannot use import statement outside a module`', 'Missing `"type": "module"`', '`npm pkg set type=module`'],
          ['Browser keeps loading forever', 'No `res.end()` on that path', 'Every request needs a response'],
        ] },
        { t: 'hand', text: "Ctrl+C stops a running server. You will press it a hundred times a day." },
        { t: 'h', text: 'Reading what the client sends' },
    { t: 'p', text: 'So far the server only looked at the path. A real one also checks the **method** and reads the **body**. The body does not arrive all at once: Node hands it to you in pieces called **chunks**, and you join them before parsing.' },
    { t: 'code', lang: 'js', title: 'notes-server.js', code: `import { createServer } from 'node:http';

const notes = [];

const server = createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const send = (status, data) => {
    res.writeHead(status, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(data));
  };

  if (req.method === 'GET' && url.pathname === '/api/notes') {
    return send(200, notes);
  }

  if (req.method === 'POST' && url.pathname === '/api/notes') {
    let text = '';
    for await (const chunk of req) text += chunk;
    try {
      const { title } = JSON.parse(text);
      if (!title) return send(400, { error: 'title is required' });
      const note = { id: notes.length + 1, title };
      notes.push(note);
      return send(201, note);
    } catch {
      return send(400, { error: 'body must be JSON' });
    }
  }

  send(404, { error: 'not found' });
});

server.listen(3000, () => console.log('Open http://localhost:3000'));`, notes: [
      { line: 6, text: 'req.url is only the path and query. URL splits them, so ?page=1 does not break matching' },
      { line: 12, text: 'A route is a method plus a path' },
      { line: 18, text: 'Collect the body chunk by chunk. async on line 5 allows await here' },
      { line: 20, text: 'JSON.parse throws on bad text, so it sits inside try' },
      { line: 31, text: 'The fallback for everything else' },
    ] },
    { t: 'code', lang: 'bash', title: 'Try it from a second terminal', code: `curl -i -X POST http://localhost:3000/api/notes -d '{"title":"Learn Node"}'
curl -X POST http://localhost:3000/api/notes -d 'oops'
curl 'http://localhost:3000/api/notes?page=1'`, output: `HTTP/1.1 201 Created
...
{"id":1,"title":"Learn Node"}
{"error":"body must be JSON"}
[{"id":1,"title":"Learn Node"}]` },
    { t: 'diagram', kind: 'flow', direction: 'col', title: 'The path of one POST request', steps: [
      { label: 'Operating system', sub: 'data arrives for port 3000', tone: 'gray' },
      { label: 'Node HTTP module', sub: 'reads the first line and headers, builds req and res', tone: 'cyan' },
      { label: 'Your callback runs', sub: 'checks method and path', tone: 'violet' },
      { label: 'Body chunks arrive', sub: 'for await joins them', tone: 'amber' },
      { label: 'res.end()', sub: 'the response is sent', tone: 'green' },
    ] },
    { t: 'p', text: 'Notice how much of that code is plumbing: matching routes, joining chunks, setting headers, catching bad JSON. It is worth writing once so you know what happens. In real projects a framework called **Express** does it for you, and you will meet it soon.' },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Add `DELETE /api/notes/1` to this server. Take the id from `url.pathname.split(\'/\')`. Correct result: **204** for an existing note, **404** the second time, and `GET /api/notes` no longer lists it. Then restart the server and see the notes vanish: memory is not a database.' },
        { t: 'h', text: 'Commands worth knowing' },
        { t: 'table', title: 'Day-to-day CLI cheat-sheet', head: ['Command', 'What it does'], rows: [
          ['`node app.js`', 'Runs a file'],
          ['`node --watch app.js`', 'Restarts when files change (stable since v22.0 and v20.13)'],
          ['`node --env-file=.env app.js`', 'Loads environment variables from a file named `.env`'],
          ['`node --inspect app.js`', 'Opens the debugger (used in the debugging section later)'],
          ['`node --test`', 'Runs the built-in test runner (testing lecture)'],
          ['`node -p "process.version"`', 'Evaluates one expression and prints it'],
        ] },
        { t: 'quiz', q: 'Your request function sets a status with res.writeHead(200) but never calls res.end(). What does the client see?', options: ['An empty successful page immediately', 'It keeps waiting for the response to finish', 'A 404 error', 'Node restarts'], answer: 1, why: 'end() is what tells the client the response is complete. Without it the connection stays open until something times out.' },
        { t: 'qa', title: 'Interview warm-up', items: [
          { q: 'What is Node.js?', a: "A runtime that executes JavaScript outside the browser, built on the V8 engine, with APIs for files, networking and processes. It is not a language and not a framework." },
          { q: 'What is the difference between a client and a server?', a: "The client starts the conversation by sending a request. The server is a long-running program listening on a port that answers each request with a response." },
          { q: 'What is a port?', a: "A number (0 to 65535) that identifies which program on a machine should receive a connection. Web servers use 80 (HTTP) and 443 (HTTPS); 3000 is a common choice in development." },
        ] },
        { t: 'keypoints', items: [
          'A server is a long-running program: it receives requests and sends responses',
          'A request has a method, path, headers and optional body; a response has a status, headers and body',
          'Node runs JavaScript outside the browser; install an LTS version',
          '`createServer` calls your function once per request; always finish with `res.end()`',
          '`process` gives you command-line arguments, environment variables and exit codes',
        ] },
      ],
    },
    // =====================================================================
    {
      id: 'how-node-works', title: 'How Node.js actually works', minutes: 26, part: 'Part 2 · Runtime Internals',
      summary: 'V8, libuv, the single thread and the event loop phases — the stuff every interviewer asks.',
      blocks: [
        { t: 'h', text: 'Blocking and non-blocking' },
        { t: 'p', text: "You have a working server. Now, how does one program serve many people at once? Start with a small experiment. Reading a file can be done two ways: **blocking** (the program stops and waits) or **non-blocking** (the program starts the read, carries on, and gets the result later through a callback). Put a file `name.txt` containing `Asha` next to this script." },
        { t: 'code', lang: 'js', title: 'block.js', code: `import { readFileSync, readFile } from 'node:fs';

console.log('A');
const text = readFileSync('name.txt', 'utf8');   // waits here
console.log('B', text.trim());

readFile('name.txt', 'utf8', (err, data) => {    // does not wait
  if (err) return console.error(err.message);
  console.log('D', data.trim());
});
console.log('C');`, notes: [
          { line: 1, text: 'fs is the built-in file system module' },
          { line: 4, text: 'Sync in the name means blocking: nothing else can run meanwhile' },
          { line: 7, text: 'Node callbacks are "error first": the first argument is the error, or null' },
          { line: 11, text: 'This line runs before the file has arrived' },
        ], output: `A
B Asha
C
D Asha` },
        { t: 'hand', text: 'Blocking is standing at the counter until your coffee is ready, with the queue stuck behind you. Non-blocking is taking a token and stepping aside. The code after the call runs **immediately**, which is why the file\'s content is only available inside the callback, not on the next line.' },
        { t: 'h', text: 'What is inside Node' },
        { t: 'p', text: "Node is a few C and C++ projects glued together. The two that matter are **V8**, Google's JavaScript engine (it turns your JS into machine code), and **libuv**, a C library that does the non-blocking work. libuv provides the **event loop** (the loop that runs your callbacks when results are ready) and a **thread pool**. A **thread** is one line of execution inside a program; a pool is a few spare ones kept ready." },
        { t: 'diagram', kind: 'layers', title: 'Node.js inside the box', layers: [
          { label: 'Your code', sub: 'app.js, Express, npm packages', tone: 'violet' },
          { label: 'Node core API (JS)', sub: 'fs, http, path, events, stream, crypto', tone: 'cyan' },
          { label: 'C++ bindings', sub: 'bridge between JS and native code', tone: 'pink' },
          { label: 'V8  |  libuv  |  OpenSSL  |  zlib  |  llhttp', sub: 'V8 runs JS, libuv does event loop + thread pool + OS I/O', tone: 'amber' },
          { label: 'Operating system', sub: 'epoll (Linux), kqueue (macOS), IOCP (Windows)', tone: 'gray' },
        ] },
        { t: 'callout', kind: 'interview', title: 'Classic question', text: 'Is Node.js single-threaded? **Your JavaScript runs on one thread**, but Node itself is not: libuv keeps a thread pool (default 4) for file system, DNS lookup, crypto and zlib, and the OS handles network sockets asynchronously. This is the answer that shows you understand the machine, not just the slogan.' },
        { t: 'h', text: 'Why a single thread can handle thousands of users' },
        { t: 'p', text: "Most backend work is **waiting** — for the database, a disk read, another API. A thread-per-request server (the classic Java or PHP model) parks one thread for every waiting request. Node instead starts the operation, registers a callback, and moves on to the next request. When the OS says 'data ready', the callback is queued." },
        { t: 'analogy', title: 'In real life', text: "Picture a small restaurant with **just one waiter**. He takes an order, hands it to the kitchen, and doesn't stand there waiting; he moves on to the next table. When the kitchen rings the bell, he delivers the dish. Waiter = event loop. Kitchen = OS / thread pool. The problem starts when the waiter sits at one table for 10 minutes doing the bill by hand (CPU-heavy code): the whole restaurant stops." },
        { t: 'compare', left: { title: 'Thread-per-request', tone: 'neutral', items: ['One thread blocked per waiting request', 'Memory grows with concurrent users (about 1 MB+ per thread stack)', 'Good for CPU-heavy work in parallel', 'Shared-state bugs (locks, races)'] }, right: { title: 'Node event loop', tone: 'good', items: ['One thread, many in-flight requests', 'Tiny memory per connection', 'Great for I/O-heavy APIs, websockets, proxies', 'One slow synchronous function blocks everyone'] } },
        { t: 'h', text: 'The event loop, phase by phase' },
        { t: 'p', text: "The event loop is a `while (true)` loop inside libuv. Every full turn is called a **tick**, and each turn visits fixed phases in order. Each phase owns a FIFO (first in, first out) queue of callbacks. Your script's top-level code runs first, completely; only then does the loop start turning." },
        { t: 'table', title: 'The scheduling functions, in plain words', head: ['You call', 'It means'], rows: [
          ['`setTimeout(fn, ms)`', 'Run `fn` after at least `ms` milliseconds'],
          ['`setImmediate(fn)`', 'Run `fn` right after the current round of I/O'],
          ['`promise.then(fn)` / `await`', 'Run as a **microtask**: as soon as the current code finishes'],
          ['`process.nextTick(fn)`', 'Node only: run even before the promise microtasks'],
        ] },
        { t: 'diagram', kind: 'flow', title: 'One turn of the event loop', direction: 'row', steps: [
          { label: 'timers', sub: 'setTimeout / setInterval whose time is up', tone: 'violet' },
          { label: 'pending callbacks', sub: 'deferred system errors (e.g. TCP)', tone: 'gray' },
          { label: 'idle / prepare', sub: 'internal only', tone: 'gray' },
          { label: 'poll', sub: 'fetch new I/O events, run I/O callbacks; may block here waiting', tone: 'cyan' },
          { label: 'check', sub: 'setImmediate callbacks', tone: 'green' },
          { label: 'close callbacks', sub: "socket.on('close')", tone: 'pink' },
        ], edges: ['', '', '', '', '', 'next tick of loop'] },
        { t: 'hand', text: 'The event loop only picks up a new callback when your current JavaScript has **finished**. Nothing interrupts it. So a timer set to 0 ms does not mean "now", it means "as soon as you are free and my turn comes".' },
        { t: 'diagram', kind: 'layers', title: 'Between every callback: the two "jump the queue" lanes', layers: [
          { label: '1. process.nextTick queue', sub: 'drained first, completely', tone: 'red' },
          { label: '2. Promise microtask queue', sub: 'then / catch / await continuations', tone: 'amber' },
          { label: '3. Next macrotask from the current phase', sub: 'timer cb, I/O cb, immediate cb ...', tone: 'violet' },
        ] },
        { t: 'p', text: "Since Node 11, the nextTick and microtask queues are drained **after each individual callback**, not just between phases. So a resolved promise always beats the next `setTimeout`, even a 0 ms one. **I/O** (input/output) just means talking to the outside world: files, network, database. A **macrotask** is one ordinary queued callback, such as a timer or an I/O callback." },
        { t: 'code', lang: 'js', title: 'order.cjs', code: `console.log('1: sync start');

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
        { t: 'steps', items: [
          { title: 'Main script', text: 'Prints 1, registers the timer, the immediate, the promise callback and the tick, prints 2.' },
          { title: 'Tick queue', text: 'The script is finished, so Node empties the nextTick queue: prints 3.' },
          { title: 'Microtasks', text: 'Then the promise queue: prints 4.' },
          { title: 'Loop starts', text: 'Timers and check phases run the last two. Their relative order can vary here (see below).' },
        ] },
        { t: 'callout', kind: 'warn', title: 'Why the file is order.cjs', text: "`.cjs` means a CommonJS file, the older module style (next lecture). In an **ES module** file (your `.js` files with `\"type\": \"module\"`), the top-level code itself runs as part of a promise job, so lines 3 and 4 swap: the promise callback prints **before** the nextTick one. Inside any later callback, nextTick goes first in both styles." },
        { t: 'callout', kind: 'warn', title: 'Careful here', text: "From the **main module**, the order of `setTimeout(0)` vs `setImmediate` is not guaranteed — it depends on how fast the process started (the 1 ms timer may or may not be due). Inside an **I/O callback**, `setImmediate` always fires first because the loop moves from poll straight to check. Examiners love this nuance." },
        { t: 'code', lang: 'js', title: 'inside-io.cjs', code: `const fs = require('node:fs');

fs.readFile(__filename, () => {
  setTimeout(() => console.log('timeout'), 0);
  setImmediate(() => console.log('immediate'));
  process.nextTick(() => console.log('nextTick'));
});`, notes: [
          { line: 3, text: 'We are now inside an I/O callback, which runs in the poll phase' },
          { line: 6, text: 'Scheduled last, printed first' },
        ], output: `nextTick
immediate
timeout` },
        { t: 'quiz', q: 'Which prints first: a resolved Promise .then() or process.nextTick() callback queued together inside a timer callback?', options: ['The promise .then()', 'process.nextTick()', 'Random', 'setImmediate'], answer: 1, why: 'The nextTick queue is drained before the promise microtask queue. Both run before the loop moves to the next macrotask.' },
        { t: 'h', text: 'The thread pool: who does the heavy lifting?' },
        { t: 'table', title: 'Where does the work actually run?', head: ['Operation', 'Runs on', 'Notes'], rows: [
          ['TCP / HTTP sockets, pipes', 'OS kernel via epoll/kqueue/IOCP', 'No thread-pool thread consumed. This is why Node scales on connections.'],
          ['`fs.*` (async versions)', 'libuv thread pool', 'File systems have no good non-blocking API on all OSes'],
          ['`dns.lookup` (used by http by default)', 'thread pool', '`dns.resolve*` uses the network instead'],
          ['`crypto.pbkdf2`, `scrypt`, `randomBytes`', 'thread pool', 'bcrypt libs do the same'],
          ['`zlib` compression', 'thread pool', 'gzip of big payloads'],
          ['Your JS (JSON.parse, loops, regex)', '**Main thread**', 'Blocks everything while it runs'],
          ['`worker_threads`', 'Your own extra threads', 'For CPU-heavy JS (async patterns lecture)'],
        ] },
        { t: 'p', text: "You can watch the pool limit with your own eyes. `pbkdf2` is a deliberately slow password-hashing function from the `crypto` module. Start six at once and only four can run." },
        { t: 'code', lang: 'js', title: 'pool-demo.js', code: `import { pbkdf2 } from 'node:crypto';

const start = Date.now();
for (let i = 1; i <= 6; i++) {
  pbkdf2('secret', 'salt', 600_000, 64, 'sha512', () => {
    console.log(\`hash \${i} done after \${Date.now() - start} ms\`);
  });
}`, notes: [
          { line: 4, text: 'The loop only starts the work; it finishes immediately' },
          { line: 5, text: '600 000 rounds of hashing, on a pool thread' },
        ], output: `hash 2 done after 510 ms
hash 4 done after 570 ms
hash 1 done after 595 ms
hash 3 done after 604 ms
hash 5 done after 914 ms
hash 6 done after 1032 ms` },
        { t: 'p', text: "Your numbers and order will differ, but the shape stays: four finish together, the last two arrive roughly one round later because they had to wait for a free thread." },
        { t: 'hand', text: "Thread pool size = 4 by default. Change with the env var UV_THREADPOOL_SIZE (max 1024). 5 simultaneous pbkdf2 calls? The 5th waits. This 'trick' often comes up as an interview demo." },
        { t: 'h', text: 'Follow three requests through one thread' },
{ t: 'p', text: 'Here is the whole idea in one small program. Three requests arrive together. Each needs the database for a different length of time, which a timer stands in for.' },
{ t: 'code', lang: 'js', title: 'three.mjs', code: `import { setTimeout as sleep } from 'node:timers/promises';

const t0 = Date.now();
const log = (message) => {
  const ms = Math.round((Date.now() - t0) / 100) * 100;
  console.log(ms + ' ms', message);
};

async function handle(name, dbTime) {
  log(name + ' arrives, asks the database');
  await sleep(dbTime);              // stands in for a database query
  log(name + ' answered');
}

handle('A', 300);
handle('B', 100);
handle('C', 200);
log('main code finished, the loop now waits');
process.on('exit', () => log('nothing left to wait for: process ends'));`, output: `0 ms A arrives, asks the database
0 ms B arrives, asks the database
0 ms C arrives, asks the database
0 ms main code finished, the loop now waits
100 ms B answered
200 ms C answered
300 ms A answered
300 ms nothing left to wait for: process ends`, notes: [{ line: 11, text: 'await pauses only this call of handle. The thread is free for the next one' }, { line: 15, text: 'No await here, so all three start at once' }] },
{ t: 'table', title: 'What the single thread is doing', head: ['Time', 'The thread', 'Waiting elsewhere'], rows: [
  ['0 ms', 'Starts A, B and C, one after another', 'A, B, C'],
  ['1 to 99 ms', 'Idle. It could serve more requests', 'A, B, C'],
  ['100 ms', 'Runs the rest of B', 'A, C'],
  ['200 ms', 'Runs the rest of C', 'A'],
  ['300 ms', 'Runs the rest of A. Nothing is left, so the process exits', 'nothing'],
] },
{ t: 'p', text: 'The total is 300 ms, not 600 ms, because the three waits **overlap**. Nothing ran at the same instant in JavaScript: the thread did a tiny piece of work for each request and spent the rest of the time free.' },
{ t: 'callout', kind: 'info', title: 'When does a Node program end?', text: 'The loop keeps turning while something is still expected: a pending timer, an open server, a running file read or network request. When nothing is left, the process exits by itself. That is why a script that only prints a line stops at once, while a server keeps running until you press Ctrl+C.' },
        { t: 'h', text: 'Blocking the loop: the one sin in Node' },
        { t: 'p', text: "If your code holds the main thread for 500 ms, **every** other request waits 500 ms — health checks, logins, everything. A **handler** is your function that deals with one request. Typical culprits are `JSON.parse` of a 50 MB body, a sync `fs.readFileSync` in a request handler, nested loops over big arrays, a regular expression that backtracks for seconds on a crafted string, and `hashSync` from the popular bcrypt password library." },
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
        { t: 'quiz', q: 'One request runs a 2 second loop of pure JavaScript on the main thread. What happens to a second request that arrives meanwhile?', options: ['It runs at once on another thread', 'It waits until the loop finishes', 'It is rejected with an error', 'Node starts a second process for it'], answer: 1, why: 'Your JavaScript runs on one thread, so nothing else can be handled until that loop gives control back.' },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Predict, then run: a file that logs `1`, schedules `setTimeout` (logs `2`), a resolved promise (logs `3`) and `process.nextTick` (logs `4`), then logs `5`. Correct result in a CommonJS file: `1 5 4 3 2`. Then add a 2 second `while` loop before the end and watch the timer run late.' },
        { t: 'qa', title: 'Interview round', items: [
          { q: 'What is the event loop?', a: "A loop provided by libuv that picks up completed async work and runs its callbacks on the single JS thread. It cycles through phases (timers, pending, poll, check, close) and drains nextTick/microtask queues between callbacks, so async operations never need extra JS threads." },
          { q: 'What is the difference between process.nextTick and setImmediate?', a: "Confusing names. `nextTick` runs **before** the loop continues - right after the current operation, ahead of promise callbacks (except at the top level of an ES module, where promise jobs are already running). `setImmediate` runs in the **check** phase of the *next* part of the loop, after I/O polling. Overusing nextTick recursively can starve I/O." },
          { q: 'How do you handle CPU-intensive tasks in Node?', a: "Don't run them on the event loop. Use worker_threads, a child process, a job queue (BullMQ) with separate workers, or offload to another service. Chunking with setImmediate is a last resort." },
          { q: 'Is Node good for CPU-heavy apps like video encoding?', a: "Not on the main thread. It excels at I/O-bound work: APIs, real-time chat, streaming, proxies. For heavy CPU, delegate to workers or native tools like ffmpeg." },
        ] },
        { t: 'keypoints', items: [
          'Node = V8 (runs JS) + libuv (event loop, thread pool, async I/O) + core APIs',
          'Your JS is single-threaded; Node as a whole is not (thread pool of 4, OS async sockets)',
          'Loop phases: timers, pending, idle/prepare, poll, check, close',
          'nextTick queue, then promise microtasks, run between every callback',
          'Never block the loop: no sync fs, no heavy loops, no sync crypto in handlers',
          'Four thread-pool threads by default: extra file or crypto jobs wait their turn',
        ] },
      ],
    },
    // =====================================================================
    {
      id: 'modules-core-apis', title: 'Modules and core APIs', minutes: 28, part: 'Part 2 · Runtime Internals',
      summary: 'ESM vs CommonJS, plus the core modules you will use daily: fs, path, events, buffers, streams and a raw http server.',
      blocks: [
        { t: 'h', text: 'ESM vs CommonJS' },
        { t: 'p', text: "Node has two module systems. **CommonJS (CJS)** is the original: `require()` and `module.exports`. **ES Modules (ESM)** is the JavaScript standard: `import` and `export`. A **module** is simply one file with its own private scope; it shares only what it exports. New projects should use ESM. You will still meet CJS in older codebases and many tutorials." },
        { t: 'codetabs', tabs: [
          { label: 'ESM', lang: 'js', code: `// math.mjs  (or math.js with "type": "module")
export const add = (a, b) => a + b;
export default function multiply(a, b) { return a * b; }

// main.mjs
import multiply, { add } from './math.mjs';   // extension is required
import { readFile } from 'node:fs/promises';  // node: prefix for core modules

const config = await readFile('./config.json', 'utf8'); // top-level await
console.log(add(2, 3), multiply(2, 3));`, notes: [
            { line: 6, text: 'In ESM relative imports MUST include the file extension' },
            { line: 7, text: 'The node: prefix makes it obvious the module is built in' },
            { line: 9, text: 'Top-level await works only in ESM' },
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
          ['What you import', 'The `module.exports` value (destructuring copies it)', 'Live bindings: you see later changes'],
          ['Tree-shaking (dropping unused code in a build)', 'Hard', 'Easy'],
          ['Interop', '`import()` works from CJS', '`require()` can load ESM since 22.12 and 20.19, if it has no top-level await'],
        ] },
        { t: 'callout', kind: 'mistake', title: 'Super common error', text: "`SyntaxError: Cannot use import statement outside a module` means Node treated your file as CJS. Fix: add `\"type\": \"module\"` to package.json or rename to `.mjs`. The opposite error, `require is not defined in ES module scope`, means you used `require` in an ESM file." },
        { t: 'h', text: 'Module caching and the wrapper' },
        { t: 'p', text: "A module executes **once**. Node caches the exports, so ten files importing the same module share one instance. So a shared object, such as a database connection, can be created in one file and reused everywhere (a **singleton**: one instance for the whole app)." },
        { t: 'code', lang: 'js', title: 'three small files', code: `// db.js
console.log('loading db.js');
export const state = { hits: 0 };

// a.js
import { state } from './db.js';
export const visit = () => ++state.hits;

// main.js
import { state } from './db.js';
import { visit } from './a.js';
visit();
visit();
console.log(state.hits);`, notes: [
          { line: 2, text: 'Prints only once, though two files import db.js' },
          { line: 14, text: 'a.js and main.js hold the very same object' },
        ], output: `loading db.js
2` },
        { t: 'hand', text: 'The first import runs the file and keeps the result. Every later import is handed the **same object**, not a fresh copy. That is handy for one shared database connection, and surprising if you expected each file to start from zero.' },
        { t: 'p', text: "**Circular imports** (A imports B, B imports A) are the trap. In CommonJS you get whatever was exported *so far*, often `undefined`. In ESM, touching a `const` too early throws a `ReferenceError`. Break the cycle by moving the shared piece into a third file." },
        { t: 'table', title: 'What an import string means', head: ['You write', 'Node looks for'], rows: [
          ['`node:fs`', 'A module built into Node'],
          ["`./math.js` or `../x.js`", 'A file relative to the current file'],
          ['`express`', 'A package inside a `node_modules` folder, searching upwards'],
        ] },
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
        { t: 'hand', text: "readFile loads the WHOLE file in RAM. 2 GB log file = crash. For large files, use streams (below)." },
        { t: 'h', text: 'events: the observer pattern built in' },
        { t: 'p', text: "An **event** is a named signal that something happened. An `EventEmitter` is an object that can announce events; **listeners** are the functions waiting for them. Streams, HTTP servers and `process` are all emitters. You register a listener with `on` and fire the event with `emit`." },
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
          { line: 12, text: 'once auto-removes after first call' },
          { line: 13, text: "An 'error' event with NO listener throws and can crash the process" },
        ], output: `email to asha@example.com
first order bonus! 1
email to ravi@example.com` },
        { t: 'callout', kind: 'warn', title: 'Memory leak warning', text: "`MaxListenersExceededWarning: Possible EventEmitter memory leak detected. 11 listeners added` means you keep calling `on()` (often inside a request handler) without ever removing the listener. Move registration out of the handler or use `off()` / `once()`." },
        { t: 'h', text: 'Buffers: raw bytes' },
        { t: 'p', text: "A `Buffer` is a fixed-size chunk of bytes, a subclass of `Uint8Array`. You meet it whenever you deal with files, network packets, images or crypto. Strings are text; buffers are bytes. An **encoding** (such as UTF-8) is the rule for converting between the two." },
        { t: 'code', lang: 'js', title: 'buffers.js', code: `const buf = Buffer.from('Café', 'utf8');
console.log(buf);                     // <Buffer 43 61 66 c3 a9>
console.log(buf.length);              // 5 bytes, 4 characters
console.log(buf.toString('base64'));  // Q2Fmw6k=
console.log(Buffer.from('Q2Fmw6k=', 'base64').toString()); // Café

console.log(Buffer.from('hello').toString('hex')); // 68656c6c6f
const empty = Buffer.alloc(8);        // zero-filled, safe
// Buffer.allocUnsafe(8) is faster but may contain old memory`, notes: [
          { line: 3, text: 'The accented letter needs 2 bytes in UTF-8: length counts bytes' },
          { line: 4, text: 'Base64 and hex write bytes as plain text, common for tokens and hashes' },
          { line: 8, text: 'Prefer alloc over allocUnsafe unless you overwrite every byte' },
        ] },
        { t: 'quiz', q: 'Why is `Buffer.from("Café", "utf8").length` equal to 5, not 4?', options: ['Buffers add a hidden ending byte', 'The word has five letters', 'UTF-8 uses two bytes for every character', 'The length counts bytes, and `é` takes two bytes in UTF-8'], answer: 3, why: 'A Buffer holds bytes, not characters. Plain English letters take one byte each, while é takes two.' },
        { t: 'h', text: 'Streams: process data in chunks' },
        { t: 'analogy', title: 'In real life', text: "Filling a whole water tank and then shipping it (readFile) versus letting water flow through a pipe (stream). A **stream** is that pipe: data handled one small piece (**chunk**) at a time. A pipe doesn't need tank-sized memory: whatever arrives is passed straight along. A bigger file doesn't mean more memory." },
        { t: 'table', title: 'The four stream types', head: ['Type', 'Role', 'Example'], rows: [
          ['Readable', 'Source of data', '`fs.createReadStream`, `http` request on server, `process.stdin`'],
          ['Writable', 'Destination', '`fs.createWriteStream`, `http` response, `process.stdout`'],
          ['Duplex', 'Both, independent', 'A network connection (TCP socket)'],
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
        { t: 'hand', text: 'Backpressure is pouring from a big bucket into a narrow funnel. If you keep pouring, it overflows, which here means memory filling up. `pipeline` watches the funnel and pauses the pour until there is room, so you do not manage it yourself.' },
        { t: 'diagram', kind: 'seq', title: 'Backpressure: fast reader, slow writer', actors: ['Readable', 'Writable'], messages: [
          { from: 0, to: 1, text: 'write(chunk) returns true' },
          { from: 0, to: 1, text: 'write(chunk) returns false' },
          { from: 1, to: 0, text: 'buffer full: pause', dashed: true },
          { from: 1, to: 0, text: "'drain' event: resume", dashed: true },
          { from: 0, to: 1, text: 'write(next chunk)' },
        ] },
        { t: 'p', text: "Writing your own **Transform** is short. You receive a chunk, and hand the changed chunk to `callback`." },
        { t: 'code', lang: 'js', title: 'shout.js', code: `import { Readable, Transform } from 'node:stream';
import { pipeline } from 'node:stream/promises';

const shout = new Transform({
  transform(chunk, encoding, callback) {
    callback(null, chunk.toString().toUpperCase());
  },
});

await pipeline(Readable.from(['hello ', 'streams\\n']), shout, process.stdout);`, notes: [
          { line: 6, text: 'First argument is an error (null = fine), second is the output chunk' },
          { line: 10, text: 'process.stdout is a Writable: your terminal' },
        ], output: `HELLO STREAMS` },
        { t: 'diagram', kind: 'flow', direction: 'row', title: 'A stream pipeline holds only one chunk at a time', steps: [
      { label: 'Read file', sub: '64 KB chunk', tone: 'cyan' },
      { label: 'Gzip', sub: 'compresses the chunk', tone: 'violet' },
      { label: 'Write file', sub: 'if slow, reading pauses (backpressure)', tone: 'amber' },
    ] },
        { t: 'h', text: 'Reading a big file line by line' },
{ t: 'p', text: 'A stream hands you chunks, and a chunk can end in the middle of a line. When you care about lines, as with log files and CSV files, use the built-in `readline` module. It sits on top of a stream and gives you one complete line at a time, so memory stays small whatever the file size.' },
{ t: 'code', lang: 'js', title: 'warnings.js', code: `import { createReadStream, writeFileSync } from 'node:fs';
import { createInterface } from 'node:readline';

writeFileSync('app.log',
  'INFO start\\nWARN disk 81%\\nINFO request\\nWARN disk 93%\\n');

const lines = createInterface({
  input: createReadStream('app.log'),
  crlfDelay: Infinity,
});

let number = 0;
let warnings = 0;
for await (const line of lines) {
  number++;
  if (line.startsWith('WARN')) {
    warnings++;
    console.log(\`line \${number}: \${line}\`);
  }
}
console.log(\`\${warnings} warnings in \${number} lines\`);`, output: `line 2: WARN disk 81%
line 4: WARN disk 93%
2 warnings in 4 lines`, notes: [{ line: 4, text: 'Only to make a small file to read. A real log already exists' }, { line: 9, text: 'Treats the Windows line ending \\r\\n as one break' }, { line: 14, text: 'for await takes the next line when it is ready. Only the current line is held' }] },
        { t: 'h', text: 'http: a server with zero frameworks' },
        { t: 'p', text: "You built a basic server in the first lecture. Now add the part it was missing: reading a request body. **Express**, the framework you meet soon, is a thin layer over exactly this, so the raw version lets you answer 'what does Express do for me?'" },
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
          { line: 13, text: 'The request body arrives as a stream of chunks' },
          { line: 14, text: 'Bad JSON makes JSON.parse throw. Nothing catches it here, so the process crashes' },
          { line: 19, text: 'Fallback 404 - Express gives you this for free' },
        ] },
        { t: 'callout', kind: 'tip', title: 'Built-in fetch', text: "To call *other* servers from Node, use the global `fetch` you know from the browser (built on a library called undici). Also global: `AbortController`, `URL`, `structuredClone`, `crypto.randomUUID()` and `Blob`. You rarely need extra HTTP client packages for simple calls." },
        { t: 'quiz', q: 'You must copy a 4 GB video from one folder to another in a server. Best approach?', options: ['fs.readFileSync then writeFileSync', 'fs.promises.readFile then writeFile', 'stream.pipeline(createReadStream, createWriteStream)', 'Read it with JSON.parse'], answer: 2, why: 'Streaming keeps memory constant and handles backpressure. The other options load the entire file into memory (or block the loop).' },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Write a script that streams a text file line by line (use `node:readline`) and counts lines containing `ERROR`, writing the number to `report.txt`. Correct result: it works on a file larger than you would want in memory, and a missing input file prints a clear message and exits with code 1.' },
        { t: 'qa', items: [
          { q: 'require vs import - what are the real differences?', a: "`require` is synchronous, dynamic and returns whatever `module.exports` holds. `import` is statically analysed, asynchronous and gives live bindings; it supports top-level await and tree-shaking. ESM needs explicit file extensions and has no `__dirname`." },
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
      id: 'npm-package-json', title: 'npm, package.json and semver', minutes: 23, part: 'Part 3 · Tooling & Express',
      summary: 'Dependencies, lockfiles, scripts and version ranges, so you stop copy-pasting npm commands blindly.',
      blocks: [
        { t: 'h', text: 'What npm gives you' },
        { t: 'p', text: "npm is three things: a **registry** (a giant public database of packages), a **CLI** (`npm install`, `npm run`), and a **convention** (`package.json`). A **package** is a folder of reusable code that someone published. A **dependency** is a package your project needs. `package.json` is the **manifest**: the list of what your project is and needs." },
        { t: 'steps', items: [
          { title: 'Create the manifest', text: '`npm init -y` writes a starter `package.json`.' },
          { title: 'Add a package', text: '`npm install express` downloads it and records it under `dependencies`.' },
          { title: 'Look around', text: 'A `node_modules/` folder (the downloaded code) and `package-lock.json` (exact versions) appear.' },
          { title: 'Use it', text: "`import express from 'express';` and Node finds it inside `node_modules`." },
        ] },
        { t: 'diagram', kind: 'tree', title: 'Your dependencies have dependencies', root: { label: 'notes-api', children: [
          { label: 'express', sub: 'you asked for it', children: [
            { label: 'body-parser', sub: 'transitive' },
            { label: 'router', sub: 'transitive' },
          ] },
          { label: 'zod', sub: 'you asked for it' },
        ] } },
        { t: 'code', lang: 'json', title: 'package.json', code: `{
  "name": "notes-api",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "engines": { "node": ">=24" },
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
    "eslint": "^10.0.0",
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
        { t: 'h', text: 'What happens when you install and import' },
    { t: 'analogy', title: 'Ordering parts for a bike', text: 'You write "one chain, one brake set" on an order. The shop knows each part needs smaller parts, finds versions that fit together, delivers the boxes and hands you a receipt. `package.json` is the order, the registry is the warehouse, `node_modules` is the delivered boxes and the lockfile is the receipt.' },
    { t: 'diagram', kind: 'flow', direction: 'col', title: 'npm install express, step by step', steps: [
      { label: 'Read package.json and the lockfile', sub: 'what is wanted, what was chosen before', tone: 'cyan' },
      { label: 'Ask the registry', sub: 'which versions exist, what does each need?', tone: 'violet' },
      { label: 'Build the dependency tree', sub: 'pick versions that satisfy every range', tone: 'amber' },
      { label: 'Download and unpack', sub: 'into node_modules, checked against a stored fingerprint', tone: 'gray' },
      { label: 'Run install scripts, write the lockfile', sub: 'and update dependencies in package.json', tone: 'green' },
    ] },
    { t: 'p', text: 'When your code says `import express from \'express\'`, there is no path, so Node searches. It looks for `node_modules/express` in the file’s folder, then the parent folder, and so on up to the top. Inside the package, its own `package.json` says which file to load (the `exports` or `main` field).' },
    { t: 'table', title: 'How Node reads an import string', head: ['You write', 'Node treats it as', 'Where it looks'], rows: [
      ["`'./db.js'` or `'../db.js'`", 'Your own file', 'Relative to the current file. In ESM the extension is required'],
      ["`'node:fs'`", 'Built into Node', 'Nowhere on disk to install'],
      ["`'express'`", 'A package', '`node_modules`, walking up the folders'],
      ["`'date-fns/format'`", 'A part of a package', 'Whatever the package’s `exports` field allows'],
    ] },
    { t: 'code', lang: 'json', title: 'One entry inside package-lock.json (trimmed)', code: `"node_modules/express": {
  "version": "5.1.0",
  "resolved": "https://registry.npmjs.org/express/-/express-5.1.0.tgz",
  "integrity": "sha512-...",
  "dependencies": {
    "accepts": "^2.0.0",
    "body-parser": "^2.2.0"
  }
}`, notes: [
      { line: 2, text: 'The exact version chosen, not a range' },
      { line: 3, text: 'Where it was downloaded from' },
      { line: 4, text: 'A fingerprint of the file. If the download differs, the install fails' },
    ] },
        { t: 'h', text: 'Semantic versioning' },
        { t: 'p', text: "A version looks like `MAJOR.MINOR.PATCH`, e.g. `5.1.2`. This scheme is called **semver** (semantic versioning). Patch = bug fix, minor = new feature that keeps working code working, major = breaking change. The symbols in front of the version tell npm which upgrades are acceptable." },
        { t: 'table', title: 'Version range cheat-sheet', head: ['Range', 'Meaning', 'Matches (from 1.4.2)'], rows: [
          ['`1.4.2`', 'Exactly this', '1.4.2 only'],
          ['`^1.4.2`', 'Caret: no change to the leftmost non-zero digit (default)', '1.4.2 up to but not including 2.0.0'],
          ['`~1.4.2`', 'Tilde: patch updates only', '1.4.2 up to but not including 1.5.0'],
          ['`^0.4.2`', 'Caret with 0.x is stricter', '0.4.2 up to but not including 0.5.0'],
          ['`>=1.4 <2`', 'Explicit range', '1.4.0 up to 1.x'],
          ['`*` or `latest`', 'Anything', 'Dangerous in production'],
        ] },
        { t: 'hand', text: 'Read a version as `breaking . features . fixes`. The caret says "new features and fixes are welcome, but nothing that is allowed to break me". The tilde is stricter: "only fixes". It is a promise made by package authors, so tests still matter after an update.' },
        { t: 'h', text: 'The lockfile is not optional' },
        { t: 'p', text: "`package.json` says *what range* you accept. `package-lock.json` records the **exact** versions installed, including every transitive dependency. Commit it. Then your laptop, your teammate and the CI server all get identical `node_modules`. (**Transitive** means a dependency of a dependency. **CI**, continuous integration, is a server that installs and tests your code on every push.)" },
        { t: 'hand', text: '`package.json` is a shopping list that says "some kind of rice, 5 kg or so". The lockfile is the receipt listing the exact brand and batch bought. With the receipt, your laptop, your teammate\'s and the server all get identical ingredients.' },
        { t: 'compare', left: { title: 'npm install', tone: 'neutral', items: ['Resolves ranges, may update the lockfile', 'Use on your machine when adding packages', 'Keeps existing node_modules where possible'] }, right: { title: 'npm ci', tone: 'good', items: ['Installs exactly what the lockfile says', 'Fails if package.json and lockfile disagree', 'Deletes node_modules first: clean, repeatable', 'Use in CI and in Docker builds (Docker packages an app with everything it needs)'] } },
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
        { t: 'hand', text: "Never commit node_modules to git. Add both node_modules and .env to .gitignore from day one." },
        { t: 'callout', kind: 'warn', title: 'Supply-chain safety', text: "Every package you add runs code on your machine and in production. Check weekly downloads, maintenance, and name spelling (typosquatting is real, e.g. `expresss`). Avoid tiny packages for one-liners (`is-odd`). Consider `npm install --ignore-scripts` for untrusted packages and review `npm audit` in CI." },
        { t: 'h', text: 'Scripts in practice' },
        { t: 'code', lang: 'bash', title: 'Running scripts', code: `npm run dev              # runs the "dev" entry
npm start                # shortcut for "start"
npm test                 # shortcut for "test"
npm test -- --watch      # extra flags go after --
node --run dev           # Node 22+: run a script without npm`, notes: [
          { line: 1, text: 'Inside scripts, tools in node_modules/.bin are found by name' },
          { line: 4, text: 'Without the -- npm would keep the flag for itself' },
          { line: 5, text: 'Faster, but skips pre and post hooks' },
        ] },
        { t: 'p', text: "npm also runs **hooks** by name: if you define `pretest`, it runs before `test`, and `posttest` runs after. And remember that `.env` and `node_modules` belong in `.gitignore`, the file that tells Git what not to track (see the Git and GitHub topic)." },
        { t: 'h', text: 'Local, global and one-off tools' },
        { t: 'table', title: 'Where a tool gets installed', head: ['Way', 'Command', 'Use when'], rows: [
          ['Local (default)', '`npm i -D eslint`', 'The project needs it: version is shared with the team'],
          ['One-off', '`npx create-vite@latest`', 'Run once, for example a project generator'],
          ['Global', '`npm i -g <tool>`', 'A personal command you want in every folder'],
        ] },
        { t: 'quiz', q: 'Where should a testing library such as vitest go?', options: ['In `devDependencies`', 'In `dependencies`', 'Installed globally only', 'Copied into your source folder'], answer: 0, why: 'It is needed while developing and testing, not to run the app in production.' },
        { t: 'h', text: 'Upgrading without surprises' },
        { t: 'steps', items: [
          { title: 'See what is old', text: '`npm outdated` lists current, wanted (highest allowed by your range) and latest versions.' },
          { title: 'Safe updates', text: '`npm update` moves within your ranges. Run your tests, then commit the lockfile.' },
          { title: 'Major upgrades', text: 'Read the changelog or migration guide, then `npm install express@5` on a separate branch. Do one major at a time.' },
          { title: 'Fix a deep dependency', text: 'If a transitive package has a bug, the `overrides` field in `package.json` can force a fixed version until the parent updates.' },
        ] },
        { t: 'callout', kind: 'mistake', title: 'Merge conflict in package-lock.json', text: "Do not edit the lockfile by hand. Resolve `package.json` first, then run `npm install`: npm rebuilds a consistent lockfile for you." },
        { t: 'h', text: 'When installs go wrong' },
    { t: 'table', title: 'Common npm errors', head: ['Symptom', 'Likely cause', 'Fix'], rows: [
      ["`Cannot find package 'express'`", 'Never installed here, or you ran from another project', '`npm install` in the folder that has `package.json`'],
      ['`ERESOLVE unable to resolve dependency tree`', 'Two packages ask for versions of a **peer dependency** that cannot both be true', 'Upgrade the lagging package. `--legacy-peer-deps` only hides the problem'],
      ['`EACCES` on a global install', 'Writing to a system folder', 'Use a version manager such as nvm. Avoid `sudo npm`'],
      ['`npm ci` fails: lockfile out of sync', '`package.json` was edited by hand', 'Run `npm install` locally and commit the new lockfile'],
      ['Works locally, missing in production', 'A runtime package sits in `devDependencies`', '`npm install <pkg>` without `-D`'],
    ] },
    { t: 'p', text: 'A **peer dependency** is a package that a library expects *you* to install, so that there is only one copy. A React component library lists `react` as a peer: it must use your React, not bring its own.' },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'In an empty folder run `npm init -y`, then `npm install express`, then `npm ls --all`. Correct result: `package.json` shows `"express": "^5..."`, the tree lists many packages you never asked for, and after deleting `node_modules` the command `npm ci` brings back exactly the same versions.' },
        { t: 'h', text: 'Other package managers' },
        { t: 'p', text: "**pnpm** stores each package once on disk and links it, so installs are fast and disk-light and it blocks phantom dependencies. **Yarn** is the older alternative. **Bun** is a separate runtime with its own installer. Concepts (lockfile, semver, scripts) are identical, so what you learn here transfers. **Corepack**, a helper that pins the package manager version per project, shipped with Node up to version 24. From Node 25 it is no longer included, so install it with `npm i -g corepack` if you need it." },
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
      id: 'express-fundamentals', title: 'Express fundamentals', minutes: 31, part: 'Part 3 · Tooling & Express',
      summary: 'Routing, the middleware chain, built-in parsers, error handling and the Express 5 changes.',
      blocks: [
        { t: 'h', text: 'Why Express' },
        { t: 'p', text: "Express is a minimal web framework on top of `http`. It gives you three things: **routing** (match method + URL), **middleware** (functions in a pipeline) and a nicer `req`/`res` (`res.json`, `res.status`, `req.params`). Everything else (auth, validation, DB) you bring yourself. A **route** is a rule such as 'when a GET arrives for /api/notes, run this function'. Express **5** is the default on npm (`npm i express`), so this lecture uses its rules." },
        { t: 'h3', text: 'REST in one minute' },
        { t: 'p', text: "An **API** is the set of URLs your server offers to other programs. The common style is **REST**: URLs name things (**resources**, such as notes) and the HTTP method says what to do with them. **CRUD** stands for create, read, update, delete. The REST APIs and Auth topic goes further." },
        { t: 'table', title: 'A REST API for notes', head: ['Request', 'Does', 'Success status'], rows: [
          ['`GET /api/notes`', 'List notes', '200'],
          ['`GET /api/notes/5`', 'Read one', '200'],
          ['`POST /api/notes`', 'Create', '201'],
          ['`PATCH /api/notes/5`', 'Change some fields', '200'],
          ['`DELETE /api/notes/5`', 'Remove', '204 (no body)'],
        ] },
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
        { t: 'code', lang: 'js', title: 'update and delete (add above app.listen)', code: `app.patch('/api/notes/:id', (req, res) => {
  const note = notes.find((n) => n.id === Number(req.params.id));
  if (!note) return res.status(404).json({ error: 'Note not found' });
  const { title, done } = req.body ?? {};
  if (typeof title === 'string') note.title = title;
  if (typeof done === 'boolean') note.done = done;
  res.json(note);
});

app.delete('/api/notes/:id', (req, res) => {
  const index = notes.findIndex((n) => n.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Note not found' });
  notes.splice(index, 1);
  res.status(204).end();
});`, notes: [
          { line: 4, text: 'Take only the fields you allow. The ?? {} covers a request with no body' },
          { line: 14, text: '204 means success with nothing to send back' },
        ] },
        { t: 'code', lang: 'bash', title: 'Try it from a second terminal', code: `curl http://localhost:3000/api/notes

curl -X POST http://localhost:3000/api/notes \\
  -H 'Content-Type: application/json' \\
  -d '{"title":"Practise Express"}'

curl -X DELETE -i http://localhost:3000/api/notes/1`, notes: [
          { line: 3, text: '-X sets the method' },
          { line: 4, text: 'Without this header express.json() ignores the body' },
          { line: 5, text: '-d is the request body' },
        ] },
        { t: 'callout', kind: 'info', title: 'This data is temporary', text: "The `notes` array lives in the server's memory. Restart the server and your changes are gone. A database fixes that, two lectures from now. Also note that `notes.length + 1` can repeat an id after a delete; a database generates ids properly." },
        { t: 'analogy', title: 'An airport', text: 'A request is a passenger. Middleware are the stations in order: ticket check, security, passport. The route is the gate. Any station can turn the passenger back, and the error handler is the help desk everyone with a problem is sent to.' },
        { t: 'h', text: 'Routing in depth' },
        { t: 'table', title: 'Where the request data lives', head: ['Source', 'Property', 'Example URL / request', 'Value'], rows: [
          ['Path params', '`req.params`', '`/users/42` with route `/users/:id`', '`{ id: "42" }`'],
          ['Query string', '`req.query`', '`/search?q=node&page=2`', '`{ q: "node", page: "2" }`'],
          ['Body', '`req.body`', 'POST JSON `{ "name": "Asha" }`', '`{ name: "Asha" }`'],
          ['Headers', '`req.get("x")` / `req.headers`', 'Authorization: Bearer ...', 'string'],
          ['Cookies', '`req.cookies` (needs cookie-parser)', 'Cookie: sid=abc', 'object'],
        ] },
        { t: 'p', text: "Group related routes with `express.Router()` and mount (attach) them under a prefix. In the next example, `listNotes`, `getNote` and friends stand for your handler functions. Routers are mini-apps with their own **middleware**, which means functions that run on the way to your handler; the next section covers them." },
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
          { line: 14, text: 'router.param runs once whenever :id appears, a good place for validation' },
          { line: 21, text: 'Mounting prefix: GET /api/notes/5 reaches getNote' },
        ] },
        { t: 'quiz', q: 'A router is mounted with `app.use("/api/notes", router)`. Which URL does `router.get("/:id")` match?', options: ['`/5`', '`/api/notes/5`', '`/api/5`', '`/api/notes`'], answer: 1, why: 'The mount prefix is added in front of every path inside the router.' },
        { t: 'callout', kind: 'warn', title: 'Express 5 route-syntax changes', text: "Wildcards must be named: `app.get('/*splat', ...)` instead of `'*'`. `'/*splat'` does not match `/` itself; use `'/{*splat}'` for that. Optional segments use braces: `/:file{.:ext}`. Regex characters in path strings are no longer supported. Also: `req.query` is a getter, `res.status()` only accepts valid integer codes, and `app.del()` is removed." },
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
        { t: 'hand', text: 'Middleware is a line of checkpoints. Each one can look at the request, stamp it, send it back, or wave it on with `next()`. The order you write `app.use` is the order of the line, so the JSON reader must stand **before** the route that needs `req.body`.' },
        { t: 'diagram', kind: 'seq', title: 'The onion: what runs when', actors: ['Client', 'logger', 'auth', 'handler', 'errorHandler'], messages: [
          { from: 0, to: 1, text: 'GET /notes/5' },
          { from: 1, to: 2, text: 'next()' },
          { from: 2, to: 3, text: 'next() (token OK)' },
          { from: 3, to: 4, text: 'throw / next(err)' },
          { from: 4, to: 0, text: '500 JSON error', dashed: true },
        ] },
        { t: 'p', text: "In the example below, a **token** is a string the client sends to prove who it is, usually in the `Authorization` header. `verifyToken`, `requireAdmin` and `adminRouter` stand for your own code. How tokens are created and checked is covered in the REST APIs and Auth topic." },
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
          { line: 8, text: 'Forgetting next() makes the request hang until the client times out' },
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
        { t: 'h3', text: 'CORS: why the browser blocks your frontend' },
        { t: 'p', text: "An **origin** is protocol + host + port. A React app on `http://localhost:5173` and your API on `http://localhost:3000` are different origins. By default the browser will not let the page read the other origin's response. **CORS** (Cross-Origin Resource Sharing) is how the server says 'this origin is allowed', using response headers." },
        { t: 'diagram', kind: 'seq', title: 'A cross-origin POST with JSON', actors: ['Browser', 'API'], messages: [
          { from: 0, to: 1, text: 'OPTIONS (preflight): may I?' },
          { from: 1, to: 0, text: 'Allow-Origin, Allow-Methods', dashed: true },
          { from: 0, to: 1, text: 'POST /api/notes' },
          { from: 1, to: 0, text: '201 + Allow-Origin', dashed: true },
        ] },
        { t: 'hand', text: 'CORS is a rule enforced by the **browser**, not a wall around your server. The browser asks your API "may a page from that other origin read this?" and obeys the headers in your reply. Tools like curl never ask, so CORS is not a replacement for authentication.' },
        { t: 'code', lang: 'js', title: 'security basics (npm i cors helmet)', code: `import cors from 'cors';
import helmet from 'helmet';

app.use(helmet());
app.use(cors({ origin: ['http://localhost:5173'] }));`, notes: [
          { line: 4, text: 'Adds protective response headers with sensible defaults' },
          { line: 5, text: 'An allow-list. CORS protects browser users only: curl ignores it' },
        ] },        { t: 'quiz', q: 'A middleware neither calls next() nor sends a response. What happens?', options: ['Express skips to the next one', 'The request hangs until the client times out', 'Express returns 500', 'Express returns 404'], answer: 1, why: 'Express has no timeout of its own; control only moves on via next() or a response. Always do one or the other.' },
        { t: 'h', text: 'Error handling' },
        { t: 'p', text: "An error-handling middleware has **four** arguments: `(err, req, res, next)`. Express identifies it by that count of parameters (its **arity**). It must be registered **after** all routes. In Express 4, async handlers that throw were not caught (you needed `next(err)` or a wrapper). In **Express 5**, a rejected promise or thrown error in an async handler is passed to the error handler automatically." },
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
          { line: 17, text: 'Catch-all 404 handler sits after the routes' },
          { line: 20, text: 'The 4-parameter signature is what makes it an error handler' },
          { line: 21, text: 'If headers already went out, delegate to default handler' },
          { line: 25, text: 'Never leak stack traces or DB messages to clients on 5xx' },
        ] },
        { t: 'callout', kind: 'mistake', title: 'Express 4 projects', text: "If you maintain Express 4 code, an error thrown in an `async` handler is not caught: it becomes an unhandled promise rejection, which by default stops the whole process. Wrap them (`const wrap = (fn) => (req, res, next) => fn(req, res, next).catch(next)`) or use the `express-async-errors` package. In Express 5 this wrapper is unnecessary." },
        { t: 'h', text: 'One small app, five requests, traced' },
{ t: 'p', text: 'Now put the pieces together and watch where each request goes. This file is complete. It sends its own test requests, so you can run it with `node app.js` and compare.' },
{ t: 'code', lang: 'js', title: 'app.js', code: `import express from 'express';

const app = express();

// 1. logger: runs first for every request
app.use((req, res, next) => {
  res.on('finish', () =>
    console.log(req.method, req.originalUrl, res.statusCode));
  next();
});

// 2. body reader: fills req.body from JSON
app.use(express.json());

const notes = [{ id: 1, title: 'Learn Node' }];

app.post('/api/notes', (req, res) => {
  const title = req.body?.title;
  if (typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({ error: 'title is required' });
  }
  const note = { id: notes.length + 1, title: title.trim() };
  notes.push(note);
  res.status(201).json(note);
});

app.get('/api/notes/:id', (req, res) => {
  const note = notes.find((n) => n.id === Number(req.params.id));
  if (!note) return res.status(404).json({ error: 'Note not found' });
  res.json(note);
});

app.get('/api/boom', () => {
  throw new Error('database password is wrong');
});

// 3. nothing matched
app.use((req, res) => res.status(404).json({ error: 'Route not found' }));

// 4. error handler: four parameters, registered last
app.use((err, req, res, next) => {
  const status = err.status ?? 500;
  if (status >= 500) console.error(err.message);
  res.status(status).json({
    error: status >= 500 ? 'Internal server error' : 'Bad request',
  });
});

const server = app.listen(3000, async () => {
  const send = async (method, path, body) => {
    const res = await fetch('http://localhost:3000' + path, {
      method,
      headers: body ? { 'Content-Type': 'application/json' } : {},
      body,
    });
    console.log('  ->', res.status, await res.text());
  };
  await send('POST', '/api/notes', '{"title":"Practise"}');
  await send('POST', '/api/notes', '{}');
  await send('POST', '/api/notes', '{oops');
  await send('GET', '/api/notes/99');
  await send('GET', '/api/boom');
  server.close();
});`, output: `POST /api/notes 201
  -> 201 {"id":2,"title":"Practise"}
POST /api/notes 400
  -> 400 {"error":"title is required"}
POST /api/notes 400
  -> 400 {"error":"Bad request"}
GET /api/notes/99 404
  -> 404 {"error":"Note not found"}
database password is wrong
GET /api/boom 500
  -> 500 {"error":"Internal server error"}`, notes: [{ line: 19, text: 'Validation: never trust that the client sent what you expect' }, { line: 34, text: 'A bug or a failed database call looks like this' }, { line: 42, text: 'Errors from express.json() carry status 400' }, { line: 43, text: 'The real reason goes to your log, not to the client' }] },
{ t: 'table', title: 'The path of each request', head: ['Request', 'Passed through', 'Who answered'], rows: [
  ['Good POST', 'logger, json, POST route', 'The route: 201'],
  ['POST `{}`', 'logger, json, POST route', 'The route: 400, because `title` is missing'],
  ['POST `{oops`', 'logger, json (fails to parse), error handler', 'The error handler: 400. The route never ran'],
  ['GET `/api/notes/99`', 'logger, json (no body, skips), GET route', 'The route: 404'],
  ['GET `/api/boom`', 'logger, json, route throws, error handler', 'The error handler: 500'],
] },
{ t: 'p', text: 'As an app grows, one handler is usually split in two. The **controller** is the part that deals with `req` and `res`. The **service** holds the actual rules (for example "a free user may keep 100 notes") and knows nothing about HTTP. The diagram below uses those two words, and a later lecture builds the folders.' },
        { t: 'h', text: 'Request lifecycle end to end' },
        { t: 'diagram', kind: 'flow', title: 'What happens when a user calls POST /api/notes', direction: 'col', steps: [
          { label: 'TCP + HTTP parsed', sub: 'llhttp builds req / res objects', tone: 'gray' },
          { label: 'Global middleware', sub: 'logger, helmet, cors, json body parser', tone: 'violet' },
          { label: 'Router match', sub: 'method + path to the right handler', tone: 'cyan' },
          { label: 'Route middleware', sub: 'auth, input validation', tone: 'amber' },
          { label: 'Controller then service then DB', sub: 'business logic, await db.query', tone: 'green' },
          { label: 'res.status(201).json(...)', sub: 'serialize and send', tone: 'pink' },
        ], edges: ['', '', '', '', ''] },
        { t: 'hand', text: "Status codes to remember: 200 OK, 201 Created, 204 No Content, 400 Bad Request, 401 Unauthenticated, 403 Forbidden, 404 Not Found, 409 Conflict, 422 Unprocessable, 429 Too Many Requests, 500 Server Error." },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Build `GET`, `POST` and `DELETE` for `/api/notes` with a logger middleware and an error handler. Correct result: every request is logged once, a missing title gives 400, an unknown id 404, and a thrown error gives a 500 JSON reply without a stack trace.' },
        { t: 'qa', items: [
          { q: 'What is middleware in Express?', a: "A function with access to req, res and next. It runs in the order registered; it can modify the request/response, end the cycle, or call next(). Examples: logging, auth, body parsing, CORS." },
          { q: 'How does Express recognise an error-handling middleware?', a: "By having exactly four parameters (err, req, res, next). It must be registered after the routes it should handle errors for." },
          { q: 'Difference between app.use and app.get?', a: "`app.use(path, fn)` matches any HTTP method and any path starting with the prefix. `app.get(path, fn)` matches only GET and the full path pattern." },
          { q: 'put vs patch?', a: "PUT replaces the whole resource (idempotent), PATCH changes only the supplied fields. **Idempotent** means repeating the request leaves the same result as sending it once. PUT and DELETE are defined as idempotent; POST is not, and PATCH is not guaranteed to be (think of 'add 1 to the count')." },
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
      id: 'structure-config-validation', title: 'Project structure, config and validation', minutes: 23, part: 'Part 4 · Building Real APIs',
      summary: 'Routes, controllers, services, env config and zod validation: how a clean Node API is laid out.',
      blocks: [
        { t: 'h', text: 'From one file to layers' },
        { t: 'p', text: "Tutorials keep everything in `server.js`. Real projects split responsibilities so each file has one reason to change. The most common beginner-friendly layout is **routes, controllers, services**, plus a data-access layer (the code that reads and writes the database, often called a **repository**)." },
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
        { t: 'analogy', title: 'In real life', text: "Restaurant: **route** = menu card (which dish is served where), **controller** = waiter (takes the order, brings the dish), **service** = chef (the real recipe and rules), **repository** = storeroom (fetching the ingredients). The waiter shouldn't need to know the recipe, and the chef shouldn't have to talk to the customer." },
        { t: 'p', text: "The code ahead uses an `AppError` class and two final middleware. This is the file that provides them (the same idea as in the Express lecture, now in its own module)." },
        { t: 'code', lang: 'js', title: 'src/middleware/errors.js', code: `export class AppError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export const notFound = (req, res) =>
  res.status(404).json({ error: 'Route not found' });

export function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);
  const status = err.status ?? 500;
  if (status >= 500) console.error(err);
  res.status(status).json({
    error: status >= 500 ? 'Internal server error' : err.message,
  });
}`, notes: [
          { line: 1, text: 'extends Error keeps the stack trace' },
          { line: 11, text: 'Four parameters: this is what marks it as an error handler' },
          { line: 13, text: 'express.json() errors already carry a status, such as 400 for bad JSON' },
        ] },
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
          { line: 8, text: 'Limit body size: default is 100kb, make it explicit' },
          { line: 9, text: 'Hosting platforms call /health to check that the app is alive' },
          { line: 20, text: 'Only server.js knows about ports, so tests can use the app without one' },
          { line: 22, text: 'SIGTERM is the "please stop" signal: finish current requests, then exit' },
        ] },
        { t: 'code', lang: 'js', title: 'controller + service split', code: `// controllers/notes.controller.js
import * as notesService from '../services/notes.service.js';

export async function createNote(req, res) {
  const note = await notesService.create(req.user.id, req.valid.body); // the validated copy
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
          { line: 13, text: 'Services know nothing about req/res, so they are easy to unit-test and reuse (CLI, queue worker)' },
        ] },
        { t: 'hand', text: 'The test for the split: could this function run without a web request at all, say from a script? If yes, it belongs in the **service**. Anything that touches `req` or `res` stays in the controller.' },
        { t: 'p', text: 'Two layers have not been shown yet: the route file, which maps URLs to controller functions, and the repository, the only file that knows the database. With them, every arrow in the folder picture is real code.' },
    { t: 'codetabs', tabs: [
      { label: 'routes/notes.routes.js', lang: 'js', code: `import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { createNoteBody } from '../schemas/note.schema.js';
import { createNote } from '../controllers/notes.controller.js';

const router = Router();
router.post('/', requireAuth, validate({ body: createNoteBody }), createNote);

export default router;` },
      { label: 'repositories/notes.repo.js', lang: 'js', code: `import { pool } from '../config/db.js';

export async function countByUser(userId) {
  const { rows } = await pool.query(
    'SELECT count(*)::int AS total FROM notes WHERE user_id = $1',
    [userId],
  );
  return rows[0].total;
}

export async function insert({ userId, title, tags }) {
  const { rows } = await pool.query(
    'INSERT INTO notes (user_id, title, tags) VALUES ($1, $2, $3) RETURNING *',
    [userId, title, tags],
  );
  return rows[0];
}` },
    ] },
    { t: 'callout', kind: 'info', title: 'Reading those two files', text: 'Because the route runs `validate`, the controller passes on `req.valid.body`, the checked copy, never the raw `req.body`. `pool` is the database connection from the PostgreSQL lecture, and `$1`, `$2` are placeholders that keep user input out of the SQL text.' },
    { t: 'diagram', kind: 'seq', title: 'POST /api/notes through the layers', actors: ['Route', 'Controller', 'Service', 'Repository', 'Database'], messages: [
      { from: 0, to: 1, text: 'auth and validation passed' },
      { from: 1, to: 2, text: 'create(7, { title: "Milk", tags: [] })' },
      { from: 2, to: 3, text: 'countByUser(7)' },
      { from: 3, to: 4, text: 'SELECT count(*)' },
      { from: 3, to: 2, text: '12 (under the limit of 100)', dashed: true },
      { from: 2, to: 3, text: 'insert(...)' },
      { from: 3, to: 4, text: 'INSERT ... RETURNING *' },
      { from: 1, to: 0, text: '201 + the new note', dashed: true },
    ] },
    { t: 'table', title: 'Where does this line of code belong?', head: ['Line of code', 'Layer', 'Why'], rows: [
      ['`res.status(201).json(note)`', 'Controller', 'It speaks HTTP'],
      ['"Free users may keep 100 notes"', 'Service', 'A business rule, true for any caller'],
      ['`SELECT ... WHERE user_id = $1`', 'Repository', 'Knows the database'],
      ['`router.post("/", ...)`', 'Route', 'Maps method and path'],
      ['"title must be 1 to 120 characters"', 'Schema', 'Shape of the input'],
    ] },
        { t: 'h', text: 'Configuration and environment variables' },
        { t: 'p', text: "The **12-factor** rule: config that changes between environments (ports, DB URLs, API keys) lives in **environment variables**, not in code. Read them via `process.env`; every value is a **string** (or undefined). ('12-factor' is a well-known list of guidelines for web apps.) A **secret** is any value that grants access, such as a password or API key. `JWT_SECRET` below is the key used to sign login tokens." },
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
        { t: 'callout', kind: 'mistake', title: 'Secrets in git', text: "Committing `.env` (or a key hard-coded in code) is how huge surprise cloud bills happen. Bots scan GitHub within minutes. Commit a `.env.example` with fake values, git-ignore the real file, and rotate any secret that ever leaked, deleting the commit is not enough." },
        { t: 'h', text: 'Validate everything that crosses a boundary with zod' },
        { t: 'p', text: "`req.body` can be anything the internet sends (and TypeScript types, if you use them, do not exist at runtime). **zod** (`npm i zod`) validates data while the program runs. You describe the expected shape (a **schema**), and it gives you back the checked, converted result. Use it for the environment, request bodies, query strings and external API responses." },
        { t: 'hand', text: 'Zod is a bouncer with a guest list. You describe what a valid request looks like once, and anything that does not match is turned away at the door with a reason. Past the door, your code can trust the data and stop writing `if` checks everywhere.' },
        { t: 'code', lang: 'js', title: 'zod in ten lines', code: `import { z } from 'zod';

const User = z.object({
  name: z.string().min(2),
  age: z.coerce.number().int().min(13),
});

console.log(User.safeParse({ name: 'Asha', age: '21', admin: true }).data);

const bad = User.safeParse({ name: 'A', age: 'ten' });
console.log(bad.success);
for (const i of bad.error.issues) {
  console.log(i.path.join('.'), '-', i.message);
}`, notes: [
          { line: 5, text: 'coerce converts the text "21" into the number 21' },
          { line: 8, text: 'The unknown admin key is dropped from the result' },
          { line: 12, text: 'Each issue says which field failed and why' },
        ], output: `{ name: 'Asha', age: 21 }
false
name - Too small: expected string to have >=2 characters
age - Invalid input: expected number, received NaN` },
        { t: 'code', lang: 'js', title: 'config/env.js', code: `import { z } from 'zod';

const schema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().positive().default(3000),
  DATABASE_URL: z.url(),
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
  email: z.email().optional(),
});

router.post('/', validate({ body: createNoteBody }), async (req, res) => {
  const note = await notesService.create(req.user.id, req.valid.body);
  res.status(201).json(note);
});`, notes: [
          { line: 3, text: 'A middleware factory: takes schemas, returns (req,res,next)' },
          { line: 6, text: 'zod strips unknown keys by default, a free defence against mass assignment (a user sneaking in fields like isAdmin)' },
          { line: 14, text: 'Never assign to req.query in Express 5; keep parsed values elsewhere' },
          { line: 21, text: 'trim() then min(1) rejects blank-looking titles' },
          { line: 27, text: 'Handler can trust req.valid.body: shape and types are guaranteed' },
        ] },
        { t: 'quiz', q: 'A request fails validation. Which status code fits best?', options: ['500, the server crashed', '200, with an error message inside', '400, the client sent bad input', '404, the route is missing'], answer: 2, why: '4xx says the problem is in the request. A 500 would suggest a fault in your server and would mislead whoever is debugging.' },
        { t: 'quiz', q: 'Why validate `process.env` at startup instead of reading it ad hoc?', options: ['It makes Node faster', 'process.env values are strings and may be missing; failing fast gives clear errors and typed values', 'zod encrypts secrets', 'Node requires it'], answer: 1, why: 'Environment variables are untyped strings. A schema converts and checks them once, so the rest of the code can rely on correct values.' },
        { t: 'hand', text: "Rule of thumb: validate at the edge (HTTP, env, queue messages), trust inside. There is no need to re-validate in every function." },
        { t: 'table', title: 'Setup mistakes', head: ['Symptom', 'Likely cause', 'Fix'], rows: [
      ['`env.PORT + 1` gives `40001`', 'The value is still the string "4000"', '`z.coerce.number()`'],
      ['Variables are `undefined`', '`.env` was never loaded, or you started from another folder', '`node --env-file=.env ...` from the project root'],
      ['`process.env.DEBUG = "false"` still turns debugging on', 'Any non-empty string is truthy', 'Compare with `=== "true"`, or use `z.stringbool()`'],
      ['`req.body` is `undefined` in validation', '`express.json()` is registered after the router', 'Register it first'],
    ] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Split your notes server into these folders, with an in-memory array behind the repository. Start it without `JWT_SECRET`. Correct result: it refuses to start and names the missing variable. With it set, `POST /api/notes` with `{"title":"   "}` gives **400** listing the `title` field, and a valid body gives **201**. Later, swapping the array for a database changes only the repository file.' },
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
      id: 'postgres-with-node', title: 'Working with PostgreSQL', minutes: 31, part: 'Part 4 · Building Real APIs',
      summary: 'The pg driver, connection pools, parameterised queries, transactions, and when an ORM helps.',
      blocks: [
        { t: 'h', text: 'Just enough SQL to follow along' },
        { t: 'p', text: "A **database** stores data safely on disk so it survives restarts. **PostgreSQL** (or Postgres) is a **relational** database: data lives in **tables** made of **rows** and **columns**, and you talk to it in a language called **SQL**. The SQL and PostgreSQL topic teaches it properly; here is what this lecture needs." },
        { t: 'table', title: 'Five SQL statements', head: ['Statement', 'Does'], rows: [
          ['`CREATE TABLE ...`', 'Define a table and its columns'],
          ['`SELECT ... FROM t WHERE ...`', 'Read matching rows'],
          ['`INSERT INTO t (...) VALUES (...)`', 'Add a row'],
          ['`UPDATE t SET ... WHERE ...`', 'Change matching rows'],
          ['`DELETE FROM t WHERE ...`', 'Remove matching rows'],
        ] },
        { t: 'code', lang: 'sql', title: 'schema.sql: the tables used below', code: `CREATE TABLE notes (
  id         integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id    integer NOT NULL,
  title      text NOT NULL,
  tags       text[] NOT NULL DEFAULT '{}',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE accounts (
  id      integer PRIMARY KEY,
  credits integer NOT NULL CHECK (credits >= 0)
);`, notes: [
          { line: 2, text: 'The database numbers rows itself. PRIMARY KEY = unique identifier' },
          { line: 4, text: 'NOT NULL: the value is required' },
          { line: 6, text: 'timestamptz = date and time with time zone handling' },
          { line: 11, text: 'CHECK: the database itself refuses negative balances' },
        ] },
        { t: 'steps', items: [
          { title: 'Get a Postgres', text: 'Install it from postgresql.org, use a free hosted one (Neon, Supabase), or run it with Docker: `docker run -e POSTGRES_PASSWORD=secret -p 5432:5432 -d postgres`.' },
          { title: 'Note the connection string', text: '`postgres://user:password@host:5432/dbname`. This is your `DATABASE_URL`.' },
          { title: 'Create the tables', text: 'Create a database (`createdb notes`, or from your provider\'s dashboard), then run `psql "$DATABASE_URL" -f schema.sql`.' },
          { title: 'Add the driver', text: '`npm install pg`. A **driver** is the library that speaks the database\'s network protocol.' },
        ] },
        { t: 'h', text: 'Three ways to talk to Postgres' },
        { t: 'table', title: 'Driver vs query builder vs ORM', head: ['Level', 'Examples', 'You write', 'Good for'], rows: [
          ['Driver', '`pg` (node-postgres), `postgres`', 'Raw SQL strings', 'Learning, full control, performance-critical queries'],
          ['Query builder', 'Knex, Kysely', 'JS chain that produces SQL', 'Dynamic filters, type safety (Kysely)'],
          ['ORM', 'Prisma, Drizzle, Sequelize, TypeORM', 'Models or a schema file', 'Fast CRUD, migrations, typed results'],
        ] },
        { t: 'p', text: "**ORM** means Object-Relational Mapper: you work with JavaScript objects and it writes the SQL. A **migration** is a file describing one change to the table structure." },
        { t: 'p', text: "Start with the `pg` driver so you understand what happens under every ORM. ORMs still send SQL to a connection pool; they just write it for you." },
        { t: 'analogy', title: 'A taxi stand', text: 'Opening a database connection is buying a new car for each trip. A pool is a stand with a few taxis: take one, make the trip, bring it back. Forget to bring it back and soon the stand is empty and everyone waits.' },
        { t: 'h', text: 'Connection pool: never open a connection per request' },
        { t: 'p', text: "Opening a Postgres connection costs a TCP handshake, auth and a new server process on the database side. A `Pool` keeps a handful of connections open and lends them out. Create **one pool per process** and share it." },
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
        { t: 'hand', text: 'A pool is a small rack of already-open phone lines to the database. A request borrows one, talks, and hangs it back. If your code forgets to hand a line back, the rack slowly empties and every new request waits forever with no error.' },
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
        { t: 'quiz', q: 'Why are `$1` placeholders safe against SQL injection?', options: ['They remove all quotes from your data', 'They encrypt the query', 'They only allow numbers', 'The values are sent separately and are never read as SQL'], answer: 3, why: 'The database receives the command and the data apart, so text typed by a user can only ever be data.' },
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
          { line: 4, text: 'pg returns { rows, rowCount, fields }; destructure what you need' },
          { line: 26, text: 'Check ownership in the WHERE clause: authorisation lives in the query' },
        ] },
        { t: 'callout', kind: 'tip', title: 'Types gotcha', text: "`BIGINT` and `NUMERIC` come back as **strings** (JS numbers cannot hold 64-bit ints safely). `TIMESTAMPTZ` becomes a JS `Date`. (A `bigint` column is a very large whole number.) `COUNT(*)` is a bigint, so you get `'42'`: cast with `::int` in SQL or `Number()` in JS." },
        { t: 'h3', text: 'What the injection actually does' },
{ t: 'p', text: 'Follow the attack once, with the text the database receives. The attacker types `\' OR \'1\'=\'1` into the email box.' },
{ t: 'table', title: 'Same input, two very different queries', head: ['Method', 'SQL text sent', 'Result'], rows: [
  ['String joining', '`SELECT * FROM users WHERE email = \'\' OR \'1\'=\'1\'`', 'The condition is always true: **every user** is returned'],
  ['`$1` placeholder', '`SELECT * FROM users WHERE email = $1` plus the value, separately', 'Looks for a user whose email is literally that odd text: no rows'],
] },
{ t: 'p', text: 'In the first case the quote typed by the attacker closed your string early, and the rest of their input became part of the command.' },
{ t: 'h3', text: 'A sort order from the user: use an allow-list' },
{ t: 'code', lang: 'js', title: 'safe ORDER BY', code: `const SORTS = {
  newest: 'created_at DESC',
  title: 'title ASC',
};

export function listSql(sort) {
  const order = Object.hasOwn(SORTS, sort) ? SORTS[sort] : SORTS.newest;
  return \`SELECT id, title FROM notes WHERE user_id = $1 ORDER BY \${order}\`;
}

console.log(listSql('title'));
console.log(listSql('title; DROP TABLE notes'));`, output: `SELECT id, title FROM notes WHERE user_id = $1 ORDER BY title ASC
SELECT id, title FROM notes WHERE user_id = $1 ORDER BY created_at DESC`, notes: [{ line: 7, text: 'The user only picks a key. The SQL words are always your own' }] },
        { t: 'h', text: 'Turning database errors into HTTP responses' },
        { t: 'p', text: "Postgres rejects bad data with an error that carries a five-character `code`. Translate the ones you expect into helpful statuses, and let the rest become a 500." },
        { t: 'code', lang: 'js', title: 'services/users.service.js', code: `import { query } from '../db/pool.js';
import { AppError } from '../middleware/errors.js';

export async function register(email) {
  try {
    const { rows } = await query(
      'INSERT INTO users (email) VALUES ($1) RETURNING id, email',
      [email],
    );
    return rows[0];
  } catch (err) {
    if (err.code === '23505') {
      throw new AppError(409, 'Email already registered');
    }
    throw err;
  }
}`, notes: [
          { line: 7, text: 'Assumes a users table with a UNIQUE email column' },
          { line: 12, text: '23505 = unique_violation. 23503 = foreign_key_violation' },
          { line: 15, text: 'Unknown errors keep travelling to the central handler' },
        ] },
        { t: 'p', text: "Notice that we did not first run a SELECT to see whether the email exists. Two requests could both pass that check at the same moment. The unique rule in the database cannot be raced." },
        { t: 'h', text: 'Transactions: all or nothing' },
        { t: 'p', text: "A **transaction** is a group of statements that all succeed or all get undone: `BEGIN` starts it, `COMMIT` saves it, `ROLLBACK` cancels it. Pool queries may use different connections each time, so a transaction needs **one dedicated client** checked out of the pool. Always release it in `finally`." },
        { t: 'hand', text: 'All statements in a transaction must go through the **same borrowed connection**. `pool.query` may pick a different line each time, so your `BEGIN` and your update could happen in separate conversations. Take one `client`, use it for everything, then release it.' },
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
    const credit = await client.query(
      'UPDATE accounts SET credits = credits + $1 WHERE id = $2',
      [amount, toId],
    );
    if (credit.rowCount !== 1) throw new Error('Receiver not found');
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
          { line: 16, text: 'No matching receiver must also fail, or the credits vanish' },
          { line: 20, text: 'Any failure rolls back both updates' },
          { line: 22, text: 'Forgetting release() leaks connections until the pool is exhausted and the app freezes' },
        ] },
        { t: 'diagram', kind: 'seq', title: 'A transaction that fails half way', actors: ['App', 'One pooled client', 'Postgres'], messages: [
      { from: 0, to: 1, text: 'pool.connect()' },
      { from: 1, to: 2, text: 'BEGIN' },
      { from: 1, to: 2, text: 'UPDATE: take money from A' },
      { from: 1, to: 2, text: 'UPDATE: give money to B (fails)' },
      { from: 1, to: 2, text: 'ROLLBACK: A is unchanged again' },
      { from: 0, to: 1, text: 'client.release()' },
    ] },
        { t: 'h', text: 'Migrations and ORMs' },
        { t: 'p', text: "Schema changes should be **versioned files** applied in order (migrations), never manual edits in production. Tools: `node-pg-migrate`, Knex migrations, Prisma Migrate, Drizzle Kit. An ORM adds models and typed results; the trade-off is hidden SQL, so learn to read the queries it generates. The classic trap is the **N+1 problem**: one query for a list, then one more query for every item in it." },
        { t: 'codetabs', tabs: [
          { label: 'Prisma 7', lang: 'ts', code: `// models live in schema.prisma; run: npx prisma migrate dev
// then: npx prisma generate
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from './generated/prisma/client'; // your output path

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});
const prisma = new PrismaClient({ adapter });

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
        { t: 'hand', text: "Interview tip: the answer to 'ORM vs raw SQL?' is 'both, depending on the situation'. ORM for 90% CRUD, raw SQL for reports and tuned queries. Explain the trade-offs rather than picking a side." },
        { t: 'quiz', q: 'Your API hangs under load and logs show no errors. Pool max is 10. A likely cause?', options: ['Postgres is down', 'A code path calls pool.connect() and never calls client.release()', 'SELECT queries are too fast', 'Missing semicolons'], answer: 1, why: 'Leaked clients are never returned, so after 10 leaks every new query waits forever for a free connection.' },
        { t: 'h', text: 'The N+1 problem, counted' },
{ t: 'p', text: 'You want a list of notes with each author\'s name. The obvious loop asks the database once for the list and once more **per note**. Here a fake database counts the queries, so you can run it without Postgres.' },
{ t: 'code', lang: 'js', title: 'nplus1.js', code: `const users = [{ id: 1, name: 'Asha' }, { id: 2, name: 'Ravi' }];
const notes = [
  { id: 10, userId: 1, title: 'Milk' },
  { id: 11, userId: 2, title: 'Rent' },
  { id: 12, userId: 1, title: 'Gym' },
];
let count = 0;
const db = {
  allNotes: async () => { count++; return notes; },
  userById: async (id) => { count++; return users.find((u) => u.id === id); },
  usersByIds: async (ids) => {
    count++;
    return users.filter((u) => ids.includes(u.id));
  },
};

// N+1: one query for the list, then one more for every note
for (const note of await db.allNotes()) {
  await db.userById(note.userId);
}
console.log('loop version:', count, 'queries');

// Fixed: one query for the list, one for all the authors together
count = 0;
const list = await db.allNotes();
const ids = [...new Set(list.map((n) => n.userId))];
const found = await db.usersByIds(ids);
const byId = new Map(found.map((u) => [u.id, u]));
console.log('batch version:', count, 'queries');
console.log(list.map((n) => n.title + ' by ' + byId.get(n.userId).name));`, output: `loop version: 4 queries
batch version: 2 queries
[ 'Milk by Asha', 'Rent by Ravi', 'Gym by Asha' ]`, notes: [{ line: 19, text: 'This line runs once per note' }, { line: 26, text: 'Set removes repeated ids' }, { line: 28, text: 'A Map from id to user makes joining the two lists cheap' }] },
{ t: 'p', text: 'With 3 notes the difference is 4 against 2. With 500 notes it is 501 against 2, and every query is a round trip over the network. In real SQL, the second query is `SELECT id, name FROM users WHERE id = ANY($1)`, or you fetch both together with a `JOIN`.' },
{ t: 'h', text: 'A migration file, concretely' },
{ t: 'p', text: 'Your app is live and notes need a `done` flag. You do not type the change into the production database by hand. You add a numbered file to the project, so every copy of the database (yours, your teammate\'s, the live one) receives the same change in the same order.' },
{ t: 'code', lang: 'sql', title: 'migrations/002_add_done_to_notes.sql', code: `-- up: apply the change
ALTER TABLE notes ADD COLUMN done boolean NOT NULL DEFAULT false;

-- down (usually a separate file): undo it
-- ALTER TABLE notes DROP COLUMN done;`, notes: [{ line: 2, text: 'The default fills existing rows, so NOT NULL does not fail' }] },
{ t: 'steps', items: [
  { title: 'Write the file', text: 'Give it the next number. Never edit a migration that has already run somewhere: write a new one.' },
  { title: 'Run the tool', text: 'It reads a small table in your database that lists which migrations have run.' },
  { title: 'Apply the missing ones', text: 'In order, then record them in that table. Running the tool twice does nothing the second time.' },
] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Write `transfer(fromId, toId, amount)` using one client and `BEGIN` / `COMMIT` / `ROLLBACK`, with a `CHECK (credits >= 0)` on the table. Correct result: a valid transfer changes both rows, an overdraft changes neither, and the client is released in `finally` both times.' },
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
      id: 'redis-with-node', title: 'Redis: caching and shared state', minutes: 22, part: 'Part 4 · Building Real APIs',
      summary: 'The in-memory store behind caches, sessions, rate limits and queues, used properly from Node.',
      blocks: [
        { t: 'p', text: "**Redis** is a server that keeps data in memory and answers in well under a millisecond on a local network. You talk to it with short commands. It shows up in backend job posts because one tool solves several problems: caching, sessions, rate limits, queues and live leaderboards." },
        { t: 'diagram', kind: 'graph', title: 'Why a shared store', nodes: [
          { id: 'a', label: 'API instance 1', x: 20, y: 20, tone: 'cyan' },
          { id: 'b', label: 'API instance 2', x: 20, y: 80, tone: 'cyan' },
          { id: 'r', label: 'Redis', x: 55, y: 50, tone: 'red' },
          { id: 'd', label: 'Database', x: 88, y: 50, tone: 'green' },
        ], edges: [
          { from: 'a', to: 'r', label: 'check first', directed: true },
          { from: 'b', to: 'r', label: 'same data', directed: true },
          { from: 'r', to: 'd', label: 'on a miss the API reads here', directed: false },
        ], caption: 'A Map inside one Node process is invisible to the others. Redis is memory that every instance shares.' },
        { t: 'analogy', title: 'The whiteboard next to the filing room', text: "The database is the filing room: complete and safe, but a walk away. Redis is the whiteboard by your desks: tiny, instant, shared by the team, and things on it get wiped. Keep copies and short-lived notes there, not your only record." },

        { t: 'h', text: 'How Redis works inside' },
    { t: 'p', text: 'A normal database keeps data on disk and reads pieces into memory when needed. Redis keeps **all** of it in memory. One main thread takes commands from every client and runs them one at a time. Each command is tiny, so a queue of them clears extremely fast, and no two commands can ever interfere.' },
    { t: 'diagram', kind: 'flow', direction: 'row', title: 'Many clients, one line', steps: [
      { label: 'App servers', sub: 'send commands over TCP, port 6379', tone: 'cyan' },
      { label: 'Command queue', sub: 'first come, first served', tone: 'amber' },
      { label: 'Main thread', sub: 'runs one command fully', tone: 'violet' },
      { label: 'Data in RAM', sub: 'optionally saved to disk', tone: 'green' },
    ] },
    { t: 'p', text: 'To try it, install Redis from redis.io (on Windows use WSL or a hosted free instance), start `redis-server` in one terminal and `redis-cli` in another. Typing `PING` should answer `PONG`. The one catch of the single thread: a slow command makes **everyone** wait.' },
        { t: 'h', text: 'Keys, values and expiry' },
        { t: 'p', text: "Every item has a **key**, often named with colons such as `user:42:cart`. A **TTL** (time to live) makes the key delete itself. Try these in `redis-cli`, the command line client." },
        { t: 'code', lang: 'bash', title: 'redis-cli', code: `SET product:p1 '{"name":"Mouse","price":799}' EX 300
GET product:p1
TTL product:p1

INCR page:home:views
INCR page:home:views

SET lock:report:42 worker-1 NX EX 30
SET lock:report:42 worker-2 NX EX 30

DEL product:p1
EXISTS product:p1`, notes: [
          { line: 1, text: 'EX 300: this copy lives for five minutes' },
          { line: 3, text: 'Seconds left. -1 means no expiry, -2 means the key does not exist' },
          { line: 5, text: 'Atomic counter: two servers can never read the same old value and lose a count' },
          { line: 8, text: 'NX: set only if absent. The first caller gets OK' },
          { line: 9, text: 'The second gets (nil), so it knows someone else holds the lock' },
        ] },

        { t: 'h', text: 'Pick the right data type' },
        { t: 'table', title: 'Redis types on one screen', head: ['Type', 'Commands', 'Use it for'], rows: [
          ['String', '`SET` `GET` `INCR`', 'Cached JSON, counters, flags, locks'],
          ['Hash', '`HSET` `HGETALL` `HINCRBY`', 'One object with fields: session, OTP record'],
          ['List', '`LPUSH` `BRPOP` `LRANGE`', 'Simple queue, recent activity'],
          ['Set', '`SADD` `SISMEMBER` `SCARD`', 'Unique members: who is online, who liked'],
          ['Sorted set', '`ZADD` `ZRANGE` `ZRANK`', 'Leaderboards, sliding window rate limits, scheduled jobs'],
          ['Stream', '`XADD` `XREADGROUP`', 'An event log that several consumers read'],
        ] },
        { t: 'code', lang: 'bash', title: 'A leaderboard in four commands', code: `ZADD scores 120 asha 90 ravi 150 meera
ZINCRBY scores 40 ravi
ZRANGE scores 0 2 REV WITHSCORES
ZREVRANK scores asha`, output: `meera 150
ravi 130
asha 120
(integer) 2`, notes: [
          { line: 2, text: 'Add points atomically; the order updates itself' },
          { line: 3, text: 'Top three, highest first' },
          { line: 4, text: 'Position counted from 0, so asha is third' },
        ] },
        { t: 'quiz', q: 'You need the top 10 players by score, updated many times a second. Which Redis type fits best?', options: ['A list sorted by your code after every change', 'A hash of player to score', 'A string holding a JSON array', 'A sorted set'], answer: 3, why: 'A sorted set keeps members ordered by score, so updates and top-N reads are both cheap. The other options need you to sort everything each time.' },

        { t: 'h', text: 'Using it from Node' },
        { t: 'p', text: "Install the official client with `npm install redis`. Create **one** client when the app starts and reuse it. (The `ioredis` library, which you will also meet, has a similar idea with slightly different method names.)" },
        { t: 'code', lang: 'js', title: 'src/lib/redis.js and a cached read', code: `import { createClient } from 'redis';

export const redis = createClient({ url: process.env.REDIS_URL });
redis.on('error', (err) => console.error('Redis error', err.message));
await redis.connect();

export async function cached(key, seconds, loader) {
  try {
    const hit = await redis.get(key);
    if (hit !== null) return JSON.parse(hit);
  } catch (err) {
    console.error('Cache read failed', err.message);
  }

  const value = await loader();

  redis
    .set(key, JSON.stringify(value), {
      expiration: { type: 'EX', value: seconds },
    })
    .catch((err) => console.error('Cache write failed', err.message));

  return value;
}

// route
app.get('/api/products/:id', async (req, res) => {
  const product = await cached('product:' + req.params.id, 300, () =>
    productsRepo.findById(req.params.id));
  if (!product) return res.status(404).json({ error: 'Not found' });
  res.json(product);
});

// after an update:  await redis.del('product:' + id);`, notes: [
          { line: 4, text: 'Without an error listener, a dropped connection can crash the process' },
          { line: 11, text: 'A broken cache should make the app slower, not broken' },
          { line: 17, text: 'Not awaited on purpose: the user does not wait for the cache to be filled' },
          { line: 19, text: 'Always give cached data an expiry' },
          { line: 34, text: 'Delete on write; the next read loads the fresh row' },
        ] },
        { t: 'callout', kind: 'warn', title: 'If Redis is down', text: "By default the client queues commands while it reconnects, so a request can wait. Set timeouts, or check `redis.isReady` and skip the cache when it is false." },
        { t: 'hand', text: "Include everything that changes the answer in the key: user id, page, language. A shared key for private data shows one user another user's screen." },

        { t: 'h', text: 'Cache-aside, request by request' },
    { t: 'p', text: 'The `cached` function above follows a pattern called **cache-aside**: the app looks in the cache first and fills it itself on a miss. Redis knows nothing about your database.' },
    { t: 'diagram', kind: 'seq', title: 'Miss, hit, then an update', actors: ['App', 'Redis', 'Database'], messages: [
      { from: 0, to: 1, text: 'GET product:p1' },
      { from: 1, to: 0, text: 'nil (miss)', dashed: true },
      { from: 0, to: 2, text: 'SELECT product p1' },
      { from: 0, to: 1, text: 'SET product:p1 ... EX 300' },
      { from: 0, to: 1, text: 'next request: GET product:p1' },
      { from: 1, to: 0, text: 'cached JSON (database not touched)', dashed: true },
      { from: 0, to: 2, text: 'price changes: UPDATE' },
      { from: 0, to: 1, text: 'DEL product:p1' },
    ] },
    { t: 'table', title: 'Three cache problems interviewers ask about', head: ['Name', 'What happens', 'Fix'], rows: [
      ['**Stale data**', 'The database changed but the old copy is still served', 'Delete the key after writing, and keep a TTL as a safety net'],
      ['**Cache stampede**', 'A popular key expires and hundreds of requests hit the database together', 'Let one request rebuild it (a `SET ... NX` lock), or add random seconds to TTLs'],
      ['**Cache penetration**', 'Requests for ids that do not exist miss every time', 'Cache the "not found" answer briefly, and validate ids first'],
    ] },
    { t: 'h3', text: 'Sessions that every server can read' },
    { t: 'code', lang: 'js', title: 'session-store.js (uses the redis client from above)', code: `import { randomBytes } from 'node:crypto';
import { redis } from './redis.js';

const TTL = 60 * 30; // 30 minutes

export async function createSession(userId) {
  const id = randomBytes(32).toString('hex');
  await redis.set('session:' + id, String(userId), {
    expiration: { type: 'EX', value: TTL },
  });
  return id; // send this to the browser in an httpOnly cookie
}

export async function readSession(id) {
  const userId = await redis.get('session:' + id);
  if (userId !== null) await redis.expire('session:' + id, TTL);
  return userId;
}

export const endSession = (id) => redis.del('session:' + id);`, notes: [
      { line: 7, text: 'Long random ids cannot be guessed' },
      { line: 9, text: 'Abandoned sessions clean themselves up' },
      { line: 16, text: 'Each visit pushes the expiry forward (a sliding session)' },
      { line: 20, text: 'Logout is real: the id stops working on every server at once' },
    ] },
        { t: 'h', text: 'Atomic work: more than one command' },
        { t: 'p', text: "Redis runs commands one at a time, so a single command is atomic. Two commands are not: another client can slip in between. Group them with `multi()`, a transaction that runs them back to back." },
        { t: 'code', lang: 'js', title: 'A fixed window rate limiter', code: `export function rateLimit({ limit, windowSeconds }) {
  return async (req, res, next) => {
    const key = 'rate:' + req.ip;

    const [count] = await redis
      .multi()
      .incr(key)
      .expire(key, windowSeconds, 'NX')
      .exec();

    if (count > limit) {
      return res.status(429).json({ error: 'Too many requests' });
    }
    next();
  };
}

app.use('/api/auth', rateLimit({ limit: 20, windowSeconds: 900 }));`, notes: [
          { line: 7, text: 'Counts this request and returns the new total' },
          { line: 8, text: 'NX sets the expiry only the first time (Redis 7 or newer), so the window does not keep sliding forward' },
          { line: 9, text: 'Both commands run together and the replies come back as an array' },
        ] },
        { t: 'h', text: 'What happens when Redis restarts or fills up' },
        { t: 'table', head: ['Topic', 'What to know'], rows: [
          ['**RDB** snapshot', 'Saves the whole data set now and then. Compact, but recent writes can be lost'],
          ['**AOF** log', 'Appends every write to a file. Loses much less, uses more disk'],
          ['`maxmemory`', 'The memory ceiling. For a cache, pick a policy such as `allkeys-lru`; the default refuses new writes'],
          ['Pub/sub', 'Fire-and-forget messages. A subscriber that is offline misses them'],
          ['`KEYS *`', 'Blocks the server while it scans everything. Use `SCAN` in production'],
          ['**Valkey**', 'An open source fork that speaks the same commands; some cloud services offer it'],
        ] },
        { t: 'hand', text: "Ask one question before putting data here: if Redis lost this right now, what would the user notice? 'A slower page' is fine. 'Their order disappeared' means it belongs in the database." },
        { t: 'quiz', q: 'An app reads a counter with GET, adds one in JavaScript and writes it with SET. Under load the count is too low. What fixes it?', options: ['A longer TTL on the key', 'Using the INCR command', 'Storing the number as JSON', 'Connecting a new client per request'], answer: 1, why: 'Two requests can read the same old number. INCR reads and writes in one atomic step inside Redis.' },
        { t: 'table', title: 'When Redis misbehaves', head: ['Symptom', 'Likely cause', 'Fix'], rows: [
      ['`ECONNREFUSED 127.0.0.1:6379`', 'The server is not running or the URL is wrong', 'Start `redis-server`, check `REDIS_URL`'],
      ['`WRONGTYPE` error', 'The key holds another type, such as `GET` on a hash', 'Use the matching command, and one naming pattern per type'],
      ['Memory keeps growing', 'Keys written without a TTL', 'Set expiry on every cache key'],
      ['Users see each other’s data', 'The key does not include the user', '`cart:42`, never just `cart`'],
    ] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Wrap one slow route with `cached(...)` and make the loader wait one second with `setTimeout`. Correct result: the first request takes about a second, the next ones are almost instant, `TTL product:p1` counts down in `redis-cli`, and after you stop `redis-server` the route still answers (slowly). If it hangs instead, add the `redis.isReady` check described above.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'Why is Redis fast?', a: 'Data is held in memory, the data structures are efficient, and command execution is single-threaded, so there is no lock contention between commands. One slow command therefore delays everyone.' },
          { q: 'Explain cache-aside.', a: 'Read the cache; on a miss read the database and store the result with a TTL. On writes, update the database and delete the key.' },
          { q: 'Can Redis be your main database?', a: 'It can persist with snapshots and an append-only log, but data must fit in memory and querying is limited. Most apps use it beside a primary database.' },
          { q: 'How would you store sessions for several servers?', a: 'Keep an opaque session id in an httpOnly cookie and the session data in Redis with a TTL, so any instance can read it and logout can delete it.' },
        ] },
        { t: 'keypoints', items: [
          'Redis is a shared in-memory store: caches, sessions, limits, queues, leaderboards',
          'Give cache keys a TTL and delete them when the source changes',
          'Choose the type for the question: hash for objects, set for uniqueness, sorted set for ranking',
          'One command is atomic; use multi for a group',
          'One client per process, handle errors, and let the app survive a cache outage',
        ] },
      ],
    },
    {
      id: 'uploads-jobs-realtime', title: 'File uploads, background jobs and live updates', minutes: 21, part: 'Part 4 · Building Real APIs',
      summary: 'Features every real product needs: accepting files, doing slow work later, and pushing updates to the browser.',
      blocks: [
        { t: 'p', text: 'Three jobs show up in almost every real app: receiving a file, doing slow work later, and telling the browser when something changes. One example ties them together: a user uploads a video, a worker processes it, and the page shows progress.' },
        { t: 'h', text: 'Uploading files' },
        { t: 'p', text: "A form with a file does not send JSON. It uses a format called `multipart/form-data`, which `express.json()` cannot read. The common middleware for it is **multer** (`npm i multer`)." },
        { t: 'code', lang: 'js', title: 'upload.js (an Express app is already set up)', code: `import multer from 'multer';

const allowed = ['image/png', 'image/jpeg'];
const upload = multer({
  dest: 'uploads/',
  limits: { fileSize: 2 * 1024 * 1024 },
  fileFilter: (req, file, cb) =>
    cb(null, allowed.includes(file.mimetype)),
});

app.post('/api/avatar', upload.single('avatar'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'PNG or JPEG required' });
  }
  res.status(201).json({ id: req.file.filename, bytes: req.file.size });
});

app.use((err, req, res, next) => {
  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(413).json({ error: 'File is larger than 2 MB' });
  }
  next(err);
});`, notes: [
          { line: 5, text: 'Streams the file to disk under a random name' },
          { line: 6, text: 'Always set a size limit' },
          { line: 8, text: 'mimetype is only what the client claims. Verify content for real security' },
          { line: 11, text: "'avatar' must match the form field name" },
          { line: 20, text: '413 = Content Too Large' },
        ] },
        { t: 'callout', kind: 'warn', title: 'Do not trust the file name', text: "Never save a file using the name the user sent: a name like `../../server.js` could overwrite your code (a **path traversal** attack). Generate your own name. In production, store files in **object storage** (a service for files, such as Amazon S3), because a server's disk may be wiped on the next deploy." },
        { t: 'diagram', kind: 'seq', title: 'Large files: upload straight to storage', actors: ['Browser', 'Your API', 'Storage'], messages: [
          { from: 0, to: 1, text: 'I want to upload' },
          { from: 1, to: 0, text: 'short-lived signed URL', dashed: true },
          { from: 0, to: 2, text: 'PUT file to that URL' },
          { from: 0, to: 1, text: 'done, here is the file key' },
        ] },
        { t: 'quiz', q: 'In the direct upload flow, why does your server issue a short-lived signed URL?', options: ['So the file goes straight to storage without passing through your server, with limited permission', 'So anyone can upload forever', 'To compress the file automatically', 'So the database stores the whole file'], answer: 0, why: 'The URL grants one narrow, temporary permission. Your server stays free of the heavy transfer and never hands out its storage keys.' },
        { t: 'h3', text: 'What a multipart request looks like' },
    { t: 'p', text: 'The body is split into parts by a random **boundary** line. Each part has its own headers, so text fields and raw file bytes travel together. multer reads them one by one: text goes to `req.body`, the file goes to `req.file`.' },
    { t: 'code', lang: 'http', title: 'On the wire (shortened)', code: `POST /api/avatar HTTP/1.1
Content-Type: multipart/form-data; boundary=----x7Yq

------x7Yq
Content-Disposition: form-data; name="caption"

My new photo
------x7Yq
Content-Disposition: form-data; name="avatar"; filename="me.png"
Content-Type: image/png

(raw file bytes)
------x7Yq--` },
    { t: 'code', lang: 'js', title: 'Sending it from the browser', code: `const form = new FormData();
form.append('caption', 'My new photo');
form.append('avatar', fileInput.files[0]);

const res = await fetch('/api/avatar', { method: 'POST', body: form });
console.log(res.status);`, notes: [
      { line: 3, text: 'The name must match upload.single("avatar")' },
      { line: 5, text: 'Do not set Content-Type yourself. The browser must add the boundary' },
    ] },
        { t: 'h', text: 'Background jobs' },
        { t: 'p', text: "Sending an email or generating a PDF can take seconds. Do not make the user wait. Write down the task in a **queue** (a waiting list), reply at once, and let a separate **worker** process do it. A popular choice is **BullMQ**, which keeps the queue in **Redis**, a very fast in-memory data store." },
        { t: 'diagram', kind: 'flow', title: 'Queue and worker', direction: 'row', steps: [
          { label: 'API', sub: 'adds job, replies 202', tone: 'violet' },
          { label: 'Redis', sub: 'holds the queue', tone: 'amber' },
          { label: 'Worker', sub: 'sends email, retries', tone: 'green' },
        ], edges: ['add', 'take'] },
        { t: 'hand', text: 'A background job is a note pinned on a board: "send welcome email to user 42". The web server pins it and replies at once. A separate **worker** takes notes off the board. If sending fails, the note can be retried, and the user never had to wait.' },
        { t: 'code', lang: 'js', title: 'jobs with BullMQ (needs a running Redis)', code: `// queue.js
import { Queue } from 'bullmq';
export const connection = { host: 'localhost', port: 6379 };
export const emails = new Queue('emails', { connection });

// inside a route handler
await emails.add('welcome', { userId: 7 }, {
  attempts: 3,
  backoff: { type: 'exponential', delay: 1000 },
});
res.status(202).json({ status: 'queued' });

// worker.js (a separate process)
import { Worker } from 'bullmq';
import { connection } from './queue.js';

new Worker('emails', async (job) => {
  await sendWelcomeEmail(job.data.userId);
}, { connection });`, notes: [
          { line: 7, text: 'Store ids, not whole objects: data may change before the job runs' },
          { line: 8, text: 'Failed jobs are retried, waiting longer each time' },
          { line: 11, text: '202 Accepted: received, not finished yet' },
          { line: 18, text: 'A job may run twice after a crash, so make it safe to repeat' },
        ] },
        { t: 'diagram', kind: 'graph', title: 'Life of one job', nodes: [
      { id: 'w', label: 'waiting', x: 8, y: 50, tone: 'gray' },
      { id: 'a', label: 'active', x: 40, y: 50, tone: 'cyan' },
      { id: 'c', label: 'completed', x: 80, y: 20, tone: 'green' },
      { id: 'd', label: 'delayed', x: 40, y: 90, tone: 'amber' },
      { id: 'f', label: 'failed', x: 80, y: 80, tone: 'red' },
    ], edges: [
      { from: 'w', to: 'a', label: 'worker takes it', directed: true },
      { from: 'a', to: 'c', label: 'success', directed: true },
      { from: 'a', to: 'd', label: 'error, retry', directed: true },
      { from: 'd', to: 'w', label: 'after backoff', directed: true },
      { from: 'a', to: 'f', label: 'no attempts left', directed: true },
    ] },
    { t: 'p', text: 'With `attempts: 3` and exponential backoff of 1000 ms, a job that keeps failing runs, waits 1 second, runs again, waits 2 seconds, runs a third time, then lands in **failed** for you to inspect. A job that must not take effect twice, such as a payment, is made **idempotent**: before acting, it checks a stored record such as "email for order 42 already sent".' },
        { t: 'h', text: 'Live updates' },
        { t: 'p', text: "HTTP is client-asks, server-answers. For chat or notifications the server needs to speak first. You have two main tools." },
        { t: 'table', title: 'Pushing data to the browser', head: ['Approach', 'Direction', 'Good for'], rows: [
          ['Polling: ask every few seconds', 'Client asks', 'Simple, rare updates'],
          ['**SSE** (Server-Sent Events)', 'Server to client', 'Notifications, progress, AI text streaming'],
          ['**WebSocket**', 'Both ways', 'Chat, games, collaboration'],
        ] },
        { t: 'hand', text: 'Ask who needs to talk. Only the server has news (notifications, progress)? **SSE** is enough: one long reply that keeps adding lines. Both sides talk freely (chat, games)? Use a **WebSocket**, which is more like an open phone call.' },
        { t: 'code', lang: 'js', title: 'SSE: a response that never ends (until closed)', code: `app.get('/api/events', (req, res) => {
  res.set({
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
  });
  res.flushHeaders();

  const timer = setInterval(() => {
    res.write(\`data: \${JSON.stringify({ at: Date.now() })}\\n\\n\`);
  }, 1000);

  req.on('close', () => clearInterval(timer));
});

// in the browser:
// const source = new EventSource('/api/events');
// source.onmessage = (e) => console.log(JSON.parse(e.data));`, notes: [
          { line: 9, text: 'Each message is "data: ..." followed by a blank line' },
          { line: 12, text: 'Clean up when the client leaves, or timers pile up forever' },
        ] },
        { t: 'p', text: "For WebSockets, the usual libraries are `ws` (small, plain) and `socket.io` (adds rooms and automatic reconnection, with its own protocol)." },
        { t: 'analogy', title: 'In real life', text: "A food court token. You order, get a number immediately (202), and the kitchen works through the queue. The display board that calls your number is the live update." },
        { t: 'h', text: 'A chat room with Socket.IO' },
        { t: 'p', text: "`socket.io` is the library you will often meet in Node chat projects. It adds named **events**, **rooms** (groups you can send to), replies called **acknowledgements** and automatic reconnection. Install `socket.io` on the server and `socket.io-client` in React. The two must be used together: a plain WebSocket client cannot talk to a Socket.IO server." },
        { t: 'code', lang: 'js', title: 'server.js', code: `import { createServer } from 'node:http';
import express from 'express';
import { Server } from 'socket.io';

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: { origin: 'http://localhost:5173' },
});

io.use((socket, next) => {
  const user = verifyToken(socket.handshake.auth.token);
  if (!user) return next(new Error('unauthorized'));
  socket.data.user = user;
  next();
});

io.on('connection', (socket) => {
  socket.on('join', (roomId) => socket.join('room:' + roomId));

  socket.on('message', ({ roomId, text }, ack) => {
    const room = 'room:' + roomId;
    if (!socket.rooms.has(room)) return ack?.({ ok: false });

    io.to(room).emit('message', {
      from: socket.data.user.name,
      text: String(text).slice(0, 1000),
    });
    ack?.({ ok: true });
  });
});

httpServer.listen(3000);   // not app.listen`, notes: [
          { line: 11, text: 'Authenticate once, when the connection is made. verifyToken is your own function' },
          { line: 19, text: 'In a real app, check that this user is allowed in the room before joining' },
          { line: 23, text: 'Never trust the roomId in the message: confirm the sender joined it' },
          { line: 25, text: 'Send to everyone in the room, including the sender' },
          { line: 33, text: 'Socket.IO is attached to the HTTP server, so that server must listen' },
        ] },
        { t: 'code', lang: 'jsx', title: 'Chat.jsx in React', code: `import { useEffect, useState } from 'react';
import { io } from 'socket.io-client';

const socket = io('http://localhost:3000', {
  autoConnect: false,
  auth: (cb) => cb({ token: getToken() }),
});

export function Chat({ roomId }) {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const onMessage = (msg) => setMessages((list) => [...list, msg]);
    const join = () => socket.emit('join', roomId);

    socket.on('connect', join);
    socket.on('message', onMessage);
    socket.connect();

    return () => {
      socket.off('connect', join);
      socket.off('message', onMessage);
      socket.disconnect();
    };
  }, [roomId]);

  const send = (text) => socket.emit('message', { roomId, text });
  return <ChatView messages={messages} onSend={send} />;
}`, notes: [
          { line: 4, text: 'Created once, outside the component, so re-renders do not open new connections' },
          { line: 16, text: 'Join on every connect: after a reconnection the server has forgotten your rooms' },
          { line: 21, text: 'Remove listeners, or you will see each message twice' },
        ] },
        { t: 'callout', kind: 'info', title: 'More than one server', text: "Rooms live in one process. With several instances, add the Redis adapter (`@socket.io/redis-adapter`) so a message reaches members connected elsewhere, and keep sticky sessions if HTTP long-polling is enabled. Messages sent while a client was offline are not replayed for you: save them in the database and load the missed ones after reconnecting." },
        { t: 'hand', text: "Rule of thumb: if a user would stare at a spinner for more than a couple of seconds, think about a background job." },
        { t: 'quiz', q: 'A signup route takes 6 seconds because it sends a welcome email before replying. What is the best fix?', options: ['Remove the await and ignore errors', 'Queue an email job and reply immediately', 'Increase the client timeout', 'Use readFileSync'], answer: 1, why: 'A queue keeps the response fast and still retries failures. Dropping the await loses error handling and the job vanishes if the process restarts.' },
        { t: 'table', title: 'When it does not work', head: ['Symptom', 'Likely cause', 'Fix'], rows: [
      ['`req.file` is undefined', 'Field name differs, or the form is not multipart', 'Match the name; send `FormData`'],
      ['`MulterError: Unexpected field`', 'The client used another field name', 'Same string in `form.append` and `upload.single`'],
      ['Jobs stay in waiting', 'No worker process is running', 'Start `node worker.js` as its own process'],
      ['SSE messages arrive in one big lump', 'A proxy or compression is buffering the stream', 'Turn buffering and compression off for that route'],
      ['Chat messages appear twice', 'Listeners added again without removing them', 'Return a cleanup that calls `socket.off`'],
    ] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Build `/api/avatar` with a 2 MB limit and test three files with `curl -F "avatar=@photo.png" http://localhost:3000/api/avatar`. Correct result: a small PNG gives **201** and appears in `uploads/` under a random name, a PDF gives **400**, and a 5 MB image gives **413**.' },
        { t: 'qa', items: [
          { q: 'How do you handle file uploads safely?', a: "Limit size and count, check the type (ideally by content), generate your own file names, store outside the code folder or in object storage, and stream instead of buffering in memory." },
          { q: 'Why use a job queue?', a: "To move slow or unreliable work out of the request: faster responses, retries, controlled concurrency, and jobs that survive a restart of the API." },
          { q: 'SSE or WebSocket?', a: "SSE is one-way over plain HTTP with automatic reconnect: ideal for notifications and streamed text. WebSocket is two-way: use it when the client also sends frequent messages." },
        ] },
        { t: 'keypoints', items: [
          'Files arrive as multipart: use multer with limits and your own file names',
          'Large files: let the browser upload directly to object storage with a signed URL',
          'Slow work goes to a queue and a worker; reply 202 and make jobs safe to repeat',
          'SSE for server-to-client updates, WebSocket for two-way traffic',
        ] },
      ],
    },
    // =====================================================================
    {
      id: 'async-concurrency-logging', title: 'Async patterns, parallelism, logging and debugging', minutes: 28, part: 'Part 5 · Production Skills',
      summary: 'Promise patterns, worker threads vs cluster vs child processes, structured logging and the debugger.',
      blocks: [
        { t: 'h', text: 'Async patterns you need to know cold' },
        { t: 'p', text: "Node's history went callbacks, then promises, then async/await. Under async/await it is still promises; `await` just pauses *that function* and lets the event loop do other work. (Promises and async/await are taught in the JavaScript topic.) The biggest practical mistake is awaiting things one after another when they could run together." },
        { t: 'p', text: "Older Node APIs take an error-first callback. `promisify` from `node:util` turns such a function into one you can `await`. Here it also runs another program with `execFile` from `node:child_process`." },
        { t: 'code', lang: 'js', title: 'promisify.js', code: `import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const run = promisify(execFile);

const { stdout } = await run('node', ['--version']);
console.log(stdout.trim());`, notes: [
          { line: 4, text: 'Works for any function whose last argument is (err, result) => ...' },
          { line: 6, text: 'Arguments go in an array, so user input is never parsed by a shell' },
        ], output: `v22.22.1` },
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
        { t: 'hand', text: 'The three awaits in a row are not slow because of `await`. They are slow because the second request is not even **started** until the first has finished. Start independent work together, then wait for all of it.' },
        { t: 'table', title: 'Promise combinators', head: ['Method', 'Resolves when', 'Rejects when'], rows: [
          ['`Promise.all`', 'all fulfil (array of values)', 'any rejects (first rejection)'],
          ['`Promise.allSettled`', 'all finish (array of outcomes)', 'never'],
          ['`Promise.race`', 'first settles (either way)', 'first settles with rejection'],
          ['`Promise.any`', 'first **fulfils**', 'all reject (AggregateError)'],
        ] },
        { t: 'callout', kind: 'mistake', title: 'forEach does not await', text: "`items.forEach(async (i) => await save(i))` fires everything and returns immediately; errors become unhandled rejections. Use `for (const i of items) await save(i)` for sequential, `await Promise.all(items.map(save))` for parallel (watch out for 10 000 items: batch them, or limit how many run at once with the `p-limit` package)." },
        { t: 'quiz', q: 'You must save 10 items and continue only after all are saved. Which works?', options: ['`items.forEach(async (i) => await save(i))`', '`items.map((i) => save(i))` with nothing else', '`await Promise.all(items.map((i) => save(i)))`', '`await items.forEach(save)`'], answer: 2, why: 'map collects the promises and Promise.all waits for them. forEach returns nothing to wait on.' },
        { t: 'p', text: "Calls to other services can be slow or fail. Give every call a time limit, and retry with a growing pause (**exponential backoff**). Retry only requests that are safe to repeat, such as a GET." },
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
          { line: 11, text: 'Back off between retries so you do not hammer a struggling service' },
        ] },
        { t: 'h3', text: 'Limiting how many run at once' },
{ t: 'p', text: '`Promise.all` over 1000 items starts 1000 calls together, which can exhaust your database pool or get you blocked by another service. The simplest limit is **batches**: take a few, wait for them, take the next few.' },
{ t: 'code', lang: 'js', title: 'batches.js', code: `import { setTimeout as sleep } from 'node:timers/promises';

async function save(n) {
  await sleep(100);                 // stands in for a database insert
  return n;
}

async function inBatches(items, size, task) {
  const results = [];
  for (let i = 0; i < items.length; i += size) {
    const batch = items.slice(i, i + size);
    results.push(...await Promise.all(batch.map((x) => task(x))));
    console.log('done', results.length, 'of', items.length);
  }
  return results;
}

await inBatches([1, 2, 3, 4, 5, 6, 7], 3, save);`, output: `done 3 of 7
done 6 of 7
done 7 of 7`, notes: [{ line: 11, text: 'slice never goes past the end, so the last batch may be smaller' }, { line: 12, text: 'Parallel inside a batch, one batch after another' }] },
{ t: 'p', text: 'Seven inserts of 100 ms take about 700 ms one by one, 100 ms all at once, and 300 ms in batches of 3. A batch waits for its slowest member; libraries such as `p-limit` start a new task as soon as any one finishes, which wastes less time.' },
        { t: 'h', text: 'Two kinds of errors' },
        { t: 'compare', left: { title: 'Operational errors', tone: 'neutral', items: ['Expected in real life: bad input, record not found, network timeout', 'Handle them: return a 4xx/5xx, retry, show a message', 'The process is still healthy'] }, right: { title: 'Programmer errors', tone: 'bad', items: ['Bugs: reading a property of `undefined`, wrong argument', 'Cannot be handled meaningfully; fix the code', 'If one escapes all handlers, log it and restart'] } },
        { t: 'h', text: 'Unhandled errors and graceful shutdown' },
        { t: 'p', text: "A rejected promise that nobody catches is an **unhandled rejection**. Since Node 15 it crashes the process (exit code 1). That is intentional: after an unknown error, state may be corrupt. Log it and let a **process manager** (PM2, systemd, Docker, Kubernetes: tools that restart a program when it dies) start a fresh one. **Graceful shutdown** means finishing the requests already in progress before exiting. A **signal** such as `SIGTERM` is a message the operating system delivers to your process. `logger` below is set up in the logging section further down." },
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
          { line: 11, text: 'SIGTERM is how orchestrators politely ask you to stop' },
          { line: 15, text: 'server.close stops accepting and waits for existing requests' },
          { line: 19, text: 'Safety net so a stuck connection cannot block deploys forever; unref lets the process exit earlier if possible' },
        ] },
        { t: 'hand', text: 'A graceful shutdown is a shop at closing time: lock the front door so no new customers enter, finish serving those inside, switch off the lights. Set a timeout too, so one customer who never leaves cannot keep the shop open for ever.' },
        { t: 'analogy', title: 'A restaurant closing for the night', text: 'Graceful shutdown means locking the front door to new guests, letting seated guests finish, washing up, then switching off the lights. Killing the process is cutting the power in the middle of dinner.' },
    { t: 'diagram', kind: 'flow', direction: 'col', title: 'Graceful shutdown order', steps: [
      { label: 'SIGTERM arrives', sub: 'start a safety timer', tone: 'red' },
      { label: 'server.close()', sub: 'no new connections; current requests finish', tone: 'amber' },
      { label: 'Close database and queue connections', tone: 'cyan' },
      { label: 'process exits', sub: 'forced only if the timer fires first', tone: 'green' },
    ] },
        { t: 'h', text: 'Using more than one core' },
        { t: 'p', text: "A CPU has several **cores**, each able to run code at the same time. One Node process uses one core for your JS. An 8-core server running one process wastes 7 cores. Three tools exist and interviewers love to compare them. A **process** is a running program with its own memory; **threads** live inside a process. **IPC** means inter-process communication." },
        { t: 'table', title: 'worker_threads vs cluster vs child_process', head: ['', '`worker_threads`', '`cluster`', '`child_process`'], rows: [
          ['What it is', 'Threads in one process, each with its own JS engine and event loop', 'Multiple Node processes sharing one server port', 'Spawn any program (Node, python, ffmpeg)'],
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
        { t: 'p', text: "A `cluster` program is short. The first process (the **primary**) starts copies of the same file, and each copy runs the server." },
        { t: 'code', lang: 'js', title: 'cluster.js', code: `import cluster from 'node:cluster';
import { availableParallelism } from 'node:os';
import { createServer } from 'node:http';

if (cluster.isPrimary) {
  for (let i = 0; i < availableParallelism(); i++) cluster.fork();
  cluster.on('exit', () => cluster.fork());
} else {
  createServer((req, res) => res.end('pid ' + process.pid)).listen(3000);
}`, notes: [
          { line: 6, text: 'One worker per available core' },
          { line: 7, text: 'Replace a crashed worker. Real code should stop a rapid crash loop' },
          { line: 9, text: 'Every worker "listens" on 3000; connections are shared among them' },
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
          { line: 6, text: 'Each Worker boots a fresh JavaScript engine instance: pool them instead of creating one per request' },
          { line: 7, text: 'workerData is copied to the worker (structured clone)' },
          { line: 10, text: 'Always handle error AND exit' },
          { line: 21, text: 'Sending the result back with postMessage ends the job' },
        ] },
        { t: 'hand', text: "Cluster = process-level copies, and memory is not shared. In-memory sessions/cache won't work across a cluster: use a shared store like Redis. These days, in containers, people usually run 'one container = one process' and let the orchestrator do the scaling." },
        { t: 'quiz', q: 'You need to resize 200 uploaded images per minute on an Express server. Best fit?', options: ['Resize inside the route with a sync loop', 'worker_threads (or a queue + worker) with sharp', 'cluster only', 'setTimeout 0'], answer: 1, why: 'Image processing is CPU-bound. Do it off the main thread via a worker pool or a background job; cluster alone just spreads the blocking across processes.' },
        { t: 'h', text: 'Is the event loop blocked? Measure it' },
        { t: 'p', text: "**Event loop delay** (or lag) is how late callbacks run compared with when they should. If it climbs, something synchronous is hogging the thread. Node can measure it for you." },
        { t: 'code', lang: 'js', title: 'loop-lag.js', code: `import { monitorEventLoopDelay } from 'node:perf_hooks';

const delay = monitorEventLoopDelay({ resolution: 20 });
delay.enable();

setInterval(() => {
  const p99ms = delay.percentile(99) / 1e6;
  console.log('loop delay p99:', p99ms.toFixed(1), 'ms');
  delay.reset();
}, 10_000).unref();`, notes: [
          { line: 7, text: 'p99: 99% of samples were at or below this. Values arrive in nanoseconds' },
          { line: 10, text: 'unref: this timer alone will not keep the program running' },
        ] },
        { t: 'h', text: 'Logging that helps at 3 AM' },
        { t: 'p', text: "`console.log` is fine for learning. In **production** (the live system real users hit) you want **structured logs** (JSON, one object per line) with levels and a **request id**, so tools like Loki, Datadog or CloudWatch can filter them. **pino** is the fast, popular choice (`npm i pino pino-http`); winston is the other common one." },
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
          { title: 'Set the right env', text: 'NODE_DEBUG=http,net prints core module internals; `DEBUG=express:*,router,router:*` shows Express and router internals.' },
          { title: 'Reproduce with a small request', text: 'Use curl or an API client such as Postman. Add a log with the request id, not a thousand console.logs.' },
          { title: 'Profile if slow', text: '`node --cpu-prof` writes a .cpuprofile you can open in DevTools; `--heap-prof` for memory; `clinic.js` or `0x` for flame graphs.' },
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Fetch 20 URLs (or 20 fake delays) three ways: one by one, all with `Promise.all`, and at most 5 at a time. Log the total time. Correct result: sequential is about the sum of all delays, `Promise.all` about the longest one, and the limited version sits between.' },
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
      id: 'testing-performance-production', title: 'Testing, performance and production readiness', minutes: 30, part: 'Part 5 · Production Skills',
      summary: 'node:test, vitest, supertest, then caching, compression, security headers, health checks and deployment checklists.',
      blocks: [
        { t: 'h', text: 'Why tests matter for backends' },
        { t: 'p', text: "An API is a contract. Tests are the cheapest way to prove the contract still holds after a refactor. A fresher who shows tests in a GitHub project instantly looks more professional." },
        { t: 'p', text: "A **test** is code that runs your code and checks the result. A **unit test** checks one function alone. An **integration test** checks several real parts together. An **end-to-end test** drives the whole system like a user. A **mock** is a fake stand-in for something real." },
        { t: 'diagram', kind: 'layers', title: 'Test pyramid for a Node API', layers: [
          { label: 'End-to-end', sub: 'real DB + real HTTP, few and slow', tone: 'red' },
          { label: 'Integration (API) tests', sub: 'supertest against createApp() with a test DB', tone: 'amber' },
          { label: 'Unit tests', sub: 'services, utils, validators: many, milliseconds each', tone: 'green' },
        ] },
        { t: 'table', title: 'Test runners', head: ['Tool', 'Strength', 'Notes'], rows: [
          ['`node:test` (built in)', 'Zero dependencies, stable since Node 20', '`node --test`; has `describe`/`it` and mocks; coverage via `--experimental-test-coverage`'],
          ['`vitest`', 'Fast, Jest-compatible API, watch mode, great with TypeScript/ESM', 'Most popular choice for new projects'],
          ['`jest`', 'Huge ecosystem, older', 'ESM support is clunkier'],
          ['`supertest`', 'Fire HTTP requests at an Express app without listening on a port', 'Works with any runner'],
        ] },
        { t: 'code', lang: 'js', title: 'src/services/pricing.js (the code under test)', code: `export function applyDiscount(price, coupon, { audit } = {}) {
  if (price < 0) throw new Error('Price cannot be negative');
  const total = coupon === 'SAVE10' ? price - price * 0.1 : price;
  audit?.({ price, coupon, total });
  return total;
}`, notes: [
          { line: 4, text: 'audit is passed in from outside, so a test can hand in a fake' },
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
        { t: 'p', text: "Run it with `node --test`; it finds files ending in `.test.js` by itself. For API tests, install `npm i -D vitest supertest`. The example assumes the app protects `/api/notes` with an auth middleware, and that `TEST_TOKEN` holds a valid token for a test user." },
        { t: 'hand', text: 'A test is just an example with the answer written down: "for a price of 100 and this coupon, I expect this". A **mock** is a stand-in actor for something slow or costly, such as the email sender. It records that it was called and sends nothing.' },
        { t: 'code', lang: 'js', title: 'test/notes.api.test.js (integration, vitest + supertest)', code: `import { describe, it, expect, afterAll, beforeEach } from 'vitest';
import request from 'supertest';
import { createApp } from '../src/app.js';
import { pool } from '../src/db/pool.js';

const app = createApp();
const testToken = process.env.TEST_TOKEN;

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
          { line: 10, text: 'Use a separate TEST database, never your dev or prod data' },
          { line: 12, text: 'Close the pool, otherwise the test process hangs' },
          { line: 16, text: 'supertest sets up an ephemeral server for each request' },
          { line: 36, text: 'Test the unhappy paths: validation, auth, not found' },
        ] },
        { t: 'callout', kind: 'tip', title: 'What to mock', text: "Mock things you do not own and that are slow or paid: email providers, payment gateways, third-party APIs (MSW or `nock`). Do **not** mock your own database in integration tests; run a real Postgres (Docker or Testcontainers) so SQL bugs show up." },
        { t: 'quiz', q: 'Why does the test setup import createApp() instead of server.js?', options: ['Faster JavaScript', 'It avoids listening on a fixed port and lets supertest manage requests', 'It disables middleware', 'Required by vitest'], answer: 1, why: 'Splitting app creation from listen() prevents port clashes in parallel tests and keeps tests isolated.' },
        { t: 'analogy', title: 'A fire drill', text: 'A test is a drill you run before the real fire. It is cheap, you can repeat it every day, and it shows which door is stuck while nobody is in danger.' },
        { t: 'h3', text: 'Reading a test run' },
{ t: 'p', text: 'Most tests have three parts: **arrange** (set up the input), **act** (call the code) and **assert** (compare with the expected answer). When all is well the runner prints a tick per test. When something is wrong it shows both values, which usually tells you the bug.' },
{ t: 'code', lang: 'js', title: 'broken.test.js', code: `import { it } from 'node:test';
import assert from 'node:assert/strict';

// bug: takes 10 rupees off instead of 10 percent
const applyDiscount = (price) => price - 10;

it('takes 10 percent off', () => {
  const price = 1000;                    // arrange
  const total = applyDiscount(price);    // act
  assert.equal(total, 900);              // assert
});`, notes: [{ line: 10, text: 'Fails with: 990 !== 900' }] },
{ t: 'table', title: 'From the failure back to the cause', head: ['You read', 'It tells you'], rows: [
  ['The test name', 'Which promise of your code is broken'],
  ['`990 !== 900`', 'What came out, then what was expected'],
  ['The file and line', 'Which assertion failed'],
  ['`pass 0`, `fail 1` at the end', 'The summary that CI uses: any failure stops the build'],
] },
        { t: 'h', text: 'Performance: measure first' },
        { t: 'p', text: "Premature optimisation wastes weeks. First **measure** with a load tool, which fires many requests at once (`autocannon`, `k6`, `wrk`), and a profiler, then fix the real bottleneck. In API services that is almost always the database, not Node." },
        { t: 'table', title: 'High-impact optimisations, in the order they usually pay off', head: ['Area', 'What to do'], rows: [
          ['Database', 'Add indexes for WHERE/JOIN/ORDER BY columns, kill N+1, paginate, select only needed columns, use `EXPLAIN ANALYZE`'],
          ['Caching', 'Redis for hot reads with TTL; HTTP caching headers (`Cache-Control`, `ETag`) for public data; invalidate on writes'],
          ['Payloads', 'Compress (gzip/brotli, often at nginx/CDN), paginate lists, avoid huge JSON'],
          ['Event loop', 'No sync I/O, no heavy CPU in handlers, stream big responses'],
          ['Parallelism', '`Promise.all` for independent calls; worker threads or queues for CPU/slow tasks'],
          ['Scaling', 'Multiple instances behind a load balancer; keep the app stateless (sessions in Redis/DB)'],
          ['Node itself', 'Use an LTS version, keep dependencies lean, avoid memory leaks (unbounded Maps, listeners)'],
        ] },
        { t: 'p', text: "Words used in that table: an **index** is a lookup structure that spares the database from scanning every row. A **cache** keeps a copy of a result for reuse, and **TTL** (time to live) is how long the copy stays valid. A **load balancer** shares requests among several copies of your app, and an app is **stateless** when any copy can serve any request." },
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
        { t: 'hand', text: '**Cache-aside** works like this: look on your own shelf first. If it is there and still fresh, use it. If not, fetch it from the store room and leave a copy on the shelf with an expiry time. The hard part is remembering to remove the copy when the original changes.' },
        { t: 'callout', kind: 'interview', title: 'How do you find a memory leak?', text: "Watch `process.memoryUsage().heapUsed` grow over time, take heap snapshots in Chrome DevTools (`--inspect`) at two moments and compare retained objects. Typical sources: global arrays/Maps that only grow, forgotten event listeners, closures holding large objects, un-cleared timers." },
        { t: 'h3', text: 'Reading a load test: why p99 matters' },
{ t: 'p', text: 'A load tool reports **percentiles**. "p99 = 800 ms" means 99 out of 100 requests finished within 800 ms and 1 took longer. An average hides that slow one, as this shows.' },
{ t: 'code', lang: 'js', title: 'percentile.js', code: `// 98 fast requests and 2 very slow ones, times in milliseconds
const times = [...Array(98).fill(20), 3000, 3000];

const sorted = [...times].sort((a, b) => a - b);
const percentile = (p) => sorted[Math.ceil((p / 100) * sorted.length) - 1];
const average = times.reduce((sum, t) => sum + t, 0) / times.length;

console.log('average', average);
console.log('p50', percentile(50));
console.log('p99', percentile(99));`, output: `average 79.6
p50 20
p99 3000`, notes: [{ line: 5, text: 'Sort the times, then read the value at that position' }] },
{ t: 'p', text: 'An average of 80 ms looks healthy, yet two users in every hundred waited three seconds. Compare p99 before and after a change to know whether it helped. A typical command is `npx autocannon -c 50 -d 20 http://localhost:3000/api/notes`: 50 connections for 20 seconds, against your own server only.' },
        { t: 'h', text: 'Production readiness checklist' },
        { t: 'p', text: "**Deploying** means putting your app on a server others can reach. **Docker** packs the app and everything it needs into an **image**; a running copy of it is a **container**. **nginx** is a popular **reverse proxy**: a server that stands in front of yours, handles HTTPS (**TLS**) and forwards requests." },
        { t: 'quiz', q: 'Why copy `package*.json` and install before copying the rest of the code in a Dockerfile?', options: ['Node requires files in alphabetical order', 'Docker can reuse the cached install step when only your code changed', 'It makes the app handle more requests', 'It hides the source code'], answer: 1, why: 'Each step is cached. If the package files have not changed, the slow install is skipped on the next build.' },
        { t: 'diagram', kind: 'flow', title: 'Path to production', direction: 'row', steps: [
          { label: 'Code + tests', sub: 'CI: lint, test, npm audit', tone: 'violet' },
          { label: 'Build image', sub: 'Docker, npm ci --omit=dev', tone: 'cyan' },
          { label: 'Deploy', sub: 'Render / Railway / AWS / K8s', tone: 'amber' },
          { label: 'Load balancer', sub: 'health check /health', tone: 'pink' },
          { label: 'Observe', sub: 'logs, metrics, alerts', tone: 'green' },
        ], edges: ['green build', 'push', 'route traffic', 'monitor'] },
        { t: 'cards', items: [
          { title: 'Security', text: 'helmet, CORS allow-list, rate limiting, validate all input, parameterised SQL, bcrypt/argon2 for passwords, `npm audit`, secrets in env/secret manager.' },
          { title: 'Config', text: 'NODE_ENV=production, env validated at boot, no hard-coded URLs, different values per environment.' },
          { title: 'Health', text: '/health (is the process alive?) and /ready (can it reach the DB?) endpoints; graceful shutdown on SIGTERM.' },
          { title: 'Observability', text: 'Structured logs with request ids, metrics (Prometheus), error tracking (Sentry), uptime alerts.' },
          { title: 'Resilience', text: 'Timeouts on every outgoing call, retries with backoff, process manager or orchestrator restarts, DB pool limits.' },
          { title: 'Behind a proxy', text: 'Run behind nginx/ALB; set `app.set("trust proxy", 1)` so req.ip and secure cookies work; terminate TLS at the proxy.' },
        ] },
        { t: 'code', lang: 'dockerfile', title: 'Dockerfile (minimal, production)', code: `FROM node:26-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY package*.json ./
RUN npm ci --omit=dev
COPY src ./src
USER node
EXPOSE 3000
CMD ["node", "src/server.js"]`, notes: [
          { line: 5, text: 'Reproducible install without dev dependencies' },
          { line: 4, text: 'Copy package files first so Docker caches the install layer' },
          { line: 7, text: 'Do not run as root inside the container' },
          { line: 9, text: 'CMD uses node directly (not npm start) so SIGTERM reaches your process' },
        ] },
        { t: 'callout', kind: 'remember', title: 'Rate limiting example', text: "`app.use('/api/auth', rateLimit({ windowMs: 15 * 60 * 1000, limit: 20 }))` : brute-force protection on login routes in 1 line (`express-rate-limit`). Behind a proxy, set `trust proxy` first or every user shares one IP." },
        { t: 'h3', text: 'Health checks and the pipeline, in code' },
{ t: 'code', lang: 'js', title: 'health routes', code: `app.get('/health', (req, res) => res.json({ ok: true }));

app.get('/ready', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ ready: true });
  } catch {
    res.status(503).json({ ready: false });
  }
});`, notes: [{ line: 1, text: 'Alive? If not, the platform restarts the container' }, { line: 5, text: 'The cheapest possible query: can we reach the database?' }, { line: 8, text: '503 means do not send traffic here for now' }] },
{ t: 'code', lang: 'yaml', title: '.github/workflows/test.yml', code: `name: test
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v6
      - uses: actions/setup-node@v6
        with:
          node-version: 24
          cache: npm
      - run: npm ci
      - run: npm test`, notes: [{ line: 2, text: 'Run on every push and pull request' }, { line: 12, text: 'Exact versions from the lockfile' }, { line: 13, text: 'A failing test marks the commit red' }] },
{ t: 'p', text: '**CI** (continuous integration) means a server runs these steps for you on every change, so broken code is noticed before it reaches users. To try the container locally: `docker build -t notes-api .` then `docker run -p 3000:3000 --env-file .env notes-api`.' },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Test your notes app with `node --test` and supertest: one success and two failure cases per route. Correct result: `npm test` passes, no port is opened, and deliberately breaking the validation makes exactly the related test fail.' },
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
      id: 'node-interview-prep', title: 'Node.js interview Q&A and mini-project plan', minutes: 23, part: 'Part 6 · Interview Ready',
      summary: 'Rapid-fire answers, tricky output questions, common bugs and a portfolio project outline.',
      blocks: [
        { t: 'p', text: 'A Node interview usually moves from how the runtime works, to Express and databases, to a small coding task, and then to your project. This lecture is practice for each part. Cover the answer, say yours **aloud**, then compare.' },
{ t: 'analogy', text: 'Preparing for an interview is like rehearsing as the single waiter you met earlier: you know the menu (the facts), but what is judged is how calmly you explain what happens when the kitchen is slow or an order goes wrong.' },
{ t: 'table', title: 'What each round checks', head: ['Round', 'Typical question', 'A strong answer includes'], rows: [
  ['Fundamentals', 'Is Node single-threaded?', 'JavaScript is; libuv threads and the OS do the waiting'],
  ['Output puzzle', 'What prints, in what order?', 'Sorting lines into sync, nextTick, microtasks, loop phases'],
  ['Express and data', 'Review this route', 'Missing return, validation, ownership check, error handling'],
  ['Coding', 'Write a rate limiter', 'Working code first, then its limits and how to fix them'],
  ['Scenario', 'The API got slow', 'Measure first, name what you would look at, then act'],
  ['Project', 'Tell me about something you built', 'A decision you made and why, and one thing you would change'],
] },
        { t: 'h', text: 'Rapid-fire fundamentals' },
        { t: 'qa', title: 'Round 1: concepts', items: [
          { q: 'Explain Node.js architecture in 30 seconds.', a: "Node runs JavaScript on V8. A single main thread executes JS and runs the event loop provided by libuv. Async operations are delegated: network I/O to the OS (epoll/kqueue/IOCP), file/DNS/crypto to a libuv thread pool of 4. When they finish, callbacks are queued and the loop runs them in phases: timers, pending, poll, check, close, with microtasks drained between callbacks." },
          { q: 'Blocking vs non-blocking?', a: "Blocking code (e.g. `readFileSync`, long loops) holds the main thread until done, so no other request is served. Non-blocking code starts the operation, returns immediately and handles the result later via callback/promise, letting the loop keep serving others." },
          { q: 'What is the difference between process.nextTick, Promise.then and setImmediate?', a: "Order in a CommonJS script: sync code, then nextTick queue, then promise microtasks, then loop phases (timers, poll, check where setImmediate lives). nextTick and promises run between operations; setImmediate runs in the check phase." },
          { q: 'What are the global objects: global, process, module?', a: "`globalThis` (alias `global`) is the top scope. `process` gives environment, args, exit, signals, memory. `module`, `exports`, `require`, `__dirname` are CommonJS wrapper variables (not true globals) and are absent in ESM." },
          { q: 'How does Node handle 10k concurrent connections?', a: "Connections are lightweight sockets monitored by the OS; JS only runs when data is ready. Memory per connection is small compared to threads. The limit becomes CPU work per request and file descriptors, not waiting." },
          { q: 'What is middleware and how does next() work?', a: "A function in the request pipeline. Calling next() hands control to the next middleware/route; next(err) skips to error handlers; not calling it and not responding hangs the request." },
          { q: 'What is CORS and how do you enable it?', a: "Browsers block cross-origin fetches unless the server sends Access-Control-Allow-Origin headers (plus preflight OPTIONS handling for non-simple requests). In Express use the `cors` package with an explicit origin allow-list; never `*` with credentials." },
          { q: 'What is the purpose of package-lock.json, and npm ci?', a: "Lockfile pins exact versions and integrity hashes; `npm ci` installs exactly those for reproducible builds in CI/Docker." },
        ] },
        { t: 'h', text: 'Predict the output' },
        { t: 'diagram', kind: 'flow', title: 'The order to trace any Node output puzzle (CommonJS)', direction: 'col', steps: [{ label: 'Synchronous code', sub: 'including async functions up to their first await', tone: 'violet' }, { label: 'process.nextTick queue', sub: 'emptied completely', tone: 'amber' }, { label: 'Promise microtasks', sub: 'then callbacks and code after await', tone: 'cyan' }, { label: 'Event loop phases', sub: 'timers, I/O, setImmediate, with the two queues drained after each callback', tone: 'green' }], caption: 'Sort every console.log into one of these boxes before you say the answer.' },
        { t: 'code', lang: 'js', title: 'puzzle 1 (save as puzzle.cjs)', code: `console.log('A');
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
        { t: 'p', text: "Why: A, E (the async function runs synchronously until its first `await`) and G are sync. Then nextTick (D). Then microtasks in the order queued: the `.then` (C), then the continuation after `await` (F). Finally the timer (B). As an ES module file, the order would be A, E, G, C, F, D, B, because the top-level code is already running inside a promise job." },
        { t: 'quiz', q: 'Inside fs.readFile\'s callback, you schedule setTimeout(0) and setImmediate. Which runs first?', options: ['setTimeout', 'setImmediate', 'Random', 'Neither runs'], answer: 1, why: 'After the poll phase (where I/O callbacks run) the loop proceeds to check, where setImmediate lives, before wrapping around to timers.' },
        { t: 'code', lang: 'js', title: 'puzzle 2: spot the bug', code: `app.get('/users/:id', async (req, res) => {
  const user = await db.findUser(req.params.id);
  if (!user) res.status(404).json({ error: 'not found' });
  res.json(user);
});`, notes: [
          { line: 3, text: 'Missing return: after sending 404 the code continues' },
          { line: 4, text: 'Second response throws ERR_HTTP_HEADERS_SENT ("Cannot set headers after they are sent")' },
        ] },
        { t: 'hand', text: '`async` does not make errors disappear, and it does not handle them either. When you review route code, ask three questions: what if the thing is not found, what if the call throws, and is anything sensitive being sent back?' },
        { t: 'table', title: 'Puzzle 1, one box at a time', head: ['Step', 'Runs', 'Printed so far', 'Waiting afterwards'], rows: [
  ['1', 'Main code', 'A E G', 'timer B, promise C, tick D, rest of the async function (F)'],
  ['2', 'nextTick queue', 'A E G D', 'timer B, C, F'],
  ['3', 'Promise microtasks, oldest first', 'A E G D C F', 'timer B'],
  ['4', 'Timers phase', 'A E G D C F B', 'nothing'],
] },
{ t: 'code', lang: 'js', title: 'puzzle 2, fixed', code: `app.get('/users/:id', requireAuth, async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ error: 'bad id' });
  }
  const user = await db.findUser(id);
  if (!user) return res.status(404).json({ error: 'not found' });
  res.json({ id: user.id, name: user.name });
});`, notes: [{ line: 7, text: 'return stops the function after the first response' }, { line: 8, text: 'Pick the fields. Sending the whole row can leak the password hash' }] },
{ t: 'code', lang: 'js', title: 'puzzle 3: await inside forEach (save as p3.mjs)', code: `const save = async (n) => {
  await null;
  console.log('saved', n);
};

[1, 2].forEach(async (n) => await save(n));
console.log('all done?');`, output: `all done?
saved 1
saved 2`, notes: [{ line: 6, text: 'forEach ignores the returned promises, so it waits for nothing' }, { line: 7, text: 'Fix: await Promise.all([1, 2].map(save)) before this line' }] },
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
        { t: 'hand', text: "Whenever an interviewer asks 'What problems come up with Node.js?', be sure to mention event loop blocking, memory leaks and unhandled errors. That is a senior-level signal." },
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
          { line: 17, text: '429 + Retry-After is the standard way to tell clients to back off' },
        ] },
        { t: 'quiz', q: 'This rate limiter keeps its counts in a `Map`. What is its weakness with several server instances?', options: ['A Map cannot store numbers', 'Express allows only one middleware', 'The window never ends', 'Each instance counts separately, so the real limit is higher'], answer: 3, why: 'Memory is not shared between processes. A shared store such as Redis keeps one count for all of them.' },
        { t: 'p', text: "The next two come up often. Try writing them yourself before reading." },
        { t: 'code', lang: 'js', title: 'a small EventEmitter', code: `class Emitter {
  #events = new Map();

  on(name, fn) {
    this.#events.set(name, [...(this.#events.get(name) ?? []), fn]);
    return this;
  }

  off(name, fn) {
    const list = this.#events.get(name) ?? [];
    this.#events.set(name,
      list.filter((f) => f !== fn && f.original !== fn));
    return this;
  }

  once(name, fn) {
    const wrapper = (...args) => {
      this.off(name, wrapper);
      fn(...args);
    };
    wrapper.original = fn;
    return this.on(name, wrapper);
  }

  emit(name, ...args) {
    const list = this.#events.get(name) ?? [];
    for (const fn of list) fn(...args);
    return list.length > 0;
  }
}`, notes: [
          { line: 5, text: 'A new array each time, so an emit in progress is not disturbed' },
          { line: 18, text: 'Remove first, then call: safe even if fn emits again' },
          { line: 21, text: 'Lets off(name, originalFn) also cancel a once listener' },
        ] },
        { t: 'code', lang: 'js', title: 'run at most N async tasks at once', code: `async function mapLimit(items, limit, task) {
  const results = new Array(items.length);
  let next = 0;

  async function worker() {
    while (next < items.length) {
      const i = next++;
      results[i] = await task(items[i]);
    }
  }

  await Promise.all(Array.from({ length: limit }, worker));
  return results;
}

const out = await mapLimit([1, 2, 3, 4, 5], 2, async (n) => n * 10);
console.log(out);`, notes: [
          { line: 7, text: 'No race: only one piece of JS runs at a time' },
          { line: 12, text: 'Start limit workers that share one position counter' },
        ], output: `[ 10, 20, 30, 40, 50 ]` },
        { t: 'h3', text: 'Say how it fails, not only how it works' },
{ t: 'p', text: 'Interviewers often take one request and ask "and if this step fails?". Practise answering along the whole path.' },
{ t: 'diagram', kind: 'seq', title: 'POST /api/notes, with the answer for each failure', actors: ['Client', 'Express', 'Service', 'Database'], messages: [
  { from: 0, to: 1, text: 'POST (no token: 401)' },
  { from: 1, to: 1, text: 'validate body (bad: 400)' },
  { from: 1, to: 2, text: 'createNote(user, input)' },
  { from: 2, to: 3, text: 'INSERT with $1, $2' },
  { from: 3, to: 2, text: 'row (duplicate: 409)' },
  { from: 2, to: 1, text: 'note (unexpected error: 500)' },
  { from: 1, to: 0, text: '201 + JSON' },
] },
{ t: 'table', title: 'Follow-up questions to expect', head: ['They ask', 'Short answer'], rows: [
  ['Your limiter runs on three servers. Now what?', 'Keep the counter in Redis with `INCR` and `EXPIRE`, so all share it'],
  ['What is wrong with a fixed window?', 'A client can use the full limit at the end of one window and again at the start of the next'],
  ['Does your `mapLimit` stop if one task fails?', 'The returned promise rejects, but the other workers carry on with remaining items. Catch inside the task if that matters'],
  ['Why remove the `once` wrapper before calling `fn`?', 'If `fn` emits the same event again, it must not run a second time'],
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
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Build a rate limiter middleware from memory in 20 minutes: 5 requests per minute per IP, stored in a `Map`. Correct result: the sixth request gets 429 with a `Retry-After` header, it recovers after the window, and you can explain why a `Map` is not enough with several servers.' },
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
