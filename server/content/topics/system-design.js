export default {
  id: 'system-design', title: 'System Design', icon: 'layers', color: '#fbbf24', desc: 'Scalable systems: caching, queues, DB scaling, HLD cases.', level: 'Intermediate',
  lectures: [
    {
      id: 'building-blocks', title: 'Building Blocks: Client, Server, Database, Network', minutes: 16, part: 'Part 1 · Foundations',
      summary: 'Start here: what happens on one request, and what latency, throughput and availability mean.',
      blocks: [
        { t: 'p', text: "**System design** means deciding which pieces a piece of software needs, how they talk to each other, and what happens when many people use it or something breaks. Before any big architecture, you need a clear picture of **one request** travelling through a few simple pieces. Everything later in this topic is built on that picture." },
        { t: 'h', text: 'The three main characters' },
        { t: 'table', head: ['Piece', 'Its job', 'Example'], rows: [
          ['**Client**', 'Asks for something and shows the result to the user', 'A browser or a mobile app'],
          ['**Server**', 'A program that waits for requests, applies the rules and replies', 'A Node.js or Java backend'],
          ['**Database**', 'Stores data safely so it survives a restart', 'PostgreSQL, MongoDB'],
        ] },
        { t: 'p', text: "The word *server* is used for two things: the **program** that answers requests, and the **machine** it runs on. A **service** is a server program with one clear responsibility, such as a payment service. The server side as a whole is the **backend**." },
        { t: 'analogy', title: 'In real life', text: "In a restaurant, you (the client) give an order to the waiter. The kitchen (the server) prepares it. The store room (the database) holds the ingredients. You never walk into the store room yourself, just as a browser never talks to the database directly." },
        { t: 'code', lang: 'js', title: 'server.js - a server and its data in a few lines', code: `import { createServer } from 'node:http';

const products = new Map([['7', { id: '7', name: 'Notebook' }]]);

createServer((req, res) => {
  const id = req.url.split('/')[2];          // "/products/7" -> "7"
  const product = products.get(id);
  res.writeHead(product ? 200 : 404,
    { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(product ?? { error: 'not found' }));
}).listen(3000);`, notes: [
          { line: 3, text: 'A stand-in for a database. It lives in memory, so a restart wipes any changes. Real data needs a real database.' },
          { line: 5, text: 'This function runs once for every request that arrives.' },
          { line: 8, text: 'The status code tells the client what happened: 200 found, 404 not found.' },
          { line: 11, text: 'The port number. One machine can run many programs, each listening on its own port.' },
        ] },
        { t: 'h', text: 'The network in between' },
        { t: 'p', text: "Client and server are usually different machines, connected by a **network**. Each machine has an **IP address** (its numeric address). People use names instead, and **DNS** (Domain Name System) is the phone book that turns `shop.example.com` into an IP address. Then the two sides speak **HTTP**: the client sends a request, the server sends back a response. **HTTPS** is the same thing, encrypted with **TLS**." },
        { t: 'diagram', kind: 'seq', title: 'What happens when you open a product page', actors: ['Browser', 'DNS', 'Server', 'Database'], messages: [
          { from: 0, to: 1, text: 'IP of shop.example.com?' },
          { from: 1, to: 0, text: '203.0.113.10', dashed: true },
          { from: 0, to: 2, text: 'GET /products/7' },
          { from: 2, to: 3, text: 'find product 7' },
          { from: 3, to: 2, text: 'the row', dashed: true },
          { from: 2, to: 0, text: '200 OK + JSON', dashed: true },
        ] },
        { t: 'p', text: "The list of requests a server accepts, with their inputs and outputs, is its **API** (Application Programming Interface). `GET /products/7` is one entry in that list. A network is never perfect: messages can be slow or lost, and the other side can be down. Much of system design is about coping with exactly that." },
        { t: 'quiz', q: 'What does DNS do?', options: ['Encrypts the request', 'Turns a domain name into an IP address', 'Stores the product data', 'Spreads requests across servers'], answer: 1, why: 'DNS is the lookup from a human-friendly name to a machine address. It happens before the HTTP request is sent.' },
        { t: 'h', text: 'Latency and throughput' },
        { t: 'p', text: "**Latency** is how long **one** request takes, from sending it to getting the answer. **Throughput** is **how many** requests the system completes per second, often written as **QPS** (queries per second) or **RPS** (requests per second). They are different: a system can be quick for one user and still collapse with a thousand." },
        { t: 'analogy', title: 'Think of a highway', text: "Latency is how long your car takes to drive from one city to the other. Throughput is how many cars arrive per hour. Adding lanes lets more cars through, but it does not make an empty road any shorter. When the road is jammed, though, both get worse." },
        { t: 'diagram', kind: 'flow', direction: 'col', title: 'Where the time of one request can go (example)', steps: [
          { label: 'Network to server', sub: '40 ms', tone: 'cyan' },
          { label: 'Server code runs', sub: '5 ms', tone: 'violet' },
          { label: 'Database query', sub: '20 ms', tone: 'green' },
          { label: 'Network back', sub: '40 ms', tone: 'cyan' },
        ], caption: 'Total: 105 ms. Here the network is the biggest cost, so faster code would barely help.' },
        { t: 'p', text: "Requests do not all take the same time, so we describe latency with **percentiles**. Sort all the timings. **p50** (the median) is the value half the requests beat. **p99** is the value 99 out of 100 requests beat, so it shows what your unluckiest 1% feel." },
      { t: 'hand', text: 'To read "p99 = 900 ms", picture 100 requests standing in a line from fastest to slowest. Walk to the 99th one. It took 900 ms, so 99 of them finished in that time or less. It is a **line you stand behind**, not an average of anything.' },
        { t: 'code', lang: 'js', title: 'percentiles.js - why the average misleads', code: `const times = [20, 22, 21, 25, 23, 24, 22, 21, 26, 900];   // ms

const sorted = [...times].sort((a, b) => a - b);
const percentile = (p) =>
  sorted[Math.ceil((p / 100) * sorted.length) - 1];
const average = times.reduce((sum, t) => sum + t, 0) / times.length;

console.log('average', average);
console.log('p50', percentile(50), 'p99', percentile(99));`, notes: [
          { line: 1, text: 'Nine fast requests and one very slow one.' },
          { line: 4, text: 'The "nearest rank" method: pick the value at that position in the sorted list.' },
          { line: 6, text: 'One slow request drags the average far away from what most users saw.' },
        ], output: 'average 110.4\np50 22 p99 900' },
        { t: 'callout', kind: 'remember', title: 'A handy link between the two', text: "Requests in progress at any moment = throughput x latency (this is called **Little's law**). At 1,000 requests per second, each taking 0.2 s, about 200 requests are in flight at once. If a dependency slows to 2 s, that jumps to 2,000, which is why one slow part can drown a whole server." },
      { t: 'hand', text: 'Little\'s law is just a coffee shop. If 2 people walk in every minute and each stays 10 minutes, you will usually find 20 people inside. Make the coffee slower so they stay 30 minutes, and now you need room for 60, with no extra customers at all.' },
        { t: 'quiz', q: 'A server completes 500 requests per second and each takes 100 ms. About how many are in progress at once?', options: ['5', '50', '500', '5,000'], answer: 1, why: '500 per second x 0.1 s = 50 requests in flight.' },
        { t: 'h', text: 'Units you will keep seeing' },
        { t: 'table', head: ['Unit', 'Size', 'Rough feel'], rows: [
          ['1 ms (millisecond)', '1/1,000 second', 'A quick database query is a few ms'],
          ['1 us (microsecond)', '1/1,000,000 second', 'Reading from an SSD is about 100 us'],
          ['1 ns (nanosecond)', '1/1,000,000,000 second', 'Reading from RAM is about 100 ns'],
          ['KB, MB, GB, TB, PB', 'Each about 1,000x the one before', 'A page of text is a few KB'],
        ] },
        { t: 'p', text: "**RAM** (memory) is very fast but small and emptied on restart. An **SSD** (disk) is slower but much larger and keeps data. This one difference explains why caches and databases both exist." },
        { t: 'h', text: 'What changes when users arrive' },
        { t: 'p', text: "One server and one database can serve a surprising number of users. As load grows, some part fills up first: that is the **bottleneck**. And any part whose failure stops everything is a **single point of failure (SPOF)**. **Availability** is the percentage of time the system works. **Scaling** means adding capacity." },
        { t: 'table', title: 'The helpers you add later (each gets its own lecture)', head: ['Piece', 'In plain words', 'Fixes'], rows: [
          ['**Load balancer**', 'A traffic police officer who sends each request to one of several servers', 'One server is too busy or dies'],
          ['**Cache**', 'A small, very fast copy of data you ask for often', 'The database is repeating work'],
          ['**CDN**', 'Servers around the world holding copies of files near users', 'Far-away users load slowly'],
          ['**Replica**', 'An extra copy of the database', 'Too many reads, or the database dies'],
          ['**Shard**', 'One slice of a database that was split across machines', 'Data or writes no longer fit on one machine'],
          ['**Queue**', 'A waiting line for work that can be done later', 'Slow tasks make users wait'],
        ] },
        { t: 'steps', items: [
          { title: 'Day one', text: 'One machine runs both the server and the database. Simple and fine.' },
          { title: 'Split them', text: 'The database moves to its own machine, so the two stop competing for memory and CPU.' },
          { title: 'Copy the server', text: 'Several identical servers sit behind a load balancer.' },
          { title: 'Spare the database', text: 'Add a cache for popular reads, then replicas.' },
          { title: 'Go further only if needed', text: 'CDN for files, queues for slow jobs, and sharding last.' },
        ] },
        { t: 'hand', text: 'Do not try to memorise architectures. For every box you draw, be able to finish the sentence "we need this because ...".' },
        { t: 'qa', items: [
          { q: 'What is the difference between latency and throughput?', a: 'Latency is the time for one request. Throughput is the number of requests completed per unit of time. You can raise throughput by adding servers without making any single request faster.' },
          { q: 'Why do engineers quote p99 instead of the average?', a: 'The average hides slow outliers. p99 shows the experience of the slowest 1%, and a page that makes many requests is likely to hit one of them.' },
          { q: 'What is a single point of failure?', a: 'Any component whose failure takes down the whole system, such as the only database machine. The usual fix is redundancy: a second copy that can take over.' },
        ] },
        { t: 'keypoints', items: [
          'Client asks, server decides, database remembers, network connects them.',
          'DNS finds the address; HTTP carries the request and response; the API lists what you can ask for.',
          'Latency is time per request; throughput is requests per second.',
          'Use percentiles (p50, p99), not averages.',
          'Find the bottleneck, remove single points of failure, and add pieces only when there is a reason.',
        ] },
      ],
    },
    {
      id: 'interview-framework', title: 'How to Crack a Design Interview', minutes: 22, part: 'Part 1 · Foundations',
      summary: 'A repeatable 6-step framework: requirements, estimation, API, data model, HLD and deep dive.',
      blocks: [
        { t: 'p', text: "System design rounds scare people because there is **no single right answer** and no compiler to tell you that you passed. The interviewer is not checking whether you know the exact architecture of Instagram. They are checking whether you can take a vague problem, ask smart questions, make decisions, and defend the trade-offs. That is a *skill*, and skills can be practised with a framework." },
        { t: 'callout', kind: 'info', title: 'Before you start', text: "This lecture uses the words from **Building Blocks** (the previous lecture): client, server, database, latency, QPS, p99, load balancer, cache, CDN, replica, shard and queue. It is a map of the whole topic, so some ideas are only named here and explained properly in later lectures. Come back to it after the case studies." },
        { t: 'h', text: 'What the interviewer actually scores' },
        { t: 'cards', items: [
          { title: 'Problem scoping', text: 'Do you ask about users, scale and features before drawing boxes?' },
          { title: 'Structured thinking', text: 'Do you move in an order, or jump randomly between DB and UI?' },
          { title: 'Trade-off awareness', text: 'Can you say why SQL here, why cache there, and what you give up?' },
          { title: 'Communication', text: 'Can you think aloud and take hints without getting defensive?' },
        ] },
        { t: 'hand', text: 'The biggest mistake: hearing the question and immediately naming Kafka and Redis. Spend the first 5 minutes asking questions. Senior interviewers watch for exactly this.' },
        { t: 'table', title: 'A few more words used below', head: ['Term', 'Plain meaning'], rows: [
          ['**DAU**', 'Daily active users: how many different people use it in a day'],
          ['**Durability**', 'Once saved, data is not lost'],
          ['**Consistency**', 'Everyone sees the same, latest data'],
          ['**Stale**', 'Slightly out of date'],
          ['**WebSocket**', 'A connection that stays open so the server can push messages'],
          ['**Object storage**', 'A service for large files such as images and video, for example Amazon S3'],
          ['**Idempotent**', 'Doing it twice has the same effect as doing it once'],
          ['**AZ / region**', 'A cloud region (such as Mumbai) contains several separate data centres, called availability zones'],
        ] },
        { t: 'h', text: 'The 6-step framework (45 minutes)' },
        { t: 'diagram', kind: 'flow', title: 'Your roadmap for any design question', direction: 'row', steps: [
          { label: 'Requirements', sub: '5 min', tone: 'violet' },
          { label: 'Estimation', sub: '3 min', tone: 'cyan' },
          { label: 'API', sub: '4 min', tone: 'pink' },
          { label: 'Data model', sub: '5 min', tone: 'amber' },
          { label: 'High-level design', sub: '10 min', tone: 'green' },
          { label: 'Deep dive', sub: '15 min', tone: 'red' },
        ], edges: ['scope', 'scale', 'contract', 'storage', 'bottlenecks'] },
        { t: 'h3', text: 'Step 1: Requirements (functional and non-functional)' },
        { t: 'p', text: "**Functional** requirements are what the system does: *users can shorten a URL, users can send a message*. **Non-functional** requirements are how well it does it: latency, availability, consistency, durability, scale. Also write down **out of scope** items. It protects you from the interviewer expanding the problem halfway." },
        { t: 'table', title: 'Questions to ask in the first 5 minutes', head: ['Area', 'Ask', 'Why it changes the design'], rows: [
          ['Users', 'Who uses it? How many DAU? Which regions?', 'Decides scale, CDN, multi-region'],
          ['Features', 'Must-have vs nice-to-have? Mobile + web?', 'Keeps you from designing the whole company'],
          ['Read vs write', 'Is it read-heavy or write-heavy?', 'Cache, replicas vs sharding, queues'],
          ['Latency', 'What is acceptable p99? Real-time needed?', 'Ask repeatedly (polling) vs push (WebSocket)'],
          ['Consistency', 'Can users see slightly stale data?', 'How copies stay in step; which database'],
          ['Availability', 'Is downtime acceptable? 99.9% or 99.99%?', 'Spare copies, automatic switch-over, several AZs'],
          ['Data', 'How long do we keep data? Any compliance?', 'Storage cost, auto-deletion, archiving'],
        ] },
        { t: 'quiz', q: 'Which of these is a NON-functional requirement?', options: ['Users can upload a photo', 'p99 feed load time under 300 ms', 'Users can follow other users', 'Admin can delete a post'], answer: 1, why: 'Latency targets describe quality, not a feature. The rest are features.' },
        { t: 'h3', text: 'Step 2: Back-of-the-envelope estimation' },
        { t: 'p', text: "Estimation is not about being exact. It tells you whether one machine is enough, whether the data fits in memory, and whether you need sharding. Round aggressively: treat a day as **10^5 seconds** (it is 86,400, close enough)." },
      { t: 'hand', text: 'The whole sum is three moves. How many **actions a day**? Divide by 100,000 to get actions **per second**. Then multiply by about 3 for the busy hour. For storage, multiply the daily writes by the size of one. That is enough to choose between one machine and many.' },
        { t: 'table', title: 'Numbers worth memorising', head: ['Item', 'Value', 'Use'], rows: [
          ['Seconds per day', '~86,400, use 10^5', 'Daily count / 10^5 = average QPS'],
          ['Peak factor', '2x to 5x average', 'Design for peak, not average'],
          ['1 million / day', '~12 requests per second', 'Quick conversion'],
          ['Bandwidth', 'QPS x size of one response', '10k QPS x 100 KB = 1 GB per second'],
          ['1 KB, 1 MB, 1 GB, 1 TB, 1 PB', '10^3, 10^6, 10^9, 10^12, 10^15 bytes', 'Storage maths (1 byte = 8 bits)'],
          ['Memory read', '~100 ns', 'Cache is cheap'],
          ['SSD random read', '~100 us (microseconds)', 'Roughly 1000x slower than RAM'],
          ['Same-datacenter round trip', '~0.5 ms', 'Microservice hops add up'],
          ['Cross-continent round trip', '~150 ms', 'Why CDNs and regions exist'],
          ['Single server (typical)', 'a few thousand to ~10k simple QPS', 'A rough guess; real code varies widely'],
          ['Availability 99.9% / 99.99%', '~8.8 h / ~53 min downtime per year', 'Pick nines honestly'],
        ] },
        { t: 'code', lang: 'js', title: 'estimate.js - a worked example', code: `// Twitter-like service: 100M DAU
// each user posts 2 tweets a day and reads 100
const DAU = 100e6;
const writesPerDay = DAU * 2;          // 200M
const readsPerDay = DAU * 100;         // 10B
const secondsPerDay = 1e5;             // rounded from 86,400

const avgWriteQps = writesPerDay / secondsPerDay;   // 2,000
const avgReadQps = readsPerDay / secondsPerDay;     // 100,000
const peakReadQps = avgReadQps * 3;                 // 300,000

const bytesPerTweet = 300;             // text + metadata (no media)
const storagePerDay = writesPerDay * bytesPerTweet; // 60 GB / day
const storagePerYear = storagePerDay * 365;         // ~22 TB / year

console.log({ avgWriteQps, avgReadQps, peakReadQps });
console.log('GB/day:', storagePerDay / 1e9,
  'TB/year:', storagePerYear / 1e12);`, notes: [
          { line: 3, text: 'Always state assumptions out loud. The interviewer can correct you early.' },
          { line: 6, text: 'Use 10^5 instead of 86,400. Easy mental division.' },
          { line: 9, text: 'Read:write is 50:1, so this is a read-heavy system. Caching will matter.' },
          { line: 10, text: 'Multiply by 2-5x for peak. Designs fail at peak, not at average.' },
          { line: 12, text: 'Text only. Media goes to object storage and is estimated separately.' },
        ], output: "{ avgWriteQps: 2000, avgReadQps: 100000, peakReadQps: 300000 }\nGB/day: 60 TB/year: 21.9" },
        { t: 'callout', kind: 'tip', title: 'What to conclude from the numbers', text: "300k read QPS means a single DB is dead on arrival, so you need caching and read replicas. 60 GB per day is about 22 TB per year, or roughly 66 TB with three copies, so one machine is not the long-term home: plan to split the data. Say these conclusions aloud. The numbers are only useful if they **drive a decision**." },
        { t: 'h3', text: 'Step 3: API design' },
        { t: 'p', text: "Define the public contract before the internals. Pick REST (plain HTTP with URLs and verbs, covered in the API topic) unless you need server push (WebSocket). Between your own services, gRPC (a compact binary protocol) is a common choice. Mention **pagination** (sending results in pages; for feeds use a *cursor*, a marker meaning \"continue after this item\"), **authentication**, and **idempotency keys** (a unique ID the client sends so a retried request is not applied twice) for anything that moves money or creates resources." },
      { t: 'hand', text: 'An idempotency key is a receipt number you choose **before** you pay. If the network drops and you press Pay again with the same number, the server says "I already did that one, here is the result" instead of charging you a second time.' },
        { t: 'code', lang: 'http', title: 'API sketch for a feed service', code: `POST /v1/posts                     -> 201 { postId }
     body: { text, mediaIds[] }
GET  /v1/feed?cursor=abc&limit=20  -> 200 { items[], nextCursor }
POST   /v1/users/{id}/follow       -> 204
DELETE /v1/users/{id}/follow       -> 204
POST /v1/payments                  -> 201 { paymentId }
     Idempotency-Key: 7f3a...`, notes: [
          { line: 1, text: 'Version in the path so you can evolve without breaking old apps.' },
          { line: 3, text: 'Cursor pagination stays correct when new posts arrive. OFFSET does not.' },
          { line: 7, text: 'The key lets a client safely retry a POST without double charging.' },
        ] },
        { t: 'h3', text: 'Step 4: Data model' },
        { t: 'p', text: "List the entities, their relationships, and the **access patterns** (the queries you must serve fast). Then choose storage per entity: relational (SQL tables) for users and money, key-value or wide-column stores (explained in Databases at Scale) for huge append-heavy data, object storage for large files, a search index for text queries. The access pattern, not fashion, picks the database." },
        { t: 'h3', text: 'Step 5: High-level design' },
        { t: 'p', text: "Draw the boring skeleton first: client, load balancer, stateless app servers (servers that keep no user data of their own, so any of them can answer), cache, database. Then walk **one request end to end** for the main use case. Only after that add queues, CDN and workers where the numbers demand them." },
        { t: 'diagram', kind: 'graph', title: 'The default skeleton almost every answer starts from', nodes: [
          { id: 'client', label: 'Clients', x: 8, y: 50 },
          { id: 'cdn', label: 'CDN', x: 28, y: 14, tone: 'cyan' },
          { id: 'lb', label: 'Load balancer', x: 28, y: 50, tone: 'violet' },
          { id: 'app', label: 'App servers (stateless)', x: 54, y: 50, tone: 'violet' },
          { id: 'cache', label: 'Cache (Redis)', x: 80, y: 20, tone: 'amber' },
          { id: 'db', label: 'Primary DB + replicas', x: 80, y: 50, tone: 'green' },
          { id: 'q', label: 'Queue', x: 54, y: 84, tone: 'pink' },
          { id: 'worker', label: 'Workers', x: 80, y: 84, tone: 'pink' },
        ], edges: [
          { from: 'client', to: 'cdn', label: 'static', directed: true },
          { from: 'client', to: 'lb', directed: true },
          { from: 'lb', to: 'app', directed: true },
          { from: 'app', to: 'cache', directed: true },
          { from: 'app', to: 'db', directed: true },
          { from: 'app', to: 'q', label: 'async', directed: true },
          { from: 'q', to: 'worker', directed: true },
        ] },
        { t: 'h3', text: 'Step 6: Deep dive and bottlenecks' },
        { t: 'p', text: "The interviewer will pick one or two areas, or you should volunteer them: *How do you shard? What if the cache dies? What if a celebrity has 50M followers?* Look for **single points of failure**, **hot keys** (one item that gets far more traffic than the rest) and **write amplification** (one user action causing a huge number of writes). Finish with monitoring and what you would improve with more time." },
        { t: 'analogy', title: 'In real life', text: "Imagine you are a wedding planner. First you ask how many guests, what the budget is, and whether the menu is veg or non-veg (requirements). Then you work out how much food to cook (estimation). Then comes the menu card (API), the kitchen layout (data model), and the floor plan of the whole hall (HLD). Last, you ask what happens if the cook falls ill (deep dive)." },
        { t: 'compare', left: { title: 'Weak answer', tone: 'bad', items: ['Starts drawing instantly', 'Names tech without reasons', 'Never mentions failures', 'Silent for long stretches'] }, right: { title: 'Strong answer', tone: 'good', items: ['Clarifies, then states assumptions', 'Each box has a reason and an alternative', 'Calls out bottlenecks unprompted', 'Thinks aloud and invites feedback'] } },
        { t: 'callout', kind: 'mistake', title: 'Common traps', text: "Over-engineering for 1,000 users with Kafka and 12 microservices. Ignoring the interviewer's hints. Using a buzzword you cannot explain. Starting the deep dive without finishing a basic working design." },
        { t: 'quiz', q: 'You estimate 50,000 read QPS and 500 write QPS. What is the most natural first move?', options: ['Shard the database immediately', 'Add caching and read replicas', 'Move to microservices', 'Use a message queue for reads'], answer: 1, why: 'A 100:1 read-heavy ratio is solved cheaply with a cache and replicas. Sharding is for write or storage limits.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'How do you handle an ambiguous design question?', a: 'Restate the problem, ask about users, scale, core features, and consistency/latency needs, write down assumptions and out-of-scope items, and confirm them. Then proceed in a fixed order.' },
          { q: 'Why do back-of-envelope estimation at all?', a: 'To decide architecture: whether one DB suffices, whether data fits in memory, how many servers, and whether caching or sharding is needed. It turns opinions into numbers.' },
          { q: 'What do you do if you do not know a technology the interviewer mentions?', a: 'Say so honestly, then reason from first principles about what problem it solves and compare with something you know. Honesty plus reasoning beats bluffing.' },
        ] },
        { t: 'keypoints', items: [
          'Follow the order: requirements, estimation, API, data model, HLD, deep dive.',
          'Always separate functional, non-functional and out-of-scope.',
          'Use 10^5 seconds per day, design for 2-5x peak, and let numbers drive decisions.',
          'Access patterns pick the database, not trends.',
          'Walk one request end to end, then hunt for bottlenecks and single points of failure.',
          'Every choice needs a reason AND an alternative you rejected.',
        ] },
      ],
    },
    {
      id: 'scalability-load-balancing', title: 'Scalability and Load Balancing', minutes: 19, part: 'Part 1 · Foundations',
      summary: 'Vertical vs horizontal scaling, stateless services, and how load balancers pick a server.',
      blocks: [
        { t: 'p', text: "A system is **scalable** if adding resources gives you roughly proportional extra capacity. Not infinite capacity, just a clear, affordable path to handle 10x traffic without a rewrite. Two knobs exist: make the machine bigger, or add more machines." },
        { t: 'h', text: 'Vertical vs horizontal scaling' },
        { t: 'compare', left: { title: 'Vertical (scale up)', tone: 'neutral', items: ['Bigger CPU, more RAM, faster disk', 'Zero code change, simple', 'Hard ceiling and cost grows steeply', 'Single point of failure', 'Needs downtime to resize'] }, right: { title: 'Horizontal (scale out)', tone: 'good', items: ['Add more commodity machines', 'Near-linear capacity, cheaper per unit', 'Needs load balancing and stateless design', 'Failure of one node is tolerable', 'Adds distributed-system complexity'] } },
        { t: 'hand', text: 'Practical tip: scale vertically first (cheap and simple), and go horizontal only when you hit the limit. Do not spin up 50 servers on day 1 of a startup.' },
        { t: 'h', text: 'Stateless services' },
        { t: 'p', text: "Horizontal scaling only works smoothly when any server can handle any request. That means the app server keeps **no user-specific state in its own memory**. Sessions, carts and uploads live in a shared store (Redis, DB, S3). Then servers are interchangeable: remove one, add one, nobody notices. **Redis**, used below, is a very fast in-memory key-value store that all servers can share." },
      { t: 'hand', text: '"Stateless" does not mean the app has no data. It means the server in front of you is not **the only one who remembers** you. Think of a bank where any counter can serve you because your records are in the central system, not in one clerk\'s head.' },
        { t: 'compare', left: { title: 'Stateful server', tone: 'bad', lang: 'js', code: `const sessions = {}; // lost on restart,\n// invisible to other servers\napp.post('/login', (req, res) => {\n  sessions[req.body.user] = { loggedIn: true };\n});` }, right: { title: 'Stateless server', tone: 'good', lang: 'js', code: `app.post('/login', async (req, res) => {\n  // password already verified\n  const sid = crypto.randomUUID();\n  await redis.set('sess:' + sid,\n    req.body.user, 'EX', 3600);\n  res.cookie('sid', sid, { httpOnly: true, secure: true });\n  res.sendStatus(204);\n});` } },
        { t: 'callout', kind: 'info', title: 'JWT is the other route', text: "A **JWT** (JSON Web Token, covered in the API and Auth topic) is a signed token that carries the identity itself, so servers need no session lookup at all. Trade-off: you cannot easily revoke a token before it expires without keeping a deny-list." },
      { t: 'quiz', q: 'Your app keeps login sessions in each server\'s memory. You add a second server behind a round robin load balancer. What will users most likely see?', options: ['Login works but pages load twice as slowly', 'The database rejects the second server', 'They appear logged out on some requests', 'Nothing changes, because memory is shared automatically'], answer: 2, why: 'A session created on one server is unknown to the other. Whenever a request lands on the other server, the user looks logged out. Keep sessions in a shared store.' },
        { t: 'h', text: 'What a load balancer does' },
        { t: 'p', text: "A load balancer (LB) sits in front of your servers, spreads requests across them, runs **health checks** and removes dead nodes. **Layer 4** LBs route on IP address and port only, without reading the content (fast, works for any protocol). **Layer 7** LBs read the HTTP request, so they can route by path, header or cookie and **terminate TLS** (decrypt HTTPS so the servers behind do not have to). The layer numbers come from the network model in CS Fundamentals. Examples: Nginx, HAProxy, AWS ALB/NLB." },
        { t: 'diagram', kind: 'graph', title: 'Redundant LBs in front of a server pool', nodes: [
          { id: 'users', label: 'Users', x: 8, y: 50 },
          { id: 'dns', label: 'DNS / Anycast', x: 28, y: 50, tone: 'cyan' },
          { id: 'lb1', label: 'LB (active)', x: 50, y: 28, tone: 'violet' },
          { id: 'lb2', label: 'LB (standby)', x: 50, y: 72, tone: 'gray' },
          { id: 's1', label: 'Server 1', x: 78, y: 14, tone: 'green' },
          { id: 's2', label: 'Server 2', x: 78, y: 50, tone: 'green' },
          { id: 's3', label: 'Server 3', x: 78, y: 86, tone: 'red' },
        ], edges: [
          { from: 'users', to: 'dns', directed: true },
          { from: 'dns', to: 'lb1', directed: true },
          { from: 'dns', to: 'lb2', label: 'failover', directed: true },
          { from: 'lb1', to: 's1', directed: true },
          { from: 'lb1', to: 's2', directed: true },
          { from: 'lb1', to: 's3', label: 'health check failed', directed: true },
        ] },
        { t: 'h3', text: 'Load balancing algorithms' },
        { t: 'table', title: 'Pick the algorithm by the workload', head: ['Algorithm', 'How it picks', 'Best for', 'Weakness'], rows: [
          ['Round robin', 'Next server in a circle', 'Equal servers, similar short requests', 'Ignores current load'],
          ['Weighted round robin', 'Bigger servers get more turns', 'Mixed hardware', 'Weights are static'],
          ['Least connections', 'Server with fewest active connections', 'Long-lived or uneven requests', 'Needs connection tracking'],
          ['Least response time', 'Fastest recent responder', 'Latency-sensitive APIs', 'Noisy measurements'],
          ['IP hash', 'hash(client IP) mod N', 'Cheap sticky sessions', 'Reshuffles when N changes'],
          ['Consistent hashing', 'Key placed on a hash ring (see Databases at Scale)', 'Caches, sharded stores', 'More complex'],
          ['Power of two choices', 'Pick 2 random, take the less loaded', 'Large fleets', 'Needs load info'],
        ] },
        { t: 'code', lang: 'js', title: 'lb.js - round robin vs least connections', code: `class Pool {
  constructor(servers) {
    this.servers = servers.map(
      (url) => ({ url, active: 0, healthy: true }));
    this.i = 0;
  }
  roundRobin() {
    const alive = this.servers.filter((s) => s.healthy);
    if (!alive.length) throw new Error('no healthy backend');
    return alive[this.i++ % alive.length];
  }
  leastConnections() {
    const alive = this.servers.filter((s) => s.healthy);
    if (!alive.length) throw new Error('no healthy backend');
    return alive.reduce(
      (best, s) => (s.active < best.active ? s : best));
  }
}
const pool = new Pool(
  ['http://a:3000', 'http://b:3000', 'http://c:3000']);

async function handle(request, forward) {
  const s = pool.leastConnections();
  s.active++;                        // request starts
  try {
    return await forward(s.url, request);
  } finally {
    s.active--;                      // runs even if forward fails
  }
}`, notes: [
          { line: 3, text: 'Each backend tracks its in-flight requests and health state.' },
          { line: 8, text: 'Skip unhealthy servers. Health checks flip this flag.' },
          { line: 10, text: 'Modulo over the alive list, not the full list, or you hit dead servers.' },
          { line: 15, text: 'One pass to find the minimum active count.' },
          { line: 27, text: 'finally always runs. Without it, a failed request would leave the count too high forever.' },
        ] },
        { t: 'quiz', q: 'Requests vary hugely in duration (1 ms to 30 s). Which algorithm fits best?', options: ['Round robin', 'Least connections', 'IP hash', 'Random'], answer: 1, why: 'Round robin would pile slow requests on unlucky servers. Least connections adapts to real in-flight load.' },
        { t: 'h', text: 'Sticky sessions, health checks and who balances the balancer' },
        { t: 'list', items: [
          '**Sticky sessions** pin a user to one server via cookie. Easy, but uneven load and lost state on crash. Prefer stateless servers plus a shared session store.',
          '**Health checks**: active (LB pings `/health`) and passive (LB notices errors). Return 503 on dependency failure only if you want removal from rotation.',
          '**Connection draining**: finish in-flight requests before removing a server during deploys.',
          '**The LB itself is a SPOF**: run an active-passive pair sharing a *floating IP* (an address that moves to the standby on failure), or several active ones behind DNS or *anycast* (the same IP announced from many places). Cloud LBs do this for you.',
          '**Global load balancing**: GeoDNS answers each user with the address of a nearby region.',
        ] },
        { t: 'analogy', title: 'In real life', text: "A load balancer is like the token system in a bank. A customer (request) arrives, gets a token, and is sent to whichever counter is free. If the clerk at one counter has gone for tea (health check fails), no tokens go there. And if the token machine itself breaks, a second machine must be ready to take over." },
        { t: 'h', text: 'Autoscaling' },
        { t: 'p', text: "**Autoscaling** adds or removes servers automatically from a rule such as \"keep average CPU near 60%\". You set a minimum (for redundancy) and a maximum (to protect your bill). New servers take time to start, so keep some headroom for sudden spikes." },
        { t: 'table', title: 'How many servers? A worked example', head: ['Step', 'Math', 'Result'], rows: [
          ['Peak load', 'given', '12,000 requests/s'],
          ['One server', 'measured by load testing', '1,000 requests/s'],
          ['Run at ~60%', '12,000 / 600', '20 servers'],
          ['Survive losing 1 of 3 zones', '20 / 2 per remaining zone', '10 per zone, 30 total'],
        ] },
      { t: 'hand', text: 'Why 30 servers when 20 are enough? You are planning for the bad day. If a whole zone goes dark, the **two zones left** must still add up to 20. So each zone needs 10, and on a normal day you simply run with spare room.' },
        { t: 'h', text: 'Scaling beyond the app tier' },
        { t: 'p', text: "App servers are the easy part. The database is the hard part because it holds state. The usual ladder is: scale up the DB, add a cache, add read replicas, split by function (users DB vs orders DB), and finally shard. We cover that in later lectures. The mental model: **stateless tiers scale by cloning, stateful tiers scale by partitioning and replicating.**" },
        { t: 'table', title: 'Scaling ladder cheat-sheet', head: ['Symptom', 'First fix', 'Next fix'], rows: [
          ['CPU high on app servers', 'Add servers behind an LB', 'Autoscaling rules'],
          ['DB reads slow', 'Add indexes, cache hot reads', 'Read replicas'],
          ['DB writes slow', 'Batch writes, async via queue', 'Shard the data'],
          ['Static assets slow worldwide', 'CDN', 'Image resizing at edge'],
          ['One feature hogs everything', 'Rate limit, isolate pool', 'Split into a service'],
        ] },
        { t: 'callout', kind: 'interview', title: 'Often asked', text: "Your servers are stateless but login keeps breaking after a deploy. What happened? (Sessions in server memory. Move them to Redis or use signed tokens.)" },
        { t: 'qa', items: [
          { q: 'Why not always scale vertically?', a: 'There is a hardware ceiling, cost rises non-linearly, and one big box is a single point of failure. Horizontal scaling gives elasticity and fault tolerance.' },
          { q: 'Layer 4 vs Layer 7 load balancer?', a: 'L4 forwards TCP/UDP by IP and port: very fast and protocol-agnostic. L7 understands HTTP, so it can route by URL or header, terminate TLS, and do rate limiting, at slightly higher cost.' },
          { q: 'What problem does IP-hash balancing have?', a: 'When the server count changes, most clients remap to different servers, breaking affinity and cold-starting caches. Consistent hashing fixes this.' },
        ] },
        { t: 'keypoints', items: [
          'Vertical is simple but capped; horizontal is elastic but needs stateless design.',
          'Move sessions and files out of the app server into Redis, DB or S3.',
          'L4 is fast, L7 is smart. Health checks and draining keep deploys safe.',
          'Round robin for uniform work, least connections for uneven work, hashing for affinity.',
          'The LB must not be a single point of failure.',
          'Stateless tiers clone; stateful tiers partition and replicate.',
        ] },
      ],
    },
    {
      id: 'caching', title: 'Caching, CDN and Eviction', minutes: 22, part: 'Part 2 · Building Blocks',
      summary: 'Cache strategies, eviction policies, CDNs, invalidation and surviving a cache stampede.',
      blocks: [
        { t: 'p', text: "A **cache** keeps a copy of expensive-to-get data in a fast place so the next request skips the slow path. RAM is roughly 1000x faster than SSD and much faster than running a database query, so a good cache is the cheapest performance win in system design. A **hit** means the data was in the cache, a **miss** means it was not, and **TTL** (time to live) is how long an entry lasts before it expires. Caching is also behind the famous joke: *there are only two hard things, cache invalidation and naming things.* **Invalidation** means removing or refreshing a copy that is no longer true." },
        { t: 'h', text: 'Where caches live' },
        { t: 'diagram', kind: 'layers', title: 'Cache layers from user to disk', layers: [
          { label: 'Browser cache', sub: 'HTTP cache headers, service worker', tone: 'violet' },
          { label: 'CDN edge', sub: 'static files, images, even API responses', tone: 'cyan' },
          { label: 'API gateway / reverse proxy', sub: 'a server in front of your app: Nginx, Varnish', tone: 'pink' },
          { label: 'Application cache', sub: 'Redis / Memcached, in-process LRU', tone: 'amber' },
          { label: 'Database', sub: 'keeps hot data pages in memory', tone: 'green' },
        ] },
        { t: 'h', text: 'Caching strategies' },
        { t: 'table', title: 'Read and write patterns', head: ['Pattern', 'How it works', 'Good', 'Bad'], rows: [
          ['Cache-aside (lazy)', 'App checks the cache; on a miss it reads the DB and fills the cache', 'Simple; only requested data is cached', 'First read is slow; short stale window'],
          ['Read-through', 'The cache itself loads from the DB on a miss', 'Simpler app code', 'Needs a smarter cache layer'],
          ['Write-through', 'Every write goes to cache and DB before replying', 'Cache stays fresh', 'Slower writes; caches data nobody reads'],
          ['Write-behind (write-back)', 'Write the cache now, the DB later in batches', 'Very fast writes', 'Data is lost if the cache dies before saving'],
          ['Write-around', 'Write only to the DB, skip the cache', 'Cache is not filled with cold data', 'Fresh writes miss at first read'],
        ] },
        { t: 'code', lang: 'js', title: 'cache-aside.js', code: `import Redis from 'ioredis';
const redis = new Redis();

async function getProduct(id) {
  const key = 'product:' + id;
  const hit = await redis.get(key);
  if (hit) return JSON.parse(hit);                 // cache hit

  const product = await db.products.findById(id);  // slow path
  if (product) {
    await redis.set(key, JSON.stringify(product), 'EX', 300);
  }
  return product;
}

async function updateProduct(id, data) {
  await db.products.update(id, data);
  await redis.del('product:' + id);      // delete, don't update
}`, notes: [
          { line: 5, text: 'Namespaced keys avoid collisions between entities.' },
          { line: 7, text: 'Fast path: one Redis round trip, no DB.' },
          { line: 11, text: 'TTL is your safety net. Even if invalidation is missed, staleness ends in 5 min.' },
          { line: 18, text: 'Delete beats update: two concurrent writers cannot leave the older value in the cache.' },
        ] },
        { t: 'hand', text: 'Interview tip: the default answer is cache-aside + TTL + delete on write. You will rarely go wrong with it, and then you can discuss variations.' },
        { t: 'callout', kind: 'warn', title: 'One race still exists', text: "A reader misses and fetches the old row. Before it fills the cache, a writer updates the DB and deletes the key. The reader then stores the **old** value. It is rare, and the TTL limits the damage. That is why you should always set one." },
      { t: 'hand', text: 'Follow the clock: you read the old price, someone changes the price and clears the cache, then you finally write your note, with the **old** price, into the now empty cache. Your note was already out of date when you stuck it up. The TTL is what eventually takes it down.' },
        { t: 'h3', text: 'Is the cache worth it? Hit ratio' },
        { t: 'table', title: 'Cache read 1 ms, DB read 20 ms extra on a miss', head: ['Hit ratio', 'Average read', 'Reads reaching the DB per 10,000'], rows: [
          ['0%', '21 ms', '10,000'],
          ['50%', '11 ms', '5,000'],
          ['90%', '3 ms', '1,000'],
          ['99%', '1.2 ms', '100'],
        ] },
        { t: 'p', text: "Notice the last two rows: going from 90% to 99% cuts database load by **ten times**. The reverse is also true. If a cache that absorbs 99% of reads disappears, the database suddenly gets 100x its normal load." },
        { t: 'h', text: 'Eviction policies' },
        { t: 'p', text: "Memory is finite, so when the cache is full something must go. This is **eviction**. In Redis you set a memory limit with `maxmemory` and choose a rule with `maxmemory-policy`. The default is `noeviction`, which rejects new writes when full, so for a cache pick something like `allkeys-lru` or `allkeys-lfu`." },
        { t: 'table', head: ['Policy', 'Evicts', 'Good for', 'Catch'], rows: [
          ['LRU', 'Least recently used', 'General purpose, temporal locality', 'A big scan flushes hot items'],
          ['LFU', 'Least frequently used', 'Stable popular items', 'Old popular items linger; needs decay'],
          ['FIFO', 'Oldest inserted', 'Simple queues', 'Ignores usefulness'],
          ['TTL-based', 'Expired keys first', 'Data with natural lifetime', 'Alone, does not limit memory'],
          ['Random', 'A random key', 'Very cheap', 'Unpredictable hit rate'],
        ] },
        { t: 'code', lang: 'js', title: 'lru.js - O(1) LRU using Map insertion order', code: `class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.map = new Map();          // keeps insertion order
  }
  get(key) {
    if (!this.map.has(key)) return undefined;
    const value = this.map.get(key);
    this.map.delete(key);          // move to "most recent" end
    this.map.set(key, value);
    return value;
  }
  put(key, value) {
    if (this.map.has(key)) this.map.delete(key);
    else if (this.map.size >= this.capacity) {
      const oldest = this.map.keys().next().value;
      this.map.delete(oldest);     // evict least recent
    }
    this.map.set(key, value);
  }
}
const c = new LRUCache(2);
c.put('a', 1); c.put('b', 2); c.get('a'); c.put('c', 3);
console.log(c.get('b'), c.get('a'));`, notes: [
          { line: 4, text: 'JS Map iterates in insertion order. First key = least recently used.' },
          { line: 9, text: 'Re-inserting on read refreshes recency.' },
          { line: 16, text: 'Full and key is new: drop the first (oldest) key.' },
          { line: 23, text: 'b was least recent after a was read, so b is evicted.' },
        ], output: 'undefined 1' },
        { t: 'quiz', q: 'A nightly job scans millions of rarely reused rows through your LRU cache. What is the risk?', options: ['Cache poisoning', 'Hot items get evicted (cache pollution)', 'TTL stops working', 'Stampede'], answer: 1, why: 'A one-time scan marks cold rows as recent and pushes out genuinely hot keys. Have the job read the database without filling the cache, or use LFU.' },
        { t: 'h', text: 'CDN: caching at the edge' },
        { t: 'p', text: "A **Content Delivery Network** puts copies of your content on servers near users, called **edge** locations. Your own server, where the original lives, is the **origin**. A Mumbai user fetching an image from a US origin pays ~200 ms; from a Mumbai edge, ~10 ms. **Pull CDN**: edge fetches from origin on first request, then caches (default choice). **Push CDN**: you upload content ahead of time (good for big, rarely changing files). Control it with headers." },
        { t: 'code', lang: 'http', title: 'Cache-Control headers', code: `# Versioned file (app.4f9c2.js): cache for a year, never re-check
Cache-Control: public, max-age=31536000, immutable

# API/HTML that may change: store it, but always check first
Cache-Control: no-cache
ETag: "v42"

# Personal data: never store in shared caches
Cache-Control: private, no-store`, notes: [
          { line: 2, text: 'Put a content hash in the filename so a deploy gives a new URL, which sidesteps invalidation.' },
          { line: 6, text: 'no-cache does NOT mean do not cache. It means ask the origin first. With the ETag (a version tag) the origin can reply 304 Not Modified, with no body.' },
          { line: 9, text: 'private keeps CDNs from caching user-specific responses.' },
        ] },
      { t: 'quiz', q: 'A response is sent with `Cache-Control: no-cache` and an ETag. What does a browser do with it?', options: ['It may store it, but must check with the server before reusing it', 'It must never write it to the cache', 'It reuses it for one year without asking', 'It shares it with all other users'], answer: 0, why: 'The name misleads. no-cache means "revalidate first". If the ETag still matches, the server replies 304 and the stored copy is reused. no-store is the one that forbids saving.' },
        { t: 'callout', kind: 'mistake', title: 'Classic CDN bug', text: "Caching a response that contains a user's personal data (for example a logged-in homepage) at the edge, so another user sees it. Mark such responses `private, no-store`, and do not cache requests that carry cookies or an Authorization header." },
        { t: 'h', text: 'Cache invalidation and consistency' },
        { t: 'list', items: [
          '**TTL**: simplest, bounded staleness. Add random jitter (TTL +- 10%) so keys do not expire together.',
          '**Explicit invalidation**: delete the key on write. Fast but easy to miss a code path.',
          '**Event-driven**: every database change is published as a message (called *change data capture*, CDC) and caches delete the matching keys.',
          '**Versioned keys**: `user:42:v7`. Old versions simply stop being read.',
        ] },
        { t: 'h', text: 'Cache stampede (thundering herd)' },
        { t: 'p', text: "A hot key expires. In the same instant, 5,000 requests all miss and all hit the database to rebuild it. The database falls over, which makes the rebuilding slower, which causes more misses. This is a **cache stampede**, and it is a favourite follow-up question. One fix is a **lock** in Redis: `SET key value NX EX 10` succeeds only if the key does not exist yet, so only one request wins the job of rebuilding." },
      { t: 'hand', text: 'Everyone reaches for the milk at the same moment, finds the fridge empty, and all 5,000 run to the shop. The fix is a note on the door: "**I have gone to get it**". The others wait a moment, or make do with yesterday\'s milk.' },
        { t: 'diagram', kind: 'seq', title: 'Stampede prevented with a lock (single flight)', actors: ['Request A', 'Request B', 'Redis', 'DB'], messages: [
          { from: 0, to: 2, text: 'GET hot:key' },
          { from: 2, to: 0, text: 'miss', dashed: true },
          { from: 0, to: 2, text: 'SET lock:hot:key NX EX 10' },
          { from: 2, to: 0, text: 'OK (A owns rebuild)', dashed: true },
          { from: 1, to: 2, text: 'GET hot:key' },
          { from: 2, to: 1, text: 'miss, lock taken: wait/retry or serve stale', dashed: true },
          { from: 0, to: 3, text: 'load value' },
          { from: 3, to: 0, text: 'row', dashed: true },
          { from: 0, to: 2, text: 'SET hot:key, then release lock' },
        ] },
        { t: 'p', text: "Give the lock a TTL so a crashed owner cannot hold it forever. Also store a random value in it and delete it only if that value is still yours, otherwise a slow request can delete someone else's lock." },
        { t: 'table', title: 'Three distinct cache failure modes', head: ['Problem', 'What happens', 'Fixes'], rows: [
          ['Stampede / dogpile', 'One hot key expires, many concurrent rebuilds', 'Lock or single-flight, TTL jitter (random extra time), serve the old value while refreshing'],
          ['Penetration', 'Requests for keys that never exist bypass cache every time', 'Cache "not found" briefly; check a Bloom filter (a tiny structure that can say "definitely not there"); validate input'],
          ['Avalanche', 'Many keys expire at once or cache node dies', 'TTL jitter, replicated cache, pre-fill before traffic, limit DB load'],
        ] },
        { t: 'code', lang: 'js', title: 'single-flight.js - one rebuild per key per process', code: `const inflight = new Map();

async function getWithSingleFlight(key, loader, ttl = 300) {
  const cached = await redis.get(key);
  if (cached) return JSON.parse(cached);

  if (inflight.has(key)) return inflight.get(key);   // join it

  const promise = (async () => {
    try {
      const value = await loader();
      const jitter = Math.floor(Math.random() * 30);
      await redis.set(key, JSON.stringify(value), 'EX', ttl + jitter);
      return value;
    } finally {
      inflight.delete(key);
    }
  })();
  inflight.set(key, promise);
  return promise;
}`, notes: [
          { line: 7, text: 'Concurrent callers in this process share ONE loader call.' },
          { line: 12, text: 'Random jitter spreads expiry so keys do not die together.' },
          { line: 15, text: 'Always clean up, even when the loader throws.' },
          { line: 3, text: 'Across multiple servers you additionally want a Redis lock (SET NX EX), as in the diagram.' },
        ] },
        { t: 'analogy', title: 'In real life', text: "A cache is like the popular items a shop keeps on its counter. Fetching from the warehouse (the database) takes time. If every customer asks at once and the counter is empty, everyone rushes to the warehouse and the gate jams. So only one person goes to fetch it, and the rest wait in line." },
        { t: 'qa', items: [
          { q: 'Cache-aside vs write-through?', a: 'Cache-aside loads lazily on read and the app manages the cache. Write-through updates cache and DB together on every write, so reads are always fresh but writes are slower and unused data can fill the cache.' },
          { q: 'How do you size a cache?', a: 'Estimate the working set, the data that is actually requested often (a common rule of thumb: 20% of items get 80% of traffic). Multiply the hot item count by item size, add overhead, then watch the hit ratio and resize until the gains flatten.' },
          { q: 'Redis vs Memcached?', a: 'Memcached is a simple multi-threaded string cache. Redis adds data structures (lists, sets, sorted sets), optional saving to disk, replication, scripting, publish/subscribe and clustering. Redis (or its open-source fork Valkey) is the usual choice today.' },
        ] },
        { t: 'keypoints', items: [
          'Cache-aside + TTL + delete-on-write is the default pattern.',
          'LRU is the usual eviction policy; know LFU and its trade-off.',
          'CDN caches static content near users. Use hashed filenames and Cache-Control correctly.',
          'Stampede: lock/single-flight, jittered TTL, serve stale. Penetration: cache nulls or Bloom filter.',
          'Never cache private data in shared caches.',
          'Measure hit ratio; a cache with a low hit ratio is just extra latency.',
        ] },
      ],
    },
    {
      id: 'databases-at-scale', title: 'Databases at Scale', minutes: 25, part: 'Part 2 · Building Blocks',
      summary: 'Replication, sharding, consistent hashing, CAP/PACELC and how to choose SQL vs NoSQL.',
      blocks: [
        { t: 'p', text: "Your app tier clones easily. The database does not, because it owns the truth. Every scaling trick for data is a trade between **performance, consistency, and complexity**. This lecture is the toolbox: replicate for reads and safety, shard for writes and size, and know what you give up each time." },
        { t: 'p', text: "Quick recap from the SQL topic: an **index** is a sorted lookup structure that lets the database find rows without scanning the whole table, and a **transaction** is a group of changes that all succeed or all fail (the heart of **ACID**). Add the right indexes before anything on this page." },
        { t: 'h', text: 'Step 1: Replication' },
        { t: 'p', text: "Keep copies of the same data on several machines. Benefits: **read scaling**, **high availability** (promote a replica if the primary dies), and **geo-locality**. The classic setup is **leader-follower**: all writes go to the leader, which streams its log of changes (in Postgres, the write-ahead log or **WAL**) to followers; reads can go to followers. Primary/replica means the same as leader/follower." },
        { t: 'diagram', kind: 'graph', title: 'Leader-follower with sync and async replicas', nodes: [
          { id: 'app', label: 'App servers', x: 10, y: 50 },
          { id: 'leader', label: 'Leader (writes)', x: 42, y: 50, tone: 'violet' },
          { id: 'f1', label: 'Follower 1 (sync)', x: 80, y: 18, tone: 'green' },
          { id: 'f2', label: 'Follower 2 (async)', x: 80, y: 50, tone: 'cyan' },
          { id: 'f3', label: 'Follower 3 (far region)', x: 80, y: 84, tone: 'cyan' },
        ], edges: [
          { from: 'app', to: 'leader', label: 'writes', directed: true },
          { from: 'leader', to: 'f1', label: 'WAL stream', directed: true },
          { from: 'leader', to: 'f2', directed: true },
          { from: 'leader', to: 'f3', directed: true },
          { from: 'app', to: 'f2', label: 'reads', directed: true },
        ] },
        { t: 'table', title: 'Replication styles', head: ['Style', 'How', 'Pros', 'Cons'], rows: [
          ['Synchronous', 'Leader waits for follower ack before commit', 'No data loss on failover', 'Slower writes; one slow follower stalls writes'],
          ['Asynchronous', 'Leader commits, ships later', 'Fast writes, tolerant of slow followers', 'Replication lag, possible loss on failover'],
          ['Semi-sync', 'Wait for at least one follower', 'Balance of safety and speed', 'Still some lag on the others'],
          ['Multi-leader', 'Several nodes accept writes', 'Multi-region writes, offline-friendly', 'Write conflicts to resolve'],
          ['Leaderless (Dynamo style)', 'Writes go to several replicas; enough must confirm (a quorum)', 'No leader to fail over; consistency is adjustable', 'Conflicts and repair of out-of-date copies'],
        ] },
        { t: 'callout', kind: 'warn', title: 'Replication lag bites', text: "A user posts a comment, the page reloads, the read goes to a lagging follower, and the comment is missing. Fixes: **read-your-writes** (route that user to the leader for a few seconds after writing), or monotonic reads (stick a user to one replica)." },
        { t: 'h3', text: 'When the leader dies: failover' },
        { t: 'steps', items: [
          { title: 'Detect', text: 'Nodes send regular *heartbeats* ("I am alive"). Silence for some seconds marks the leader as dead.' },
          { title: 'Elect', text: 'Pick the most up-to-date follower. A majority of nodes must agree, using a **consensus** algorithm such as Raft.' },
          { title: 'Redirect', text: 'Point writes at the new leader, and make sure the old one cannot keep accepting writes.' },
        ] },
        { t: 'p', text: "The danger is **split brain**: two nodes both believe they are leader and accept different writes. Requiring a majority vote prevents it, which is why clusters usually have an odd number of voters, such as 3 or 5." },
        { t: 'h3', text: 'Quorums' },
        { t: 'p', text: "With **N** copies, say a write succeeds after **W** copies confirm it, and a read asks **R** copies. If `R + W > N`, every read touches at least one copy that has the latest confirmed write. A common choice is N=3, W=2, R=2." },
      { t: 'hand', text: 'Try it with three friends. You tell a secret to 2 of them. Later you ask any 2 what they know. There are only 3 friends, so at least one you ask **must** be one you told. That forced overlap is all that `R + W > N` means.' },
        { t: 'diagram', kind: 'cells', title: 'N=3: the write set and read set overlap', rows: [
          { label: 'copies', cells: ['A', 'B', 'C'] },
          { label: 'write W=2', cells: ['v2', 'v2', 'v1'], highlight: [0, 1] },
          { label: 'read R=2', cells: ['-', 'v2', 'v1'], highlight: [1, 2] },
        ], caption: 'The read sees v2 and v1 and keeps the newer one. B is the overlap.' },
        { t: 'h', text: 'Step 2: Partitioning (sharding)' },
        { t: 'p', text: "Replication copies *all* data everywhere, so it does not help when data or write volume exceeds one machine. **Sharding** splits data into pieces (shards) so each machine holds only a slice. Now writes and storage scale horizontally too. The price is real: cross-shard joins, cross-shard transactions, and resharding pain." },
        { t: 'table', title: 'Sharding strategies', head: ['Strategy', 'Rule', 'Good', 'Bad'], rows: [
          ['Range', 'user_id 1-1M on shard A, 1M-2M on B', 'Range queries are easy', 'Hot spots (newest ids all on one shard)'],
          ['Hash', 'shard = hash(key) mod N', 'Even distribution', 'Range queries scatter; changing N moves almost everything'],
          ['Directory / lookup', 'A service maps key to shard', 'Flexible, easy rebalancing', 'Lookup service is a bottleneck/SPOF'],
          ['Geo', 'Shard by region', 'Latency, data residency laws', 'Uneven load, cross-region users'],
          ['Consistent hashing', 'Keys and nodes on a ring', 'Adding a node moves only ~1/N keys', 'More machinery; need virtual nodes'],
        ] },
        { t: 'hand', text: 'The shard key is the biggest decision you make. A bad key means a hot shard, and a hot shard slows the whole system. Pick a key with high cardinality that appears in your main query (for example user_id).' },
        { t: 'h3', text: 'Why hash mod N breaks and consistent hashing fixes it' },
        { t: 'p', text: "With `hash(key) % 4`, going to 5 servers changes the result for roughly 80% of keys. For a cache that means almost everything misses at once; for a database it means a massive data migration. **Consistent hashing** places both servers and keys on a circular hash space. A key belongs to the first server clockwise from it. Add or remove a server and only the neighbouring arc moves, about **K/N keys**." },
        { t: 'diagram', kind: 'graph', title: 'Hash ring: each server (A, B, C) appears twice', caption: 'Key K sits between A-v1 and B-v1, so walking clockwise it belongs to server B. The repeated points are called virtual nodes.', nodes: [
          { id: 'a1', label: 'A-v1', x: 50, y: 8, tone: 'violet' },
          { id: 'b1', label: 'B-v1', x: 84, y: 30, tone: 'cyan' },
          { id: 'a2', label: 'A-v2', x: 84, y: 70, tone: 'violet' },
          { id: 'c1', label: 'C-v1', x: 50, y: 92, tone: 'amber' },
          { id: 'b2', label: 'B-v2', x: 16, y: 70, tone: 'cyan' },
          { id: 'c2', label: 'C-v2', x: 16, y: 30, tone: 'amber' },
          { id: 'k', label: 'key K', x: 50, y: 50, tone: 'green' },
        ], edges: [
          { from: 'a1', to: 'b1', directed: true }, { from: 'b1', to: 'a2', directed: true },
          { from: 'a2', to: 'c1', directed: true }, { from: 'c1', to: 'b2', directed: true },
          { from: 'b2', to: 'c2', directed: true }, { from: 'c2', to: 'a1', directed: true },
          { from: 'k', to: 'b1', label: 'owner', directed: true },
        ] },
        { t: 'code', lang: 'js', title: 'consistent-hash.js', code: `import crypto from 'node:crypto';

// first 32 bits of an MD5 fingerprint (used for spread, not security)
const hash = (s) =>
  crypto.createHash('md5').update(s).digest().readUInt32BE(0);

class HashRing {
  constructor(vnodes = 100) {
    this.vnodes = vnodes;
    this.ring = [];                 // sorted [{ point, node }]
  }
  addNode(node) {
    for (let i = 0; i < this.vnodes; i++) {
      this.ring.push({ point: hash(node + '#' + i), node });
    }
    this.ring.sort((a, b) => a.point - b.point);
  }
  removeNode(node) {
    this.ring = this.ring.filter((e) => e.node !== node);
  }
  getNode(key) {
    const h = hash(key);
    let lo = 0, hi = this.ring.length;
    while (lo < hi) {               // binary search: first point >= h
      const mid = (lo + hi) >> 1;
      if (this.ring[mid].point < h) lo = mid + 1; else hi = mid;
    }
    return this.ring[lo % this.ring.length].node;   // wrap around
  }
}
const ring = new HashRing();
['cache-a', 'cache-b', 'cache-c'].forEach((n) => ring.addNode(n));
console.log(ring.getNode('user:42'));`, output: 'cache-a', notes: [
          { line: 8, text: 'Virtual nodes: each server owns many small arcs, so load evens out and a failed node spreads its keys across many survivors.' },
          { line: 14, text: 'Hash node name + index to scatter points around the ring.' },
          { line: 24, text: 'Binary search finds the first server clockwise: O(log n).' },
          { line: 28, text: 'The modulo wraps past the end back to the first point: that is what makes it a ring.' },
        ] },
        { t: 'quiz', q: 'You grow from 4 to 5 cache servers. Roughly how many keys move with consistent hashing vs hash mod N?', options: ['Both ~100%', 'Consistent ~20%, mod N ~80%', 'Consistent ~80%, mod N ~20%', 'Both ~20%'], answer: 1, why: 'Consistent hashing only reassigns about 1/N of keys to the new node. Mod N reshuffles around (N-1)/N of them.' },
        { t: 'h', text: 'The cost of sharding' },
        { t: 'list', items: [
          '**Cross-shard joins and transactions** are painful. Store copies of some data together (*denormalise*), accept that copies catch up later (*eventual consistency*), or use sagas (see the Microservices lecture).',
          '**Hot partitions**: a celebrity user or a trending key overloads one shard. Split that key into several (add a random suffix, called *salting*) or give it a dedicated shard.',
          '**Resharding** needs a plan from day 1. Use many logical shards (say 1024) mapped onto fewer machines.',
          '**Unique IDs** can no longer come from one auto-increment counter. See below.',
          '**Operational load**: backups, schema migrations and monitoring multiply by shard count.',
        ] },
        { t: 'h3', text: 'Unique IDs without a central counter' },
        { t: 'table', head: ['Option', 'What it is', 'Trade-off'], rows: [
          ['UUIDv4', '128-bit random value', 'No coordination; random order is unfriendly to indexes'],
          ['UUIDv7', '128 bits starting with a timestamp', 'Sorts by time; reveals creation time'],
          ['Snowflake style', '64 bits: time + machine number + sequence', 'Compact and sortable; needs unique machine numbers and sane clocks'],
          ['ID ranges', 'A central service hands each server a block of numbers', 'Short IDs; one more service to keep running'],
        ] },
        { t: 'diagram', kind: 'cells', title: 'The classic Snowflake layout', rows: [
          { label: 'bits', cells: ['1', '41', '10', '12'] },
          { label: 'meaning', cells: ['sign', 'time ms', 'machine', 'seq'], highlight: [1] },
        ], caption: '41 bits of milliseconds last about 69 years. 12 bits allow 4,096 IDs per millisecond per machine.' },
        { t: 'callout', kind: 'tip', title: 'Do it late', text: "Exhaust the cheaper options first: indexes, caching, read replicas, archiving old data, bigger hardware. Many products serve millions of users on one well-tuned Postgres with replicas. Shard when numbers force you." },
        { t: 'h', text: 'CAP theorem and PACELC' },
        { t: 'p', text: "In a database spread over several machines, a **network partition** (some nodes cannot reach the others; nothing to do with sharding) will happen eventually. **CAP** says that during a partition you must choose: stay **Consistent** (every read sees the latest write, so some requests must be refused) or stay **Available** (every request gets an answer, possibly stale). Partition tolerance is not optional, so the real choice is C vs A *when the network breaks*." },
        { t: 'compare', left: { title: 'CP system', tone: 'neutral', items: ['Refuses or errors during partition', 'Never returns stale data', 'Examples: etcd, ZooKeeper, HBase, Spanner, MongoDB with majority reads and writes', 'Use for: money, inventory, leader election'] }, right: { title: 'AP system', tone: 'neutral', items: ['Keeps answering during partition', 'May return stale data, reconciles later', 'Examples: Cassandra, DynamoDB (eventual reads), Riak, CouchDB', 'Use for: feeds, carts, likes, sessions'] } },
        { t: 'p', text: "CAP only talks about failures. **PACELC** adds the normal case: if there is a **P**artition choose **A** or **C**; **E**lse (no partition) choose **L**atency or **C**onsistency. Even on a healthy network, replicating synchronously costs latency. So DynamoDB is roughly PA/EL (fast and eventually consistent by default), while a strongly consistent system like Spanner is PC/EC (pays latency for correctness)." },
        { t: 'table', title: 'Consistency models, roughly weakest to strongest', head: ['Model', 'Guarantee', 'Example'], rows: [
          ['Eventual', 'Copies become equal if writes stop', 'DNS, Cassandra at level ONE'],
          ['Read-your-writes', 'You see your own updates', 'Profile edit then reload'],
          ['Monotonic reads', 'Never see time go backwards', 'Sticky replica'],
          ['Causal', 'Effects follow causes (reply after the comment)', 'Chat threads, MongoDB causal sessions'],
          ['Linearizable', 'Behaves like one copy, real-time order', 'Bank balance, locks, etcd'],
        ] },
        { t: 'h', text: 'SQL vs NoSQL: how to choose' },
        { t: 'table', title: 'Database families and where they shine', head: ['Family', 'Examples', 'Model', 'Choose when'], rows: [
          ['Relational', 'PostgreSQL, MySQL', 'Tables, joins, ACID', 'Structured data, transactions, ad hoc queries (default choice)'],
          ['Document', 'MongoDB, Firestore', 'JSON docs', 'Flexible schema, aggregates read together'],
          ['Key-value', 'Redis, DynamoDB', 'key -> blob', 'Sessions, caches, simple massive-scale lookups'],
          ['Wide-column', 'Cassandra, HBase, Bigtable', 'Partition key + clustering', 'Huge write throughput, time series, messages'],
          ['Graph', 'Neo4j', 'Nodes and edges', 'Deep relationship traversal (recommendations, fraud)'],
          ['Search', 'Elasticsearch, OpenSearch', 'Inverted index', 'Full-text, filters, log search'],
          ['Object store', 'S3, GCS', 'Blobs by key', 'Images, video, backups'],
          ['Time series', 'InfluxDB, TimescaleDB', 'Timestamped points', 'Metrics, IoT'],
        ] },
        { t: 'h3', text: 'Why some databases write faster' },
        { t: 'compare', left: { title: 'B-tree (Postgres, MySQL)', tone: 'neutral', items: ['Updates a sorted tree on disk in place', 'Very good, predictable reads', 'Each write may touch random places'] }, right: { title: 'LSM tree (Cassandra, HBase)', tone: 'neutral', items: ['Buffers writes in memory, then writes sorted files', 'Very high write throughput', 'Reads may check several files; background merging needed'] } },
        { t: 'hand', text: 'In an interview, do not say "NoSQL scales, SQL does not". It is wrong. Modern SQL (Postgres, Spanner, CockroachDB) scales too. Decide based on access pattern, consistency needs and team skill.' },
        { t: 'analogy', title: 'In real life', text: "Sharding is splitting one big library into branches in different neighbourhoods (books A-F here, G-M there). Replication is keeping a photocopy of every branch, so that if one branch burns down, work carries on. The two work together: every shard has its own replicas." },
        { t: 'quiz', q: 'A payments ledger must never show a stale balance even if it means rejecting requests during a network split. Which fits?', options: ['AP, eventual consistency', 'CP, strong consistency', 'No replication', 'Cache-only'], answer: 1, why: 'Correctness over availability means choosing consistency under partition (CP).' },
        { t: 'qa', items: [
          { q: 'Replication vs sharding: when to use which?', a: 'Replication for read scaling and availability when data fits one machine. Sharding when data size or write throughput exceeds one machine. Large systems use both: each shard is replicated.' },
          { q: 'How do you pick a shard key?', a: 'High cardinality, even distribution, present in most queries (so they hit one shard), and not monotonically increasing. Example: hash of user_id for user data. Avoid timestamps or country alone.' },
          { q: 'Is CAP about picking 2 of 3 always?', a: 'No. Without a partition you can have both C and A. CAP describes the choice during a partition. PACELC adds the latency vs consistency trade-off in normal operation.' },
          { q: 'What is a quorum?', a: 'With N replicas, write to W and read from R such that R + W > N. Read and write sets overlap, so a read reaches at least one copy with the latest successful write. N=3, W=2, R=2 is common. It does not by itself resolve concurrent writes.' },
        ] },
        { t: 'keypoints', items: [
          'Replicate for reads and availability; shard for storage and write scale.',
          'Async replication means lag; handle with read-your-writes.',
          'Consistent hashing with virtual nodes moves only ~1/N keys when topology changes.',
          'Shard key choice is the critical decision; avoid hot keys and cross-shard queries.',
          'CAP: under partition pick C or A. PACELC adds latency vs consistency otherwise.',
          'Choose the DB from access patterns and consistency needs; default to Postgres until proven otherwise.',
        ] },
      ],
    },
    {
      id: 'queues-event-driven', title: 'Message Queues and Event-Driven Design', minutes: 22, part: 'Part 3 · Resilient Systems',
      summary: 'Kafka and RabbitMQ concepts, delivery guarantees, idempotency, DLQs and the outbox pattern.',
      blocks: [
        { t: 'p', text: "When service A calls service B synchronously, A is only as fast and as reliable as B. A **message queue** puts a durable buffer between them. A drops a message and moves on; B processes at its own pace. The sender is the **producer**, the receiver is the **consumer** (often a background **worker** process), the server holding the messages is the **broker**, and an **ack** (acknowledgement) is the consumer saying \"done\". This gives **decoupling**, **load levelling** (absorb spikes), **retries**, and **fan-out** to many consumers." },
        { t: 'h', text: 'Sync vs async: when a queue earns its place' },
        { t: 'compare', left: { title: 'Synchronous call', tone: 'neutral', items: ['Caller waits for the answer', 'Failure of callee fails the caller', 'Good when user needs the result now (login, balance check)'] }, right: { title: 'Asynchronous message', tone: 'good', items: ['Caller returns immediately', 'Callee can be down, message waits', 'Good for emails, thumbnails, analytics, payments post-processing'] } },
        { t: 'diagram', kind: 'flow', title: 'Async order flow: user waits only for step 1', caption: '202 Accepted means: received, will be processed later. order.created is the name of the event.', direction: 'row', steps: [
          { label: 'POST /orders', sub: 'save order, reply 202', tone: 'violet' },
          { label: 'Queue', sub: 'order.created', tone: 'amber' },
          { label: 'Workers', sub: 'invoice, stock, email', tone: 'green' },
          { label: 'Notify user', sub: 'push or email', tone: 'cyan' },
        ], edges: ['publish', 'consume', 'done'] },
        { t: 'h', text: 'Two models: queue vs log' },
        { t: 'table', title: 'RabbitMQ (broker) vs Kafka (distributed log)', head: ['Aspect', 'RabbitMQ / SQS style', 'Kafka style'], rows: [
          ['Model', 'Smart broker, messages routed to queues via exchanges', 'Append-only partitioned log, consumers track offsets'],
          ['After consumption', 'Message removed once acked', 'Message stays until retention expires; can be replayed'],
          ['Ordering', 'Per queue (weakened by competing consumers)', 'Guaranteed per partition'],
          ['Scaling consumers', 'Add competing consumers on a queue', 'Classic consumer group: at most one active consumer per partition'],
          ['Throughput', 'Tens of thousands msg/s', 'Hundreds of thousands to millions msg/s'],
          ['Best for', 'Task queues, complex routing, RPC-like jobs', 'Event streams, analytics, replaying history'],
          ['Routing', 'Exchanges: direct, topic, fanout, headers', 'Producer picks topic and partition'],
        ] },
        { t: 'h3', text: 'Kafka in 5 concepts' },
        { t: 'diagram', kind: 'graph', title: 'Kafka topic with 3 partitions and a consumer group', caption: 'Both consumers belong to one group, called billing.', nodes: [
          { id: 'p1', label: 'Producer A', x: 8, y: 25 },
          { id: 'p2', label: 'Producer B', x: 8, y: 75 },
          { id: 'pt0', label: 'Partition 0', x: 42, y: 14, tone: 'amber' },
          { id: 'pt1', label: 'Partition 1', x: 42, y: 50, tone: 'amber' },
          { id: 'pt2', label: 'Partition 2', x: 42, y: 86, tone: 'amber' },
          { id: 'c1', label: 'Consumer 1', x: 82, y: 25, tone: 'green' },
          { id: 'c2', label: 'Consumer 2', x: 82, y: 75, tone: 'green' },
        ], edges: [
          { from: 'p1', to: 'pt0', label: 'key hash', directed: true },
          { from: 'p1', to: 'pt1', directed: true },
          { from: 'p2', to: 'pt2', directed: true },
          { from: 'pt0', to: 'c1', directed: true },
          { from: 'pt1', to: 'c1', directed: true },
          { from: 'pt2', to: 'c2', directed: true },
        ] },
        { t: 'list', items: [
          '**Topic**: named stream of events (`orders`). Split into **partitions** for parallelism.',
          '**Partition**: ordered, immutable log. Messages with the same key go to the same partition, so per-key order is preserved (all events of order 77 stay in order).',
          '**Offset**: a message position in a partition. Consumers commit offsets to remember progress.',
          '**Consumer group**: consumers sharing work; each partition is read by one consumer in the group at a time. Different groups each get every message (**fan-out**). Kafka 4.2 also offers *share groups*, where many consumers share a partition like a task queue and give up strict ordering.',
          '**Replication**: each partition has a leader and followers on other brokers; with 3 replicas, `acks=all` (wait for all in-sync copies) plus `min.insync.replicas=2` (require at least two) protects against losing a broker.',
        ] },
      { t: 'hand', text: 'A partition is one checkout line. People in the same line are served in order, but nobody promises anything between two lines. The key decides which line you join, so everything about **order 77** queues in the same one.' },
      { t: 'quiz', q: 'A Kafka topic has 3 partitions and a classic consumer group with 5 consumers. What happens?', options: ['All 5 share the partitions message by message', 'Each message is processed 5 times', 'Three consumers get one partition each and two sit idle', 'Kafka creates two more partitions'], answer: 2, why: 'In a classic group a partition has only one active consumer, so the partition count caps the parallelism. The spare consumers can take over if another one fails.' },
        { t: 'h', text: 'Delivery guarantees' },
        { t: 'table', head: ['Guarantee', 'Meaning', 'How it happens', 'Use'], rows: [
          ['At-most-once', 'Never duplicated, may be lost', 'Ack/commit offset before processing', 'Metrics, non-critical logs'],
          ['At-least-once', 'Never lost, may be duplicated', 'Process, then ack. Crash before ack means redelivery', 'Default for most systems'],
          ['Exactly-once (effect)', 'Processed once in effect', 'At-least-once + a consumer that ignores repeats', 'Payments, inventory'],
        ] },
        { t: 'callout', kind: 'remember', title: 'The honest truth', text: "True end-to-end exactly-once delivery over an unreliable network is not achievable. What we build is **at-least-once delivery + idempotent processing = exactly-once effect**. Kafka transactions give exactly-once only for read-process-write within Kafka itself." },
        { t: 'h', text: 'Idempotency: making duplicates harmless' },
        { t: 'p', text: "An operation is **idempotent** if running it twice has the same effect as once. Setting `status = shipped` is idempotent; `balance = balance - 100` is not. For non-idempotent work, record a unique message or request ID and skip repeats." },
      { t: 'hand', text: 'Compare a light switch with a doorbell. Pressing "switch to ON" five times leaves the light on, same as once: safe to repeat. Pressing a doorbell five times rings five times: not safe. Queues **will** sometimes press twice, so turn your doorbells into switches.' },
        { t: 'diagram', kind: 'seq', title: 'How a duplicate happens', actors: ['Broker', 'Consumer', 'Database'], messages: [
          { from: 0, to: 1, text: 'message m1' },
          { from: 1, to: 2, text: 'charge 100 (commits)' },
          { from: 1, to: 0, text: 'ack lost: consumer crashes', dashed: true },
          { from: 0, to: 1, text: 'm1 again' },
          { from: 1, to: 2, text: 'm1 already seen: skip' },
        ] },
        { t: 'code', lang: 'js', title: 'idempotent-consumer.js', code: `// table: processed_messages (message_id text PRIMARY KEY)
async function handlePayment(msg) {
  const { messageId, userId, amount } = JSON.parse(msg.value);

  await db.tx(async (t) => {
    const inserted = await t.query(
      \`INSERT INTO processed_messages (message_id) VALUES ($1)
       ON CONFLICT DO NOTHING\`,
      [messageId],
    );
    if (inserted.rowCount === 0) return;        // already handled

    await t.query(
      'UPDATE wallets SET balance = balance - $1 WHERE user_id = $2',
      [amount, userId],
    );
  });
  // commit offset / ack ONLY after the transaction succeeds
}`, notes: [
          { line: 3, text: 'The producer must create the ID once per payment, not a new one on every retry.' },
          { line: 5, text: 'db.tx stands for your library\'s transaction helper: the ID row and the money change commit together.' },
          { line: 8, text: 'The primary key makes a repeat insert do nothing, so rowCount is 0.' },
          { line: 11, text: 'Duplicate delivery ends here quietly.' },
          { line: 18, text: 'Ack after commit. A crash in between only causes a harmless redelivery.' },
        ] },
        { t: 'quiz', q: 'Consumer processes a payment, then crashes before committing its Kafka offset. What happens on restart?', options: ['Message is lost', 'Message is redelivered; need idempotency', 'Kafka deletes it', 'Exactly-once automatically'], answer: 1, why: 'Offset was not committed so the message is read again. Idempotent processing makes this safe.' },
        { t: 'h', text: 'Failure handling patterns' },
        { t: 'cards', items: [
          { title: 'Retry with backoff', text: 'Transient errors retry after growing delays. Retry topics (retry-1m, retry-10m) keep the main queue moving.' },
          { title: 'Dead-letter queue', text: 'After N failures, park the poison message in a DLQ for inspection instead of blocking everything.' },
          { title: 'Outbox pattern', text: 'Write the event to an outbox table in the same DB transaction as the data; a separate publisher (relay) sends it later. Fixes the **dual-write** problem: saving to a database and publishing a message cannot be made atomic directly.' },
          { title: 'Backpressure', text: 'When consumers fall behind, slow the producers, add consumers, or drop low-value work. **Consumer lag** is the number of messages still waiting.' },
        ] },
        { t: 'table', title: 'Lag arithmetic: a 10 minute spike', head: ['Quantity', 'Math', 'Result'], rows: [
          ['Arriving', 'given', '1,000 msg/s'],
          ['Processing', '4 workers x 200 msg/s', '800 msg/s'],
          ['Backlog after 10 min', '(1,000 - 800) x 600 s', '120,000 messages'],
          ['Time to drain once traffic drops to 500', '120,000 / (800 - 500)', '400 s'],
        ] },
        { t: 'code', lang: 'sql', title: 'outbox.sql - avoid the dual-write bug', code: `BEGIN;
  INSERT INTO orders (id, user_id, total) VALUES (77, 12, 499);
  INSERT INTO outbox (id, topic, key, payload)
  VALUES (gen_random_uuid(), 'order.created', '77',
          '{"orderId":77,"total":499}');
COMMIT;
-- A relay (or Debezium, which reads the database change log)
-- publishes outbox rows to Kafka. A saved order is never silently
-- left without its event.`, notes: [
          { line: 1, text: 'One local transaction, so both rows commit or neither does.' },
          { line: 3, text: 'Without this, "save to DB then publish" can crash in between and lose the event.' },
          { line: 7, text: 'The relay may publish a row twice, so consumers still need idempotency.' },
        ] },
        { t: 'hand', text: 'A poison message is a bad message that fails again and again and blocks the whole queue. Without a dead-letter queue, your on-call phone will ring in the middle of the night.' },
        { t: 'h', text: 'Event-driven patterns worth naming' },
        { t: 'table', head: ['Pattern', 'One line', 'Watch out for'], rows: [
          ['Pub/Sub fan-out', 'One event, many independent subscribers', 'Schema evolution across consumers'],
          ['Event sourcing', 'Store events as the source of truth, derive state', 'Replay cost, snapshots'],
          ['CQRS', 'Separate write model from read model', 'Eventual consistency between them'],
          ['Saga', 'A multi-service operation as local steps, each with an undo', 'Half-finished states (next lectures show one)'],
          ['Competing consumers', 'Many workers drain one queue', 'Ordering is lost'],
        ] },
        { t: 'qa', items: [
          { q: 'How do you guarantee ordering in Kafka?', a: 'Ordering is guaranteed only within a partition. Use a key (like orderId) so all related events land in the same partition, and keep one consumer per partition in a group.' },
          { q: 'How many partitions should a topic have?', a: 'Enough for target throughput and maximum consumer parallelism (consumers per group cannot exceed partitions), with headroom, since increasing later changes which partition a key maps to. Work it out from measured throughput per consumer.' },
          { q: 'Why not just use the database as a queue?', a: 'At small scale a table read with `SELECT ... FOR UPDATE SKIP LOCKED` (lock a row, skip ones others hold) works fine. It struggles with high throughput, fan-out, replay, and back-pressure, which is why dedicated brokers exist.' },
        ] },
        { t: 'keypoints', items: [
          'Queues decouple, buffer spikes, enable retries and fan-out.',
          'RabbitMQ deletes after ack and routes smartly; Kafka keeps a replayable partitioned log.',
          'Ordering is per partition; key by entity ID.',
          'At-least-once + idempotent consumer = effectively exactly-once.',
          'Use DLQ for poison messages and the outbox pattern to avoid dual-write bugs.',
          'Monitor consumer lag; it is your early warning signal.',
        ] },
      ],
    },
    {
      id: 'reliability', title: 'Reliability: Rate Limiting, Circuit Breakers and Observability', minutes: 21, part: 'Part 3 · Resilient Systems',
      summary: 'Availability maths, rate limiting, timeouts, retries with jitter, circuit breakers, SLOs and observability.',
      blocks: [
        { t: 'p', text: "Things fail. Disks die, networks drop packets, a dependency gets slow at 2 AM. Reliable systems are not ones that never fail but ones that **fail gracefully and recover fast**. This lecture covers the tools that keep one failure from becoming an outage for everyone." },
        { t: 'h', text: 'Availability maths and redundancy' },
        { t: 'table', title: 'What the "nines" allow', head: ['Availability', 'Down per year', 'Down per 30 days'], rows: [
          ['99%', '~3.7 days', '~7.2 hours'],
          ['99.9%', '~8.8 hours', '~43 minutes'],
          ['99.99%', '~53 minutes', '~4.3 minutes'],
          ['99.999%', '~5.3 minutes', '~26 seconds'],
        ] },
        { t: 'table', title: 'Combining parts (assuming failures are independent)', head: ['Arrangement', 'Math', 'Result'], rows: [
          ['3 parts in a chain, all needed', '0.999 x 0.999 x 0.999', '99.7%'],
          ['2 copies, one is enough', '1 - (0.01 x 0.01)', '99.99% from two 99% parts'],
        ] },
        { t: 'p', text: "Every extra dependency in the chain lowers availability, and **redundancy** (spare copies) raises it. A spare can sit idle until needed (**active-passive**) or share the work all the time (**active-active**). Switching to the spare is **failover**. Real failures are often not independent: a bad deploy breaks all copies at once." },
        { t: 'callout', kind: 'info', title: 'Disaster recovery in two numbers', text: "**RPO** (recovery point objective) is how much recent data you may lose. **RTO** (recovery time objective) is how long you may take to be working again. Nightly backups mean an RPO of up to 24 hours. And a backup you have never restored is only a hope." },
        { t: 'h', text: 'Rate limiting and load shedding' },
        { t: 'p', text: "A **rate limiter** caps how many requests one client can make in a period, keyed by user, API key or IP. Extra requests get **429 Too Many Requests**. **Load shedding** is different: the server itself is overloaded, so it rejects low-priority work (often with 503) to keep the important work alive." },
        { t: 'p', text: "The most common method is the **token bucket**: a bucket holds up to N tokens, refills at a steady rate, and each request spends one. The other algorithms and a distributed version are in the **Rate Limiter case study** later in this topic." },
        { t: 'quiz', q: 'Your service calls three dependencies, each 99.9% available, and needs all of them. What is the best case for availability?', options: ['99.9%', 'About 99.7%', '99.99%', '100%'], answer: 1, why: 'In a chain the availabilities multiply: 0.999 x 0.999 x 0.999 is about 0.997, before counting your own failures.' },
        { t: 'h', text: 'Timeouts and retries (done right)' },
        { t: 'p', text: "Every network call needs a **timeout**. Without one, a slow dependency holds on to connections, memory and threads (units of work) until you run out and the whole service freezes. Retries help with transient errors, but naive retries multiply load on a struggling service and cause a **retry storm**." },
        { t: 'list', items: [
          'Retry only **idempotent** operations (GET, PUT, DELETE, or POST with an idempotency key) and only on temporary errors (timeouts, 502, 503, 429), not 400 or 404. On 429 or 503, obey `Retry-After` if it is sent.',
          'Use **exponential backoff**: wait 100 ms, 200, 400, 800 ...',
          'Add **jitter** (randomness) so thousands of clients do not retry in lockstep.',
          'Set a **max attempts** and an overall **deadline**; propagate the deadline downstream.',
          'Use a **retry budget** (for example retries are at most 10% of traffic) to avoid amplification across layers.',
        ] },
      { t: 'hand', text: 'Imagine 1,000 people whose call dropped at the same second, all redialling exactly 1 second later. The line jams again, forever in step. **Backoff** makes each wait longer than the last. **Jitter** makes each person wait a slightly different time, so they stop arriving as one wave.' },
        { t: 'code', lang: 'js', title: 'retry.js - exponential backoff with full jitter', code: `const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export async function withRetry(
  fn, { retries = 4, base = 100, cap = 5000 } = {},
) {
  for (let attempt = 0; ; attempt++) {
    try {
      return await fn();
    } catch (err) {
      const retryable = err.code === 'ETIMEDOUT' ||
        [429, 502, 503].includes(err.status);
      if (!retryable || attempt >= retries) throw err;
      const ceiling = Math.min(cap, base * 2 ** attempt);
      await sleep(Math.random() * ceiling);        // full jitter
    }
  }
}`, notes: [
          { line: 10, text: 'Only temporary problems. A 400 or 404 would fail the same way every time.' },
          { line: 13, text: 'The longest wait doubles per attempt (100, 200, 400, 800 ms), capped so waits stay sane.' },
          { line: 14, text: 'Full jitter picks a random delay between 0 and that ceiling, which spreads retries out.' },
        ] },
        { t: 'h', text: 'Circuit breaker' },
        { t: 'p', text: "If a dependency is clearly down, hammering it wastes time and keeps it down. A **circuit breaker** wraps calls and *trips* after too many failures, so callers fail instantly (or use a fallback) while the dependency recovers. Like the safety switch in your home's fuse box: it cuts the circuit to prevent bigger damage." },
        { t: 'diagram', kind: 'graph', title: 'Circuit breaker state machine', nodes: [
          { id: 'closed', label: 'CLOSED: calls flow, failures counted', x: 16, y: 50, tone: 'green' },
          { id: 'open', label: 'OPEN: fail fast, no calls', x: 84, y: 50, tone: 'red' },
          { id: 'half', label: 'HALF-OPEN: few trial calls', x: 50, y: 88, tone: 'amber' },
        ], edges: [
          { from: 'closed', to: 'open', label: 'too many failures', directed: true },
          { from: 'open', to: 'half', label: 'after cool-down timer', directed: true },
          { from: 'half', to: 'closed', label: 'trial calls succeed', directed: true },
          { from: 'half', to: 'open', label: 'a trial fails', directed: true },
        ] },
      { t: 'hand', text: 'The three states in plain words. **Closed**: things are normal, calls go through (yes, "closed" is the good one, as in a closed electric circuit). **Open**: "do not even try". **Half-open**: "send one scout and see whether it comes back".' },
      { t: 'quiz', q: 'A circuit breaker is open and its cool-down has just ended. What does it do next?', options: ['Closes fully and sends all traffic at once', 'Stays open until someone restarts the service', 'Lets a trial call through, then closes on success or reopens on failure', 'Retries every request that was rejected while it was open'], answer: 2, why: 'That is the half-open state: a small test of whether the dependency has recovered, without flooding it.' },
        { t: 'code', lang: 'js', title: 'circuit-breaker.js', code: `class CircuitBreaker {
  constructor(fn, { failureThreshold = 5, cooldownMs = 10000 } = {}) {
    Object.assign(this, { fn, failureThreshold, cooldownMs });
    this.state = 'CLOSED';
    this.failures = 0;
    this.openedAt = 0;
  }
  async call(...args) {
    if (this.state === 'OPEN') {
      if (Date.now() - this.openedAt < this.cooldownMs) {
        throw new Error('circuit open');
      }
      this.state = 'HALF_OPEN';             // allow a trial request
    }
    try {
      const result = await this.fn(...args);
      this.failures = 0;
      this.state = 'CLOSED';
      return result;
    } catch (err) {
      this.failures++;
      const tooMany = this.failures >= this.failureThreshold;
      if (this.state === 'HALF_OPEN' || tooMany) {
        this.state = 'OPEN';
        this.openedAt = Date.now();
      }
      throw err;
    }
  }
}
const pay = new CircuitBreaker(callPaymentProvider);`, notes: [
          { line: 10, text: 'Fail fast: no network call, no waiting, thread is free immediately.' },
          { line: 13, text: 'After the cool-down, let one request probe whether the dependency recovered.' },
          { line: 18, text: 'Success resets everything.' },
          { line: 23, text: 'One failure in HALF_OPEN reopens the circuit at once.' },
        ] },
        { t: 'callout', kind: 'tip', title: 'Pair it with a fallback', text: "When open, return something useful: cached data, a default recommendation list, or a clear 'try later' message. This is **graceful degradation**: product search still works even if recommendations are down." },
        { t: 'p', text: "This version is deliberately small. It counts consecutive failures, and while half-open it lets every waiting call through. Production libraries (for example `opossum` for Node.js) track a failure rate over a time window and limit the trial calls." },
        { t: 'table', title: 'Resilience toolbox', head: ['Tool', 'Protects against', 'Example'], rows: [
          ['Timeout', 'Hung calls eating threads', '300 ms to the cache, 2 s to payment'],
          ['Retry + backoff + jitter', 'Transient blips', 'Network reset'],
          ['Circuit breaker', 'Sustained dependency outage', 'Payment provider down'],
          ['Bulkhead (separate compartments)', 'One feature using up everything', 'A separate connection pool per dependency'],
          ['Rate limiting / load shedding', 'Overload', 'Return 429/503 early rather than collapse'],
          ['Fallback / graceful degradation', 'Partial failures', 'Serve cached or default content'],
          ['Redundancy + failover', 'Node, AZ, region loss', 'Database copies in several zones, standby LB'],
        ] },
        { t: 'h', text: 'Observability: knowing what is happening' },
        { t: 'cards', items: [
          { title: 'Metrics', text: 'Numbers over time: QPS, error rate, p50/p95/p99 latency, CPU. Cheap, good for alerts and dashboards (Prometheus, Grafana). **Saturation** means how full a resource is.' },
          { title: 'Logs', text: 'Structured JSON events with request ID, user ID and error details. Good for why (ELK, Loki).' },
          { title: 'Traces', text: 'One request followed across services; each timed step is a *span*. Good for finding where the time goes (OpenTelemetry, Jaeger).' },
        ] },
        { t: 'p', text: "Define reliability with numbers. An **SLI** is a measured indicator (percentage of requests under 300 ms). An **SLO** is the target for it (99.9% over 30 days). An **SLA** is a contract with penalties. The gap between 100% and the SLO is your **error budget**: 99.9% allows about 43 minutes of failure per month, and you spend it on releases and risk." },
        { t: 'callout', kind: 'interview', title: 'Always say p99, not average', text: "Averages hide pain. If 1% of requests take 5 seconds, the average still looks fine but one in a hundred users suffers, and users who make many calls per page hit that tail constantly." },
        { t: 'hand', text: 'Remember the four golden signals: latency, traffic, errors, saturation. Alert on symptoms users actually feel, not on every CPU spike.' },
        { t: 'qa', items: [
          { q: 'Rate limiting vs circuit breaker?', a: 'A rate limiter protects a server from its callers by capping incoming requests. A circuit breaker protects a caller from a failing dependency by stopping outgoing calls.' },
          { q: 'Why add jitter to backoff?', a: 'Without it, all clients that failed together retry together, producing synchronized spikes (thundering herd). Randomising delays spreads the load.' },
          { q: 'Circuit breaker vs retry?', a: 'Retry assumes the failure is brief and tries again. Circuit breaker assumes it might be sustained and stops trying. They complement each other: retry inside the closed state, breaker when failures persist.' },
        ] },
        { t: 'keypoints', items: [
          'Chains of dependencies multiply failure; redundancy reduces it.',
          'Every remote call needs a timeout; retries need backoff, jitter, limits and idempotency.',
          'Circuit breaker states: closed, open, half-open. Pair with fallbacks.',
          'Bulkheads isolate failures; load shedding keeps you alive under overload.',
          'Observe with metrics, logs and traces. Talk in percentiles and SLOs.',
          'Return 429 with Retry-After so clients can behave.',
        ] },
      ],
    },
    {
      id: 'microservices-gateway', title: 'Monolith vs Microservices and the API Gateway', minutes: 18, part: 'Part 3 · Resilient Systems',
      summary: 'When to split a monolith, how services talk, the API gateway, service discovery and sagas.',
      blocks: [
        { t: 'p', text: "A **monolith** is one application, built and deployed as a single unit. **Microservices** split it into several small services that are deployed separately and talk over the network. Architecture fashion swings. A few years ago everyone rushed to microservices; today many teams happily return to a well-structured monolith. The correct answer in an interview is never *microservices are better*. It is **it depends on team size, domain clarity and operational maturity**." },
        { t: 'compare', left: { title: 'Monolith', tone: 'good', items: ['One deployable, easy to run and debug locally', 'Modules call each other directly: fast, one DB transaction', 'Simple for small teams and early products', 'Scales as a whole; one bad module can hurt all', 'Deploys get riskier as the codebase grows'] }, right: { title: 'Microservices', tone: 'neutral', items: ['Independent deploy and scaling per service', 'Teams own services end to end', 'Tech freedom, fault isolation', 'Network calls: latency, partial failure', 'Distributed data, tracing, ops overhead'] } },
        { t: 'hand', text: 'Rule of thumb: "monolith first". Make the boundaries clear inside the code first (a modular monolith), then extract a service when you truly need to. Microservices with the wrong boundaries give you a distributed monolith, the worst of both worlds.' },
        { t: 'table', title: 'Should we split? A quick checklist', head: ['Signal', 'Stay monolith', 'Consider splitting'], rows: [
          ['Team size', 'Under ~15 engineers', 'Multiple teams blocking each other'],
          ['Deploys', 'Weekly is fine', 'Need to ship one part many times a day'],
          ['Scaling', 'Uniform load', 'One module needs 50x resources (video encoding)'],
          ['Domain', 'Still changing fast', 'Clear, stable business areas'],
          ['Ops maturity', 'No automated deploys or tracing yet', 'Strong platform and observability'],
        ] },
        { t: 'p', text: "When you do split, do it gradually. Put a router in front of the monolith, move **one** capability into a new service, send its traffic there, and repeat. This is called the **strangler fig pattern**, and it avoids a risky big rewrite." },
        { t: 'h', text: 'Drawing service boundaries' },
        { t: 'p', text: "Split by **business capability** (Domain-Driven Design calls such an area with its own language and rules a *bounded context*): users, catalog, orders, payments, notifications. Each service owns its **own data store**. If two services share a database table, they are coupled in the worst way: schema changes become cross-team negotiations. Signs of a bad split: services that must always deploy together, chatty calls (10 hops per page), or shared tables." },
        { t: 'h', text: 'The API gateway' },
        { t: 'p', text: "Clients should not know about 30 internal services. An **API gateway** is the single front door: it routes requests, and handles the cross-cutting concerns once instead of in every service." },
        { t: 'diagram', kind: 'graph', title: 'Gateway in front of microservices', caption: 'The gateway handles login checks, rate limits, routing and TLS. The registry is a live list of service addresses.', nodes: [
          { id: 'web', label: 'Web app', x: 8, y: 22 },
          { id: 'mob', label: 'Mobile app', x: 8, y: 78 },
          { id: 'gw', label: 'API Gateway', x: 40, y: 50, tone: 'violet' },
          { id: 'users', label: 'User service', x: 78, y: 12, tone: 'green' },
          { id: 'orders', label: 'Order service', x: 78, y: 38, tone: 'green' },
          { id: 'pay', label: 'Payment service', x: 78, y: 64, tone: 'green' },
          { id: 'reg', label: 'Service registry', x: 78, y: 90, tone: 'amber' },
        ], edges: [
          { from: 'web', to: 'gw', directed: true }, { from: 'mob', to: 'gw', directed: true },
          { from: 'gw', to: 'users', directed: true }, { from: 'gw', to: 'orders', directed: true },
          { from: 'gw', to: 'pay', directed: true }, { from: 'gw', to: 'reg', label: 'discover', directed: true },
        ] },
        { t: 'list', items: [
          '**Routing** and path rewriting (`/orders/*` goes to order service).',
          '**Authentication** (who are you: verify the token once), basic authorisation checks (what may you do), **rate limiting**, request size limits.',
          '**TLS termination**, response caching, compression, CORS.',
          '**Aggregation**, often as a **BFF** (Backend for Frontend): one call returns data composed from several services, tailored for mobile vs web.',
          'Watch out: the gateway must stay thin and highly available. Business logic does not belong there.',
        ] },
        { t: 'h', text: 'How services communicate' },
        { t: 'table', head: ['Style', 'Tech', 'Use for', 'Caveat'], rows: [
          ['Sync request/response', 'REST, gRPC', 'Queries needing an immediate answer', 'Cascading failure, latency adds up'],
          ['Async messaging', 'Kafka, RabbitMQ, SQS', 'Commands and events, long work', 'Eventual consistency, debugging harder'],
          ['Streaming', 'WebSocket, gRPC streams, SSE', 'Real-time updates', 'Connection management'],
        ] },
        { t: 'callout', kind: 'info', title: 'REST vs gRPC', text: "REST/JSON is human-friendly and universal for public APIs. gRPC (runs on HTTP/2 and sends a binary format called Protocol Buffers) is compact, strongly typed and fast, a good fit for internal service-to-service calls. GraphQL lets clients ask for exactly the fields they need, useful for varied front-ends." },
        { t: 'h', text: 'Service discovery' },
        { t: 'p', text: "Instances come and go with autoscaling, so IPs are not stable. **Client-side discovery**: the caller asks a registry (Consul, Eureka) and picks an instance. **Server-side discovery**: the caller hits a stable address (a load balancer, or Kubernetes Service/DNS) which forwards to healthy instances. **Kubernetes** (a system that runs and restarts containers; each running unit is a *pod*) gives you the second one built in. A **service mesh** (Istio, Linkerd) moves retries, encryption between services (mutual TLS) and tracing into small proxy programs running beside each service." },
      { t: 'hand', text: 'Service discovery is the problem of calling a friend who keeps changing numbers. Either you check the shared contact book each time and dial yourself (**client-side**), or you always ring one switchboard number that connects you (**server-side**).' },
        { t: 'h', text: 'Data consistency across services: the saga pattern' },
        { t: 'p', text: "One database transaction cannot span separate service databases. (A protocol called *two-phase commit* can, but it is slow and blocks everyone if the coordinator fails.) A **saga** breaks the business transaction into local transactions, each with a **compensating action** to undo it if a later step fails." },
      { t: 'hand', text: 'A saga is like cancelling a holiday. You cannot "un-happen" the flight booking, you make a **second** booking action: cancel and refund. Same here: the payment really took place, and compensation is a new step that makes up for it. For a moment, others can see the half-finished state.' },
        { t: 'diagram', kind: 'seq', title: 'Order saga with compensation', actors: ['Order svc', 'Payment svc', 'Inventory svc'], messages: [
          { from: 0, to: 1, text: 'charge(order 77)' },
          { from: 1, to: 0, text: 'payment OK', dashed: true },
          { from: 0, to: 2, text: 'reserve stock' },
          { from: 2, to: 0, text: 'OUT OF STOCK', dashed: true },
          { from: 0, to: 1, text: 'COMPENSATE: refund(order 77)' },
          { from: 1, to: 0, text: 'refunded; mark order CANCELLED', dashed: true },
        ] },
        { t: 'p', text: "Two flavours: **choreography** (services react to each other's events, no central brain, harder to follow) and **orchestration** (a coordinator tells each service what to do, easier to reason about and monitor)." },
      { t: 'quiz', q: 'In an order saga, payment succeeds and then reserving stock fails. What should happen?', options: ['A compensating step refunds the payment', 'The database automatically rolls back both services', 'The payment stays and the order is marked complete', 'Every service is restarted'], answer: 0, why: 'Each service committed its own local transaction, so nothing rolls back by itself. The saga runs an explicit undo action for the steps that already succeeded.' },
        { t: 'quiz', q: 'Two services read and write the same database tables. What is this?', options: ['A good optimisation', 'A distributed monolith smell (tight coupling)', 'A saga', 'Event sourcing'], answer: 1, why: 'Shared tables couple services at the schema level, removing the independence that justified splitting.' },
        { t: 'analogy', title: 'In real life', text: "A monolith is a small family eatery: one kitchen, one team, everything in one place. Microservices are a food court: every stall is separate (pizza, rice bowls, tea), with its own staff and its own fridge. If one stall closes, the others keep running, but now you need a reception desk (gateway), a token system (queue) and a way to settle the bills (saga)." },
        { t: 'qa', items: [
          { q: 'Disadvantages of microservices?', a: 'Network latency and partial failures, distributed transactions, harder debugging (need tracing), operational overhead (CI/CD, monitoring per service), data duplication and versioning of contracts.' },
          { q: 'Why should each service own its database?', a: 'To keep loose coupling: a service can change its schema and storage tech without breaking others. Others access data through its API or events only.' },
          { q: 'Gateway vs load balancer?', a: 'A load balancer distributes traffic across instances of the same service. A gateway is application-aware: routes to different services, authenticates, rate limits, transforms and aggregates. They often work together.' },
        ] },
        { t: 'keypoints', items: [
          'Start with a modular monolith; split when team and scale pain justify it.',
          'Split by business capability; each service owns its data.',
          'API gateway handles auth, routing, rate limiting; keep it thin and redundant.',
          'Sync (REST/gRPC) for queries, async messaging for events and long work.',
          'Use sagas with compensations instead of distributed transactions.',
          'Service discovery and mesh handle changing instances; tracing is mandatory.',
        ] },
      ],
    },
    {
      id: 'case-url-shortener', title: 'Case Study: URL Shortener', minutes: 21, part: 'Part 4 · Case Studies',
      summary: 'Design bit.ly end to end: estimation, ID generation, schema, redirect flow, caching and analytics.',
      blocks: [
        { t: 'p', text: "The URL shortener is the *hello world* of system design. It looks trivial, but it exercises ID generation, read-heavy caching, database choice, and analytics. We will follow the 6-step framework from **How to Crack a Design Interview**." },
        { t: 'h', text: 'Step 1: Requirements' },
        { t: 'cards', items: [
          { title: 'Functional', text: 'Create a short URL from a long one. Redirect short to long. Optional custom alias and expiry. Basic click analytics.' },
          { title: 'Non-functional', text: 'Very low redirect latency, high availability (a dead link is a broken web page), links unguessable-ish, durable storage.' },
          { title: 'Out of scope', text: 'User accounts, link editing, spam detection (mention, then park).' },
        ] },
        { t: 'h', text: 'Step 2: Estimation' },
        { t: 'table', title: 'Back-of-envelope numbers', head: ['Quantity', 'Assumption / math', 'Result'], rows: [
          ['New URLs', '100M per month', '~40 writes/sec average (100M / 2.6M s)'],
          ['Read:write ratio', '100:1 (redirects dominate)', '~4,000 reads/sec average, ~10-20k peak'],
          ['Retention', '5 years', '100M x 12 x 5 = 6 billion URLs'],
          ['Row size', 'short key 7B + long URL ~200B + metadata ~100B', '~300-500 bytes'],
          ['Storage', '6B x 500 B', '~3 TB total. Fits a replicated DB comfortably'],
          ['Cache', '20% of ~350M daily reads, as if all distinct', '70M x 500 B = 35 GB (upper bound)'],
          ['Key length', '62 symbols (0-9, A-Z, a-z): 62^7 = 3.5 trillion', '7 characters is plenty for 6B URLs'],
        ] },
        { t: 'callout', kind: 'tip', title: 'Say the conclusion', text: "Writes are tiny (40/s), reads are modest (a few thousand/s) and data is only ~3 TB. So we do not need sharding on day one. A cache plus replicas handles the load. Great way to show you do not over-engineer." },
        { t: 'h', text: 'Step 3: API' },
        { t: 'code', lang: 'http', title: 'Public API', code: `POST /v1/urls
  { "longUrl": "https://example.com/a/long/path?x=1",
    "customAlias": "promo", "expiresAt": "2030-01-01" }
  -> 201 { "shortUrl": "https://sho.rt/aZ3kP9q" }

GET /aZ3kP9q
  -> 302 Found   Location: https://example.com/a/long/path?x=1`, notes: [
          { line: 1, text: 'Authenticate with an API key to rate limit creators.' },
          { line: 6, text: 'A plain GET on the short path, with no /v1 prefix, keeps links short.' },
          { line: 7, text: 'See 301 vs 302 below. This choice affects analytics and caching.' },
        ] },
        { t: 'table', title: '301 vs 302: a classic follow-up', head: ['Code', 'Meaning', 'Browser behaviour', 'Pick when'], rows: [
          ['301 Moved Permanently', 'Target never changes', 'Caches it; later clicks skip your server', 'You want lowest load and do not need every click counted'],
          ['302 Found (or 307)', 'Temporary redirect', 'Asks your server every time', 'You need analytics, expiry or editable targets (usual choice)'],
        ] },
      { t: 'hand', text: '301 tells the browser "this has **moved for good**, remember it". Next time the browser goes straight to the long address and never asks you. Great for your server bill, but you cannot count that click or change where it goes.' },
      { t: 'quiz', q: 'Your product shows how many times each short link was clicked, and owners can change the target. Which redirect status should the short link return?', options: ['302, so the browser asks your server on each click', '301, so the browser caches the target', '200 with the long URL as plain text', '404 until analytics are processed'], answer: 0, why: 'A temporary redirect keeps your server in the path, so clicks are counted and a changed target takes effect.' },
        { t: 'h', text: 'Step 4: Data model' },
        { t: 'code', lang: 'sql', title: 'schema.sql', code: `CREATE TABLE urls (
  short_key   VARCHAR(32) PRIMARY KEY,   -- code or custom alias
  long_url    TEXT        NOT NULL,
  user_id     BIGINT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  expires_at  TIMESTAMPTZ
);

-- Optional: dedupe so the same user + same long URL reuses one key
CREATE INDEX idx_urls_user_long ON urls (user_id, md5(long_url));

-- Raw click events go through a queue (Kafka) to an analytics
-- database (ClickHouse, BigQuery), NOT into this table.`, notes: [
          { line: 2, text: 'Primary key lookup by short_key is the only hot query: O(1) in KV stores, O(log n) B-tree in SQL.' },
          { line: 6, text: 'Lazy expiry: check on read and delete with a background cleaner.' },
          { line: 10, text: 'Lookups by long URL need an index; hashing keeps the index small.' },
          { line: 12, text: 'Analytics volume is much higher than URL volume; keep it separate.' },
        ] },
        { t: 'p', text: "The access pattern is a pure key-value lookup with no joins. A key-value or wide-column store (DynamoDB, Cassandra) shards naturally on `short_key`. A single Postgres with replicas also works for 3 TB. Both answers are fine if you justify them." },
        { t: 'h', text: 'Step 5: High-level design' },
        { t: 'diagram', kind: 'graph', title: 'URL shortener architecture', nodes: [
          { id: 'user', label: 'Users', x: 6, y: 50 },
          { id: 'gw', label: 'LB + API gateway (rate limit)', x: 26, y: 50, tone: 'violet' },
          { id: 'write', label: 'Write service', x: 50, y: 18, tone: 'green' },
          { id: 'read', label: 'Redirect service', x: 50, y: 62, tone: 'green' },
          { id: 'kgs', label: 'Key Generation Service', x: 76, y: 8, tone: 'pink' },
          { id: 'db', label: 'URL store (sharded by key)', x: 76, y: 38, tone: 'cyan' },
          { id: 'cache', label: 'Redis cache', x: 76, y: 68, tone: 'amber' },
          { id: 'kafka', label: 'Kafka click events', x: 50, y: 90, tone: 'gray' },
          { id: 'ana', label: 'Analytics (ClickHouse)', x: 82, y: 92, tone: 'gray' },
        ], edges: [
          { from: 'user', to: 'gw', directed: true },
          { from: 'gw', to: 'write', label: 'POST', directed: true },
          { from: 'gw', to: 'read', label: 'GET', directed: true },
          { from: 'write', to: 'kgs', label: 'get key', directed: true },
          { from: 'write', to: 'db', directed: true },
          { from: 'read', to: 'cache', directed: true },
          { from: 'read', to: 'db', label: 'miss', directed: true },
          { from: 'read', to: 'kafka', label: 'async', directed: true },
          { from: 'kafka', to: 'ana', directed: true },
        ] },
        { t: 'h', text: 'Step 6: Deep dive, generating the short key' },
        { t: 'p', text: "This is the heart of the problem. Three families of solutions exist. Each has a different failure mode." },
        { t: 'table', head: ['Approach', 'How', 'Pros', 'Cons'], rows: [
          ['Hash the URL', 'Hash (fingerprint) the long URL, keep 7 base62 characters', 'Same URL gives same key, stateless', 'Two URLs can collide, so check and retry'],
          ['Random key + check', 'Generate random 7 chars, insert; retry on conflict', 'Unguessable, simple', 'Extra DB round trip; collisions rise as table fills'],
          ['Counter + base62', 'A unique number from ID ranges, written in base62', 'No collisions, short', 'Keys are guessable unless scrambled; needs an ID source'],
          ['Key Generation Service (KGS)', 'Pre-generate unused keys in a DB; app servers fetch batches', 'Fast, no collision logic at request time', 'KGS is a component to run and make highly available'],
        ] },
        { t: 'p', text: "**Base62** is simply counting with 62 symbols instead of 10. One catch: a Snowflake ID is a 64-bit number, which needs up to **11** base62 characters. For 7-character keys, use ranges from a counter (or a Key Generation Service), not Snowflake IDs." },
      { t: 'hand', text: 'Base62 is ordinary counting with more digits. After 0 to 9 comes `A` to `Z`, then `a` to `z`, and only then do you need a second place. So `10` in base62 means sixty-two, and a short string can stand for a very big number.' },
        { t: 'code', lang: 'js', title: 'base62.js - encode a unique integer', code: `const ALPHABET = '0123456789' +
  'ABCDEFGHIJKLMNOPQRSTUVWXYZ' +
  'abcdefghijklmnopqrstuvwxyz';

export function toBase62(n) {
  n = BigInt(n);
  if (n === 0n) return ALPHABET[0];
  let out = '';
  while (n > 0n) {
    out = ALPHABET[Number(n % 62n)] + out;
    n /= 62n;
  }
  return out;
}

export function fromBase62(s) {
  return [...s].reduce(
    (acc, ch) => acc * 62n + BigInt(ALPHABET.indexOf(ch)), 0n);
}

console.log(toBase62(125));            // '21'  (2*62 + 1)
console.log(toBase62(3521614606207n)); // the largest 7-char value
console.log(fromBase62('21'));`, notes: [
          { line: 1, text: '62 symbols: digits + upper + lower. No + or / so keys are URL-safe.' },
          { line: 6, text: 'BigInt because 62^7 exceeds 2^32 and unique IDs can be 64-bit.' },
          { line: 10, text: 'Remainder gives the least significant digit. Prepend as we go.' },
          { line: 16, text: 'Decoding is the reverse: handy when the key is the number itself.' },
        ], output: "21\nzzzzzzz\n125n" },
        { t: 'hand', text: 'With the counter approach, keys are sequential (aZ3kP9r follows aZ3kP9q). If you need them unguessable, scramble the counter with a reversible one-to-one function, or hand out pre-generated random keys. This point impresses interviewers.' },
        { t: 'quiz', q: 'With 7 base62 characters, roughly how many unique keys are possible?', options: ['62 million', '3.5 billion', '3.5 trillion', '62 trillion'], answer: 2, why: '62^7 = about 3.52 x 10^12, i.e. 3.5 trillion, far above the 6 billion we need.' },
        { t: 'diagram', kind: 'seq', title: 'Redirect flow (the hot path)', actors: ['Browser', 'Redirect svc', 'Redis', 'DB', 'Kafka'], messages: [
          { from: 0, to: 1, text: 'GET /aZ3kP9q' },
          { from: 1, to: 2, text: 'GET url:aZ3kP9q' },
          { from: 2, to: 1, text: 'miss', dashed: true },
          { from: 1, to: 3, text: 'SELECT long_url WHERE short_key' },
          { from: 3, to: 1, text: 'long_url, expires_at', dashed: true },
          { from: 1, to: 2, text: 'SET with TTL' },
          { from: 1, to: 4, text: 'emit click event (fire and forget)' },
          { from: 1, to: 0, text: '302 Location: long_url', dashed: true },
        ] },
        { t: 'code', lang: 'js', title: 'redirect.js', code: `app.get('/:key', async (req, res) => {
  const { key } = req.params;
  if (!/^[0-9A-Za-z-]{3,32}$/.test(key)) {     // cheap filter
    return res.sendStatus(404);
  }

  let rec = await redis.get('url:' + key);
  if (rec) rec = JSON.parse(rec);
  else {
    rec = await db.findUrl(key);
    if (!rec) {
      const none = JSON.stringify({ missing: true });
      await redis.set('url:' + key, none, 'EX', 60);   // negative cache
      return res.sendStatus(404);
    }
    await redis.set('url:' + key, JSON.stringify(rec), 'EX', 3600);
  }
  const expired = rec.expiresAt && new Date(rec.expiresAt) < new Date();
  if (rec.missing || expired) return res.sendStatus(404);

  const click = { key, ts: Date.now(), ua: req.get('user-agent') };
  producer
    .send({ topic: 'clicks',
      messages: [{ value: JSON.stringify(click) }] })
    .catch(() => {});           // analytics must never break redirects
  res.redirect(302, rec.longUrl);
});`, notes: [
          { line: 3, text: 'Reject garbage keys before touching cache or DB (blocks cheap scanning).' },
          { line: 13, text: 'Negative caching stops repeated requests for non-existent keys reaching the DB (cache penetration).' },
          { line: 18, text: 'Expiry is enforced at read time.' },
          { line: 22, text: 'Fire-and-forget: we do not wait, so a slow Kafka cannot delay the redirect. A few lost clicks are acceptable here.' },
        ] },
        { t: 'h', text: 'Decisions and trade-offs' },
        { t: 'table', title: 'Decisions and what they cost', head: ['Decision', 'Choice', 'Alternative', 'Why / trade-off'], rows: [
          ['Key generation', 'KGS with pre-made base62 keys', 'Hash + collision retry', 'No collision handling on hot path; KGS must be replicated and hand out ranges so a crash wastes keys (acceptable)'],
          ['Storage', 'Sharded KV (DynamoDB/Cassandra) or Postgres + replicas', 'Single MySQL', 'Simple key lookups scale horizontally; losing joins is fine here'],
          ['Redirect code', '302', '301', 'Keeps analytics and expiry correct; costs more traffic'],
          ['Cache', 'Cache-aside, LRU, 1h TTL', 'No cache', '100:1 read ratio makes a cache essential; stale data only matters for deleted links'],
          ['Analytics', 'Async via Kafka', 'Write to DB on each click', 'Keeps redirect p99 low; counts are eventually consistent'],
          ['Abuse', 'Rate limit creators, scan targets, block malicious domains', 'None', 'Shorteners are a favourite phishing tool'],
        ] },
        { t: 'callout', kind: 'interview', title: 'Follow-ups to prepare', text: "How do you handle a viral link (hot key)? Local in-process cache on redirect servers plus CDN caching of 302 for a few seconds. How do you delete expired URLs? A background job that finds rows by an index on expires_at, or the built-in TTL of DynamoDB or Cassandra. Can two users get different keys for the same URL? Yes, by design, unless you dedupe." },
        { t: 'qa', items: [
          { q: 'How do you make sure two servers never give the same key?', a: 'With a KGS, each key is marked used atomically (or handed out in exclusive batches to each app server). With a counter, give each server its own range of numbers (from a database sequence or a coordination service such as ZooKeeper). Add a unique constraint on short_key as the last safety net.' },
          { q: 'What if the KGS dies?', a: 'Run it replicated with a standby. App servers hold a batch of keys in memory, so they survive a short outage. Keys in a lost batch are simply wasted, which is fine given the huge keyspace.' },
          { q: 'Custom aliases?', a: 'Insert with a unique constraint on short_key and return 409 Conflict if taken. Keep them in the same table; keep the two apart so they never clash, for example generated keys are always 7 letters or digits, and a custom alias must not be exactly 7 unless it contains a dash. Also delete any cached "not found" entry for that alias.' },
        ] },
        { t: 'keypoints', items: [
          'Redirects dominate: 100:1 read ratio, so cache-aside with Redis is the core optimisation.',
          '62^7 = 3.5 trillion; 7 base62 chars cover billions of URLs.',
          'Key generation: a KGS or counter ranges + base62 avoids the collision handling that hashing needs.',
          '302 preserves analytics and expiry; 301 saves load.',
          'Pure key-value access pattern: KV store or sharded SQL by short_key.',
          'Analytics goes through Kafka asynchronously; add negative caching and rate limiting against abuse.',
        ] },
      ],
    },
    {
      id: 'case-rate-limiter', title: 'Case Study: Rate Limiter', minutes: 22, part: 'Part 4 · Case Studies',
      summary: 'Design a distributed rate limiter: algorithms, Redis atomicity, placement, sharding and failure choices.',
      blocks: [
        { t: 'p', text: "A **rate limiter** caps how many requests one client may make in a period of time, for example 100 per minute. It stops password guessing and scraping, keeps one noisy customer from starving the others, and controls the bill for paid downstream APIs. It is a favourite interview question because it is small enough to finish and deep enough to probe." },
        { t: 'h', text: 'Step 1: Requirements' },
        { t: 'cards', items: [
          { title: 'Functional', text: 'Limit by user, API key or IP address. Different rules per endpoint and plan. Reject extra requests with a clear response.' },
          { title: 'Non-functional', text: 'Adds only a millisecond or two, works across many servers, highly available, uses little memory.' },
          { title: 'Out of scope', text: 'Large network-level attacks (DDoS). Those are absorbed by the CDN or cloud edge before reaching you.' },
        ] },
        { t: 'h', text: 'Step 2: Estimation' },
        { t: 'table', title: 'Assume 50M daily users, 200 requests each', head: ['Quantity', 'Math', 'Result'], rows: [
          ['Requests per day', '50M x 200', '10 billion'],
          ['Average checks', '10B / 86,400', '~115,000 per second'],
          ['Peak', '3 x average', '~350,000 per second'],
          ['Memory', '10M keys active at once x ~100 B', '~1 GB'],
          ['Redis shards', 'assume ~100k script calls/s each', '4 needed, run 6 for headroom'],
        ] },
        { t: 'callout', kind: 'tip', title: 'What the numbers say', text: "Memory is tiny, but the operation rate is high. So we shard for **throughput**, not for storage, and we make each check a single round trip. The 100k figure is a planning assumption: benchmark your own setup." },
        { t: 'h', text: 'Step 3: The contract' },
        { t: 'code', lang: 'http', title: 'What a rejected client sees', code: `HTTP/1.1 429 Too Many Requests
Retry-After: 12
Content-Type: application/json

{ "error": "rate_limited", "message": "Try again in 12 seconds" }`, notes: [
          { line: 1, text: '429 is the standard status code for "you are sending too much".' },
          { line: 2, text: 'Seconds to wait. Good clients obey it instead of hammering you.' },
        ] },
        { t: 'p', text: "Many APIs also send the remaining quota in headers such as `X-RateLimit-Remaining`. The names vary between providers: an IETF draft defines `RateLimit` and `RateLimit-Policy` headers, but it is still a draft, not a final standard." },
        { t: 'h', text: 'Step 4: Data model' },
        { t: 'table', head: ['Data', 'Example', 'Where it lives'], rows: [
          ['Rule', '`POST /login`: 5 per minute per IP', 'Config file or DB, cached in every gateway'],
          ['Counter key', '`rl:login:ip:203.0.113.9`', 'Redis (an in-memory key-value store)'],
          ['Counter value', 'tokens left and last refill time', 'Same key, with a TTL (auto-expiry)'],
        ] },
        { t: 'h', text: 'Step 5: Where does it run?' },
        { t: 'table', head: ['Place', 'Good', 'Weak'], rows: [
          ['In the client', 'Saves wasted calls', 'Anyone can bypass it. Never rely on it'],
          ['API gateway (the front door)', 'One place for all services, rejects early', 'Knows little about business rules'],
          ['Middleware in each app', 'Can use user plan and business context', 'Must share state across servers'],
        ] },
        { t: 'diagram', kind: 'graph', title: 'Distributed rate limiter', nodes: [
          { id: 'c', label: 'Client', x: 10, y: 30 },
          { id: 'gw', label: 'Gateways', x: 45, y: 30, tone: 'violet' },
          { id: 'api', label: 'API servers', x: 85, y: 30, tone: 'green' },
          { id: 'r', label: 'Redis shards', x: 45, y: 85, tone: 'amber' },
          { id: 'cfg', label: 'Rule store', x: 85, y: 85, tone: 'cyan' },
        ], edges: [
          { from: 'c', to: 'gw', directed: true },
          { from: 'gw', to: 'api', label: 'allowed', directed: true },
          { from: 'gw', to: 'r', label: 'check', directed: true },
          { from: 'cfg', to: 'gw', label: 'rules', directed: true },
        ] },
        { t: 'p', text: "The gateways keep no counters of their own. If each of 10 gateways counted separately, a limit of 100 could let through 1,000. The count must live in one shared, fast place." },
        { t: 'h', text: 'Step 6: Deep dive, the algorithms' },
        { t: 'table', title: 'Five algorithms', head: ['Algorithm', 'Idea', 'Strength', 'Weakness'], rows: [
          ['Fixed window', 'One counter per calendar minute', 'Tiny and simple', 'Up to 2x the limit around a boundary'],
          ['Sliding window log', 'Keep a timestamp for every request', 'Exact', 'Memory grows with traffic'],
          ['Sliding window counter', 'Blend this window with the previous one', 'Smooth, two counters', 'Approximate'],
          ['Token bucket', 'Tokens refill steadily; each request spends one', 'Allows short bursts', 'Two settings to tune'],
          ['Leaky bucket', 'A queue drained at a constant rate', 'Very steady output', 'Bursts wait or get dropped'],
        ] },
        { t: 'code', lang: 'js', title: 'fixed-window.js - and its boundary problem', code: `const counts = new Map();

function allow(user, nowMs, limit = 5, windowMs = 60_000) {
  const key = user + ':' + Math.floor(nowMs / windowMs);
  const used = counts.get(key) ?? 0;
  if (used >= limit) return false;
  counts.set(key, used + 1);
  return true;
}

let passed = 0;
for (let i = 0; i < 5; i++) if (allow('asha', 59_000)) passed++;
for (let i = 0; i < 5; i++) if (allow('asha', 61_000)) passed++;
console.log(passed, 'requests allowed within 2 seconds');`, notes: [
          { line: 4, text: 'The window number is part of the key, so each new minute starts at zero.' },
          { line: 12, text: 'Five requests at second 59 use up the first minute.' },
          { line: 13, text: 'Two seconds later it is a new window, so five more pass: twice the limit.' },
        ], output: '10 requests allowed within 2 seconds' },
        { t: 'h3', text: 'Sliding window counter' },
        { t: 'p', text: "It fixes the boundary burst with a weighted estimate. Limit 100 per minute, 84 requests in the previous minute, 36 so far in this one, and we are 25% into this minute. So 75% of the previous minute still overlaps the last 60 seconds: `84 x 0.75 + 36 = 99`. One more request is allowed, the next is rejected. It assumes the previous requests were evenly spread, which is why it is approximate." },
      { t: 'hand', text: 'Your "last 60 seconds" is a window sliding along the clock. A quarter of the way into this minute, it still covers three quarters of the previous one. So you count three quarters of the old total, plus everything new. No timestamps needed, just two numbers.' },
        { t: 'h3', text: 'Token bucket' },
        { t: 'diagram', kind: 'cells', title: 'Capacity 5, refill 1 token per second', rows: [
          { label: 'start: full', cells: ['T', 'T', 'T', 'T', 'T'], highlight: [0, 1, 2, 3, 4] },
          { label: '4 requests', cells: ['T', '-', '-', '-', '-'], highlight: [0] },
          { label: '2 s later', cells: ['T', 'T', 'T', '-', '-'], highlight: [0, 1, 2] },
          { label: '4 requests', cells: ['-', '-', '-', '-', '-'] },
        ], caption: 'In the last row three requests pass and the fourth gets a 429.' },
        { t: 'code', lang: 'js', title: 'token-bucket.js - one server, in memory', code: `class TokenBucket {
  constructor(capacity, refillPerSec, now) {
    Object.assign(this, { capacity, refillPerSec });
    this.tokens = capacity;
    this.last = now;
  }
  allow(now) {                      // now is in seconds
    const earned = (now - this.last) * this.refillPerSec;
    this.tokens = Math.min(this.capacity, this.tokens + earned);
    this.last = now;
    if (this.tokens < 1) return false;
    this.tokens -= 1;
    return true;
  }
}
const bucket = new TokenBucket(5, 1, 0);
const burst = (now, n) =>
  Array.from({ length: n }, () => bucket.allow(now));
console.log(burst(0, 4).join(' '));
console.log(burst(2, 4).join(' '));`, notes: [
          { line: 8, text: 'Lazy refill: no timer. We work out the tokens earned since the last call.' },
          { line: 9, text: 'The cap stops an idle user from saving up an unlimited burst.' },
          { line: 11, text: 'Not enough for one request, so reject.' },
        ], output: 'true true true true\ntrue true true false' },
        { t: 'quiz', q: 'Which algorithm allows a controlled burst while still enforcing a steady average rate?', options: ['Fixed window', 'Leaky bucket', 'Token bucket', 'Sliding window log'], answer: 2, why: 'Bucket capacity is the largest burst; the refill rate is the long-run average.' },
        { t: 'h', text: 'Deep dive: the race condition' },
        { t: 'p', text: "With the bucket in Redis, a naive version reads the value, changes it in app code, then writes it back. Two gateways can both read the same last token." },
        { t: 'diagram', kind: 'seq', title: 'Both requests pass, but only one token existed', actors: ['Gateway 1', 'Redis', 'Gateway 2'], messages: [
          { from: 0, to: 1, text: 'read tokens' },
          { from: 2, to: 1, text: 'read tokens' },
          { from: 1, to: 0, text: '1', dashed: true },
          { from: 1, to: 2, text: '1', dashed: true },
          { from: 0, to: 1, text: 'write 0 (allow)' },
          { from: 2, to: 1, text: 'write 0 (allow)' },
        ] },
        { t: 'p', text: "The fix is to make read, calculate and write one **atomic** step (nothing else can run in between). Redis runs a **Lua script** (a small program executed inside Redis) atomically." },
      { t: 'hand', text: 'One ticket left, two clerks. Each looks, sees one ticket, and sells it. "Atomic" means a clerk **looks and takes in a single move**, with the other clerk made to wait. The second one then sees zero and says no.' },
        { t: 'code', lang: 'js', title: 'redis-token-bucket.js', code: `const script = \`
local capacity = tonumber(ARGV[1])
local rate = tonumber(ARGV[2])
local t = redis.call('TIME')
local now = tonumber(t[1]) + tonumber(t[2]) / 1000000

local data = redis.call('HMGET', KEYS[1], 'tokens', 'ts')
local tokens = tonumber(data[1]) or capacity
local ts = tonumber(data[2]) or now
tokens = math.min(capacity, tokens + math.max(0, now - ts) * rate)

local allowed = 0
if tokens >= 1 then
  tokens = tokens - 1
  allowed = 1
end
redis.call('HSET', KEYS[1], 'tokens', tokens, 'ts', now)
redis.call('EXPIRE', KEYS[1], math.ceil(capacity / rate) * 2)
return allowed
\`;

export async function allow(key, capacity = 10, rate = 5) {
  const ok = await redis.eval(script, 1, 'rl:' + key, capacity, rate);
  return ok === 1;
}`, notes: [
          { line: 4, text: 'Use the Redis clock, so gateways with slightly different clocks cannot disagree.' },
          { line: 7, text: 'One Redis hash per client holds both numbers.' },
          { line: 10, text: 'The same lazy refill as before, now inside Redis.' },
          { line: 18, text: 'Idle keys disappear. By then the bucket would be full again anyway.' },
          { line: 23, text: 'One round trip. "1" says the script uses one key, which Redis needs for routing in a cluster.' },
        ] },
        { t: 'h', text: 'Deep dive: scale and failure' },
        { t: 'table', title: 'Follow-up questions and answers', head: ['Problem', 'Answer', 'Cost'], rows: [
          ['One Redis is not enough', 'Shard by client key, so one client always hits one shard', 'A very hot key still lands on one shard'],
          ['Redis is down', '**Fail open** (allow) for most APIs; **fail closed** (reject) for login or OTP', 'Either unprotected or unavailable'],
          ['Even one round trip is too slow', 'Each gateway takes a small batch of tokens and spends it locally', 'Limit becomes approximate'],
          ['Several regions', 'Give each region a share of the limit', 'A user in one region cannot use the unused share elsewhere'],
          ['Many users behind one IP', 'Prefer user ID or API key; keep IP limits generous', 'Anonymous traffic is harder to separate'],
        ] },
        { t: 'callout', kind: 'mistake', title: 'Trusting the wrong IP', text: "Behind a load balancer, the connection comes from the balancer, so limiting on it throttles everyone together. The real client IP arrives in the `X-Forwarded-For` header, but clients can fake that header. Trust only the value added by your own proxy (in Express, configure `trust proxy`)." },
        { t: 'hand', text: 'Also say what you would monitor: how many requests are rejected, per rule. A sudden jump means an attack, or a limit you set too low.' },
        { t: 'quiz', q: 'Your limiter protects the OTP endpoint and Redis becomes unreachable. What is the safer default?', options: ['Fail open', 'Fail closed or fall back to a strict local limit', 'Remove the limit permanently', 'Retry forever'], answer: 1, why: 'An unlimited OTP endpoint can be brute-forced or run up a large SMS bill. For sensitive endpoints, refusing is safer than allowing everything.' },
        { t: 'qa', items: [
          { q: 'Why is a fixed window risky?', a: 'A client can spend the whole limit at the end of one window and again at the start of the next, getting about twice the limit in a very short time.' },
          { q: 'Why use a Lua script?', a: 'Read, calculate and write must be one atomic step. Otherwise concurrent requests read the same value and all get through. Redis runs a script without interleaving other commands.' },
          { q: 'Rate limiting vs load shedding?', a: 'Rate limiting caps each client according to a rule. Load shedding rejects work because the system itself is overloaded, whoever sent it, usually dropping low-priority requests first.' },
        ] },
        { t: 'keypoints', items: [
          'Decide the key (user, API key, IP), the rule and the response (429 + Retry-After).',
          'Token bucket allows bursts; sliding window counter smooths limits cheaply; fixed window is simplest.',
          'Keep counters in a shared store and update them atomically.',
          'Shard by client key; choose fail open or fail closed per endpoint.',
          'Exactness costs latency. Say which one your use case needs.',
        ] },
      ],
    },
    {
      id: 'case-chat-system', title: 'Case Study: Chat System (WhatsApp)', minutes: 22, part: 'Part 4 · Case Studies',
      summary: 'Real-time messaging: WebSockets, message flow, delivery receipts, offline users, groups and storage.',
      blocks: [
        { t: 'p', text: "Chat is the best case study for **real-time, stateful connections**. Unlike a request/response web app, the server must *push* messages to users who hold long-lived connections, and it must never lose a message even when the recipient is offline. Let us design a WhatsApp-like 1:1 and group chat." },
        { t: 'h', text: 'Requirements and scope' },
        { t: 'cards', items: [
          { title: 'Functional', text: '1:1 and group chat (up to ~500 members), sent / delivered / read receipts, online presence, offline delivery, media messages, multi-device.' },
          { title: 'Non-functional', text: 'Low latency (<200 ms in-region), messages never lost, ordered within a conversation, high availability, end-to-end encryption.' },
          { title: 'Out of scope', text: 'Voice/video calls, status stories, payments.' },
        ] },
        { t: 'table', title: 'Estimation', head: ['Quantity', 'Math', 'Result'], rows: [
          ['Users', '500M DAU', 'Each sends ~40 messages/day'],
          ['Messages', '500M x 40', '20 billion per day = ~230k messages/sec avg, ~700k peak'],
          ['Concurrent connections', '~20% online at once', '~100M simultaneous WebSockets'],
          ['Connections per server', 'assume ~100k with tuning', '~1,000 chat servers, plus spares'],
          ['Message size', '~100 B text plus metadata', '20B x 100 B = ~2 TB/day text. Media separately in object storage'],
          ['Storage 5 years', '2 TB x 365 x 5', '~3.65 PB (~11 PB with 3 copies): sharded, write-friendly store'],
          ['Incoming text', '230k msg/s x 100 B', '~23 MB/s: bandwidth is not the problem, connections are'],
        ] },
        { t: 'h', text: 'Transport: how does the server push?' },
        { t: 'table', head: ['Technique', 'How', 'Verdict'], rows: [
          ['Short polling', 'Client asks every few seconds', 'Wasteful, high latency'],
          ['Long polling', 'Request hangs until message arrives', 'Works everywhere, but each message costs a new request'],
          ['Server-Sent Events', 'Server to client stream over HTTP', 'One-way only; fine for notifications'],
          ['WebSocket', 'Persistent full-duplex TCP connection', 'Best fit for chat: low latency, bidirectional'],
        ] },
        { t: 'p', text: "**Polling** means asking repeatedly. **Full-duplex** means both sides can send at the same time." },
        { t: 'hand', text: 'After a one-time handshake (HTTP Upgrade), a WebSocket becomes an open pipe. Either side can send a message at any time. That is why chat servers are stateful: they must know who is on which connection.' },
        { t: 'h', text: 'High-level architecture' },
        { t: 'diagram', kind: 'graph', title: 'Chat architecture', caption: 'The session store records which chat server each user is connected to. A separate HTTP API (not drawn) handles login, groups and media.', nodes: [
          { id: 'ua', label: 'User A phone', x: 6, y: 22 },
          { id: 'ub', label: 'User B phone', x: 6, y: 78 },
          { id: 'ws1', label: 'Chat server 1', x: 34, y: 22, tone: 'violet' },
          { id: 'ws2', label: 'Chat server 2', x: 34, y: 78, tone: 'violet' },
          { id: 'sess', label: 'Session store', x: 62, y: 50, tone: 'amber' },
          { id: 'mq', label: 'Message bus', x: 62, y: 8, tone: 'pink' },
          { id: 'store', label: 'Message store', x: 90, y: 22, tone: 'green' },
          { id: 'push', label: 'Push service', x: 90, y: 78, tone: 'cyan' },
        ], edges: [
          { from: 'ua', to: 'ws1', label: 'WS', directed: true },
          { from: 'ub', to: 'ws2', label: 'WS', directed: true },
          { from: 'ws1', to: 'mq', directed: true },
          { from: 'mq', to: 'store', directed: true },
          { from: 'ws1', to: 'sess', label: 'lookup B', directed: true },
          { from: 'ws2', to: 'sess', label: 'register', directed: true },
          { from: 'mq', to: 'ws2', label: 'route', directed: true },
          { from: 'ws2', to: 'push', label: 'if offline', directed: true },
        ] },
        { t: 'list', items: [
          '**Chat servers** hold WebSocket connections and route messages. Stateful, so scale by adding more and spreading users.',
          '**Session store** (Redis) maps `userId` to the chat server holding their connection, with TTL and heartbeat refresh.',
          '**Message store**: write-heavy, time-ordered, partitioned by conversation. Cassandra/HBase fit. (Real products choose differently; WhatsApp is famous for using Erlang.)',
          '**Push gateway** (FCM for Android, APNs for iOS) wakes offline devices.',
          '**HTTP service tier** (stateless) for login, profile, group management and media upload links. The **message bus** (Kafka or Redis pub/sub) carries messages between chat servers.',
        ] },
      { t: 'hand', text: 'Your phone is plugged into just **one** chat server. To reach Bob, Alice\'s server first needs to know which one he is plugged into. The session store is that seating chart: "Bob, server 7". No entry means he is offline.' },
        { t: 'h', text: 'Message flow' },
        { t: 'diagram', kind: 'seq', title: '1:1 message with delivery receipts', actors: ['Alice', 'Chat server A', 'Store / Bus', 'Chat server B', 'Bob'], messages: [
          { from: 0, to: 1, text: 'send(msgId, to=Bob, text)' },
          { from: 1, to: 2, text: 'persist message (durable)' },
          { from: 1, to: 0, text: 'ACK: single tick (server has it)', dashed: true },
          { from: 2, to: 3, text: 'route: Bob is on server B' },
          { from: 3, to: 4, text: 'push over WebSocket' },
          { from: 4, to: 3, text: 'delivered ack', dashed: true },
          { from: 3, to: 0, text: 'double tick (delivered)', dashed: true },
          { from: 4, to: 3, text: 'read receipt', dashed: true },
          { from: 3, to: 0, text: 'blue ticks (read)', dashed: true },
        ] },
        { t: 'h3', text: 'Ordering and duplicates' },
        { t: 'p', text: "Clients attach a **client-generated message ID** (a UUID, a random unique identifier) so a resend after a flaky network is deduplicated (idempotency again). For ordering, use a **per-conversation sequence number** assigned by the server, or a time-sortable ID like Snowflake, and have the client sort by it. Do not trust device clocks. Global ordering is unnecessary; ordering *within a chat* is what users see." },
      { t: 'hand', text: 'The two numbers do different jobs. The **message ID** is made by the phone and answers "have I already received this one?". The **sequence number** is given by the server and answers "which came first?". A resend keeps the same ID, so it never gets a second place in line.' },
      { t: 'quiz', q: 'A phone sends a message, loses the network before the ack arrives, and sends it again. What stops the chat from showing it twice?', options: ['The device clock timestamp', 'The WebSocket connection ID', 'The client-generated message ID, which is the same on the resend', 'Giving the resend a new sequence number'], answer: 2, why: 'The server recognises the ID it has already stored and returns the existing copy. A new connection or a new timestamp would make it look like a new message.' },
        { t: 'code', lang: 'js', title: 'chat-server.js - WebSocket routing (simplified)', code: `import { WebSocketServer } from 'ws';
const wss = new WebSocketServer({ port: 8080 });
const local = new Map();          // userId -> socket on THIS server

wss.on('connection', async (ws, req) => {
  const userId = await authenticate(req);  // check the token on connect
  local.set(userId, ws);
  await redis.set('route:' + userId, SERVER_ID, 'EX', 60);

  const hb = setInterval(
    () => redis.expire('route:' + userId, 60), 20000);   // heartbeat

  ws.on('message', async (raw) => {
    const m = JSON.parse(raw);             // { id, to, text }
    const chat = [userId, m.to].sort().join(':');
    // returns the already-stored copy if m.id was sent before
    const msg = await store.saveOnce(chat, { ...m, from: userId });
    ws.send(JSON.stringify({ type: 'ack', id: m.id, seq: msg.seq }));

    const target = await redis.get('route:' + m.to);
    if (target === SERVER_ID) {
      local.get(m.to)?.send(JSON.stringify(msg));
    }
    else if (target) await bus.publish('server:' + target, msg);
    else await pushNotification(m.to, msg);   // offline
  });

  ws.on('close', () => {
    clearInterval(hb);
    if (local.get(userId) !== ws) return;   // user already reconnected
    local.delete(userId);
    redis.del('route:' + userId);
  });
});`, notes: [
          { line: 6, text: 'Authenticate once on connect; no credentials with every message. One device per user here, to keep it short.' },
          { line: 8, text: 'The TTL makes the routes of a crashed server disappear on their own.' },
          { line: 11, text: 'While the socket lives, the heartbeat keeps renewing the route.' },
          { line: 17, text: 'saveOnce stores the message and assigns the next sequence number for this chat.' },
          { line: 18, text: 'Ack only AFTER saving, so a single tick means the message is safe.' },
          { line: 24, text: 'Another server holds the recipient: forward through the bus.' },
          { line: 25, text: 'Offline: the message is already stored. The push wakes the device, which then syncs.' },
        ] },
        { t: 'callout', kind: 'mistake', title: 'Do not forget reconnect sync', text: "Phones lose connectivity constantly. On reconnect the client sends its last known sequence number per chat and the server returns everything newer. Your design must be pull-to-catch-up, not push-only." },
        { t: 'quiz', q: 'Bob is offline when Alice sends a message. What should the server do?', options: ['Drop it and tell Alice', 'Persist it, send a push notification, deliver on reconnect', 'Keep it only in the chat server memory', 'Retry WebSocket forever'], answer: 1, why: 'Messages must be stored durably first; the push notification is only a nudge, and the client syncs unseen messages when it reconnects.' },
        { t: 'h', text: 'Groups, presence and media' },
        { t: 'table', head: ['Feature', 'Approach', 'Note'], rows: [
          ['Small groups (<500)', 'Fan-out on write: server copies the message to each member\'s inbox/route', 'Simple and fast to read; cost grows with members'],
          ['Large channels', 'Store once, members pull by sequence number', 'Avoids millions of copies (Telegram channels style)'],
          ['Presence (online/last seen)', 'Heartbeat every N sec updates Redis with TTL; publish changes only to friends who are viewing', 'Do not broadcast every flap, it creates huge fan-out'],
          ['Typing indicator', 'Short-lived event, not stored, not retried', 'Losing one is fine'],
          ['Multi-device', 'Route table holds every device of a user; each device remembers its own last sequence number', 'Send to all, sync each separately'],
          ['Media', 'Client uploads straight to object storage using a short-lived signed link; the message carries the file address', 'Keeps chat servers light; encrypt the blob, share the key in the message'],
          ['End-to-end encryption', 'Only devices hold the keys (e.g. the Signal protocol); servers see scrambled text', 'Server cannot search or moderate content, a deliberate trade-off'],
        ] },
        { t: 'h', text: 'Data model' },
        { t: 'p', text: "We use a wide-column store such as Cassandra. Its query language (**CQL**) looks like SQL, but you design each table around one query. The **partition key** decides which machine holds the rows, and the **clustering key** decides their order there." },
        { t: 'code', lang: 'sql', title: 'messages (Cassandra-style CQL)', code: `CREATE TABLE messages (
  conversation_id  uuid,
  seq              bigint,
  message_id       uuid,
  sender_id        bigint,
  body             blob,           -- ciphertext
  sent_at          timestamp,
  PRIMARY KEY ((conversation_id), seq)
) WITH CLUSTERING ORDER BY (seq DESC);

-- SELECT * FROM messages
--   WHERE conversation_id = ? AND seq < ? LIMIT 50;

CREATE TABLE message_ids (          -- used to spot resends
  conversation_id  uuid,
  message_id       uuid,
  seq              bigint,
  PRIMARY KEY ((conversation_id), message_id)
);`, notes: [
          { line: 8, text: 'Partition key = conversation; clustering key = seq sorts messages inside it.' },
          { line: 9, text: 'Newest first, so loading the latest page is a cheap sequential read from one partition.' },
          { line: 14, text: 'A resend has the same message_id, so the lookup finds the sequence number it already got.' },
        ] },
        { t: 'callout', kind: 'tip', title: 'Very large chats', text: "A busy chat can grow into a huge partition. Add a time bucket to the partition key, for example `((conversation_id, month), seq)`." },
        { t: 'h', text: 'Trade-offs summary' },
        { t: 'table', head: ['Decision', 'Choice', 'Cost'], rows: [
          ['Connection', 'WebSocket', 'Stateful servers; need route registry and graceful draining on deploy'],
          ['Delivery', 'At-least-once + client dedupe by messageId', 'Duplicates possible but invisible'],
          ['Ordering', 'Per-conversation seq', 'Single sequencer per chat (partition leader); fine since a chat is small'],
          ['Storage', 'Wide-column, partitioned by conversation', 'No cross-chat joins; search needs a separate index (and conflicts with E2EE)'],
          ['Group fan-out', 'Write fan-out for small, pull for large', 'Two code paths to maintain'],
          ['Consistency', 'Favour availability; devices catch up', 'A message may arrive late, but an acknowledged one is stored on several nodes'],
        ] },
        { t: 'qa', items: [
          { q: 'How do you scale to 100M concurrent connections?', a: 'Spread users across about a thousand chat servers and record where each one is in a registry. Each server handles ~100k sockets using async IO and tuned OS limits. A load balancer or gateway routes new connections. Keep everything except the open connections outside the chat servers.' },
          { q: 'How do you handle a chat server crashing?', a: 'Clients detect the dropped socket and reconnect to another server via the LB. Route TTL expires, new route registered, client syncs missed messages by last sequence number. Persisted messages are not lost.' },
          { q: 'Why store messages before acking?', a: 'The single tick promises the server has the message. If we ack first and crash, the user believes it was sent but it is gone.' },
        ] },
        { t: 'keypoints', items: [
          'WebSocket gives low-latency bi-directional push; chat servers are stateful so keep a user-to-server route registry.',
          'Persist first, then ack, then route; use push notifications for offline users and sync-on-reconnect.',
          'Client-generated message IDs for idempotency; per-conversation sequence for ordering.',
          'Partition the message store by conversation; wide-column fits write-heavy time-ordered data.',
          'Fan-out on write for small groups; pull for huge channels.',
          'Presence and typing events are ephemeral and lossy by design.',
        ] },
      ],
    },
    {
      id: 'case-news-feed-notifications', title: 'Case Study: News Feed and Notification System', minutes: 24, part: 'Part 4 · Case Studies',
      summary: 'Fan-out on write vs read for a social feed, the celebrity problem, then a multi-channel notification pipeline.',
      blocks: [
        { t: 'p', text: "Two problems in one lecture because they are close cousins: both are about **fan-out**. A user action (a post, an order shipped) must reach many people or many channels reliably and quickly. First the Instagram/Twitter-style feed, then a notification system that delivers push, SMS and email." },
        { t: 'h', text: 'Part A: News feed' },
        { t: 'cards', items: [
          { title: 'Functional', text: 'Publish a post (text/media). Follow users. See a ranked or reverse-chronological feed of people you follow, with pagination.' },
          { title: 'Non-functional', text: 'Feed loads in <300 ms, new posts show within a few seconds, highly available, eventual consistency acceptable.' },
          { title: 'Scale', text: '300M DAU, 2 posts a day each, feed opened 10 times a day, 200 followers on average.' },
        ] },
        { t: 'table', title: 'Estimation', head: ['Quantity', 'Math', 'Result'], rows: [
          ['Posts', '300M x 2 / 86,400', '~7,000 per second'],
          ['Feed reads', '300M x 10 / 86,400', '~35,000 per second'],
          ['Feed inserts if we push all', '7,000 x 200 followers', '~1.4 million per second'],
          ['Feed cache, IDs only', '300M x 800 IDs x 8 B', '~2 TB before Redis overhead'],
        ] },
        { t: 'p', text: "Pushing turns 7,000 posts into over a million small writes every second, but it makes 35,000 reads cheap. The real Redis memory is several times the raw 2 TB, so you would cache feeds only for active users." },
        { t: 'h3', text: 'The core question: fan-out on write or read?' },
        { t: 'compare', left: { title: 'Fan-out on write (push)', tone: 'good', items: ['On post, copy the post ID into every follower\'s ready-made feed (kept in Redis)', 'Feed read = one fast lookup', 'Write is expensive for users with many followers', 'Wastes work for inactive followers'] }, right: { title: 'Fan-out on read (pull)', tone: 'neutral', items: ['Store the post once', 'On feed open, fetch recent posts of all followees and merge', 'Write is cheap', 'Read is slow and heavy: 200 queries merged per open'] } },
        { t: 'hand', text: 'The celebrity problem: a sports star with 250M followers means one post becomes 250M writes. The push model falls over here, which is why you need a hybrid.' },
        { t: 'table', title: 'The hybrid approach most real systems use', head: ['User type', 'Strategy', 'Why'], rows: [
          ['Authors with under ~10k followers', 'Push: fan-out to followers\' feed caches via workers', 'Cheap and feeds are instant'],
          ['Celebrities (many followers)', 'Pull: not pre-pushed; fetched at read time', 'Avoids millions of writes per post'],
          ['Inactive users', 'Skip fan-out; build feed on demand at next login', 'Saves memory and writes'],
          ['Read time', 'Merge precomputed feed + recent posts of followed celebrities', 'Bounded extra work: users follow few celebrities'],
        ] },
      { t: 'hand', text: 'Think of a newspaper. For a normal writer, we **deliver** a copy to every subscriber\'s door. For a superstar with millions of readers, we keep one copy at the stand and each reader picks it up when they look. Your feed is the doorstep pile plus a quick visit to the stand.' },
        { t: 'diagram', kind: 'graph', title: 'News feed architecture', caption: 'The feed cache is one Redis sorted set of post IDs per user. Hydration means turning those IDs into full posts.', nodes: [
          { id: 'cli', label: 'Clients', x: 6, y: 50 },
          { id: 'post', label: 'Post service', x: 28, y: 18, tone: 'green' },
          { id: 'feed', label: 'Feed service', x: 28, y: 82, tone: 'green' },
          { id: 'pdb', label: 'Post DB', x: 54, y: 8, tone: 'cyan' },
          { id: 'q', label: 'Fan-out queue', x: 54, y: 32, tone: 'pink' },
          { id: 'fw', label: 'Fan-out workers', x: 80, y: 32, tone: 'pink' },
          { id: 'gdb', label: 'Follower graph', x: 80, y: 8, tone: 'cyan' },
          { id: 'fc', label: 'Feed cache', x: 80, y: 62, tone: 'amber' },
          { id: 'rank', label: 'Ranking', x: 54, y: 82, tone: 'violet' },
        ], edges: [
          { from: 'cli', to: 'post', label: 'publish', directed: true },
          { from: 'cli', to: 'feed', label: 'GET feed', directed: true },
          { from: 'post', to: 'pdb', directed: true },
          { from: 'post', to: 'q', directed: true },
          { from: 'q', to: 'fw', directed: true },
          { from: 'fw', to: 'gdb', label: 'followers?', directed: true },
          { from: 'fw', to: 'fc', label: 'push post id', directed: true },
          { from: 'feed', to: 'fc', directed: true },
          { from: 'feed', to: 'rank', directed: true },
        ] },
        { t: 'p', text: "The code uses a Redis **sorted set**: a set where every member has a score, kept in score order. Here the member is a post ID and the score is its timestamp. A **pipeline** sends many commands in one round trip." },
        { t: 'code', lang: 'js', title: 'fanout-worker.js', code: `const CELEB_THRESHOLD = 10_000;
const FEED_LIMIT = 800;                 // newest post IDs per user

async function onPostCreated({ postId, authorId, ts }) {
  const count = await graph.followerCount(authorId);
  if (count > CELEB_THRESHOLD) return;   // celebrity: pulled on read

  let cursor = null;
  do {
    const { followers, next } =
      await graph.followersPage(authorId, cursor, 1000);
    const pipe = redis.pipeline();
    for (const f of followers) {
      pipe.zadd('feed:' + f, ts, postId);    // scored by time
      pipe.zremrangebyrank(
        'feed:' + f, 0, -(FEED_LIMIT + 1));  // trim old
    }
    await pipe.exec();
    cursor = next;
  } while (cursor);
}

async function getFeed(userId, beforeTs = Date.now(), limit = 20) {
  const flat = await redis.zrange('feed:' + userId,
    '(' + beforeTs, '-inf', 'BYSCORE', 'REV',
    'LIMIT', 0, limit, 'WITHSCORES');
  const pushed = toPosts(flat);                // [{ postId, ts }]
  const celebs = await graph.celebritiesFollowedBy(userId);
  const pulled = await posts.recentByAuthors(celebs, beforeTs, limit);
  const merged = mergeByTimeDesc(pushed, pulled).slice(0, limit);
  return hydrate(merged);                      // body, author, likes
}`, notes: [
          { line: 6, text: 'The hybrid switch: skip fan-out for accounts with huge audiences.' },
          { line: 10, text: 'Page through followers in batches so one giant user does not block a worker.' },
          { line: 14, text: 'A Redis sorted set keeps posts ordered by timestamp.' },
          { line: 15, text: 'Cap each feed so memory is bounded; older items come from the DB if the user scrolls far.' },
          { line: 24, text: 'Cursor by timestamp (not OFFSET), so pages stay stable as new posts arrive. "(" means strictly older.' },
          { line: 29, text: 'Pull in celebrity posts at read time.' },
          { line: 31, text: 'The cache stores IDs only. Hydration fetches the full posts, which keeps feed memory small.' },
        ] },
        { t: 'diagram', kind: 'seq', title: 'Publish and read flow', actors: ['Author', 'Post svc', 'Queue', 'Worker', 'Feed cache', 'Reader'], messages: [
          { from: 0, to: 1, text: 'POST /posts' },
          { from: 1, to: 1, text: 'save to Post DB' },
          { from: 1, to: 2, text: 'enqueue post.created' },
          { from: 1, to: 0, text: '201 Created (fast)', dashed: true },
          { from: 2, to: 3, text: 'consume' },
          { from: 3, to: 4, text: 'ZADD feed:follower postId (x N)' },
          { from: 5, to: 4, text: 'GET feed (later)' },
          { from: 4, to: 5, text: 'post IDs, then hydrate bodies', dashed: true },
        ] },
        { t: 'quiz', q: 'Why is a pure fan-out-on-write design a problem for celebrity accounts?', options: ['Reads become slow', 'One post triggers millions of feed writes', 'It breaks ordering', 'It needs SQL joins'], answer: 1, why: 'Write amplification: one post copied to every follower feed. Hybrid: pull celebrity posts at read time.' },
        { t: 'table', title: 'Feed trade-offs', head: ['Decision', 'Choice', 'Cost'], rows: [
          ['Fan-out', 'Hybrid push/pull', 'Two paths, threshold tuning'],
          ['Feed storage', 'IDs in Redis sorted set, hydrate separately', 'Extra lookups, but tiny memory and easy invalidation'],
          ['Ranking', 'By time, or a machine-learning model scores ~500 candidates', 'Extra time per read'],
          ['Media', 'Object storage + CDN', 'Cost, cache invalidation on delete'],
          ['Consistency', 'Eventual (post appears within seconds)', 'Delete/unfollow can lag; filter at read time'],
        ] },
        { t: 'h', text: 'Part B: Notification system' },
        { t: 'p', text: "Notifications are the sibling problem: an event (order shipped, friend request, one-time password or OTP) must reach users via **push** (FCM/APNs), **SMS**, **email** and in-app, respecting preferences, without spamming or losing critical messages. Requirements: soft real-time, at-least-once for important ones, rate limits per user, user opt-out, templates, and analytics." },
        { t: 'diagram', kind: 'graph', title: 'Notification pipeline', caption: 'Rules covers user preferences, duplicates, rate limits and templates. All three channels write to the delivery log; only the email arrow is drawn.', nodes: [
          { id: 'src', label: 'Event sources', x: 10, y: 14, tone: 'gray' },
          { id: 'api', label: 'Notification API', x: 10, y: 50, tone: 'violet' },
          { id: 'rules', label: 'Rules', x: 36, y: 50, tone: 'amber' },
          { id: 'qp', label: 'Push queue', x: 64, y: 14, tone: 'pink' },
          { id: 'qs', label: 'SMS queue', x: 64, y: 50, tone: 'pink' },
          { id: 'qe', label: 'Email queue', x: 64, y: 86, tone: 'pink' },
          { id: 'fcm', label: 'FCM / APNs', x: 90, y: 14, tone: 'cyan' },
          { id: 'sms', label: 'SMS gateway', x: 90, y: 50, tone: 'cyan' },
          { id: 'mail', label: 'Email provider', x: 90, y: 86, tone: 'cyan' },
          { id: 'log', label: 'Delivery log', x: 36, y: 86, tone: 'green' },
        ], edges: [
          { from: 'src', to: 'api', directed: true },
          { from: 'api', to: 'rules', directed: true },
          { from: 'rules', to: 'qp', directed: true },
          { from: 'rules', to: 'qs', directed: true },
          { from: 'rules', to: 'qe', directed: true },
          { from: 'qp', to: 'fcm', directed: true },
          { from: 'qs', to: 'sms', directed: true },
          { from: 'qe', to: 'mail', directed: true },
          { from: 'qe', to: 'log', label: 'status', directed: true },
        ] },
        { t: 'list', items: [
          '**One queue per channel** so a slow email provider never delays push, and each channel scales and retries on its own.',
          '**Priority lanes**: OTP and security alerts use a high-priority queue; marketing goes to a low-priority one that can be throttled.',
          '**Idempotency key** per notification (event ID + channel + user) to avoid duplicates on retry.',
          '**User preferences and quiet hours** checked before sending; unsubscribe is a legal requirement for marketing email.',
          '**Retries** with exponential backoff and jitter; after N failures send to a DLQ. Fall back (push fails, try SMS) only for critical messages because SMS costs money.',
          '**Device tokens** (the address a push service uses for one installed app) are stored per user; remove those the provider reports as invalid.',
          '**Batching and rate limits** per user (max N marketing notifications per day) using the token bucket from the Rate Limiter case study.',
        ] },
      { t: 'quiz', q: 'The email provider becomes very slow, and OTP codes sent by SMS must not be delayed. Which design choice protects them?', options: ['A separate queue and workers for each channel', 'One shared queue processed strictly in order', 'Sending all notifications synchronously from the API', 'Retrying the slow emails immediately without limit'], answer: 0, why: 'With its own queue and workers, a backlog of email cannot sit in front of SMS messages.' },
        { t: 'code', lang: 'js', title: 'notify-worker.js', code: `async function handle(job) {
  const { eventId, userId, channel, template, data, priority } = job;
  const key = ['sent', eventId, channel, userId].join(':');

  // 1. Claim the job for 60 seconds (NX: only if nobody has)
  if (!(await redis.set(key, 'sending', 'EX', 60, 'NX'))) {
    if ((await redis.get(key)) === 'sent') return;
    throw new Error('in progress, retry later');
  }
  try {
    // 2. Preferences and limits (critical messages skip them)
    const prefs = await prefsDb.get(userId);
    if (priority !== 'critical') {
      if (!prefs[channel] || inQuietHours(prefs)) return;
      const bucket = userId + ':' + channel;
      if (!(await allow(bucket, 5, 5 / 86400))) return;
    }
    // 3. Render, send, then remember that it was sent
    const body = render(template, data, prefs.locale);
    await providers[channel].send(userId, body);
    await redis.set(key, 'sent', 'EX', 86400);
    await deliveryLog.insert(
      { eventId, userId, channel, at: new Date() });
  } catch (err) {
    if ((await redis.get(key)) !== 'sent') await redis.del(key);
    throw err;
  }
}`, notes: [
          { line: 6, text: 'One atomic command, so two workers cannot both claim the same notification.' },
          { line: 14, text: 'Opted out or quiet hours: drop it. A real system might postpone it instead.' },
          { line: 16, text: 'The token bucket from the Rate Limiter case study: burst of 5, refilling 5 per day.' },
          { line: 21, text: 'Mark as sent only after the provider accepts. Marking before sending would lose messages on failure.' },
          { line: 25, text: 'Release the claim and rethrow, so the queue retries with backoff and finally uses the DLQ.' },
        ] },
      { t: 'hand', text: 'The Redis key is a sticky note on the job. **"sending"** means "I am on it, hands off for 60 seconds". **"sent"** means "done, ignore repeats". If sending fails, peel the note off so someone can try again. If a worker dies, the note falls off by itself after 60 seconds.' },
        { t: 'p', text: "A crash between sending and marking can still send twice. That is the price of at-least-once delivery; if the provider accepts an idempotency key, pass one." },
        { t: 'callout', kind: 'interview', title: 'Follow-ups', text: "How do you ensure an OTP arrives in seconds? Dedicated high-priority queue and workers, multiple providers with failover. How do you avoid sending a notification twice? Idempotency key plus at-least-once queue. How do you schedule a reminder for next Friday? A delayed job store (sorted set by due time, or a scheduler service) feeding the queue." },
        { t: 'qa', items: [
          { q: 'Push vs pull feed: which is better?', a: 'Neither alone. Push gives fast reads but huge write amplification for popular accounts. Pull is cheap to write but slow to read. The practical answer is a hybrid: push for normal users, pull for celebrities, and skip inactive users.' },
          { q: 'How do you rank a feed?', a: 'Generate a few hundred candidates (from the precomputed feed plus celebrity pull and recommendations), compute features (recency, affinity, engagement), score with a lightweight ML model, apply diversity rules and return the top page.' },
          { q: 'How do you handle unfollow or delete?', a: 'Accept eventual consistency: filter at read time against the follow list and a record of deleted posts, and let fan-out workers lazily clean cached entries.' },
        ] },
        { t: 'keypoints', items: [
          'Feed is a fan-out problem: push for normal users, pull for celebrities, hybrid in practice.',
          'Store only post IDs in per-user feed caches (Redis sorted sets); hydrate on read; cursor pagination.',
          'Do fan-out asynchronously via a queue so publish stays fast.',
          'Notifications: per-channel queues, priority lanes, preferences, idempotency, retries and DLQ.',
          'Critical vs marketing messages follow different rules for rate limits and fallbacks.',
          'Both designs accept eventual consistency in exchange for speed and availability.',
        ] },
      ],
    },
    {
      id: 'object-oriented-design', title: 'Low-Level Design: the Object-Oriented Design Round', minutes: 20, part: 'Part 5 · Object-Oriented Design',
      summary: 'Design the classes for a parking lot: the method, the code and the follow-up questions.',
      blocks: [
        { t: 'p', text: "Not every design round is about millions of users. In a **low-level design** (LLD) round, also called object-oriented design or machine coding, you design the classes inside one program: a parking lot, a library, a splitting-expenses app. The interviewer watches how you turn vague words into clean code. The CS Fundamentals topic explains OOP, SOLID and the patterns; here you put them to work." },
        { t: 'table', title: 'High-level versus low-level design', head: ['', 'High-level (HLD)', 'Low-level (LLD)'], rows: [
          ['Question', 'Design a chat service for millions', 'Design the classes for a parking lot'],
          ['You draw', 'Services, databases, queues', 'Classes, methods, relationships'],
          ['You discuss', 'Scale, failure, trade-offs', 'Responsibilities, extensibility, edge cases'],
          ['Output', 'Architecture diagram', 'Working or near-working code'],
        ] },
        { t: 'h', text: 'A method you can repeat' },
        { t: 'steps', items: [
          { title: '1. Clarify (5 minutes)', text: 'Ask what must work today. Write down 4 to 6 requirements and say what you are leaving out.' },
          { title: '2. Find the nouns', text: 'Nouns suggest classes: lot, spot, vehicle, ticket. Drop those with no data and no behaviour.' },
          { title: '3. Give each a job', text: 'Verbs suggest methods. Put a method where the data it needs already lives.' },
          { title: '4. Draw relationships', text: 'Has-a (composition) or is-a (inheritance). Prefer has-a unless the child can fully stand in for the parent.' },
          { title: '5. Code the main flow', text: 'One path from start to finish, then edge cases. Use a pattern only where something really varies.' },
        ] },
        { t: 'analogy', title: 'Staffing a small shop', text: "Give each person one job: one takes money, one finds a parking place, one writes tickets. When the pricing rules change, you retrain one person, not the whole shop. That is the **single responsibility** idea." },

        { t: 'h', text: 'Worked example: parking lot' },
        { t: 'p', text: "Requirements agreed with the interviewer: spots come in two sizes, bikes may use either, cars need a large one. Entry gives a ticket. Exit charges by started hour, and the pricing rule will change later." },
        { t: 'diagram', kind: 'tree', title: 'Who holds what', root: { label: 'ParkingLot', sub: 'park, leave', tone: 'violet', children: [
          { label: 'Spot (many)', sub: 'size, vehicle', tone: 'cyan' },
          { label: 'Ticket (many)', sub: 'spot, entry time', tone: 'amber' },
          { label: 'PricingStrategy', sub: 'price(ms)', tone: 'green', children: [
            { label: 'HourlyPricing', tone: 'green' },
            { label: 'FlatPricing', tone: 'green' },
          ] },
        ] } },
        { t: 'code', lang: 'js', title: 'parking-lot.js', code: `class Spot {
  #vehicle = null;
  constructor(id, size) {
    this.id = id;
    this.size = size;
  }
  canFit(vehicle) {
    return !this.#vehicle && (this.size === 'large' || vehicle.type === 'bike');
  }
  occupy(vehicle) { this.#vehicle = vehicle; }
  free() { this.#vehicle = null; }
}

class HourlyPricing {
  constructor(rate) { this.rate = rate; }
  price(ms) {
    return Math.max(1, Math.ceil(ms / 3_600_000)) * this.rate;
  }
}

class ParkingLot {
  #tickets = new Map();
  #nextId = 1;

  constructor(spots, pricing, clock = Date.now) {
    this.spots = spots;
    this.pricing = pricing;
    this.clock = clock;
  }

  park(vehicle) {
    const spot = this.spots
      .filter((s) => s.canFit(vehicle))
      .sort((a, b) => Number(a.size === 'large') - Number(b.size === 'large'))[0];
    if (!spot) throw new Error('Lot is full');

    spot.occupy(vehicle);
    const ticket = { id: this.#nextId++, spot, enteredAt: this.clock() };
    this.#tickets.set(ticket.id, ticket);
    return ticket.id;
  }

  leave(ticketId) {
    const ticket = this.#tickets.get(ticketId);
    if (!ticket) throw new Error('Unknown ticket');

    this.#tickets.delete(ticketId);
    ticket.spot.free();
    return this.pricing.price(this.clock() - ticket.enteredAt);
  }
}

let now = 0;
const lot = new ParkingLot(
  [new Spot('L1', 'large'), new Spot('S1', 'small')],
  new HourlyPricing(40),
  () => now,
);
const bike = lot.park({ plate: 'KA01', type: 'bike' });
lot.park({ plate: 'KA02', type: 'car' });
now = 90 * 60 * 1000;
console.log(lot.leave(bike));`, output: `80`, notes: [
          { line: 2, text: 'Private field: only Spot decides whether it is taken' },
          { line: 14, text: 'A strategy: swap pricing without touching ParkingLot' },
          { line: 25, text: 'The clock is passed in, so a test can jump 90 minutes instantly' },
          { line: 34, text: 'Bikes take small spots first, keeping large ones for cars' },
          { line: 47, text: 'Delete the ticket first thing, so it cannot be used twice' },
        ] },
        { t: 'hand', text: "Run one example out loud before you say you are done. A bike in, a car in, 90 minutes, bike out: two started hours at 40 is 80." },
        { t: 'quiz', q: 'Weekend pricing is added next month. Which design makes that change smallest?', options: ['An if for weekends inside leave()', 'A separate ParkingLot subclass for each day', 'A new pricing class passed into the lot', 'A global variable holding the day'], answer: 2, why: 'The lot only calls price(). A new strategy adds behaviour without editing working code, which is the open/closed principle.' },

        { t: 'h', text: 'Follow-ups to expect' },
        { t: 'p', text: "The first solution is only half the round. Then come the changes. Answer by naming which class changes and why the others stay the same." },
        { t: 'codetabs', tabs: [
          { label: 'Several gates', lang: 'js', code: `// Two gates must not give away the same spot.
// In one Node process, park() has no await, so nothing can interrupt it.
// With a database, let the database decide:

const sql =
  'UPDATE spots SET plate = $1 ' +
  'WHERE id = (SELECT id FROM spots WHERE plate IS NULL ' +
  '            ORDER BY id LIMIT 1 FOR UPDATE SKIP LOCKED) ' +
  'RETURNING id';`, notes: [
            { line: 8, text: 'Each transaction locks a different free row' },
          ] },
          { label: 'Notify a display board', lang: 'js', code: `import { EventEmitter } from 'node:events';

class ObservableLot extends EventEmitter {
  #free;
  constructor(free) {
    super();
    this.#free = free;
  }
  take() {
    if (this.#free === 0) throw new Error('Lot is full');
    this.#free -= 1;
    this.emit('changed', this.#free);
  }
}

const board = new ObservableLot(2);
board.on('changed', (n) => console.log('Free spots:', n));
board.take();`, notes: [
            { line: 12, text: 'Observer: the lot does not know who is listening' },
          ] },
        ] },
        { t: 'table', title: 'Pattern triggers', head: ['You hear', 'Think of', 'Example'], rows: [
          ['"The rule may change"', 'Strategy', 'Pricing, discount, matching a driver'],
          ['"Tell others when it happens"', 'Observer', 'Notifications, display boards'],
          ['"Create one of several kinds"', 'Factory', 'Vehicle or payment method from a type string'],
          ['"Behaves differently by stage"', 'State', 'Vending machine, order lifecycle'],
          ['"Undo the last action"', 'Command', 'Editor, board game moves'],
        ] },
        { t: 'callout', kind: 'mistake', title: 'Common ways to fail this round', text: "Coding before agreeing on requirements. One giant class that does everything. Deep inheritance trees (`Car extends Vehicle` with nothing different inside). Five patterns where none was needed. Silence while typing." },
        { t: 'h', text: 'Practise these' },
        { t: 'cards', items: [
          { title: 'Library management', text: 'Books, copies, members, due dates, fines.' },
          { title: 'Splitting expenses', text: 'Equal, exact and percentage splits; who owes whom.' },
          { title: 'Tic-tac-toe or chess', text: 'Board, players, move validation, win detection.' },
          { title: 'Vending machine', text: 'States: idle, has money, dispensing. Refunds.' },
          { title: 'Elevator system', text: 'Requests, direction, scheduling strategy.' },
          { title: 'Logger library', text: 'Levels, formats, several outputs.' },
        ] },
        { t: 'hand', text: "Time yourself at 60 minutes and finish something that runs. A small working design beats a grand half-written one." },
        { t: 'quiz', q: 'When is inheritance a reasonable choice?', options: ['Whenever two classes share one method', 'When the child can be used anywhere the parent is expected without surprises', 'To avoid passing objects to constructors', 'When you want fewer files'], answer: 1, why: 'That is the Liskov substitution principle. If the child has to refuse or weaken parent behaviour, use composition.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'How do you start a design question you have never seen?', a: 'Restate it, list the requirements and what is out of scope, pick the core entities, then describe one main flow before writing code.' },
          { q: 'Composition or inheritance?', a: 'Default to composition: it lets you swap parts at run time and avoids fragile hierarchies. Inherit only for a true is-a relationship.' },
          { q: 'How do you make your design testable?', a: 'Pass dependencies such as the clock, pricing rule or storage into the constructor, so a test can supply fakes.' },
        ] },
        { t: 'keypoints', items: [
          'Clarify, find nouns, assign responsibilities, relate, then code one flow',
          'Put behaviour next to the data it needs',
          'Use a pattern only where something varies',
          'Inject dependencies so changes and tests stay small',
          'Be ready for concurrency and a new requirement',
        ] },
      ],
    },
  ],
};
