export default {
  id: 'system-design', title: 'System Design', icon: '🏗️', color: '#fbbf24', desc: 'Scalable systems: caching, queues, DB scaling, HLD cases.', level: 'Intermediate',
  lectures: [
    {
      id: 'interview-framework', title: 'How to Crack a Design Interview', minutes: 18, part: 'Part 1 · Foundations',
      summary: 'A repeatable 6-step framework: requirements, estimation, API, data model, HLD and deep dive.',
      blocks: [
        { t: 'p', text: "System design rounds scare people because there is **no single right answer** and no compiler to tell you that you passed. The interviewer is not checking whether you know the exact architecture of Instagram. They are checking whether you can take a vague problem, ask smart questions, make decisions, and defend the trade-offs. That is a *skill*, and skills can be practised with a framework." },
        { t: 'h', text: 'What the interviewer actually scores' },
        { t: 'cards', items: [
          { icon: '🎯', title: 'Problem scoping', text: 'Do you ask about users, scale and features before drawing boxes?' },
          { icon: '📐', title: 'Structured thinking', text: 'Do you move in an order, or jump randomly between DB and UI?' },
          { icon: '⚖️', title: 'Trade-off awareness', text: 'Can you say why SQL here, why cache there, and what you give up?' },
          { icon: '🗣️', title: 'Communication', text: 'Can you think aloud and take hints without getting defensive?' },
        ] },
        { t: 'hand', tone: 'amber', text: 'Bhai, sabse badi galti: question sunte hi Kafka aur Redis bolna shuru kar dena. Pehle 5 minute sawaal pucho. Seniors yahi dekhte hain.' },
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
          ['Latency', 'What is acceptable p99? Real-time needed?', 'Polling vs WebSocket, sync vs async'],
          ['Consistency', 'Can users see slightly stale data?', 'CAP choice, SQL vs NoSQL'],
          ['Availability', 'Is downtime acceptable? 99.9% or 99.99%?', 'Replication, failover, multi-AZ'],
          ['Data', 'How long do we keep data? Any compliance?', 'Storage cost, TTL, archival'],
        ] },
        { t: 'quiz', q: 'Which of these is a NON-functional requirement?', options: ['Users can upload a photo', 'p99 feed load time under 300 ms', 'Users can follow other users', 'Admin can delete a post'], answer: 1, why: 'Latency targets describe quality, not a feature. The rest are features.' },
        { t: 'h3', text: 'Step 2: Back-of-the-envelope estimation' },
        { t: 'p', text: "Estimation is not about being exact. It tells you whether one machine is enough, whether the data fits in memory, and whether you need sharding. Round aggressively: treat a day as **10^5 seconds** (it is 86,400, close enough)." },
        { t: 'table', title: 'Numbers worth memorising', head: ['Item', 'Value', 'Use'], rows: [
          ['Seconds per day', '~86,400, use 10^5', 'Daily count / 10^5 = average QPS'],
          ['Peak factor', '2x to 5x average', 'Design for peak, not average'],
          ['1 million / day', '~12 requests per second', 'Quick conversion'],
          ['1 KB, 1 MB, 1 GB, 1 TB, 1 PB', '10^3, 10^6, 10^9, 10^12, 10^15 bytes', 'Storage maths'],
          ['Memory read', '~100 ns', 'Cache is cheap'],
          ['SSD random read', '~100 microseconds', 'Roughly 1000x slower than RAM'],
          ['Same-datacenter round trip', '~0.5 ms', 'Microservice hops add up'],
          ['Cross-continent round trip', '~150 ms', 'Why CDNs and regions exist'],
          ['Single server (typical)', 'a few thousand to ~10k simple QPS', 'How many servers?'],
          ['Availability 99.9% / 99.99%', '~8.8 h / ~53 min downtime per year', 'Pick nines honestly'],
        ] },
        { t: 'code', lang: 'js', title: 'estimate.js - a worked example', code: `// Twitter-like service: 100M DAU, each posts 2 tweets/day, reads 100 tweets/day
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
console.log('GB/day:', storagePerDay / 1e9, 'TB/year:', storagePerYear / 1e12);`, notes: [
          { line: 2, text: 'Always state assumptions out loud. The interviewer can correct you early.' },
          { line: 6, text: 'Use 10^5 instead of 86,400. Easy mental division.' },
          { line: 9, text: 'Read:write is 50:1, so this is a read-heavy system. Caching will matter.' },
          { line: 10, text: 'Multiply by 2-5x for peak. Designs fail at peak, not at average.' },
          { line: 13, text: 'Text only. Media goes to object storage and is estimated separately.' },
        ], output: "{ avgWriteQps: 2000, avgReadQps: 100000, peakReadQps: 300000 }\nGB/day: 60 TB/year: 21.9" },
        { t: 'callout', kind: 'tip', title: 'What to conclude from the numbers', text: "300k read QPS means a single DB is dead on arrival, so you need caching and read replicas. 22 TB per year is easily shardable and fits on a few machines. Say these conclusions aloud. The numbers are only useful if they **drive a decision**." },
        { t: 'h3', text: 'Step 3: API design' },
        { t: 'p', text: "Define the public contract before the internals. Pick REST unless real-time needs push you to WebSocket or gRPC internally. Mention **pagination** (cursor-based for feeds), **authentication**, and **idempotency keys** for anything that moves money or creates resources." },
        { t: 'code', lang: 'http', title: 'API sketch for a feed service', code: `POST /v1/posts                      body: { text, mediaIds[] }       -> 201 { postId }
GET  /v1/feed?cursor=abc&limit=20                                    -> 200 { items[], nextCursor }
POST /v1/users/{id}/follow                                           -> 204
DELETE /v1/users/{id}/follow                                         -> 204
POST /v1/payments  Header: Idempotency-Key: 7f3a...                  -> 201 { paymentId }`, notes: [
          { line: 1, text: 'Version in the path so you can evolve without breaking old apps.' },
          { line: 2, text: 'Cursor pagination stays correct when new posts arrive. OFFSET does not.' },
          { line: 5, text: 'The key lets a client safely retry a POST without double charging.' },
        ] },
        { t: 'h3', text: 'Step 4: Data model' },
        { t: 'p', text: "List the entities, their relationships, and the **access patterns** (the queries you must serve fast). Then choose storage per entity: relational for users and money, wide-column or key-value for huge append-heavy data, object storage (S3) for blobs, search index for text queries. The access pattern, not fashion, picks the database." },
        { t: 'h3', text: 'Step 5: High-level design' },
        { t: 'p', text: "Draw the boring skeleton first: client, load balancer, stateless app servers, cache, database. Then walk **one request end to end** for the main use case. Only after that add queues, CDN and workers where the numbers demand them." },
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
        { t: 'p', text: "The interviewer will pick one or two areas, or you should volunteer them: *How do you shard? What if the cache dies? What if a celebrity has 50M followers?* Look for **single points of failure**, **hot keys**, and **write amplification**. Finish with monitoring and what you would improve with more time." },
        { t: 'analogy', title: 'Real life me aise samjho', text: "Socho tum ek shaadi ka planner ho. Pehle pucho: kitne mehmaan, budget, veg ya non-veg (requirements). Phir hisaab lagao ki kitna khaana banega (estimation). Phir menu card (API), kitchen ka layout (data model), poora hall ka naksha (HLD), aur last me socho ki agar halwai bimaar pad jaye to kya (deep dive)." },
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
      id: 'scalability-load-balancing', title: 'Scalability and Load Balancing', minutes: 17, part: 'Part 1 · Foundations',
      summary: 'Vertical vs horizontal scaling, stateless services, and how load balancers pick a server.',
      blocks: [
        { t: 'p', text: "A system is **scalable** if adding resources gives you roughly proportional extra capacity. Not infinite capacity, just a clear, affordable path to handle 10x traffic without a rewrite. Two knobs exist: make the machine bigger, or add more machines." },
        { t: 'h', text: 'Vertical vs horizontal scaling' },
        { t: 'compare', left: { title: 'Vertical (scale up)', tone: 'neutral', items: ['Bigger CPU, more RAM, faster disk', 'Zero code change, simple', 'Hard ceiling and cost grows steeply', 'Single point of failure', 'Needs downtime to resize'] }, right: { title: 'Horizontal (scale out)', tone: 'good', items: ['Add more commodity machines', 'Near-linear capacity, cheaper per unit', 'Needs load balancing and stateless design', 'Failure of one node is tolerable', 'Adds distributed-system complexity'] } },
        { t: 'hand', tone: 'violet', text: 'Practical tip: pehle vertical scale karo (sasta aur simple), jab limit aaye tab horizontal. Startup me day 1 pe 50 servers mat lagao.' },
        { t: 'h', text: 'Stateless services' },
        { t: 'p', text: "Horizontal scaling only works smoothly when any server can handle any request. That means the app server keeps **no user-specific state in its own memory**. Sessions, carts and uploads live in a shared store (Redis, DB, S3). Then servers become interchangeable cattle: kill one, add one, nobody notices." },
        { t: 'compare', left: { title: 'Stateful server', tone: 'bad', lang: 'js', code: `const sessions = {}; // lost on restart,\n// invisible to other servers\napp.post('/login', (req, res) => {\n  sessions[req.body.user] = { loggedIn: true };\n});` }, right: { title: 'Stateless server', tone: 'good', lang: 'js', code: `app.post('/login', async (req, res) => {\n  const sid = crypto.randomUUID();\n  await redis.set('sess:' + sid, req.body.user, 'EX', 3600);\n  res.cookie('sid', sid);\n});` } },
        { t: 'callout', kind: 'info', title: 'JWT is the other route', text: "A signed token carries the identity itself, so servers need no session lookup at all. Trade-off: you cannot easily revoke a token before it expires without keeping a deny-list." },
        { t: 'h', text: 'What a load balancer does' },
        { t: 'p', text: "A load balancer (LB) sits in front of your servers, spreads requests across them, runs **health checks** and removes dead nodes. **Layer 4** LBs route on IP and port (fast, protocol-agnostic). **Layer 7** LBs read HTTP, so they can route by path, header or cookie and terminate TLS (smarter, slightly costlier). Examples: Nginx, HAProxy, AWS ALB/NLB." },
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
          ['Consistent hashing', 'Key placed on a hash ring', 'Caches, sharded stores', 'More complex'],
          ['Power of two choices', 'Pick 2 random, take the less loaded', 'Large fleets', 'Needs load info'],
        ] },
        { t: 'code', lang: 'js', title: 'lb.js - round robin vs least connections', code: `class Pool {
  constructor(servers) {
    this.servers = servers.map((url) => ({ url, active: 0, healthy: true }));
    this.i = 0;
  }
  roundRobin() {
    const alive = this.servers.filter((s) => s.healthy);
    if (!alive.length) throw new Error('no healthy backend');
    return alive[this.i++ % alive.length];
  }
  leastConnections() {
    const alive = this.servers.filter((s) => s.healthy);
    return alive.reduce((best, s) => (s.active < best.active ? s : best));
  }
}
const pool = new Pool(['http://a:3000', 'http://b:3000', 'http://c:3000']);
const s = pool.leastConnections();
s.active++;               // increment when request starts
// ... proxy the request ...
s.active--;               // ALWAYS decrement in finally{}`, notes: [
          { line: 3, text: 'Each backend tracks its in-flight requests and health state.' },
          { line: 7, text: 'Skip unhealthy servers. Health checks flip this flag.' },
          { line: 9, text: 'Modulo over the alive list, not the full list, or you hit dead servers.' },
          { line: 14, text: 'One pass to find the minimum active count.' },
          { line: 20, text: 'Forgetting to decrement leaks counts and skews balancing forever.' },
        ] },
        { t: 'quiz', q: 'Requests vary hugely in duration (1 ms to 30 s). Which algorithm fits best?', options: ['Round robin', 'Least connections', 'IP hash', 'Random'], answer: 1, why: 'Round robin would pile slow requests on unlucky servers. Least connections adapts to real in-flight load.' },
        { t: 'h', text: 'Sticky sessions, health checks and who balances the balancer' },
        { t: 'list', items: [
          '**Sticky sessions** pin a user to one server via cookie. Easy, but uneven load and lost state on crash. Prefer stateless plus shared session store.',
          '**Health checks**: active (LB pings `/health`) and passive (LB notices errors). Return 503 on dependency failure only if you want removal from rotation.',
          '**Connection draining**: finish in-flight requests before removing a server during deploys.',
          '**LB itself is a SPOF**: run active-passive pair with a floating IP, or active-active behind DNS or anycast. Cloud LBs do this for you.',
          '**Global load balancing**: DNS (GeoDNS) routes users to the nearest region.',
        ] },
        { t: 'analogy', title: 'Real life me aise samjho', text: "LB ek bank ka token-system hai. Customer (request) aata hai, token milta hai, aur jo counter free hai wahan bheja jata hai. Agar ek counter wala chai pe gaya (health check fail) to token wahan nahi dete. Aur agar wo token-machine hi kharab ho jaye, to doosri machine ready honi chahiye." },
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
      id: 'caching', title: 'Caching, CDN and Eviction', minutes: 20, part: 'Part 2 · Building Blocks',
      summary: 'Cache strategies, eviction policies, CDNs, invalidation and surviving a cache stampede.',
      blocks: [
        { t: 'p', text: "A **cache** keeps a copy of expensive-to-get data in a fast place so the next request skips the slow path. RAM is roughly 1000x faster than SSD and far faster than a network DB call, so a good cache is the cheapest performance win in system design. It is also the source of the famous joke: *there are only two hard things, cache invalidation and naming things.*" },
        { t: 'h', text: 'Where caches live' },
        { t: 'diagram', kind: 'layers', title: 'Cache layers from user to disk', layers: [
          { label: 'Browser cache', sub: 'Cache-Control, ETag, service worker', tone: 'violet' },
          { label: 'CDN edge', sub: 'static files, images, even API responses', tone: 'cyan' },
          { label: 'API gateway / reverse proxy', sub: 'Nginx, Varnish micro-caching', tone: 'pink' },
          { label: 'Application cache', sub: 'Redis / Memcached, in-process LRU', tone: 'amber' },
          { label: 'Database', sub: 'buffer pool, query cache, indexes', tone: 'green' },
        ] },
        { t: 'h', text: 'Caching strategies' },
        { t: 'table', title: 'Read and write patterns', head: ['Pattern', 'Read path', 'Write path', 'Pros', 'Cons'], rows: [
          ['Cache-aside (lazy)', 'App checks cache, on miss reads DB and fills cache', 'Write DB, invalidate or update cache', 'Simple, only hot data cached, cache failure is survivable', 'First read is slow, stale window'],
          ['Read-through', 'Cache itself loads from DB on miss', 'Same as above', 'App code is simpler', 'Needs a smart cache layer'],
          ['Write-through', 'Always hits cache', 'Write cache and DB synchronously', 'Cache always fresh', 'Slower writes, caches never-read data'],
          ['Write-behind (back)', 'Always hits cache', 'Write cache now, DB asynchronously in batches', 'Very fast writes, batching', 'Data loss if cache dies before flush'],
          ['Write-around', 'Miss loads from DB', 'Write straight to DB, skip cache', 'Avoids polluting cache', 'Recent writes read slowly'],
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
  await redis.del('product:' + id);                // invalidate, don't update
}`, notes: [
          { line: 5, text: 'Namespaced keys avoid collisions between entities.' },
          { line: 7, text: 'Fast path: one Redis round trip, no DB.' },
          { line: 11, text: 'TTL is your safety net. Even if invalidation is missed, staleness ends in 5 min.' },
          { line: 17, text: 'Delete beats update: avoids race where an older write overwrites a newer value in the cache.' },
        ] },
        { t: 'hand', tone: 'amber', text: 'Interview tip: default answer is cache-aside + TTL + delete on write. Isse kabhi galat nahi jaoge, phir variations bolo.' },
        { t: 'h', text: 'Eviction policies' },
        { t: 'p', text: "Memory is finite, so when the cache is full something must go. Redis lets you choose with `maxmemory-policy`." },
        { t: 'table', head: ['Policy', 'Evicts', 'Good for', 'Catch'], rows: [
          ['LRU', 'Least recently used', 'General purpose, temporal locality', 'A big scan flushes hot items'],
          ['LFU', 'Least frequently used', 'Stable popular items', 'Old popular items linger; needs decay'],
          ['FIFO', 'Oldest inserted', 'Simple queues', 'Ignores usefulness'],
          ['TTL-based', 'Expired keys first', 'Data with natural lifetime', 'Does not bound memory alone'],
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
        { t: 'quiz', q: 'A nightly job scans millions of rarely reused rows through your LRU cache. What is the risk?', options: ['Cache poisoning', 'Hot items get evicted (cache pollution)', 'TTL stops working', 'Stampede'], answer: 1, why: 'A one-time scan marks cold rows as recent and pushes out genuinely hot keys. Bypass the cache for scans (write-around style) or use scan-resistant policies.' },
        { t: 'h', text: 'CDN: caching at the edge' },
        { t: 'p', text: "A **Content Delivery Network** puts copies of your content on servers near users (edge PoPs). A Mumbai user fetching an image from a US origin pays ~200 ms; from a Mumbai edge, ~10 ms. **Pull CDN**: edge fetches from origin on first request, then caches (default choice). **Push CDN**: you upload content ahead of time (good for big, rarely changing files). Control it with headers." },
        { t: 'code', lang: 'http', title: 'Cache-Control headers', code: `# Versioned asset (app.4f9c2.js): cache for a year, never revalidate
Cache-Control: public, max-age=31536000, immutable

# API/HTML that may change: cache but always revalidate
Cache-Control: no-cache
ETag: "v42"

# Personal data: never store in shared caches
Cache-Control: private, no-store`, notes: [
          { line: 2, text: 'Put a content hash in the filename so a deploy gives a new URL, which sidesteps invalidation.' },
          { line: 6, text: 'no-cache does NOT mean do not cache. It means check with the origin first (conditional GET returns 304).' },
          { line: 9, text: 'private keeps CDNs from caching user-specific responses.' },
        ] },
        { t: 'callout', kind: 'mistake', title: 'Classic CDN bug', text: "Caching a response that contains a user's personal data (for example a logged-in homepage) at the edge, so another user sees it. Always vary or bypass on cookies and Authorization." },
        { t: 'h', text: 'Cache invalidation and consistency' },
        { t: 'list', items: [
          '**TTL**: simplest, bounded staleness. Add random jitter (TTL +- 10%) so keys do not expire together.',
          '**Explicit invalidation**: delete the key on write. Fast but easy to miss a code path.',
          '**Event-driven**: DB change events (CDC) publish invalidations to all caches.',
          '**Versioned keys**: `user:42:v7`. Old versions simply stop being read.',
        ] },
        { t: 'h', text: 'Cache stampede (thundering herd)' },
        { t: 'p', text: "A hot key expires. In the same instant, 5,000 requests all miss and all hit the database to rebuild it. The database falls over, which makes the rebuilding slower, which causes more misses. This is a **cache stampede**, and it is a favourite follow-up question." },
        { t: 'diagram', kind: 'seq', title: 'Stampede prevented with a lock (single flight)', actors: ['Request A', 'Request B', 'Redis', 'DB'], messages: [
          { from: 0, to: 2, text: 'GET hot:key' },
          { from: 2, to: 0, text: 'miss', dashed: true },
          { from: 0, to: 2, text: 'SET lock:hot:key NX EX 10' },
          { from: 2, to: 0, text: 'OK (A owns rebuild)', dashed: true },
          { from: 1, to: 2, text: 'GET hot:key' },
          { from: 2, to: 1, text: 'miss, lock taken: wait/retry or serve stale', dashed: true },
          { from: 0, to: 3, text: 'load value' },
          { from: 3, to: 0, text: 'row', dashed: true },
          { from: 0, to: 2, text: 'SET hot:key value EX 300, DEL lock' },
        ] },
        { t: 'table', title: 'Three distinct cache failure modes', head: ['Problem', 'What happens', 'Fixes'], rows: [
          ['Stampede / dogpile', 'One hot key expires, many concurrent rebuilds', 'Lock or single-flight, jittered TTL, serve stale while revalidating, background refresh'],
          ['Penetration', 'Requests for keys that never exist bypass cache every time', 'Cache null results with short TTL, Bloom filter, input validation'],
          ['Avalanche', 'Many keys expire at once or cache node dies', 'TTL jitter, replicas/cluster, warm-up, rate limit to DB'],
        ] },
        { t: 'code', lang: 'js', title: 'single-flight.js - one rebuild per key per process', code: `const inflight = new Map();

async function getWithSingleFlight(key, loader, ttl = 300) {
  const cached = await redis.get(key);
  if (cached) return JSON.parse(cached);

  if (inflight.has(key)) return inflight.get(key);   // join existing rebuild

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
        { t: 'analogy', title: 'Real life me aise samjho', text: "Cache ek dukaan ke counter pe rakhi hui popular cheezein hain. Gaadi (database) godown se laane me time lagta hai. Agar sab customer ek saath maange aur counter khaali ho, to sab godown daudte hain aur godown ka gate jam. Isliye ek banda jaata hai laane, baaki line me wait karte hain." },
        { t: 'qa', items: [
          { q: 'Cache-aside vs write-through?', a: 'Cache-aside loads lazily on read and the app manages the cache. Write-through updates cache and DB together on every write, so reads are always fresh but writes are slower and unused data can fill the cache.' },
          { q: 'How do you size a cache?', a: 'Estimate working set: the hot 20% of data often serves 80% of traffic. Multiply hot item count by item size, add overhead, and watch hit ratio. Resize until hit ratio gains flatten.' },
          { q: 'Redis vs Memcached?', a: 'Memcached is a simple multi-threaded string cache. Redis adds data structures (lists, sets, sorted sets), persistence, replication, Lua, pub/sub and clustering. Redis is the default choice today.' },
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
      id: 'databases-at-scale', title: 'Databases at Scale', minutes: 22, part: 'Part 2 · Building Blocks',
      summary: 'Replication, sharding, consistent hashing, CAP/PACELC and how to choose SQL vs NoSQL.',
      blocks: [
        { t: 'p', text: "Your app tier clones easily. The database does not, because it owns the truth. Every scaling trick for data is a trade between **performance, consistency, and complexity**. This lecture is the toolbox: replicate for reads and safety, shard for writes and size, and know what you give up each time." },
        { t: 'h', text: 'Step 1: Replication' },
        { t: 'p', text: "Keep copies of the same data on several machines. Benefits: **read scaling**, **high availability** (promote a replica if the primary dies), and **geo-locality**. The classic setup is **leader-follower**: all writes go to the leader, which streams changes to followers; reads can go to followers." },
        { t: 'diagram', kind: 'graph', title: 'Leader-follower with sync and async replicas', nodes: [
          { id: 'app', label: 'App servers', x: 10, y: 50 },
          { id: 'leader', label: 'Leader (writes)', x: 42, y: 50, tone: 'violet' },
          { id: 'f1', label: 'Follower 1 (same AZ, sync)', x: 80, y: 18, tone: 'green' },
          { id: 'f2', label: 'Follower 2 (async)', x: 80, y: 50, tone: 'cyan' },
          { id: 'f3', label: 'Follower 3 (other region)', x: 80, y: 84, tone: 'cyan' },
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
          ['Leaderless (Dynamo style)', 'Client writes to N replicas, quorum', 'No failover, tunable consistency', 'Read repair, conflicts, complexity'],
        ] },
        { t: 'callout', kind: 'warn', title: 'Replication lag bites', text: "A user posts a comment, the page reloads, the read goes to a lagging follower, and the comment is missing. Fixes: **read-your-writes** (route that user to the leader for a few seconds after writing), or monotonic reads (stick a user to one replica)." },
        { t: 'h', text: 'Step 2: Partitioning (sharding)' },
        { t: 'p', text: "Replication copies *all* data everywhere, so it does not help when data or write volume exceeds one machine. **Sharding** splits data into pieces (shards) so each machine holds only a slice. Now writes and storage scale horizontally too. The price is real: cross-shard joins, cross-shard transactions, and resharding pain." },
        { t: 'table', title: 'Sharding strategies', head: ['Strategy', 'Rule', 'Good', 'Bad'], rows: [
          ['Range', 'user_id 1-1M on shard A, 1M-2M on B', 'Range queries are easy', 'Hot spots (newest ids all on one shard)'],
          ['Hash', 'shard = hash(key) mod N', 'Even distribution', 'Range queries scatter; changing N moves almost everything'],
          ['Directory / lookup', 'A service maps key to shard', 'Flexible, easy rebalancing', 'Lookup service is a bottleneck/SPOF'],
          ['Geo', 'Shard by region', 'Latency, data residency laws', 'Uneven load, cross-region users'],
          ['Consistent hashing', 'Keys and nodes on a ring', 'Adding a node moves only ~1/N keys', 'More machinery; need virtual nodes'],
        ] },
        { t: 'hand', tone: 'pink', text: 'Shard key hi sabse badi decision hai. Galat key = hot shard = poora system slow. Aisi key lo jo high cardinality ho aur tumhare main query me ho (jaise user_id).' },
        { t: 'h3', text: 'Why hash mod N breaks and consistent hashing fixes it' },
        { t: 'p', text: "With `hash(key) % 4`, going to 5 servers changes the result for roughly 80% of keys. For a cache that means almost everything misses at once; for a database it means a massive data migration. **Consistent hashing** places both servers and keys on a circular hash space. A key belongs to the first server clockwise from it. Add or remove a server and only the neighbouring arc moves, about **K/N keys**." },
        { t: 'diagram', kind: 'graph', title: 'Hash ring with virtual nodes (each physical server appears twice)', nodes: [
          { id: 'a1', label: 'A-v1', x: 50, y: 8, tone: 'violet' },
          { id: 'b1', label: 'B-v1', x: 84, y: 30, tone: 'cyan' },
          { id: 'a2', label: 'A-v2', x: 84, y: 70, tone: 'violet' },
          { id: 'c1', label: 'C-v1', x: 50, y: 92, tone: 'amber' },
          { id: 'b2', label: 'B-v2', x: 16, y: 70, tone: 'cyan' },
          { id: 'c2', label: 'C-v2', x: 16, y: 30, tone: 'amber' },
          { id: 'k', label: 'key K lands here, walks clockwise to B-v1', x: 50, y: 50, tone: 'green' },
        ], edges: [
          { from: 'a1', to: 'b1', directed: true }, { from: 'b1', to: 'a2', directed: true },
          { from: 'a2', to: 'c1', directed: true }, { from: 'c1', to: 'b2', directed: true },
          { from: 'b2', to: 'c2', directed: true }, { from: 'c2', to: 'a1', directed: true },
          { from: 'k', to: 'b1', label: 'owner', directed: true },
        ] },
        { t: 'code', lang: 'js', title: 'consistent-hash.js', code: `import crypto from 'node:crypto';

const hash = (s) => parseInt(crypto.createHash('md5').update(s).digest('hex').slice(0, 8), 16);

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
console.log(ring.getNode('user:42'));`, notes: [
          { line: 6, text: 'Virtual nodes: each server owns many small arcs, so load evens out and a failed node spreads its keys across many survivors.' },
          { line: 11, text: 'Hash node name + index to scatter points around the ring.' },
          { line: 22, text: 'Binary search finds the first server clockwise: O(log n).' },
          { line: 26, text: 'The modulo wraps past the end back to the first point: that is what makes it a ring.' },
        ] },
        { t: 'quiz', q: 'You grow from 4 to 5 cache servers. Roughly how many keys move with consistent hashing vs hash mod N?', options: ['Both ~100%', 'Consistent ~20%, mod N ~80%', 'Consistent ~80%, mod N ~20%', 'Both ~20%'], answer: 1, why: 'Consistent hashing only reassigns about 1/N of keys to the new node. Mod N reshuffles around (N-1)/N of them.' },
        { t: 'h', text: 'The cost of sharding' },
        { t: 'list', items: [
          '**Cross-shard joins and transactions** are painful. Denormalise, or accept eventual consistency, or use sagas.',
          '**Hot partitions**: a celebrity user or a trending key overloads one shard. Add salting or a dedicated shard.',
          '**Resharding** needs a plan from day 1. Use many logical shards (say 1024) mapped onto fewer machines.',
          '**Unique IDs** can no longer be auto-increment. Use Snowflake-style IDs (timestamp + machine + sequence) or UUIDv7.',
          '**Operational load**: backups, schema migrations and monitoring multiply by shard count.',
        ] },
        { t: 'callout', kind: 'tip', title: 'Do it late', text: "Exhaust the cheaper options first: indexes, caching, read replicas, archiving old data, bigger hardware. Many products serve millions of users on one well-tuned Postgres with replicas. Shard when numbers force you." },
        { t: 'h', text: 'CAP theorem and PACELC' },
        { t: 'p', text: "In a distributed store, a **network partition** (nodes cannot talk) will happen eventually. **CAP** says that during a partition you must choose: stay **Consistent** (every read sees the latest write, so some requests must be refused) or stay **Available** (every request gets an answer, possibly stale). Partition tolerance is not optional, so the real choice is C vs A *when the network breaks*." },
        { t: 'compare', left: { title: 'CP system', tone: 'neutral', items: ['Refuses or errors during partition', 'Never returns stale data', 'Examples: etcd, ZooKeeper, HBase, MongoDB (default writes concern majority), Spanner', 'Use for: money, inventory, leader election'] }, right: { title: 'AP system', tone: 'neutral', items: ['Keeps answering during partition', 'May return stale data, reconciles later', 'Examples: Cassandra, DynamoDB (eventual reads), Riak, CouchDB', 'Use for: feeds, carts, likes, sessions'] } },
        { t: 'p', text: "CAP only talks about failures. **PACELC** adds the normal case: if there is a **P**artition choose **A** or **C**; **E**lse (no partition) choose **L**atency or **C**onsistency. Even on a healthy network, replicating synchronously costs latency. So DynamoDB is roughly PA/EL (fast and eventually consistent by default), while a strongly consistent system like Spanner is PC/EC (pays latency for correctness)." },
        { t: 'table', title: 'Consistency models, weakest to strongest', head: ['Model', 'Guarantee', 'Example'], rows: [
          ['Eventual', 'Replicas converge if writes stop', 'DNS, Cassandra ONE'],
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
        { t: 'hand', tone: 'green', text: 'Interview me "NoSQL scales, SQL doesn\'t" mat bolna. Ye galat hai. Modern SQL (Postgres, Spanner, CockroachDB) bhi scale hota hai. Decision access pattern, consistency need aur team skill pe lo.' },
        { t: 'analogy', title: 'Real life me aise samjho', text: "Sharding ek badi library ko alag alag mohalle ki branches me baantna hai (A-F ki kitabein yahan, G-M wahan). Replication har branch ki photocopy rakhna hai taaki ek branch jale to kaam chalta rahe. Dono saath chalte hain: har shard ke apne replicas." },
        { t: 'quiz', q: 'A payments ledger must never show a stale balance even if it means rejecting requests during a network split. Which fits?', options: ['AP, eventual consistency', 'CP, strong consistency', 'No replication', 'Cache-only'], answer: 1, why: 'Correctness over availability means choosing consistency under partition (CP).' },
        { t: 'qa', items: [
          { q: 'Replication vs sharding: when to use which?', a: 'Replication for read scaling and availability when data fits one machine. Sharding when data size or write throughput exceeds one machine. Large systems use both: each shard is replicated.' },
          { q: 'How do you pick a shard key?', a: 'High cardinality, even distribution, present in most queries (so they hit one shard), and not monotonically increasing. Example: hash of user_id for user data. Avoid timestamps or country alone.' },
          { q: 'Is CAP about picking 2 of 3 always?', a: 'No. Without a partition you can have both C and A. CAP describes the choice during a partition. PACELC adds the latency vs consistency trade-off in normal operation.' },
          { q: 'What is a quorum?', a: 'With N replicas, write to W and read from R such that R + W > N. Read and write sets overlap, so a read sees at least one up-to-date copy. N=3, W=2, R=2 is common.' },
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
      id: 'queues-event-driven', title: 'Message Queues and Event-Driven Design', minutes: 19, part: 'Part 3 · Resilient Systems',
      summary: 'Kafka and RabbitMQ concepts, delivery guarantees, idempotency, DLQs and the outbox pattern.',
      blocks: [
        { t: 'p', text: "When service A calls service B synchronously, A is only as fast and as reliable as B. A **message queue** puts a durable buffer between them. A drops a message and moves on; B processes at its own pace. This gives **decoupling**, **load levelling** (absorb spikes), **retries**, and **fan-out** to many consumers." },
        { t: 'h', text: 'Sync vs async: when a queue earns its place' },
        { t: 'compare', left: { title: 'Synchronous call', tone: 'neutral', items: ['Caller waits for the answer', 'Failure of callee fails the caller', 'Good when user needs the result now (login, balance check)'] }, right: { title: 'Asynchronous message', tone: 'good', items: ['Caller returns immediately', 'Callee can be down, message waits', 'Good for emails, thumbnails, analytics, payments post-processing'] } },
        { t: 'diagram', kind: 'flow', title: 'Async order flow: user waits only for step 1', direction: 'row', steps: [
          { label: 'POST /orders', sub: 'save order, 202 Accepted', tone: 'violet' },
          { label: 'Queue', sub: 'order.created', tone: 'amber' },
          { label: 'Workers', sub: 'invoice, stock, email', tone: 'green' },
          { label: 'Notify user', sub: 'push or email', tone: 'cyan' },
        ], edges: ['publish', 'consume', 'done'] },
        { t: 'h', text: 'Two models: queue vs log' },
        { t: 'table', title: 'RabbitMQ (broker) vs Kafka (distributed log)', head: ['Aspect', 'RabbitMQ / SQS style', 'Kafka style'], rows: [
          ['Model', 'Smart broker, messages routed to queues via exchanges', 'Append-only partitioned log, consumers track offsets'],
          ['After consumption', 'Message removed once acked', 'Message stays until retention expires; can be replayed'],
          ['Ordering', 'Per queue (weakened by competing consumers)', 'Guaranteed per partition'],
          ['Scaling consumers', 'Add competing consumers on a queue', 'Up to one consumer per partition within a group'],
          ['Throughput', 'Tens of thousands msg/s', 'Hundreds of thousands to millions msg/s'],
          ['Best for', 'Task queues, complex routing, RPC-like jobs', 'Event streaming, analytics, event sourcing, CDC'],
          ['Routing', 'Direct, topic, fanout, headers exchanges', 'Topics and partitions; routing in consumers/streams'],
        ] },
        { t: 'h3', text: 'Kafka in 5 concepts' },
        { t: 'diagram', kind: 'graph', title: 'Kafka topic with 3 partitions and a consumer group', nodes: [
          { id: 'p1', label: 'Producer A', x: 8, y: 25 },
          { id: 'p2', label: 'Producer B', x: 8, y: 75 },
          { id: 'pt0', label: 'Partition 0', x: 42, y: 14, tone: 'amber' },
          { id: 'pt1', label: 'Partition 1', x: 42, y: 50, tone: 'amber' },
          { id: 'pt2', label: 'Partition 2', x: 42, y: 86, tone: 'amber' },
          { id: 'c1', label: 'Consumer 1 (group billing)', x: 82, y: 25, tone: 'green' },
          { id: 'c2', label: 'Consumer 2 (group billing)', x: 82, y: 75, tone: 'green' },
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
          '**Consumer group**: consumers sharing work; each partition is read by exactly one consumer in the group. Different groups each get every message (fan-out).',
          '**Replication**: each partition has a leader and followers on other brokers; `acks=all` plus `min.insync.replicas=2` gives durability.',
        ] },
        { t: 'h', text: 'Delivery guarantees' },
        { t: 'table', head: ['Guarantee', 'Meaning', 'How it happens', 'Use'], rows: [
          ['At-most-once', 'Never duplicated, may be lost', 'Ack/commit offset before processing', 'Metrics, non-critical logs'],
          ['At-least-once', 'Never lost, may be duplicated', 'Process, then ack. Crash before ack means redelivery', 'Default for most systems'],
          ['Exactly-once (effect)', 'Processed once in effect', 'At-least-once + idempotent consumer, or Kafka transactions inside Kafka', 'Payments, inventory'],
        ] },
        { t: 'callout', kind: 'remember', title: 'The honest truth', text: "True end-to-end exactly-once delivery over an unreliable network is not achievable. What we build is **at-least-once delivery + idempotent processing = exactly-once effect**. Kafka transactions give exactly-once only for read-process-write within Kafka itself." },
        { t: 'h', text: 'Idempotency: making duplicates harmless' },
        { t: 'p', text: "An operation is **idempotent** if running it twice has the same effect as once. Setting `status = shipped` is idempotent; `balance = balance - 100` is not. For non-idempotent work, record a unique message or request ID and skip repeats." },
        { t: 'code', lang: 'js', title: 'idempotent-consumer.js', code: `async function handlePayment(msg) {
  const { messageId, userId, amount } = JSON.parse(msg.value);

  await db.tx(async (t) => {
    // unique constraint on message_id makes the insert fail on a duplicate
    const inserted = await t.query(
      'INSERT INTO processed_messages (message_id) VALUES ($1) ON CONFLICT DO NOTHING RETURNING message_id',
      [messageId]
    );
    if (inserted.rowCount === 0) return;           // already handled, skip

    await t.query('UPDATE wallets SET balance = balance - $1 WHERE user_id = $2', [amount, userId]);
  });
  // commit offset / ack ONLY after the transaction succeeds
}`, notes: [
          { line: 2, text: 'Producer must put a stable unique ID in the message, generated once, not per retry.' },
          { line: 4, text: 'Dedup record and business update share one DB transaction, so they succeed or fail together.' },
          { line: 7, text: 'ON CONFLICT DO NOTHING + RETURNING tells us whether this ID is new.' },
          { line: 9, text: 'Duplicate delivery ends here quietly.' },
          { line: 13, text: 'Ack after commit. Crash in between just causes a harmless redelivery.' },
        ] },
        { t: 'quiz', q: 'Consumer processes a payment, then crashes before committing its Kafka offset. What happens on restart?', options: ['Message is lost', 'Message is redelivered; need idempotency', 'Kafka deletes it', 'Exactly-once automatically'], answer: 1, why: 'Offset was not committed so the message is read again. Idempotent processing makes this safe.' },
        { t: 'h', text: 'Failure handling patterns' },
        { t: 'cards', items: [
          { icon: '🔁', title: 'Retry with backoff', text: 'Transient errors retry after growing delays. Retry topics (retry-1m, retry-10m) keep the main queue moving.' },
          { icon: '☠️', title: 'Dead-letter queue', text: 'After N failures, park the poison message in a DLQ for inspection instead of blocking everything.' },
          { icon: '📬', title: 'Outbox pattern', text: 'Write the event to an outbox table in the same DB transaction as the data, then a relay publishes it. Fixes the dual-write problem.' },
          { icon: '🧮', title: 'Backpressure', text: 'If consumers lag, monitor consumer lag, scale consumers, or shed load. Never let queues grow unbounded.' },
        ] },
        { t: 'code', lang: 'sql', title: 'outbox.sql - avoid the dual-write bug', code: `BEGIN;
  INSERT INTO orders (id, user_id, total) VALUES (77, 12, 499);
  INSERT INTO outbox (id, topic, key, payload)
  VALUES (gen_random_uuid(), 'order.created', '77', '{"orderId":77,"total":499}');
COMMIT;
-- A relay (or Debezium CDC reading the WAL) publishes outbox rows to Kafka,
-- then marks them sent. Crash-safe: DB and event can never disagree.`, notes: [
          { line: 1, text: 'One local transaction, so both rows commit or neither does.' },
          { line: 3, text: 'Without this, "save to DB then publish" can crash in between and lose the event.' },
          { line: 6, text: 'Relay may publish twice, so consumers still need idempotency.' },
        ] },
        { t: 'hand', tone: 'violet', text: 'Poison message ka matlab: ek kharab message jo baar baar fail hota hai aur poori queue rok deta hai. DLQ ke bina production me raat ko pager bajega.' },
        { t: 'h', text: 'Event-driven patterns worth naming' },
        { t: 'table', head: ['Pattern', 'One line', 'Watch out for'], rows: [
          ['Pub/Sub fan-out', 'One event, many independent subscribers', 'Schema evolution across consumers'],
          ['Event sourcing', 'Store events as the source of truth, derive state', 'Replay cost, snapshots'],
          ['CQRS', 'Separate write model from read model', 'Eventual consistency between them'],
          ['Saga', 'Distributed transaction as local steps + compensations', 'Compensation logic, partial states'],
          ['Competing consumers', 'Many workers drain one queue', 'Ordering is lost'],
        ] },
        { t: 'qa', items: [
          { q: 'How do you guarantee ordering in Kafka?', a: 'Ordering is guaranteed only within a partition. Use a key (like orderId) so all related events land in the same partition, and keep one consumer per partition in a group.' },
          { q: 'How many partitions should a topic have?', a: 'Enough for target throughput and maximum consumer parallelism (consumers per group cannot exceed partitions), with headroom, since increasing later changes key-to-partition mapping. Often start with 6 to 50 depending on scale.' },
          { q: 'Why not just use the database as a queue?', a: 'For small scale a table with SELECT FOR UPDATE SKIP LOCKED works fine. It struggles with high throughput, fan-out, replay, and back-pressure, which is why dedicated brokers exist.' },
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
      id: 'reliability', title: 'Reliability: Rate Limiting, Circuit Breakers and Observability', minutes: 22, part: 'Part 3 · Resilient Systems',
      summary: 'Rate limit algorithms, retries with jitter, circuit breakers, timeouts, SLOs and the three pillars of observability.',
      blocks: [
        { t: 'p', text: "Things fail. Disks die, networks drop packets, a dependency gets slow at 2 AM. Reliable systems are not ones that never fail but ones that **fail gracefully and recover fast**. This lecture covers the tools that keep one failure from becoming an outage for everyone." },
        { t: 'h', text: 'Rate limiting algorithms' },
        { t: 'p', text: "A rate limiter caps how many requests a client can make in a time window. It protects against abuse, brute force, noisy neighbours and runaway scripts, and keeps costs predictable. It usually lives in the API gateway or middleware, keyed by user ID, API key or IP." },
        { t: 'table', title: 'The five algorithms', head: ['Algorithm', 'Idea', 'Memory per key', 'Strength', 'Weakness'], rows: [
          ['Fixed window counter', 'Count per calendar window (e.g. each minute)', '1 counter', 'Trivial and cheap', 'Burst at window edges: 2x limit across the boundary'],
          ['Sliding window log', 'Store a timestamp per request, count last N seconds', 'O(requests)', 'Exact', 'Memory heavy'],
          ['Sliding window counter', 'Weighted blend of current and previous window counts', '2 counters', 'Smooth, cheap, close to exact', 'Approximation'],
          ['Token bucket', 'Bucket refills at rate r, each request takes a token, capacity = burst', '2 numbers', 'Allows bursts, widely used (AWS, Stripe)', 'Two parameters to tune'],
          ['Leaky bucket', 'Requests enter a queue drained at a constant rate', 'Queue', 'Smooth, constant output', 'Bursts delay or drop; stale requests stuck in queue'],
        ] },
        { t: 'diagram', kind: 'cells', title: 'Token bucket: capacity 5, refill 1 token/sec', rows: [
          { label: 't=0s tokens', cells: ['T', 'T', 'T', 'T', 'T'], highlight: [0, 1, 2, 3, 4] },
          { label: 'burst of 4', cells: ['-', '-', '-', '-', 'T'], highlight: [4] },
          { label: 't=2s (+2)', cells: ['T', 'T', '-', '-', 'T'], highlight: [0, 1, 4] },
          { label: 'burst of 5', cells: ['-', '-', '-', '-', '-'], pointers: [{ index: 0, label: '4 ok, 5th rejected (429)' }] },
        ] },
        { t: 'code', lang: 'js', title: 'token-bucket.js - distributed with Redis + Lua', code: `// Lua runs atomically inside Redis, so concurrent requests cannot race.
const script = \`
local key = KEYS[1]
local capacity = tonumber(ARGV[1])
local refillPerSec = tonumber(ARGV[2])
local now = tonumber(ARGV[3])

local data = redis.call('HMGET', key, 'tokens', 'ts')
local tokens = tonumber(data[1]) or capacity
local ts = tonumber(data[2]) or now

tokens = math.min(capacity, tokens + (now - ts) * refillPerSec)
local allowed = 0
if tokens >= 1 then
  tokens = tokens - 1
  allowed = 1
end
redis.call('HMSET', key, 'tokens', tokens, 'ts', now)
redis.call('EXPIRE', key, math.ceil(capacity / refillPerSec) * 2)
return allowed
\`;

export async function allow(userId, capacity = 10, refillPerSec = 5) {
  const now = Date.now() / 1000;
  const ok = await redis.eval(script, 1, 'rl:' + userId, capacity, refillPerSec, now);
  return ok === 1;
}`, notes: [
          { line: 1, text: 'Read-modify-write in app code races across servers. A Lua script is atomic in Redis.' },
          { line: 12, text: 'Lazy refill: compute tokens earned since the last call (no timer per user), capped at capacity so idle users cannot bank unlimited burst.' },
          { line: 14, text: 'Spend one token if available, otherwise reject.' },
          { line: 19, text: 'EXPIRE cleans up idle users so memory does not grow forever.' },
          { line: 26, text: 'Return 429 Too Many Requests plus a Retry-After header when this is false.' },
        ] },
        { t: 'quiz', q: 'Which algorithm allows controlled bursts while enforcing an average rate?', options: ['Fixed window', 'Leaky bucket', 'Token bucket', 'Sliding log'], answer: 2, why: 'The bucket capacity is the allowed burst; the refill rate is the sustained average.' },
        { t: 'h', text: 'Timeouts and retries (done right)' },
        { t: 'p', text: "Every network call needs a **timeout**. Without one, a slow dependency holds threads and connections until you run out and the whole service freezes. Retries help with transient errors, but naive retries multiply load on a struggling service and cause a **retry storm**." },
        { t: 'list', items: [
          'Retry only **idempotent** operations (GET, PUT, or POST with an idempotency key) and only on retryable errors (timeouts, 502/503/429), not 400 or 404.',
          'Use **exponential backoff**: wait 100 ms, 200, 400, 800 ...',
          'Add **jitter** (randomness) so thousands of clients do not retry in lockstep.',
          'Set a **max attempts** and an overall **deadline**; propagate the deadline downstream.',
          'Use a **retry budget** (for example retries are at most 10% of traffic) to avoid amplification across layers.',
        ] },
        { t: 'code', lang: 'js', title: 'retry.js - exponential backoff with full jitter', code: `const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export async function withRetry(fn, { retries = 4, base = 100, cap = 5000 } = {}) {
  for (let attempt = 0; ; attempt++) {
    try {
      return await fn();
    } catch (err) {
      const retryable = err.code === 'ETIMEDOUT' || err.status === 503 || err.status === 429;
      if (!retryable || attempt >= retries) throw err;
      const ceiling = Math.min(cap, base * 2 ** attempt);
      await sleep(Math.random() * ceiling);        // full jitter
    }
  }
}`, notes: [
          { line: 8, text: 'Do not retry client errors. They will fail the same way every time.' },
          { line: 10, text: 'Delay ceiling doubles per attempt, capped so waits stay sane.' },
          { line: 11, text: 'Full jitter picks a random delay in [0, ceiling], which spreads retries out best.' },
        ] },
        { t: 'h', text: 'Circuit breaker' },
        { t: 'p', text: "If a dependency is clearly down, hammering it wastes time and keeps it down. A **circuit breaker** wraps calls and *trips* after too many failures, so callers fail instantly (or use a fallback) while the dependency recovers. Like the MCB in your home: it cuts the circuit to prevent a bigger fire." },
        { t: 'diagram', kind: 'graph', title: 'Circuit breaker state machine', nodes: [
          { id: 'closed', label: 'CLOSED: calls flow, failures counted', x: 16, y: 50, tone: 'green' },
          { id: 'open', label: 'OPEN: fail fast, no calls', x: 84, y: 50, tone: 'red' },
          { id: 'half', label: 'HALF-OPEN: few trial calls', x: 50, y: 88, tone: 'amber' },
        ], edges: [
          { from: 'closed', to: 'open', label: 'failure rate > threshold', directed: true },
          { from: 'open', to: 'half', label: 'after cool-down timer', directed: true },
          { from: 'half', to: 'closed', label: 'trial calls succeed', directed: true },
          { from: 'half', to: 'open', label: 'a trial fails', directed: true },
        ] },
        { t: 'code', lang: 'js', title: 'circuit-breaker.js', code: `class CircuitBreaker {
  constructor(fn, { failureThreshold = 5, cooldownMs = 10000 } = {}) {
    Object.assign(this, { fn, failureThreshold, cooldownMs });
    this.state = 'CLOSED';
    this.failures = 0;
    this.openedAt = 0;
  }
  async call(...args) {
    if (this.state === 'OPEN') {
      if (Date.now() - this.openedAt < this.cooldownMs) throw new Error('circuit open');
      this.state = 'HALF_OPEN';                  // allow a trial request
    }
    try {
      const result = await this.fn(...args);
      this.failures = 0;
      this.state = 'CLOSED';
      return result;
    } catch (err) {
      this.failures++;
      if (this.state === 'HALF_OPEN' || this.failures >= this.failureThreshold) {
        this.state = 'OPEN';
        this.openedAt = Date.now();
      }
      throw err;
    }
  }
}
const pay = new CircuitBreaker(callPaymentProvider);`, notes: [
          { line: 10, text: 'Fail fast: no network call, no waiting, thread is free immediately.' },
          { line: 11, text: 'After the cool-down, let one request probe whether the dependency recovered.' },
          { line: 16, text: 'Success resets everything.' },
          { line: 21, text: 'One failure in HALF_OPEN reopens the circuit at once.' },
        ] },
        { t: 'callout', kind: 'tip', title: 'Pair it with a fallback', text: "When open, return something useful: cached data, a default recommendation list, or a clear 'try later' message. This is **graceful degradation**: product search still works even if recommendations are down." },
        { t: 'table', title: 'Resilience toolbox', head: ['Tool', 'Protects against', 'Example'], rows: [
          ['Timeout', 'Hung calls eating threads', '300 ms to the cache, 2 s to payment'],
          ['Retry + backoff + jitter', 'Transient blips', 'Network reset'],
          ['Circuit breaker', 'Sustained dependency outage', 'Payment provider down'],
          ['Bulkhead', 'One feature starving others of resources', 'Separate thread/connection pools per dependency'],
          ['Rate limiting / load shedding', 'Overload', 'Return 429/503 early rather than collapse'],
          ['Fallback / graceful degradation', 'Partial failures', 'Serve cached or default content'],
          ['Redundancy + failover', 'Node, AZ, region loss', 'Multi-AZ DB, standby LB'],
        ] },
        { t: 'h', text: 'Observability: knowing what is happening' },
        { t: 'cards', items: [
          { icon: '📈', title: 'Metrics', text: 'Numbers over time: QPS, error rate, p50/p95/p99 latency, CPU. Cheap, good for alerts and dashboards (Prometheus, Grafana).' },
          { icon: '📜', title: 'Logs', text: 'Structured JSON events with request ID, user ID and error details. Good for why (ELK, Loki).' },
          { icon: '🧵', title: 'Traces', text: 'One request followed across services with spans. Good for where is the time going (OpenTelemetry, Jaeger).' },
        ] },
        { t: 'p', text: "Define reliability with numbers. An **SLI** is a measured indicator (percentage of requests under 300 ms). An **SLO** is the target for it (99.9% over 30 days). An **SLA** is a contract with penalties. The gap between 100% and the SLO is your **error budget**: 99.9% allows about 43 minutes of failure per month, and you spend it on releases and risk." },
        { t: 'callout', kind: 'interview', title: 'Always say p99, not average', text: "Averages hide pain. If 1% of requests take 5 seconds, the average still looks fine but one in a hundred users suffers, and users who make many calls per page hit that tail constantly." },
        { t: 'hand', tone: 'amber', text: 'Four golden signals yaad rakho: latency, traffic, errors, saturation. Alert on symptoms users feel, na ki har CPU spike pe.' },
        { t: 'qa', items: [
          { q: 'Fixed window vs sliding window counter?', a: 'Fixed window resets at boundaries, so a client can send the limit at the end of one window and again at the start of the next (2x burst). Sliding window counter weights the previous window by overlap, giving smooth limits with only two counters per key.' },
          { q: 'Why add jitter to backoff?', a: 'Without it, all clients that failed together retry together, producing synchronized spikes (thundering herd). Randomising delays spreads the load.' },
          { q: 'Circuit breaker vs retry?', a: 'Retry assumes the failure is brief and tries again. Circuit breaker assumes it might be sustained and stops trying. They complement each other: retry inside the closed state, breaker when failures persist.' },
        ] },
        { t: 'keypoints', items: [
          'Token bucket is the go-to rate limiter; implement atomically (Lua) when distributed.',
          'Every remote call needs a timeout; retries need backoff, jitter, limits and idempotency.',
          'Circuit breaker states: closed, open, half-open. Pair with fallbacks.',
          'Bulkheads isolate failures; load shedding keeps you alive under overload.',
          'Observe with metrics, logs and traces. Talk in percentiles and SLOs.',
          'Return 429 with Retry-After so clients can behave.',
        ] },
      ],
    },
    {
      id: 'microservices-gateway', title: 'Monolith vs Microservices and the API Gateway', minutes: 16, part: 'Part 3 · Resilient Systems',
      summary: 'When to split a monolith, how services talk, the API gateway, service discovery and sagas.',
      blocks: [
        { t: 'p', text: "Architecture fashion swings. A few years ago everyone rushed to microservices; today many teams happily return to a well-structured monolith. The correct answer in an interview is never *microservices are better*. It is **it depends on team size, domain clarity and operational maturity**." },
        { t: 'compare', left: { title: 'Monolith', tone: 'good', items: ['One deployable, easy to run and debug locally', 'In-process calls (fast, transactional)', 'Simple for small teams and early products', 'Scales as a whole; one bad module can hurt all', 'Deploys get riskier as the codebase grows'] }, right: { title: 'Microservices', tone: 'neutral', items: ['Independent deploy and scaling per service', 'Teams own services end to end', 'Tech freedom, fault isolation', 'Network calls: latency, partial failure', 'Distributed data, tracing, ops overhead'] } },
        { t: 'hand', tone: 'pink', text: 'Rule of thumb: "monolith first". Boundaries pehle code ke andar (modular monolith) clear karo, phir zarurat padne pe service nikalo. Galat boundary ke saath microservices = distributed monolith, sabse bura dono duniya ka.' },
        { t: 'table', title: 'Should we split? A quick checklist', head: ['Signal', 'Stay monolith', 'Consider splitting'], rows: [
          ['Team size', 'Under ~15 engineers', 'Multiple teams blocking each other'],
          ['Deploys', 'Weekly is fine', 'Need to ship one part many times a day'],
          ['Scaling', 'Uniform load', 'One module needs 50x resources (video encoding)'],
          ['Domain', 'Still changing fast', 'Clear stable bounded contexts'],
          ['Ops maturity', 'No CI/CD, no tracing yet', 'Strong platform and observability'],
        ] },
        { t: 'h', text: 'Drawing service boundaries' },
        { t: 'p', text: "Split by **business capability** (bounded context from Domain-Driven Design): users, catalog, orders, payments, notifications. Each service owns its **own data store**. If two services share a database table, they are coupled in the worst way: schema changes become cross-team negotiations. Signs of a bad split: services that must always deploy together, chatty calls (10 hops per page), or shared tables." },
        { t: 'h', text: 'The API gateway' },
        { t: 'p', text: "Clients should not know about 30 internal services. An **API gateway** is the single front door: it routes requests, and handles the cross-cutting concerns once instead of in every service." },
        { t: 'diagram', kind: 'graph', title: 'Gateway in front of microservices', nodes: [
          { id: 'web', label: 'Web app', x: 8, y: 22 },
          { id: 'mob', label: 'Mobile app', x: 8, y: 78 },
          { id: 'gw', label: 'API Gateway (auth, rate limit, routing, TLS)', x: 40, y: 50, tone: 'violet' },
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
          '**Authentication** (verify JWT once), authorization hooks, **rate limiting**, request size caps.',
          '**TLS termination**, response caching, compression, CORS.',
          '**Aggregation / BFF** (Backend for Frontend): one call returns data composed from several services, tailored for mobile vs web.',
          'Watch out: the gateway must stay thin and highly available. Business logic does not belong there.',
        ] },
        { t: 'h', text: 'How services communicate' },
        { t: 'table', head: ['Style', 'Tech', 'Use for', 'Caveat'], rows: [
          ['Sync request/response', 'REST, gRPC', 'Queries needing an immediate answer', 'Cascading failure, latency adds up'],
          ['Async messaging', 'Kafka, RabbitMQ, SQS', 'Commands and events, long work', 'Eventual consistency, debugging harder'],
          ['Streaming', 'WebSocket, gRPC streams, SSE', 'Real-time updates', 'Connection management'],
        ] },
        { t: 'callout', kind: 'info', title: 'REST vs gRPC', text: "REST/JSON is human-friendly and universal for public APIs. gRPC (HTTP/2 + Protobuf) is compact, strongly typed and fast, a good fit for internal service-to-service calls. GraphQL lets clients ask for exactly the fields they need, useful for varied front-ends." },
        { t: 'h', text: 'Service discovery' },
        { t: 'p', text: "Instances come and go with autoscaling, so IPs are not stable. **Client-side discovery**: the caller asks a registry (Consul, Eureka) and picks an instance. **Server-side discovery**: the caller hits a stable address (a load balancer, or Kubernetes Service/DNS) which routes to healthy pods. In Kubernetes you mostly get the second one for free. A **service mesh** (Istio, Linkerd) moves retries, mTLS, and tracing into sidecar proxies." },
        { t: 'h', text: 'Data consistency across services: the saga pattern' },
        { t: 'p', text: "No cross-service ACID transaction exists (two-phase commit is slow and fragile). A **saga** breaks the business transaction into local transactions, each with a **compensating action** to undo it if a later step fails." },
        { t: 'diagram', kind: 'seq', title: 'Order saga with compensation', actors: ['Order svc', 'Payment svc', 'Inventory svc'], messages: [
          { from: 0, to: 1, text: 'charge(order 77)' },
          { from: 1, to: 0, text: 'payment OK', dashed: true },
          { from: 0, to: 2, text: 'reserve stock' },
          { from: 2, to: 0, text: 'OUT OF STOCK', dashed: true },
          { from: 0, to: 1, text: 'COMPENSATE: refund(order 77)' },
          { from: 1, to: 0, text: 'refunded; mark order CANCELLED', dashed: true },
        ] },
        { t: 'p', text: "Two flavours: **choreography** (services react to each other's events, no central brain, harder to follow) and **orchestration** (a coordinator tells each service what to do, easier to reason about and monitor)." },
        { t: 'quiz', q: 'Two services read and write the same database tables. What is this?', options: ['A good optimisation', 'A distributed monolith smell (tight coupling)', 'A saga', 'Event sourcing'], answer: 1, why: 'Shared tables couple services at the schema level, removing the independence that justified splitting.' },
        { t: 'analogy', title: 'Real life me aise samjho', text: "Monolith ek dhaba hai: ek hi rasoi, ek hi malik, sab kuch ek jagah. Microservices ek food court: har stall alag (pizza, biryani, chai), apna staff aur apni fridge. Food court me ek stall band ho to baaki chalte hain, par ab tumhe reception (gateway), token system (queue) aur hisaab ka tareeka (saga) chahiye." },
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
      id: 'case-url-shortener', title: 'Case Study: URL Shortener', minutes: 20, part: 'Part 4 · Case Studies',
      summary: 'Design bit.ly end to end: estimation, ID generation, schema, redirect flow, caching and analytics.',
      blocks: [
        { t: 'p', text: "The URL shortener is the *hello world* of system design. It looks trivial, but it exercises ID generation, read-heavy caching, database choice, and analytics. We will follow the framework from Lecture 1 exactly." },
        { t: 'h', text: 'Step 1: Requirements' },
        { t: 'cards', items: [
          { icon: '✅', title: 'Functional', text: 'Create a short URL from a long one. Redirect short to long. Optional custom alias and expiry. Basic click analytics.' },
          { icon: '⚙️', title: 'Non-functional', text: 'Very low redirect latency, high availability (a dead link is a broken web page), links unguessable-ish, durable storage.' },
          { icon: '🚫', title: 'Out of scope', text: 'User accounts, link editing, spam detection (mention, then park).' },
        ] },
        { t: 'h', text: 'Step 2: Estimation' },
        { t: 'table', title: 'Back-of-envelope numbers', head: ['Quantity', 'Assumption / math', 'Result'], rows: [
          ['New URLs', '100M per month', '~40 writes/sec average (100M / 2.6M s)'],
          ['Read:write ratio', '100:1 (redirects dominate)', '~4,000 reads/sec average, ~10-20k peak'],
          ['Retention', '5 years', '100M x 12 x 5 = 6 billion URLs'],
          ['Row size', 'short key 7B + long URL ~200B + metadata ~100B', '~300-500 bytes'],
          ['Storage', '6B x 500 B', '~3 TB total. Fits a replicated DB comfortably'],
          ['Cache', 'Hot 20% of daily 350M reads', '~70M x 500 B = 35 GB, fits in Redis'],
          ['Key length', '62^7 = 3.5 trillion combos', '7 characters is plenty for 6B URLs'],
        ] },
        { t: 'callout', kind: 'tip', title: 'Say the conclusion', text: "Writes are tiny (40/s), reads are modest (a few thousand/s) and data is only ~3 TB. So we do not need sharding on day one. A cache plus replicas handles the load. Great way to show you do not over-engineer." },
        { t: 'h', text: 'Step 3: API' },
        { t: 'code', lang: 'http', title: 'Public API', code: `POST /v1/urls
  { "longUrl": "https://example.com/a/very/long/path?x=1", "customAlias": "promo", "expiresAt": "2027-01-01" }
  -> 201 { "shortUrl": "https://sho.rt/aZ3kP9q" }

GET /aZ3kP9q
  -> 302 Found   Location: https://example.com/a/very/long/path?x=1`, notes: [
          { line: 1, text: 'Authenticate with an API key to rate limit creators.' },
          { line: 5, text: 'Redirect is a plain GET on the short path, no /v1 prefix, to keep links short.' },
          { line: 6, text: 'See 301 vs 302 below. This choice affects analytics and caching.' },
        ] },
        { t: 'table', title: '301 vs 302: a classic follow-up', head: ['Code', 'Meaning', 'Browser behaviour', 'Pick when'], rows: [
          ['301 Moved Permanently', 'Target never changes', 'Caches it; later clicks skip your server', 'You want lowest load and do not need every click counted'],
          ['302 Found (or 307)', 'Temporary redirect', 'Asks your server every time', 'You need analytics, expiry or editable targets (usual choice)'],
        ] },
        { t: 'h', text: 'Step 4: Generating the short key' },
        { t: 'p', text: "This is the heart of the problem. Three families of solutions exist. Each has a different failure mode." },
        { t: 'table', head: ['Approach', 'How', 'Pros', 'Cons'], rows: [
          ['Hash the URL', 'md5/sha of long URL, take first 7 base62 chars', 'Same URL gives same key, stateless', 'Collisions, need check and retry; guessable only mildly'],
          ['Random key + check', 'Generate random 7 chars, insert; retry on conflict', 'Unguessable, simple', 'Extra DB round trip; collisions rise as table fills'],
          ['Counter + base62', 'Global unique ID (Snowflake or DB range) encoded in base62', 'No collisions, short', 'Sequential keys are enumerable unless scrambled; ID service needed'],
          ['Key Generation Service (KGS)', 'Pre-generate unused keys in a DB; app servers fetch batches', 'Fast, no collision logic at request time', 'KGS is a component to run and make highly available'],
        ] },
        { t: 'code', lang: 'js', title: 'base62.js - encode a unique integer', code: `const ALPHABET = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';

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
  return [...s].reduce((acc, ch) => acc * 62n + BigInt(ALPHABET.indexOf(ch)), 0n);
}

console.log(toBase62(125));            // '21'  (2*62 + 1)
console.log(toBase62(3521614606207n)); // 7 chars at the top of the range
console.log(fromBase62('21'));`, notes: [
          { line: 1, text: '62 symbols: digits + upper + lower. No + or / so keys are URL-safe.' },
          { line: 4, text: 'BigInt because 62^7 exceeds 2^32 and unique IDs can be 64-bit.' },
          { line: 8, text: 'Remainder gives the least significant digit. Prepend as we go.' },
          { line: 16, text: 'Decode is the reverse, handy for custom aliases and debugging.' },
        ], output: "21\nzzzzzzz\n125n" },
        { t: 'hand', tone: 'amber', text: 'Counter approach me keys sequential hote hain (aZ3kP9q ke baad aZ3kP9r). Agar secrecy chahiye to counter ko bijective scramble karo ya random-KGS lo. Ye point interviewer ko impress karta hai.' },
        { t: 'quiz', q: 'With 7 base62 characters, roughly how many unique keys are possible?', options: ['62 million', '3.5 billion', '3.5 trillion', '62 trillion'], answer: 2, why: '62^7 = about 3.52 x 10^12, i.e. 3.5 trillion, far above the 6 billion we need.' },
        { t: 'h', text: 'Step 5: Data model' },
        { t: 'code', lang: 'sql', title: 'schema.sql', code: `CREATE TABLE urls (
  short_key   VARCHAR(10) PRIMARY KEY,   -- the 7-char code
  long_url    TEXT        NOT NULL,
  user_id     BIGINT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  expires_at  TIMESTAMPTZ
);

-- Optional: dedupe so the same user + same long URL reuses one key
CREATE INDEX idx_urls_user_long ON urls (user_id, md5(long_url));

-- Raw click events go to an append-only store (Kafka -> ClickHouse/BigQuery),
-- NOT into this table.`, notes: [
          { line: 2, text: 'Primary key lookup by short_key is the only hot query: O(1) in KV stores, O(log n) B-tree in SQL.' },
          { line: 6, text: 'Lazy expiry: check on read and delete with a background cleaner.' },
          { line: 10, text: 'Lookups by long URL need an index; hashing keeps the index small.' },
          { line: 12, text: 'Analytics volume is much higher than URL volume; keep it separate.' },
        ] },
        { t: 'p', text: "The access pattern is a pure key-value lookup with no joins. A key-value or wide-column store (DynamoDB, Cassandra) shards naturally on `short_key`. A single Postgres with replicas also works for 3 TB. Both answers are fine if you justify them." },
        { t: 'h', text: 'Step 6: High-level design' },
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
  if (!/^[0-9A-Za-z]{4,10}$/.test(key)) return res.sendStatus(404);   // cheap filter

  let rec = await redis.get('url:' + key);
  if (rec) rec = JSON.parse(rec);
  else {
    rec = await db.findUrl(key);
    if (!rec) {
      await redis.set('url:' + key, JSON.stringify({ missing: true }), 'EX', 60); // negative cache
      return res.sendStatus(404);
    }
    await redis.set('url:' + key, JSON.stringify(rec), 'EX', 3600);
  }
  if (rec.missing || (rec.expiresAt && new Date(rec.expiresAt) < new Date())) return res.sendStatus(404);

  producer.send({ topic: 'clicks', messages: [{ key, value: JSON.stringify({ key, ts: Date.now(), ua: req.get('user-agent') }) }] })
    .catch(() => {});                                  // analytics must never break redirects
  res.redirect(302, rec.longUrl);
});`, notes: [
          { line: 3, text: 'Reject garbage keys before touching cache or DB (blocks cheap scanning).' },
          { line: 9, text: 'Negative caching stops attackers hammering the DB with non-existent keys (cache penetration).' },
          { line: 14, text: 'Expiry is enforced at read time.' },
          { line: 17, text: 'Fire-and-forget: a Kafka hiccup must not slow or fail the redirect.' },
        ] },
        { t: 'h', text: 'Step 7: Deep dive and trade-offs' },
        { t: 'table', title: 'Decisions and what they cost', head: ['Decision', 'Choice', 'Alternative', 'Why / trade-off'], rows: [
          ['Key generation', 'KGS with pre-made base62 keys', 'Hash + collision retry', 'No collision handling on hot path; KGS must be replicated and hand out ranges so a crash wastes keys (acceptable)'],
          ['Storage', 'Sharded KV (DynamoDB/Cassandra) or Postgres + replicas', 'Single MySQL', 'Simple key lookups scale horizontally; losing joins is fine here'],
          ['Redirect code', '302', '301', 'Keeps analytics and expiry correct; costs more traffic'],
          ['Cache', 'Cache-aside, LRU, 1h TTL', 'No cache', '100:1 read ratio makes a cache essential; stale data only matters for deleted links'],
          ['Analytics', 'Async via Kafka', 'Write to DB on each click', 'Keeps redirect p99 low; counts are eventually consistent'],
          ['Abuse', 'Rate limit creators, scan targets, block malicious domains', 'None', 'Shorteners are a favourite phishing tool'],
        ] },
        { t: 'callout', kind: 'interview', title: 'Follow-ups to prepare', text: "How do you handle a viral link (hot key)? Local in-process cache on redirect servers plus CDN caching of 302 for a few seconds. How do you delete expired URLs? A background job scanning an expiry index, or TTL in DynamoDB/Cassandra. Can two users get different keys for the same URL? Yes, by design, unless you dedupe." },
        { t: 'qa', items: [
          { q: 'How do you make sure two servers never give the same key?', a: 'With a KGS, each key is marked used atomically (or handed out in exclusive batches to each app server). With a counter, use a central or range-allocated ID source (ZooKeeper ranges, DB sequence, Snowflake). Add a unique constraint on short_key as the last safety net.' },
          { q: 'What if the KGS dies?', a: 'Run it replicated with a standby. App servers hold a batch of keys in memory, so they survive a short outage. Keys in a lost batch are simply wasted, which is fine given the huge keyspace.' },
          { q: 'Custom aliases?', a: 'Insert with a unique constraint on short_key and return 409 Conflict if taken. Keep them in the same table; reserve a pattern so generated keys never clash (for example generated keys are always 7 chars, custom are 3-6 or contain a dash).' },
        ] },
        { t: 'keypoints', items: [
          'Redirects dominate: 100:1 read ratio, so cache-aside with Redis is the core optimisation.',
          '62^7 = 3.5 trillion; 7 base62 chars cover billions of URLs.',
          'Key generation: KGS or Snowflake + base62 beats hashing with collisions.',
          '302 preserves analytics and expiry; 301 saves load.',
          'Pure key-value access pattern: KV store or sharded SQL by short_key.',
          'Analytics goes through Kafka asynchronously; add negative caching and rate limiting against abuse.',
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
          { icon: '💬', title: 'Functional', text: '1:1 and group chat (up to ~500 members), sent / delivered / read receipts, online presence, offline delivery, media messages, multi-device.' },
          { icon: '⚡', title: 'Non-functional', text: 'Low latency (<200 ms in-region), messages never lost, ordered within a conversation, high availability, end-to-end encryption.' },
          { icon: '🚫', title: 'Out of scope', text: 'Voice/video calls, status stories, payments.' },
        ] },
        { t: 'table', title: 'Estimation', head: ['Quantity', 'Math', 'Result'], rows: [
          ['Users', '500M DAU', 'Each sends ~40 messages/day'],
          ['Messages', '500M x 40', '20 billion per day = ~230k messages/sec avg, ~700k peak'],
          ['Concurrent connections', '~20% online at once', '~100M simultaneous WebSockets'],
          ['Connections per server', '~100k realistic with tuning', '~1,000+ chat servers'],
          ['Message size', '~100 B text plus metadata', '20B x 100 B = ~2 TB/day text. Media separately in object storage'],
          ['Storage 5 years', '2 TB x 365 x 5', '~3.6 PB: needs a sharded, write-optimised store'],
        ] },
        { t: 'h', text: 'Transport: how does the server push?' },
        { t: 'table', head: ['Technique', 'How', 'Verdict'], rows: [
          ['Short polling', 'Client asks every few seconds', 'Wasteful, high latency'],
          ['Long polling', 'Request hangs until message arrives', 'Works everywhere, but each message costs a new request'],
          ['Server-Sent Events', 'Server to client stream over HTTP', 'One-way only; fine for notifications'],
          ['WebSocket', 'Persistent full-duplex TCP connection', 'Best fit for chat: low latency, bidirectional'],
        ] },
        { t: 'hand', tone: 'violet', text: 'WebSocket ek baar handshake (HTTP Upgrade) ke baad khula pipe ban jata hai. Dono taraf se kabhi bhi message bhej sakte ho. Isliye chat servers stateful hote hain: unhe pata hona chahiye kaun kis connection pe hai.' },
        { t: 'h', text: 'High-level architecture' },
        { t: 'diagram', kind: 'graph', title: 'Chat architecture', nodes: [
          { id: 'ua', label: 'User A phone', x: 6, y: 22 },
          { id: 'ub', label: 'User B phone', x: 6, y: 78 },
          { id: 'ws1', label: 'Chat server 1 (WebSocket)', x: 34, y: 22, tone: 'violet' },
          { id: 'ws2', label: 'Chat server 2 (WebSocket)', x: 34, y: 78, tone: 'violet' },
          { id: 'sess', label: 'Session store: user to server', x: 62, y: 50, tone: 'amber' },
          { id: 'mq', label: 'Message bus (Kafka)', x: 62, y: 8, tone: 'pink' },
          { id: 'store', label: 'Message store (Cassandra/HBase)', x: 90, y: 22, tone: 'green' },
          { id: 'push', label: 'Push service (FCM/APNs)', x: 90, y: 78, tone: 'cyan' },
          { id: 'api', label: 'HTTP API: login, groups, media', x: 62, y: 92, tone: 'gray' },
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
          '**Message store**: write-heavy, time-ordered, partitioned by conversation. Cassandra/HBase fit. WhatsApp itself famously started on Erlang with Mnesia/FreeBSD, but the design principle is the same.',
          '**Push gateway** (FCM for Android, APNs for iOS) wakes offline devices.',
          '**HTTP service tier** (stateless) for login, profile, group management, media pre-signed URLs.',
        ] },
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
        { t: 'p', text: "Clients attach a **client-generated message ID** (UUID) so a resend after a flaky network is deduplicated (idempotency again). For ordering, use a **per-conversation sequence number** assigned by the server, or a time-sortable ID like Snowflake, and have the client sort by it. Do not trust device clocks. Global ordering is unnecessary; ordering *within a chat* is what users see." },
        { t: 'code', lang: 'js', title: 'chat-server.js - WebSocket routing (simplified)', code: `import { WebSocketServer } from 'ws';
const wss = new WebSocketServer({ port: 8080 });
const local = new Map();                       // userId -> ws on THIS server

wss.on('connection', async (ws, req) => {
  const userId = await authenticate(req);      // validate token during handshake
  local.set(userId, ws);
  await redis.set('route:' + userId, SERVER_ID, 'EX', 60);

  const hb = setInterval(() => redis.expire('route:' + userId, 60), 20000);  // heartbeat

  ws.on('message', async (raw) => {
    const m = JSON.parse(raw);                 // { id, to, text }
    const seq = await redis.incr('seq:' + [userId, m.to].sort().join(':'));
    const msg = { ...m, from: userId, seq, ts: Date.now() };
    await store.insertIfAbsent(msg);           // dedupe on m.id
    ws.send(JSON.stringify({ type: 'ack', id: m.id, seq }));

    const target = await redis.get('route:' + m.to);
    if (target === SERVER_ID) local.get(m.to)?.send(JSON.stringify(msg));
    else if (target) await bus.publish('server:' + target, msg);   // forward to the right server
    else await pushNotification(m.to, msg);                        // offline: FCM/APNs
  });

  ws.on('close', () => {
    clearInterval(hb);
    local.delete(userId);
    redis.del('route:' + userId);
  });
});`, notes: [
          { line: 6, text: 'Authenticate once on connect; do not re-send credentials per message.' },
          { line: 8, text: 'TTL means a crashed server\'s stale routes disappear on their own.' },
          { line: 10, text: 'Heartbeat refreshes the route while the socket is alive.' },
          { line: 14, text: 'Per-conversation counter gives a strict order within the chat.' },
          { line: 17, text: 'Persist BEFORE acking the sender, so a single tick means the message is safe.' },
          { line: 21, text: 'Different server holds Bob: forward via the bus (or direct RPC).' },
          { line: 22, text: 'Offline path: message already stored; push wakes the device, which then syncs.' },
        ] },
        { t: 'callout', kind: 'mistake', title: 'Do not forget reconnect sync', text: "Phones lose connectivity constantly. On reconnect the client sends its last known sequence number per chat and the server returns everything newer. Your design must be pull-to-catch-up, not push-only." },
        { t: 'quiz', q: 'Bob is offline when Alice sends a message. What should the server do?', options: ['Drop it and tell Alice', 'Persist it, send a push notification, deliver on reconnect', 'Keep it only in the chat server memory', 'Retry WebSocket forever'], answer: 1, why: 'Messages must be stored durably first; the push notification is only a nudge, and the client syncs unseen messages when it reconnects.' },
        { t: 'h', text: 'Groups, presence and media' },
        { t: 'table', head: ['Feature', 'Approach', 'Note'], rows: [
          ['Small groups (<500)', 'Fan-out on write: server copies the message to each member\'s inbox/route', 'Simple and fast to read; cost grows with members'],
          ['Large channels', 'Store once, members pull by sequence number', 'Avoids millions of copies (Telegram channels style)'],
          ['Presence (online/last seen)', 'Heartbeat every N sec updates Redis with TTL; publish changes only to friends who are viewing', 'Do not broadcast every flap, it creates huge fan-out'],
          ['Typing indicator', 'Ephemeral event, not stored, not retried', 'Lossy is fine'],
          ['Media', 'Client uploads to S3 via pre-signed URL; message carries the URL + thumbnail', 'Keeps chat servers light; encrypt the blob, share the key in the message'],
          ['End-to-end encryption', 'Signal protocol, keys on devices; servers see ciphertext', 'Server cannot search or moderate content, a deliberate trade-off'],
        ] },
        { t: 'h', text: 'Data model' },
        { t: 'code', lang: 'sql', title: 'messages (Cassandra-style CQL)', code: `CREATE TABLE messages (
  conversation_id  uuid,
  seq              bigint,
  message_id       uuid,
  sender_id        bigint,
  body             blob,           -- ciphertext
  sent_at          timestamp,
  PRIMARY KEY ((conversation_id), seq)
) WITH CLUSTERING ORDER BY (seq DESC);

-- Query: SELECT * FROM messages WHERE conversation_id = ? AND seq < ? LIMIT 50;
-- Partition = one conversation, so "load last 50" reads from one node, sequentially.`, notes: [
          { line: 8, text: 'Partition key = conversation; clustering key = seq sorts messages inside the partition.' },
          { line: 9, text: 'Newest first, so loading the latest page is a cheap sequential read.' },
          { line: 11, text: 'Very large conversations can create giant partitions; bucket by month: ((conversation_id, bucket), seq).' },
        ] },
        { t: 'h', text: 'Trade-offs summary' },
        { t: 'table', head: ['Decision', 'Choice', 'Cost'], rows: [
          ['Connection', 'WebSocket', 'Stateful servers; need route registry and graceful draining on deploy'],
          ['Delivery', 'At-least-once + client dedupe by messageId', 'Duplicates possible but invisible'],
          ['Ordering', 'Per-conversation seq', 'Single sequencer per chat (partition leader); fine since a chat is small'],
          ['Storage', 'Wide-column, partitioned by conversation', 'No cross-chat joins; search needs a separate index (and conflicts with E2EE)'],
          ['Group fan-out', 'Write fan-out for small, pull for large', 'Two code paths to maintain'],
          ['Consistency', 'Availability over strict consistency (AP)', 'A message may reach a device a bit later but never gets lost'],
        ] },
        { t: 'qa', items: [
          { q: 'How do you scale to 100M concurrent connections?', a: 'Shard users across thousands of chat servers (consistent hashing or a registry). Each server handles ~100k sockets using async IO and tuned OS limits. A load balancer or gateway routes new connections. Servers are otherwise stateless apart from the connection map in memory and Redis.' },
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
      id: 'case-news-feed-notifications', title: 'Case Study: News Feed and Notification System', minutes: 22, part: 'Part 4 · Case Studies',
      summary: 'Fan-out on write vs read for a social feed, the celebrity problem, then a multi-channel notification pipeline.',
      blocks: [
        { t: 'p', text: "Two problems in one lecture because they are close cousins: both are about **fan-out**. A user action (a post, an order shipped) must reach many people or many channels reliably and quickly. First the Instagram/Twitter-style feed, then a notification system that delivers push, SMS and email." },
        { t: 'h', text: 'Part A: News feed' },
        { t: 'cards', items: [
          { icon: '📝', title: 'Functional', text: 'Publish a post (text/media). Follow users. See a ranked or reverse-chronological feed of people you follow, with pagination.' },
          { icon: '🎯', title: 'Non-functional', text: 'Feed loads in <300 ms, new posts show within a few seconds, highly available, eventual consistency acceptable.' },
          { icon: '🔢', title: 'Scale', text: '300M DAU, 2 posts/day, feed opened 10x/day, average 200 follows. Reads: ~35k/s avg. Writes: ~7k/s avg. Heavily read-skewed.' },
        ] },
        { t: 'h3', text: 'The core question: fan-out on write or read?' },
        { t: 'compare', left: { title: 'Fan-out on write (push)', tone: 'good', items: ['On post, copy post ID into every follower\'s precomputed feed list (Redis list)', 'Feed read = one fast lookup', 'Write is expensive for users with many followers', 'Wastes work for inactive followers'] }, right: { title: 'Fan-out on read (pull)', tone: 'neutral', items: ['Store the post once', 'On feed open, fetch recent posts of all followees and merge', 'Write is cheap', 'Read is slow and heavy: 200 queries merged per open'] } },
        { t: 'hand', tone: 'pink', text: 'Celebrity problem: Virat Kohli ke 250M followers hain. Ek post = 250M writes. Push model yahan toast. Isliye hybrid chahiye.' },
        { t: 'table', title: 'The hybrid approach most real systems use', head: ['User type', 'Strategy', 'Why'], rows: [
          ['Normal users (<~10k followers)', 'Push: fan-out to followers\' feed caches via workers', 'Cheap and feeds are instant'],
          ['Celebrities (many followers)', 'Pull: not pre-pushed; fetched at read time', 'Avoids millions of writes per post'],
          ['Inactive users', 'Skip fan-out; build feed on demand at next login', 'Saves memory and writes'],
          ['Read time', 'Merge precomputed feed + recent posts of followed celebrities', 'Bounded extra work: users follow few celebrities'],
        ] },
        { t: 'diagram', kind: 'graph', title: 'News feed architecture', nodes: [
          { id: 'cli', label: 'Clients', x: 6, y: 50 },
          { id: 'post', label: 'Post service', x: 28, y: 18, tone: 'green' },
          { id: 'feed', label: 'Feed service', x: 28, y: 82, tone: 'green' },
          { id: 'pdb', label: 'Post DB (sharded by post id)', x: 54, y: 8, tone: 'cyan' },
          { id: 'q', label: 'Fan-out queue', x: 54, y: 32, tone: 'pink' },
          { id: 'fw', label: 'Fan-out workers', x: 80, y: 32, tone: 'pink' },
          { id: 'gdb', label: 'Social graph (followers)', x: 80, y: 8, tone: 'cyan' },
          { id: 'fc', label: 'Feed cache: Redis list per user', x: 80, y: 62, tone: 'amber' },
          { id: 'rank', label: 'Ranking + hydration', x: 54, y: 82, tone: 'violet' },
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
        { t: 'code', lang: 'js', title: 'fanout-worker.js', code: `const CELEB_THRESHOLD = 10_000;
const FEED_LIMIT = 800;                       // keep only the newest post IDs per user

async function onPostCreated({ postId, authorId, ts }) {
  const count = await graph.followerCount(authorId);
  if (count > CELEB_THRESHOLD) return;        // celebrity: pulled at read time

  let cursor = null;
  do {
    const { followers, next } = await graph.followersPage(authorId, cursor, 1000);
    const pipe = redis.pipeline();
    for (const f of followers) {
      pipe.zadd('feed:' + f, ts, postId);     // sorted set scored by time
      pipe.zremrangebyrank('feed:' + f, 0, -(FEED_LIMIT + 1));  // trim old
    }
    await pipe.exec();
    cursor = next;
  } while (cursor);
}

async function getFeed(userId, beforeTs = Date.now(), limit = 20) {
  const ids = await redis.zrevrangebyscore('feed:' + userId, '(' + beforeTs, '-inf', 'LIMIT', 0, limit);
  const celebIds = await graph.celebritiesFollowedBy(userId);
  const celebPosts = await posts.recentByAuthors(celebIds, beforeTs, limit);
  const merged = mergeByTimeDesc(ids, celebPosts).slice(0, limit);
  return hydrate(merged);                      // fetch post body, author, like counts
}`, notes: [
          { line: 6, text: 'The hybrid switch: skip fan-out for accounts with huge audiences.' },
          { line: 10, text: 'Page through followers in batches so one giant user does not block a worker.' },
          { line: 14, text: 'A Redis sorted set keeps posts ordered by timestamp.' },
          { line: 15, text: 'Cap each feed so memory is bounded; older items come from the DB if the user scrolls far.' },
          { line: 22, text: 'Cursor by timestamp (not OFFSET) so pagination stays stable as new posts arrive.' },
          { line: 24, text: 'Pull in celebrity posts at read time and merge.' },
          { line: 26, text: 'Cache stores IDs only. Hydration fetches full objects from post cache, which keeps feed memory small.' },
        ] },
        { t: 'diagram', kind: 'seq', title: 'Publish and read flow', actors: ['Author', 'Post svc', 'Queue', 'Fan-out worker', 'Feed cache', 'Reader'], messages: [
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
          ['Ranking', 'Chronological or ML-ranked top candidates (~500) scored at read', 'Latency budget; precompute features'],
          ['Media', 'Object storage + CDN', 'Cost, cache invalidation on delete'],
          ['Consistency', 'Eventual (post appears within seconds)', 'Delete/unfollow can lag; filter at read time'],
        ] },
        { t: 'h', text: 'Part B: Notification system' },
        { t: 'p', text: "Notifications are the sibling problem: an event (order shipped, friend request, OTP) must reach users via **push** (FCM/APNs), **SMS**, **email** and in-app, respecting preferences, without spamming or losing critical messages. Requirements: soft real-time, at-least-once for important ones, rate limits per user, user opt-out, templates, and analytics." },
        { t: 'diagram', kind: 'graph', title: 'Notification pipeline', nodes: [
          { id: 'src', label: 'Services emit events (order, social, OTP)', x: 10, y: 14, tone: 'gray' },
          { id: 'api', label: 'Notification API', x: 10, y: 50, tone: 'violet' },
          { id: 'rules', label: 'Prefs, dedupe, rate limit, templates', x: 36, y: 50, tone: 'amber' },
          { id: 'qp', label: 'Push queue', x: 64, y: 14, tone: 'pink' },
          { id: 'qs', label: 'SMS queue', x: 64, y: 50, tone: 'pink' },
          { id: 'qe', label: 'Email queue', x: 64, y: 86, tone: 'pink' },
          { id: 'fcm', label: 'FCM / APNs', x: 90, y: 14, tone: 'cyan' },
          { id: 'sms', label: 'SMS gateway (Twilio etc.)', x: 90, y: 50, tone: 'cyan' },
          { id: 'mail', label: 'Email (SES/SendGrid)', x: 90, y: 86, tone: 'cyan' },
          { id: 'log', label: 'Delivery log + retries + DLQ', x: 36, y: 86, tone: 'green' },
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
          '**Device tokens** stored per user; remove tokens that providers report as invalid.',
          '**Batching and rate limits** per user (max N marketing notifications per day) using the token bucket from the reliability lecture.',
        ] },
        { t: 'code', lang: 'js', title: 'notify-worker.js', code: `async function handle(job) {
  const { eventId, userId, channel, template, data, priority } = job;

  // 1. Dedupe: SET NX returns null if the key already exists
  const first = await redis.set('sent:' + eventId + ':' + channel + ':' + userId, 1, 'EX', 86400, 'NX');
  if (!first) return;

  // 2. Respect preferences and rate limits (skip for critical priority)
  const prefs = await prefsDb.get(userId);
  if (priority !== 'critical') {
    if (!prefs[channel] || inQuietHours(prefs)) return;
    if (!(await allow(userId + ':' + channel, 5, 0.001))) return;
  }

  // 3. Render and send; throw on failure so the queue retries with backoff
  const body = render(template, data, prefs.locale);
  await providers[channel].send(userId, body);
  await deliveryLog.insert({ eventId, userId, channel, status: 'SENT', at: new Date() });
}`, notes: [
          { line: 4, text: 'Atomic SET NX EX is a cheap dedupe gate. Retries and duplicate events become harmless.' },
          { line: 10, text: 'Critical messages (OTP, fraud alerts) bypass opt-out and quiet hours by policy.' },
          { line: 11, text: 'Reuses the Redis token bucket, here limiting marketing per user.' },
          { line: 16, text: 'Throwing hands control back to the queue so retry and DLQ policy apply.' },
        ] },
        { t: 'callout', kind: 'interview', title: 'Follow-ups', text: "How do you ensure an OTP arrives in seconds? Dedicated high-priority queue and workers, multiple providers with failover. How do you avoid sending a notification twice? Idempotency key plus at-least-once queue. How do you schedule a reminder for next Friday? A delayed job store (sorted set by due time, or a scheduler service) feeding the queue." },
        { t: 'qa', items: [
          { q: 'Push vs pull feed: which is better?', a: 'Neither alone. Push gives fast reads but huge write amplification for popular accounts. Pull is cheap to write but slow to read. The practical answer is a hybrid: push for normal users, pull for celebrities, and skip inactive users.' },
          { q: 'How do you rank a feed?', a: 'Generate a few hundred candidates (from the precomputed feed plus celebrity pull and recommendations), compute features (recency, affinity, engagement), score with a lightweight ML model, apply diversity rules and return the top page.' },
          { q: 'How do you handle unfollow or delete?', a: 'Accept eventual consistency: filter at read time against the follow graph and post tombstones, and let fan-out workers lazily clean cached entries.' },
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
  ],
};
