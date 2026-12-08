export default {
  id: 'mongodb', title: 'MongoDB', icon: 'mongodb', color: '#22c55e', desc: 'Document database, aggregation and schema design.', level: 'Beginner to Intermediate',
  lectures: [
    // ───────────────────────── 1
    {
      id: 'what-is-a-document-database', title: 'What is a document database?', minutes: 15, part: 'Part 1 · Foundations',
      summary: 'Databases from zero, tables versus documents, BSON, `_id`, and the small shop we will use in every lecture.',
      blocks: [
        { t: 'h', text: 'First, why do we need a database at all?' },
        { t: 'p', text: 'You know how to keep data in JavaScript: variables, arrays and objects. The problem is that they live in **memory**. Restart your Node server and every user, order and message is gone.' },
        { t: 'p', text: 'A **database** is a separate program whose only job is to store data on disk, find it again quickly, and keep it correct while many users read and write at the same time. Your app sends it requests such as "save this order" or "give me all books under 500 rupees". A request that asks for data is called a **query**.' },
        { t: 'diagram', kind: 'flow', title: 'Where the database sits', direction: 'row', steps: [
          { label: 'Browser', sub: 'the user clicks', tone: 'violet' },
          { label: 'Your Node app', sub: 'the rules', tone: 'cyan' },
          { label: 'Database server', sub: 'MongoDB', tone: 'green' },
          { label: 'Disk', sub: 'survives restarts', tone: 'gray' },
        ], edges: ['HTTP', 'query', 'read/write'] },
        { t: 'h', text: 'The classic way: tables' },
        { t: 'p', text: 'Most databases you hear about (PostgreSQL, MySQL) are **relational**. They store data in **tables**. A table looks like a spreadsheet: fixed **columns** (name, price) and one **row** per thing. You talk to them in a language called **SQL**. You do not need to know SQL for this course.' },
        { t: 'p', text: 'Suppose Asha orders one keyboard and two copies of a book. A table cell holds one simple value, so a relational design splits that single order across several tables:' },
        { t: 'table', title: 'orders (one row per order)', head: ['order_id', 'customer_id', 'total'], rows: [
          ['o1', 'c1', '4599'],
        ] },
        { t: 'table', title: 'order_items (one row per product in an order)', head: ['order_id', 'product', 'price', 'qty'], rows: [
          ['o1', 'Mechanical Keyboard', '3499', '1'],
          ['o1', 'Clean Code', '550', '2'],
        ] },
        { t: 'p', text: 'To show the order on screen, the database has to stitch these rows back together by matching `order_id`. That stitching is called a **join**.' },
        { t: 'h', text: 'The document way' },
        { t: 'p', text: 'A **document database** stores each thing as one **document**: a structure that looks like a JavaScript object. Objects can contain arrays and other objects, so the whole order fits in one place.' },
        { t: 'code', lang: 'js', title: 'one order, one document', code: `{
  _id: 'o1',
  customerId: 'c1',
  status: 'delivered',
  total: 4599,
  items: [
    { productId: 'p1', name: 'Mechanical Keyboard',
      price: 3499, qty: 1 },
    { productId: 'p3', name: 'Clean Code', price: 550, qty: 2 }
  ]
}`, notes: [
          { line: 2, text: '`_id` is the unique name of this document. Every document has one' },
          { line: 3, text: 'Not the customer itself, just their id. We will call this a reference' },
          { line: 6, text: 'An array of objects inside the document. We call this embedding' },
          { line: 7, text: 'Name and price are copied in, so the order still shows what was paid' },
        ] },
        { t: 'hand', text: 'This one order shows both ways of linking data. `customerId` is only a label: to read the customer you go to `customers`. The `items` are the real details, written right inside the order. Most design choices later come down to picking one of these two.' },
        { t: 'p', text: '**MongoDB** is the most widely used document database. The shape you save is very close to the shape your JavaScript code already uses, which is a big part of why web developers like it.' },
        { t: 'analogy', title: 'Filing cabinet', text: 'A relational database is like an office that files the order form, the item list and the customer card in three different drawers, and collects them when asked. A document database staples the order form and its item list together in one folder. Reading the folder is quick. But if the same fact is photocopied into many folders, changing it means visiting every copy.' },
        { t: 'h', text: 'The words you need' },
        { t: 'table', title: 'MongoDB vocabulary next to the table world', head: ['MongoDB', 'Relational idea', 'Meaning'], rows: [
          ['Database', 'Database', 'A container for related collections, such as `shop`'],
          ['Collection', 'Table', 'A group of documents, such as `products`'],
          ['Document', 'Row', 'One record: one product, one order'],
          ['Field', 'Column', 'One name and value pair, such as `price: 550`'],
          ['`_id`', 'Primary key', 'Unique identifier of a document'],
          ['Embedded document', 'Joined row', 'An object stored inside another document'],
        ] },
        { t: 'diagram', kind: 'tree', title: 'How the pieces nest', root: { label: 'Server', sub: 'mongod', tone: 'violet', children: [
          { label: 'shop', sub: 'database', tone: 'cyan', children: [
            { label: 'products', sub: 'collection', tone: 'green' },
            { label: 'customers', sub: 'collection', tone: 'green' },
            { label: 'orders', sub: 'collection', tone: 'green' },
          ] },
        ] } },
        { t: 'p', text: 'The server program itself is called **mongod** (the "d" stands for daemon, a program that runs in the background).' },
        { t: 'h', text: 'Flexible schema' },
        { t: 'p', text: 'A **schema** is the description of what your data looks like: which fields exist and what type each one is. A table forces every row to have the same columns. A MongoDB collection does not, by default. A book can have an `author`, a T-shirt can have `sizes`, and a keyboard can have `specs`.' },
        { t: 'code', lang: 'js', title: 'two documents, same collection', code: `{ _id: 'p3', name: 'Clean Code', category: 'books',
  price: 550, author: 'Robert C. Martin' }

{ _id: 'p4', name: 'Cotton T-Shirt', category: 'clothing',
  price: 399, sizes: ['S', 'M', 'L'] }`, notes: [
          { line: 2, text: 'Only books carry an author' },
          { line: 5, text: 'Only clothing carries sizes. No empty columns are needed' },
        ] },
        { t: 'callout', kind: 'warn', title: 'Flexible does not mean no design', text: 'If one part of your code writes `price` and another writes `Price` or the string `"550"`, MongoDB will happily store all three, and your queries will silently miss documents. You still design a schema. You can also make the database enforce it, which we do in the data modelling lecture.' },
        { t: 'h', text: 'JSON on the outside, BSON inside' },
        { t: 'p', text: '**JSON** is the text format for objects that you may know from web APIs. It has only a few types: string, number, boolean, null, array and object. MongoDB stores documents in **BSON** (binary JSON), a compact binary form with more types.' },
        { t: 'hand', text: 'You never type BSON by hand. You write what looks like a JavaScript object, and the tools pack it into BSON on the way in and unpack it on the way out. It matters because types survive the trip: a date stays a date, not a piece of text.' },
        { t: 'table', title: 'BSON types you will actually meet', head: ['Type', 'Written in the shell', 'Use it for'], rows: [
          ['String', "`'Pune'`", 'Text'],
          ['Int32 / Long', '`25`, `Long(\'9000000000\')`', 'Counts, whole numbers'],
          ['Double', '`4.5`', 'Ratings, measurements'],
          ['Decimal128', "`Decimal128('19.99')`", 'Money with fractions'],
          ['Boolean', '`true`', 'Yes or no'],
          ['Date', "`ISODate('2026-09-05')`", 'Points in time'],
          ['ObjectId', '`ObjectId()`', 'Auto-generated ids'],
          ['Array / Object', '`[ ]`, `{ }`', 'Lists and nested data'],
          ['Null', '`null`', 'Deliberately empty'],
        ] },
        { t: 'callout', kind: 'mistake', title: 'Dates and money', text: 'Store dates as real `Date` values, not strings like `"05/09/2026"`, or sorting and range queries break. Never rely on ordinary decimal numbers for money: in JavaScript `0.1 + 0.2` is `0.30000000000000004`. Use `Decimal128`, or whole numbers of the smallest unit (paise). Our sample shop uses whole rupees to stay readable.' },
        { t: 'h', text: 'The `_id` field and ObjectId' },
        { t: 'p', text: 'Every document needs an `_id` that is unique within its collection, and it cannot be changed later. If you do not supply one, it is created for you as an **ObjectId**: a 12-byte value usually shown as 24 hexadecimal characters.' },
        { t: 'diagram', kind: 'cells', title: 'Inside an ObjectId (12 bytes)', rows: [
          { label: 'part', cells: ['time (4)', 'random (5)', 'counter (3)'] },
          { label: 'role', cells: ['creation second', 'per process', 'goes up by 1'] },
        ], caption: 'Because it starts with the time, ids sort roughly by creation order, and no central counter is needed.' },
        { t: 'p', text: 'In this course we choose short ids such as `p1`, `c1` and `o1` so that the outputs are easy to follow. In real apps the default ObjectId is a good choice.' },
        { t: 'h', text: 'Limits worth knowing' },
        { t: 'list', items: [
          'One document can be at most **16 MB**.',
          'Documents can be nested at most **100 levels** deep (you should rarely pass three or four).',
          'A single write to a single document is **atomic**: it happens completely or not at all. No one sees a half-updated document.',
        ] },
        { t: 'h', text: 'When is MongoDB a good fit?' },
        { t: 'compare', left: { title: 'Usually a good fit', tone: 'good', items: ['Data is naturally nested (orders, profiles, posts)', 'Items of one kind have different fields (product catalogue)', 'You mostly read and write whole objects', 'You expect to spread data over several servers'] }, right: { title: 'Think twice', tone: 'neutral', items: ['Many entities linked in many directions', 'Ad hoc reports that join lots of data', 'Strict multi-record rules on most writes (core banking ledger)', 'Your team already runs a relational database well'] } },
        { t: 'hand', text: 'Neither side is "better". Good engineers pick by looking at how the data will be read and written.' },
        { t: 'h', text: 'Our running example: a small online shop' },
        { t: 'p', text: 'Every lecture uses the same database, `shop`, with three collections. Learn the shape once and you can focus on the new idea each time.' },
        { t: 'diagram', kind: 'graph', title: 'The shop database', caption: 'An order stores the id of its customer and copies of the products bought.', nodes: [
          { id: 'c', label: 'customers', x: 14, y: 50, tone: 'violet' },
          { id: 'o', label: 'orders', x: 50, y: 50, tone: 'amber' },
          { id: 'p', label: 'products', x: 86, y: 50, tone: 'green' },
        ], edges: [{ from: 'o', to: 'c', label: 'customerId', directed: true }, { from: 'o', to: 'p', label: 'productId', directed: true }] },
        { t: 'table', title: 'What is inside', head: ['Collection', 'Documents', 'Main fields'], rows: [
          ['`products`', 'p1 to p6', '`name, category, price, stock, rating, tags`'],
          ['`customers`', 'c1 to c3', '`name, email, city, joinedAt`'],
          ['`orders`', 'o1 to o6', '`customerId, status, createdAt, total, items`'],
        ] },
        { t: 'h', text: 'One order, two ways to read it' },
        { t: 'p', text: 'The difference is clearest when the app opens the order page for o1. Count the work each design does.' },
        { t: 'compare', left: { title: 'Tables', tone: 'neutral', items: ['Find the row in orders', 'Find matching rows in order_items', 'Join them into one result', 'Your code groups rows back into an object'] }, right: { title: 'Documents', tone: 'neutral', items: ['Find one document in orders by its _id', 'It already holds the items array', 'Your code receives a ready object'] } },
        { t: 'p', text: 'Now flip the question: "which customers ever bought Clean Code?" The table design answers it naturally, because each item is its own row. The document design can answer it too, by looking inside the arrays, but to keep it fast you must plan an index (a lookup structure, explained in the indexes lecture). Every design makes some questions easy and others harder.' },
        { t: 'h', text: 'Naming rules and habits' },
        { t: 'table', title: 'Conventions used by most teams', head: ['Thing', 'Convention', 'Example'], rows: [
          ['Database', 'short, lowercase', '`shop`'],
          ['Collection', 'lowercase plural', '`orders`, `products`'],
          ['Field', 'camelCase', '`createdAt`, `customerId`'],
          ['Reference field', 'name of the target plus Id', '`productId`'],
        ] },
        { t: 'callout', kind: 'tip', text: 'Names are case sensitive: `Orders` and `orders` are two different collections. Field names are stored inside every document, so be clear but do not write essays. Avoid names that start with `$` or contain a dot, because both have a special meaning in queries.' },
        { t: 'h', text: 'Three myths to drop on day one' },
        { t: 'cards', items: [
          { title: '"NoSQL means no relationships"', text: 'Data is almost always related. You choose whether to store the related data inside, or point to it.' },
          { title: '"MongoDB has no transactions"', text: 'It has had transactions (several changes that succeed or fail together) across documents since version 4.0. Old blog posts are out of date.' },
          { title: '"Documents are always faster"', text: 'Speed depends on the queries, the design and the indexes, not on the label of the database.' },
        ] },
        { t: 'p', text: '**NoSQL** is the umbrella name for databases that are not organised primarily around SQL tables. It includes document stores (MongoDB), key-value stores (Redis), wide-column stores (Cassandra) and graph databases (Neo4j). They solve different problems.' },
        { t: 'quiz', q: 'In MongoDB, what is the closest match for a relational table?', options: ['Database', 'Collection', 'Document', 'Field'], answer: 1, why: 'A collection groups documents, the way a table groups rows. A document matches a row and a field matches a column.' },
        { t: 'quiz', q: 'Two documents in one collection have different fields. What happens by default?', options: ['The second insert is rejected', 'The missing fields are filled with null', 'Both are stored as they are', 'A new collection is created'], answer: 2, why: 'Collections do not force a fixed set of fields unless you add schema validation.' },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Design one document for a blog post with its author, tags and comments. Mark each part as embedded or referenced and say why. Correct result: tags are embedded, the author is an id plus a copied display name, and comments are not an ever-growing array inside the post.' },
        { t: 'qa', title: 'Interview warm-up', items: [
          { q: 'What is a document database?', a: 'A database that stores records as self-contained, JSON-like documents which can hold nested objects and arrays, grouped into collections, instead of rows in fixed tables.' },
          { q: 'What is the difference between JSON and BSON?', a: 'JSON is a text format with few types. BSON is the binary format MongoDB stores and sends. It adds types such as Date, ObjectId, Decimal128 and distinct integer types, and records lengths so the server can skip over fields quickly.' },
          { q: 'Is MongoDB schemaless?', a: 'Better to say it has a flexible schema. The server does not require one by default, but the application always assumes one, and you can enforce it with schema validation.' },
        ] },
        { t: 'keypoints', items: [
          'A database keeps data safely on disk and answers queries from many users.',
          'Hierarchy: server, database, collection, document, field.',
          'Documents are JSON-like objects stored as BSON, with a unique `_id` and a 16 MB limit.',
          'Collections are flexible, but you still design a schema on purpose.',
          'Our example is a `shop` database with `products`, `customers` and `orders`.',
        ] },
      ],
    },
    // ───────────────────────── 2
    {
      id: 'setup-and-tools', title: 'Setup: Atlas, local server, mongosh and Compass', minutes: 16, part: 'Part 1 · Foundations',
      summary: 'Get a running MongoDB, learn the connection string, meet the shell and the GUI, and load the sample shop.',
      blocks: [
        { t: 'h', text: 'Four pieces, four jobs' },
        { t: 'p', text: 'Beginners often mix up the names, so settle them first. There is one **server** that holds the data and several **clients** that talk to it.' },
        { t: 'table', title: 'Who is who', head: ['Name', 'What it is', 'You use it to'], rows: [
          ['`mongod`', 'The database server', 'Store and serve data'],
          ['`mongosh`', 'Command-line shell', 'Type commands in JavaScript'],
          ['Compass', 'Desktop app with a GUI', 'Browse data by clicking'],
          ['Driver', 'A library, such as `mongodb` on npm', 'Talk to the server from code'],
          ['Atlas', 'MongoDB hosted in the cloud', 'Run a server without installing one'],
        ] },
        { t: 'diagram', kind: 'graph', title: 'Every client speaks to the same server', nodes: [
          { id: 'sh', label: 'mongosh', x: 14, y: 14, tone: 'violet' },
          { id: 'co', label: 'Compass', x: 14, y: 50, tone: 'cyan' },
          { id: 'no', label: 'Node app', x: 14, y: 86, tone: 'pink' },
          { id: 'db', label: 'mongod :27017', x: 78, y: 50, tone: 'green' },
        ], edges: [{ from: 'sh', to: 'db', directed: true }, { from: 'co', to: 'db', directed: true }, { from: 'no', to: 'db', directed: true }] },
        { t: 'p', text: 'The `:27017` is the **port**, the numbered door on a machine where MongoDB listens by default.' },
        { t: 'h', text: 'Option A: Atlas (nothing to install on your machine except the shell)' },
        { t: 'p', text: 'Atlas has a free cluster with 512 MB of storage, which is plenty for learning. A **cluster** is a group of database servers working together.' },
        { t: 'steps', items: [
          { title: 'Create an account', text: 'Sign up on the MongoDB Atlas website and create a project.' },
          { title: 'Create a free cluster', text: 'Choose the Free option and a region close to you.' },
          { title: 'Create a database user', text: 'This is a username and password for the database itself. It is different from your Atlas website login. Use a strong generated password.' },
          { title: 'Allow your IP address', text: 'Atlas blocks all connections until you add your address to the **IP access list**. Add your current IP.' },
          { title: 'Copy the connection string', text: 'Press Connect, pick Shell or Drivers, and copy the string that begins with `mongodb+srv://`.' },
        ] },
        { t: 'hand', text: 'Two logins confuse almost everyone. Your Atlas website account lets **you** manage the cluster. The database user is what your **code** and the shell sign in with. Only the second one goes into the connection string.' },
        { t: 'callout', kind: 'warn', title: 'Avoid 0.0.0.0/0', text: 'Adding `0.0.0.0/0` to the access list means "anyone on the internet may try to connect". It is tempting when your IP keeps changing. Then only your password protects the data. Never do this for a real project.' },
        { t: 'h', text: 'Option B: run it on your own machine' },
        { t: 'p', text: 'The free self-managed server is called **MongoDB Community Edition**. The current major version at the time of writing is 9.0. Check the official install page for your operating system, because supported versions change.' },
        { t: 'codetabs', tabs: [
          { label: 'macOS', lang: 'bash', code: `brew tap mongodb/brew
brew install mongodb-community@9.0
brew services start mongodb-community@9.0
mongosh`, notes: [
            { line: 2, text: 'Installs the server, and mongosh comes along with it' },
            { line: 3, text: 'Runs mongod in the background' },
          ] },
          { label: 'Windows', lang: 'bash', code: `# 1. Download the Community Server MSI installer
# 2. Keep "Install MongoDB as a Service" ticked
# 3. Install mongosh from its own download page
mongosh`, notes: [
            { line: 2, text: 'A service starts automatically when Windows starts' },
            { line: 3, text: 'The shell is a separate download on Windows' },
          ] },
          { label: 'Docker', lang: 'bash', code: `docker run -d --name mongo -p 27017:27017 \\
  mongodb/mongodb-atlas-local
mongosh "mongodb://localhost:27017/?directConnection=true"`, notes: [
            { line: 1, text: 'Maps port 27017 of the container to your machine' },
            { line: 2, text: 'A ready-made local setup that supports transactions' },
            { line: 3, text: 'directConnection tells the client to use exactly this server' },
          ] },
        ] },
        { t: 'callout', kind: 'info', title: 'Why "replica set" matters later', text: 'A plain single local server (called a **standalone**) cannot run transactions or change streams. Those need a **replica set**, which is a group of servers keeping copies of the same data. Atlas and the Docker image above already are one. On a manual install, add `replication.replSetName: rs0` to the `mongod.conf` file, restart, and run `rs.initiate()` once in the shell. Both features are explained in the consistency lecture.' },
        { t: 'diagram', kind: 'layers', title: 'What you type into and what answers', layers: [
      { label: 'mongosh, Compass or your app', sub: 'clients', tone: 'cyan' },
      { label: 'Connection string', sub: 'address, user, password, options', tone: 'amber' },
      { label: 'mongod', sub: 'the server process (Atlas runs it for you)', tone: 'violet' },
      { label: 'Databases, collections, documents', sub: 'stored on disk', tone: 'green' },
    ] },
        { t: 'h', text: 'The connection string' },
        { t: 'p', text: 'Every client needs to know where the server is and how to log in. It is all packed into one URI (a web-address style string).' },
        { t: 'code', lang: 'bash', title: 'two forms', code: `# local, no login
mongodb://localhost:27017/shop

# Atlas
mongodb+srv://appUser:<password>@cluster0.abcde.mongodb.net/shop

# with common options
mongodb://appUser:<password>@db1:27017,db2:27017/shop?replicaSet=rs0`, notes: [
          { line: 2, text: 'scheme://host:port/database' },
          { line: 5, text: '+srv looks up the list of servers from DNS and turns TLS (encryption) on' },
          { line: 8, text: 'Several hosts, then options after `?`, such as the replica set name' },
        ] },
        { t: 'hand', text: 'Read the string left to right, like a postal address: how to talk (`mongodb://`), who you are (`user:password@`), where to go (host and port), which database (`/shop`), and any extra instructions after `?`.' },
        { t: 'callout', kind: 'mistake', title: 'Two classic connection errors', text: 'A password containing `@`, `:`, `/` or `#` must be URL-encoded (`@` becomes `%40`). And a "timed out" or "server selection" error with Atlas very often means your IP is not on the access list.' },
        { t: 'h', text: 'mongosh: your first session' },
        { t: 'p', text: '`mongosh` is a JavaScript shell. `db` is a built-in variable that points at the database you are using, and `db.products` means the `products` collection inside it.' },
        { t: 'code', lang: 'js', title: 'inside mongosh', code: `show dbs
use shop
db.products.insertOne({ name: 'Test item', price: 1 })
show collections
db.products.find()
db.products.drop()`, notes: [
          { line: 2, text: 'Switches database. It does not need to exist yet' },
          { line: 3, text: 'The first insert creates both the database and the collection' },
          { line: 5, text: '`find()` with no arguments returns everything' },
          { line: 6, text: 'Deletes the whole collection. There is no "undo"' },
        ] },
        { t: 'table', title: 'Shell cheat sheet', head: ['Command', 'Does'], rows: [
          ['`show dbs`', 'List databases that contain data'],
          ['`use shop`', 'Switch to a database'],
          ['`db`', 'Print the current database name'],
          ['`show collections`', 'List collections'],
          ['`db.orders.help()`', 'List methods of a collection'],
          ['`it`', 'Show the next batch of a long result'],
          ["`load('seed.js')`", 'Run a script file'],
          ['`exit`', 'Leave the shell'],
        ] },
        { t: 'h', text: 'Load the sample shop' },
        { t: 'p', text: 'Save the script below as `seed.js`, start `mongosh` in the same folder, and run `load(\'seed.js\')`. "Seeding" means filling a database with starting data. Run it again any time you want a clean copy; later lectures assume freshly seeded data.' },
        { t: 'code', lang: 'js', title: 'seed.js (part 1: products and customers)', code: `db = db.getSiblingDB('shop');
db.dropDatabase();

db.products.insertMany([
  { _id: 'p1', name: 'Mechanical Keyboard', category: 'electronics',
    price: 3499, stock: 25, rating: 4.5, tags: ['gaming', 'wired'],
    specs: { switch: 'brown', layout: 'TKL' } },
  { _id: 'p2', name: 'Wireless Mouse', category: 'electronics',
    price: 899, stock: 80, rating: 4.2, tags: ['wireless', 'office'],
    specs: { dpi: 1600 } },
  { _id: 'p3', name: 'Clean Code', category: 'books',
    price: 550, stock: 40, rating: 4.7, tags: ['programming'],
    author: 'Robert C. Martin' },
  { _id: 'p4', name: 'Cotton T-Shirt', category: 'clothing',
    price: 399, stock: 0, tags: ['cotton'], sizes: ['S', 'M', 'L'] },
  { _id: 'p5', name: '27-inch Monitor', category: 'electronics',
    price: 15999, stock: 8, rating: 4.6, tags: ['office', 'gaming'],
    specs: { resolution: '1440p' } },
  { _id: 'p6', name: 'Eloquent JavaScript', category: 'books',
    price: 450, stock: 15, rating: 4.3,
    tags: ['programming', 'javascript'], author: 'Marijn Haverbeke' }
]);

db.customers.insertMany([
  { _id: 'c1', name: 'Asha Verma', email: 'asha@example.com',
    city: 'Pune', joinedAt: ISODate('2026-01-15') },
  { _id: 'c2', name: 'Ravi Kumar', email: 'ravi@example.com',
    city: 'Bengaluru', joinedAt: ISODate('2026-03-02') },
  { _id: 'c3', name: 'Meera Nair', email: 'meera@example.com',
    city: 'Pune', joinedAt: ISODate('2026-06-20') }
]);`, notes: [
          { line: 1, text: 'The script form of `use shop`' },
          { line: 2, text: 'Start from empty. Only ever do this on practice data' },
          { line: 4, text: '`insertMany` takes an array of documents' },
          { line: 15, text: 'p4 has no `rating`. We use that gap in later queries' },
        ] },
        { t: 'code', lang: 'js', title: 'seed.js (part 2: orders, append to the same file)', code: `const item = (productId, name, price, qty) =>
  ({ productId, name, price, qty });

const order = (_id, customerId, status, date, total, items) =>
  ({ _id, customerId, status, createdAt: ISODate(date), total, items });

db.orders.insertMany([
  order('o1', 'c1', 'delivered', '2026-09-05', 4599, [
    item('p1', 'Mechanical Keyboard', 3499, 1),
    item('p3', 'Clean Code', 550, 2)]),
  order('o2', 'c2', 'delivered', '2026-09-18', 16898, [
    item('p5', '27-inch Monitor', 15999, 1),
    item('p2', 'Wireless Mouse', 899, 1)]),
  order('o3', 'c1', 'shipped', '2026-10-03', 1798, [
    item('p2', 'Wireless Mouse', 899, 2)]),
  order('o4', 'c2', 'cancelled', '2026-10-10', 1197, [
    item('p4', 'Cotton T-Shirt', 399, 3)]),
  order('o5', 'c1', 'delivered', '2026-11-12', 1000, [
    item('p6', 'Eloquent JavaScript', 450, 1),
    item('p3', 'Clean Code', 550, 1)]),
  order('o6', 'c2', 'pending', '2026-11-25', 3499, [
    item('p1', 'Mechanical Keyboard', 3499, 1)])
]);
print('shop seeded');`, notes: [
          { line: 1, text: 'Plain JavaScript helpers work inside mongosh scripts' },
          { line: 5, text: '`ISODate` turns the text into a real Date value' },
          { line: 7, text: 'Six orders from two customers. Meera (c3) has none, on purpose' },
        ] },
        { t: 'h', text: 'Compass: see your data' },
        { t: 'p', text: '**Compass** is the official desktop GUI. Paste the same connection string, press Connect, and open `shop`. It is a great way to check what your code really saved.' },
        { t: 'cards', items: [
          { title: 'Documents', text: 'Browse, filter, edit and import or export documents.' },
          { title: 'Schema', text: 'Samples documents and shows which fields and types appear. Spots mixed types fast.' },
          { title: 'Aggregations', text: 'Build a processing pipeline one step at a time with a preview.' },
          { title: 'Indexes and Explain', text: 'See how a query is executed. We cover both later.' },
        ] },
        { t: 'hand', text: 'Learn the shell first, then use Compass. Interviews and production servers give you a terminal, not buttons.' },
        { t: 'h', text: 'Shell tricks that save time' },
        { t: 'p', text: 'Because mongosh is JavaScript, you can store results in variables, loop over them and write small scripts.' },
        { t: 'code', lang: 'js', title: 'JavaScript inside the shell', code: `const low = db.products.find({ stock: { $lt: 10 } }).toArray()

low.forEach(p => print(p.name + ': ' + p.stock))`, output: `Cotton T-Shirt: 0
27-inch Monitor: 8`, notes: [
          { line: 1, text: '`$lt` means "less than". `toArray()` gives a normal JavaScript array' },
          { line: 3, text: 'Any array method works from here' },
        ] },
        { t: 'h3', text: 'Importing data from a file' },
        { t: 'p', text: 'You will often receive data as JSON or CSV. The **MongoDB Database Tools** (a separate set of command-line programs, installed along with Homebrew on macOS) include `mongoimport`. Run it in your normal terminal, not inside mongosh.' },
        { t: 'code', lang: 'bash', code: `mongoimport --uri="mongodb://localhost:27017/shop" \\
  --collection=cities --file=cities.json --jsonArray

mongoimport --uri="mongodb://localhost:27017/shop" \\
  --collection=leads --type=csv --headerline --file=leads.csv`, notes: [
          { line: 2, text: '`--jsonArray` says the file is one big array of objects' },
          { line: 5, text: '`--headerline` uses the first CSV row as field names' },
        ] },
        { t: 'h3', text: 'When something does not work' },
        { t: 'table', title: 'Setup problems and fixes', head: ['Message or symptom', 'Likely cause', 'Try'], rows: [
          ['`ECONNREFUSED`', 'Server is not running', 'Start the service or container'],
          ['Server selection timeout', 'Wrong host, firewall or IP list', 'Check the Atlas access list'],
          ['`Authentication failed`', 'Wrong user or password', 'Use the database user, encode symbols'],
          ['`command not found: mongosh`', 'Shell not installed or not on PATH', 'Install mongosh, reopen terminal'],
          ['Port already in use', 'Another mongod is running', 'Stop it or use another port'],
        ] },
        { t: 'callout', kind: 'tip', title: 'Practise safely', text: 'Keep a practice cluster that you are free to destroy, and never point learning scripts at a database that real people use. The shell does not ask "are you sure?" before `dropDatabase()`. Before typing a destructive command, run `db` to see where you are.' },
        { t: 'analogy', title: 'Server and remote control', text: 'mongod is the television. mongosh, Compass and your Node app are three different remote controls. Changing the channel with one is visible no matter which remote you pick up next.' },
        { t: 'h3', text: 'Which option should you choose?' },
        { t: 'table', head: ['Option', 'Best for', 'Trade-off'], rows: [
          ['Atlas free cluster', 'First steps, sharing with a team, demos', 'Needs internet, limited size and speed'],
          ['Local install', 'Offline study, learning administration', 'You update and secure it yourself'],
          ['Docker', 'Same setup on every laptop, easy reset', 'You need to know basic Docker commands'],
        ] },
        { t: 'p', text: 'Whatever you pick, only the connection string changes. Every command and every line of code in this course works the same way against all three.' },
        { t: 'quiz', q: 'You run `use inventory` and then `show dbs`, but `inventory` is not listed. Why?', options: ['`use` failed silently', 'A database appears only after it holds data', 'You need `create database` first', 'Only Atlas can list databases'], answer: 1, why: 'MongoDB creates the database and collection lazily, on the first write.' },
        { t: 'quiz', q: 'Which of these is the database server process?', options: ['mongosh', 'Compass', 'mongod', 'Mongoose'], answer: 2, why: '`mongod` is the server. mongosh and Compass are clients, and Mongoose is a Node library.' },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Connect with `mongosh`, create a database `practice`, insert one document and open the same data in Compass. Correct result: `show dbs` lists `practice` only after the insert, and both tools show the same `_id`.' },
        { t: 'qa', items: [
          { q: 'What is the difference between mongod and mongosh?', a: 'mongod is the server that stores data and answers requests. mongosh is an interactive JavaScript client that connects to it.' },
          { q: 'What does `mongodb+srv://` do differently from `mongodb://`?', a: 'It uses a DNS record to discover the hosts of the cluster, so you give one name instead of a list, and it enables TLS by default.' },
        ] },
        { t: 'keypoints', items: [
          'Server is `mongod`; clients are `mongosh`, Compass and drivers.',
          'Atlas free cluster is the quickest start; Community Edition or Docker run locally.',
          'The connection string holds scheme, credentials, hosts, database and options.',
          'Databases and collections are created on first write.',
          'Keep `seed.js` handy to reset the shop.',
        ] },
      ],
    },
    // ───────────────────────── 3
    {
      id: 'crud-operations', title: 'CRUD: insert, read, update, delete', minutes: 19, part: 'Part 1 · Foundations',
      summary: 'The everyday operations, update operators, array updates, upserts and what the results really tell you.',
      blocks: [
        { t: 'h', text: 'The four things you do with data' },
        { t: 'p', text: '**CRUD** stands for Create, Read, Update, Delete. Almost every feature in an app is one of these. Run `load(\'seed.js\')` first so your results match.' },
        { t: 'table', title: 'CRUD methods at a glance', head: ['Job', 'One document', 'Many documents'], rows: [
          ['Create', '`insertOne`', '`insertMany`'],
          ['Read', '`findOne`', '`find`'],
          ['Update', '`updateOne`, `replaceOne`', '`updateMany`'],
          ['Delete', '`deleteOne`', '`deleteMany`'],
        ] },
        { t: 'h', text: 'Create' },
        { t: 'code', lang: 'js', title: 'insert', code: `db.products.insertOne({
  _id: 'p7', name: 'USB-C Hub', category: 'electronics',
  price: 1299, stock: 30
})`, output: `{ acknowledged: true, insertedId: 'p7' }`, notes: [
          { line: 2, text: 'Leave `_id` out and an ObjectId is generated for you' },
        ] },
        { t: 'p', text: '`acknowledged: true` means the server confirmed the write. Inserting a second document with the same `_id` fails with error code **E11000, duplicate key**. You will see that code a lot.' },
        { t: 'code', lang: 'js', title: 'insertMany: ordered or not', code: `db.products.insertMany(
  [{ _id: 'x1' }, { _id: 'p1' }, { _id: 'x2' }]
)
// error E11000. Saved: x1 only

db.products.deleteMany({ _id: { $in: ['x1', 'x2'] } })

db.products.insertMany(
  [{ _id: 'x1' }, { _id: 'p1' }, { _id: 'x2' }],
  { ordered: false }
)
// error E11000. Saved: x1 and x2`, notes: [
          { line: 2, text: '`p1` already exists, so the second document fails' },
          { line: 4, text: 'Default `ordered: true` stops at the first error. Earlier inserts stay' },
          { line: 6, text: 'Clean up. `$in` means "any of these values"' },
          { line: 10, text: 'Keep going and report all failures at the end' },
        ] },
        { t: 'h', text: 'Read' },
        { t: 'p', text: 'The first argument of `find` is the **filter**: an object describing which documents you want. The optional second one is the **projection**: which fields to return. The next lecture goes deep on both.' },
        { t: 'code', lang: 'js', title: 'findOne and find', code: `db.products.findOne({ _id: 'p2' })

db.products.find(
  { category: 'books' },
  { name: 1, price: 1 }
)`, output: `[
  { _id: 'p3', name: 'Clean Code', price: 550 },
  { _id: 'p6', name: 'Eloquent JavaScript', price: 450 }
]`, notes: [
          { line: 1, text: 'Returns one document, or `null` if nothing matches' },
          { line: 4, text: 'Filter: category equals books' },
          { line: 5, text: 'Projection: `1` means include. `_id` comes unless you turn it off' },
        ] },
        { t: 'p', text: '`find` does not return an array. It returns a **cursor**: a pointer that fetches results in batches as you ask for them. The shell prints the first 20 for you; type `it` for more.' },
        { t: 'hand', text: 'A cursor is a waiter, not a loaded tray. It has not brought everything yet; it fetches the next batch when you ask. That is why `find` on a million documents does not fill your memory, until you call `toArray()`.' },
        { t: 'h', text: 'Update: describe the change, not the whole document' },
        { t: 'p', text: 'An update has two parts: a filter (which document) and an update object made of **update operators**, which all start with `$`.' },
        { t: 'code', lang: 'js', title: 'updateOne', code: `db.products.updateOne(
  { _id: 'p2' },
  { $set: { price: 799 }, $inc: { stock: -1 } }
)`, output: `{
  acknowledged: true,
  insertedId: null,
  matchedCount: 1,
  modifiedCount: 1,
  upsertedCount: 0
}`, notes: [
          { line: 2, text: 'Filter: which document' },
          { line: 3, text: '`$set` assigns a value. `$inc` adds a number (negative to subtract)' },
        ] },
        { t: 'callout', kind: 'remember', title: 'matched is not modified', text: '`matchedCount` says how many documents fit the filter. `modifiedCount` says how many actually changed. Setting a price to the value it already has gives matched 1, modified 0. To answer "did this record exist?", check `matchedCount`.' },
        { t: 'table', title: 'Update operators', head: ['Operator', 'Effect', 'Example'], rows: [
          ['`$set`', 'Set or add a field', "`{ $set: { 'specs.dpi': 2400 } }`"],
          ['`$unset`', 'Remove a field', "`{ $unset: { rating: '' } }`"],
          ['`$inc`', 'Add to a number', '`{ $inc: { stock: 5 } }`'],
          ['`$mul`', 'Multiply a number', '`{ $mul: { price: 1.1 } }`'],
          ['`$min` / `$max`', 'Keep the smaller or larger', '`{ $max: { rating: 4.8 } }`'],
          ['`$rename`', 'Rename a field', "`{ $rename: { qty: 'stock' } }`"],
          ['`$currentDate`', 'Set to server time', '`{ $currentDate: { updatedAt: true } }`'],
        ] },
        { t: 'p', text: 'The `\'specs.dpi\'` style is **dot notation**: it reaches a field inside an embedded object. The quotes are required.' },
        { t: 'compare', left: { title: 'Wipes the other specs', tone: 'bad', lang: 'js', code: `db.products.updateOne(
  { _id: 'p1' },
  { $set: { specs: { layout: 'full' } } }
)
// specs.switch is now gone` }, right: { title: 'Changes one nested field', tone: 'good', lang: 'js', code: `db.products.updateOne(
  { _id: 'p1' },
  { $set: { 'specs.layout': 'full' } }
)
// specs.switch is kept` } },
        { t: 'h3', text: 'updateMany and replaceOne' },
        { t: 'code', lang: 'js', code: `db.products.updateMany(
  { category: 'books' },
  { $inc: { price: 50 } }
)   // matchedCount: 2, modifiedCount: 2

db.products.replaceOne(
  { _id: 'p4' },
  { name: 'Linen Shirt', category: 'clothing', price: 999, stock: 10 }
)`, notes: [
          { line: 1, text: 'Changes every match. Each document is updated atomically, but the batch as a whole is not' },
          { line: 6, text: '`replaceOne` swaps the entire body. Only `_id` survives, so `tags` and `sizes` are gone' },
        ] },
        { t: 'callout', kind: 'mistake', title: 'Forgetting $set', text: '`db.products.updateOne({ _id: \'p1\' }, { price: 1 })` throws `Update document requires atomic operators`. That error protects you from replacing the whole document by accident.' },
        { t: 'diagram', kind: 'cells', title: 'updateOne changes only what you name', rows: [
      { label: 'before', cells: ['name: Mouse', 'price: 899', 'stock: 5'] },
      { label: '$set price 799, $inc stock -1', cells: ['name: Mouse', 'price: 799', 'stock: 4'], highlight: [1, 2] },
    ] },
        { t: 'h', text: 'Upsert: update, or insert if missing' },
        { t: 'code', lang: 'js', title: 'upsert', code: `db.products.updateOne(
  { _id: 'p8' },
  {
    $set: { name: 'Webcam', price: 1999 },
    $setOnInsert: { stock: 0 }
  },
  { upsert: true }
)`, output: `{
  acknowledged: true,
  insertedId: 'p8',
  matchedCount: 0,
  modifiedCount: 0,
  upsertedCount: 1
}`, notes: [
          { line: 4, text: 'Applied whether the document existed or not' },
          { line: 5, text: 'Applied only when a new document is created' },
          { line: 7, text: 'The option that turns an update into an upsert' },
        ] },
        { t: 'callout', kind: 'tip', text: 'If many requests can upsert the same key at once, put a **unique index** on that key (a rule that forbids duplicates, covered in the indexes lecture). `_id` already has one.' },
        { t: 'h', text: 'Updating arrays' },
        { t: 'table', title: 'Array update operators', head: ['Operator', 'Does'], rows: [
          ['`$push`', 'Append a value (add `$each` for several)'],
          ['`$addToSet`', 'Append only if not already present'],
          ['`$pull`', 'Remove all values that match'],
          ['`$pop`', 'Remove the last (`1`) or first (`-1`)'],
          ['`$`', 'The first element that matched the filter'],
          ['`$[]`', 'Every element'],
          ['`$[name]`', 'Elements that pass a condition in `arrayFilters`'],
        ] },
        { t: 'code', lang: 'js', title: 'working with arrays', code: `db.products.updateOne({ _id: 'p1' }, { $push: { tags: 'rgb' } })
db.products.updateOne({ _id: 'p1' }, { $addToSet: { tags: 'rgb' } })
db.products.updateOne({ _id: 'p1' }, { $pull: { tags: 'rgb' } })

db.orders.updateOne(
  { _id: 'o1', 'items.productId': 'p3' },
  { $set: { 'items.$.qty': 3 } }
)

db.orders.updateMany(
  {},
  { $set: { 'items.$[cheap].gift': true } },
  { arrayFilters: [{ 'cheap.price': { $lt: 500 } }] }
)   // matchedCount: 6, modifiedCount: 2`, notes: [
          { line: 2, text: 'Already there, so nothing changes (modified 0)' },
          { line: 6, text: 'The array field must appear in the filter for `$` to know which element' },
          { line: 7, text: '`items.$.qty` is the qty of that matched element' },
          { line: 12, text: '`cheap` is a name you choose for each matching element' },
          { line: 13, text: '`$lt` means "less than"' },
        ] },
        { t: 'hand', text: 'Read `$` as "the one I just matched", `$[]` as "all of them", and `$[cheap]` as "only the ones that pass my test". The word in the brackets is a nickname you invent, and `arrayFilters` says what it must satisfy.' },
        { t: 'h', text: 'Read and change in one step' },
        { t: 'p', text: 'Two users buy the last keyboard at the same moment. If your code reads the stock, checks it, then writes it, both can pass the check. Put the condition **inside the update** so the server checks and changes in one atomic step.' },
        { t: 'diagram', kind: 'seq', title: 'The race you are avoiding', actors: ['Buyer A', 'MongoDB', 'Buyer B'], messages: [
          { from: 0, to: 1, text: 'read stock' },
          { from: 2, to: 1, text: 'read stock' },
          { from: 1, to: 0, text: '1 left', dashed: true },
          { from: 1, to: 2, text: '1 left', dashed: true },
          { from: 0, to: 1, text: 'set stock 0' },
          { from: 2, to: 1, text: 'set stock 0 (oversold)' },
        ] },
        { t: 'code', lang: 'js', title: 'safe decrement', code: `db.products.findOneAndUpdate(
  { _id: 'p1', stock: { $gt: 0 } },
  { $inc: { stock: -1 } },
  { returnDocument: 'after', projection: { name: 1, stock: 1 } }
)`, output: `{ _id: 'p1', name: 'Mechanical Keyboard', stock: 24 }`, notes: [
          { line: 2, text: 'Match only if stock is greater than 0. The check is part of the write' },
          { line: 4, text: 'Return the new version. The default returns the old one' },
        ] },
        { t: 'p', text: 'If the item is sold out, nothing matches and you get `null`. Related methods are `findOneAndDelete` and `findOneAndReplace`.' },
        { t: 'h', text: 'Delete' },
        { t: 'code', lang: 'js', code: `db.products.deleteOne({ _id: 'p7' })
db.orders.deleteMany({ status: 'cancelled' })
db.demo.deleteMany({})   // every document, collection stays
db.demo.drop()           // collection and its indexes go too`, notes: [
          { line: 1, text: 'Returns `{ acknowledged: true, deletedCount: 1 }`' },
          { line: 3, text: 'An empty filter matches everything. Be very careful' },
        ] },
        { t: 'callout', kind: 'tip', title: 'Soft delete', text: 'Many apps never truly delete user-facing data. They set `deletedAt: new Date()` and filter those documents out. You keep history and can undo mistakes. Before any real `deleteMany`, run the same filter with `find` and look at what comes back.' },
        { t: 'h', text: 'Many writes in one trip' },
        { t: 'code', lang: 'js', title: 'bulkWrite', code: `db.products.bulkWrite([
  { updateOne: { filter: { _id: 'p3' },
                 update: { $inc: { stock: 10 } } } },
  { insertOne: { document: { _id: 'p9', name: 'Desk Lamp' } } },
  { deleteOne: { filter: { _id: 'p8' } } }
])`, notes: [
          { line: 1, text: 'One network round trip for a mixed list of writes. Great for imports' },
        ] },
        { t: 'hand', text: 'A loop with 10,000 single updates means 10,000 trips. Batch them.' },
        { t: 'analogy', title: 'Editing a form', text: '`replaceOne` throws the old form away and files a new one. `$set` takes a pen and corrects just one box. Most of the time you want the pen.' },
        { t: 'h', text: 'Putting it together: cancel an order' },
        { t: 'p', text: 'Real features combine these ideas. "Cancel my order" should work only while the order is still pending, and we want a record of when it happened.' },
        { t: 'code', lang: 'js', title: 'a guarded status change', code: `const result = db.orders.updateOne(
  { _id: 'o6', status: 'pending' },
  {
    $set: { status: 'cancelled' },
    $push: { history: { status: 'cancelled', at: new Date() } }
  }
)

if (result.matchedCount === 0) {
  print('Too late to cancel, or no such order')
}`, notes: [
          { line: 2, text: 'The current status is part of the filter, so a shipped order cannot be cancelled' },
          { line: 4, text: 'Change the status' },
          { line: 5, text: '`history` does not exist yet. `$push` creates the array' },
          { line: 9, text: 'Run the same update twice: the second time matches nothing' },
        ] },
        { t: 'table', title: 'Everyday recipes', head: ['Task', 'Call'], rows: [
          ['Add 10 to the stock of p4', "`updateOne({ _id: 'p4' }, { $inc: { stock: 10 } })`"],
          ['Remove a field everywhere', "`updateMany({}, { $unset: { rating: '' } })`"],
          ['Add several tags', "`{ $push: { tags: { $each: ['new', 'sale'] } } }`"],
          ['Count a page view, create if new', '`$inc` with `upsert: true`'],
          ['Take the oldest pending job', '`findOneAndUpdate` with a `sort` option'],
        ] },
        { t: 'h', text: 'Handling write errors' },
        { t: 'p', text: 'Writes can fail, and the error code tells you why. In the shell you see the message; in code you catch it.' },
        { t: 'table', title: 'Errors you will meet early', head: ['Error', 'Cause', 'Fix'], rows: [
          ['11000 duplicate key', '`_id` or another unique value repeats', 'Use a different key, or upsert'],
          ['121 validation failed', 'Document breaks the collection rules', 'Fix the data (see modelling lecture)'],
          ['Immutable field', 'You tried to change `_id`', 'Insert a new document, delete the old'],
          ['Conflicting update', 'Two operators touch the same field', 'Combine them into one change'],
        ] },
        { t: 'quiz', q: '`updateOne` returns `matchedCount: 1, modifiedCount: 0`. What happened?', options: ['The write failed', 'A document matched but already had those values', 'No document matched', 'The update needs `upsert: true`'], answer: 1, why: 'The filter found a document, but applying the update changed nothing.' },
        { t: 'quiz', q: 'Which operator adds a tag only if it is not already in the array?', options: ['`$push`', '`$set`', '`$addToSet`', '`$inc`'], answer: 2, why: '`$addToSet` treats the array like a set. `$push` would add duplicates.' },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'On the sample shop, add a product, raise its price by 10 with `$inc`, add a tag twice with `$addToSet`, then delete it. Correct result: the price rose by exactly 10, the tag appears once, and the final delete reports `deletedCount: 1`.' },
        { t: 'qa', items: [
          { q: 'updateOne versus replaceOne?', a: '`updateOne` applies operators such as `$set` to specific fields. `replaceOne` swaps the whole document except `_id` for the new one.' },
          { q: 'What is an upsert?', a: 'An update with `upsert: true`: if no document matches the filter, one is inserted from the equality fields of the filter plus the update.' },
          { q: 'How do you prevent two requests from overselling stock?', a: 'Make the check part of the write: filter on `stock: { $gt: 0 }` and use `$inc` in the same `updateOne` or `findOneAndUpdate`. A single-document write is atomic.' },
        ] },
        { t: 'keypoints', items: [
          'insert, find, update and delete come in One and Many forms.',
          'Update with operators (`$set`, `$inc`, `$push`); replace only on purpose.',
          'Use dot notation for nested fields and `$`, `$[]`, `$[name]` for array elements.',
          'Upsert creates when missing; `$setOnInsert` runs only then.',
          'Put conditions in the write itself to avoid race conditions.',
        ] },
      ],
    },
    // ───────────────────────── 4
    {
      id: 'querying-in-depth', title: 'Queries: operators, projection, sorting and pagination', minutes: 18, part: 'Part 1 · Foundations',
      summary: 'Ask precise questions: comparisons, logic, nested fields, arrays, missing values, and paging that stays fast.',
      blocks: [
        { t: 'h', text: 'A filter is a description' },
        { t: 'p', text: 'You never write loops to search. You describe the documents you want, and the server finds them. `{ category: \'books\' }` means "category equals books". For anything beyond equality you use **query operators**. Reseed before you start.' },
        { t: 'table', title: 'Comparison operators', head: ['Operator', 'Meaning', 'Filter', 'Matches'], rows: [
          ['`$eq` / `$ne`', 'equal / not equal', "`{ category: { $ne: 'electronics' } }`", 'p3, p4, p6'],
          ['`$gt` / `$gte`', 'greater (or equal)', '`{ price: { $gt: 1000 } }`', 'p1, p5'],
          ['`$lt` / `$lte`', 'less (or equal)', '`{ price: { $gte: 450, $lte: 900 } }`', 'p2, p3, p6'],
          ['`$in` / `$nin`', 'any of / none of', "`{ category: { $in: ['books', 'clothing'] } }`", 'p3, p4, p6'],
        ] },
        { t: 'h', text: 'Combining conditions' },
        { t: 'code', lang: 'js', title: 'and, or, not', code: `// AND: just list the fields
db.products.find({ category: 'electronics', price: { $lt: 1000 } })

// OR: an array of alternatives
db.products.find({
  $or: [{ price: { $lt: 500 } }, { rating: { $gte: 4.6 } }]
})

// NOT: negates an operator
db.products.find({ price: { $not: { $gt: 1000 } } })`, notes: [
          { line: 2, text: 'Matches p2' },
          { line: 6, text: 'Matches p3, p4, p5, p6' },
          { line: 10, text: 'Matches p2, p3, p4, p6. It would also match documents with no price at all' },
        ] },
        { t: 'p', text: 'There is also `$and`, needed when you want two separate `$or` groups, and `$nor`, which means none of the conditions may be true.' },
        { t: 'callout', kind: 'mistake', title: 'Duplicate keys vanish', text: '`{ price: { $gt: 500 }, price: { $lt: 900 } }` is a JavaScript object with a repeated key, so only the last one survives. Write both inside one object: `{ price: { $gt: 500, $lt: 900 } }`.' },
        { t: 'h', text: 'Missing, null and type' },
        { t: 'code', lang: 'js', code: `db.products.find({ rating: { $exists: false } })  // p4
db.products.find({ author: null })                // p1, p2, p4, p5
db.products.find({ price: { $type: 'number' } })  // all six`, notes: [
          { line: 1, text: 'Documents that do not have the field' },
          { line: 2, text: 'Matches an explicit null AND a missing field. A common surprise' },
          { line: 3, text: 'Useful for hunting documents where a number was saved as text' },
        ] },
        { t: 'hand', text: 'Read `author: null` as "has no real author value". A T-shirt with no `author` field at all qualifies, just like a document where someone stored `null` on purpose.' },
        { t: 'callout', kind: 'warn', title: 'Types must match', text: '`{ price: \'550\' }` finds nothing, because the stored value is a number. The same goes for ids: the string `"6750a1..."` does not match an ObjectId. Convert with `ObjectId(\'...\')` first.' },
        { t: 'h', text: 'Text patterns with regular expressions' },
        { t: 'code', lang: 'js', code: `db.products.find({ name: /^c/i })      // p3, p4
db.products.find({ name: /code/i })    // p3`, notes: [
          { line: 1, text: '`^` means "starts with" and `i` ignores upper or lower case' },
          { line: 2, text: 'Contains. This has to examine every name, so it is slow on big data' },
        ] },
        { t: 'p', text: 'For real search boxes, use a text index (indexes lecture) or MongoDB Search. Never build a regex from raw user input without escaping it.' },
        { t: 'h', text: 'Nested documents' },
        { t: 'code', lang: 'js', code: `db.products.find({ 'specs.dpi': { $gte: 1000 } })            // p2

db.products.find({ specs: { switch: 'brown', layout: 'TKL' } })  // p1
db.products.find({ specs: { layout: 'TKL', switch: 'brown' } })  // none`, notes: [
          { line: 1, text: 'Dot notation: look inside. This is what you usually want' },
          { line: 3, text: 'Whole-object equality: same fields, same values' },
          { line: 4, text: 'Same data, different field order, so no match' },
        ] },
        { t: 'h', text: 'Arrays' },
        { t: 'table', title: 'Array queries on the tags field', head: ['Filter', 'Means', 'Matches'], rows: [
          ["`{ tags: 'gaming' }`", 'array contains the value', 'p1, p5'],
          ["`{ tags: { $all: ['gaming', 'office'] } }`", 'contains both, any order', 'p5'],
          ["`{ tags: ['gaming', 'office'] }`", 'exactly this array, this order', 'none'],
          ['`{ tags: { $size: 2 } }`', 'exactly two elements', 'p1, p2, p5, p6'],
          ["`{ 'tags.0': 'office' }`", 'first element is office', 'p5'],
        ] },
        { t: 'p', text: 'Arrays of objects hide a trap. We want orders containing product p1 with a quantity of at least 2. No such order exists: p1 was only bought one at a time.' },
        { t: 'codetabs', tabs: [
          { label: 'Wrong', lang: 'js', code: `db.orders.find({
  'items.productId': 'p1',
  'items.qty': { $gte: 2 }
})
// returns o1`, notes: [
            { line: 2, text: 'Satisfied by the keyboard element' },
            { line: 3, text: 'Satisfied by a different element: the book with qty 2' },
          ] },
          { label: 'Right', lang: 'js', code: `db.orders.find({
  items: {
    $elemMatch: { productId: 'p1', qty: { $gte: 2 } }
  }
})
// returns nothing`, notes: [
            { line: 3, text: '`$elemMatch`: one single element must pass all conditions' },
          ] },
        ] },
        { t: 'diagram', kind: 'cells', title: 'The items array of o1', rows: [
          { label: 'element', cells: ['items[0]', 'items[1]'] },
          { label: 'productId', cells: ['p1', 'p3'], highlight: [0] },
          { label: 'qty', cells: [1, 2], highlight: [1] },
        ], caption: 'Without $elemMatch, each condition may be satisfied by a different column.' },
        { t: 'hand', text: 'Without `$elemMatch` you ask: does **some** line have product p1, and does **some** line have quantity 2 or more? With it you ask: is there **one** line that is both? Those are two different questions.' },
        { t: 'h3', text: 'Comparing two fields' },
        { t: 'code', lang: 'js', code: `db.products.find({
  $expr: { $gt: ['$stock', { $multiply: ['$rating', 5] }] }
})   // p1, p2, p3, p4`, notes: [
          { line: 2, text: "`$expr` allows calculations. `'$stock'` in quotes means the value of this document's stock field" },
        ] },
        { t: 'h', text: 'Projection: return only what you need' },
        { t: 'code', lang: 'js', code: `db.products.find({ category: 'books' }, { _id: 0, name: 1, price: 1 })

db.products.findOne({ _id: 'p1' }, { specs: 0, tags: 0 })

db.products.findOne({ _id: 'p1' }, { name: 1, tags: { $slice: 1 } })

db.orders.findOne(
  { _id: 'o1' },
  { items: { $elemMatch: { productId: 'p3' } } }
)`, notes: [
          { line: 1, text: 'Inclusion: only these fields. `_id: 0` is the one allowed exclusion here' },
          { line: 3, text: 'Exclusion: everything except these. Do not mix 1 and 0' },
          { line: 5, text: 'Only the first tag' },
          { line: 9, text: 'Only the matching array element' },
        ] },
        { t: 'p', text: 'Projection saves network traffic and memory. It is also a safety net: exclude password hashes from anything you send to a browser.' },
        { t: 'h', text: 'Sort, limit, skip' },
        { t: 'code', lang: 'js', title: 'three most expensive', code: `db.products.find({}, { _id: 0, name: 1, price: 1 })
  .sort({ price: -1 })
  .limit(3)`, output: `[
  { name: '27-inch Monitor', price: 15999 },
  { name: 'Mechanical Keyboard', price: 3499 },
  { name: 'Wireless Mouse', price: 899 }
]`, notes: [
          { line: 2, text: '`1` ascending, `-1` descending' },
          { line: 3, text: 'Stop after three' },
        ] },
        { t: 'p', text: 'The server always applies **sort, then skip, then limit**, whatever order you chain them in. Without a sort, the order of results is not guaranteed. A missing field sorts like null, so it comes first in ascending order.' },
        { t: 'h', text: 'Pagination, the right way' },
        { t: 'p', text: 'Showing results page by page is called **pagination**. The easy method uses `skip`. The scalable method remembers where the last page ended, and is called **keyset** (or cursor-based) pagination.' },
        { t: 'codetabs', tabs: [
          { label: 'skip / limit', lang: 'js', code: `const page = 2, size = 2;

db.products.find({}, { price: 1 })
  .sort({ price: 1, _id: 1 })
  .skip((page - 1) * size)
  .limit(size)
// p3 (550), p2 (899)`, notes: [
            { line: 4, text: '`_id` breaks ties, so pages never overlap' },
            { line: 5, text: 'The server still walks past every skipped document' },
          ] },
          { label: 'keyset', lang: 'js', code: `// last item of page 1 was { _id: 'p6', price: 450 }
db.products.find(
  {
    $or: [
      { price: { $gt: 450 } },
      { price: 450, _id: { $gt: 'p6' } }
    ]
  },
  { price: 1 }
).sort({ price: 1, _id: 1 }).limit(2)
// p3 (550), p2 (899)`, notes: [
            { line: 5, text: 'Anything with a higher price' },
            { line: 6, text: 'Or the same price but a later id' },
            { line: 10, text: 'With a matching index it jumps straight to the right place' },
          ] },
        ] },
        { t: 'table', title: 'Which pagination?', head: ['', 'skip / limit', 'keyset'], rows: [
          ['Jump to page 50', 'Yes', 'No, only next or previous'],
          ['Deep pages', 'Slower and slower', 'Stays fast'],
          ['New rows arriving', 'Items repeat or get skipped', 'Stable'],
          ['Best for', 'Small admin tables', 'Feeds, infinite scroll, large lists'],
        ] },
        { t: 'h', text: 'Counting and distinct values' },
        { t: 'code', lang: 'js', code: `db.products.countDocuments({ category: 'electronics' })  // 3
db.products.estimatedDocumentCount()                     // 6
db.products.distinct('category')
// [ 'books', 'clothing', 'electronics' ]`, notes: [
          { line: 1, text: 'Accurate count of the documents matching a filter' },
          { line: 2, text: 'Very fast, takes no filter, reads collection metadata' },
        ] },
        { t: 'hand', text: 'Showing "about 2.3 million products"? Use the estimate. Checking "does this user have orders"? findOne is enough, no need to count.' },
        { t: 'analogy', title: 'Finding your place in a book', text: '`skip` is counting 300 pages one by one every time. Keyset pagination is putting in a bookmark and opening straight to it.' },
        { t: 'h', text: 'Collation: sorting and matching like a human' },
        { t: 'p', text: 'By default strings are compared byte by byte, so every capital letter sorts before every small one: "Wireless Mouse" would come before "apple stand". A **collation** tells the server to compare by the rules of a language.' },
        { t: 'code', lang: 'js', code: `db.products.find()
  .collation({ locale: 'en' })
  .sort({ name: 1 })

db.products.find({ name: 'clean code' })
  .collation({ locale: 'en', strength: 2 })
// finds p3 'Clean Code'`, notes: [
          { line: 2, text: 'Dictionary order for English' },
          { line: 6, text: '`strength: 2` ignores upper versus lower case. Handy for emails and names' },
        ] },
        { t: 'p', text: 'To make such a query fast, the index must be created with the same collation. We cover indexes soon.' },
        { t: 'h', text: 'How a cursor delivers results' },
        { t: 'diagram', kind: 'seq', title: 'Batches, not everything at once', actors: ['Client', 'Server'], messages: [
          { from: 0, to: 1, text: 'find(filter)' },
          { from: 1, to: 0, text: 'first batch + cursor id', dashed: true },
          { from: 0, to: 1, text: 'getMore' },
          { from: 1, to: 0, text: 'next batch', dashed: true },
        ], caption: 'The first batch is 101 documents by default (or less, if they are large).' },
        { t: 'p', text: 'An idle cursor is eventually closed by the server (after 10 minutes by default), so do not park one while waiting for a user to click.' },
        { t: 'table', title: 'The query returns something unexpected', head: ['Symptom', 'Cause', 'Fix'], rows: [
      ['Every document comes back', 'The filter went in the second argument, or a field in it was `undefined` and got dropped', 'Check that the first argument is what you think; reject missing inputs'],
      ['Results repeat across pages', 'Sorting on a field with ties and no tiebreaker', 'Add `_id` as the last sort key'],
      ['A date range finds nothing', 'Dates stored as strings, or compared with strings', 'Store `Date` values and compare with `new Date(...)`'],
      ['A range on an array field matches too much', 'Different elements satisfied different conditions', '`$elemMatch`'],
    ] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'On the sample shop, write one query for: books or clothing under 600, names and prices only, cheapest first. Then fetch it in pages of 1 using keyset pagination. Correct result: page by page you see each matching product exactly once, in the same order as the unpaged query, with no `skip` anywhere.' },
        { t: 'h', text: 'Practice: say it as a filter' },
        { t: 'qa', title: 'Try each one before opening it', items: [
          { q: 'Electronics that are in stock and rated 4.5 or more.', a: "`db.products.find({ category: 'electronics', stock: { $gt: 0 }, rating: { $gte: 4.5 } })` returns p1 and p5." },
          { q: 'Orders placed in October 2026.', a: "`db.orders.find({ createdAt: { $gte: ISODate('2026-10-01'), $lt: ISODate('2026-11-01') } })` returns o3 and o4. A half-open range avoids missing the last day." },
          { q: 'Orders that contain any item priced above 3000.', a: "`db.orders.find({ 'items.price': { $gt: 3000 } })` returns o1, o2 and o6." },
          { q: 'Customers from Pune, newest first, names only.', a: "`db.customers.find({ city: 'Pune' }, { _id: 0, name: 1 }).sort({ joinedAt: -1 })` gives Meera, then Asha." },
        ] },
        { t: 'callout', kind: 'tip', title: 'Debugging a filter that returns nothing', text: 'Check in this order: are you in the right database (`db`)? Is the field name spelled and capitalised exactly? Is the type right (number, string, Date, ObjectId)? For nested data, did you use dot notation? Then remove conditions one at a time until documents appear.' },
        { t: 'quiz', q: 'Which filter finds orders where ONE item is product p2 with quantity at least 2?', options: ["`{ 'items.productId': 'p2', 'items.qty': { $gte: 2 } }`", "`{ items: { $elemMatch: { productId: 'p2', qty: { $gte: 2 } } } }`", "`{ items: { productId: 'p2', qty: 2 } }`", "`{ items: { $size: 2 } }`"], answer: 1, why: '`$elemMatch` forces both conditions onto the same array element. The first option can mix elements.' },
        { t: 'quiz', q: 'What does `{ author: null }` match?', options: ['Only documents where author is null', 'Only documents without an author field', 'Both of the above', 'Nothing'], answer: 2, why: 'Equality with null matches explicit nulls and missing fields. Use `$exists` or `$type` to tell them apart.' },
        { t: 'qa', items: [
          { q: 'Why is a large skip slow?', a: 'The server must still scan and discard all the skipped entries before returning anything, so cost grows with the page number. Keyset pagination filters on the last seen sort values instead.' },
          { q: 'Can you mix inclusion and exclusion in a projection?', a: 'No, except that `_id` may be excluded in an inclusion projection.' },
        ] },
        { t: 'keypoints', items: [
          'Operators such as `$gt`, `$in`, `$or`, `$exists` express conditions.',
          'Dot notation reaches nested fields; `$elemMatch` keeps conditions on one array element.',
          'Types matter, and `null` also matches missing fields.',
          'Project only needed fields and always sort before paging.',
          'Prefer keyset pagination for large or fast-changing lists.',
        ] },
      ],
    },
    // ───────────────────────── 5
    {
      id: 'data-modelling-and-validation', title: 'Data modelling and schema validation', minutes: 22, part: 'Part 2 · Design and speed',
      summary: 'Embed or reference, the patterns worth knowing, the traps that kill performance, and rules the database enforces.',
      blocks: [
        { t: 'h', text: 'The one question that drives design' },
        { t: 'p', text: '**Data modelling** means deciding what goes in which document. In table design you usually start from the data and remove every repeated fact. In MongoDB you start from the screens and features: **data that is read together should usually be stored together.**' },
        { t: 'steps', items: [
          { title: 'List the operations', text: 'For the shop: show a product page, place an order, list my orders, update a price.' },
          { title: 'Estimate how often', text: 'Product pages are read thousands of times per price change.' },
          { title: 'Estimate how big', text: 'An order has a few items. A popular product may collect 50,000 reviews.' },
          { title: 'Choose embed or reference', text: 'Decide per relationship, then add indexes for the common reads.' },
        ] },
        { t: 'h3', text: 'Estimating size, with numbers' },
{ t: 'p', text: '"How big can it get?" sounds vague until you do the sum once. Measure one child, then see how many fit in the 16 MB limit. This is plain JavaScript, run with `node`.' },
{ t: 'code', lang: 'js', title: 'size.js', code: `const review = { by: 'c1', stars: 5, text: 'x'.repeat(200) };
const bytes = Buffer.byteLength(JSON.stringify(review));
const limit = 16 * 1024 * 1024;

console.log(bytes, 'bytes per review');
console.log(Math.floor(limit / bytes), 'reviews would fill one document');`, output: `231 bytes per review
72628 reviews would fill one document`, notes: [{ line: 2, text: 'JSON size is only an estimate of the BSON size, which is close enough here' }] },
{ t: 'p', text: 'So a popular product with 50,000 reviews would hold about 11 MB in **one document**, sent over the network every time someone opens the product page. It would still be inside the limit and already far too slow. That is why the answer is "reference", long before the limit is reached.' },
        { t: 'h', text: 'Two tools: embed and reference' },
        { t: 'codetabs', tabs: [
          { label: 'Embed', lang: 'js', code: `// customers
{
  _id: 'c1',
  name: 'Asha Verma',
  addresses: [
    { label: 'home', city: 'Pune', pin: '411001' },
    { label: 'work', city: 'Mumbai', pin: '400001' }
  ]
}`, notes: [
            { line: 5, text: 'Addresses live inside the customer. One read gets everything' },
          ] },
          { label: 'Reference', lang: 'js', code: `// customers
{ _id: 'c1', name: 'Asha Verma' }

// orders
{ _id: 'o1', customerId: 'c1', total: 4599 }
{ _id: 'o3', customerId: 'c1', total: 1798 }`, notes: [
            { line: 5, text: 'The order stores only the id. Reading the name needs a second lookup' },
          ] },
        ] },
        { t: 'p', text: 'To follow a reference you either run a second query, or ask the server to join with `$lookup`, a step of the aggregation pipeline (its own lecture). MongoDB does not check that the referenced document exists. There are no foreign keys, so that is your code\'s job.' },
        { t: 'table', title: 'Embed or reference?', head: ['Question', 'Embed if', 'Reference if'], rows: [
          ['Read together?', 'Almost always', 'Often read alone'],
          ['How many children?', 'Few, with a clear upper limit', 'Many or unlimited'],
          ['Changes?', 'Rarely, or with the parent', 'Often and independently'],
          ['Shared?', 'Belongs to one parent', 'Used by many parents'],
          ['Atomic update needed?', 'Yes, comes free', 'Needs a transaction'],
        ] },
        { t: 'hand', text: 'If that table feels like a lot, ask two things first. Do I almost always read these together? Can this list grow without limit? "Yes" then "no" means embed. If it can grow forever, reference it, whatever the first answer was.' },
        { t: 'h', text: 'Relationship shapes' },
        { t: 'table', title: 'Typical choices', head: ['Shape', 'Shop example', 'Usual design'], rows: [
          ['One to one', 'Product and its specs', 'Embed'],
          ['One to few', 'Customer and addresses', 'Embed an array'],
          ['One to many', 'Customer and orders', 'Child stores `customerId`'],
          ['One to huge', 'Server and log lines', 'Child stores parent id'],
          ['Many to many', 'Products and wishlists', 'Array of ids on one side'],
        ] },
        { t: 'callout', kind: 'mistake', title: 'The unbounded array', text: 'Putting every order ID, comment or log line into an array on the parent looks neat in a demo. In production the document keeps growing, every read drags the whole array along, indexes on it bloat, and one day writes fail at the 16 MB limit. If an array can grow forever, store the children in their own collection.' },
        { t: 'h', text: 'Design patterns you should know' },
        { t: 'h3', text: 'Snapshot (extended reference)' },
        { t: 'p', text: 'Our orders keep `productId` and also copy `name` and `price`. This is on purpose. If the keyboard price rises next month, an old invoice must still show what Asha paid. Storing a copy of data is called **denormalization**.' },
        { t: 'diagram', kind: 'flow', title: 'A price change does not rewrite history', direction: 'row', steps: [
          { label: 'products p1', sub: 'price 3499', tone: 'green' },
          { label: 'order o1', sub: 'copies 3499', tone: 'amber' },
          { label: 'p1 updated', sub: 'price 3999', tone: 'green' },
          { label: 'order o1', sub: 'still 3499', tone: 'amber' },
        ], edges: ['checkout', 'later', 'unchanged'] },
        { t: 'hand', text: 'Copying data sounds like a mistake if you have studied SQL. Here it is the whole point. A printed bill does not change when the shop raises its prices, and neither should an old order.' },
        { t: 'p', text: 'The rule of thumb: copy fields that are historical facts or that almost never change. If a copied value must stay current everywhere, you now have to update every copy.' },
        { t: 'h3', text: 'Subset' },
        { t: 'p', text: 'A product page shows five recent reviews, not fifty thousand. Keep a small recent set inside the product and all reviews in a `reviews` collection.' },
        { t: 'code', lang: 'js', title: 'keep only the latest five', code: `const review = { by: 'c1', stars: 5, text: 'Great keys' };

db.reviews.insertOne({ productId: 'p1', ...review });

db.products.updateOne(
  { _id: 'p1' },
  {
    $push: { recentReviews: { $each: [review], $slice: -5 } },
    $inc: { reviewCount: 1, starTotal: review.stars }
  }
);`, notes: [
          { line: 3, text: 'The full history goes to its own collection' },
          { line: 8, text: '`$slice: -5` trims the array to the last five after pushing' },
          { line: 9, text: 'This line is the computed pattern, explained next' },
        ] },
        { t: 'h3', text: 'Computed' },
        { t: 'p', text: 'Instead of adding up thousands of reviews on every page view, keep running totals (`reviewCount`, `starTotal`) and update them on write. The average is then a single division. Worth it when reads far outnumber writes.' },
        { t: 'h3', text: 'More patterns, in one line each' },
        { t: 'table', head: ['Pattern', 'Idea', 'Use when'], rows: [
          ['Bucket', 'Group many small readings into one document per hour or day', 'Sensor or metric data. Also see time series collections'],
          ['Attribute', 'Turn many optional fields into `[{ k, v }]` pairs', 'Searching across very varied product specs'],
          ['Polymorphic', 'Different shapes in one collection with a type field', 'Our `products` with `category`'],
          ['Outlier', 'Handle the rare huge case separately and flag it', 'One celebrity product among normal ones'],
          ['Schema version', 'Store `schemaVersion` in each document', 'Changing shape without stopping the app'],
          ['Tree (parent or path)', 'Store `parentId` or an `ancestors` array', 'Category trees, threaded comments'],
        ] },
        { t: 'analogy', title: 'Your phone contacts', text: 'A contact card holds a few phone numbers inside it (embed). It does not hold every message you ever exchanged; those live in the messaging app and point back to the contact (reference). The chat list shows just the last message (subset).' },
        { t: 'h', text: 'Schema validation: rules the server enforces' },
        { t: 'p', text: 'Your app can have bugs, and someone can edit data from the shell. **Schema validation** makes the server itself reject bad documents. The rules are written with `$jsonSchema`.' },
        { t: 'code', lang: 'js', title: 'add rules to products', code: `db.runCommand({
  collMod: 'products',
  validator: { $jsonSchema: {
    bsonType: 'object',
    required: ['name', 'category', 'price', 'stock'],
    properties: {
      name: { bsonType: 'string', minLength: 2 },
      category: { enum: ['electronics', 'books', 'clothing'] },
      price: { minimum: 0,
               bsonType: ['int', 'long', 'double', 'decimal'] },
      stock: { bsonType: 'int', minimum: 0 },
      tags: { bsonType: 'array', uniqueItems: true,
              items: { bsonType: 'string' } }
    }
  } },
  validationLevel: 'strict',
  validationAction: 'error'
})`, notes: [
          { line: 2, text: '`collMod` changes an existing collection. Use `createCollection` for a new one' },
          { line: 5, text: 'These fields must be present' },
          { line: 8, text: 'Only these values are allowed' },
          { line: 9, text: 'Several accepted number types' },
          { line: 16, text: 'Which writes are checked' },
          { line: 17, text: 'What to do on failure' },
        ] },
        { t: 'code', lang: 'js', title: 'a bad insert', code: `try {
  db.products.insertOne({
    _id: 'bad', name: 'X', category: 'toys', price: -5, stock: 1
  })
} catch (e) {
  print(e.message)
  printjson(e.errInfo.details)
}`, output: `Document failed validation
{ operatorName: '$jsonSchema',
  schemaRulesNotSatisfied: [ ... name: minLength,
    price: minimum, category: enum ... ] }   // trimmed`, notes: [
          { line: 7, text: '`errInfo` tells you exactly which rule failed for which field' },
        ] },
        { t: 'table', title: 'Levels and actions', head: ['Setting', 'Behaviour'], rows: [
          ['`validationLevel: strict`', 'Default. Checks all inserts and updates'],
          ['`validationLevel: moderate`', 'Existing invalid documents may still be updated'],
          ['`validationLevel: off`', 'No checking'],
          ['`validationLevel: constraint`', 'New in 9.0: also guarantees no existing document breaks the rules'],
          ['`validationAction: error`', 'Default. Reject the write'],
          ['`validationAction: warn`', 'Allow it, but write a warning to the server log'],
        ] },
        { t: 'callout', kind: 'tip', title: 'Adding rules to a live collection', text: 'Existing documents are not checked when you add `strict` or `moderate` rules. Find offenders first with `db.products.find({ $nor: [ yourRule ] })`, where `yourRule` is the `{ $jsonSchema: ... }` object. A safe rollout is `warn`, then fix the data, then `error`.' },
        { t: 'h', text: 'Uniqueness is not part of the schema' },
        { t: 'p', text: '`$jsonSchema` looks at one document at a time, so it cannot say "no two customers share an email". That needs a **unique index**. An index is a sorted lookup structure, covered fully in the next lecture.' },
        { t: 'code', lang: 'js', code: `db.customers.createIndex({ email: 1 }, { unique: true })

db.customers.insertOne({ email: 'asha@example.com' })
// E11000 duplicate key error ... dup key: { email: "asha@example.com" }`, notes: [
          { line: 1, text: 'From now on the server refuses duplicate emails, even under concurrency' },
        ] },
        { t: 'h', text: 'Changing the schema later' },
        { t: 'p', text: 'There is no `ALTER TABLE` to run, but old documents do not change on their own. Either make your code understand both shapes (check `schemaVersion`) and upgrade documents as they are touched, or run a one-time migration script with `updateMany` in batches.' },
        { t: 'hand', text: 'Flexible schema means the migration is your job, not that it disappears.' },
        { t: 'h', text: 'Worked examples: many-to-many and trees' },
        { t: 'p', text: 'A customer can wishlist many products, and a product can be on many wishlists. Store the ids on the side with the smaller, bounded list.' },
        { t: 'code', lang: 'js', title: 'wishlist with an array of references', code: `db.wishlists.insertOne(
  { _id: 'w1', customerId: 'c1', productIds: ['p5', 'p6'] }
)

const list = db.wishlists.findOne({ _id: 'w1' })
db.products.find({ _id: { $in: list.productIds } }, { name: 1 })

db.wishlists.find({ productIds: 'p5' })`, notes: [
          { line: 2, text: 'A person wishlists dozens of items, not millions, so the array stays small' },
          { line: 6, text: 'One `$in` query fetches all products. Never loop with one query per id' },
          { line: 8, text: 'The reverse question: who wants p5? Index `productIds` for it' },
        ] },
        { t: 'p', text: 'Categories form a tree: keyboards belong to computers, which belong to electronics. The simplest design stores the parent on each node.' },
        { t: 'diagram', kind: 'tree', title: 'Parent references', root: { label: 'electronics', sub: 'parent: null', tone: 'violet', children: [
          { label: 'computers', sub: 'parent: electronics', tone: 'cyan', children: [
            { label: 'keyboards', sub: 'parent: computers', tone: 'green' },
          ] },
        ] } },
        { t: 'p', text: 'Finding direct children is a simple `find({ parent })`. To walk all the way up or down, use the `$graphLookup` aggregation stage, or store an `ancestors` array on each category so "everything under electronics" is one indexed query.' },
        { t: 'h', text: 'Special collections for time-based data' },
        { t: 'p', text: 'Page views, sensor readings and stock prices arrive constantly and are queried by time. A **time series collection** groups them into buckets for you, which saves space and speeds up range queries.' },
        { t: 'code', lang: 'js', code: `db.createCollection('pageViews', {
  timeseries: {
    timeField: 'at',
    metaField: 'productId',
    granularity: 'minutes'
  },
  expireAfterSeconds: 2592000
})

db.pageViews.insertOne({ at: new Date(), productId: 'p1', ms: 120 })`, notes: [
          { line: 3, text: 'The Date field of each measurement (required)' },
          { line: 4, text: 'What the series is about. Readings with the same value are stored together' },
          { line: 7, text: 'Delete data automatically after 30 days' },
          { line: 10, text: 'You insert and query single measurements as usual' },
        ] },
        { t: 'p', text: 'For files such as images or PDFs, store them in object storage (for example Amazon S3) and keep only the URL in the document. MongoDB has **GridFS** for splitting large files into chunks when they must live in the database.' },
        { t: 'quiz', q: 'A blog post can receive unlimited comments. Where should comments go?', options: ['Embedded array inside the post', 'Their own collection with a `postId`', 'Inside the author document', 'In a string field on the post'], answer: 1, why: 'Unbounded growth calls for referencing. You can still keep a few recent comments inside the post.' },
        { t: 'quiz', q: 'Why does an order copy the product price instead of only the productId?', options: ['To avoid using indexes', 'Because references are not supported', 'The order must keep the price paid, even if the product changes', 'To make documents bigger'], answer: 2, why: 'The price at purchase time is a historical fact of the order.' },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Write a `$jsonSchema` validator for a `reviews` collection: `productId`, `rating` from 1 to 5 as an integer, and `createdAt` as a date. Correct result: a rating of 6 or `"5"` is rejected with a validation error, a valid review is accepted.' },
        { t: 'qa', title: 'Interview favourites', items: [
          { q: 'When would you embed and when would you reference?', a: 'Embed when the child belongs to one parent, is bounded in size and is read with it. Reference when the child is large or unbounded, shared, or queried and updated on its own.' },
          { q: 'Does MongoDB support joins and foreign keys?', a: 'It supports left outer joins through the `$lookup` aggregation stage. It has no foreign key constraints, so referential integrity is handled by the application, possibly with transactions.' },
          { q: 'How do you enforce a schema in MongoDB?', a: 'On the server with `$jsonSchema` validation plus unique indexes. In the application, with a library such as Mongoose. Server rules apply to every client.' },
          { q: 'What is denormalization and what does it cost?', a: 'Storing the same data in more than one place to make reads cheaper. The cost is more storage and having to update copies, or accepting that they are historical.' },
        ] },
        { t: 'keypoints', items: [
          'Design from your queries: read together, store together.',
          'Embed small, bounded, owned data; reference large, shared or independent data.',
          'Never let an array grow without limit.',
          'Snapshot, subset, computed and bucket patterns solve common problems.',
          'Use `$jsonSchema` validation and unique indexes to protect data.',
        ] },
      ],
    },
    // ───────────────────────── 6
    {
      id: 'indexes-and-explain', title: 'Indexes and explain()', minutes: 20, part: 'Part 2 · Design and speed',
      summary: 'Why queries get slow, how a B-tree fixes it, compound index order, index types, and reading query plans.',
      blocks: [
        { t: 'h', text: 'Without an index, MongoDB reads everything' },
        { t: 'p', text: 'Ask for the orders of customer c1 and, by default, the server opens every document in `orders` and checks it. That is a **collection scan**. With six orders you will not notice. With six million, your page takes seconds.' },
        { t: 'p', text: 'An **index** is a separate, sorted list of field values, each pointing to its document. Sorted data can be searched by repeatedly halving the range, so a few steps replace millions of checks.' },
        { t: 'analogy', title: 'The index at the back of a textbook', text: 'To find "recursion" you do not read 600 pages. You look in the alphabetical index, see the page numbers, and jump there. The price: the index takes paper, and it must be redone whenever the book changes.' },
        { t: 'diagram', kind: 'tree', title: 'A B-tree index on customerId (simplified)', caption: 'The server walks from the top to the right leaf, then reads neighbouring entries in order.', root: { label: 'c3 | c6', sub: 'root', tone: 'violet', children: [
          { label: 'c1 c2', sub: 'to o1, o2 ...', tone: 'green' },
          { label: 'c3 c4 c5', sub: 'leaf', tone: 'cyan' },
          { label: 'c6 c7', sub: 'leaf', tone: 'cyan' },
        ] } },
        { t: 'h', text: 'See what your query does with explain()' },
        { t: 'p', text: 'Never guess. Add `.explain(\'executionStats\')` and the server reports how it ran the query. Reseed, then try:' },
        { t: 'code', lang: 'js', title: 'before the index', code: `db.orders.find({ customerId: 'c1', status: 'delivered' })
  .sort({ createdAt: -1 })
  .explain('executionStats')`, output: `// trimmed to the parts that matter
winningPlan: { stage: 'SORT', inputStage: { stage: 'COLLSCAN' } }
nReturned: 2
totalKeysExamined: 0
totalDocsExamined: 6`, notes: [
          { line: 3, text: 'Runs the query and reports the plan and the work done' },
        ] },
        { t: 'code', lang: 'js', title: 'create the index and run again', code: `db.orders.createIndex({ customerId: 1, status: 1, createdAt: -1 })`, output: `// same explain, trimmed
winningPlan: { stage: 'FETCH', inputStage: { stage: 'IXSCAN' } }
nReturned: 2
totalKeysExamined: 2
totalDocsExamined: 2`, notes: [
          { line: 1, text: '`1` is ascending, `-1` is descending' },
        ] },
        { t: 'table', title: 'Plan stages to recognise (read from the inside out)', head: ['Stage', 'Meaning', 'Good or bad'], rows: [
          ['`COLLSCAN`', 'Read every document', 'Bad on large collections'],
          ['`IXSCAN`', 'Walk an index', 'Good'],
          ['`FETCH`', 'Load documents found in the index', 'Normal'],
          ['`SORT`', 'Sort in memory', 'Avoid if possible'],
          ['`PROJECTION_COVERED`', 'Answered from the index alone', 'Excellent'],
        ] },
        { t: 'callout', kind: 'remember', title: 'The health check', text: 'Compare `totalDocsExamined` with `nReturned`. Close to 1 to 1 is healthy. Examining 100,000 documents to return 10 means the index is missing or poorly chosen.' },
        { t: 'h', text: 'Compound indexes and why order matters' },
        { t: 'p', text: 'An index on several fields is a **compound index**. It is sorted by the first field, then by the second within each first value, and so on.' },
        { t: 'table', title: 'Entries in { customerId: 1, status: 1, createdAt: -1 }', head: ['customerId', 'status', 'createdAt', 'points to'], rows: [
          ['c1', 'delivered', '2026-11-12', 'o5'],
          ['c1', 'delivered', '2026-09-05', 'o1'],
          ['c1', 'shipped', '2026-10-03', 'o3'],
          ['c2', 'cancelled', '2026-10-10', 'o4'],
          ['c2', 'delivered', '2026-09-18', 'o2'],
          ['c2', 'pending', '2026-11-25', 'o6'],
        ] },
        { t: 'p', text: 'All of c1 sits together, so queries on `customerId`, or `customerId` plus `status`, use this index well. A query on `status` alone does not, because "delivered" entries are scattered. This is the **prefix rule**: the leftmost fields must be used.' },
        { t: 'hand', text: 'A phone book sorted by surname, then first name, is great for "all the Sharmas" and for "Priya Sharma". It is useless for "everyone called Priya", because they are scattered through the whole book. A compound index behaves the same way.' },
        { t: 'h3', text: 'The ESR guideline: Equality, Sort, Range' },
        { t: 'p', text: 'Order the fields as: ones you match exactly, then the one you sort by, then ones you filter with a range such as `$gt`. Consider "electronics over 500, sorted by name".' },
        { t: 'code', lang: 'js', title: 'ESR in action', code: `db.products.createIndex({ category: 1, name: 1, price: 1 })

db.products.find({ category: 'electronics', price: { $gt: 500 } })
  .sort({ name: 1 })
  .explain('executionStats')
// FETCH <- IXSCAN, no SORT stage
// keys examined 3, docs examined 3, returned 3`, notes: [
          { line: 1, text: 'E = category, S = name, R = price' },
          { line: 4, text: 'The index is already in name order within electronics, so no sorting is needed' },
        ] },
        { t: 'hand', text: 'Why sort before range? Once the category is fixed, the entries are already lined up by name, so MongoDB reads down the line and skips the cheap ones. Put price first and the matches come out in price order, so they must be sorted again.' },
        { t: 'p', text: 'It is a guideline, not a law. If the range filter removes nearly everything, putting it before the sort field can win. Test with `explain`.' },
        { t: 'h3', text: 'Covered queries' },
        { t: 'code', lang: 'js', code: `db.orders.find(
  { customerId: 'c1' },
  { _id: 0, status: 1, createdAt: 1 }
).explain('executionStats')
// PROJECTION_COVERED, totalDocsExamined: 0`, notes: [
          { line: 3, text: 'Every requested field is inside the index. `_id` must be excluded' },
        ] },
        { t: 'h', text: 'Index types' },
        { t: 'table', head: ['Type', 'Create with', 'For'], rows: [
          ['Default', 'exists on `_id`', 'Lookup by id, uniqueness'],
          ['Single field', '`{ price: 1 }`', 'Filter or sort on one field'],
          ['Compound', '`{ category: 1, price: 1 }`', 'Several fields together'],
          ['Multikey', 'index any array field', 'One entry per array element'],
          ['Unique', '`{ unique: true }`', 'No duplicates'],
          ['Partial', '`partialFilterExpression`', 'Index only some documents'],
          ['TTL', '`expireAfterSeconds`', 'Delete old documents automatically'],
          ['Text', "`{ name: 'text' }`", 'Simple word search'],
          ['2dsphere', "`{ location: '2dsphere' }`", 'Geographic "near me" queries'],
          ['Hashed', "`{ userId: 'hashed' }`", 'Even spreading when sharding'],
          ['Wildcard', "`{ 'specs.$**': 1 }`", 'Unpredictable field names'],
        ] },
        { t: 'code', lang: 'js', title: 'the useful options', code: `db.products.createIndex({ tags: 1 })

db.orders.createIndex(
  { createdAt: 1 },
  { partialFilterExpression: { status: 'pending' } }
)

db.sessions.createIndex(
  { createdAt: 1 },
  { expireAfterSeconds: 3600 }
)`, notes: [
          { line: 1, text: 'Becomes multikey automatically because tags is an array' },
          { line: 5, text: 'Small index holding only pending orders. Queries must include that condition to use it' },
          { line: 10, text: 'Removes sessions about an hour after `createdAt`. A background task runs roughly every 60 seconds' },
        ] },
        { t: 'h3', text: 'Text search' },
        { t: 'code', lang: 'js', code: `db.products.createIndex({ name: 'text', tags: 'text' })

db.products.find(
  { $text: { $search: 'code javascript' } },
  { name: 1, score: { $meta: 'textScore' } }
).sort({ score: { $meta: 'textScore' } })`, output: `[
  { _id: 'p6', name: 'Eloquent JavaScript', score: 1.85 },
  { _id: 'p3', name: 'Clean Code', score: 0.75 }
]`, notes: [
          { line: 1, text: 'A collection can have only one text index' },
          { line: 4, text: 'Matches either word, ranked by relevance' },
        ] },
        { t: 'callout', kind: 'info', text: 'For autocomplete, typo tolerance or AI similarity search, look at **MongoDB Search** and **Vector Search**. They are available in Atlas and, since version 8.2, for self-managed servers through an extra process called `mongot`.' },
        { t: 'h', text: 'Indexes are not free' },
        { t: 'list', items: [
          'Every insert, delete, and update of an indexed field must also update the index, so writes get slower.',
          'Indexes take disk space and compete for memory. They work best when they fit in RAM.',
          'A collection allows at most 64 indexes. Needing many is a design warning.',
          'Low-selectivity fields (a boolean that is mostly `false`) rarely help on their own.',
          'Negations (`$ne`, `$nin`) and regexes that are not anchored with `^` use indexes poorly.',
        ] },
        { t: 'code', lang: 'js', title: 'manage indexes', code: `db.orders.getIndexes()
db.orders.aggregate([{ $indexStats: {} }])
db.orders.hideIndex('createdAt_1')
db.orders.unhideIndex('createdAt_1')
db.orders.dropIndex('createdAt_1')`, notes: [
          { line: 2, text: 'Shows how often each index has been used' },
          { line: 3, text: 'The planner ignores it, but it stays up to date: a safe trial before dropping' },
        ] },
        { t: 'hand', text: 'Index for the queries you actually run, not for every field you can see.' },
        { t: 'diagram', kind: 'cells', title: 'Looking for c2 in a sorted index: 6 entries, one jump and a short walk', rows: [
      { label: 'index keys', cells: ['c1', 'c1', 'c1', 'c2', 'c2', 'c2'], highlight: [3, 4, 5], pointers: [{ index: 3, label: 'jump here' }, { index: 5, label: 'stop after' }] },
      { label: 'points to', cells: ['o5', 'o1', 'o3', 'o4', 'o2', 'o6'], highlight: [3, 4, 5] },
    ] },
        { t: 'h', text: 'How MongoDB chooses an index' },
        { t: 'p', text: 'When several indexes could serve a query, the **query planner** tries the candidates briefly, picks the one that produces results with the least work, and caches that choice for queries of the same shape. `explain` lists the losers under `rejectedPlans`.' },
        { t: 'diagram', kind: 'flow', title: 'From query to plan', direction: 'col', steps: [
          { label: 'Query arrives', sub: 'filter, sort, projection', tone: 'violet' },
          { label: 'Cached plan?', sub: 'same query shape seen before', tone: 'cyan' },
          { label: 'Otherwise trial run', sub: 'candidate indexes compete', tone: 'amber' },
          { label: 'Winner executes', sub: 'and is cached', tone: 'green' },
        ] },
        { t: 'h3', text: 'Sort direction in compound indexes' },
        { t: 'p', text: 'A single-field index can be read forwards or backwards, so direction does not matter there. In a compound index it can: `{ category: 1, price: -1 }` supports sorting by category ascending with price descending, or the exact reverse of both, but not both ascending without an extra sort (unless category is fixed by equality).' },
        { t: 'h3', text: 'Two more indexes you may need' },
        { t: 'code', lang: 'js', code: `db.customers.createIndex(
  { email: 1 },
  { unique: true, collation: { locale: 'en', strength: 2 } }
)

db.products.createIndex({ 'specs.$**': 1 })`, notes: [
          { line: 3, text: 'Case-insensitive uniqueness: Asha@ and asha@ count as the same email' },
          { line: 6, text: 'Wildcard index: covers whatever field appears under `specs`' },
        ] },
        { t: 'callout', kind: 'warn', title: 'Adding an index to a big live collection', text: 'The server builds indexes while still accepting reads and writes, locking the collection only briefly at the start and end. The build still uses CPU, memory and disk, so schedule it for a quiet period and never let every app instance trigger it at startup.' },
        { t: 'h', text: 'Practice: which index would you create?' },
        { t: 'qa', title: 'Decide first, then open', items: [
          { q: 'Admin screen: the latest 10 delivered orders.', a: "`{ status: 1, createdAt: -1 }`. Equality on status, then the sort field. The server reads just the first 10 entries and stops." },
          { q: 'Login by email, which must be unique.', a: "`{ email: 1 }` with `unique: true`. One index gives both speed and the rule." },
          { q: 'Category page sorted by price, with a minimum rating filter.', a: "`{ category: 1, price: 1, rating: 1 }`: equality, sort, range." },
          { q: 'Queries filter by customerId alone, and by customerId with status. How many indexes?', a: 'One. `{ customerId: 1, status: 1 }` serves both thanks to the prefix rule, so a separate `{ customerId: 1 }` is redundant.' },
        ] },
        { t: 'table', title: 'Reading explain: fields to check', head: ['Field', 'Tells you'], rows: [
          ['`winningPlan`', 'The stages that were chosen'],
          ['`indexName`', 'Which index was used'],
          ['`indexBounds`', 'How narrow the scanned range was'],
          ['`nReturned`', 'Documents in the result'],
          ['`totalKeysExamined`', 'Index entries read'],
          ['`totalDocsExamined`', 'Documents loaded'],
          ['`executionTimeMillis`', 'Time taken on the server'],
        ] },
        { t: 'p', text: 'In `indexBounds`, `[MinKey, MaxKey]` means "every value": the index did not narrow that field at all. Tight bounds such as `["c1", "c1"]` are what you want on the leading fields.' },
        { t: 'quiz', q: 'With the index `{ category: 1, price: 1 }`, which query benefits least?', options: ['Filter by category', 'Filter by category and price', 'Filter by price only', 'Filter by category and sort by price'], answer: 2, why: 'Price is not a prefix of the index, so its values are not in one sorted run.' },
        { t: 'quiz', q: '`explain` shows nReturned 5 and totalDocsExamined 80000. What is the best next step?', options: ['Add more RAM', 'Create or improve an index for this query', 'Use `skip`', 'Switch off validation'], answer: 1, why: 'The server does far more work than the result needs, which an appropriate index fixes.' },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Reseed, then run `db.products.find({ category: "books" }).sort({ price: 1 }).explain("executionStats")`, create the index you think fits, and run it again. Correct result: before, you see `COLLSCAN` and `SORT`. After `{ category: 1, price: 1 }`, you see `IXSCAN`, no `SORT`, and documents examined equal to documents returned.' },
        { t: 'qa', title: 'Interview favourites', items: [
          { q: 'What is a covered query?', a: 'One where the filter and the returned fields are all in the index, so no documents are fetched (`totalDocsExamined: 0`).' },
          { q: 'Explain the ESR rule.', a: 'In a compound index put equality fields first, then sort fields, then range fields. This narrows the scan and lets the index supply the sort order.' },
          { q: 'What is a multikey index?', a: 'An index on an array field, holding one entry per element. A compound index can include at most one array field per document.' },
          { q: 'How do you find slow queries?', a: 'Use the database profiler or slow query log (and Atlas Performance Advisor), then run `explain` on the offenders.' },
        ] },
        { t: 'keypoints', items: [
          'An index is a sorted B-tree structure that avoids collection scans.',
          'Use `explain(\'executionStats\')`: look for IXSCAN and compare examined with returned.',
          'Compound indexes follow the prefix rule; order fields by ESR.',
          'Unique, partial, TTL, multikey and text indexes solve specific jobs.',
          'Every index costs writes and memory, so keep only the useful ones.',
        ] },
      ],
    },
    // ───────────────────────── 7
    {
      id: 'aggregation-pipeline', title: 'The aggregation pipeline', minutes: 23, part: 'Part 3 · Beyond simple queries',
      summary: 'Reports and analytics step by step: match, group, sort, unwind, lookup, facets, window functions and tuning.',
      blocks: [
        { t: 'h', text: 'When find() is not enough' },
        { t: 'p', text: '`find` returns documents as they are. But a manager asks: "Who are our top customers? What sold best? What is revenue per month?" Those need calculation across documents. **Aggregation** does that inside the database.' },
        { t: 'p', text: 'An aggregation **pipeline** is an array of **stages**. Documents flow into the first stage, and the output of each stage is the input of the next. If you have chained `filter`, `map` and `reduce` on arrays in JavaScript, you already have the right picture.' },
        { t: 'analogy', title: 'An assembly line', text: 'Raw items enter one end. One station throws away the rejects, the next sorts them into boxes, the next counts each box, the last puts the boxes in order. Each station only sees what the previous one passed on.' },
        { t: 'table', title: 'Core stages', head: ['Stage', 'Does', 'Like'], rows: [
          ['`$match`', 'Keep documents that pass a filter', '`filter`'],
          ['`$group`', 'Combine documents by a key', '`reduce`'],
          ['`$project`', 'Choose or reshape fields', '`map`'],
          ['`$set` / `$addFields`', 'Add fields, keep the rest', '`map` with spread'],
          ['`$sort`', 'Order documents', '`sort`'],
          ['`$limit` / `$skip`', 'Cut the list', '`slice`'],
          ['`$unwind`', 'One output per array element', '`flatMap`'],
          ['`$lookup`', 'Bring in matching documents from another collection', 'a join'],
        ] },
        { t: 'h', text: 'Worked example: top customers' },
        { t: 'p', text: 'Goal: for each customer, the number of orders and total money spent, ignoring cancelled orders, biggest spender first. Reseed, then we build it one stage at a time.' },
        { t: 'h3', text: 'Stage 1: $match' },
        { t: 'code', lang: 'js', code: `db.orders.aggregate([
  { $match: { status: { $ne: 'cancelled' } } }
])`, notes: [
          { line: 2, text: 'Same filter language as `find`' },
        ] },
        { t: 'table', title: 'After $match: 5 of 6 orders (o4 removed)', head: ['_id', 'customerId', 'total'], rows: [
          ['o1', 'c1', '4599'],
          ['o2', 'c2', '16898'],
          ['o3', 'c1', '1798'],
          ['o5', 'c1', '1000'],
          ['o6', 'c2', '3499'],
        ] },
        { t: 'h3', text: 'Stage 2: $group' },
        { t: 'code', lang: 'js', code: `{ $group: {
    _id: '$customerId',
    orders: { $sum: 1 },
    spent: { $sum: '$total' },
    avg: { $avg: '$total' }
} }`, notes: [
          { line: 2, text: "The group key. `'$customerId'` (with `$` and quotes) means the value of that field" },
          { line: 3, text: 'Add 1 per document: a count' },
          { line: 4, text: 'Add up the totals within the group' },
        ] },
        { t: 'hand', text: '`_id` inside `$group` is not a document id. It means "make one pile for each different value of this". The `$` in `\'$customerId\'` says "look up that field". Leave it out and everything lands in one pile labelled with the word itself.' },
        { t: 'diagram', kind: 'tree', title: 'How $group buckets the five orders', root: { label: '$group by customerId', tone: 'violet', children: [
          { label: 'c1', sub: 'spent 7397', tone: 'cyan', children: [
            { label: 'o1', sub: '4599' }, { label: 'o3', sub: '1798' }, { label: 'o5', sub: '1000' },
          ] },
          { label: 'c2', sub: 'spent 20397', tone: 'green', children: [
            { label: 'o2', sub: '16898' }, { label: 'o6', sub: '3499' },
          ] },
        ] } },
        { t: 'table', title: 'Common accumulators inside $group', head: ['Accumulator', 'Gives'], rows: [
          ['`$sum`, `$avg`', 'Total and average'],
          ['`$min`, `$max`', 'Smallest and largest'],
          ['`$count: {}`', 'Number of documents'],
          ['`$first`, `$last`', 'First or last in the current order (sort before grouping)'],
          ['`$push`', 'Array of all values'],
          ['`$addToSet`', 'Array of distinct values'],
          ['`$topN`, `$bottomN`', 'Best or worst N by a sort order'],
        ] },
        { t: 'callout', kind: 'tip', title: 'One total for everything', text: 'Use `_id: null` to put all documents into a single group, for example total revenue of the shop.' },
        { t: 'h3', text: 'Stages 3 to 6: sort, join, flatten, tidy' },
        { t: 'code', lang: 'js', title: 'the complete pipeline', code: `db.orders.aggregate([
  { $match: { status: { $ne: 'cancelled' } } },
  { $group: { _id: '$customerId',
              orders: { $sum: 1 }, spent: { $sum: '$total' } } },
  { $sort: { spent: -1 } },
  { $lookup: { from: 'customers', localField: '_id',
               foreignField: '_id', as: 'customer' } },
  { $unwind: '$customer' },
  { $project: { _id: 0, name: '$customer.name',
                orders: 1, spent: 1 } }
])`, output: `[
  { orders: 2, spent: 20397, name: 'Ravi Kumar' },
  { orders: 3, spent: 7397, name: 'Asha Verma' }
]`, notes: [
          { line: 5, text: 'Biggest spender first' },
          { line: 6, text: 'For each document, find customers whose `_id` equals ours' },
          { line: 7, text: 'The matches arrive as an array in `customer`' },
          { line: 8, text: 'Turn the one-element array into a plain object' },
          { line: 9, text: 'Final shape: rename and drop what the screen does not need' },
        ] },
        { t: 'diagram', kind: 'flow', title: 'Document count at each stage', direction: 'col', steps: [
          { label: 'orders', sub: '6 documents', tone: 'gray' },
          { label: '$match', sub: '5: cancelled removed', tone: 'violet' },
          { label: '$group', sub: '2: one per customer', tone: 'cyan' },
          { label: '$sort', sub: '2: c2 before c1', tone: 'pink' },
          { label: '$lookup + $unwind', sub: '2: customer attached', tone: 'amber' },
          { label: '$project', sub: '2: name, orders, spent', tone: 'green' },
        ] },
        { t: 'h', text: '$unwind: opening up arrays' },
        { t: 'p', text: 'Best sellers live inside the `items` arrays. `$unwind` makes one copy of the document for each element, so they can be grouped.' },
        { t: 'diagram', kind: 'flow', title: '$unwind on order o1', direction: 'row', steps: [
          { label: 'o1', sub: 'items: [kb, book]', tone: 'violet' },
          { label: 'o1', sub: 'items: kb', tone: 'cyan' },
          { label: 'o1', sub: 'items: book', tone: 'cyan' },
        ], edges: ['$unwind', 'and'] },
        { t: 'hand', text: '`$unwind` changes nothing in the database. While the pipeline runs, it photocopies the order once per item so `$group` can count items one by one. Careful: `total` is now on every copy, so adding it up would count it twice.' },
        { t: 'code', lang: 'js', title: 'top three products by revenue', code: `db.orders.aggregate([
  { $match: { status: { $ne: 'cancelled' } } },
  { $unwind: '$items' },
  { $group: {
      _id: '$items.name',
      units: { $sum: '$items.qty' },
      revenue: { $sum: {
        $multiply: ['$items.price', '$items.qty'] } }
  } },
  { $sort: { revenue: -1 } },
  { $limit: 3 }
])`, output: `[
  { _id: '27-inch Monitor', units: 1, revenue: 15999 },
  { _id: 'Mechanical Keyboard', units: 2, revenue: 6998 },
  { _id: 'Wireless Mouse', units: 3, revenue: 2697 }
]`, notes: [
          { line: 3, text: 'Now each document has a single item object' },
          { line: 8, text: 'An **expression**: calculate a value per document before summing' },
        ] },
        { t: 'callout', kind: 'warn', text: '`$unwind` drops documents whose array is empty or missing. Keep them with `{ $unwind: { path: \'$items\', preserveNullAndEmptyArrays: true } }`.' },
        { t: 'h', text: 'Dates, conditions and computed fields' },
        { t: 'code', lang: 'js', title: 'revenue per month', code: `db.orders.aggregate([
  { $match: { status: { $ne: 'cancelled' } } },
  { $group: {
      _id: { $dateToString: { format: '%Y-%m', date: '$createdAt' } },
      revenue: { $sum: '$total' },
      orders: { $sum: 1 }
  } },
  { $sort: { _id: 1 } }
])`, output: `[
  { _id: '2026-09', revenue: 21497, orders: 2 },
  { _id: '2026-10', revenue: 1798, orders: 1 },
  { _id: '2026-11', revenue: 4499, orders: 2 }
]`, notes: [
          { line: 4, text: 'Group by a computed key. Add `timezone` for local-time reports; the default is UTC' },
        ] },
        { t: 'code', lang: 'js', title: '$set with a condition', code: `db.orders.aggregate([
  { $match: { _id: 'o1' } },
  { $set: {
      itemCount: { $sum: '$items.qty' },
      size: { $cond: [{ $gte: ['$total', 3000] }, 'large', 'small'] }
  } },
  { $project: { itemCount: 1, size: 1 } }
])`, output: `[ { _id: 'o1', itemCount: 3, size: 'large' } ]`, notes: [
          { line: 4, text: 'Outside `$group`, `$sum` adds up an array inside one document' },
          { line: 5, text: '`$cond: [test, valueIfTrue, valueIfFalse]`' },
        ] },
        { t: 'h', text: '$lookup in more detail' },
        { t: 'p', text: '`$lookup` is a **left outer join**: every input document is kept, even with no match. You can also run a small pipeline on the joined side.' },
        { t: 'code', lang: 'js', title: 'each customer with their two latest orders', code: `db.customers.aggregate([
  { $lookup: {
      from: 'orders',
      localField: '_id',
      foreignField: 'customerId',
      pipeline: [
        { $sort: { createdAt: -1 } },
        { $limit: 2 },
        { $project: { total: 1 } }
      ],
      as: 'recent'
  } },
  { $project: { _id: 0, name: 1, recent: 1 } }
])`, output: `// Asha: o5, o3    Ravi: o6, o4    Meera: []`, notes: [
          { line: 5, text: 'Index this field (`orders.customerId`), or every lookup scans orders' },
          { line: 6, text: 'Extra stages applied to the matched orders only' },
        ] },
        { t: 'h', text: 'Several answers at once: $facet and $bucket' },
        { t: 'code', lang: 'js', title: 'sidebar filters for a product page', code: `db.products.aggregate([
  { $facet: {
      byCategory: [{ $sortByCount: '$category' }],
      priceBands: [{ $bucket: {
        groupBy: '$price',
        boundaries: [0, 500, 1000, 5000, 20000],
        default: 'other'
      } }],
      total: [{ $count: 'n' }]
  } }
])`, output: `byCategory: electronics 3, books 2, clothing 1
priceBands: 0 -> 2,  500 -> 2,  1000 -> 1,  5000 -> 1
total: [ { n: 6 } ]`, notes: [
          { line: 2, text: 'Each facet is its own pipeline over the same input' },
          { line: 3, text: 'Group by value, count, and sort by the count' },
          { line: 6, text: 'Ranges include the lower bound and exclude the upper' },
        ] },
        { t: 'h', text: 'Window functions: running totals' },
        { t: 'p', text: '`$group` collapses rows. `$setWindowFields` calculates across related documents while **keeping every document**.' },
        { t: 'code', lang: 'js', code: `db.orders.aggregate([
  { $match: { status: { $ne: 'cancelled' } } },
  { $setWindowFields: {
      partitionBy: '$customerId',
      sortBy: { createdAt: 1 },
      output: {
        runningTotal: {
          $sum: '$total',
          window: { documents: ['unbounded', 'current'] }
        },
        orderNo: { $documentNumber: {} }
      }
  } }
])`, notes: [
          { line: 4, text: 'Restart the calculation for each customer' },
          { line: 9, text: 'From the first document of the partition up to this one' },
        ] },
        { t: 'table', title: 'Result (selected fields)', head: ['_id', 'total', 'runningTotal', 'orderNo'], rows: [
          ['o1 (c1)', '4599', '4599', '1'],
          ['o3 (c1)', '1798', '6397', '2'],
          ['o5 (c1)', '1000', '7397', '3'],
          ['o2 (c2)', '16898', '16898', '1'],
          ['o6 (c2)', '3499', '20397', '2'],
        ] },
        { t: 'h', text: 'Saving results: $merge and $out' },
        { t: 'code', lang: 'js', code: `db.orders.aggregate([
  { $match: { status: { $ne: 'cancelled' } } },
  { $group: { _id: '$customerId', spent: { $sum: '$total' } } },
  { $merge: { into: 'customerStats',
              whenMatched: 'replace', whenNotMatched: 'insert' } }
])`, notes: [
          { line: 4, text: 'Writes results into a collection. Must be the last stage. `$out` is similar but replaces the whole target' },
        ] },
        { t: 'p', text: 'Run this on a schedule and your dashboard reads a tiny ready-made collection instead of recalculating each time. You can also define a read-only **view** with `db.createView(name, source, pipeline)`, which runs the pipeline on every read.' },
        { t: 'h', text: 'Making pipelines fast' },
        { t: 'list', items: [
          'Put `$match` first. Only at the start can it use an index (and so can a following `$sort`).',
          '`$sort` followed by `$limit` is cheap: the server keeps only the top N in memory.',
          'A stage such as `$group` or `$sort` has a 100 MB memory limit; by default it spills to temporary files on disk, which is slow. Filter early.',
          'Each output document must still be under 16 MB, so be careful with `$push` on large groups.',
          'Check with `db.orders.explain(\'executionStats\').aggregate([...])`.',
        ] },
        { t: 'callout', kind: 'info', title: 'Pipelines in updates', text: 'Updates also accept a pipeline, which can compute a field from other fields: `db.orders.updateMany({}, [{ $set: { itemCount: { $sum: \'$items.qty\' } } }])`. Note the square brackets.' },
        { t: 'hand', text: 'Stuck on a long pipeline? Delete stages from the bottom and look at the output after each one. Compass shows this live.' },
        { t: 'h', text: 'A few more stages worth knowing' },
        { t: 'table', head: ['Stage', 'Use it to'], rows: [
          ['`$count`', 'Output one document with the number of inputs'],
          ['`$replaceWith`', 'Promote an embedded object to be the whole document'],
          ['`$unionWith`', 'Append results from another collection'],
          ['`$graphLookup`', 'Follow references repeatedly, such as category trees'],
          ['`$sample`', 'Pick random documents'],
          ['`$densify` / `$fill`', 'Fill gaps in time series results'],
        ] },
        { t: 'h', text: 'Practice problems' },
        { t: 'qa', title: 'Write the pipeline first, then check', items: [
          { q: 'Total revenue and number of delivered orders.', a: "`[{ $match: { status: 'delivered' } }, { $group: { _id: null, revenue: { $sum: '$total' }, n: { $sum: 1 } } }]` gives revenue 22497 from 3 orders." },
          { q: 'Customers who have never ordered.', a: "On `customers`: `$lookup` orders into `o`, then `{ $match: { o: { $size: 0 } } }`. The answer is Meera Nair." },
          { q: 'Average price and total stock per category.', a: "`[{ $group: { _id: '$category', avg: { $avg: '$price' }, stock: { $sum: '$stock' } } }]`. Books average 500, clothing 399, electronics 6799." },
          { q: 'Products bought by at least two different customers.', a: "Unwind items, group by `$items.productId` with `buyers: { $addToSet: '$customerId' }`, then `$match: { 'buyers.1': { $exists: true } }`. The answer is p1 and p2." },
        ] },
        { t: 'quiz', q: 'Which stage should usually come first for performance?', options: ['`$group`', '`$match`', '`$project`', '`$lookup`'], answer: 1, why: 'Filtering early shrinks the data and lets MongoDB use an index.' },
        { t: 'quiz', q: 'An order has 3 elements in `items`. How many documents does `$unwind: \'$items\'` produce for it?', options: ['1', '2', '3', '0'], answer: 2, why: 'One output document per array element.' },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Compute revenue per category from delivered orders: `$match`, `$unwind` the items, `$lookup` the product, `$group`, `$sort`. Correct result: the category totals add up to the total of `price * qty` over all delivered items. Add stages one at a time and inspect the output after each.' },
        { t: 'qa', title: 'Interview favourites', items: [
          { q: 'What is the aggregation pipeline?', a: 'A sequence of stages where each transforms the documents from the previous one, used for filtering, grouping, joining and reshaping inside the database.' },
          { q: '$project versus $set (or $addFields)?', a: '`$project` defines the output shape, keeping only what you include (or removing what you exclude). `$set` and `$addFields` add or overwrite fields and keep everything else.' },
          { q: 'How do you do a join?', a: 'With `$lookup`, a left outer join that places matches in an array. Index the foreign field, and often `$unwind` the result.' },
          { q: 'What replaces SQL HAVING?', a: 'A `$match` stage placed after `$group`.' },
        ] },
        { t: 'keypoints', items: [
          'A pipeline is a list of stages; each feeds the next.',
          '`$match` filters, `$group` summarises, `$sort` and `$limit` rank, `$project` shapes.',
          '`$unwind` opens arrays and `$lookup` joins collections.',
          '`$facet`, `$setWindowFields` and `$merge` cover dashboards, running totals and saved reports.',
          'Filter early and index the fields used by `$match`, `$sort` and `$lookup`.',
        ] },
      ],
    },
    // ───────────────────────── 8
    {
      id: 'transactions-replication-sharding', title: 'Transactions, replica sets and sharding', minutes: 22, part: 'Part 3 · Beyond simple queries',
      summary: 'All-or-nothing writes, copies for survival, what "consistent" means, and splitting data across servers.',
      blocks: [
        { t: 'h', text: 'Atomicity: all or nothing' },
        { t: 'p', text: 'A change is **atomic** when it happens completely or not at all. MongoDB gives you this for any write to a **single document**, even if it changes many fields and array elements. Good modelling often keeps related data in one document so this is all you need.' },
        { t: 'p', text: 'Placing an order is different: reduce stock in `products` **and** insert into `orders`. If the server crashes between the two, stock disappears with no order. A **transaction** wraps several operations so they all succeed or all roll back.' },
        { t: 'code', lang: 'js', title: 'a transaction in mongosh', code: `const session = db.getMongo().startSession();
const shop = session.getDatabase('shop');

session.withTransaction(() => {
  const r = shop.products.updateOne(
    { _id: 'p1', stock: { $gte: 1 } },
    { $inc: { stock: -1 } }
  );
  if (r.modifiedCount !== 1) throw new Error('Out of stock');

  shop.orders.insertOne({
    _id: 'o7', customerId: 'c3', status: 'pending',
    total: 3499, createdAt: new Date()
  });
});
session.endSession();`, notes: [
          { line: 1, text: 'A **session** groups related operations from one client' },
          { line: 2, text: 'Use collections from the session, or the writes are outside the transaction' },
          { line: 4, text: 'Commits when the function returns, aborts if it throws' },
          { line: 9, text: 'Throwing undoes everything done inside' },
        ] },
        { t: 'diagram', kind: 'seq', title: 'Commit or abort', actors: ['App', 'products', 'orders'], messages: [
          { from: 0, to: 1, text: 'start, stock - 1' },
          { from: 0, to: 2, text: 'insert order' },
          { from: 0, to: 1, text: 'commit' },
          { from: 1, to: 0, text: 'both changes visible', dashed: true },
        ], caption: 'If anything throws before the commit, the transaction is aborted and neither change is kept.' },
        { t: 'callout', kind: 'warn', title: 'Rules of transactions', text: 'They need a replica set or sharded cluster, not a standalone. Keep them short: by default a transaction is aborted after 60 seconds. Do not call email or payment APIs inside one, because `withTransaction` may retry the whole function after a temporary error such as a write conflict.' },
        { t: 'hand', text: 'If you need a transaction for almost every request, revisit your data model.' },
        { t: 'h', text: 'ACID in plain words' },
        { t: 'table', head: ['Letter', 'Promise', 'In the order example'], rows: [
          ['Atomicity', 'All or nothing', 'Stock and order change together'],
          ['Consistency', 'Rules stay satisfied', 'Validation and unique indexes hold'],
          ['Isolation', 'Others do not see half-done work', 'No one sees reduced stock without the commit'],
          ['Durability', 'Committed data survives crashes', 'The order is still there after a restart'],
        ] },
        { t: 'h', text: 'Replica sets: copies that take over' },
        { t: 'p', text: 'One server is one point of failure. A **replica set** is a group of `mongod` servers holding the same data, usually three, on different machines.' },
        { t: 'diagram', kind: 'graph', title: 'A three-member replica set', caption: 'Writes go to the primary. Secondaries copy the operations log and replay it.', nodes: [
          { id: 'app', label: 'App', x: 50, y: 8, tone: 'violet' },
          { id: 'p', label: 'Primary', x: 50, y: 48, tone: 'green' },
          { id: 's1', label: 'Secondary 1', x: 16, y: 88, tone: 'cyan' },
          { id: 's2', label: 'Secondary 2', x: 84, y: 88, tone: 'cyan' },
        ], edges: [{ from: 'app', to: 'p', label: 'writes', directed: true }, { from: 'p', to: 's1', label: 'oplog', directed: true }, { from: 'p', to: 's2', label: 'oplog', directed: true }] },
        { t: 'list', items: [
          '**Primary**: the only member that accepts writes.',
          '**Secondaries**: keep copies by replaying the **oplog**, a log of every change on the primary.',
          '**Election**: if the primary disappears, the rest vote for a new one, normally within about 10 to 12 seconds. A majority of voting members must be reachable.',
          '**Replication lag**: secondaries are slightly behind, because copying takes time.',
        ] },
        { t: 'p', text: 'Why an odd number? With three members, one can fail and two still form a majority. Four members also survive only one failure, so the fourth adds little. Drivers find the new primary automatically and, by default, retry a failed write once (**retryable writes**).' },
        { t: 'h', text: 'How safe is "saved"? Write concern' },
        { t: 'p', text: '**Write concern** says how many members must confirm a write before the server tells you it succeeded.' },
        { t: 'table', title: 'Write concern', head: ['Setting', 'Waits for', 'Trade-off'], rows: [
          ["`w: 'majority'`", 'Most members (the usual default)', 'Safe across a failover'],
          ['`w: 1`', 'Primary only', 'Faster, can be rolled back'],
          ['`w: 0`', 'Nothing', 'Fire and forget, rarely right'],
          ['`j: true`', 'Written to the on-disk journal', 'Survives a crash of that member'],
        ] },
        { t: 'hand', text: 'Write concern asks: how many people must write this down before you tell me it is saved? One is quick, but if that person leaves, the note leaves too. A majority takes a moment longer and survives losing any one of them.' },
        { t: 'code', lang: 'js', code: `db.orders.insertOne(
  { _id: 'o8', customerId: 'c3', total: 550, status: 'pending' },
  { writeConcern: { w: 'majority', wtimeout: 5000 } }
)`, notes: [
          { line: 3, text: '`wtimeout` limits the wait in milliseconds. A timeout does not undo the write; it only means confirmation did not arrive in time' },
        ] },
        { t: 'h3', text: 'Trace: how a confirmed write can disappear' },
{ t: 'p', text: 'A three-member set: P is the primary, S1 and S2 are secondaries. Your app inserts order o8 and the network to P fails just afterwards.' },
{ t: 'table', title: 'The same failure with two write concerns', head: ['Moment', 'With `w: 1`', 'With `w: \'majority\'`'], rows: [
  ['P stores o8', 'P replies "saved" at once', 'P waits before replying'],
  ['Copy to S1', 'Has not happened yet', 'S1 has o8, so 2 of 3 have it. Now P replies "saved"'],
  ['P becomes unreachable', 'S1 and S2 elect a new primary without o8', 'S1 or S2 elect a new primary that has o8'],
  ['P returns', 'It rolls o8 back. The user was told it was saved, and it is gone', 'Nothing is lost'],
] },
{ t: 'p', text: 'A member can only win the election if it is as up to date as a majority, which is why a write held by a majority survives.' },
        { t: 'h', text: 'What can a read see? Read concern and read preference' },
        { t: 'table', head: ['Read concern', 'Returns'], rows: [
          ["`'local'`", 'Default. Latest data on that member, which might still be rolled back'],
          ["`'majority'`", 'Only data confirmed by a majority'],
          ["`'snapshot'`", 'One consistent point in time, mainly in transactions'],
          ["`'linearizable'`", 'Reflects all majority writes completed before the read; slowest'],
        ] },
        { t: 'table', head: ['Read preference', 'Reads from', 'Use for'], rows: [
          ['`primary` (default)', 'Primary', 'Normal app traffic'],
          ['`primaryPreferred`', 'Primary, else secondary', 'Stay readable in a failover'],
          ['`secondaryPreferred`', 'Secondary, else primary', 'Reports that tolerate stale data'],
          ['`nearest`', 'Lowest network delay', 'Users spread around the world'],
        ] },
        { t: 'callout', kind: 'mistake', title: 'The vanishing order', text: 'A user places an order, your app reads from a secondary, and the order is not there yet. They click again and buy twice. Read your own writes from the primary, or use a causally consistent session. Reading from secondaries is not a free speed boost, because they also have to apply every write.' },
        { t: 'h3', text: 'Change streams' },
        { t: 'p', text: 'Because every change is in the oplog, your app can subscribe to changes: `db.orders.watch()`. This powers live dashboards, notifications and cache refreshes without polling. The Node lecture shows the code.' },
        { t: 'h', text: 'Sharding: when one set is not enough' },
        { t: 'p', text: 'Replication copies the **same** data. **Sharding** splits **different** data across several replica sets, each called a **shard**. It is called horizontal scaling: add machines, instead of buying a bigger one (vertical scaling).' },
        { t: 'table', title: 'Replication vs sharding', head: ['', 'Replication', 'Sharding'], rows: [['Each server group holds', 'A full copy of the data', 'Only a slice of the data'], ['Main problem it solves', 'A server dying', 'Too much data or write load for one replica set'], ['Adds write capacity?', 'No, every copy applies every write', 'Yes, writes are divided between shards'], ['Who needs it', 'Almost every production app', 'Only large ones']] },
        { t: 'diagram', kind: 'graph', title: 'A sharded cluster', caption: 'The app talks to mongos, which uses metadata from the config servers to route requests.', nodes: [
          { id: 'app', label: 'App', x: 14, y: 12, tone: 'violet' },
          { id: 'r', label: 'mongos', x: 50, y: 40, tone: 'amber' },
          { id: 'cfg', label: 'Config servers', x: 84, y: 12, tone: 'gray' },
          { id: 'a', label: 'Shard A', x: 16, y: 86, tone: 'green' },
          { id: 'b', label: 'Shard B', x: 50, y: 86, tone: 'green' },
          { id: 'c', label: 'Shard C', x: 84, y: 86, tone: 'green' },
        ], edges: [{ from: 'app', to: 'r', directed: true }, { from: 'r', to: 'cfg', label: 'map', directed: true }, { from: 'r', to: 'a', directed: true }, { from: 'r', to: 'b', directed: true }, { from: 'r', to: 'c', directed: true }] },
        { t: 'p', text: 'You choose a **shard key**, one or more fields that decide where each document lives. The key space is cut into **ranges** (also called chunks) and a background **balancer** spreads them across shards.' },
        { t: 'code', lang: 'js', title: 'on a sharded cluster', code: `sh.shardCollection('shop.orders', { customerId: 'hashed' })`, notes: [
          { line: 1, text: 'Hashing scrambles the values, so customers spread evenly' },
        ] },
        { t: 'table', title: 'Choosing a shard key', head: ['Property', 'Bad key', 'Why it hurts'], rows: [
          ['Many distinct values', '`status`', 'Only a few values, so data cannot be split finely'],
          ['Even frequency', '`city`', 'One big city overloads one shard'],
          ['Not always increasing', '`createdAt`', 'All new writes hit the same shard'],
          ['Used by your queries', 'a field never filtered on', 'Every query must ask every shard'],
        ] },
        { t: 'hand', text: 'The shard key is the rule for which library branch gets which book. If every new book lands in one branch, that branch does all the work while the others sit idle. A good rule spreads new work out **and** tells you which branch to visit when you search.' },
        { t: 'p', text: 'A query that includes the shard key goes to the right shard (**targeted**). One without it is sent to all shards and merged (**scatter-gather**). You can change a key later with resharding, but it is a heavy operation, so choose carefully. Most apps never need sharding: first fix indexes and queries, then use a bigger server.' },
        { t: 'analogy', title: 'Library branches', text: 'Replication is keeping photocopies of the whole catalogue in three buildings, so a fire in one loses nothing. Sharding is putting authors A to H in one building, I to P in another. Real clusters do both: every branch has its own copies.' },
        { t: 'h', text: 'Optimistic locking: often enough without a transaction' },
        { t: 'p', text: 'Two admins open the same product and both press Save. The second silently overwrites the first. Keep a **version** number and update only if it has not changed since you read it.' },
        { t: 'code', lang: 'js', code: `db.products.updateOne({ _id: 'p1' }, { $set: { version: 1 } })

// admin A, who read version 1
db.products.updateOne(
  { _id: 'p1', version: 1 },
  { $set: { price: 3299 }, $inc: { version: 1 } }
)   // matchedCount: 1

// admin B, who also read version 1
db.products.updateOne(
  { _id: 'p1', version: 1 },
  { $set: { price: 2999 }, $inc: { version: 1 } }
)   // matchedCount: 0, so reload and try again`, notes: [
          { line: 5, text: 'Save only if nobody else saved in between' },
          { line: 6, text: 'Every successful save bumps the number' },
          { line: 13, text: 'The app tells admin B that the product changed' },
        ] },
        { t: 'table', title: 'Pick the lightest tool that is correct', head: ['Need', 'Tool'], rows: [
          ['Change one document safely', 'A single update with operators'],
          ['Do not overwrite someone else', 'Version field in the filter'],
          ['Change several documents together', 'Transaction'],
          ['Update other systems afterwards', 'Change stream or an outbox collection'],
        ] },
        { t: 'h', text: 'What your app sees during a failover' },
        { t: 'steps', items: [
          { title: 'Primary stops responding', text: 'Members exchange regular **heartbeats** and notice the silence.' },
          { title: 'Election', text: 'An eligible secondary with up-to-date data asks for votes. No writes are accepted meanwhile.' },
          { title: 'New primary', text: 'The driver discovers it and sends new operations there. Retryable writes cover a brief blip.' },
          { title: 'Old primary returns', text: 'It rejoins as a secondary. Any writes that never reached a majority are **rolled back**.' },
        ] },
        { t: 'p', text: 'Your code should still handle errors: an outage longer than the driver waits will surface as an exception. Show a retry message, and make important operations **idempotent**, meaning that running them twice has the same effect as once (for example by choosing the order id before inserting).' },
        { t: 'callout', kind: 'info', title: 'Other member types', text: 'An **arbiter** votes but holds no data; it saves money and weakens safety, so prefer a real third member. A **hidden** or delayed member serves backups or analytics. In sharded clusters, **zones** can pin ranges of data to shards in a chosen region.' },
        { t: 'quiz', q: 'What happens when the primary of a three-member replica set fails?', options: ['The database is gone', 'A secondary is elected as the new primary', 'All members become writable', 'Writes go to the config server'], answer: 1, why: 'The two remaining members form a majority and elect a new primary.' },
        { t: 'quiz', q: 'Which is the weakest shard key for an orders collection with heavy inserts?', options: ['`customerId` hashed', 'A hashed `_id`', '`createdAt` ranged', '`{ customerId: 1, createdAt: 1 }`'], answer: 2, why: 'An ever-increasing ranged key sends all new inserts to one shard.' },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Pick a shard key for an orders collection used mostly as "orders of one customer, newest first". Compare `{ createdAt: 1 }`, `{ customerId: "hashed" }` and `{ customerId: 1, createdAt: 1 }`. Correct result: you reject the first because all new writes hit one shard, and you can explain which of the others targets your query and what a very large customer does to it.' },
        { t: 'qa', title: 'Interview favourites', items: [
          { q: 'Does MongoDB support ACID transactions?', a: 'Yes. Single-document writes are always atomic, and multi-document ACID transactions work on replica sets and sharded clusters.' },
          { q: 'Replication versus sharding?', a: 'Replication keeps copies of the same data for availability and durability. Sharding partitions data across servers to scale storage and throughput. Each shard is itself a replica set.' },
          { q: 'What do write concern majority and read preference mean?', a: 'Write concern sets how many members must acknowledge a write. Read preference sets which members serve reads. Read concern sets how settled the returned data must be.' },
          { q: 'Where does MongoDB sit in the CAP theorem?', a: 'CAP says that during a network partition a system must favour consistency or availability. With default settings (single primary, majority writes) MongoDB leans to consistency: the side without a majority cannot accept writes.' },
        ] },
        { t: 'keypoints', items: [
          'One document write is atomic; use transactions for all-or-nothing across documents.',
          'Replica sets give copies and automatic failover.',
          'Write concern, read concern and read preference trade safety against speed.',
          'Sharding splits data; the shard key decides everything.',
          'Scale only after queries and indexes are healthy.',
        ] },
      ],
    },
    // ───────────────────────── 9
    {
      id: 'mongodb-with-nodejs', title: 'Using MongoDB from Node.js: driver and Mongoose', minutes: 23, part: 'Part 4 · Real applications',
      summary: 'Connect once, query safely with the official driver, then add schemas, validation and populate with Mongoose.',
      blocks: [
        { t: 'h', text: 'Two ways to talk to MongoDB' },
        { t: 'compare', left: { title: 'Official driver (mongodb)', tone: 'neutral', items: ['Made by MongoDB, thin and fast', 'Same method names as mongosh', 'You bring your own validation'] }, right: { title: 'Mongoose', tone: 'neutral', items: ['A library built on top of the driver', 'Schemas, validation, hooks, populate', 'An **ODM**: object document mapper'] } },
        { t: 'p', text: 'Learn the driver first. Mongoose sits on it, so what you learn carries over. This lecture assumes you know `async`/`await` (JavaScript) and the basics of a Node project (Node.js topic).' },
        { t: 'code', lang: 'bash', title: 'project setup', code: `npm init -y
npm pkg set type=module
npm install mongodb mongoose
# put this line in a file named .env
# MONGODB_URI=mongodb://localhost:27017/?directConnection=true
node --env-file=.env app.js`, notes: [
          { line: 2, text: 'Allows `import` and top-level `await`' },
          { line: 5, text: 'Keep the connection string out of your code, and add `.env` to `.gitignore`' },
          { line: 6, text: 'Node loads the file into `process.env`' },
        ] },
        { t: 'analogy', title: 'Driving or taking a chauffeured car', text: 'The official driver is driving yourself: direct, and every choice is yours. Mongoose is a chauffeur with a rule book: it checks your luggage and follows house rules, at the price of one more person between you and the road.' },
        { t: 'h', text: 'The official driver' },
        { t: 'code', lang: 'js', title: 'app.js', code: `import { MongoClient } from 'mongodb';

const client = new MongoClient(process.env.MONGODB_URI);

try {
  await client.connect();
  const db = client.db('shop');
  const products = db.collection('products');

  const books = await products
    .find({ category: 'books' },
          { projection: { _id: 0, name: 1, price: 1 } })
    .sort({ price: 1 })
    .toArray();

  console.log(books);
} finally {
  await client.close();
}`, output: `[
  { name: 'Eloquent JavaScript', price: 450 },
  { name: 'Clean Code', price: 550 }
]`, notes: [
          { line: 3, text: 'The client manages a **connection pool**: reusable open connections' },
          { line: 12, text: 'In the driver, projection is an option, not the second positional argument as in the shell' },
          { line: 14, text: '`find` returns a cursor. `toArray` loads all of it into memory' },
          { line: 18, text: 'Close only in scripts. A web server keeps the client open' },
        ] },
        { t: 'h3', text: 'Large results: iterate the cursor' },
        { t: 'code', lang: 'js', code: `const cursor = db.collection('orders')
  .find({ customerId: 'c1' })
  .sort({ createdAt: -1 });

for await (const order of cursor) {
  console.log(order._id, order.total);
}`, output: `o5 1000
o3 1798
o1 4599`, notes: [
          { line: 5, text: 'Documents arrive in batches, so memory stays flat even for millions' },
        ] },
        { t: 'h', text: 'One client for the whole app' },
        { t: 'compare', left: { title: 'New client per request', tone: 'bad', lang: 'js', code: `app.get('/products', async (req, res) => {
  const client = new MongoClient(uri);
  await client.connect();
  // slow, and connections pile up
});` }, right: { title: 'Create once, reuse', tone: 'good', lang: 'js', code: `// db.js
export const client = new MongoClient(uri);
export const db = client.db('shop');

// routes
const list = await db
  .collection('products').find().limit(20)
  .toArray();` } },
        { t: 'p', text: 'The driver connects on first use, and the pool allows up to 100 connections by default. On serverless platforms, create the client outside the handler so warm instances reuse it, and consider a smaller `maxPoolSize`.' },
        { t: 'diagram', kind: 'graph', title: 'Many requests, one client, one pool', caption: 'Each operation borrows an open connection from the pool and hands it back when done. The client is created once, when the app starts.', nodes: [{ id: 'a', label: 'request A', x: 12, y: 15, tone: 'violet' }, { id: 'b', label: 'request B', x: 12, y: 50, tone: 'violet' }, { id: 'c', label: 'request C', x: 12, y: 85, tone: 'violet' }, { id: 'pool', label: 'MongoClient pool', x: 50, y: 50, tone: 'amber' }, { id: 'db', label: 'mongod', x: 88, y: 50, tone: 'green' }], edges: [{ from: 'a', to: 'pool', directed: true }, { from: 'b', to: 'pool', directed: true }, { from: 'c', to: 'pool', directed: true }, { from: 'pool', to: 'db', label: 'open connections', directed: true }] },
        { t: 'hand', text: 'A pool is like taxis waiting at a stand. Opening a connection is like building a new taxi: slow. Taking one that is already waiting is quick. A new `MongoClient` in every request builds a fresh fleet for every passenger.' },
        { t: 'h', text: 'A small REST route, done carefully' },
        { t: 'code', lang: 'js', title: 'routes.js (Express 5)', code: `import express from 'express';
import { ObjectId } from 'mongodb';
import { db } from './db.js';

export const router = express.Router();

router.get('/reviews/:id', async (req, res) => {
  const { id } = req.params;
  if (!ObjectId.isValid(id)) {
    return res.status(400).json({ error: 'Invalid id' });
  }
  const review = await db.collection('reviews')
    .findOne({ _id: new ObjectId(id) });
  if (!review) return res.status(404).json({ error: 'Not found' });
  res.json(review);
});`, notes: [
          { line: 9, text: 'Without this check, a bad id makes `new ObjectId` throw' },
          { line: 13, text: 'Ids arrive as strings. Convert, or nothing will match' },
          { line: 14, text: 'No match is `null`, not an error' },
        ] },
        { t: 'p', text: 'This example uses a `reviews` collection because its ids are ObjectIds. Express 5 passes a rejected promise from a handler to the error handler for you.' },
        { t: 'diagram', kind: 'seq', title: 'One shared client, many requests', actors: ['Request A', 'Request B', 'MongoClient pool', 'MongoDB'], messages: [
      { from: 0, to: 2, text: 'findOne: borrow connection 1' },
      { from: 1, to: 2, text: 'insertOne: borrow connection 2' },
      { from: 2, to: 3, text: 'both run at the same time' },
      { from: 2, to: 0, text: 'document (connection 1 returned)', dashed: true },
      { from: 2, to: 1, text: 'acknowledged (connection 2 returned)', dashed: true },
    ] },
        { t: 'h3', text: 'Errors, safe updates and transactions' },
        { t: 'code', lang: 'js', code: `import { MongoServerError } from 'mongodb';

try {
  await products.insertOne({ _id: 'p1' });
} catch (err) {
  if (err instanceof MongoServerError && err.code === 11000) {
    console.log('Already exists');
  } else {
    throw err;
  }
}

const updated = await products.findOneAndUpdate(
  { _id: 'p2', stock: { $gt: 0 } },
  { $inc: { stock: -1 } },
  { returnDocument: 'after' }
);

const session = client.startSession();
try {
  await session.withTransaction(async () => {
    await products.updateOne(
      { _id: 'p3' }, { $inc: { stock: -1 } }, { session });
    await db.collection('orders').insertOne(
      { customerId: 'c3', total: 550 }, { session });
  });
} finally {
  await session.endSession();
}`, notes: [
          { line: 6, text: '11000 is the duplicate key code. Turn it into a friendly 409 response' },
          { line: 16, text: '`updated` is the document, or null if out of stock' },
          { line: 23, text: 'Every operation must receive `session`, or it runs outside the transaction' },
          { line: 25, text: 'Await each one. Do not run them in parallel with `Promise.all`' },
        ] },
        { t: 'h3', text: 'Listening for changes' },
        { t: 'code', lang: 'js', code: `const stream = db.collection('orders')
  .watch([{ $match: { operationType: 'insert' } }]);

for await (const change of stream) {
  console.log('New order', change.fullDocument._id);
}`, notes: [
          { line: 2, text: 'Needs a replica set. A pipeline filters which events you receive' },
          { line: 4, text: 'Waits here and wakes for each new order' },
        ] },
        { t: 'h', text: 'Mongoose' },
        { t: 'p', text: 'With Mongoose you declare a **schema**, turn it into a **model** (a class tied to a collection), and work with that. This lecture uses Mongoose 9.' },
        { t: 'code', lang: 'js', title: 'models/product.js', code: `import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  _id: String,
  name: { type: String, required: true, trim: true, minLength: 2 },
  category: {
    type: String, required: true,
    enum: ['electronics', 'books', 'clothing'],
  },
  price: { type: Number, required: true, min: 0 },
  stock: { type: Number, default: 0, min: 0 },
  tags: [String],
}, { timestamps: true });

productSchema.index({ category: 1, price: 1 });

productSchema.virtual('inStock').get(function () {
  return this.stock > 0;
});

productSchema.pre('save', async function () {
  this.name = this.name.replace(/\\s+/g, ' ');
});

export const Product = mongoose.model('Product', productSchema);`, notes: [
          { line: 4, text: 'Only because our seed uses string ids. Normally omit it and get ObjectIds' },
          { line: 13, text: 'Maintains `createdAt` and `updatedAt`' },
          { line: 15, text: 'Declares an index. In production, create indexes in a deploy step (`autoIndex: false`)' },
          { line: 17, text: 'A **virtual**: computed, not stored. Use `function`, not an arrow, to get `this`' },
          { line: 21, text: 'A **hook** (middleware) that runs before saving. Mongoose 9 uses async functions, no `next`' },
          { line: 25, text: 'Model `Product` maps to the collection `products`' },
        ] },
        { t: 'code', lang: 'js', title: 'using the model', code: `await mongoose.connect(process.env.MONGODB_URI, { dbName: 'shop' });

const cheapest = await Product.find({ category: 'electronics' })
  .select('name price -_id')
  .sort({ price: 1 })
  .limit(2)
  .lean();

try {
  await Product.create(
    { _id: 'p9', name: 'X', category: 'toys', price: -1 });
} catch (err) {
  console.log(err.name, Object.keys(err.errors));
}

const mouse = await Product.findById('p2');
mouse.price = 799;
await mouse.save();`, output: `ValidationError [ 'name', 'category', 'price' ]`, notes: [
          { line: 7, text: '`lean()` returns plain objects: faster, but no `save`, virtuals or getters' },
          { line: 13, text: 'Every failing field is reported' },
          { line: 18, text: '`save` validates and writes only the changed fields' },
        ] },
        { t: 'callout', kind: 'mistake', title: 'Updates skip validators by default', text: '`Product.updateOne({ _id: \'p1\' }, { price: -5 })` is saved without complaint. Pass `{ runValidators: true }`. Also note that Mongoose wraps plain fields in `$set` for you, and that `pre(\'save\')` hooks do not run for `updateOne` or `findByIdAndUpdate`.' },
        { t: 'code', lang: 'js', code: `await Product.findByIdAndUpdate(
  'p1',
  { $inc: { stock: -1 } },
  { returnDocument: 'after', runValidators: true }
);`, notes: [
          { line: 4, text: 'Older code uses `new: true`, which is now deprecated. With `$inc`, validators do not check the resulting number, so guard `stock` in the filter' },
        ] },
        { t: 'h3', text: 'References and populate' },
        { t: 'code', lang: 'js', code: `const Customer = mongoose.model('Customer', new mongoose.Schema({
  _id: String, name: String, email: String,
}));

const Order = mongoose.model('Order', new mongoose.Schema({
  _id: String,
  customerId: { type: String, ref: 'Customer' },
  status: String,
  total: Number,
}));

const order = await Order.findById('o1')
  .populate('customerId', 'name email')
  .lean();

console.log(order.customerId);`, output: `{ _id: 'c1', name: 'Asha Verma', email: 'asha@example.com' }`, notes: [
          { line: 7, text: '`ref` names the model this id points to' },
          { line: 13, text: 'Mongoose runs a second query and swaps the id for the document' },
        ] },
        { t: 'hand', text: 'The field is still called `customerId`, but after `populate` it holds the whole customer object. The database did not change: it still stores only the id. The swap happens inside your Node process.' },
        { t: 'callout', kind: 'warn', text: '`populate` is extra queries, not a database join. Populating inside a loop leads to the **N+1 problem**: one query for the list plus one per item. Populate on the list query itself, or use `$lookup`.' },
        { t: 'table', title: 'Driver versus Mongoose', head: ['Task', 'Driver', 'Mongoose'], rows: [
          ['Insert', '`insertOne(doc)`', '`Model.create(doc)`'],
          ['Find by id', '`findOne({ _id })`', '`Model.findById(id)`'],
          ['Projection', '`{ projection }`', '`.select()`'],
          ['Join', '`$lookup`', '`.populate()` or `$lookup`'],
          ['Validation', 'Server rules or your own', 'Schema validators'],
        ] },
        { t: 'hand', text: 'Mongoose rules only protect writes that go through Mongoose. Server validation protects against everyone.' },
        { t: 'h', text: 'A paginated list endpoint' },
        { t: 'p', text: 'Here keyset pagination from the queries lecture meets Express. The client sends the id of the last order it received, and we return the next ones. It reuses `router` and `db` from the route file above.' },
        { t: 'code', lang: 'js', code: `router.get('/customers/:id/orders', async (req, res) => {
  const limit = Math.min(Number(req.query.limit) || 20, 100);
  const filter = { customerId: req.params.id };

  if (typeof req.query.after === 'string') {
    filter._id = { $gt: req.query.after };
  }

  const items = await db.collection('orders')
    .find(filter)
    .sort({ _id: 1 })
    .limit(limit)
    .toArray();

  const next = items.length === limit ? items.at(-1)._id : null;
  res.json({ items, next });
});`, notes: [
          { line: 2, text: 'Never trust the client with the page size. Cap it' },
          { line: 5, text: 'Accept only a string, so nobody can inject an operator' },
          { line: 11, text: 'Sorting by the same field we filter on. Index `{ customerId: 1, _id: 1 }`' },
          { line: 15, text: '`next` is what the client sends back as `after`' },
        ] },
        { t: 'h3', text: 'Following the pages' },
{ t: 'p', text: 'With the freshly seeded shop, customer c1 has the orders o1, o3 and o5. Watch `after` and `next` as the client walks through them with a page size of 2.' },
{ t: 'table', title: 'GET /customers/c1/orders', head: ['Query string', 'Filter used', 'Items', '`next`'], rows: [
  ['`?limit=2`', '`customerId: c1`', 'o1, o3', '`o3`'],
  ['`?limit=2&after=o3`', '`customerId: c1`, `_id > o3`', 'o5', '`null`: fewer than the limit, so this is the end'],
  ['`?limit=3`', '`customerId: c1`', 'o1, o3, o5', '`o5`'],
  ['`?limit=3&after=o5`', '`customerId: c1`, `_id > o5`', 'none', '`null`'],
] },
{ t: 'p', text: 'The last two rows show a harmless edge: when the final page is exactly full, the client makes one more request and gets an empty list. To avoid it, ask the database for `limit + 1` documents and return only `limit`; the extra one tells you whether more exist.' },
        { t: 'h3', text: 'Shutting down cleanly' },
        { t: 'code', lang: 'js', code: `process.on('SIGTERM', async () => {
  server.close();
  await client.close();
  process.exit(0);
});`, notes: [
          { line: 1, text: 'Hosting platforms send this signal before stopping your app' },
          { line: 2, text: 'Stop taking new requests (`server` is what `app.listen` returned)' },
        ] },
        { t: 'h3', text: 'Keeping logic on the model' },
        { t: 'code', lang: 'js', title: 'add these before creating the model', code: `productSchema.statics.findInStock = function (category) {
  return this.find({ category, stock: { $gt: 0 } });
};

productSchema.methods.canSell = function (qty) {
  return this.stock >= qty;
};

// usage
const books = await Product.findInStock('books');
const shirt = await Product.findById('p4');
console.log(shirt.canSell(1));   // false

const perCategory = await Product.aggregate([
  { $group: { _id: '$category', n: { $sum: 1 } } },
]);`, notes: [
          { line: 1, text: 'A **static** is called on the model: a named, reusable query' },
          { line: 5, text: 'A **method** is called on one document' },
          { line: 14, text: 'The same pipeline stages as in the shell. Results are plain objects, and values are not cast by the schema' },
        ] },
        { t: 'quiz', q: 'Where should you create the MongoClient in an Express app?', options: ['Inside every route handler', 'Once, in a shared module', 'In the browser', 'Inside every transaction'], answer: 1, why: 'One client holds a connection pool that all requests share.' },
        { t: 'quiz', q: 'What does `.lean()` do in Mongoose?', options: ['Adds an index', 'Returns plain JavaScript objects instead of Mongoose documents', 'Removes validation from the schema', 'Limits results to one'], answer: 1, why: 'It skips building full document objects, which suits read-only responses.' },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Write `GET /products/:id` with the driver where ids are ObjectIds. Correct result: a valid existing id gives 200, a valid but unknown id 404, `abc` gives 400 instead of a crash, and the log shows only one client being created however many requests you send.' },
        { t: 'table', title: 'Connection and query symptoms', head: ['Symptom', 'Likely cause', 'Fix'], rows: [
      ['`MongoServerSelectionError`', 'Wrong URI, server down, or your IP not allowed in Atlas', 'Check the string and the network access list'],
      ['`Authentication failed`', 'Wrong password, or special characters not encoded', 'URL-encode the password'],
      ['Find by id returns `null`', 'You compared a string with an ObjectId', 'Wrap with `new ObjectId(id)` after checking `ObjectId.isValid`'],
      ['The app slows and connections pile up', 'A new client per request', 'Create one client at startup'],
    ] },
        { t: 'qa', items: [
          { q: 'What is the difference between the driver and Mongoose?', a: 'The driver is the official low-level client. Mongoose is an ODM on top of it adding schemas, casting, validation, middleware and populate, at the cost of some overhead.' },
          { q: 'Why can a query by id return nothing even though the document exists?', a: 'The id was passed as a string while `_id` is an ObjectId. The driver does not convert; Mongoose casts it according to the schema.' },
          { q: 'What is connection pooling?', a: 'Keeping a set of open connections and reusing them, because opening a new one (network, TLS, authentication) for every request is expensive.' },
        ] },
        { t: 'keypoints', items: [
          'Create one `MongoClient` and reuse it; keep the URI in an environment variable.',
          'Driver methods mirror the shell; convert string ids with `ObjectId`.',
          'Pass `session` to every operation in a transaction.',
          'Mongoose adds schemas, validation, hooks and populate.',
          'Use `runValidators`, `lean` and `returnDocument` deliberately.',
        ] },
      ],
    },
    // ───────────────────────── 10
    {
      id: 'mongoose-in-express', title: 'Mongoose in a real Express API', minutes: 22, part: 'Part 4 · Real applications',
      summary: 'Subdocuments, middleware, error handling and transactions: the Mongoose that MERN and MEAN jobs expect.',
      blocks: [
        { t: 'p', text: "You have seen schemas, models and `populate`. A real API needs more: nested data, secret fields that must not leak, database errors turned into clear HTTP replies, and writes that succeed or fail together. This lecture builds a small order system that does all of it, using Mongoose 9." },
        { t: 'diagram', kind: 'flow', title: 'Where each rule runs', direction: 'row', steps: [
          { label: 'Route', sub: 'check shape of input', tone: 'cyan' },
          { label: 'Casting', sub: '"799" becomes 799', tone: 'violet' },
          { label: 'Validators', sub: 'required, min, enum', tone: 'amber' },
          { label: 'pre middleware', sub: 'hash, normalise', tone: 'pink' },
          { label: 'MongoDB', sub: 'unique index, final say', tone: 'green' },
        ], caption: 'This is the order for save(): validation runs first, then your other pre save hooks. Update queries follow a different, shorter path.' },

        { t: 'p', text: 'Think of Mongoose as a gatekeeper inside your Node process. Your route hands it a plain object. It converts types, checks rules, runs your hooks, and only then talks to MongoDB.' },
    { t: 'diagram', kind: 'seq', title: 'Order.create on its way in', actors: ['Route', 'Mongoose', 'MongoDB'], messages: [
      { from: 0, to: 1, text: '{ userId: "665f...", lines: [{ qty: "2" }] }' },
      { from: 1, to: 1, text: 'cast: "2" to 2, string to ObjectId' },
      { from: 1, to: 1, text: 'defaults: status = "placed"; validate' },
      { from: 1, to: 2, text: 'insert' },
      { from: 2, to: 1, text: 'saved, or E11000 duplicate key', dashed: true },
      { from: 1, to: 0, text: 'document, or an error to catch', dashed: true },
    ] },
    { t: 'table', title: 'The files in this small order system', head: ['File', 'Holds'], rows: [
      ['`db.js`', 'One `mongoose.connect(env.MONGODB_URI)`, awaited before `app.listen`'],
      ['`models/`', 'Schemas, indexes, hooks. One file per model'],
      ['`routes/`', 'Reads the request, calls a model or service, replies'],
      ['`services/`', 'Work that spans several models, such as placing an order'],
      ['`middleware/`', 'Login check and the error handler'],
    ] },
        { t: 'h', text: 'Subdocuments, secrets and clean JSON' },
        { t: 'p', text: "A **subdocument** is a schema nested inside another. Use it for data that belongs to its parent and is read with it, such as the lines of an order." },
        { t: 'code', lang: 'js', title: 'models/user.js and models/order.js', code: `import mongoose, { Schema } from 'mongoose';

const userSchema = new Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true, select: false },
}, {
  timestamps: true,
  toJSON: {
    transform: (doc, ret) => {
      delete ret.password;
      delete ret.__v;
      return ret;
    },
  },
});
export const User = mongoose.model('User', userSchema);

const lineSchema = new Schema({
  productId: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
  name: { type: String, required: true },
  price: { type: Number, required: true, min: 0 },
  qty: { type: Number, required: true, min: 1 },
}, { _id: false });

const orderSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  lines: {
    type: [lineSchema],
    validate: [(v) => v.length > 0, 'An order needs at least one line'],
  },
  status: { type: String, enum: ['placed', 'shipped'], default: 'placed' },
}, { timestamps: true });

orderSchema.index({ userId: 1, createdAt: -1 });
export const Order = mongoose.model('Order', orderSchema);`, notes: [
          { line: 5, text: 'unique builds a database index. It is not a validator' },
          { line: 6, text: 'select: false keeps the stored hash out of every query unless you ask with .select("+password")' },
          { line: 10, text: 'A second guard: strip private fields whenever the document is turned into JSON' },
          { line: 21, text: 'Name and price are copied on purpose: an old invoice must not change when the product does' },
          { line: 30, text: 'A custom validator for a rule built-ins cannot express' },
        ] },
        { t: 'callout', kind: 'mistake', title: 'lean() skips your toJSON', text: "`lean()` returns plain objects, so `toJSON`, virtuals and methods do not apply. `select: false` still protects the field, which is why it is the stronger of the two guards." },
        { t: 'quiz', q: 'A schema field is declared `unique: true`. Two requests with the same email arrive. What stops the second insert?', options: ['Mongoose validators reject it before sending', 'The toJSON transform removes it', 'The unique index in MongoDB raises a duplicate key error', 'Nothing, unique is only documentation'], answer: 2, why: 'unique creates an index. The server enforces it and returns error code 11000, which your code must handle.' },

        { t: 'h', text: 'Middleware: document or query?' },
        { t: 'p', text: "In `pre('save')`, `this` is the **document**. In `pre('findOneAndUpdate')` or `pre(/^find/)`, `this` is the **query**, and no document has been loaded. Mixing these up is a very common bug." },
        { t: 'code', lang: 'js', title: 'add before mongoose.model(...)', code: `import bcrypt from 'bcrypt';

userSchema.pre('save', async function () {
  if (!this.isModified('password')) return;
  this.password = await bcrypt.hash(this.password, 12);
});

productSchema.pre(/^find/, function () {
  this.where({ deletedAt: null });
});

productSchema.pre('findOneAndUpdate', function () {
  const update = this.getUpdate();
  console.log('updating', this.getFilter(), update);
});`, notes: [
          { line: 4, text: 'Without this check, every save would hash the hash again' },
          { line: 9, text: 'Soft delete: every find now hides deleted products. aggregate() is not affected' },
          { line: 14, text: 'Here you only have the filter and the update, not the stored document' },
        ] },
        { t: 'hand', text: "Hidden filters are handy and also surprising. If a record 'disappeared', check the pre-find hooks first." },

        { t: 'h', text: 'Turn database errors into good replies' },
        { t: 'p', text: "Express 5 passes errors from async handlers to your error middleware. Translate the three you will meet every week there, once." },
        { t: 'code', lang: 'js', title: 'middleware/errors.js', code: `import mongoose from 'mongoose';

export function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);

  if (err instanceof mongoose.Error.ValidationError) {
    const details = Object.values(err.errors).map((e) => ({
      field: e.path,
      message: e.message,
    }));
    return res.status(400).json({ error: 'Validation failed', details });
  }
  if (err instanceof mongoose.Error.CastError) {
    return res.status(400).json({ error: 'Invalid value for ' + err.path });
  }
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue ?? {})[0] ?? 'value';
    return res.status(409).json({ error: field + ' is already in use' });
  }

  const status = err.status ?? 500;
  if (status >= 500) console.error(err);
  res.status(status).json({
    error: status >= 500 ? 'Internal server error' : err.message,
  });
}`, notes: [
          { line: 6, text: 'Required, min, enum and custom validator failures' },
          { line: 13, text: 'For example /orders/abc, where abc is not an ObjectId' },
          { line: 16, text: 'Duplicate key from the server. 409 Conflict says so honestly' },
          { line: 24, text: 'Never send raw database messages to clients' },
        ] },

        { t: 'h', text: 'A safe CRUD route' },
        { t: 'code', lang: 'js', title: 'routes/orders.js', code: `router.get('/', requireAuth, async (req, res) => {
  const orders = await Order.find({ userId: req.user.id })
    .sort({ createdAt: -1 })
    .limit(20)
    .lean();
  res.json(orders);
});

router.patch('/:id', requireAuth, async (req, res) => {
  const { status } = req.body;
  const order = await Order.findOneAndUpdate(
    { _id: req.params.id, userId: req.user.id },
    { status },
    { returnDocument: 'after', runValidators: true }
  );
  if (!order) return res.status(404).json({ error: 'Order not found' });
  res.json(order);
});`, notes: [
          { line: 2, text: 'The owner comes from the verified login, never from the request body' },
          { line: 10, text: 'Pick allowed fields. Passing req.body whole lets a caller change userId' },
          { line: 12, text: 'Ownership is part of the filter, so other users get 404' },
          { line: 14, text: 'Updates skip validators unless you ask' },
        ] },
        { t: 'analogy', title: 'A bank transfer slip', text: "A transaction is a slip with several lines: take stock, create the order. The teller either processes the whole slip or tears it up. Nobody ever sees half of it done." },

        { t: 'h3', text: 'Create and delete' },
    { t: 'code', lang: 'js', title: 'routes/orders.js, the other two verbs', code: `router.post('/', requireAuth, async (req, res) => {
  const { lines } = req.body;
  const priced = await priceLines(lines);
  const order = await Order.create({ userId: req.user.id, lines: priced });
  res.status(201).json(order);
});

router.delete('/:id', requireAuth, async (req, res) => {
  const result = await Order.deleteOne({
    _id: req.params.id,
    userId: req.user.id,
    status: 'placed',
  });
  if (result.deletedCount === 0) {
    return res.status(404).json({ error: 'No cancellable order found' });
  }
  res.status(204).end();
});

async function priceLines(lines = []) {
  const ids = lines.map((l) => l.productId);
  const products = await Product.find({ _id: { $in: ids } }).lean();
  const byId = new Map(products.map((p) => [String(p._id), p]));

  return lines.map(({ productId, qty }) => {
    const p = byId.get(String(productId));
    if (!p) throw Object.assign(new Error('Unknown product'), { status: 400 });
    return { productId, qty, name: p.name, price: p.price };
  });
}`, notes: [
      { line: 3, text: 'Never accept a price from the client. Look it up yourself' },
      { line: 12, text: 'The business rule sits in the filter: shipped orders cannot be deleted' },
      { line: 22, text: 'One query for all the products, not one per line' },
      { line: 28, text: 'Copy the current name and price into the order (the snapshot)' },
    ] },
        { t: 'h', text: 'Transactions with Mongoose' },
        { t: 'p', text: "Transactions need a replica set. Atlas gives you one; a plain single local server does not. Use `connection.transaction()`, and pass the **session** to every operation inside it." },
        { t: 'code', lang: 'js', title: 'services/placeOrder.js', code: `export async function placeOrder(userId, productId, qty) {
  let order;

  await mongoose.connection.transaction(async (session) => {
    const product = await Product.findOneAndUpdate(
      { _id: productId, stock: { $gte: qty } },
      { $inc: { stock: -qty } },
      { session, returnDocument: 'after' }
    );
    if (!product) {
      throw Object.assign(new Error('Not enough stock'), { status: 409 });
    }

    [order] = await Order.create(
      [{ userId, lines: [
        { productId, name: product.name, price: product.price, qty },
      ] }],
      { session }
    );
  });

  return order;
}`, notes: [
          { line: 6, text: 'The stock check is inside the update, so two buyers cannot both take the last item' },
          { line: 8, text: 'Forget the session and this write is not part of the transaction' },
          { line: 11, text: 'Throwing aborts the transaction and undoes the stock change' },
          { line: 14, text: 'With options, create() needs an array as the first argument' },
        ] },
        { t: 'table', title: 'Choose the right call', head: ['You want', 'Use', 'Runs save hooks and full validation?'], rows: [
          ['Change a loaded document with rules', '`doc.save()`', 'Yes'],
          ['One atomic change by filter', '`findOneAndUpdate`', 'No; add `runValidators`'],
          ['Change many at once', '`updateMany`', 'No'],
          ['Read-only list', '`find().lean()`', 'Not a write'],
          ['Insert several', '`insertMany`', 'Validates, but runs insertMany hooks instead of save hooks'],
        ] },
        { t: 'hand', text: "A good review question to ask yourself: which user id does this query trust? If the answer is one the client typed, fix it before anything else." },
        { t: 'quiz', q: 'Inside `pre("findOneAndUpdate")`, what does `this` refer to?', options: ['The query being run', 'The updated document', 'The model class', 'The HTTP request'], answer: 0, why: 'It is query middleware. No document is loaded, so use this.getFilter() and this.getUpdate().' },
        { t: 'table', title: 'Symptoms and fixes', head: ['Symptom', 'Likely cause', 'Fix'], rows: [
      ['`buffering timed out after 10000ms`', 'Queries ran but the connection never opened', 'Await `mongoose.connect`, check the URI and the Atlas IP list'],
      ['Duplicates saved despite `unique: true`', 'The index was never built, often because duplicates already existed', 'Clean the data, then create the index'],
      ['A field you send is silently missing', 'It is not in the schema, so strict mode drops it', 'Add it to the schema'],
      ['`OverwriteModelError`', 'The same model compiled twice', 'Define each model in one module and import it'],
      ['`Transaction numbers are only allowed on a replica set member or mongos`', 'A standalone local server', 'Use Atlas, or start a one-node replica set'],
    ] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Create the order API and call it with: no lines, a made-up product id of the right shape, `/orders/abc` on PATCH, and another user’s order id. Correct result: **400** (validation), **400** (unknown product), **400** (cast error) and **404**. None of them should produce a 500 or show a raw database message.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'Embed or reference order lines?', a: 'Embed. They belong to one order, are read with it and have a bounded size. Reference things that are shared, large or grow without limit.' },
          { q: 'What does lean() do?', a: 'It returns plain JavaScript objects instead of full Mongoose documents. It is faster and lighter, but there is no save(), no virtuals and no document methods.' },
          { q: 'Why might a save hook not run on an update?', a: 'updateOne, updateMany and findOneAndUpdate are query operations. They trigger query middleware, not save middleware.' },
          { q: 'How do you stop a password hash leaking from an API?', a: 'Mark the field select: false, strip it in toJSON, and return only the fields a client needs.' },
        ] },
        { t: 'keypoints', items: [
          'Subdocuments for owned, bounded data; copy values that must not change later',
          'select: false for secrets; unique is an index, not a validator',
          'Document middleware has the document in this; query middleware has the query',
          'Map ValidationError, CastError and code 11000 to 400, 400 and 409',
          'Allow-list fields and filter by the logged-in owner',
          'In transactions, pass the session to every operation',
        ] },
      ],
    },
    {
      id: 'production-and-interviews', title: 'Security, performance, backups and interview prep', minutes: 23, part: 'Part 4 · Real applications',
      summary: 'Lock the database down, find slow queries, recover from disasters, choose between MongoDB and SQL, and rehearse.',
      blocks: [
        { t: 'h', text: 'Security: assume someone is scanning for you' },
        { t: 'p', text: 'Thousands of MongoDB servers have been wiped or ransomed because they were open to the internet with no password. A self-installed server listens only on your own machine by default, but **access control is off** until you turn it on.' },
        { t: 'diagram', kind: 'layers', title: 'Layers of defence', layers: [
          { label: 'Network', sub: 'private network, firewall, IP access list', tone: 'violet' },
          { label: 'Encryption in transit', sub: 'TLS', tone: 'cyan' },
          { label: 'Authentication', sub: 'who are you? (SCRAM, certificates)', tone: 'pink' },
          { label: 'Authorization', sub: 'what may you do? (roles)', tone: 'amber' },
          { label: 'Application', sub: 'validate input, no injection', tone: 'green' },
        ] },
        { t: 'code', lang: 'js', title: 'a user with only what it needs', code: `use admin
db.createUser({
  user: 'shopApp',
  pwd: passwordPrompt(),
  roles: [{ role: 'readWrite', db: 'shop' }]
})`, notes: [
          { line: 4, text: 'Asks for the password, so it never lands in your shell history' },
          { line: 5, text: '**Least privilege**: read and write one database, nothing else' },
        ] },
        { t: 'p', text: 'Then enable it with `security.authorization: enabled` in `mongod.conf` and restart. Create an administrator user first. In Atlas, access control and TLS are already on.' },
        { t: 'table', title: 'Common built-in roles', head: ['Role', 'Allows'], rows: [
          ['`read`', 'Read one database'],
          ['`readWrite`', 'Read and write one database'],
          ['`dbAdmin`', 'Indexes, validation, statistics'],
          ['`userAdmin`', 'Manage users of a database'],
          ['`root`', 'Everything. Never give this to an app'],
        ] },
        { t: 'h3', text: 'NoSQL injection' },
        { t: 'p', text: 'Filters are objects. If you pass request data straight in, an attacker can send an **operator** where you expected a string.' },
        { t: 'codetabs', tabs: [
          { label: 'Vulnerable', lang: 'js', code: `app.post('/reset', async (req, res) => {
  const user = await users.findOne({
    resetToken: req.body.token
  });
  // attacker sends: { "token": { "$ne": null } }
});`, notes: [
            { line: 3, text: 'May receive an object, not a string' },
            { line: 5, text: 'Now it matches any user who has a token' },
          ] },
          { label: 'Safe', lang: 'js', code: `app.post('/reset', async (req, res) => {
  const { token } = req.body;
  if (typeof token !== 'string') {
    return res.status(400).json({ error: 'Bad input' });
  }
  const user = await users.findOne({ resetToken: token });
});`, notes: [
            { line: 3, text: 'Check types at the edge. A validation library such as Zod does this well' },
          ] },
        ] },
        { t: 'hand', text: 'You expected a piece of text and received an instruction. `{ $ne: null }` means "anything that is not empty", so "who owns this token?" quietly becomes "give me anyone who has a token". The `typeof` check shuts that door.' },
        { t: 'list', items: [
          'In Mongoose, `mongoose.set(\'sanitizeFilter\', true)` wraps such objects so they are not treated as operators.',
          'Never feed user text into `$where` or `$function`, which run JavaScript on the server.',
          'Hash passwords with a slow algorithm such as argon2 or bcrypt (REST APIs and Auth topic). Never store them as plain text.',
          'Atlas and Enterprise add encryption at rest; **Queryable Encryption** keeps chosen fields encrypted even from the server.',
          'Install patch releases. Security fixes arrive in them.',
        ] },
        { t: 'h', text: 'Performance: measure, then fix' },
        { t: 'p', text: 'MongoDB keeps frequently used data and indexes in memory. The portion you touch all the time is the **working set**. Speed is good while it fits in RAM and drops sharply when the server keeps going to disk.' },
        { t: 'hand', text: 'Think of your desk and a cupboard down the hall. Papers on the desk (memory) are instant to reach. Once your daily papers no longer fit, you keep walking to the cupboard (disk), and queries that used to be quick start to drag.' },
        { t: 'code', lang: 'js', title: 'find slow operations', code: `db.setProfilingLevel(1, { slowms: 100 })

db.system.profile.find()
  .sort({ ts: -1 })
  .limit(5)

db.currentOp({ secs_running: { $gt: 5 } })
db.setProfilingLevel(0)`, notes: [
          { line: 1, text: 'Level 1 records operations slower than 100 ms' },
          { line: 3, text: 'Each entry shows `planSummary`, `docsExamined`, `nreturned` and `millis`' },
          { line: 7, text: 'What is running right now and has taken over 5 seconds' },
        ] },
        { t: 'table', title: 'Symptom and likely fix', head: ['Symptom', 'Likely cause', 'Fix'], rows: [
          ['`COLLSCAN` in the profile', 'Missing index', 'Index by ESR'],
          ['Docs examined far above returned', 'Weak index', 'Better compound index'],
          ['Slow deep pages', 'Large `skip`', 'Keyset pagination'],
          ['Slow, heavy reads', 'Huge documents or arrays', 'Project fields, remodel'],
          ['Slow writes', 'Too many indexes', 'Drop unused ones'],
          ['Too many connections', 'Client per request', 'Share one client'],
          ['Many small queries', 'N+1 pattern', '`$in`, `$lookup` or populate once'],
        ] },
        { t: 'callout', kind: 'tip', text: 'Set a time limit on user-facing queries with `maxTimeMS` (for example `.maxTimeMS(2000)`) so one bad query cannot run forever. Atlas also offers a Performance Advisor that suggests indexes from real traffic.' },
        { t: 'diagram', kind: 'flow', direction: 'row', title: 'Finding and fixing a slow query', steps: [
      { label: 'Notice', sub: 'slow query log or profiler', tone: 'red' },
      { label: 'Explain', sub: 'COLLSCAN? examined vs returned', tone: 'amber' },
      { label: 'Change', sub: 'index, query or model', tone: 'cyan' },
      { label: 'Measure again', sub: 'keep it only if it helped', tone: 'green' },
    ] },
        { t: 'h', text: 'Backups' },
        { t: 'p', text: 'A replica set is **not** a backup. If someone runs `deleteMany({})`, every copy deletes the data within moments. A backup is a separate copy from an earlier time.' },
        { t: 'code', lang: 'bash', title: 'logical backup with the Database Tools', code: `mongodump --uri="$MONGODB_URI" --db=shop --archive=shop.gz --gzip

mongorestore --uri="$MONGODB_URI" --archive=shop.gz --gzip \\
  --nsFrom='shop.*' --nsTo='shop_restore.*'

mongoexport --uri="$MONGODB_URI" --db=shop \\
  --collection=products --jsonArray --out=products.json`, notes: [
          { line: 1, text: 'Writes BSON, so all types are preserved' },
          { line: 4, text: 'Restore into a different database first, then check it' },
          { line: 6, text: 'JSON or CSV for sharing data. Not a reliable backup format' },
        ] },
        { t: 'table', title: 'Backup methods', head: ['Method', 'Good for', 'Watch out'], rows: [
          ['`mongodump`', 'Small and medium data', 'Slow to restore when large'],
          ['Disk snapshots', 'Large self-managed servers', 'Must be consistent, including the journal'],
          ['Atlas Cloud Backup', 'Managed clusters', 'Depends on cluster tier'],
          ['Point-in-time recovery', 'Undo a mistake to the minute', 'Costs more storage'],
        ] },
        { t: 'callout', kind: 'remember', text: 'A backup you have never restored is only a hope. Practise the restore, keep copies away from the database server, and protect them as carefully as the database. Do not rely on a free cluster to keep your only copy.' },
        { t: 'h', text: 'MongoDB or SQL: how to decide' },
        { t: 'table', head: ['Topic', 'MongoDB', 'SQL (e.g. PostgreSQL)'], rows: [
          ['Data unit', 'Document, nested', 'Rows in related tables'],
          ['Schema', 'Flexible, optional rules', 'Defined up front, enforced'],
          ['Relationships', 'Embed, or `$lookup`', 'Joins and foreign keys'],
          ['Query language', 'JSON-like queries and pipelines', 'SQL'],
          ['Transactions', 'Supported; design to need few', 'Central and routine'],
          ['Scaling out', 'Sharding built in', 'Replicas built in; sharding takes extra work'],
          ['Design starts from', 'Access patterns', 'Normalised entities'],
        ] },
        { t: 'table', title: 'Translating SQL ideas', head: ['SQL', 'MongoDB'], rows: [
          ['`SELECT name FROM products`', '`find({}, { name: 1 })`'],
          ['`WHERE price > 500`', '`{ price: { $gt: 500 } }`'],
          ['`ORDER BY price DESC LIMIT 3`', '`.sort({ price: -1 }).limit(3)`'],
          ['`GROUP BY` / `HAVING`', '`$group`, then `$match`'],
          ['`LEFT JOIN`', '`$lookup`'],
          ['`UPDATE ... SET`', '`updateMany` with `$set`'],
        ] },
        { t: 'p', text: 'A good interview answer is never "MongoDB is faster". Say what the data looks like and how it is accessed. PostgreSQL can store JSON, and MongoDB can join and transact, so the difference is mainly in what each makes easy. Many systems use both.' },
        { t: 'analogy', title: 'Backpack or toolbox', text: 'A backpack lets you drop things in and carry related items together. A toolbox with fitted slots takes setup but keeps everything in its exact place. Pick by what you carry and how often you rearrange it.' },
        { t: 'h', text: 'Before you ship: a checklist' },
        { t: 'list', ordered: true, items: [
          'Access control on, least-privilege users, no public network access.',
          'TLS on, secrets in environment variables or a secret manager.',
          'Input types validated; schema rules and unique indexes in place.',
          'Indexes checked with `explain` against real query shapes.',
          'No unbounded arrays; lists are paginated.',
          'At least a three-member replica set, with majority writes.',
          'Backups scheduled and a restore tested.',
          'Alerts on disk space, memory, connections and replication lag.',
        ] },
        { t: 'hand', text: 'Disk full is one of the most boring and most common outages. Set that alert first.' },
        { t: 'h', text: 'Interview rehearsal' },
        { t: 'qa', title: 'Basics and queries', items: [
          { q: 'What is MongoDB and when would you pick it?', a: 'A document database storing BSON documents in collections. Pick it when data is naturally nested or varies in shape, when you read whole objects, and when you may need to scale out.' },
          { q: 'What is an ObjectId made of?', a: '12 bytes: a 4-byte timestamp, a 5-byte random value per process and a 3-byte counter.' },
          { q: 'Difference between find and findOne?', a: '`find` returns a cursor over all matches. `findOne` returns the first matching document or null.' },
          { q: 'What does $elemMatch solve?', a: 'It requires one array element to satisfy all the conditions, instead of letting different elements satisfy different ones.' },
        ] },
        { t: 'qa', title: 'Design, speed and scale', items: [
          { q: 'Design comments for a social app.', a: 'A separate `comments` collection with `postId`, indexed on `{ postId: 1, createdAt: -1 }`, with keyset pagination. Keep a comment count and perhaps the latest few comments in the post.' },
          { q: 'A query is slow. What do you do?', a: 'Run `explain(\'executionStats\')`, look for COLLSCAN or an in-memory SORT, compare documents examined with returned, add or reorder an index, then re-measure.' },
          { q: 'Is a replica set a backup?', a: 'No. Deletes and corruption replicate too. Backups are separate, older copies.' },
          { q: 'How would you choose a shard key?', a: 'High cardinality (many distinct values), even distribution, not monotonically increasing, and present in the most frequent queries.' },
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Send `{"email":"a@b.com","password":{"$ne":null}}` to your own practice login. Correct result: it is rejected with 400 because the password is not a string. If it logs you in, you have found NoSQL injection: validate types before building the filter.' },
        { t: 'qa', title: 'Scenario questions', items: [
          { q: 'Two users buy the last item at once. How do you stay correct?', a: 'Conditional atomic update on the product (`stock: { $gte: qty }` with `$inc`). If the order must be created together with it, put both in a transaction.' },
          { q: 'Your documents are approaching 16 MB. Why, and what now?', a: 'Almost always an unbounded array. Move the elements to their own collection referencing the parent, or bucket them. GridFS exists for large files, though object storage is usually better.' },
          { q: 'Users sometimes do not see data they just saved.', a: 'Reads are probably going to lagging secondaries. Read from the primary for read-your-own-writes, or use causally consistent sessions with majority concerns.' },
        ] },
        { t: 'h', text: 'Keeping an eye on a running database' },
        { t: 'code', lang: 'js', title: 'quick health checks', code: `db.serverStatus().connections
db.orders.aggregate([{ $collStats: { storageStats: {} } }])
rs.status()
rs.printSecondaryReplicationInfo()`, notes: [
          { line: 1, text: 'Open and available connections' },
          { line: 2, text: 'Document count, average size and index size' },
          { line: 3, text: 'Which member is primary and whether all are healthy' },
          { line: 4, text: 'How far each secondary is behind' },
        ] },
        { t: 'h3', text: 'Changing the shape of data safely' },
        { t: 'steps', items: [
          { title: 'Make code tolerant', text: 'Deploy code that can read both the old and the new shape.' },
          { title: 'Write the new shape', text: 'All new and updated documents use it, with a `schemaVersion` field.' },
          { title: 'Backfill in batches', text: 'Convert old documents a few thousand at a time, watching load. Take a backup first.' },
          { title: 'Tighten and clean', text: 'Once none are left, add validation and remove the old code path.' },
        ] },
        { t: 'callout', kind: 'tip', title: 'Upgrades', text: 'Upgrade one major version at a time following the release notes, test your queries on a copy first, and update the driver or Mongoose to a release that supports the new server.' },
        { t: 'callout', kind: 'info', title: 'What to monitor', text: 'Watch operations per second, slow queries, memory and cache use, disk space and disk latency, open connections, and replication lag. Atlas shows these as charts with alerts. For self-managed servers, export them to a monitoring system your team already uses.' },
        { t: 'p', text: 'Write a short **runbook** too: who is alerted, how to restore a backup, and how to roll back a bad release. Calm instructions written in advance beat clever thinking at 3 a.m.' },
        { t: 'quiz', q: 'A developer deletes a collection by mistake on a healthy three-member replica set. How do you get it back?', options: ['Read it from a secondary', 'Restore from a backup', 'Elect a new primary', 'Add another member'], answer: 1, why: 'The drop is replicated to the secondaries, so only an earlier backup (or point-in-time recovery) helps.' },
        { t: 'quiz', q: 'What is the best defence against operator injection in a login or token lookup?', options: ['Add an index', 'Validate that inputs are the expected types', 'Use `findOne` instead of `find`', 'Compress the data'], answer: 1, why: 'If the value must be a string, an injected object such as `{ $ne: null }` is rejected before it reaches the query.' },
        { t: 'callout', kind: 'interview', title: 'Practise this out loud', text: 'Take the shop and explain: why items are embedded in orders, why customers are referenced, which indexes you would add, how checkout stays correct, and what you would shard on if it grew a thousand times. That one story answers most MongoDB rounds.' },
        { t: 'keypoints', items: [
          'Turn on authentication, restrict the network, use TLS and least privilege.',
          'Validate input types to stop NoSQL injection.',
          'Profile and `explain` before optimising.',
          'Replication is not backup; test your restores.',
          'Choose MongoDB or SQL from data shape and access patterns, and be able to say why.',
        ] },
      ],
    },
  ],
};
