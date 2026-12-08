export default {
  id: 'mysql', title: 'MySQL', icon: 'mysql', color: '#0d9488', desc: 'The most widely deployed open-source relational database.', level: 'Beginner to Advanced',
  lectures: [
    // ───────────────────────── 1
    {
      id: 'database-and-setup', title: 'Databases, MySQL and your first session', minutes: 21, part: 'Part 1 · Foundations',
      summary: 'What a database really is, how to install MySQL, open a client and run your first commands.',
      blocks: [
        { t: 'h', text: 'What is a database?' },
        { t: 'p', text: 'An app has to remember things: who signed up, what they ordered, how many copies are left. If it keeps them only in the program\'s memory, everything vanishes when the program stops. So the data goes into a **database**: an organised collection of data that is saved on disk and can be searched and changed safely.' },
        { t: 'p', text: 'You do not edit those files yourself. A program called a **database server** owns them. Other programs, called **clients**, send it requests, and it sends back answers. **MySQL** is one such database server. It is open source, it has been around since 1995, and Oracle now maintains it. A huge number of websites run on it, including most WordPress sites.' },
        { t: 'diagram', kind: 'seq', title: 'Client and server', caption: 'Your app is a client in exactly the same way the mysql command-line tool is.', actors: ['Client (you or your app)', 'MySQL server', 'Files on disk'], messages: [
          { from: 0, to: 1, text: 'connect with user name and password' },
          { from: 0, to: 1, text: 'request: show books under 400' },
          { from: 1, to: 2, text: 'read the stored data' },
          { from: 2, to: 1, text: 'raw bytes', dashed: true },
          { from: 1, to: 0, text: 'result: two books', dashed: true },
        ] },
        { t: 'h', text: 'Tables, rows and columns' },
        { t: 'p', text: 'MySQL is a **relational database**. That means data lives in **tables**. A table looks like a spreadsheet grid. Each **column** has a name and holds one kind of fact. Each **row** is one thing: one book, one customer, one order.' },
        { t: 'table', title: 'A table called books', head: ['id', 'title', 'price', 'stock'], rows: [
          ['1', 'The Silent River', '350.00', '12'],
          ['2', 'Learning SQL by Doing', '650.00', '5'],
          ['3', 'Night Train', '299.00', '0'],
        ] },
        { t: 'analogy', title: 'Like a spreadsheet with a strict clerk', text: 'In a spreadsheet anybody can type "cheap" into the price column. A database has a clerk at the door who checks every value against the rules of that column and refuses anything that does not fit. That strictness is the whole point.' },
        { t: 'p', text: 'The language you use to talk to a relational database is **SQL** (Structured Query Language, said "S-Q-L" or "sequel"). One complete instruction is called a **statement**, and it ends with a semicolon. A statement that asks for data is often called a **query**.' },
        { t: 'cards', items: [
          { title: 'Server', text: 'The MySQL program (named mysqld) that runs in the background and owns the data.' },
          { title: 'Client', text: 'Anything that connects to it: the mysql command, a graphical tool, or your Node.js app.' },
          { title: 'Database (schema)', text: 'A named folder of tables. In MySQL, "database" and "schema" mean the same thing.' },
          { title: 'Port', text: 'A numbered door on a computer. MySQL listens on port 3306 by default.' },
        ] },
        { t: 'hand', text: "Three words get mixed up. The server is the program that is always running. A database is one folder of tables inside it. The client is whatever you type into. Closing your client does not stop the server or lose any data." },
        { t: 'h', text: 'Which version to install' },
        { t: 'p', text: 'MySQL publishes two kinds of releases. **LTS** (Long Term Support) releases get fixes for years and keep their behaviour stable. **Innovation** releases bring new features quickly and are replaced every few months. These notes target **8.4 LTS**.' },
        { t: 'table', title: 'MySQL version lines', head: ['Version', 'Kind', 'What it means for you'], rows: [
          ['5.7', 'Old', 'Out of support since October 2023. You may meet it in old projects'],
          ['8.0', 'Older', 'Very common in existing systems. Support ended in April 2026'],
          ['**8.4**', 'LTS', 'The version these notes use'],
          ['9.0 to 9.6', 'Innovation', 'Short-lived feature releases'],
          ['9.7', 'LTS', 'The newer LTS line, released in April 2026. What you learn here carries over'],
        ] },
        { t: 'callout', kind: 'info', title: 'MariaDB is a different product', text: 'MariaDB started as a copy of MySQL and the two have since drifted apart. Most basic SQL works on both, but some features and behaviour differ. Check which one a server really runs with `SELECT VERSION();`.' },
        { t: 'h', text: 'Installing MySQL' },
        { t: 'p', text: 'A **terminal** is the text window where you type commands: Terminal on macOS and Linux, PowerShell on Windows. Pick one row below. All of them give you a running server.' },
        { t: 'table', title: 'Ways to install', head: ['Your system', 'What to do', 'Start the server'], rows: [
          ['Windows', 'Download the MySQL 8.4 MSI installer from dev.mysql.com, then run the **MySQL Configurator** it offers', 'The Configurator can set it up as a Windows service that starts by itself'],
          ['macOS', '`brew install mysql@8.4` (Homebrew), or the DMG package from dev.mysql.com', '`brew services start mysql@8.4`'],
          ['Ubuntu / Debian', 'Add the MySQL APT repository, choose 8.4, then `sudo apt install mysql-server`', '`sudo systemctl start mysql`'],
          ['Docker', 'Run the official image (see below). Docker runs programs in isolated boxes', 'It starts with the container'],
        ] },
        { t: 'code', lang: 'bash', title: 'terminal: install paths for Docker and Homebrew', code: `# Docker: one command gives you a server
docker run --name mysql84 -e MYSQL_ROOT_PASSWORD=change-me -p 3306:3306 -d mysql:8.4
docker exec -it mysql84 mysql -u root -p

# Homebrew on macOS
brew install mysql@8.4
brew services start mysql@8.4
"$(brew --prefix mysql@8.4)/bin/mysql" -u root`, notes: [
          { line: 2, text: 'Sets the password of the administrator account and maps port 3306. Wait about half a minute before connecting' },
          { line: 3, text: 'Opens the mysql client inside the container. -u is the user name, -p asks for the password' },
          { line: 7, text: 'Runs the server in the background and restarts it after a reboot' },
          { line: 8, text: 'The versioned formula is not added to your PATH, so call it by its full path. A fresh Homebrew install has no root password yet' },
        ] },
        { t: 'callout', kind: 'warn', title: 'Set a root password', text: '`root` is the administrator account that can do anything. If your install left it without a password, run `mysql_secure_installation` once. It sets a password and removes test leftovers.' },
        { t: 'h', text: 'Opening a client' },
        { t: 'p', text: 'The `mysql` command is the official command-line client. If you prefer windows and buttons, **MySQL Workbench** (from Oracle), **DBeaver** or **TablePlus** do the same job. Learn the command line anyway, because servers rarely have a graphical screen.' },
        { t: 'code', lang: 'bash', title: 'connect', code: `mysql -u root -p
mysql -h 127.0.0.1 -P 3306 -u root -p
mysql -u root -p bookshop`, notes: [
          { line: 1, text: 'Connect to the server on this computer. You are asked for the password, so it never appears on screen' },
          { line: 2, text: '-h is the host (which computer), capital -P is the port. 127.0.0.1 means "this computer"' },
          { line: 3, text: 'A name at the end picks a database straight away (it must already exist)' },
        ] },
        { t: 'quiz', q: 'In `mysql -u root -p`, what does `-p` do on its own?', options: ['Sets the port number to the default', 'Prints the server version', 'Makes the client ask you for the password', 'Picks a database called root'], answer: 2, why: 'Lowercase `-p` means password. With nothing after it, the client prompts for it. Capital `-P` is the port.' },
        { t: 'h', text: 'Your first session' },
        { t: 'p', text: 'You now see a `mysql>` prompt. Type statements and press Enter. Nothing runs until MySQL sees the semicolon, so a long statement can spread over many lines. Anything after `-- ` (two dashes and a space) is a **comment** that MySQL ignores.' },
        { t: 'code', lang: 'sql', title: 'first commands', code: `SELECT VERSION();
SELECT 2 + 3 AS five, CONCAT('Hello ', 'MySQL') AS greeting;

CREATE DATABASE bookshop;
SHOW DATABASES;
USE bookshop;
SELECT DATABASE();
SHOW TABLES;`, notes: [
          { line: 1, text: 'SELECT means "show me". VERSION() is a function: a named operation that returns a value' },
          { line: 2, text: 'AS names a result column. CONCAT joins pieces of text' },
          { line: 4, text: 'Creates an empty database. Our whole course lives inside it' },
          { line: 6, text: 'USE chooses the database for the statements that follow. Forget it and you get "No database selected"' },
          { line: 8, text: 'Lists tables. For now the answer is "Empty set"' },
        ] },
        { t: 'hand', text: "Logging in puts you inside the server, but not inside any folder yet. `USE bookshop;` opens the folder. The choice lasts only for this connection, so pick it again when you reconnect tomorrow." },
        { t: 'code', lang: 'sql', title: 'what line 2 returns', code: `SELECT 2 + 3 AS five, CONCAT('Hello ', 'MySQL') AS greeting;`, output: `+------+-------------+
| five | greeting    |
+------+-------------+
|    5 | Hello MySQL |
+------+-------------+` },
        { t: 'table', title: 'Client commands worth knowing', head: ['Type this', 'It does'], rows: [
          ['`SHOW DATABASES;`', 'Lists databases'],
          ['`USE bookshop;`', 'Switches database'],
          ['`SHOW TABLES;`', 'Lists tables in the current database'],
          ['`DESCRIBE books;`', 'Shows the columns of a table'],
          ['`SHOW CREATE TABLE books;`', 'Shows the exact statement that would rebuild the table'],
          ['End a statement with `\\G`', 'Prints each row vertically, great for wide results'],
          ['`\\c`', 'Cancels the half-typed statement'],
          ['`source setup.sql`', 'Runs the statements saved in a file'],
          ['`exit`', 'Leaves the client'],
        ] },
        { t: 'callout', kind: 'tip', title: 'Stuck on a -> prompt?', text: 'A prompt that shows `->` means MySQL is still waiting. Usually you forgot the semicolon. If it shows `\'>` you left a quote open: type the closing quote, then `\\c` to cancel.' },
        { t: 'hand', text: 'Type every statement yourself. Copy and paste teaches your clipboard, not you.' },
        { t: 'h3', text: 'Walkthrough: what happens when you press Enter' },
        { t: 'diagram', kind: 'flow', title: 'One statement, from keyboard to screen', steps: [
          { label: 'mysql client', sub: 'collects text up to ;', tone: 'violet' },
          { label: 'Network', sub: 'port 3306', tone: 'cyan' },
          { label: 'Parser', sub: 'is it valid SQL?', tone: 'amber' },
          { label: 'Optimizer', sub: 'how to get the rows', tone: 'pink' },
          { label: 'Storage engine', sub: 'InnoDB reads pages', tone: 'green' }
        ], caption: 'The answer travels back the same way and the client draws it as a text table.' },
        { t: 'steps', items: [
          { title: 'You connect', text: 'The server checks the user name, the host you come from and the password. Only then do you get a `mysql>` prompt.' },
          { title: 'You choose a database', text: '`USE bookshop;` tells the server where unqualified table names live. You could also write `bookshop.books` each time.' },
          { title: 'You send a statement', text: 'Nothing is sent until the semicolon. The server checks syntax, then names, then your permission.' },
          { title: 'You read the reply', text: 'A query returns rows and `3 rows in set`. A change returns `Query OK, 1 row affected`. A failure returns `ERROR` with a number you can search for.' }
        ] },
        { t: 'table', title: 'Symptom, cause, fix', head: ['What you see', 'Cause', 'Fix'], rows: [
          ["`ERROR 2002` / `2003` Can't connect", 'The server is not running, or wrong host or port', 'Start the service or container'],
          ['`ERROR 1045` Access denied', 'Wrong user, host or password', 'Check `-u`, `-h` and type the password at the prompt'],
          ['`ERROR 1046` No database selected', 'You skipped `USE`', '`USE bookshop;`'],
          ['`ERROR 1064` You have an error in your SQL syntax', 'Typo; the message quotes the text where parsing stopped', 'Look just **before** the quoted part'],
          ['`ERROR 1146` Table does not exist', 'Wrong database, name or letter case', '`SHOW TABLES;`']
        ] },
        { t: 'h', text: 'Naming and letter case' },
        { t: 'list', items: [
          'Keywords such as `SELECT` work in any case. Writing them in capitals just makes them easy to spot.',
          'Column names ignore case on every system.',
          'Table and database names are **case-sensitive on Linux** by default, but not on Windows or macOS. Use lowercase with underscores (`order_items`) and you will never be bitten.',
          'Put text values in single quotes: `\'Pune\'`. Backticks are only for names that clash with a keyword.',
        ] },
        { t: 'quiz', q: 'A query on a table named `Orders` works on your Mac but fails on the Linux server with "table does not exist", where the table was created as `orders`. Why?', options: ['Table names are case-sensitive on Linux by default', 'Linux requires double quotes around table names', 'SQL keywords must be capitals on Linux', 'The semicolon is optional only on macOS'], answer: 0, why: 'Table names map to files, and the default setting follows the file system. Keeping every name lowercase avoids the problem.' },
        { t: 'qa', title: 'Interview corner', items: [
          { q: 'What is the difference between SQL and MySQL?', a: 'SQL is the **language** for working with relational data. MySQL is a **database server program** that understands SQL (plus some extensions of its own). PostgreSQL, SQL Server and Oracle also speak SQL, each with differences.' },
          { q: 'What is a relational database?', a: 'A database that stores data in tables of rows and typed columns, and links tables through shared key values. It can enforce rules and combine tables in one query.' },
          { q: 'What is the difference between a database and a schema in MySQL?', a: 'None. `CREATE SCHEMA` is a synonym for `CREATE DATABASE`. In some other products, such as PostgreSQL, a schema is a level inside a database.' },
          { q: 'Which default port does MySQL use?', a: '3306 for the classic protocol. The separate X Protocol uses 33060.' },
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Connect, then run `SELECT CURRENT_USER(), 10 DIV 3 AS q, 10 % 3 AS r;`. A correct result is one row showing your account (such as `root@localhost`), `3` and `1`. Then run `SHOW DATABASES;` and find `bookshop` beside system databases such as `mysql` and `information_schema`." },
        { t: 'keypoints', items: [
          'A database server stores data; clients send it SQL statements.',
          'Relational data lives in tables: columns describe, rows are the items.',
          'Install 8.4 LTS, then connect with `mysql -u root -p`.',
          'Statements end with `;`. Use `\\c` to cancel and `\\G` for vertical output.',
          '`CREATE DATABASE bookshop; USE bookshop;` is our starting point.',
          'Keep table names lowercase: Linux treats case as significant.',
        ] },
      ],
    },
    // ───────────────────────── 2
    {
      id: 'tables-types-constraints', title: 'Data types, tables and constraints', minutes: 24, part: 'Part 1 · Foundations',
      summary: 'Pick the right type for every column and write rules that keep bad data out for good.',
      blocks: [
        { t: 'h', text: 'Every column has a type' },
        { t: 'p', text: 'A **data type** says what kind of value a column can hold. It decides how much space a value takes, how values sort and compare, and what gets rejected. Choosing well now saves a painful change later, when the table has millions of rows.' },
        { t: 'h3', text: 'Whole numbers' },
        { t: 'table', title: 'Integer types', head: ['Type', 'Bytes', 'Signed range', 'Typical use'], rows: [
          ['`TINYINT`', '1', '-128 to 127', 'Small flags, ratings'],
          ['`SMALLINT`', '2', '-32,768 to 32,767', 'Small counts'],
          ['`MEDIUMINT`', '3', 'about -8.3 to 8.3 million', 'Rarely worth it'],
          ['`INT`', '4', 'about -2.1 to 2.1 billion', 'Everyday numbers and ids'],
          ['`BIGINT`', '8', 'about -9.2 to 9.2 quintillion', 'Ids of tables that grow forever'],
        ] },
        { t: 'p', text: 'Add `UNSIGNED` to forbid negative numbers and double the upper limit (an `INT UNSIGNED` reaches about 4.2 billion). A "boolean" in MySQL is only another name for `TINYINT(1)`: `TRUE` is stored as 1 and `FALSE` as 0.' },
        { t: 'callout', kind: 'info', title: 'INT(11) does not mean 11 digits', text: 'The number in brackets after an integer type was only a **display width** hint. It never limited the value, and it has been deprecated since 8.0.17. Write plain `INT`.' },
        { t: 'h3', text: 'Decimals and money' },
        { t: 'p', text: '`DECIMAL(8,2)` stores exact numbers with 8 digits in total, 2 of them after the point, so up to 999999.99. `FLOAT` and `DOUBLE` store **approximations**, which is fine for sensor readings and wrong for money.' },
        { t: 'code', lang: 'sql', title: 'exact versus approximate', code: `SELECT 0.1e0 + 0.2e0 AS with_double,
       0.1 + 0.2     AS with_decimal;`, notes: [
          { line: 1, text: 'Writing e0 makes the number a DOUBLE (approximate)' },
          { line: 2, text: 'A plain 0.1 in MySQL is an exact DECIMAL' },
        ], output: `+---------------------+--------------+
| with_double         | with_decimal |
+---------------------+--------------+
| 0.30000000000000004 |          0.3 |
+---------------------+--------------+` },
        { t: 'hand', text: "Why the odd digits? `DOUBLE` stores numbers in binary, and 0.1 has no exact binary form, just as one third has no exact decimal form (0.3333...). The tiny errors add up. `DECIMAL` works in ordinary base ten digits, like you do on paper." },
        { t: 'h3', text: 'Text' },
        { t: 'table', title: 'Text types', head: ['Type', 'Holds', 'Use for'], rows: [
          ['`CHAR(n)`', 'Fixed length, up to 255 characters', 'Codes that are always the same length: country code'],
          ['`VARCHAR(n)`', 'Variable length, up to n characters', 'Names, emails, titles. Your default'],
          ['`TEXT`', 'Up to 65,535 bytes', 'Long descriptions'],
          ['`MEDIUMTEXT` / `LONGTEXT`', 'Up to about 16 MB / 4 GB', 'Articles, large documents'],
          ['`ENUM(\'a\',\'b\')`', 'Exactly one value from a fixed list. Sorts in the order the list was declared', 'Status fields that rarely change'],
        ] },
        { t: 'p', text: 'A **character set** is the list of characters a column can store, and a **collation** is the rule for comparing and sorting them. The default is `utf8mb4` with `utf8mb4_0900_ai_ci`. `utf8mb4` covers every Unicode character. `ai` means accent-insensitive and `ci` means case-insensitive, so `\'pune\' = \'Pune\'` is true.' },
        { t: 'callout', kind: 'warn', title: 'Avoid the old "utf8"', text: 'The name `utf8` has meant `utf8mb3`, a three-byte subset that cannot store many characters, including emoji. It is deprecated. Always say `utf8mb4`.' },
        { t: 'h3', text: 'Dates, times and the rest' },
        { t: 'table', title: 'Date, time and other types', head: ['Type', 'Example', 'Notes'], rows: [
          ['`DATE`', "'2026-06-01'", 'A calendar day'],
          ['`TIME`', "'14:30:00'", 'A time of day or a duration'],
          ['`DATETIME`', "'2026-06-01 14:30:00'", 'Stored exactly as given. Years 1000 to 9999. No time zone conversion'],
          ['`TIMESTAMP`', "'2026-06-01 14:30:00'", 'Converted to UTC on save and back to the session time zone on read. Ends in January 2038'],
          ['`JSON`', '\'{"pages": 320}\'', 'JSON is a text format for nested data. MySQL checks it and has functions to read inside it'],
          ['`BLOB`', 'binary bytes', 'Raw files. Usually better kept outside the database'],
        ] },
        { t: 'p', text: '**UTC** is the world reference time with no daylight saving. A simple, safe habit is to store UTC in `DATETIME` columns and convert for display in your app.' },
        { t: 'quiz', q: 'Which column type should store a product price such as 1299.50?', options: ['FLOAT', 'DOUBLE', 'VARCHAR(10)', 'DECIMAL(10,2)'], answer: 3, why: 'DECIMAL is exact. FLOAT and DOUBLE are approximations that drift when added, and text cannot be calculated or sorted correctly.' },
        { t: 'h', text: 'Constraints: rules the database enforces' },
        { t: 'p', text: 'A **constraint** is a rule attached to a column or table. The server checks it on every insert and change, whatever app or person made it. Two of them need a word first.' },
        { t: 'list', items: [
          'A **primary key** is the column (or columns) that identifies each row. No two rows share it and it is never empty.',
          'A **foreign key** is a column whose value must match a key in another table. `orders.customer_id` must be the id of a real customer.',
          '**NULL** is the marker for "no value here". A column marked `NOT NULL` refuses it.',
        ] },
        { t: 'table', title: 'Constraint cheat-sheet', head: ['Constraint', 'Guarantees', 'Example'], rows: [
          ['`PRIMARY KEY`', 'Unique and not NULL. One per table', '`id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY`'],
          ['`NOT NULL`', 'A value must be present', '`name VARCHAR(80) NOT NULL`'],
          ['`UNIQUE`', 'No two rows share the value. Several NULLs are allowed', '`UNIQUE (email)`'],
          ['`FOREIGN KEY`', 'The value exists in the referenced table', '`FOREIGN KEY (customer_id) REFERENCES customers(id)`'],
          ['`CHECK`', 'A condition holds for the row (enforced since 8.0.16)', '`CHECK (price >= 0)`'],
          ['`DEFAULT`', 'Not a rule: the value used when you give none', '`DEFAULT 0`'],
        ] },
        { t: 'h', text: 'Create the bookshop tables' },
        { t: 'p', text: '`CREATE TABLE` takes a name and a comma-separated list of columns, each written as **name, type, rules**. `AUTO_INCREMENT` makes MySQL hand out the next number for you. Order matters: a table must exist before another can point to it.' },
        { t: 'code', lang: 'sql', title: 'schema.sql (run this inside the bookshop database)', code: `CREATE TABLE customers (
  id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(80)  NOT NULL,
  email       VARCHAR(120) NOT NULL UNIQUE,
  city        VARCHAR(60),
  referred_by INT UNSIGNED,
  joined_on   DATE NOT NULL DEFAULT (CURRENT_DATE),
  FOREIGN KEY (referred_by) REFERENCES customers(id) ON DELETE SET NULL
);

CREATE TABLE books (
  id       INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  title    VARCHAR(150) NOT NULL,
  author   VARCHAR(80)  NOT NULL,
  category VARCHAR(40)  NOT NULL,
  price    DECIMAL(8,2) NOT NULL,
  stock    INT          NOT NULL DEFAULT 0,
  CONSTRAINT chk_books_price CHECK (price >= 0),
  CONSTRAINT chk_books_stock CHECK (stock >= 0)
);

CREATE TABLE orders (
  id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  customer_id INT UNSIGNED NOT NULL,
  status      ENUM('pending','shipped','delivered','cancelled') NOT NULL DEFAULT 'pending',
  ordered_on  DATE NOT NULL DEFAULT (CURRENT_DATE),
  FOREIGN KEY (customer_id) REFERENCES customers(id)
);

CREATE TABLE order_items (
  order_id   INT UNSIGNED NOT NULL,
  book_id    INT UNSIGNED NOT NULL,
  quantity   INT UNSIGNED NOT NULL,
  unit_price DECIMAL(8,2) NOT NULL,
  PRIMARY KEY (order_id, book_id),
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (book_id)  REFERENCES books(id),
  CONSTRAINT chk_items_quantity CHECK (quantity > 0)
);`, notes: [
          { line: 2, text: 'The usual id column: unsigned, numbered by MySQL, primary key' },
          { line: 6, text: 'Points back at the same table: which customer invited this one. NULL means nobody' },
          { line: 7, text: 'A default that is an expression must be wrapped in brackets (8.0.13 or newer)' },
          { line: 8, text: 'If the inviting customer is deleted, keep this row and blank the pointer' },
          { line: 18, text: 'Naming a constraint makes error messages readable and lets you drop it later' },
          { line: 35, text: 'Two columns together form the key: one book appears once per order' },
          { line: 36, text: 'CASCADE: deleting an order also deletes its item lines' },
        ] },
        { t: 'diagram', kind: 'graph', title: 'The bookshop schema', caption: 'Arrows point from the foreign key to the table it refers to.', nodes: [
          { id: 'c', label: 'customers', x: 12, y: 50, tone: 'violet' },
          { id: 'o', label: 'orders', x: 38, y: 50, tone: 'amber' },
          { id: 'i', label: 'order_items', x: 64, y: 50, tone: 'cyan' },
          { id: 'b', label: 'books', x: 88, y: 50, tone: 'green' },
        ], edges: [{ from: 'o', to: 'c', label: 'customer_id', directed: true }, { from: 'i', to: 'o', label: 'order_id', directed: true }, { from: 'i', to: 'b', label: 'book_id', directed: true }] },
        { t: 'hand', text: "Read each arrow as \"must point at a real row\". An order must name a real customer, and an item line must name a real order and a real book. That is also why you create, and fill, the parent table before the child." },
        { t: 'callout', kind: 'mistake', title: 'Inline REFERENCES is silently ignored in 8.4', text: 'Writing `customer_id INT REFERENCES customers(id)` next to the column is accepted by MySQL 8.4 and creates **no foreign key at all**. Use the separate `FOREIGN KEY (...) REFERENCES ...` line, as above. (MySQL 9.0 and newer enforce the inline form.) Check with `SHOW CREATE TABLE orders;`.' },
        { t: 'callout', kind: 'info', title: 'InnoDB', text: 'A **storage engine** is the part of MySQL that actually stores and reads table data. The default is **InnoDB**, which supports foreign keys, transactions (changes kept or undone as a group, next lecture) and crash recovery. The old MyISAM engine has none of those. Leave the default alone.' },
        { t: 'h', text: 'What the rules reject' },
        { t: 'code', lang: 'sql', title: 'try these on the empty tables', code: `INSERT INTO books (title, author, category, price)
VALUES ('Test', 'Nobody', 'Fiction', -5);
-- ERROR 3819: Check constraint 'chk_books_price' is violated.

INSERT INTO orders (customer_id) VALUES (999);
-- ERROR 1452: Cannot add or update a child row: a foreign key constraint fails`, notes: [
          { line: 1, text: 'INSERT adds a row. The next lecture covers it fully' },
          { line: 3, text: 'The negative price never reaches the table' },
          { line: 5, text: 'There is no customer 999, so an order for them is refused' },
        ] },
        { t: 'p', text: 'This works because **strict SQL mode** is on by default. A **SQL mode** is a server setting that changes how forgiving MySQL is. Without strict mode, MySQL would quietly trim text that is too long or clamp a number that is too big, and store the damaged value.' },
        { t: 'h3', text: 'Walkthrough: one row meets the rules' },
        { t: 'diagram', kind: 'flow', title: "INSERT INTO books ... VALUES ('Test', 'Nobody', 'Fiction', -5)", steps: [
          { label: 'Types', sub: '-5 fits DECIMAL(8,2)', tone: 'green' },
          { label: 'NOT NULL', sub: 'all required values given', tone: 'green' },
          { label: 'Defaults', sub: 'stock becomes 0', tone: 'cyan' },
          { label: 'CHECK price >= 0', sub: 'fails', tone: 'red' },
          { label: 'Nothing stored', sub: 'ERROR 3819', tone: 'red' }
        ], caption: 'A rejected statement leaves the table exactly as it was.' },
        { t: 'table', title: 'What happens to a value that does not fit (strict mode on)', head: ['Column', 'You send', 'Result'], rows: [
          ['`TINYINT`', '`200`', 'Error: out of range (the maximum is 127)'],
          ['`VARCHAR(5)`', "`'Mumbai'`", 'Error: data too long'],
          ['`DECIMAL(8,2)`', '`12.345`', 'Stored as `12.35`, with a note'],
          ['`DATE`', "`'2026-02-30'`", 'Error: incorrect date value'],
          ['`ENUM(...)`', "`'lost'`", 'Error: data truncated']
        ] },
        { t: 'analogy', title: 'Labelled jars', text: "A table is a shelf of jars with labels: this one takes only rice, this one only 1 kg, this one must never be empty. The labels feel fussy on day one. A year later they are the reason nobody finds salt in the sugar jar." },
        { t: 'h', text: 'Changing and removing tables' },
        { t: 'code', lang: 'sql', title: 'ALTER and DROP', code: `ALTER TABLE customers ADD COLUMN phone VARCHAR(20);
ALTER TABLE customers MODIFY COLUMN phone VARCHAR(30);
ALTER TABLE customers RENAME COLUMN phone TO mobile;
ALTER TABLE customers DROP COLUMN mobile;

CREATE TABLE IF NOT EXISTS scratch (note TEXT);
TRUNCATE TABLE scratch;
DROP TABLE IF EXISTS scratch;`, notes: [
          { line: 2, text: 'MODIFY redefines the column. Repeat every rule you want to keep, such as NOT NULL, or it is lost' },
          { line: 4, text: 'The column and all its data are gone. There is no undo' },
          { line: 7, text: 'TRUNCATE empties a table quickly and resets AUTO_INCREMENT' },
          { line: 8, text: 'DROP removes the table itself' },
        ] },
        { t: 'hand', text: 'Every constraint you skip is a bug you will clean up by hand later, usually on a Friday.' },
        { t: 'quiz', q: 'In MySQL 8.4 you declare a column as `author_id INT REFERENCES authors(id)` with no separate FOREIGN KEY line. What happens with default settings?', options: ['A foreign key is created and enforced', 'The statement fails with a syntax error', 'The clause is accepted but no foreign key is created', 'The column becomes the primary key'], answer: 2, why: 'MySQL 8.4 parses the inline form and ignores it. Declare a table-level FOREIGN KEY clause to get real enforcement.' },
        { t: 'qa', title: 'Interview corner', items: [
          { q: 'CHAR versus VARCHAR?', a: '`CHAR(n)` is fixed length and padded to n; `VARCHAR(n)` stores only what you give plus one or two bytes of length. Use CHAR for values that are always the same length, VARCHAR for everything else.' },
          { q: 'DATETIME versus TIMESTAMP?', a: '`DATETIME` stores the literal date and time with no conversion, up to year 9999. `TIMESTAMP` converts to UTC when saved and back to the session time zone when read, and its range ends in 2038.' },
          { q: 'Primary key versus unique key?', a: 'Both forbid duplicates. A table has one primary key and it cannot be NULL. It can have many unique keys, and they may contain NULLs. In InnoDB the primary key also decides how rows are physically organised.' },
          { q: 'DELETE, TRUNCATE and DROP?', a: '`DELETE` removes chosen rows and can be undone if it runs inside a transaction (next lecture). `TRUNCATE` empties the whole table, resets AUTO_INCREMENT and cannot be undone. `DROP` removes the table definition and data.' },
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Create `reviews` with an id, a `book_id` foreign key that cascades on delete, `stars` limited to 1 to 5 and an optional comment. A correct table accepts stars 5 for a real book, rejects stars 6 (error 3819) and rejects `book_id` 999 (error 1452). `SHOW CREATE TABLE reviews;` must list the foreign key. Then drop it." },
        { t: 'keypoints', items: [
          'Use INT or BIGINT for ids, DECIMAL for money, VARCHAR for text, utf8mb4 everywhere.',
          'DATETIME stores what you give; TIMESTAMP converts through UTC and ends in 2038.',
          'Constraints: PRIMARY KEY, NOT NULL, UNIQUE, FOREIGN KEY, CHECK.',
          'In 8.4 write foreign keys as a separate FOREIGN KEY clause.',
          'Strict mode (default) rejects bad values instead of altering them.',
          'ALTER changes a table; TRUNCATE empties it; DROP removes it.',
        ] },
      ],
    },
    // ───────────────────────── 3
    {
      id: 'insert-update-delete', title: 'Insert, update and delete', minutes: 18, part: 'Part 1 · Foundations',
      summary: 'Fill the bookshop with data, change it safely, and learn the habit that prevents wiping a table.',
      blocks: [
        { t: 'h', text: 'INSERT: adding rows' },
        { t: 'p', text: '`INSERT INTO table (columns) VALUES (values)` adds a row. List the columns every time. Columns you leave out get their default, or NULL. One statement can add many rows, which is much faster than many statements.' },
        { t: 'p', text: 'Run the script below once. Every later lecture uses exactly this data, so your results will match the notes. The ids are written out so they are the same for everyone.' },
        { t: 'code', lang: 'sql', title: 'data.sql (the sample data)', code: `INSERT INTO customers (id, name, email, city, referred_by, joined_on) VALUES
  (1, 'Aarav', 'aarav@example.com', 'Pune',   NULL, '2026-01-10'),
  (2, 'Diya',  'diya@example.com',  'Delhi',  1,    '2026-02-05'),
  (3, 'Kabir', 'kabir@example.com', 'Pune',   1,    '2026-03-18'),
  (4, 'Meera', 'meera@example.com', 'Mumbai', 2,    '2026-04-02'),
  (5, 'Rohan', 'rohan@example.com', NULL,     NULL, '2026-05-21');

INSERT INTO books (id, title, author, category, price, stock) VALUES
  (1, 'The Silent River',      'Anita Rao',   'Fiction',    350, 12),
  (2, 'Learning SQL by Doing', 'Vikram Shah', 'Technology', 650, 5),
  (3, 'Night Train',           'Anita Rao',   'Fiction',    299, 0),
  (4, 'Cooking at Home',       'Neha Kapoor', 'Cooking',    450, 8),
  (5, 'Data Systems Basics',   'Vikram Shah', 'Technology', 899, 3),
  (6, 'Poems for Rain',        'Farah Ali',   'Poetry',     199, 20);

INSERT INTO orders (id, customer_id, status, ordered_on) VALUES
  (101, 1, 'delivered', '2026-06-01'),
  (102, 2, 'delivered', '2026-06-03'),
  (103, 1, 'shipped',   '2026-06-10'),
  (104, 3, 'cancelled', '2026-06-12'),
  (105, 4, 'pending',   '2026-06-15');

INSERT INTO order_items (order_id, book_id, quantity, unit_price) VALUES
  (101, 1, 2, 350), (101, 2, 1, 650),
  (102, 5, 1, 899),
  (103, 3, 1, 299), (103, 4, 2, 450),
  (104, 2, 1, 650),
  (105, 1, 1, 350), (105, 5, 1, 899);`, notes: [
          { line: 1, text: 'Name the columns. If someone adds a column later, your statement still works' },
          { line: 2, text: 'NULL written without quotes means "no value". In quotes it would be a four-letter word' },
          { line: 6, text: 'Rohan has no city and will never order anything. Useful later' },
          { line: 14, text: 'Nobody ever buys this book. Also useful later' },
          { line: 23, text: 'unit_price is the price at the time of sale, so a later price change does not rewrite history' },
        ] },
        { t: 'diagram', kind: 'flow', title: 'What the server does with one inserted row', steps: [
          { label: 'Fill defaults', sub: 'missing columns, next AUTO_INCREMENT', tone: 'cyan' },
          { label: 'Check types', sub: 'strict mode rejects bad values', tone: 'amber' },
          { label: 'Check rules', sub: 'NOT NULL, CHECK, UNIQUE', tone: 'violet' },
          { label: 'Check foreign keys', sub: 'does the parent row exist?', tone: 'red' },
          { label: 'Row stored', tone: 'green' },
        ] },
        { t: 'h3', text: 'Getting the new id back' },
        { t: 'p', text: '`LAST_INSERT_ID()` returns the number AUTO_INCREMENT generated for **your connection**. Other people inserting at the same moment cannot disturb it. MySQL has no `RETURNING` clause, so this is the way.' },
        { t: 'code', lang: 'sql', title: 'practice on a throwaway copy', code: `CREATE TABLE wishlist (
  id        INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  book_name VARCHAR(100) NOT NULL UNIQUE,
  votes     INT NOT NULL DEFAULT 1
);

INSERT INTO wishlist (book_name) VALUES ('Space Atlas'), ('Garden Notes');
SELECT LAST_INSERT_ID();

CREATE TABLE practice_books LIKE books;
INSERT INTO practice_books SELECT * FROM books;`, notes: [
          { line: 7, text: 'Two rows in one statement. They get ids 1 and 2' },
          { line: 8, text: 'Returns 1: for a multi-row insert you get the FIRST generated id' },
          { line: 10, text: 'LIKE copies the table structure and its indexes (lookup helpers, lecture 9), but not the foreign keys' },
          { line: 11, text: 'INSERT ... SELECT copies the rows (* means every column). Now you can break things freely' },
        ] },
        { t: 'callout', kind: 'info', title: 'Gaps in ids are normal', text: 'A failed or cancelled insert can use up a number that is never reused. Treat ids as labels, never as a count of rows or a gap-free sequence such as invoice numbers.' },
        { t: 'table', title: "wishlist after that script, then LAST_INSERT_ID() returns 1", head: ["id","book_name","votes"], rows: [["1","Space Atlas","1"],["2","Garden Notes","1"]] },
        { t: 'p', text: "The multi-row insert created ids 1 and 2, and `LAST_INSERT_ID()` reports the **first** of them." },
        { t: 'h', text: 'UPDATE: changing rows' },
        { t: 'p', text: '`UPDATE table SET column = value WHERE condition` changes every row where the condition is true. The `WHERE` part is what limits the damage. Leave it out and **every row** changes.' },
        { t: 'code', lang: 'sql', title: 'UPDATE', code: `UPDATE practice_books SET price = 375 WHERE id = 1;

UPDATE practice_books
SET price = price * 1.10,
    stock = stock + 5
WHERE category = 'Technology';

UPDATE practice_books SET stock = stock - 1
WHERE id = 3 AND stock > 0;`, notes: [
          { line: 1, text: 'One row, found by its primary key. The safest kind of update' },
          { line: 4, text: 'The new value can use the old one. 650 becomes 715.00 and 899 becomes 988.90' },
          { line: 9, text: 'Putting the check in WHERE means stock can never go below zero. Zero rows affected tells you it was sold out' },
        ] },
        { t: 'hand', text: "`AND stock > 0` makes the check and the change a single move. There is no gap between \"is there a copy?\" and \"take it\" for another buyer to slip into. Then read the affected row count: 0 means you got nothing." },
        { t: 'callout', kind: 'mistake', title: 'The missing WHERE', text: '`UPDATE books SET price = 0;` is perfectly valid SQL. It sets the whole catalogue to zero. Run `SELECT * FROM books WHERE ...` first (`*` means every column), look at the rows, then reuse the same WHERE in the update.' },
        { t: 'table', title: "practice_books after the three updates (changed rows only)", head: ["id","title","price","stock"], rows: [["1","The Silent River","375.00","12"],["2","Learning SQL by Doing","715.00","10"],["5","Data Systems Basics","988.90","8"]] },
        { t: 'p', text: "The third update matched no row, because book 3 already has stock 0, so MySQL reports `0 rows affected`. That is how the app learns the copy was not available." },
        { t: 'h', text: 'DELETE: removing rows' },
        { t: 'code', lang: 'sql', title: 'DELETE and a safety net', code: `DELETE FROM practice_books WHERE stock = 0;

SET SQL_SAFE_UPDATES = 1;
DELETE FROM practice_books;
-- ERROR 1175: You are using safe update mode ...
SET SQL_SAFE_UPDATES = 0;`, notes: [
          { line: 1, text: 'Removes only the matching rows' },
          { line: 3, text: 'Safe update mode refuses UPDATE and DELETE that have no key-based WHERE or LIMIT. MySQL Workbench switches it on by default' },
          { line: 4, text: 'Blocked. Starting the client with mysql --safe-updates turns this on for you' },
        ] },
        { t: 'p', text: 'A **transaction** is a group of changes that you either keep together or throw away together. It is your undo button: start one, make the change, look at the result, then decide. Lecture 11 covers transactions in depth.' },
        { t: 'code', lang: 'sql', title: 'try before you commit', code: `START TRANSACTION;
DELETE FROM practice_books WHERE category = 'Fiction';
SELECT COUNT(*) FROM practice_books;
ROLLBACK;`, notes: [
          { line: 1, text: 'From here on, changes are provisional' },
          { line: 3, text: 'COUNT(*) counts rows, so you can see the effect' },
          { line: 4, text: 'Undo everything since START TRANSACTION. COMMIT would keep it instead' },
        ] },
        { t: 'analogy', title: 'Pencil before pen', text: 'A transaction is writing in pencil. `ROLLBACK` rubs it out. `COMMIT` traces it in ink, and after that only a new change (or a backup) can bring the old value back.' },
        { t: 'quiz', q: 'You run `UPDATE employees SET salary = 50000;` with safe update mode off. How many rows change?', options: ['Every row in the table', 'None, because there is no WHERE', 'Only the first row', 'MySQL asks you to confirm'], answer: 0, why: 'Without WHERE the update applies to all rows. MySQL does not ask for confirmation.' },
        { t: 'diagram', kind: 'cells', title: 'The delete experiment on practice_books ids', rows: [
          { label: 'start', cells: [1, 2, 3, 4, 5, 6] },
          { label: 'after stock = 0 delete', cells: [1, 2, 4, 5, 6] },
          { label: 'inside transaction', cells: [2, 4, 5, 6] },
          { label: 'after ROLLBACK', cells: [1, 2, 4, 5, 6] }
        ], caption: 'So the `SELECT COUNT(*)` inside the transaction shows 4, and after the rollback the table holds 5 again.' },
        { t: 'h', text: 'Upsert: insert or update' },
        { t: 'p', text: 'Sometimes you want "add this row, but if it already exists, change it". That is an **upsert**. MySQL writes it as `INSERT ... ON DUPLICATE KEY UPDATE`. It triggers when the new row clashes with a primary or unique key.' },
        { t: 'code', lang: 'sql', title: 'upsert', code: `INSERT INTO wishlist (book_name, votes)
VALUES ('Space Atlas', 1) AS incoming
ON DUPLICATE KEY UPDATE votes = wishlist.votes + incoming.votes;`, notes: [
          { line: 2, text: 'AS incoming names the row you tried to insert (8.0.19 or newer)' },
          { line: 3, text: 'Space Atlas exists, so its votes go from 1 to 2. The old VALUES(votes) syntax is deprecated' },
        ] },
        { t: 'hand', text: "Read an upsert as \"try to add this row, and if it is already inside, edit the one inside instead\". `wishlist.votes` is what the table holds now. `incoming.votes` is what you just brought with you." },
        { t: 'table', title: 'Ways to handle a clash', head: ['Statement', 'On a duplicate key', 'Watch out for'], rows: [
          ['`INSERT`', 'Fails with error 1062', 'This is the safe default'],
          ['`INSERT IGNORE`', 'Skips the row with a warning', 'Also turns many other errors into warnings and stores adjusted values'],
          ['`INSERT ... ON DUPLICATE KEY UPDATE`', 'Updates the existing row', 'Reports 1 row affected for an insert, 2 for an update, 0 if nothing changed'],
          ['`REPLACE`', 'Deletes the old row, then inserts', 'New id possible, and delete side effects such as ON DELETE CASCADE happen. Rarely what you want'],
        ] },
        { t: 'hand', text: 'My rule: SELECT with the WHERE first, then UPDATE or DELETE with the very same WHERE. Ten seconds, zero horror stories.' },
        { t: 'quiz', q: 'Which statement removes the existing row and inserts a fresh one when a unique key clashes?', options: ['INSERT IGNORE', 'INSERT ... ON DUPLICATE KEY UPDATE', 'UPDATE ... LIMIT 1', 'REPLACE'], answer: 3, why: 'REPLACE is a delete followed by an insert, which can fire cascades. ON DUPLICATE KEY UPDATE changes the row in place.' },
        { t: 'qa', title: 'Interview corner', items: [
          { q: 'How do you get the id of the row you just inserted?', a: '`LAST_INSERT_ID()` in SQL, or the `insertId` field that drivers return. It is tracked per connection, so concurrent inserts do not interfere. Do not use `SELECT MAX(id)`.' },
          { q: 'What is an upsert in MySQL?', a: '`INSERT ... ON DUPLICATE KEY UPDATE`. If the row would break a primary or unique key, the listed columns of the existing row are updated instead. It is a single all-or-nothing statement, so two users cannot slip in between a separate check and insert.' },
          { q: 'How would you delete millions of old rows from a busy table?', a: 'In small batches, for example `DELETE ... WHERE created < ? ORDER BY id LIMIT 5000` in a loop, committing each time. One giant delete blocks other users for a long time and is slow to undo if it fails. On very large systems the table is split by date, so a whole old piece can be dropped at once.' },
        ] },
        { t: 'table', title: "wishlist after the upsert", head: ["id","book_name","votes"], rows: [["1","Space Atlas","2"],["2","Garden Notes","1"]] },
        { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['`ERROR 1062` Duplicate entry', 'A primary or unique value already exists', 'Upsert, or tell the user'],
          ["`ERROR 1364` Field doesn't have a default value", 'A required column was left out', 'Supply it or add a default'],
          ['`ERROR 1451` Cannot delete or update a parent row', 'Child rows still point at it', 'Delete the children first, or keep the parent'],
          ['`Query OK, 0 rows affected` unexpectedly', 'The `WHERE` matched nothing, or values were already the same', 'Run the `WHERE` as a `SELECT`']
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "On `practice_books`, inside `START TRANSACTION`, raise every Poetry price by 50, check it, then `ROLLBACK`. A correct run shows `249.00` for Poems for Rain inside the transaction and `199.00` after the rollback." },
        { t: 'keypoints', items: [
          'List the columns in every INSERT; add many rows in one statement.',
          '`LAST_INSERT_ID()` gives the first id generated by your last insert.',
          'UPDATE and DELETE without WHERE hit every row.',
          'Wrap risky changes in a transaction and ROLLBACK if the result is wrong.',
          'Upsert with `ON DUPLICATE KEY UPDATE`; avoid `REPLACE`.',
          'Keep the sample data: all later lectures use it.',
        ] },
      ],
    },
    // ───────────────────────── 4
    {
      id: 'select-filter-sort-null', title: 'Reading data: filtering, sorting and NULL', minutes: 22, part: 'Part 1 · Foundations',
      summary: 'SELECT, WHERE, ORDER BY, LIMIT, useful functions and the surprising rules of NULL.',
      blocks: [
        { t: 'h', text: 'SELECT: choosing what to see' },
        { t: 'p', text: '`SELECT columns FROM table WHERE condition` reads data. It never changes anything. `SELECT *` means "all columns". That is handy while exploring, but in app code name the columns you need: less data travels, and a new column cannot surprise your program.' },
        { t: 'code', lang: 'sql', title: 'filter and sort', code: `SELECT title, price
FROM books
WHERE category = 'Fiction' AND price < 400
ORDER BY price DESC;`, notes: [
          { line: 1, text: 'Only these columns appear in the result' },
          { line: 3, text: 'WHERE keeps the rows for which the condition is true. AND needs both sides' },
          { line: 4, text: 'DESC is high to low. ASC (low to high) is the default' },
        ], output: `+------------------+--------+
| title            | price  |
+------------------+--------+
| The Silent River | 350.00 |
| Night Train      | 299.00 |
+------------------+--------+` },
        { t: 'code', lang: "sql", title: "DISTINCT: each value once", code: `SELECT DISTINCT category
FROM books
ORDER BY category;`, notes: [{ line: 1, text: "Removes duplicate result rows. With several columns, it is the whole combination that must be unique" }], output: `+------------+
| category   |
+------------+
| Cooking    |
| Fiction    |
| Poetry     |
| Technology |
+------------+` },
        { t: 'table', title: 'Operators for WHERE', head: ['Operator', 'Meaning', 'Example'], rows: [
          ['`=`, `<>` (or `!=`)', 'Equal, not equal', "`status <> 'cancelled'`"],
          ['`<  <=  >  >=`', 'Comparisons', '`price >= 300`'],
          ['`BETWEEN a AND b`', 'Inside a range, both ends included', '`price BETWEEN 300 AND 450`'],
          ['`IN (...)`', 'Matches any value in the list', "`city IN ('Pune','Delhi')`"],
          ['`LIKE`', 'Text pattern', "`title LIKE '%rain%'`"],
          ['`IS NULL`, `IS NOT NULL`', 'Missing or present', '`city IS NULL`'],
          ['`AND`, `OR`, `NOT`', 'Combine conditions', '`a AND (b OR c)`'],
        ] },
        { t: 'callout', kind: 'mistake', title: 'AND binds tighter than OR', text: "`WHERE category = 'Fiction' OR category = 'Poetry' AND price < 300` means Fiction at any price, or cheap Poetry. If you meant cheap books from either category, add brackets: `(... OR ...) AND price < 300`." },
        { t: 'h3', text: 'Pattern matching with LIKE' },
        { t: 'p', text: 'In a `LIKE` pattern, `%` stands for any run of characters (including none) and `_` for exactly one. With the default collation the match ignores case, so `\'%rain%\'` finds both "Poems for Rain" and "Night Train".' },
        { t: 'code', lang: 'sql', title: 'patterns', code: `SELECT title FROM books WHERE title LIKE 'The %';
SELECT title FROM books WHERE title LIKE '%rain%';
SELECT name  FROM customers WHERE name LIKE '_iya';
SELECT title FROM books WHERE title REGEXP '^(Night|Data)';`, notes: [
          { line: 1, text: 'Starts with "The ". A pattern with a fixed start can use an index (lecture 9)' },
          { line: 2, text: 'A leading % forces MySQL to check every row' },
          { line: 3, text: 'One character, then "iya": matches Diya' },
          { line: 4, text: 'REGEXP uses regular expressions, a richer pattern language. ^ means "at the start"' },
        ] },
        { t: 'table', title: "Results of the four pattern queries", head: ["Query","Rows returned"], rows: [["`LIKE 'The %'`","The Silent River"],["`LIKE '%rain%'`","Night Train, Poems for Rain"],["`LIKE '_iya'`","Diya"],["`REGEXP '^(Night|Data)'`","Night Train, Data Systems Basics"]] },
        { t: 'h', text: 'ORDER BY and LIMIT' },
        { t: 'p', text: 'A table has **no guaranteed order**. If you do not write `ORDER BY`, MySQL may return rows in any order, and that order can change after an index is added or an upgrade. `LIMIT n` returns at most n rows, and `OFFSET m` skips the first m.' },
        { t: 'code', lang: 'sql', title: 'top three, then the next page', code: `SELECT id, title, price
FROM books
ORDER BY price DESC, id
LIMIT 3;

-- page 2
SELECT id, title, price FROM books ORDER BY price DESC, id LIMIT 3 OFFSET 3;`, notes: [
          { line: 3, text: 'The second sort key breaks ties, so pages never overlap or skip rows' },
          { line: 4, text: 'Only the first three rows of the sorted result' },
          { line: 7, text: 'Skip three, take three. LIMIT 3, 3 is the older MySQL spelling' },
        ], output: `+----+-----------------------+--------+
| id | title                 | price  |
+----+-----------------------+--------+
|  5 | Data Systems Basics   | 899.00 |
|  2 | Learning SQL by Doing | 650.00 |
|  4 | Cooking at Home       | 450.00 |
+----+-----------------------+--------+` },
        { t: 'hand', text: "`OFFSET` is the number of rows to skip, not a page number. With 3 rows per page, page 1 skips 0, page 2 skips 3 and page 3 skips 6. In general, skip `(page - 1) * 3`." },
        { t: 'quiz', q: 'A query has `LIMIT 10` but no `ORDER BY`. Which rows do you get?', options: ['The ten oldest rows', 'Some ten rows, with no guarantee which', 'The ten rows with the smallest ids', 'The ten most recently updated rows'], answer: 1, why: 'Without ORDER BY the order is undefined. It often looks like id order, until an index or plan change makes it something else.' },
        { t: 'h', text: 'NULL: the value that is not there' },
        { t: 'p', text: 'NULL means "unknown". It is not zero and not an empty string. Comparing anything with an unknown gives an unknown, so `city = NULL` is never true. SQL therefore has **three truth values**: true, false and unknown. `WHERE` keeps only the true rows.' },
        { t: 'table', title: 'Three-valued logic', head: ['Expression', 'Result'], rows: [
          ['`NULL = NULL`', 'NULL (unknown)'],
          ['`5 <> NULL`', 'NULL'],
          ['`NULL + 10`', 'NULL'],
          ["`CONCAT('a', NULL)`", 'NULL'],
          ['`TRUE OR NULL`', 'TRUE'],
          ['`FALSE AND NULL`', 'FALSE'],
          ['`TRUE AND NULL`', 'NULL'],
          ['`NULL IS NULL`', 'TRUE'],
          ['`NULL <=> NULL`', 'TRUE (MySQL null-safe equals)'],
        ] },
        { t: 'code', lang: 'sql', title: 'the row that disappears', code: `SELECT name FROM customers WHERE city <> 'Pune' ORDER BY id;

SELECT name FROM customers WHERE city <> 'Pune' OR city IS NULL ORDER BY id;`, notes: [
          { line: 1, text: 'Rohan has no city, so the test is unknown and he is left out' },
          { line: 3, text: 'Ask for the missing ones explicitly to include him' },
        ], output: `-- first query
+-------+
| name  |
+-------+
| Diya  |
| Meera |
+-------+` },
        { t: 'hand', text: "Think of NULL as a sealed envelope. Is the city inside different from Pune? You cannot tell without opening it, so MySQL answers \"unknown\", and `WHERE` lets through only a clear yes." },
        { t: 'p', text: 'When sorting, MySQL treats NULL as the lowest value: first with `ASC`, last with `DESC`. MySQL has no `NULLS LAST` keyword. To push NULLs to the end of an ascending sort, write `ORDER BY city IS NULL, city`.' },
        { t: 'h', text: 'Handy functions and CASE' },
        { t: 'p', text: 'A **function** takes values in brackets and returns a result. `CASE` is SQL\'s if/else: it checks conditions in order and returns the value for the first true one.' },
        { t: 'code', lang: 'sql', title: 'COALESCE and CASE', code: `SELECT name,
       COALESCE(city, 'unknown') AS city,
       CASE WHEN referred_by IS NULL THEN 'direct'
            ELSE 'referral'
       END AS source
FROM customers
ORDER BY id;`, notes: [
          { line: 2, text: 'COALESCE returns the first argument that is not NULL' },
          { line: 3, text: 'CASE ... WHEN ... THEN ... ELSE ... END builds a value per row' },
        ], output: `+-------+---------+----------+
| name  | city    | source   |
+-------+---------+----------+
| Aarav | Pune    | direct   |
| Diya  | Delhi   | referral |
| Kabir | Pune    | referral |
| Meera | Mumbai  | referral |
| Rohan | unknown | direct   |
+-------+---------+----------+` },
        { t: 'table', title: 'Functions you will use weekly', head: ['Function', 'Does', 'Example result'], rows: [
          ["`CONCAT('A', 'B')`", 'Joins text', 'AB'],
          ["`UPPER('sql')`, `LOWER`", 'Changes case', 'SQL'],
          ["`CHAR_LENGTH('Pune')`", 'Counts characters (`LENGTH` counts bytes)', '4'],
          ["`SUBSTRING('MySQL', 3, 3)`", 'Part of a string, starting at position 3', 'SQL'],
          ["`TRIM('  hi  ')`", 'Removes surrounding spaces', 'hi'],
          ['`ROUND(7.456, 2)`', 'Rounds', '7.46'],
          ['`7 DIV 2`, `7 % 2`', 'Whole-number division, remainder', '3, 1'],
          ['`NOW()`, `CURRENT_DATE`', 'Current date and time, current date', 'depends on today'],
          ["`DATE_FORMAT('2026-06-01', '%d %b %Y')`", 'Formats a date', '01 Jun 2026'],
          ["`DATEDIFF('2026-06-10', '2026-06-01')`", 'Days between', '9'],
          ["`'2026-06-01' + INTERVAL 7 DAY`", 'Date arithmetic', '2026-06-08'],
        ] },
        { t: 'callout', kind: 'tip', title: '|| is not for joining text here', text: 'In default MySQL, `||` means logical OR (and is deprecated). Use `CONCAT`. In standard SQL and PostgreSQL, `||` joins text.' },
        { t: 'h3', text: 'Walkthrough: one query, row by row' },
        { t: 'p', text: "Take `SELECT title FROM books WHERE category = 'Fiction' AND price < 320 ORDER BY title;` and follow all six books." },
        { t: 'table', title: 'Each row is tested by WHERE', head: ['title', "category = 'Fiction'", 'price < 320', 'kept?'], rows: [
          ['The Silent River (350)', 'true', 'false', 'no'],
          ['Learning SQL by Doing (650)', 'false', 'false', 'no'],
          ['Night Train (299)', 'true', 'true', '**yes**'],
          ['Cooking at Home (450)', 'false', 'false', 'no'],
          ['Data Systems Basics (899)', 'false', 'false', 'no'],
          ['Poems for Rain (199)', 'false', 'true', 'no']
        ] },
        { t: 'h', text: 'The order a query is evaluated' },
        { t: 'p', text: 'You write `SELECT` first, but logically it runs late. That explains why `WHERE` cannot see a name you created in `SELECT`, while `ORDER BY` can.' },
        { t: 'diagram', kind: 'flow', title: 'Logical order of a SELECT', steps: [
          { label: 'FROM', sub: 'pick tables', tone: 'violet' },
          { label: 'WHERE', sub: 'filter rows', tone: 'cyan' },
          { label: 'GROUP BY, HAVING', sub: 'next lecture', tone: 'gray' },
          { label: 'SELECT', sub: 'compute columns', tone: 'amber' },
          { label: 'ORDER BY', sub: 'sort', tone: 'green' },
          { label: 'LIMIT', sub: 'cut', tone: 'red' },
        ] },
        { t: 'hand', text: 'If a row you expected is missing, suspect NULL before you suspect the database.' },
        { t: 'quiz', q: 'A table has a `phone` column where some values are NULL. Which condition finds exactly those rows?', options: ['phone = NULL', "phone = ''", 'phone IS NULL', 'phone <> phone'], answer: 2, why: 'NULL is tested with IS NULL. `= NULL` is never true, and an empty string is a real value, not NULL.' },
        { t: 'qa', title: 'Interview corner', items: [
          { q: 'Why does `WHERE column = NULL` return nothing?', a: 'NULL means unknown, so the comparison results in unknown rather than true. WHERE keeps only true rows. Use `IS NULL`, or the null-safe operator `<=>`.' },
          { q: 'Why can you not use a column alias in WHERE?', a: 'WHERE is evaluated before the SELECT list, so the alias does not exist yet. Repeat the expression, or wrap the query in a subquery or CTE (a query inside a query, lecture 8).' },
          { q: 'What is the problem with a large OFFSET?', a: 'MySQL still has to produce and throw away all the skipped rows. `LIMIT 20 OFFSET 100000` reads 100,020. **Keyset pagination** (`WHERE id > last_seen_id ORDER BY id LIMIT 20`) jumps straight there using an index (lecture 9).' },
        ] },
        { t: 'diagram', kind: 'cells', title: 'LIMIT 3 OFFSET 3 on books sorted by price, dearest first', rows: [
          { label: 'price', cells: [899, 650, 450, 350, 299, 199], highlight: [3, 4, 5], pointers: [{ index: 3, label: 'page 2 starts' }] }
        ], caption: 'The first three are skipped, not ignored: MySQL still has to read past them.' },
        { t: 'analogy', title: 'A sieve, then a queue', text: "`WHERE` is a sieve: only rows that pass fall through. `ORDER BY` makes the survivors stand in a queue. `LIMIT` lets the first few through the door. Without `ORDER BY` there is no queue, just a crowd, and anyone might get in first." },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "List titles that are out of stock or cost more than 600, dearest first. A correct result is three rows: Data Systems Basics, Learning SQL by Doing, Night Train." },
        { t: 'keypoints', items: [
          'WHERE filters rows; ORDER BY sorts; LIMIT and OFFSET page.',
          'No ORDER BY means no guaranteed order. Add a unique tie-breaker when paging.',
          'AND binds tighter than OR, so use brackets.',
          'NULL needs `IS NULL`; comparisons with it are unknown.',
          'Default text comparison is case-insensitive.',
          'COALESCE replaces NULL; CASE gives if/else inside a query.',
        ] },
      ],
    },
    // ───────────────────────── 5
    {
      id: 'aggregates-grouping', title: 'Aggregates and grouping', minutes: 18, part: 'Part 2 · Querying and design',
      summary: 'Turn many rows into totals and averages with COUNT, SUM, GROUP BY and HAVING.',
      blocks: [
        { t: 'h', text: 'Aggregate functions' },
        { t: 'p', text: 'So far each result row came from one table row. An **aggregate function** does the opposite: it reads many rows and returns one value. "How many books?", "What is the total stock?", "What is the average price?"' },
        { t: 'table', title: 'The aggregates', head: ['Function', 'Returns', 'NULL handling'], rows: [
          ['`COUNT(*)`', 'Number of rows', 'Counts every row'],
          ['`COUNT(column)`', 'Number of non-NULL values', 'Skips NULL'],
          ['`COUNT(DISTINCT column)`', 'Number of different values', 'Skips NULL'],
          ['`SUM(column)`', 'Total', 'Skips NULL. NULL if there is nothing to add'],
          ['`AVG(column)`', 'Average', 'Skips NULL in both the total and the count'],
          ['`MIN`, `MAX`', 'Smallest, largest', 'Skip NULL'],
          ['`GROUP_CONCAT(column)`', 'The values joined into one string', 'Skips NULL'],
        ] },
        { t: 'code', lang: 'sql', title: 'one summary row for the whole table', code: `SELECT COUNT(*)             AS books,
       SUM(stock)           AS copies,
       MIN(price)           AS cheapest,
       MAX(price)           AS dearest,
       ROUND(AVG(price), 2) AS avg_price
FROM books;`, notes: [
          { line: 1, text: 'Six rows go in, one row comes out' },
          { line: 5, text: 'AVG returns extra decimal places, so round for display' },
        ], output: `+-------+--------+----------+---------+-----------+
| books | copies | cheapest | dearest | avg_price |
+-------+--------+----------+---------+-----------+
|     6 |     48 |   199.00 |  899.00 |    474.50 |
+-------+--------+----------+---------+-----------+` },
        { t: 'code', lang: 'sql', title: 'three kinds of COUNT', code: `SELECT COUNT(*)             AS all_rows,
       COUNT(city)          AS with_city,
       COUNT(DISTINCT city) AS cities
FROM customers;`, notes: [
          { line: 1, text: 'All five customers' },
          { line: 2, text: 'Rohan has a NULL city, so he is not counted' },
          { line: 3, text: 'Pune appears twice but counts once' },
        ], output: `+----------+-----------+--------+
| all_rows | with_city | cities |
+----------+-----------+--------+
|        5 |         4 |      3 |
+----------+-----------+--------+` },
        { t: 'quiz', q: 'A column `rating` holds the values 4, NULL, 2. What does `AVG(rating)` return?', options: ['2', 'NULL', '6', '3'], answer: 3, why: 'AVG ignores NULL: (4 + 2) / 2 = 3. To treat missing as zero you would average COALESCE(rating, 0), which gives 2.' },
        { t: 'h', text: 'GROUP BY: one summary per group' },
        { t: 'p', text: '`GROUP BY category` splits the rows into piles, one pile per category, and runs the aggregates on each pile separately. The result has one row per pile.' },
        { t: 'diagram', kind: 'flow', direction: 'row', title: 'How grouping works', steps: [
          { label: '6 book rows', sub: 'FROM books', tone: 'violet' },
          { label: '4 piles', sub: 'Fiction, Technology, Cooking, Poetry', tone: 'cyan' },
          { label: 'Aggregate each pile', sub: 'COUNT, SUM, AVG', tone: 'amber' },
          { label: '4 result rows', tone: 'green' },
        ] },
        { t: 'code', lang: 'sql', title: 'stock and price by category', code: `SELECT category,
       COUNT(*)             AS titles,
       SUM(stock)           AS copies,
       ROUND(AVG(price), 2) AS avg_price
FROM books
GROUP BY category
ORDER BY titles DESC, category;`, notes: [
          { line: 1, text: 'The grouping column labels each result row' },
          { line: 6, text: 'One output row per distinct category' },
          { line: 7, text: 'Sort explicitly. Since 8.0, GROUP BY no longer sorts for you' },
        ], output: `+------------+--------+--------+-----------+
| category   | titles | copies | avg_price |
+------------+--------+--------+-----------+
| Fiction    |      2 |     12 |    324.50 |
| Technology |      2 |      8 |    774.50 |
| Cooking    |      1 |      8 |    450.00 |
| Poetry     |      1 |     20 |    199.00 |
+------------+--------+--------+-----------+` },
        { t: 'code', lang: "sql", title: "grouping by two columns", code: `SELECT customer_id, status, COUNT(*) AS orders
FROM orders
GROUP BY customer_id, status
ORDER BY customer_id, status;`, notes: [{ line: 3, text: "One result row for every different pair of customer and status" }, { line: 4, text: "status is an ENUM, so it sorts in its declared order, which puts shipped before delivered" }], output: `+-------------+-----------+--------+
| customer_id | status    | orders |
+-------------+-----------+--------+
|           1 | shipped   |      1 |
|           1 | delivered |      1 |
|           2 | delivered |      1 |
|           3 | cancelled |      1 |
|           4 | pending   |      1 |
+-------------+-----------+--------+` },
        { t: 'h3', text: 'The ONLY_FULL_GROUP_BY rule' },
        { t: 'p', text: 'Each column in `SELECT` must either be in `GROUP BY`, sit inside an aggregate, or be fully decided by the grouped columns (for example, grouping by a primary key). Otherwise MySQL cannot know which value of the pile to show.' },
        { t: 'hand', text: "Once rows are in piles, each result line describes a whole pile. \"How many?\" and \"highest price?\" have one answer per pile. \"Which title?\" does not, when the pile holds two books. That is why MySQL refuses it." },
        { t: 'codetabs', tabs: [
          { label: 'Rejected', lang: 'sql', code: `SELECT category, title, MAX(price)
FROM books
GROUP BY category;
-- ERROR 1055: ... this is incompatible with sql_mode=only_full_group_by`, notes: [{ line: 1, text: 'Fiction has two titles. Which one should be shown?' }] },
          { label: 'All titles', lang: 'sql', code: `SELECT category,
       GROUP_CONCAT(title ORDER BY title SEPARATOR ', ') AS titles,
       MAX(price) AS dearest
FROM books
GROUP BY category;`, notes: [{ line: 2, text: 'Glue every title of the pile into one string' }] },
        ] },
        { t: 'p', text: 'To get "the title of the most expensive book in each category" you need a subquery or a window function. Lecture 8 shows both. Do not silence the error by turning the mode off: you would get an arbitrary title next to the maximum price.' },
        { t: 'diagram', kind: 'tree', title: 'The piles made by GROUP BY category', root: { label: 'books (6 rows)', tone: 'violet', children: [
          { label: 'Fiction', sub: 'prices 350, 299', tone: 'cyan' },
          { label: 'Technology', sub: 'prices 650, 899', tone: 'amber' },
          { label: 'Cooking', sub: 'price 450', tone: 'green' },
          { label: 'Poetry', sub: 'price 199', tone: 'pink' }
        ] }, caption: 'Four piles give four result rows. The Fiction average is (350 + 299) / 2 = 324.50.' },
        { t: 'h', text: 'HAVING: filtering groups' },
        { t: 'p', text: '`WHERE` filters rows **before** grouping. `HAVING` filters groups **after** the aggregates are known. To keep only orders worth more than 1000, the total must exist first, so it belongs in `HAVING`.' },
        { t: 'code', lang: 'sql', title: 'big orders', code: `SELECT order_id,
       SUM(quantity * unit_price) AS total
FROM order_items
GROUP BY order_id
HAVING SUM(quantity * unit_price) > 1000
ORDER BY total DESC;`, notes: [
          { line: 2, text: 'An aggregate can work on an expression, here the value of each line' },
          { line: 5, text: 'Applied to each group. MySQL also lets you write HAVING total > 1000' },
        ], output: `+----------+---------+
| order_id | total   |
+----------+---------+
|      101 | 1350.00 |
|      105 | 1249.00 |
|      103 | 1199.00 |
+----------+---------+` },
        { t: 'compare', left: { title: 'WHERE', tone: 'neutral', items: ['Runs before GROUP BY', 'Sees individual rows', 'Cannot use SUM or COUNT', 'Can use indexes to skip rows'] }, right: { title: 'HAVING', tone: 'neutral', items: ['Runs after GROUP BY', 'Sees one group at a time', 'Made for SUM, COUNT, AVG', 'Filters after the work is done'] } },
        { t: 'callout', kind: 'tip', title: 'Filter early', text: 'If a condition is about plain columns, put it in `WHERE`. Fewer rows get grouped, and an index can help.' },
        { t: 'h', text: 'Conditional counting and subtotals' },
        { t: 'p', text: 'A comparison in MySQL evaluates to 1 or 0, so you can count several things in one pass. `WITH ROLLUP` adds a grand total row, where the grouping column shows NULL.' },
        { t: 'code', lang: 'sql', title: 'two useful tricks', code: `SELECT COUNT(*)                               AS orders,
       SUM(status = 'delivered')              AS delivered,
       SUM(CASE WHEN status = 'cancelled'
                THEN 1 ELSE 0 END)            AS cancelled
FROM orders;

SELECT status, COUNT(*) AS orders
FROM orders
GROUP BY status WITH ROLLUP;`, notes: [
          { line: 2, text: 'Short MySQL form: each true row adds 1. Result: 2' },
          { line: 3, text: 'The portable form that works in other databases too. Result: 1' },
          { line: 9, text: 'Adds one extra row with status NULL and orders 5' },
        ] },
        { t: 'hand', text: "`status = 'delivered'` is a yes or no question, and MySQL writes yes as 1 and no as 0. Adding up that column of ones and zeros is the same as counting the yeses." },
        { t: 'analogy', title: 'Sorting laundry', text: '`WHERE` removes the clothes you will not wash at all. `GROUP BY` sorts the rest into piles by colour. Aggregates count each pile. `HAVING` then says "only wash piles with more than five items".' },
        { t: 'hand', text: 'Say the question out loud: "per what?" Whatever follows "per" goes in GROUP BY.' },
        { t: 'quiz', q: 'You need the cities that have more than 100 customers. Where does the `COUNT(*) > 100` condition go?', options: ['WHERE', 'HAVING', 'ORDER BY', 'GROUP BY'], answer: 1, why: 'The count exists only after grouping by city, so the condition belongs in HAVING.' },
        { t: 'qa', title: 'Interview corner', items: [
          { q: 'Difference between WHERE and HAVING?', a: 'WHERE filters rows before grouping and cannot reference aggregates. HAVING filters groups after aggregation. Put row conditions in WHERE for speed.' },
          { q: 'COUNT(*) versus COUNT(1) versus COUNT(column)?', a: '`COUNT(*)` and `COUNT(1)` count all rows and InnoDB executes them the same way. `COUNT(column)` counts only rows where that column is not NULL.' },
          { q: 'Why is COUNT(*) slow on a very large InnoDB table?', a: 'InnoDB does not keep an exact row count, because different transactions can see different numbers of rows. It has to scan an index and count. If you need it often and fast, keep a summary table or use an approximate figure.' },
          { q: 'What does SUM return when no rows match?', a: 'NULL, not 0. Wrap it: `COALESCE(SUM(total), 0)`. COUNT returns 0.' },
        ] },
        { t: 'table', title: "Results of the two tricks: first query", head: ["orders","delivered","cancelled"], rows: [["5","2","1"]] },
        { t: 'table', title: "Second query, WITH ROLLUP (the last row is the total)", head: ["status","orders"], rows: [["pending","1"],["shipped","1"],["delivered","2"],["cancelled","1"],["`NULL`","5"]] },
        { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['`ERROR 1055` only_full_group_by', 'A column that is neither grouped nor aggregated', 'Group by it or aggregate it'],
          ['`ERROR 1111` Invalid use of group function', 'An aggregate inside `WHERE`', 'Move the condition to `HAVING`'],
          ['A SUM is too large', 'A join repeated rows before adding', 'Sum in a subquery, then join'],
          ['A group with nothing is missing', 'Inner join dropped it', '`LEFT JOIN` and `COUNT(child.id)`']
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "For each author show the number of titles and the total stock, only for authors with more than one title, ordered by name. A correct result is two rows: Anita Rao `2` and `12`, Vikram Shah `2` and `8`." },
        { t: 'keypoints', items: [
          'Aggregates collapse many rows into one value and skip NULL (except COUNT(*)).',
          'GROUP BY gives one result row per group.',
          'Every selected column must be grouped, aggregated or determined by the group.',
          'WHERE filters rows, HAVING filters groups.',
          'SUM of nothing is NULL; wrap with COALESCE.',
          'GROUP BY does not sort, so add ORDER BY.',
        ] },
      ],
    },
    // ───────────────────────── 6
    {
      id: 'keys-relationships-design', title: 'Keys, relationships and normalisation', minutes: 22, part: 'Part 2 · Querying and design',
      summary: 'Design tables that stay correct: one fact in one place, linked by keys.',
      blocks: [
        { t: 'h', text: 'Why design matters' },
        { t: 'p', text: 'Queries are easy to rewrite. Table design is not: once an app has real data in a bad shape, fixing it means migrating everything. Good design has one aim, which is that **each fact is stored exactly once**.' },
        { t: 'h', text: 'The vocabulary of keys' },
        { t: 'table', title: 'Kinds of keys', head: ['Term', 'Meaning', 'Bookshop example'], rows: [
          ['Candidate key', 'Any column set that could identify a row', '`customers.id`, `customers.email`'],
          ['Primary key', 'The candidate you chose', '`customers.id`'],
          ['Unique (alternate) key', 'The other candidates, enforced', '`customers.email`'],
          ['Composite key', 'A key made of two or more columns', '`(order_id, book_id)`'],
          ['Foreign key', 'Points to a key in a parent table', '`orders.customer_id`'],
          ['Natural key', 'A key that has real-world meaning', 'email, ISBN'],
          ['Surrogate key', 'A made-up id with no meaning', '`AUTO_INCREMENT` id'],
        ] },
        { t: 'p', text: 'Prefer a surrogate primary key and add a `UNIQUE` constraint on the natural one. People change their email address; they should not have to change their identity in ten tables.' },
        { t: 'h', text: 'The three relationship shapes' },
        { t: 'table', title: 'Relationships', head: ['Shape', 'Example', 'How to build it'], rows: [
          ['One to one', 'A customer and their profile settings', 'Foreign key that is also unique (or is the primary key)'],
          ['One to many', 'One customer, many orders', 'Foreign key on the "many" side: `orders.customer_id`'],
          ['Many to many', 'Orders and books', 'A third **junction table** with two foreign keys: `order_items`'],
        ] },
        { t: 'diagram', kind: 'tree', title: 'One customer, their orders, and the lines inside them', root: { label: 'customer: Aarav', children: [
          { label: 'order 101', children: [{ label: 'The Silent River', sub: 'qty 2' }, { label: 'Learning SQL by Doing', sub: 'qty 1' }] },
          { label: 'order 103', children: [{ label: 'Night Train', sub: 'qty 1' }, { label: 'Cooking at Home', sub: 'qty 2' }] },
        ] } },
        { t: 'hand', text: "To place a foreign key, ask which side has only one. An order has exactly one customer, so the order stores `customer_id`. A customer has many orders, and one cell cannot hold many values." },
        { t: 'code', lang: 'sql', title: 'a one-to-one table', code: `CREATE TABLE customer_settings (
  customer_id INT UNSIGNED PRIMARY KEY,
  newsletter  BOOLEAN NOT NULL DEFAULT FALSE,
  language    CHAR(2) NOT NULL DEFAULT 'en',
  FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE
);`, notes: [
          { line: 2, text: 'Primary key AND foreign key: at most one settings row per customer' },
          { line: 5, text: 'Settings make no sense without the customer, so delete them together' },
        ] },
        { t: 'h3', text: 'What happens to children when a parent goes' },
        { t: 'table', title: 'Referential actions (ON DELETE / ON UPDATE)', head: ['Action', 'Effect on child rows', 'Use when'], rows: [
          ['`RESTRICT` / `NO ACTION`', 'The delete is refused. The default; both behave the same in InnoDB', 'Orders must never lose their customer'],
          ['`CASCADE`', 'Children are deleted or updated too', 'Order lines belong entirely to the order'],
          ['`SET NULL`', 'The child column becomes NULL', 'The link is optional, such as who referred whom'],
        ] },
        { t: 'callout', kind: 'warn', title: 'Cascades and triggers', text: 'Rows changed by a foreign key cascade do **not** fire triggers (code the server runs automatically on changes, lecture 12). If you keep an audit log with triggers, cascades will slip past it.' },
        { t: 'quiz', q: 'Students can join many courses and each course has many students. How do you model this?', options: ['A course_id column in students', 'A comma-separated list of course ids in students', 'A separate table holding student_id and course_id pairs', 'A student_id column in courses'], answer: 2, why: 'Many to many needs a junction table. A single column holds only one link, and a list in a column cannot be joined, indexed or protected by a foreign key.' },
        { t: 'h', text: 'Normalisation' },
        { t: 'p', text: '**Normalisation** is a step-by-step way to remove repeated facts. Start with one wide sheet that records orders, and watch what goes wrong.' },
        { t: 'table', title: 'Bad: everything in one table', head: ['order_id', 'customer', 'city', 'books', 'prices'], rows: [
          ['101', 'Aarav', 'Pune', 'Silent River, Learning SQL', '350, 650'],
          ['103', 'Aarav', 'Pune', 'Night Train, Cooking at Home', '299, 450'],
          ['102', 'Diya', 'Delhi', 'Data Systems Basics', '899'],
        ] },
        { t: 'list', items: [
          '**Update anomaly**: Aarav moves to Mumbai and you must change several rows. Miss one and he lives in two cities.',
          '**Insert anomaly**: you cannot record a new customer until they order something.',
          '**Delete anomaly**: delete Diya\'s only order and you lose Diya.',
        ] },
        { t: 'steps', items: [
          { title: 'First normal form (1NF)', text: 'Every cell holds one value and there are no repeating groups. Give each book in an order its own row. The key becomes (order_id, book).' },
          { title: 'Second normal form (2NF)', text: '1NF, and no column depends on only **part** of a composite key. Customer and city depend on order_id alone, so they move to an orders table.' },
          { title: 'Third normal form (3NF)', text: '2NF, and no non-key column depends on another non-key column. City depends on the customer, not on the order, so it moves to a customers table.' },
          { title: 'Boyce-Codd normal form (BCNF)', text: 'A stricter 3NF: whatever determines another column must itself be a candidate key. Most tables in 3NF already satisfy it.' },
        ] },
        { t: 'hand', text: "Test a column with one question: \"what must I know to find its value?\". If only half of a two-column key is enough, that is a 2NF problem. If some ordinary, non-key column is enough, that is a 3NF problem." },
        { t: 'diagram', kind: 'flow', title: 'Splitting the wide sheet', steps: [
          { label: 'One wide table', sub: 'lists in cells', tone: 'red' },
          { label: '1NF', sub: 'one value per cell', tone: 'amber' },
          { label: '2NF', sub: 'orders split from order lines', tone: 'cyan' },
          { label: '3NF', sub: 'customers and books split out', tone: 'green' },
        ] },
        { t: 'hand', text: 'The old summary still works: every column depends on the key, the whole key, and nothing but the key.' },
        { t: 'analogy', title: 'Roll numbers in a school', text: "A school gives each student a roll number. The marks register, library cards and fee receipts all quote that number and never copy the address. When a family moves, one line changes in one register. The roll number is the primary key; quoting it elsewhere is a foreign key." },
        { t: 'h3', text: 'Walkthrough: the anomalies, before and after' },
        { t: 'table', title: 'The same change in both designs', head: ['Task', 'One wide table', 'Normalised bookshop'], rows: [
          ['Aarav moves to Mumbai', 'Update every order row of Aarav', '`UPDATE customers ... WHERE id = 1`: one row'],
          ['Sign up a customer with no order', 'Impossible without fake order data', 'One insert into `customers`'],
          ["Delete Diya's only order", 'Diya disappears too', 'Delete from `orders`; Diya stays'],
          ['Total copies of one book sold', 'Cut text lists apart', '`SUM(quantity)` on `order_items`']
        ] },
        { t: 'h', text: 'Denormalising on purpose' },
        { t: 'p', text: '**Denormalisation** means storing something twice, or storing a computed value, to make reading cheaper. It is a trade: faster reads, but you now own the job of keeping the copies in step. Normalise first, and denormalise only when a measurement tells you to.' },
        { t: 'p', text: 'Note that `order_items.unit_price` is **not** a duplicate of `books.price`. It records a different fact: what the customer paid on that day.' },
        { t: 'code', lang: 'sql', title: 'generated columns: a safe kind of stored computation', code: `ALTER TABLE order_items
  ADD COLUMN line_total DECIMAL(10,2)
  AS (quantity * unit_price) STORED;

SELECT order_id, book_id, line_total FROM order_items WHERE order_id = 101;

ALTER TABLE order_items DROP COLUMN line_total;`, notes: [
          { line: 3, text: 'MySQL computes and maintains the value. STORED saves it on disk; VIRTUAL (the default) computes it when read' },
          { line: 5, text: 'Returns 700.00 for book 1 and 650.00 for book 2' },
          { line: 7, text: 'Removed again so the schema matches the rest of the course' },
        ] },
        { t: 'callout', kind: 'tip', title: 'A short design checklist', text: 'Every table has a primary key. Every relationship has a foreign key. Required columns are NOT NULL. Things that must be unique say UNIQUE. No lists inside a column. Names are consistent: `snake_case`, and `<thing>_id` for foreign keys.' },
        { t: 'quiz', q: 'A table `order_items(order_id, book_id, quantity, book_title)` has the key (order_id, book_id). Which normal form does `book_title` break?', options: ['First normal form', 'Second normal form', 'Third normal form only', 'None, it is fine'], answer: 1, why: 'book_title depends on book_id alone, which is only part of the composite key. That is a partial dependency, forbidden by 2NF.' },
        { t: 'qa', title: 'Interview corner', items: [
          { q: 'Explain 1NF, 2NF and 3NF.', a: '1NF: atomic values, no repeating groups. 2NF: 1NF plus no partial dependency on part of a composite key. 3NF: 2NF plus no transitive dependency, meaning non-key columns do not depend on other non-key columns.' },
          { q: 'When would you denormalise?', a: 'When a read is hot and the joins or aggregation have been shown to be the bottleneck, for example a cached comment count on a post. Plan how the copy is kept correct: same transaction, trigger, or a rebuild job.' },
          { q: 'Auto-increment id or UUID as primary key in MySQL?', a: 'InnoDB stores rows in primary key order, so increasing integers append neatly and keep every other index small. A UUID is a long, practically unique id. Random UUIDs stored as text scatter inserts and bloat indexes. If you need UUIDs, store them as `BINARY(16)` with time-ordered values, for example using `UUID_TO_BIN(uuid, 1)` with version 1 UUIDs, or generate UUIDv7 in the app.' },
          { q: 'Should you use foreign keys in production?', a: 'Usually yes: they are the only guarantee that survives app bugs. Some very large systems that split data across many servers drop them because they cannot be enforced across servers and add locking, and then they must check integrity in code.' },
        ] },
        { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['Two spellings of one customer', 'The name is typed again on every order', 'Store it once and reference the id'],
          ['`ERROR 1452` when inserting a child', 'The parent row does not exist', 'Insert the parent first'],
          ['`ERROR 3780` referencing columns are incompatible', 'Foreign key type differs, for example `INT` against `INT UNSIGNED`', 'Use exactly the same type'],
          ['Searching inside `"1,4,7"`', 'A list in one cell (1NF broken)', 'One row per item in a child table']
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Let a book have several authors. Create `authors` and `book_authors` and a query listing the authors of book 2. A correct design has a composite primary key `(book_id, author_id)`, both columns as `INT UNSIGNED` foreign keys, no author names in `books`, and inserting the same pair twice fails with error 1062." },
        { t: 'keypoints', items: [
          'Store each fact once; link tables with keys.',
          'Surrogate primary key, plus UNIQUE on natural identifiers.',
          'One to many: FK on the many side. Many to many: junction table.',
          'Choose RESTRICT, CASCADE or SET NULL deliberately.',
          '1NF atomic values, 2NF no partial dependency, 3NF no transitive dependency.',
          'Denormalise only after measuring, and own the consistency.',
        ] },
      ],
    },
    // ───────────────────────── 7
    {
      id: 'joins', title: 'Joins: combining tables', minutes: 22, part: 'Part 2 · Querying and design',
      summary: 'Inner, left, right, cross, self and anti joins, plus the full outer join MySQL does not have.',
      blocks: [
        { t: 'h', text: 'Why joins exist' },
        { t: 'p', text: 'Normalised data is spread over several tables. An order row holds `customer_id = 1`, not the name. A **join** puts the rows back together in the result by matching values, usually a foreign key against a primary key.' },
        { t: 'h', text: 'INNER JOIN' },
        { t: 'p', text: '`INNER JOIN` (or just `JOIN`) keeps only the pairs that match the `ON` condition. The short names `o` and `c` are **table aliases**, and `o.id` means "the id column of o".' },
        { t: 'code', lang: 'sql', title: 'orders with customer names', code: `SELECT o.id AS order_id, c.name, o.status
FROM orders AS o
JOIN customers AS c ON c.id = o.customer_id
ORDER BY o.id;`, notes: [
          { line: 2, text: 'AS is optional for table aliases: FROM orders o works too' },
          { line: 3, text: 'For each order, find the customer whose id matches' },
        ], output: `+----------+-------+-----------+
| order_id | name  | status    |
+----------+-------+-----------+
|      101 | Aarav | delivered |
|      102 | Diya  | delivered |
|      103 | Aarav | shipped   |
|      104 | Kabir | cancelled |
|      105 | Meera | pending   |
+----------+-------+-----------+` },
        { t: 'p', text: 'Rohan is missing, because he has no order to match. Aarav appears twice, because he has two orders. A join returns one row per **matching pair**.' },
        { t: 'h', text: 'LEFT JOIN' },
        { t: 'p', text: '`LEFT JOIN` keeps **every row of the left table**. Where nothing matches on the right, the right-hand columns are filled with NULL.' },
        { t: 'code', lang: 'sql', title: 'every customer, with or without orders', code: `SELECT c.name, o.id AS order_id
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
ORDER BY c.id, o.id;`, notes: [
          { line: 2, text: 'The left table: all five customers survive' },
          { line: 3, text: 'The right table: matched where possible' },
        ], output: `+-------+----------+
| name  | order_id |
+-------+----------+
| Aarav |      101 |
| Aarav |      103 |
| Diya  |      102 |
| Kabir |      104 |
| Meera |      105 |
| Rohan |     NULL |
+-------+----------+` },
        { t: 'hand', text: "Picture going down the left table one row at a time, looking for partners on the right. `JOIN` drops a row that has none. `LEFT JOIN` keeps it and fills the partner's columns with NULL. Two partners means two result rows." },
        { t: 'table', title: 'Join types at a glance', head: ['Join', 'Rows in the result', 'In MySQL'], rows: [
          ['INNER', 'Only matching pairs', '`JOIN` or `INNER JOIN`'],
          ['LEFT OUTER', 'All left rows, NULLs where no match', '`LEFT JOIN`'],
          ['RIGHT OUTER', 'All right rows, NULLs where no match', '`RIGHT JOIN` (same as a LEFT JOIN with tables swapped)'],
          ['FULL OUTER', 'All rows of both sides', 'Not available. Combine two joins with `UNION`'],
          ['CROSS', 'Every left row with every right row', '`CROSS JOIN`'],
          ['SELF', 'A table joined to itself', 'Ordinary join with two aliases'],
        ] },
        { t: 'h', text: 'Finding rows with no match (anti-join)' },
        { t: 'code', lang: 'sql', title: 'customers who never ordered', code: `SELECT c.name
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
WHERE o.id IS NULL;`, notes: [
          { line: 3, text: 'Keep every customer first' },
          { line: 4, text: 'Then keep only those where no order was attached. Test a column that is never NULL in real rows, such as the primary key' },
        ], output: `+-------+
| name  |
+-------+
| Rohan |
+-------+` },
        { t: 'h', text: 'ON versus WHERE in a LEFT JOIN' },
        { t: 'p', text: 'This is the join mistake interviewers love. `ON` decides **which right rows match**. `WHERE` filters the **finished result**. For inner joins they behave alike; for outer joins they do not.' },
        { t: 'codetabs', tabs: [
          { label: 'Condition in ON', lang: 'sql', code: `SELECT c.name, o.id AS order_id
FROM customers c
LEFT JOIN orders o
  ON o.customer_id = c.id
 AND o.status = 'delivered'
ORDER BY c.id;
-- Aarav 101, Diya 102, Kabir NULL, Meera NULL, Rohan NULL`, notes: [{ line: 5, text: 'Only delivered orders may attach. All five customers stay' }] },
          { label: 'Condition in WHERE', lang: 'sql', code: `SELECT c.name, o.id AS order_id
FROM customers c
LEFT JOIN orders o
  ON o.customer_id = c.id
WHERE o.status = 'delivered'
ORDER BY c.id;
-- Aarav 101, Diya 102`, notes: [{ line: 5, text: 'NULL = delivered is unknown, so unmatched customers are thrown out. It is now an inner join' }] },
        ] },
        { t: 'hand', text: "`ON` decides who gets to sit together. `WHERE` walks round afterwards and sends rows home. Kabir sits next to an empty chair, then `WHERE o.status = 'delivered'` sends him home, because an empty chair has no status." },
        { t: 'quiz', q: 'You LEFT JOIN `authors` to `books` and add `WHERE books.year = 2025`. What happens to authors with no books?', options: ['They are removed from the result', 'They appear with NULL in the book columns', 'They appear once for each year', 'The query raises an error'], answer: 0, why: 'Their book columns are NULL, so the WHERE condition is not true. Move the condition into ON to keep them.' },
        { t: 'h3', text: 'Walkthrough: how the LEFT JOIN builds its rows' },
        { t: 'table', title: 'One customer at a time, with the status filter inside ON', head: ['Left row', 'Matching orders (delivered only)', 'Rows produced'], rows: [
          ['Aarav', '101 (103 is shipped, so no match)', '`Aarav, 101`'],
          ['Diya', '102', '`Diya, 102`'],
          ['Kabir', 'none (104 is cancelled)', '`Kabir, NULL`'],
          ['Meera', 'none (105 is pending)', '`Meera, NULL`'],
          ['Rohan', 'none (no orders)', '`Rohan, NULL`']
        ] },
        { t: 'h', text: 'Self join and cross join' },
        { t: 'code', lang: 'sql', title: 'who referred whom', code: `SELECT c.name AS customer, r.name AS referred_by
FROM customers c
LEFT JOIN customers r ON r.id = c.referred_by
ORDER BY c.id;`, notes: [
          { line: 3, text: 'The same table under a second alias plays the role of "the referrer"' },
        ], output: `+----------+-------------+
| customer | referred_by |
+----------+-------------+
| Aarav    | NULL        |
| Diya     | Aarav       |
| Kabir    | Aarav       |
| Meera    | Diya        |
| Rohan    | NULL        |
+----------+-------------+` },
        { t: 'p', text: '`CROSS JOIN` pairs everything with everything: 5 customers and 6 books give 30 rows. It is useful for building grids (every shop with every month) and dangerous by accident, which is what happens when a join condition is forgotten.' },
        { t: 'h', text: 'Joining several tables' },
        { t: 'diagram', kind: 'flow', title: 'The join chain from customer to book', steps: [
          { label: 'orders', sub: 'id, customer_id', tone: 'amber' },
          { label: 'customers', sub: 'name', tone: 'violet' },
          { label: 'order_items', sub: 'quantity, unit_price', tone: 'cyan' },
          { label: 'books', sub: 'title', tone: 'green' },
        ], edges: ['customer_id', 'order id', 'book_id'] },
        { t: 'code', lang: 'sql', title: 'an invoice view', code: `SELECT o.id AS order_id, c.name, b.title, i.quantity,
       i.quantity * i.unit_price AS line_total
FROM orders o
JOIN customers   c ON c.id = o.customer_id
JOIN order_items i ON i.order_id = o.id
JOIN books       b ON b.id = i.book_id
WHERE o.id IN (101, 103)
ORDER BY o.id, b.id;`, notes: [
          { line: 4, text: 'Each JOIN adds one table and says how it connects' },
          { line: 5, text: 'One order becomes several rows here: one per item' },
          { line: 7, text: 'Filter applies to the combined rows' },
        ], output: `+----------+-------+-----------------------+----------+------------+
| order_id | name  | title                 | quantity | line_total |
+----------+-------+-----------------------+----------+------------+
|      101 | Aarav | The Silent River      |        2 |     700.00 |
|      101 | Aarav | Learning SQL by Doing |        1 |     650.00 |
|      103 | Aarav | Night Train           |        1 |     299.00 |
|      103 | Aarav | Cooking at Home       |        2 |     900.00 |
+----------+-------+-----------------------+----------+------------+` },
        { t: 'callout', kind: 'mistake', title: 'The fan-out trap', text: 'After joining orders to items, each order is repeated once per item. `COUNT(o.id)` would then count lines, not orders. Use `COUNT(DISTINCT o.id)`, or total the items in a subquery before joining. Joining two different "many" tables at once multiplies rows and inflates every SUM.' },
        { t: 'code', lang: 'sql', title: 'spend per customer, correctly', code: `SELECT c.name,
       COUNT(DISTINCT o.id)          AS orders,
       SUM(i.quantity * i.unit_price) AS spent
FROM customers c
LEFT JOIN orders o
       ON o.customer_id = c.id AND o.status <> 'cancelled'
LEFT JOIN order_items i ON i.order_id = o.id
GROUP BY c.id, c.name
ORDER BY c.id;`, notes: [
          { line: 2, text: 'DISTINCT undoes the repetition caused by the item rows' },
          { line: 6, text: 'The filter is in ON, so customers with only cancelled orders remain' },
          { line: 8, text: 'Group by the id: two customers may share a name' },
        ], output: `+-------+--------+---------+
| name  | orders | spent   |
+-------+--------+---------+
| Aarav |      2 | 2549.00 |
| Diya  |      1 |  899.00 |
| Kabir |      0 |    NULL |
| Meera |      1 | 1249.00 |
| Rohan |      0 |    NULL |
+-------+--------+---------+` },
        { t: 'diagram', kind: 'graph', title: 'Self join: who referred whom', nodes: [
          { id: 'a', label: 'Aarav', x: 50, y: 12, tone: 'violet' },
          { id: 'd', label: 'Diya', x: 25, y: 50, tone: 'cyan' },
          { id: 'k', label: 'Kabir', x: 75, y: 50, tone: 'cyan' },
          { id: 'm', label: 'Meera', x: 25, y: 88, tone: 'amber' },
          { id: 'r', label: 'Rohan', x: 75, y: 88, tone: 'gray' }
        ], edges: [
          { from: 'a', to: 'd', label: 'referred', directed: true },
          { from: 'a', to: 'k', label: 'referred', directed: true },
          { from: 'd', to: 'm', label: 'referred', directed: true }
        ], caption: 'All five names live in one table; the arrows are the `referred_by` column.' },
        { t: 'h', text: 'FULL OUTER JOIN and UNION' },
        { t: 'p', text: '`UNION` stacks the results of two queries that have the same number of columns and removes duplicate rows. `UNION ALL` keeps duplicates and is faster. To imitate a full outer join, stack a left join and a right join.' },
        { t: 'code', lang: 'sql', title: 'full outer join in MySQL', code: `SELECT c.name, o.id AS order_id
FROM customers c LEFT JOIN orders o ON o.customer_id = c.id
UNION
SELECT c.name, o.id
FROM customers c RIGHT JOIN orders o ON o.customer_id = c.id;`, notes: [
          { line: 2, text: 'All customers' },
          { line: 3, text: 'Removes the pairs both halves found. It would also merge genuinely identical rows, so include a key in the columns' },
          { line: 5, text: 'All orders. With our foreign key no order is unmatched, so the result is six rows' },
        ] },
        { t: 'table', title: "Result of the UNION", head: ["name","order_id"], rows: [["Aarav","101"],["Aarav","103"],["Diya","102"],["Kabir","104"],["Meera","105"],["Rohan","`NULL`"]] },
        { t: 'p', text: "`UNION` gives no order of its own, so add `ORDER BY` after the second query if the order matters. Here every order has a customer, so the right join adds nothing new. It would if an order could exist without a customer." },
        { t: 'h', text: 'How MySQL actually joins' },
        { t: 'p', text: 'MySQL mainly uses a **nested loop join**: read a row from one table, look up the matches in the next, repeat. With an index on the lookup column each step is quick. When no index helps an equality join, 8.0.18 and newer can use a **hash join**: build an in-memory lookup table from one side and probe it with the other.' },
        { t: 'hand', text: 'Index your join columns. InnoDB does it for foreign keys automatically, but not for other columns you join on.' },
        { t: 'quiz', q: 'Table A has 4 rows and table B has 5 rows. How many rows does `A CROSS JOIN B` return?', options: ['9', '5', '4', '20'], answer: 3, why: 'A cross join pairs every row of A with every row of B: 4 times 5.' },
        { t: 'qa', title: 'Interview corner', items: [
          { q: 'INNER JOIN versus LEFT JOIN?', a: 'INNER returns only matching pairs. LEFT returns every row of the left table, with NULLs for the right side when there is no match.' },
          { q: 'How do you do a FULL OUTER JOIN in MySQL?', a: 'MySQL has none. Take a LEFT JOIN, then `UNION ALL` a RIGHT JOIN filtered to rows with no left match (or use `UNION` when the selected columns include a unique key).' },
          { q: 'What is a self join? Give a use.', a: 'A table joined to itself under two aliases. Used for hierarchies such as employee and manager, or comparing rows of the same table.' },
          { q: 'Why can a SUM be inflated after joining?', a: 'If a row matches several rows in the joined table it is repeated, and its values are added repeatedly. Aggregate in a subquery before joining.' },
        ] },
        { t: 'analogy', title: 'Matching two registers', text: "One register lists students, another lists library loans by roll number. An inner join reads out only students who borrowed something. A left join reads out every student and says \"nothing\" for those who did not. Forgetting the matching rule is reading every student against every loan." },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "List every book title with the total quantity ordered, counting all statuses, including books never ordered as 0. A correct result: The Silent River 3, Learning SQL by Doing 2, Night Train 1, Cooking at Home 2, Data Systems Basics 2, Poems for Rain 0." },
        { t: 'keypoints', items: [
          'A join matches rows by a condition, usually FK to PK.',
          'INNER keeps matches; LEFT keeps all left rows.',
          'Anti-join: LEFT JOIN then `WHERE right.id IS NULL`.',
          'For outer joins, filters on the right table go in ON.',
          'MySQL has no FULL OUTER JOIN: use UNION.',
          'Watch for row multiplication before using SUM or COUNT.',
        ] },
      ],
    },
    // ───────────────────────── 8
    {
      id: 'subqueries-ctes-windows', title: 'Subqueries, CTEs and window functions', minutes: 25, part: 'Part 2 · Querying and design',
      summary: 'Queries inside queries, readable named steps, recursion, rankings and running totals.',
      blocks: [
        { t: 'h', text: 'Subqueries' },
        { t: 'p', text: 'A **subquery** is a query written inside another one, in brackets. The outer query uses its result. A **scalar** subquery returns exactly one value, so you can use it wherever a value is allowed.' },
        { t: 'code', lang: 'sql', title: 'books priced above average', code: `SELECT title, price
FROM books
WHERE price > (SELECT AVG(price) FROM books)
ORDER BY price;`, notes: [
          { line: 3, text: 'The inner query yields one number, 474.50, and each book is compared with it' },
        ], output: `+-----------------------+--------+
| title                 | price  |
+-----------------------+--------+
| Learning SQL by Doing | 650.00 |
| Data Systems Basics   | 899.00 |
+-----------------------+--------+` },
        { t: 'table', title: 'Subquery forms', head: ['Form', 'Returns', 'Example'], rows: [
          ['Scalar', 'One value', '`price > (SELECT AVG(price) ...)`'],
          ['List with `IN`', 'One column, many rows', '`id IN (SELECT customer_id ...)`'],
          ['`EXISTS`', 'True if at least one row', '`EXISTS (SELECT 1 ... )`'],
          ['Derived table', 'A whole table used in FROM (needs an alias)', '`FROM (SELECT ...) AS t`'],
          ['Correlated', 'Refers to the outer row, so it depends on it', '`WHERE x.category = b.category`'],
        ] },
        { t: 'code', lang: 'sql', title: 'IN and NOT EXISTS', code: `SELECT name FROM customers
WHERE id IN (SELECT customer_id FROM orders
             WHERE status = 'delivered');

SELECT title FROM books b
WHERE NOT EXISTS (SELECT 1 FROM order_items i
                  WHERE i.book_id = b.id);`, notes: [
          { line: 2, text: 'Returns Aarav and Diya' },
          { line: 6, text: 'EXISTS only asks "is there a row?", so SELECT 1 is the usual spelling' },
          { line: 7, text: 'Refers to the outer table b. Returns Poems for Rain, the unsold book' },
        ] },
        { t: 'callout', kind: 'mistake', title: 'NOT IN and a single NULL', text: '`SELECT * FROM customers WHERE id NOT IN (SELECT referred_by FROM customers)` returns **zero rows**, because the list contains NULL and "id differs from unknown" is never true. Use `NOT EXISTS`, or add `WHERE referred_by IS NOT NULL` inside.' },
        { t: 'code', lang: 'sql', title: 'correlated: dearest book per category', code: `SELECT title, category, price
FROM books b
WHERE price = (SELECT MAX(price) FROM books x
               WHERE x.category = b.category)
ORDER BY price DESC;`, notes: [
          { line: 4, text: 'Logically re-evaluated for each outer row, using that row\'s category' },
        ], output: `+---------------------+------------+--------+
| title               | category   | price  |
+---------------------+------------+--------+
| Data Systems Basics | Technology | 899.00 |
| Cooking at Home     | Cooking    | 450.00 |
| The Silent River    | Fiction    | 350.00 |
| Poems for Rain      | Poetry     | 199.00 |
+---------------------+------------+--------+` },
        { t: 'hand', text: "Picture a finger moving down the outer table. For each book you ask: what is the highest price in this book's own category? The `b.category` inside the brackets is read from the row under your finger." },
        { t: 'quiz', q: 'A subquery used with `NOT IN` returns the values 1, 2 and NULL. Which rows does the outer `id NOT IN (...)` keep?', options: ['All rows except ids 1 and 2', 'No rows at all', 'Only rows where id is NULL', 'All rows including ids 1 and 2'], answer: 1, why: 'For any other id the test against NULL is unknown, so the whole condition is never true.' },
        { t: 'table', title: "Results of the IN and NOT EXISTS queries", head: ["Query","Rows"], rows: [["customers with a delivered order","Aarav, Diya"],["books never ordered","Poems for Rain"]] },
        { t: 'h', text: 'Common table expressions (CTEs)' },
        { t: 'p', text: 'A **CTE** gives a subquery a name using `WITH`, before the main query. It reads top to bottom like steps in a recipe, and you can refer to the same name more than once. MySQL has had CTEs since 8.0.' },
        { t: 'code', lang: 'sql', title: 'order totals, then spend per customer', code: `WITH order_totals AS (
  SELECT order_id, SUM(quantity * unit_price) AS total
  FROM order_items
  GROUP BY order_id
)
SELECT c.name, COUNT(*) AS orders, SUM(t.total) AS spent
FROM order_totals t
JOIN orders o    ON o.id = t.order_id
JOIN customers c ON c.id = o.customer_id
WHERE o.status <> 'cancelled'
GROUP BY c.id, c.name
ORDER BY spent DESC;`, notes: [
          { line: 1, text: 'order_totals behaves like a temporary table that exists for this statement only' },
          { line: 7, text: 'Because each order is already one row, there is no fan-out problem' },
        ], output: `+-------+--------+---------+
| name  | orders | spent   |
+-------+--------+---------+
| Aarav |      2 | 2549.00 |
| Meera |      1 | 1249.00 |
| Diya  |      1 |  899.00 |
+-------+--------+---------+` },
        { t: 'h3', text: 'Recursive CTEs' },
        { t: 'p', text: 'A **recursive** CTE refers to itself. It has a starting query (the anchor) and a step that runs again on the newest rows until it finds nothing more. Use it for trees: categories, comment threads, referral chains.' },
        { t: 'code', lang: 'sql', title: 'the referral chain', code: `WITH RECURSIVE chain AS (
  SELECT id, name, 0 AS depth,
         CAST(name AS CHAR(200)) AS path
  FROM customers
  WHERE referred_by IS NULL
  UNION ALL
  SELECT c.id, c.name, ch.depth + 1,
         CONCAT(ch.path, ' > ', c.name)
  FROM customers c
  JOIN chain ch ON c.referred_by = ch.id
)
SELECT name, depth, path FROM chain ORDER BY path;`, notes: [
          { line: 3, text: 'CAST sets a wide type. The anchor decides the column width, and a narrow one raises "Data too long"' },
          { line: 5, text: 'Anchor: customers nobody referred' },
          { line: 10, text: 'Step: attach people referred by someone found in the previous round' },
        ], output: `+-------+-------+----------------------+
| name  | depth | path                 |
+-------+-------+----------------------+
| Aarav |     0 | Aarav                |
| Diya  |     1 | Aarav > Diya         |
| Meera |     2 | Aarav > Diya > Meera |
| Kabir |     1 | Aarav > Kabir        |
| Rohan |     0 | Rohan                |
+-------+-------+----------------------+` },
        { t: 'callout', kind: 'info', title: 'Runaway protection', text: 'If the data contains a loop, recursion would never end. MySQL stops after `cte_max_recursion_depth` rounds (1000 by default) with an error.' },
        { t: 'diagram', kind: 'tree', title: 'The referral chain the recursion walks', root: { label: 'anchor: no referrer', tone: 'gray', children: [
          { label: 'Aarav', sub: 'depth 0', tone: 'violet', children: [
            { label: 'Diya', sub: 'depth 1', tone: 'cyan', children: [{ label: 'Meera', sub: 'depth 2', tone: 'amber' }] },
            { label: 'Kabir', sub: 'depth 1', tone: 'cyan' }
          ] },
          { label: 'Rohan', sub: 'depth 0', tone: 'violet' }
        ] }, caption: 'Round 1 finds depth 0, round 2 depth 1, round 3 depth 2. Round 4 finds nobody and the recursion stops.' },
        { t: 'h', text: 'Window functions' },
        { t: 'p', text: '`GROUP BY` collapses rows. A **window function** (8.0 and newer) calculates across a set of related rows but **keeps every row**. The word `OVER` marks it. `PARTITION BY` splits rows into groups, and `ORDER BY` inside `OVER` sets the order within each group.' },
        { t: 'code', lang: 'sql', title: 'each book next to its category average', code: `SELECT title, category, price,
       ROUND(AVG(price) OVER (PARTITION BY category), 2) AS category_avg,
       ROW_NUMBER() OVER (PARTITION BY category
                          ORDER BY price DESC) AS rn
FROM books
ORDER BY category, rn;`, notes: [
          { line: 2, text: 'The average of the category, repeated on each of its rows' },
          { line: 4, text: 'Numbers rows 1, 2, 3 inside each category, dearest first' },
        ], output: `+-----------------------+------------+--------+--------------+----+
| title                 | category   | price  | category_avg | rn |
+-----------------------+------------+--------+--------------+----+
| Cooking at Home       | Cooking    | 450.00 |       450.00 |  1 |
| The Silent River      | Fiction    | 350.00 |       324.50 |  1 |
| Night Train           | Fiction    | 299.00 |       324.50 |  2 |
| Poems for Rain        | Poetry     | 199.00 |       199.00 |  1 |
| Data Systems Basics   | Technology | 899.00 |       774.50 |  1 |
| Learning SQL by Doing | Technology | 650.00 |       774.50 |  2 |
+-----------------------+------------+--------+--------------+----+` },
        { t: 'hand', text: "`GROUP BY` squashes a category into one line. `OVER` leaves every line where it is and writes the category's answer in an extra column beside it." },
        { t: 'table', title: 'Ranking functions with salaries 220k, 180k, 180k, 140k', head: ['Function', 'Result', 'Rule'], rows: [
          ['`ROW_NUMBER()`', '1, 2, 3, 4', 'Always unique. Ties are split arbitrarily'],
          ['`RANK()`', '1, 2, 2, 4', 'Ties share a rank, then it skips'],
          ['`DENSE_RANK()`', '1, 2, 2, 3', 'Ties share a rank, no gap'],
          ['`NTILE(4)`', '1, 2, 3, 4', 'Deals rows into 4 buckets'],
          ['`LAG(x)` / `LEAD(x)`', 'previous / next row value', 'Compare a row with its neighbour'],
          ['`SUM(x) OVER (ORDER BY ...)`', 'running total', 'Grows row by row'],
        ] },
        { t: 'code', lang: 'sql', title: 'running total and previous value', code: `WITH t AS (
  SELECT o.ordered_on, SUM(i.quantity * i.unit_price) AS order_total
  FROM orders o JOIN order_items i ON i.order_id = o.id
  GROUP BY o.id, o.ordered_on
)
SELECT ordered_on, order_total,
       SUM(order_total) OVER (ORDER BY ordered_on) AS running_total,
       LAG(order_total) OVER (ORDER BY ordered_on) AS previous_total
FROM t
ORDER BY ordered_on;`, notes: [
          { line: 7, text: 'With ORDER BY, the sum covers everything from the start up to the current row' },
          { line: 8, text: 'The first row has no previous one, hence NULL' },
        ], output: `+------------+-------------+---------------+----------------+
| ordered_on | order_total | running_total | previous_total |
+------------+-------------+---------------+----------------+
| 2026-06-01 |     1350.00 |       1350.00 |           NULL |
| 2026-06-03 |      899.00 |       2249.00 |        1350.00 |
| 2026-06-10 |     1199.00 |       3448.00 |         899.00 |
| 2026-06-12 |      650.00 |       4098.00 |        1199.00 |
| 2026-06-15 |     1249.00 |       5347.00 |         650.00 |
+------------+-------------+---------------+----------------+` },
        { t: 'callout', kind: 'warn', title: 'Frames and ties', text: 'With `ORDER BY`, the default **frame** (the rows the function sees) is "from the start to the current row **and its ties**". If two rows share a date, both show the same running total. Add a unique column to the order, or write `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`.' },
        { t: 'h3', text: 'Top N per group' },
        { t: 'p', text: 'Window functions run after `WHERE`, so you cannot filter on them directly. Compute the rank in a CTE, then filter outside.' },
        { t: 'diagram', kind: 'flow', title: 'The top-N pattern', steps: [
          { label: 'Partition', sub: 'by group', tone: 'violet' },
          { label: 'Order inside', sub: 'by score', tone: 'cyan' },
          { label: 'Number rows', sub: 'ROW_NUMBER or DENSE_RANK', tone: 'amber' },
          { label: 'Filter outside', sub: 'WHERE rn <= N', tone: 'green' },
        ] },
        { t: 'code', lang: 'sql', title: 'cheapest book of every category', code: `WITH ranked AS (
  SELECT category, title, price,
         ROW_NUMBER() OVER (PARTITION BY category
                            ORDER BY price, id) AS rn
  FROM books
)
SELECT category, title, price
FROM ranked
WHERE rn = 1;`, notes: [
          { line: 4, text: 'id breaks ties, so the choice is repeatable' },
          { line: 9, text: 'Allowed here because rn is now an ordinary column' },
        ] },
        { t: 'hand', text: 'If you catch yourself wanting "a total, but keep the rows", that is a window function calling.' },
        { t: 'quiz', q: 'Scores in a group are 90, 80, 80, 70. What does `DENSE_RANK()` ordered by score descending assign to the row with 70?', options: ['4', '2', '3', '1'], answer: 2, why: 'DENSE_RANK gives 1, 2, 2, 3 with no gap. RANK would give 4.' },
        { t: 'qa', title: 'Interview corner', items: [
          { q: 'Subquery or JOIN: which is faster?', a: 'It depends on the query. The optimizer (the part of MySQL that decides how to run it) rewrites many `IN` and `EXISTS` subqueries into semi-joins, which are joins that only check for a match, so they often run the same way. Write what is clearest, then check the plan with EXPLAIN (lecture 10).' },
          { q: 'What is a correlated subquery?', a: 'One that refers to a column of the outer query, so conceptually it runs once per outer row. It can be slow without a supporting index.' },
          { q: 'RANK versus DENSE_RANK versus ROW_NUMBER?', a: 'ROW_NUMBER is always unique. RANK gives ties the same number and leaves gaps. DENSE_RANK gives ties the same number with no gaps.' },
          { q: 'Window function versus GROUP BY?', a: 'GROUP BY returns one row per group. A window function returns every row and adds a value calculated over its window.' },
          { q: 'Is a CTE materialised in MySQL?', a: 'The optimizer decides: it can merge a non-recursive CTE into the outer query or materialise it, meaning build its result as a temporary table. A materialised CTE referenced twice is computed once.' },
        ] },
        { t: 'table', title: "Result: cheapest book of every category", head: ["category","title","price"], rows: [["Cooking","Cooking at Home","450.00"],["Fiction","Night Train","299.00"],["Poetry","Poems for Rain","199.00"],["Technology","Learning SQL by Doing","650.00"]] },
        { t: 'analogy', title: 'Sticky notes, labels and a leaderboard', text: "A subquery is a quick calculation on a sticky note that you use inside a bigger sum. A CTE is the same note with a title, placed at the top of the page. A window function is a leaderboard column: every player keeps their own line and also sees their position in the team." },
        { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['`ERROR 1242` Subquery returns more than 1 row', 'A scalar position got several', 'Use `IN` or an aggregate'],
          ['`ERROR 3593` window function in this context', 'Used in `WHERE` or `HAVING`', 'Compute in a CTE, filter outside'],
          ['`ERROR 3636` Recursive query aborted', 'A loop in the data or a very deep tree', 'Fix the loop, or raise `cte_max_recursion_depth`'],
          ['`ERROR 1248` Every derived table must have its own alias', 'Subquery in `FROM` without a name', 'Add `AS t`']
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Using a window function, show each order item with its order's total beside it. A correct result has 8 rows; both lines of order 101 show `1350.00`, order 102 shows `899.00`, 103 shows `1199.00` and 105 shows `1249.00`." },
        { t: 'keypoints', items: [
          'Subqueries: scalar, list (IN), EXISTS, derived table, correlated.',
          'Prefer NOT EXISTS to NOT IN when NULLs are possible.',
          'CTEs (`WITH`) name steps; `WITH RECURSIVE` walks hierarchies.',
          'Window functions keep rows: `OVER (PARTITION BY ... ORDER BY ...)`.',
          'Know ROW_NUMBER, RANK, DENSE_RANK, LAG, running SUM.',
          'Top N per group: rank in a CTE, filter outside.',
        ] },
      ],
    },
    // ───────────────────────── 9
    {
      id: 'indexes-innodb', title: 'Indexes and the InnoDB B+tree', minutes: 25, part: 'Part 3 · Performance and safety',
      summary: 'How MySQL finds rows without reading them all, and how to design indexes that get used.',
      blocks: [
        { t: 'h', text: 'The problem an index solves' },
        { t: 'p', text: 'To find `WHERE email = \'diya@example.com\'` with no help, MySQL must read every row and check it. That is a **full table scan**. It is fine for 5 rows and painful for 50 million. An **index** is a separate sorted structure that lets the server jump to the matching rows.' },
        { t: 'analogy', title: 'The index at the back of a book', text: 'To find "deadlock" in a 900-page book you do not read every page. You open the index, which is sorted, find the word, and go straight to the page number. You pay for it with extra pages, and the index must be updated whenever the book changes.' },
        { t: 'h', text: 'The B+tree' },
        { t: 'p', text: 'InnoDB stores indexes as **B+trees**. Data is kept in fixed blocks called **pages**, 16 KB each by default. The tree has a root page at the top, internal pages that only say "go this way", and **leaf pages** at the bottom that hold the entries in sorted order, linked to their neighbours.' },
        { t: 'diagram', kind: 'tree', title: 'A B+tree on a numeric key', caption: 'Searching for 57: root says go middle, the middle page says go to the leaf holding 50 to 69. Three page reads.', root: { label: 'Root', sub: 'under 40 | 40 to 79 | 80 up', tone: 'violet', children: [
          { label: 'Internal', sub: 'under 40', tone: 'cyan', children: [{ label: 'Leaf', sub: '1 .. 19', tone: 'green' }, { label: 'Leaf', sub: '20 .. 39', tone: 'green' }] },
          { label: 'Internal', sub: '40 to 79', tone: 'cyan', children: [{ label: 'Leaf', sub: '40 .. 49', tone: 'green' }, { label: 'Leaf', sub: '50 .. 69', tone: 'amber' }, { label: 'Leaf', sub: '70 .. 79', tone: 'green' }] },
          { label: 'Internal', sub: '80 up', tone: 'cyan', children: [{ label: 'Leaf', sub: '80 .. 99', tone: 'green' }] },
        ] } },
        { t: 'list', items: [
          'Each page holds hundreds of entries, so the tree is very wide and very shallow. Tens of millions of rows usually need only three or four levels.',
          'Because leaves are sorted and linked, a B+tree handles `=`, ranges (`BETWEEN`, `>`), prefix `LIKE`, and `ORDER BY`.',
          'Frequently used pages are cached in memory in the **buffer pool**, so many lookups never touch the disk.',
        ] },
        { t: 'h', text: 'Clustered and secondary indexes' },
        { t: 'p', text: 'This is the most important InnoDB idea. The table **is** a B+tree, ordered by the primary key, and its leaves hold the whole rows. That tree is the **clustered index**. Every other index is a **secondary index**, whose leaves hold the indexed value plus the **primary key** of the row.' },
        { t: 'diagram', kind: 'flow', title: 'Looking up a customer by email', steps: [
          { label: 'Search the email index', sub: 'secondary B+tree', tone: 'violet' },
          { label: 'Leaf gives id = 2', sub: 'the primary key', tone: 'amber' },
          { label: 'Search the clustered index', sub: 'primary key B+tree', tone: 'cyan' },
          { label: 'Leaf gives the full row', tone: 'green' },
        ] },
        { t: 'hand', text: "A book's index gives you page numbers. An InnoDB secondary index gives you the primary key instead. So finding a customer by email is two trips: email gives the id, then the id gives the row. If all you wanted was the id, the first trip is enough." },
        { t: 'table', title: 'What this means for you', head: ['Fact', 'Consequence'], rows: [
          ['Rows are stored in primary key order', 'Ever-increasing keys append at the end. Random keys cause pages to split'],
          ['Secondary leaves contain the primary key', 'A long primary key makes every index bigger'],
          ['A secondary lookup may need two searches', 'If the index already has every column needed, the second one is skipped'],
          ['No primary key declared', 'InnoDB uses the first unique NOT NULL index, otherwise a hidden row id'],
        ] },
        { t: 'quiz', q: 'In InnoDB, what do the leaf entries of a secondary index store besides the indexed columns?', options: ['The physical disk address of the row', 'A copy of the whole row', 'The page number of the root', 'The primary key value of the row'], answer: 3, why: 'Secondary indexes point to rows through the primary key, which is then searched in the clustered index.' },
        { t: 'h', text: 'Creating and inspecting indexes' },
        { t: 'code', lang: 'sql', title: 'index statements', code: `SHOW INDEX FROM orders;

CREATE INDEX idx_books_title ON books (title);
CREATE UNIQUE INDEX uq_books_title_author ON books (title, author);

CREATE INDEX idx_orders_status_date ON orders (status, ordered_on);

ALTER TABLE books ALTER INDEX idx_books_title INVISIBLE;
DROP INDEX idx_books_title ON books;
DROP INDEX uq_books_title_author ON books;`, notes: [
          { line: 1, text: 'You already have indexes: the primary key, and one InnoDB made for the foreign key customer_id' },
          { line: 4, text: 'A unique index is also a constraint: no two books with the same title and author' },
          { line: 6, text: 'A composite index: sorted by status, then by date within each status' },
          { line: 8, text: 'Hide an index from the optimizer (the part of MySQL that picks how to run a query) to test whether dropping it would hurt. It is still maintained' },
        ] },
        { t: 'h', text: 'Composite indexes and the leftmost prefix rule' },
        { t: 'p', text: 'An index on `(status, ordered_on)` is sorted like a phone book sorted by surname, then first name. You can find all the Sharmas, or Sharma, Anita. You cannot quickly find everyone called Anita. So the index helps only conditions that start from its **leftmost** column.' },
        { t: 'diagram', kind: 'cells', title: 'Entries in the index (status, ordered_on)', caption: 'status is an ENUM, so it sorts in the order its values were declared. Dates are sorted only inside one status, not across the whole index.', rows: [
          { label: 'status', cells: ['pending', 'shipped', 'delivered', 'delivered', 'cancelled'], highlight: [2, 3] },
          { label: 'ordered_on', cells: ['06-15', '06-10', '06-01', '06-03', '06-12'], highlight: [2, 3] },
        ] },
        { t: 'table', title: 'Does the index on (status, ordered_on) help?', head: ['Condition', 'Helps?', 'Why'], rows: [
          ["`status = 'delivered'`", 'Yes', 'Leftmost column'],
          ["`status = 'delivered' AND ordered_on >= '2026-06-02'`", 'Yes, both columns', 'Equality first, then a range'],
          ["`ordered_on = '2026-06-10'`", 'Normally no', 'Skips the leftmost column. In some cases 8.0.13+ can use a "skip scan"'],
          ["`status = 'delivered' ORDER BY ordered_on`", 'Yes, filter and sort', 'Rows come out already sorted'],
          ["A range on the first column: `status <> 'cancelled' AND ordered_on = '2026-06-10'`", 'Mainly the first column', 'After a range, later columns usually cannot narrow the search'],
        ] },
        { t: 'callout', kind: 'tip', title: 'Column order recipe', text: 'Put columns tested with equality first, then the one used for a range or sort. This is often called the ESR guideline: **equality, sort, range**.' },
        { t: 'h', text: 'Covering indexes' },
        { t: 'p', text: 'If an index contains every column a query needs, InnoDB answers from the index alone and never visits the clustered index. This is a **covering index**. EXPLAIN (next lecture) shows it as `Using index`.' },
        { t: 'code', lang: 'sql', title: 'covered or not', code: `SELECT ordered_on FROM orders WHERE status = 'delivered';

SELECT id, ordered_on FROM orders WHERE status = 'delivered';

SELECT * FROM orders WHERE status = 'delivered';`, notes: [
          { line: 1, text: 'status and ordered_on are both in the index: covered' },
          { line: 3, text: 'Still covered: every secondary index carries the primary key' },
          { line: 5, text: 'customer_id is not in the index, so each match needs a second lookup' },
        ] },
        { t: 'h3', text: 'Walkthrough: three queries on the (status, ordered_on) index' },
        { t: 'table', title: 'Which trees each query visits', head: ['Query', 'Secondary index', 'Clustered index'], rows: [
          ["`SELECT ordered_on ... WHERE status = 'delivered'`", 'Jump to `delivered`, read dates', 'Not visited: covered'],
          ["`SELECT id, ordered_on ...`", 'Same; the id is already in the leaf', 'Not visited: covered'],
          ["`SELECT * ...`", 'Jump to `delivered`, collect ids 101 and 102', 'One lookup per id to fetch `customer_id`']
        ] },
        { t: 'p', text: "With two rows the extra lookups cost nothing. With 200,000 matching rows they are 200,000 separate trips, and the optimizer may decide that scanning the whole table is cheaper." },
        { t: 'h', text: 'Why an index is ignored' },
        { t: 'codetabs', tabs: [
          { label: 'Cannot use the index', lang: 'sql', code: `SELECT * FROM orders WHERE YEAR(ordered_on) = 2026;
SELECT * FROM customers WHERE email LIKE '%@example.com';
SELECT * FROM books WHERE price * 2 > 1000;
SELECT * FROM customers WHERE email = 12345;`, notes: [
            { line: 1, text: 'A function hides the column value from the index' },
            { line: 2, text: 'A leading wildcard leaves no starting point' },
            { line: 3, text: 'Arithmetic on the column' },
            { line: 4, text: 'Text column compared with a number: every value must be converted' },
          ] },
          { label: 'Rewritten', lang: 'sql', code: `SELECT * FROM orders
WHERE ordered_on >= '2026-01-01' AND ordered_on < '2027-01-01';

SELECT * FROM books WHERE price > 500;
SELECT * FROM customers WHERE email = '12345';`, notes: [
            { line: 2, text: 'A plain range on the bare column can use an index' },
            { line: 4, text: 'Move the arithmetic to the other side' },
          ] },
        ] },
        { t: 'hand', text: "An index is sorted by the value stored in the column, not by anything you work out from it. Ask about `YEAR(ordered_on)` and that sorted order is not used, so every row gets calculated and checked. Keep the column bare and move the work to the other side." },
        { t: 'p', text: 'The optimizer may also skip a usable index because a scan is cheaper: the table is tiny, or the condition matches a large share of it. **Selectivity** describes how few rows a condition keeps. An email column is highly selective; a yes/no flag is not.' },
        { t: 'h3', text: 'Other index features' },
        { t: 'code', lang: 'sql', title: 'prefix, functional, descending and full-text', code: `CREATE INDEX idx_books_author_prefix ON books (author(10));
CREATE INDEX idx_customers_join_month
  ON customers ((MONTH(joined_on)));
CREATE INDEX idx_books_cat_price ON books (category, price DESC);
CREATE FULLTEXT INDEX ft_books_title ON books (title);

SELECT title FROM books WHERE MATCH(title) AGAINST ('train');`, notes: [
          { line: 1, text: 'Index only the first 10 characters. Required for TEXT columns' },
          { line: 3, text: 'A functional index (8.0.13+) stores the result of an expression. Note the double brackets' },
          { line: 4, text: 'DESC order inside an index is honoured from 8.0' },
          { line: 7, text: 'Full-text search matches whole words, unlike LIKE' },
        ] },
        { t: 'callout', kind: 'warn', title: 'Indexes are not free', text: 'Every insert, delete, and update of an indexed column must also update the index, and indexes take disk space and buffer pool memory. Add indexes for real queries, and remove unused or duplicate ones. An index on `(a)` is redundant if you already have `(a, b)`.' },
        { t: 'hand', text: 'Design indexes from your WHERE, JOIN and ORDER BY clauses, never from a list of columns that "look important".' },
        { t: 'quiz', q: 'A table has one index on `(country, city)`. Which condition can NOT use it in the normal way?', options: ["country = 'IN'", "city = 'Pune'", "country = 'IN' AND city = 'Pune'", "city = 'Pune' AND country = 'IN'"], answer: 1, why: 'city alone skips the leftmost column. The order you write conditions in WHERE does not matter, so the last option is fine.' },
        { t: 'qa', title: 'Interview corner', items: [
          { q: 'Why a B+tree and not a hash table or binary tree?', a: 'A hash table answers only exact matches, not ranges or sorting. A binary tree is deep, so it needs many disk reads. A B+tree packs hundreds of keys per page, stays shallow, and keeps leaves linked for range scans.' },
          { q: 'Clustered versus secondary index?', a: 'The clustered index is the table itself, ordered by primary key, with full rows in the leaves. A secondary index stores its columns plus the primary key, so a lookup may need a second search.' },
          { q: 'What is a covering index?', a: 'An index containing every column the query reads, so no visit to the row is needed. EXPLAIN shows `Using index`.' },
          { q: 'Why can too many indexes be harmful?', a: 'Each one slows writes, uses memory and disk, and gives the optimizer more plans to choose between, sometimes badly.' },
          { q: 'How do you add an index to a huge live table?', a: 'InnoDB adds secondary indexes online, allowing reads and writes while it builds. It still needs a brief metadata lock at the start and end, so a long-running transaction can block it, and it can make replicas lag. Test first, and consider tools such as gh-ost or pt-online-schema-change.' },
        ] },
        { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['Index exists but is not used', 'A function on the column, or a leading `%`', 'Rewrite so the column stands alone'],
          ['Comparing a text column with a number is slow', 'Every value must be converted first', "Quote it: `phone = '9876'`"],
          ['Query on the second column is slow', 'Leftmost prefix rule', 'Add an index that starts with that column'],
          ['Inserts became slow', 'Too many indexes', 'Drop unused and duplicate ones']
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Which single index serves `SELECT title, price FROM books WHERE category = ? ORDER BY price`? Create it and check with `EXPLAIN`. A correct answer is `(category, price, title)`: the plan names your index and `Extra` shows `Using index` with no `Using filesort`. On a tiny table the optimizer is free to choose otherwise, so also try it on a larger copy." },
        { t: 'keypoints', items: [
          'Without an index MySQL scans the whole table.',
          'InnoDB indexes are B+trees: shallow, sorted, with linked leaves.',
          'The table is the clustered index; secondary indexes carry the primary key.',
          'Composite indexes follow the leftmost prefix rule.',
          'Covering indexes avoid the second lookup.',
          'Functions, leading wildcards and type mismatches disable indexes.',
        ] },
      ],
    },
    // ───────────────────────── 10
    {
      id: 'explain-tuning', title: 'EXPLAIN and query tuning', minutes: 22, part: 'Part 3 · Performance and safety',
      summary: 'Read the query plan, find the real bottleneck and fix it with evidence.',
      blocks: [
        { t: 'h', text: 'The optimizer and the plan' },
        { t: 'p', text: 'SQL says **what** you want. The **optimizer**, a part of the server, decides **how**: which index, which table first, how to sort. Its decision is the **execution plan**. `EXPLAIN` shows the plan without running the query.' },
        { t: 'diagram', kind: 'flow', title: 'The life of a query', steps: [
          { label: 'Parse', sub: 'check the syntax', tone: 'violet' },
          { label: 'Optimise', sub: 'estimate costs, pick a plan', tone: 'amber' },
          { label: 'Execute', sub: 'run the plan', tone: 'cyan' },
          { label: 'InnoDB', sub: 'buffer pool, then disk', tone: 'green' },
        ] },
        { t: 'p', text: 'To see interesting plans you need more than five rows. This builds a practice table with 100,000 rows using a recursive CTE.' },
        { t: 'code', lang: 'sql', title: 'a bigger table to practise on', code: `CREATE TABLE page_views (
  id        INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id   INT NOT NULL,
  page      VARCHAR(50) NOT NULL,
  viewed_at DATETIME NOT NULL
);

SET SESSION cte_max_recursion_depth = 100000;

INSERT INTO page_views (user_id, page, viewed_at)
WITH RECURSIVE seq (n) AS (
  SELECT 1 UNION ALL SELECT n + 1 FROM seq WHERE n < 100000
)
SELECT n % 5000,
       CONCAT('/book/', n % 200),
       TIMESTAMP '2026-01-01 00:00:00' + INTERVAL n MINUTE
FROM seq;

ANALYZE TABLE page_views;`, notes: [
          { line: 8, text: 'The default limit is 1000 rounds, so raise it for this session' },
          { line: 11, text: 'seq generates the numbers 1 to 100000' },
          { line: 14, text: '5000 different users, so each user has 20 rows' },
          { line: 19, text: 'Refreshes the statistics the optimizer uses to estimate row counts' },
        ] },
        { t: 'h', text: 'Reading EXPLAIN' },
        { t: 'code', lang: 'sql', title: 'before and after an index', code: `EXPLAIN SELECT * FROM page_views WHERE user_id = 42\\G

CREATE INDEX idx_views_user ON page_views (user_id);

EXPLAIN SELECT * FROM page_views WHERE user_id = 42\\G`, notes: [
          { line: 1, text: 'Expect type ALL and key NULL: every row will be read. \\G prints vertically' },
          { line: 3, text: 'Give the optimizer a way to find one user' },
          { line: 5, text: 'Expect type ref, key idx_views_user and a rows estimate near 20' },
        ] },
        { t: 'table', title: 'What changes (the important columns only)', head: ['Column', 'Without index', 'With index'], rows: [
          ['type', 'ALL', 'ref'],
          ['possible_keys', 'NULL', 'idx_views_user'],
          ['key', 'NULL', 'idx_views_user'],
          ['rows (estimate)', 'close to 100,000', 'about 20'],
          ['Extra', 'Using where', 'NULL'],
        ] },
        { t: 'hand', text: "`rows` is MySQL's guess at how many rows it must look at, not how many you will get back. Looking at 100,000 to return 20 is the smell. Looking at about 20 to return 20 is the goal." },
        { t: 'table', title: 'The columns of EXPLAIN', head: ['Column', 'Tells you'], rows: [
          ['id, select_type', 'Which part of the query this line belongs to'],
          ['table', 'The table being read. Lines are listed in join order'],
          ['type', 'How rows are accessed. The most useful column'],
          ['possible_keys', 'Indexes that could be used'],
          ['key', 'The index actually chosen'],
          ['key_len', 'Bytes of the index used: shows how many columns of a composite index help'],
          ['rows', 'Estimated rows to examine'],
          ['filtered', 'Estimated percentage of those that survive the remaining conditions'],
          ['Extra', 'Important side notes'],
        ] },
        { t: 'table', title: 'Access types, best to worst', head: ['type', 'Meaning', 'Verdict'], rows: [
          ['`const`', 'One row by primary or unique key', 'Excellent'],
          ['`eq_ref`', 'One row per row of the previous table, by unique key', 'Excellent'],
          ['`ref`', 'Several rows matching an index value', 'Good'],
          ['`range`', 'A slice of an index', 'Good'],
          ['`index`', 'Reads the whole index', 'Often a warning sign'],
          ['`ALL`', 'Reads the whole table', 'Fine for tiny tables, bad for large ones'],
        ] },
        { t: 'table', title: 'Extra messages', head: ['Extra', 'Meaning'], rows: [
          ['`Using index`', 'Covering index: the rows themselves were not read'],
          ['`Using where`', 'Rows are filtered after being read from the engine'],
          ['`Using index condition`', 'Part of the filter is checked inside the engine using index columns'],
          ['`Using filesort`', 'An extra sort step is needed. It may happen entirely in memory despite the name'],
          ['`Using temporary`', 'A temporary table is built, often for GROUP BY or DISTINCT'],
          ['`Using join buffer (hash join)`', 'No usable index for the join'],
        ] },
        { t: 'quiz', q: 'EXPLAIN shows `type: ALL` and `key: NULL` for a table with 20 million rows. What is happening?', options: ['The primary key is being used', 'The query is answered from the query cache', 'Every row of the table is being read', 'Only one row is being read'], answer: 2, why: 'ALL is a full table scan and a NULL key means no index was chosen. (MySQL 8.0 removed the old query cache.)' },
        { t: 'h', text: 'EXPLAIN ANALYZE: estimates against reality' },
        { t: 'p', text: '`EXPLAIN ANALYZE` (8.0.18 and newer) **actually runs** the query and reports what happened, as a tree. Read it from the most indented line outwards.' },
        { t: 'code', lang: 'sql', title: 'measure the real run', code: `EXPLAIN ANALYZE
SELECT user_id, COUNT(*) AS views
FROM page_views
WHERE viewed_at >= '2026-02-01' AND viewed_at < '2026-02-02'
GROUP BY user_id;`, notes: [
          { line: 1, text: 'It executes the statement, so be careful with slow queries on a live server' },
          { line: 4, text: 'A half-open range: includes all of 1 February and nothing else' },
        ] },
        { t: 'table', title: 'Reading one line of EXPLAIN ANALYZE', head: ['Piece', 'Meaning'], rows: [
          ['`(cost=... rows=...)`', 'What the optimizer predicted'],
          ['`actual time=a..b`', 'Milliseconds to the first row and to the last row, per loop'],
          ['`rows=...` (after actual)', 'Real rows produced, averaged per loop'],
          ['`loops=...`', 'How many times this step ran. Multiply time and rows by it'],
        ] },
        { t: 'hand', text: "A step that looks tiny can be the expensive one. `actual time` is for a single run of that step. A step that takes 0.02 ms but has `loops=50000` costs about a whole second." },
        { t: 'callout', kind: 'tip', title: 'Look for the gap', text: 'If the estimate says 10 rows and the actual says 400,000, the optimizer is working with wrong information. Run `ANALYZE TABLE`, and for skewed columns without an index consider a histogram: `ANALYZE TABLE t UPDATE HISTOGRAM ON column;`' },
        { t: 'analogy', title: 'A sat nav and the real drive', text: "`EXPLAIN` is the route the sat nav proposes, with estimated distance. `EXPLAIN ANALYZE` is actually driving it with a stopwatch. When the estimate says 5 minutes and the drive takes an hour, the map (the statistics) is out of date or the route is wrong." },
        { t: 'diagram', kind: 'tree', title: 'The plan for the one-day GROUP BY, as a tree', root: { label: 'Aggregate using temporary table', sub: 'GROUP BY user_id', tone: 'violet', children: [
          { label: 'Filter on viewed_at', sub: 'keeps 1,440 rows', tone: 'amber', children: [
            { label: 'Table scan on page_views', sub: 'reads 100,000 rows', tone: 'red' }
          ] }
        ] }, caption: 'Read from the bottom: 100,000 rows are read to keep 1,440 (one day of one-per-minute rows). An index on `viewed_at` replaces the scan with a range read.' },
        { t: 'h', text: 'Finding slow queries' },
        { t: 'code', lang: 'sql', title: 'where to look', code: `SET GLOBAL slow_query_log = ON;
SET GLOBAL long_query_time = 0.5;

SELECT query, exec_count, avg_latency, rows_examined_avg
FROM sys.statement_analysis
LIMIT 5;

SHOW FULL PROCESSLIST;`, notes: [
          { line: 1, text: 'Writes slow statements to a log file. Needs an administrator account' },
          { line: 2, text: 'Seconds. New connections pick up the new value' },
          { line: 5, text: 'The sys schema summarises statements by total time, heaviest first' },
          { line: 8, text: 'What is running right now, and for how long' },
        ] },
        { t: 'h', text: 'A tuning routine' },
        { t: 'steps', items: [
          { title: 'Find the real offender', text: 'Use the slow log or sys views. Sort by total time: a 20 ms query run a million times matters more than one 2 second report.' },
          { title: 'Reproduce and measure', text: 'Run EXPLAIN ANALYZE with realistic data. A plan on 100 rows says nothing about 10 million.' },
          { title: 'Compare rows examined with rows returned', text: 'Examining 500,000 to return 10 means an index or a rewrite is needed.' },
          { title: 'Fix one thing', text: 'Add or change an index, rewrite the condition, or fetch less.' },
          { title: 'Measure again', text: 'Keep the change only if the numbers improved, and check that writes did not suffer.' },
        ] },
        { t: 'h', text: 'Common rewrites' },
        { t: 'compare', left: { title: 'OFFSET pagination', tone: 'bad', lang: 'sql', code: `SELECT id, page, viewed_at
FROM page_views
ORDER BY id
LIMIT 20 OFFSET 90000;` }, right: { title: 'Keyset pagination', tone: 'good', lang: 'sql', code: `SELECT id, page, viewed_at
FROM page_views
WHERE id > 90000
ORDER BY id
LIMIT 20;` } },
        { t: 'table', title: 'Symptom and fix', head: ['Symptom', 'Likely fix'], rows: [
          ['Function around a column in WHERE', 'Rewrite as a range, or add a functional index'],
          ['`Using filesort` on a large result', 'Index matching filter columns then sort columns'],
          ['One query per row from the app (the **N+1 problem**)', 'One JOIN, or one `IN (...)` query'],
          ['`SELECT *` returning big columns', 'Select only what you use'],
          ['Leading-wildcard search', 'FULLTEXT index or a search engine'],
          ['Large OFFSET', 'Keyset pagination'],
        ] },
        { t: 'callout', kind: 'info', title: 'The one server setting to know', text: '`innodb_buffer_pool_size` is the memory used to cache data and index pages. The default is only 128 MB. On a machine dedicated to MySQL it is commonly set to around 50 to 75 percent of RAM.' },
        { t: 'hand', text: 'Guessing is not tuning. EXPLAIN first, change second, measure third.' },
        { t: 'quiz', q: 'How does `EXPLAIN ANALYZE` differ from plain `EXPLAIN`?', options: ['It executes the query and reports actual timings and row counts', 'It only checks the syntax', 'It rebuilds the table statistics', 'It creates the missing indexes'], answer: 0, why: 'EXPLAIN ANALYZE runs the statement for real. Refreshing statistics is the job of ANALYZE TABLE.' },
        { t: 'qa', title: 'Interview corner', items: [
          { q: 'A query is slow. What do you do?', a: 'Find it in the slow log, run EXPLAIN (or EXPLAIN ANALYZE on a safe copy), check access type, chosen key, rows examined and Extra, then add or adjust an index or rewrite the query, and measure again.' },
          { q: 'What does Using filesort mean?', a: 'MySQL cannot read rows in the requested order from an index, so it sorts them separately. It can be done in memory or spill to disk.' },
          { q: 'Why might MySQL ignore your index?', a: 'The condition matches too many rows, the table is small, the column is wrapped in a function or compared with another type, the leftmost column is missing, or the statistics are stale.' },
          { q: 'What is the N+1 query problem?', a: 'Fetching a list with one query and then running one more query for each item. Replace it with a join or a single `IN` query.' },
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Run `EXPLAIN ANALYZE` on the one-day query, add `CREATE INDEX idx_views_time ON page_views (viewed_at);` and run it again. A correct result changes from a table scan reading 100,000 rows to an index range scan reading about 1,440, with a clearly lower actual time. Drop the index afterwards." },
        { t: 'keypoints', items: [
          'EXPLAIN shows the plan; EXPLAIN ANALYZE runs it and shows reality.',
          'Check `type`, `key`, `rows` and `Extra` first.',
          'const, eq_ref, ref and range are good; ALL on a big table is not.',
          'Find offenders with the slow query log and the sys schema.',
          'Fix N+1 queries, large offsets and functions on indexed columns.',
          'Change one thing, then measure again.',
        ] },
      ],
    },
    // ───────────────────────── 11
    {
      id: 'transactions-locking', title: 'Transactions, isolation, locks and deadlocks', minutes: 25, part: 'Part 3 · Performance and safety',
      summary: 'Keep data correct when many users change it at the same time.',
      blocks: [
        { t: 'h', text: 'Why transactions exist' },
        { t: 'p', text: 'Placing an order needs three changes: insert the order, insert its items, reduce the stock. If the server crashes after the first, you have an order with nothing in it. A **transaction** groups statements so that **all of them happen or none of them do**.' },
        { t: 'code', lang: 'sql', title: 'placing an order safely', code: `START TRANSACTION;

UPDATE books SET stock = stock - 1
WHERE id = 4 AND stock >= 1;

INSERT INTO orders (customer_id) VALUES (5);
SET @order_id = LAST_INSERT_ID();

INSERT INTO order_items (order_id, book_id, quantity, unit_price)
VALUES (@order_id, 4, 1, 450);

ROLLBACK;`, notes: [
          { line: 1, text: 'BEGIN does the same thing' },
          { line: 4, text: 'If this changes 0 rows the book is sold out: your app should roll back now' },
          { line: 7, text: '@order_id is a user variable: a value remembered for this connection' },
          { line: 12, text: 'We undo so the sample data stays unchanged. A real order would end with COMMIT' },
        ] },
        { t: 'p', text: 'By default MySQL runs in **autocommit** mode: each statement is its own transaction and is saved at once. `START TRANSACTION` suspends that until `COMMIT` (keep) or `ROLLBACK` (undo). `SAVEPOINT name` marks a spot you can roll back to with `ROLLBACK TO SAVEPOINT name`.' },
        { t: 'callout', kind: 'warn', title: 'DDL commits behind your back', text: 'Statements that change structure, known as **DDL** (data definition language: `CREATE`, `ALTER`, `DROP`, `TRUNCATE`), cause an **implicit commit**. Whatever was open is saved, and the change cannot be rolled back. (Temporary tables are an exception for CREATE and DROP.)' },
        { t: 'h', text: 'ACID' },
        { t: 'table', title: 'The four guarantees', head: ['Letter', 'Promise', 'How InnoDB delivers it'], rows: [
          ['**A**tomicity', 'All or nothing', 'The **undo log** records old versions so changes can be reversed'],
          ['**C**onsistency', 'Rules hold before and after', 'Constraints, foreign keys, and your own correct logic'],
          ['**I**solation', 'Concurrent transactions do not trample each other', 'Locks and row versions (MVCC)'],
          ['**D**urability', 'Committed data survives a crash', 'The **redo log** is flushed to disk at commit (`innodb_flush_log_at_trx_commit = 1`)'],
        ] },
        { t: 'diagram', kind: 'flow', title: 'What a COMMIT relies on', steps: [
          { label: 'Change page in memory', sub: 'buffer pool', tone: 'violet' },
          { label: 'Save old version', sub: 'undo log', tone: 'amber' },
          { label: 'Write redo log to disk', sub: 'at COMMIT', tone: 'red' },
          { label: 'Write data pages later', sub: 'in the background', tone: 'green' },
        ] },
        { t: 'h', text: 'What can go wrong with concurrency' },
        { t: 'table', title: 'Read anomalies', head: ['Name', 'What you see'], rows: [
          ['Dirty read', 'Data another transaction has not committed, and may undo'],
          ['Non-repeatable read', 'You read a row twice and get different values'],
          ['Phantom read', 'You repeat a query and new rows have appeared'],
          ['Lost update', 'Two transactions read, compute and write; one change overwrites the other'],
        ] },
        { t: 'p', text: 'The **isolation level** chooses how much of this you accept. Stronger isolation means more safety and more waiting.' },
        { t: 'table', title: 'The four isolation levels in the SQL standard', head: ['Level', 'Dirty read', 'Non-repeatable', 'Phantom'], rows: [
          ['READ UNCOMMITTED', 'possible', 'possible', 'possible'],
          ['READ COMMITTED', 'prevented', 'possible', 'possible'],
          ['**REPEATABLE READ** (InnoDB default)', 'prevented', 'prevented', 'possible in the standard; InnoDB prevents most cases'],
          ['SERIALIZABLE', 'prevented', 'prevented', 'prevented'],
        ] },
        { t: 'code', lang: 'sql', title: 'check and change the level', code: `SELECT @@transaction_isolation;

SET SESSION TRANSACTION ISOLATION LEVEL READ COMMITTED;
SET SESSION TRANSACTION ISOLATION LEVEL REPEATABLE READ;`, notes: [
          { line: 1, text: 'Prints REPEATABLE-READ on a default server' },
          { line: 3, text: 'Applies to later transactions of this connection only' },
        ] },
        { t: 'h', text: 'MVCC: readers do not block writers' },
        { t: 'p', text: '**MVCC** (multi-version concurrency control) keeps older versions of rows in the undo log. A plain `SELECT` reads from a **snapshot**, a picture of the data at a point in time, without taking locks. In REPEATABLE READ the snapshot is taken at the first read of the transaction. In READ COMMITTED each statement takes a fresh one.' },
        { t: 'diagram', kind: 'seq', title: 'Open two terminals and try this (REPEATABLE READ)', actors: ['Session A', 'MySQL', 'Session B'], messages: [
          { from: 0, to: 1, text: 'START TRANSACTION' },
          { from: 0, to: 1, text: 'SELECT stock of book 1: 12' },
          { from: 2, to: 1, text: 'UPDATE stock to 11 (autocommit)' },
          { from: 0, to: 1, text: 'SELECT again: still 12' },
          { from: 0, to: 1, text: 'SELECT ... FOR UPDATE: 11' },
          { from: 0, to: 1, text: 'ROLLBACK' },
        ] },
        { t: 'callout', kind: 'interview', title: 'Snapshot reads versus locking reads', text: 'A plain SELECT sees the snapshot. `FOR UPDATE`, `FOR SHARE`, `UPDATE` and `DELETE` always work on the **latest committed** version. Mixing them in one transaction can show two different values for the same row. Set the book back with `UPDATE books SET stock = 12 WHERE id = 1;` after the experiment.' },
        { t: 'quiz', q: 'Which is the default transaction isolation level of MySQL with InnoDB?', options: ['READ UNCOMMITTED', 'READ COMMITTED', 'REPEATABLE READ', 'SERIALIZABLE'], answer: 2, why: 'InnoDB defaults to REPEATABLE READ. PostgreSQL, Oracle and SQL Server default to READ COMMITTED.' },
        { t: 'h', text: 'The lost update, and three fixes' },
        { t: 'codetabs', tabs: [
          { label: 'Broken', lang: 'sql', code: `START TRANSACTION;
SELECT stock FROM books WHERE id = 5;      -- app reads 3
-- app computes 3 - 1
UPDATE books SET stock = 2 WHERE id = 5;
COMMIT;`, notes: [{ line: 2, text: 'Two buyers can both read 3 and both write 2. One sale vanishes from the count' }] },
          { label: 'Atomic update', lang: 'sql', code: `UPDATE books SET stock = stock - 1
WHERE id = 5 AND stock >= 1;`, notes: [{ line: 2, text: 'Best when it fits: one statement, the row is locked while it changes. Check affected rows' }] },
          { label: 'Lock first', lang: 'sql', code: `START TRANSACTION;
SELECT stock FROM books WHERE id = 5 FOR UPDATE;
UPDATE books SET stock = stock - 1 WHERE id = 5;
COMMIT;`, notes: [{ line: 2, text: 'Pessimistic locking: other writers of this row wait until COMMIT' }] },
          { label: 'Version check', lang: 'sql', code: `-- needs a column: version INT NOT NULL DEFAULT 0
UPDATE books
SET stock = 2, version = version + 1
WHERE id = 5 AND version = 7;`, notes: [{ line: 4, text: 'Optimistic locking: 0 rows changed means someone got there first, so reload and retry' }] },
        ] },
        { t: 'hand', text: "The broken version leaves a gap between reading the stock and writing it, and another buyer can walk into that gap. Each fix closes it differently: do it all in one statement, lock the row before reading, or refuse to write if the row changed since you looked." },
        { t: 'h3', text: 'Walkthrough: the lost update, second by second' },
        { t: 'table', title: 'Book 5 has 3 copies; two buyers each take one with the broken code', head: ['Step', 'Buyer A', 'Buyer B', 'Stock in the table'], rows: [
          ['1', 'reads 3', '', '3'],
          ['2', '', 'reads 3', '3'],
          ['3', 'writes 2, commits', '', '2'],
          ['4', '', 'writes 2, commits', '2 (one sale lost)']
        ] },
        { t: 'p', text: "With `stock = stock - 1`, step 4 would subtract from the current 2 and leave 1. B's update waits for A's row lock and then works on the newest value." },
        { t: 'h', text: 'InnoDB locks' },
        { t: 'table', title: 'Lock types worth knowing', head: ['Lock', 'What it covers'], rows: [
          ['Shared (S)', 'Others may also read-lock, but not change. `FOR SHARE`'],
          ['Exclusive (X)', 'Only this transaction. `UPDATE`, `DELETE`, `FOR UPDATE`'],
          ['Record lock', 'One index entry'],
          ['Gap lock', 'The space between index entries, to stop inserts there'],
          ['Next-key lock', 'A record plus the gap before it. How REPEATABLE READ blocks phantoms'],
          ['Metadata lock', 'Protects a table definition while it is in use'],
        ] },
        { t: 'hand', text: "A gap lock locks empty space. If you lock all bookings for seats 10 to 20, InnoDB can also stop someone inserting a new booking inside that range. Your range cannot grow behind your back while you work on it." },
        { t: 'callout', kind: 'mistake', title: 'No index, huge lock', text: 'InnoDB locks the index entries it **scans**, not just the rows that match. An `UPDATE ... WHERE` on an unindexed column scans the whole table and, in REPEATABLE READ, locks all of it.' },
        { t: 'p', text: 'A job queue is a nice use of locking options (8.0 and newer): `SELECT ... FOR UPDATE SKIP LOCKED` takes rows nobody else holds, and `NOWAIT` fails immediately instead of waiting. Without them, a blocked statement waits up to `innodb_lock_wait_timeout` (50 seconds) and then gets error 1205. By default that rolls back only the statement, so your code should roll back the transaction.' },
        { t: 'h', text: 'Deadlocks' },
        { t: 'p', text: 'A **deadlock** happens when two transactions each hold a lock the other needs, so neither can continue. InnoDB detects the circle and rolls one of them back with **error 1213**.' },
        { t: 'diagram', kind: 'seq', title: 'A classic deadlock', actors: ['Transaction A', 'InnoDB', 'Transaction B'], messages: [
          { from: 0, to: 1, text: 'UPDATE book 1 (locks 1)' },
          { from: 2, to: 1, text: 'UPDATE book 2 (locks 2)' },
          { from: 0, to: 1, text: 'UPDATE book 2: must wait for B' },
          { from: 2, to: 1, text: 'UPDATE book 1: must wait for A' },
          { from: 1, to: 2, text: 'ERROR 1213, B rolled back', dashed: true },
          { from: 1, to: 0, text: 'A continues', dashed: true },
        ] },
        { t: 'list', items: [
          'Lock rows in the **same order** everywhere (for example, ascending id).',
          'Keep transactions short. Never wait for a user or a web request while holding locks.',
          'Index the columns used to find rows, so fewer entries get locked.',
          '**Retry** the whole transaction on error 1213. Some deadlocks are normal under load.',
          'Inspect the latest one with `SHOW ENGINE INNODB STATUS\\G`.',
        ] },
        { t: 'hand', text: 'A transaction should be like a visit to the ATM: get in, do the thing, get out. Do not stand there planning your holiday.' },
        { t: 'quiz', q: 'Transaction A updates row 1 then wants row 2, while B has updated row 2 and wants row 1. What does InnoDB do?', options: ['Waits forever until someone kills one', 'Detects the cycle and rolls one transaction back', 'Lets both write and merges the result', 'Commits both in the order they started'], answer: 1, why: 'Deadlock detection picks a victim, which receives error 1213 and should be retried.' },
        { t: 'qa', title: 'Interview corner', items: [
          { q: 'Explain ACID with an example.', a: 'For a money transfer: atomicity means debit and credit both happen or neither; consistency means rules such as no negative balance still hold; isolation means others do not see a half-done transfer; durability means a committed transfer survives a power cut.' },
          { q: 'How does MySQL prevent phantom reads in REPEATABLE READ?', a: 'Plain reads use a consistent snapshot, so new rows are invisible. Locking reads use next-key locks that cover records and gaps, so inserts into the range must wait.' },
          { q: 'Optimistic versus pessimistic locking?', a: 'Pessimistic locks the row first (`FOR UPDATE`) and suits frequent conflicts. Optimistic checks a version column at write time and retries, and suits rare conflicts and long user think time.' },
          { q: 'How do you reduce deadlocks?', a: 'Consistent lock order, short transactions, good indexes, possibly READ COMMITTED to reduce gap locking, and always retry the victim.' },
          { q: 'Why is a long-running transaction harmful even if it only reads?', a: 'InnoDB must keep the old row versions that its snapshot may need, so the undo history grows and queries slow down. It also holds metadata locks that block schema changes.' },
        ] },
        { t: 'analogy', title: 'A single changing room', text: "A row lock is the lock on a changing room. Others may still see the shop (plain reads use their snapshot), but whoever wants the same room waits. A deadlock is two people each holding one half of an outfit and waiting for the other half. A shop assistant (InnoDB) makes one of them give theirs back and start again." },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "In two terminals, A runs `START TRANSACTION; UPDATE books SET stock = stock WHERE id = 1;` and B does the same for id 2. Then A updates id 2 (it waits) and B updates id 1. Correct behaviour: one session gets error 1213 at once and the other continues. `ROLLBACK` both." },
        { t: 'keypoints', items: [
          'A transaction is all or nothing: COMMIT or ROLLBACK.',
          'ACID is delivered by undo and redo logs, locks and MVCC.',
          'Default isolation is REPEATABLE READ.',
          'Plain SELECT reads a snapshot; locking reads see the latest data.',
          'Prevent lost updates with atomic updates, FOR UPDATE or a version column.',
          'Expect deadlocks: same lock order, short transactions, retry.',
        ] },
      ],
    },
    // ───────────────────────── 12
    {
      id: 'views-procedures-triggers', title: 'Views, procedures, functions and triggers', minutes: 20, part: 'Part 4 · MySQL in real applications',
      summary: 'Store logic inside the database, and know when you should not.',
      blocks: [
        { t: 'h', text: 'Views: a saved query with a name' },
        { t: 'p', text: 'A **view** is a stored `SELECT` that you can query like a table. It holds no data of its own; the query runs each time. Views hide complicated joins and can show people only some columns.' },
        { t: 'code', lang: 'sql', title: 'a view for order totals', code: `CREATE VIEW order_summary AS
SELECT o.id AS order_id, c.name, o.status,
       SUM(i.quantity * i.unit_price) AS total
FROM orders o
JOIN customers c   ON c.id = o.customer_id
JOIN order_items i ON i.order_id = o.id
GROUP BY o.id, c.name, o.status;

SELECT name, order_id, total
FROM order_summary
WHERE total > 1000
ORDER BY total DESC;`, notes: [
          { line: 1, text: 'Only the definition is stored' },
          { line: 10, text: 'Used exactly like a table' },
        ], output: `+-------+----------+---------+
| name  | order_id | total   |
+-------+----------+---------+
| Aarav |      101 | 1350.00 |
| Meera |      105 | 1249.00 |
| Aarav |      103 | 1199.00 |
+-------+----------+---------+` },
        { t: 'p', text: 'A simple view over one table, without grouping, `DISTINCT` or `UNION`, is **updatable**: you can change rows through it. `WITH CHECK OPTION` stops changes that would make a row leave the view. MySQL has no materialised views (views that store their results); the usual substitute is a summary table you refresh yourself.' },
        { t: 'code', lang: 'sql', title: 'an updatable view', code: `CREATE VIEW fiction_books AS
SELECT id, title, author, category, price
FROM books
WHERE category = 'Fiction'
WITH CHECK OPTION;

UPDATE fiction_books SET category = 'Poetry' WHERE id = 1;
-- ERROR 1369: CHECK OPTION failed`, notes: [
          { line: 5, text: 'Every row written through the view must still satisfy its WHERE' },
          { line: 8, text: 'The book would disappear from the view, so the change is refused' },
        ] },
        { t: 'h', text: 'Stored procedures' },
        { t: 'p', text: 'A **stored procedure** is a program saved in the database and run with `CALL`. It can contain variables, `IF` conditions, loops and transactions. Its body has many semicolons, so in the mysql client you temporarily change the **delimiter**, the mark that says "the statement ends here".' },
        { t: 'code', lang: 'sql', title: 'procedure: place a one-book order', code: `DELIMITER //

CREATE PROCEDURE place_order(
  IN  p_customer INT UNSIGNED,
  IN  p_book     INT UNSIGNED,
  IN  p_qty      INT UNSIGNED,
  OUT p_order    INT UNSIGNED
)
BEGIN
  DECLARE v_price DECIMAL(8,2);

  DECLARE EXIT HANDLER FOR SQLEXCEPTION
  BEGIN
    ROLLBACK;
    RESIGNAL;
  END;

  START TRANSACTION;

  UPDATE books SET stock = stock - p_qty
  WHERE id = p_book AND stock >= p_qty;

  IF ROW_COUNT() = 0 THEN
    SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Not enough stock';
  END IF;

  SELECT price INTO v_price FROM books WHERE id = p_book;
  INSERT INTO orders (customer_id) VALUES (p_customer);
  SET p_order = LAST_INSERT_ID();
  INSERT INTO order_items (order_id, book_id, quantity, unit_price)
  VALUES (p_order, p_book, p_qty, v_price);

  COMMIT;
END //

DELIMITER ;`, notes: [
          { line: 1, text: 'Now // ends a statement, so the semicolons inside stay part of the body' },
          { line: 4, text: 'IN passes a value in. OUT passes a result back' },
          { line: 12, text: 'If any statement fails, undo everything and pass the error on' },
          { line: 23, text: 'ROW_COUNT() is the number of rows the last statement changed' },
          { line: 24, text: 'SIGNAL raises your own error. 45000 is the code for user-defined errors' },
          { line: 27, text: 'SELECT ... INTO stores a result in a variable' },
        ] },
        { t: 'hand', text: "`DELIMITER` is an instruction to the `mysql` client, not to the server. The client normally sends your text as soon as it sees `;`, which would chop the procedure into pieces. Changing the end mark lets the whole body travel in one go." },
        { t: 'code', lang: 'sql', title: 'calling it', code: `CALL place_order(5, 3, 1, @new_id);
-- ERROR 1644 (45000): Not enough stock

SHOW PROCEDURE STATUS WHERE Db = 'bookshop';`, notes: [
          { line: 1, text: 'Book 3 has stock 0, so the procedure refuses and nothing changes' },
          { line: 4, text: 'Lists the procedures of this database' },
        ] },
        { t: 'h3', text: 'Walkthrough: inside place_order' },
        { t: 'diagram', kind: 'seq', title: 'CALL place_order(5, 3, 1, @new_id)', actors: ['Client', 'Procedure', 'books', 'orders'], messages: [
          { from: 0, to: 1, text: 'customer 5, book 3, quantity 1' },
          { from: 1, to: 2, text: 'start transaction, take stock' },
          { from: 2, to: 1, text: '0 rows changed (stock is 0)', dashed: true },
          { from: 1, to: 1, text: 'raise Not enough stock' },
          { from: 1, to: 0, text: 'rollback, ERROR 1644', dashed: true }
        ], caption: 'No order row is created, because the handler rolls everything back. With book 4, which has stock, the flow continues to insert into `orders` and `order_items` and commits.' },
        { t: 'h', text: 'Stored functions' },
        { t: 'p', text: 'A **stored function** returns one value and is used inside a statement, like a built-in function. You must declare what it does: `DETERMINISTIC` (same input, same output), `NO SQL` or `READS SQL DATA`. With binary logging on (the default, lecture 14), MySQL may also require an administrator to create it.' },
        { t: 'code', lang: 'sql', title: 'a function', code: `CREATE FUNCTION price_with_tax(p_price DECIMAL(8,2), p_rate DECIMAL(4,2))
RETURNS DECIMAL(10,2)
DETERMINISTIC
NO SQL
RETURN ROUND(p_price * (1 + p_rate / 100), 2);

SELECT title, price, price_with_tax(price, 5) AS with_tax
FROM books
WHERE id = 1;`, notes: [
          { line: 3, text: 'A promise to MySQL: no randomness, no dependence on the time' },
          { line: 5, text: 'A one-statement body needs no BEGIN, END or DELIMITER' },
        ], output: `+------------------+--------+----------+
| title            | price  | with_tax |
+------------------+--------+----------+
| The Silent River | 350.00 |   367.50 |
+------------------+--------+----------+` },
        { t: 'table', title: 'Procedure versus function', head: ['', 'Procedure', 'Function'], rows: [
          ['Run with', '`CALL name(...)`', 'Inside an expression'],
          ['Returns', 'Result sets and OUT parameters', 'Exactly one value'],
          ['Transactions', 'Can START, COMMIT, ROLLBACK', 'Not allowed'],
          ['Can be used in WHERE', 'No', 'Yes (but it can prevent index use)'],
        ] },
        { t: 'quiz', q: 'Which object do you run with the `CALL` statement?', options: ['A view', 'A trigger', 'A stored function', 'A stored procedure'], answer: 3, why: 'Procedures are invoked with CALL. Functions are used inside expressions, views are selected from, and triggers fire by themselves.' },
        { t: 'h', text: 'Triggers' },
        { t: 'p', text: 'A **trigger** is code the server runs automatically **before** or **after** each row is inserted, updated or deleted. Inside it, `OLD` is the row as it was and `NEW` is the row as it will be.' },
        { t: 'code', lang: 'sql', title: 'record every price change', code: `CREATE TABLE price_history (
  id         BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  book_id    INT UNSIGNED NOT NULL,
  old_price  DECIMAL(8,2) NOT NULL,
  new_price  DECIMAL(8,2) NOT NULL,
  changed_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

DELIMITER //
CREATE TRIGGER books_price_audit
AFTER UPDATE ON books
FOR EACH ROW
BEGIN
  IF NOT (OLD.price <=> NEW.price) THEN
    INSERT INTO price_history (book_id, old_price, new_price)
    VALUES (OLD.id, OLD.price, NEW.price);
  END IF;
END //
DELIMITER ;`, notes: [
          { line: 11, text: 'Runs after an update on books' },
          { line: 12, text: 'Once per changed row, so a bulk update fires it many times' },
          { line: 14, text: 'Only log real price changes. <=> compares safely even with NULL' },
          { line: 16, text: 'The insert is part of the same transaction: roll back the update and the log entry goes too' },
        ] },
        { t: 'hand', text: "`OLD` and `NEW` are the before and after photos of one row. An update has both. An insert has only `NEW`, because there was no row before. A delete has only `OLD`, because there is none after." },
        { t: 'diagram', kind: 'flow', title: 'What one UPDATE can set off', steps: [
          { label: 'UPDATE books', tone: 'violet' },
          { label: 'BEFORE UPDATE trigger', sub: 'may adjust NEW values', tone: 'cyan' },
          { label: 'Row changed', sub: 'constraints checked', tone: 'amber' },
          { label: 'AFTER UPDATE trigger', sub: 'writes price_history', tone: 'green' },
        ] },
        { t: 'callout', kind: 'warn', title: 'Invisible behaviour', text: 'Triggers do not appear in your application code, so people forget them. They add work to every write, and they do not fire for foreign key cascades or `TRUNCATE`.' },
        { t: 'h', text: 'Logic in the database or in the app?' },
        { t: 'compare', left: { title: 'Good reasons for the database', tone: 'good', items: ['A rule every client must obey', 'Heavy data work that would otherwise send many rows over the network', 'Audit trails that must not be skipped'] }, right: { title: 'Good reasons for the app', tone: 'neutral', items: ['Easier to test, review and version', 'Easier to debug and to scale by adding app servers', 'Anything that calls email, payments or other services'] } },
        { t: 'p', text: 'MySQL also has an **event scheduler** that runs a statement on a timetable, for example `CREATE EVENT ... ON SCHEDULE EVERY 1 DAY DO DELETE ...`. It is on by default from 8.0.' },
        { t: 'hand', text: 'Keep a .sql file for every view, procedure and trigger in your repository. Logic that lives only on the server is logic nobody reviews.' },
        { t: 'quiz', q: 'Inside an `AFTER UPDATE` trigger, what does `OLD.price` refer to?', options: ['The value before this update', 'The value after this update', 'The default value of the column', 'The price from the first ever insert'], answer: 0, why: 'OLD is the row before the change and NEW is the row after it.' },
        { t: 'qa', title: 'Interview corner', items: [
          { q: 'What is a view? Does it store data?', a: 'A named, stored query. A normal view stores no data and runs its query when used. MySQL has no materialised views.' },
          { q: 'Does a view make a query faster?', a: 'Not by itself. The optimizer merges the view into the outer query where it can; views with grouping or DISTINCT are often materialised into a temporary table, which can be slower.' },
          { q: 'Stored procedure versus function?', a: 'A procedure is called with CALL, can return several result sets and OUT values and can manage transactions. A function returns one value, is used in expressions and cannot commit.' },
          { q: 'What are the drawbacks of triggers?', a: 'Hidden side effects, harder debugging, extra cost on every row written, and they are skipped by cascades.' },
        ] },
        { t: 'table', title: 'The trigger in action', head: ['Statement', 'OLD.price', 'NEW.price', 'Row added to price_history?'], rows: [
          ['`UPDATE books SET price = 375 WHERE id = 1`', '350.00', '375.00', 'yes'],
          ['`UPDATE books SET stock = 11 WHERE id = 1`', '375.00', '375.00', 'no: price unchanged'],
          ['`UPDATE books SET price = 375 WHERE id = 1`', '375.00', '375.00', 'no']
        ] },
        { t: 'analogy', title: 'Speed dial, vending machine and CCTV', text: "A view is speed dial: one name for a long number. A procedure is a vending machine: press `CALL` and a fixed series of actions happens. A trigger is a security camera: it records whether you remember it is there or not, which is useful and occasionally surprising." },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Create a view `customer_spend` giving each customer's name and total spend excluding cancelled orders, with 0 for those with none. A correct result: Aarav 2549.00, Diya 899.00, Kabir 0, Meera 1249.00, Rohan 0. Then drop the view." },
        { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['Syntax error halfway through `CREATE PROCEDURE`', 'The client sent the text at the first `;`', 'Set `DELIMITER //` first'],
          ['`ERROR 1418` when creating a function', 'Binary logging is on and the function does not say what it does', 'Declare `DETERMINISTIC`, `NO SQL` or `READS SQL DATA`'],
          ['`ERROR 1288` the target of the UPDATE is not updatable', 'The view groups or deduplicates rows', 'Update the base table'],
          ['Rows appear that no code inserted', 'A trigger', '`SHOW TRIGGERS;`']
        ] },
        { t: 'keypoints', items: [
          'A view is a saved query; it holds no data.',
          'Procedures are CALLed and can run transactions; functions return one value.',
          'Use DELIMITER in the client when a body contains semicolons.',
          'Triggers run per row, with OLD and NEW.',
          'Use database logic for rules that must never be bypassed; keep it in version control.',
        ] },
      ],
    },
    // ───────────────────────── 13
    {
      id: 'nodejs-security', title: 'Node.js, connection pools and security', minutes: 25, part: 'Part 4 · MySQL in real applications',
      summary: 'Connect an app the right way: least privilege, parameterised queries, pooling and transactions.',
      blocks: [
        { t: 'callout', kind: 'info', title: 'Before you start', text: 'The code here is JavaScript running on Node.js, a program that runs JavaScript outside the browser. If you do not know JavaScript yet, read for the ideas: they apply to every language.' },
        { t: 'h', text: 'Users and privileges' },
        { t: 'p', text: 'Your app should never connect as `root`. Create a **user** for it and give that user only the **privileges** (permissions) it needs. This is the **principle of least privilege**. A MySQL account is a name **plus the host it connects from**.' },
        { t: 'code', lang: 'sql', title: 'run as an administrator', code: `CREATE USER 'shop_app'@'localhost' IDENTIFIED BY 'use-a-long-random-password';

GRANT SELECT, INSERT, UPDATE, DELETE ON bookshop.* TO 'shop_app'@'localhost';

CREATE ROLE 'reporting';
GRANT SELECT ON bookshop.* TO 'reporting';
CREATE USER 'analyst'@'localhost' IDENTIFIED BY 'another-long-password';
GRANT 'reporting' TO 'analyst'@'localhost';
SET DEFAULT ROLE 'reporting' TO 'analyst'@'localhost';

SHOW GRANTS FOR 'shop_app'@'localhost';
REVOKE DELETE ON bookshop.* FROM 'shop_app'@'localhost';`, notes: [
          { line: 1, text: 'Only from this machine. For a remote app use its address. % means any host, so avoid it. (With Docker your computer is not localhost to the server, so use % there for local practice only)' },
          { line: 3, text: 'Read and write rows in bookshop. No DROP, no ALTER, no other databases' },
          { line: 5, text: 'A role (8.0+) is a named bundle of privileges you can hand to many users' },
          { line: 9, text: 'Without this the role is granted but not active after login' },
          { line: 12, text: 'REVOKE takes a privilege away. FLUSH PRIVILEGES is not needed after GRANT or REVOKE' },
        ] },
        { t: 'hand', text: "A MySQL account has two halves: who, and from where. `'shop_app'@'localhost'` and `'shop_app'@'10.0.0.5'` are two separate accounts, each with its own password and privileges. \"Access denied\" with the right password often means the \"from where\" does not match." },
        { t: 'callout', kind: 'warn', title: 'Authentication in 8.4', text: 'New users use `caching_sha2_password`. The old `mysql_native_password` plugin is **disabled by default in 8.4** and removed in 9.x. If an old library cannot connect, upgrade the library. Do not switch the old plugin back on.' },
        { t: 'h', text: 'SQL injection' },
        { t: 'p', text: '**SQL injection** happens when text typed by a user is glued into a SQL string, so part of it runs as SQL. It is one of the oldest and most damaging web vulnerabilities, and it is completely preventable.' },
        { t: 'diagram', kind: 'flow', title: 'How the attack works', steps: [
          { label: "Attacker types ' OR '1'='1", tone: 'red' },
          { label: 'App glues it into the SQL', tone: 'amber' },
          { label: 'The condition is now always true', tone: 'violet' },
          { label: 'Every row is returned', tone: 'red' },
        ] },
        { t: 'codetabs', tabs: [
          { label: 'Vulnerable', lang: 'javascript', code: `const sql = "SELECT * FROM customers WHERE email = '" + email + "'";
const [rows] = await pool.query(sql);
// email = ' OR '1'='1
// becomes: ... WHERE email = '' OR '1'='1'`, notes: [{ line: 1, text: 'User text becomes part of the program' }] },
          { label: 'Safe', lang: 'javascript', code: `const [rows] = await pool.execute(
  'SELECT id, name FROM customers WHERE email = ?',
  [email]
);`, notes: [{ line: 2, text: 'The ? is a placeholder' }, { line: 3, text: 'The value is sent as data. It can never change the structure of the query' }] },
        ] },
        { t: 'hand', text: "Think of a printed form with a blank box. With `?`, MySQL knows which part is the form and which part was written in the box. Quotes and SQL words typed there stay inside the box. Gluing strings together lets the user rewrite the form itself." },
        { t: 'p', text: 'Placeholders work for **values** only, not for table names, column names or `ASC`/`DESC`. When those come from the user, pick from a fixed list in your code.' },
        { t: 'code', lang: 'javascript', title: 'safe dynamic sorting', code: `const SORTS = { price: 'price', title: 'title' };
const column = Object.hasOwn(SORTS, req.query.sort) ? SORTS[req.query.sort] : 'title';
const direction = req.query.dir === 'desc' ? 'DESC' : 'ASC';

const [rows] = await pool.query(
  'SELECT id, title, price FROM books ORDER BY ' + column + ' ' + direction + ', id'
);`, notes: [
          { line: 1, text: 'An allow list: only these two columns can ever reach the SQL' },
          { line: 2, text: 'hasOwn stops tricks such as sort=constructor' },
          { line: 6, text: 'Concatenation is fine here because every piece comes from your own code' },
        ] },
        { t: 'quiz', q: 'Which change actually prevents SQL injection from a search box?', options: ['Hiding error messages from users', 'Sending the value through a ? placeholder', 'Limiting the input box length in the browser', 'Using POST instead of GET'], answer: 1, why: 'Parameterised queries keep data separate from SQL. The other measures can be bypassed or only hide symptoms.' },
        { t: 'h', text: 'Connecting from Node.js' },
        { t: 'p', text: 'A **driver** is the library that speaks the MySQL protocol for your language. The common choice for Node is `mysql2`. Opening a connection costs time (network, login, encryption), so apps keep a **connection pool**: a small set of open connections that requests borrow and return.' },
        { t: 'diagram', kind: 'flow', title: 'A pool between your app and MySQL', steps: [
          { label: 'Many web requests', tone: 'violet' },
          { label: 'Pool (10 connections)', sub: 'borrow, use, return', tone: 'amber' },
          { label: 'MySQL', sub: 'max_connections = 151 by default', tone: 'green' },
        ] },
        { t: 'code', lang: 'bash', title: 'setup', code: `npm install mysql2
export DB_PASSWORD='use-a-long-random-password'`, notes: [
          { line: 1, text: 'Installs the driver in your project' },
          { line: 2, text: 'An environment variable keeps the secret out of your source code' },
        ] },
        { t: 'code', lang: 'javascript', title: 'db.js', code: `import mysql from 'mysql2/promise';

export const pool = mysql.createPool({
  host: '127.0.0.1',
  port: 3306,
  user: 'shop_app',
  password: process.env.DB_PASSWORD,
  database: 'bookshop',
  connectionLimit: 10,
  waitForConnections: true,
  queueLimit: 100,
  connectTimeout: 10000,
  timezone: 'Z',
});`, notes: [
          { line: 1, text: 'The promise version lets you use await' },
          { line: 7, text: 'Never write the password in the file' },
          { line: 9, text: 'The most connections this process opens. Multiply by the number of app processes' },
          { line: 11, text: 'How many requests may wait for a free connection before failing fast' },
          { line: 13, text: 'Treat date values as UTC. Pair it with a server and session that use UTC' },
        ] },
        { t: 'code', lang: 'javascript', title: 'queries', code: `import { pool } from './db.js';

const [books] = await pool.execute(
  'SELECT id, title, price FROM books WHERE price < ? ORDER BY price',
  [400]
);
console.log(books);

const [result] = await pool.execute(
  'UPDATE books SET stock = stock + ? WHERE id = ?',
  [10, 3]
);
console.log(result.affectedRows);

await pool.end();`, notes: [
          { line: 3, text: 'The result is a pair: rows first, column details second' },
          { line: 4, text: 'execute() uses a server-side prepared statement; query() fills placeholders in the driver. Both escape values' },
          { line: 13, text: 'For writes you get a summary object with affectedRows and insertId' },
          { line: 15, text: 'Close the pool when a script finishes, otherwise it keeps running' },
        ] },
        { t: 'table', title: 'Surprises with mysql2', head: ['Surprise', 'Why', 'What to do'], rows: [
          ['`price` arrives as the string "350.00"', 'DECIMAL is kept exact; JavaScript numbers are approximate', 'Do money maths in SQL or in integer paise. `decimalNumbers: true` converts, accepting the risk'],
          ['Very large BIGINT values lose digits', 'JavaScript numbers are exact only up to 2^53', 'Set `supportBigNumbers: true` and `bigNumberStrings: true`'],
          ['`LIMIT ?` with `execute()` raises "Incorrect arguments to mysqld_stmt_execute"', 'MySQL 8.0.22+ is strict about the type sent for LIMIT', 'Pass the value as a string, or use `query()` after validating it is an integer'],
          ['`IN (?)` with an array', '`execute()` does not expand arrays', 'Use `query()`, or build one `?` per item'],
        ] },
        { t: 'h', text: 'Transactions from the app' },
        { t: 'p', text: 'All statements of a transaction must run on the **same connection**. `pool.execute` may use a different one each time, so borrow a connection and hold it until you finish.' },
        { t: 'code', lang: 'javascript', title: 'order.js', code: `import { pool } from './db.js';

export async function placeOrder(customerId, bookId, qty) {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    const [upd] = await conn.execute(
      'UPDATE books SET stock = stock - ? WHERE id = ? AND stock >= ?',
      [qty, bookId, qty]
    );
    if (upd.affectedRows === 0) throw new Error('Not enough stock');

    const [order] = await conn.execute(
      'INSERT INTO orders (customer_id) VALUES (?)',
      [customerId]
    );
    await conn.execute(
      'INSERT INTO order_items (order_id, book_id, quantity, unit_price) ' +
      'SELECT ?, id, ?, price FROM books WHERE id = ?',
      [order.insertId, qty, bookId]
    );

    await conn.commit();
    return order.insertId;
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
}`, notes: [
          { line: 4, text: 'Borrow one connection for the whole transaction' },
          { line: 12, text: 'Throwing jumps to catch, which undoes the work' },
          { line: 20, text: 'qty must be a positive whole number: validate it before calling this function' },
          { line: 27, text: 'Always roll back on error' },
          { line: 30, text: 'release() returns it to the pool. Forget it and the app eventually hangs' },
        ] },
        { t: 'callout', kind: 'tip', title: 'Retry deadlocks', text: 'If the error has `err.code === "ER_LOCK_DEADLOCK"`, run the whole function again, a limited number of times. For a duplicate key the code is `ER_DUP_ENTRY`, which you usually turn into a friendly "already exists" response.' },
        { t: 'h3', text: 'Walkthrough: the injection, character by character' },
        { t: 'table', title: "The user types ' OR '1'='1 into the email box", head: ['', 'String gluing', 'Placeholder'], rows: [
          ['What the server receives', "`... WHERE email = '' OR '1'='1'`", "The statement with `?`, and separately the value"],
          ['How it is read', 'Two conditions, the second always true', 'One comparison with an odd-looking string'],
          ['Rows returned', 'Every customer', 'None']
        ] },
        { t: 'analogy', title: 'Keys and a taxi rank', text: "Give the app a staff key, not the master key: if someone steals it, only some doors open. The connection pool is a taxi rank: a few cars wait ready, each request borrows one and **must bring it back**, or the rank empties." },
        { t: 'h', text: 'A security checklist' },
        { t: 'list', items: [
          'Placeholders for every value, allow lists for identifiers.',
          'A separate low-privilege account per application.',
          'Do not expose port 3306 to the internet.',
          'Require TLS (encryption in transit) for connections that cross a network.',
          'Store user passwords as slow hashes (bcrypt or Argon2) made in the app, never as plain text.',
          'Keep the server patched and keep tested backups (next lecture).',
        ] },
        { t: 'hand', text: 'If you see a plus sign gluing user input into SQL during code review, stop the review right there.' },
        { t: 'quiz', q: 'Why must you use `pool.getConnection()` for a transaction instead of calling `pool.execute()` for each statement?', options: ['pool.execute cannot run UPDATE statements', 'getConnection makes queries run faster', 'Each pool.execute may run on a different connection, and a transaction belongs to one connection', 'pool.execute does not support placeholders'], answer: 2, why: 'Transaction state lives in a connection. Spreading statements over several connections means they are not in the same transaction.' },
        { t: 'qa', title: 'Interview corner', items: [
          { q: 'What is SQL injection and how do you prevent it?', a: 'Untrusted input being interpreted as SQL. Prevent it with parameterised queries, allow lists for identifiers, and a least-privilege account to limit damage.' },
          { q: 'Why use a connection pool?', a: 'Creating connections is expensive and the server has a limit. A pool reuses a fixed number, caps load and makes extra requests wait.' },
          { q: 'How big should a pool be?', a: 'Smaller than people think. Start around 10 per process and measure. The total across all processes must stay well below `max_connections`.' },
          { q: 'What happens if you never release a connection?', a: 'The pool runs out. New requests queue and eventually time out, so the app appears to freeze.' },
        ] },
        { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['`ER_ACCESS_DENIED_ERROR`', 'Wrong password or host in the account', "Check `'user'@'host'` and the environment variable"],
          ['Requests hang after a while', 'Connections are not released', '`conn.release()` in `finally`'],
          ['`ER_CON_COUNT_ERROR` Too many connections', 'Many app copies times pool size', 'Lower the limit or add a proxy'],
          ['Total shows `"350.00899.00"`', '`DECIMAL` values are strings and `+` joins them', 'Add in SQL, or use a decimal library']
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Write `searchBooks(term)` using `LIKE ?` with the value built in JavaScript as `%term%`. A correct function returns Night Train and Poems for Rain for `rain`, and an empty list (not every book, and no error) for `' OR '1'='1`. Note that a `%` typed by the user is still a wildcard: escape it if that matters." },
        { t: 'keypoints', items: [
          'Never connect an app as root; grant only what it needs.',
          'Accounts are user plus host; roles bundle privileges.',
          'Parameterised queries stop SQL injection.',
          'Use a pool; release every borrowed connection.',
          'A transaction needs one connection, with commit, rollback and release.',
          'DECIMAL and BIGINT need care in JavaScript.',
        ] },
      ],
    },
    // ───────────────────────── 14
    {
      id: 'backups-replication-scaling', title: 'Backups, replication, scaling and MySQL vs PostgreSQL', minutes: 25, part: 'Part 4 · MySQL in real applications',
      summary: 'Run MySQL in production: recover from disaster, copy data to replicas, scale, and compare with PostgreSQL.',
      blocks: [
        { t: 'h', text: 'Backups' },
        { t: 'p', text: 'Disks fail, and people run `DELETE` without `WHERE`. A **backup** is a copy you can restore from. A **logical** backup is a file of SQL statements that rebuilds the data. A **physical** backup copies the data files themselves.' },
        { t: 'table', title: 'Backup tools', head: ['Tool', 'Kind', 'Good for'], rows: [
          ['`mysqldump`', 'Logical, single thread', 'Small and medium databases, moving between versions'],
          ['MySQL Shell dump utilities', 'Logical, parallel', 'Larger databases, much faster restore'],
          ['Percona XtraBackup', 'Physical, while running', 'Large databases (free, third party)'],
          ['MySQL Enterprise Backup', 'Physical, while running', 'Paid Oracle edition'],
          ['Cloud snapshots', 'Physical', 'Managed services such as Amazon RDS'],
        ] },
        { t: 'code', lang: 'bash', title: 'dump and restore', code: `mysqldump -u root -p --single-transaction --routines --events \\
  --databases bookshop > bookshop.sql

mysql -u root -p < bookshop.sql`, notes: [
          { line: 1, text: '--single-transaction takes a consistent snapshot of InnoDB tables without blocking writes. Triggers are included by default; procedures and events need the flags' },
          { line: 2, text: '--databases adds CREATE DATABASE and USE, so the file restores on its own' },
          { line: 4, text: 'Restoring is just running the SQL. The < sends the file into the client' },
        ] },
        { t: 'h3', text: 'Point-in-time recovery' },
        { t: 'p', text: 'The **binary log** (binlog) records every change the server makes, in order. It is on by default from 8.0. With last night\'s backup plus the binlog, you can restore and then replay changes up to the moment just before the mistake.' },
        { t: 'diagram', kind: 'flow', title: 'Recovering from a bad DELETE at 14:05', steps: [
          { label: 'Restore 02:00 backup', sub: 'on a separate server', tone: 'violet' },
          { label: 'Replay binlog', sub: 'from the backup position', tone: 'cyan' },
          { label: 'Stop before 14:05', sub: 'mysqlbinlog options', tone: 'amber' },
          { label: 'Copy lost rows back', tone: 'green' },
        ] },
        { t: 'hand', text: "The backup is a photo taken at 02:00. The binlog is the diary of everything that happened after it. To get back to 14:04, you start from the photo and redo the diary entries in order, stopping just before the mistake." },
        { t: 'callout', kind: 'remember', title: 'An untested backup is a hope', text: 'Restore your backup on a spare server regularly and time it. Keep copies on another machine. Know your **RPO** (how much data you may lose) and **RTO** (how long you may be down).' },
        { t: 'h3', text: 'Walkthrough: recovering from the bad DELETE' },
        { t: 'steps', items: [
          { title: 'Stop the damage', text: 'Pause the app or block writes to the affected table, and note the time of the mistake: 14:05.' },
          { title: 'Restore the 02:00 backup', text: 'Restore onto a **spare** server, never over the live one.' },
          { title: 'Replay the binlog', text: 'Use `mysqlbinlog` to apply changes from the position recorded in the backup up to just **before** the `DELETE`.' },
          { title: 'Check', text: 'Count rows and look at a few known records.' },
          { title: 'Copy back', text: 'Export the lost rows and load them into the live server, so orders placed after 14:05 are not thrown away.' }
        ] },
        { t: 'table', title: 'RPO and RTO in numbers', head: ['Setup', 'Data you can lose (RPO)', 'Time to be back (RTO)'], rows: [
          ['Nightly dump only', 'Up to 24 hours', 'Hours for a large dump'],
          ['Nightly backup plus binlogs stored elsewhere', 'Minutes or less', 'Restore time plus replay'],
          ['A replica ready to be promoted', 'Replication lag (does not help against a bad `DELETE`)', 'Minutes']
        ] },
        { t: 'h', text: 'Replication' },
        { t: 'p', text: '**Replication** keeps copies of the data on other servers. One server, the **source**, accepts writes and records them in the binlog. **Replicas** fetch the log and apply the same changes. Older material calls them master and slave; those commands were removed in 8.4.' },
        { t: 'diagram', kind: 'seq', title: 'How a change reaches a replica', actors: ['App', 'Source', 'Replica receiver', 'Replica applier'], messages: [
          { from: 0, to: 1, text: 'COMMIT' },
          { from: 1, to: 1, text: 'write to binlog' },
          { from: 1, to: 0, text: 'OK', dashed: true },
          { from: 1, to: 2, text: 'send binlog events' },
          { from: 2, to: 3, text: 'store in relay log' },
          { from: 3, to: 3, text: 'apply changes' },
        ] },
        { t: 'code', lang: 'sql', title: 'on the replica (8.4 syntax)', code: `CHANGE REPLICATION SOURCE TO
  SOURCE_HOST = 'db1.internal',
  SOURCE_USER = 'repl',
  SOURCE_PASSWORD = 'long-password',
  SOURCE_AUTO_POSITION = 1,
  SOURCE_SSL = 1;
START REPLICA;
SHOW REPLICA STATUS\\G`, notes: [
          { line: 3, text: 'A dedicated account with the REPLICATION SLAVE privilege (the name of the privilege kept the old word)' },
          { line: 5, text: 'Uses GTIDs: a unique id per transaction, so the replica knows what it still needs. Requires GTID mode on both servers' },
          { line: 8, text: 'Check that both replication threads run and look at Seconds_Behind_Source' },
        ] },
        { t: 'p', text: 'This is only the replica side. Each server also needs its own `server_id`, GTID mode must be enabled, and the replica must start from a copy of the source data.' },
        { t: 'table', title: 'Replication modes', head: ['Mode', 'Source waits for', 'Trade-off'], rows: [
          ['Asynchronous (default)', 'Nothing', 'Fast, but a crash can lose the last changes'],
          ['Semi-synchronous (plugin)', 'A replica to confirm it received the change', 'Safer, adds network delay. Falls back to async after a timeout'],
          ['Group Replication (InnoDB Cluster)', 'A majority of the group to accept it', 'Automatic failover, more moving parts'],
        ] },
        { t: 'callout', kind: 'warn', title: 'Replication is not a backup', text: 'A `DROP TABLE` on the source is faithfully repeated on every replica within moments. Keep real backups.' },
        { t: 'quiz', q: 'A user saves their profile and the very next page shows the old data. Reads go to a replica. What is the likely cause?', options: ['The transaction was rolled back', 'Replication lag: the replica has not applied the change yet', 'The primary key changed', 'The replica uses a different collation'], answer: 1, why: 'Replicas apply changes slightly later. Read recently written data from the source, or wait until the replica has caught up.' },
        { t: 'h', text: 'Scaling, in order' },
        { t: 'steps', items: [
          { title: 'Fix queries and indexes', text: 'The cheapest win by far, often a hundredfold on a bad query.' },
          { title: 'Give the server more', text: 'Memory for the buffer pool, faster disks, more CPU. This is **vertical scaling**.' },
          { title: 'Cache hot reads', text: 'Keep frequently requested results in an in-memory store such as Redis, and plan how they expire.' },
          { title: 'Add read replicas', text: 'Spread reads. A proxy (a middleman program) such as ProxySQL or MySQL Router can route them. Writes still go to one source.' },
          { title: 'Partition large tables', text: 'Split one table into pieces by date or range inside one server, so old data can be dropped cheaply. Partitioned InnoDB tables cannot use foreign keys.' },
          { title: 'Shard', text: 'Split data across many servers by a **shard key** such as customer id. Writes scale, but cross-shard joins and transactions become hard. Vitess is a well known system for sharding MySQL.' },
        ] },
        { t: 'diagram', kind: 'graph', title: 'Replicas for reads, shards for writes', nodes: [
          { id: 'app', label: 'App', x: 10, y: 50, tone: 'violet' },
          { id: 'router', label: 'Router', x: 35, y: 50, tone: 'amber' },
          { id: 'src', label: 'Source (writes)', x: 65, y: 20, tone: 'red' },
          { id: 'r1', label: 'Replica 1', x: 90, y: 55, tone: 'green' },
          { id: 'r2', label: 'Replica 2', x: 65, y: 85, tone: 'green' },
        ], edges: [
          { from: 'app', to: 'router', directed: true },
          { from: 'router', to: 'src', label: 'writes', directed: true },
          { from: 'router', to: 'r2', label: 'reads', directed: true },
          { from: 'src', to: 'r1', label: 'binlog', directed: true },
          { from: 'src', to: 'r2', label: 'binlog', directed: true },
        ] },
        { t: 'hand', text: "Replicas are photocopies: more people can read at once, but every change still goes through the one original. Shards are the volumes of an encyclopedia: each holds different data, so writes spread out, but a question that spans volumes becomes hard work." },
        { t: 'h', text: 'MySQL versus PostgreSQL' },
        { t: 'p', text: '**PostgreSQL** is the other major open-source relational database. Both are mature and reliable. The core SQL you learned works on both, but interviewers like to hear the differences.' },
        { t: 'table', title: 'Differences that matter', head: ['Topic', 'MySQL 8.4', 'PostgreSQL'], rows: [
          ['Default isolation', 'REPEATABLE READ', 'READ COMMITTED'],
          ['Table storage', 'Clustered on the primary key', 'Heap: rows stored apart from all indexes'],
          ['Old row versions', 'Undo log, cleaned by purge', 'Kept in the table, cleaned by VACUUM'],
          ['Connections', 'A thread per connection', 'A process per connection, so a pooler is common'],
          ['Quoting names', 'Backticks', 'Double quotes'],
          ['Joining text', '`CONCAT()`', '`||` or `concat()`'],
          ['Auto numbers', '`AUTO_INCREMENT`', '`GENERATED ... AS IDENTITY`'],
          ['Get inserted rows back', '`LAST_INSERT_ID()`', '`RETURNING`'],
          ['Upsert', '`ON DUPLICATE KEY UPDATE`', '`ON CONFLICT ... DO UPDATE`'],
          ['FULL OUTER JOIN', 'No', 'Yes'],
          ['Partial indexes', 'No', 'Yes'],
          ['Materialised views', 'No', 'Yes'],
          ['DDL inside a transaction', 'Commits implicitly', 'Mostly can be rolled back'],
          ['JSON', '`JSON` type', '`jsonb` with rich general indexing'],
          ['Text comparison', 'Case-insensitive by default', 'Case-sensitive by default'],
          ['NULL in ascending sort', 'First', 'Last'],
        ] },
        { t: 'compare', left: { title: 'MySQL is a natural pick when', tone: 'neutral', items: ['Your team and hosting already run it', 'You use software built for it, such as WordPress', 'The workload is many simple reads and writes by key', 'You want well-trodden replication and sharding tools'] }, right: { title: 'PostgreSQL is a natural pick when', tone: 'neutral', items: ['You need complex queries and richer types', 'You rely on extensions such as PostGIS or pgvector', 'You want transactional schema changes', 'You need partial indexes or materialised views'] } },
        { t: 'hand', text: 'In an interview never say one is "better". Say what the workload needs, then pick.' },
        { t: 'quiz', q: 'Which statement about MySQL replication is correct with default settings?', options: ['The source waits for all replicas before confirming a commit', 'Replicas accept writes and send them back to the source', 'The source confirms a commit without waiting for replicas', 'Replication copies data files every night'], answer: 2, why: 'Default replication is asynchronous. Replicas apply binlog events after the source has already confirmed the commit.' },
        { t: 'qa', title: 'Interview corner', items: [
          { q: 'How does MySQL replication work?', a: 'The source writes changes to the binary log. A replica receiver thread copies the events into a relay log and applier threads execute them. It is asynchronous by default.' },
          { q: 'Replication versus sharding?', a: 'Replication copies the same data to several servers, helping reads and availability. Sharding splits different data across servers, helping write volume and size.' },
          { q: 'How do you recover from an accidental DELETE?', a: 'Restore the last backup to a separate server, replay the binary log up to just before the statement, then copy the missing rows back.' },
          { q: 'Main differences between MySQL and PostgreSQL?', a: 'Default isolation (REPEATABLE READ against READ COMMITTED), clustered storage against heap tables, thread against process per connection, transactional DDL and richer index types in PostgreSQL, and several syntax differences such as upsert and RETURNING.' },
          { q: 'InnoDB versus MyISAM?', a: 'InnoDB supports transactions, row locks, foreign keys and crash recovery, and is the default. MyISAM has table locks, no transactions and no foreign keys, and is legacy.' },
        ] },
        { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['Replica falls further behind', 'Large transactions or weak hardware', 'Smaller batches; check `Seconds_Behind_Source`'],
          ['Replica stops with a duplicate key error', 'Someone wrote directly to the replica', 'Set `super_read_only` on replicas'],
          ['Restore is missing procedures', 'Dump taken without `--routines`', 'Add `--routines --events`'],
          ['Backup file is empty or tiny', 'The dump failed and nobody checked', 'Check the exit status and test restores']
        ] },
        { t: 'analogy', title: 'Photocopies, diaries and branches', text: "A backup is yesterday's photocopy of the ledger. The binlog is the diary of every entry since. A replica is a clerk copying each new entry into a second ledger as it happens, including the mistakes. Sharding is opening branches, each with its own ledger for its own customers." },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Dump `bookshop` with the command above, open the `.sql` file and find the `CREATE TABLE` and `INSERT` statements. Then on a **practice** server only, `DROP DATABASE bookshop;` and restore. A correct restore gives `SELECT COUNT(*) FROM order_items;` equal to `8`, if your data is still the original sample." },
        { t: 'keypoints', items: [
          'Take backups with mysqldump or better tools and test restoring them.',
          'Backup plus binlog gives point-in-time recovery.',
          'Replication: source writes binlog, replicas apply it; lag is real.',
          'Replication is not a backup.',
          'Scale in order: queries, hardware, cache, replicas, partitions, shards.',
          'Know the MySQL and PostgreSQL differences by heart.',
        ] },
      ],
    },
    // ───────────────────────── 15
    {
      id: 'interview-queries', title: 'Interview round: classic query problems', minutes: 25, part: 'Part 5 · Interview preparation',
      summary: 'The problems that keep coming back, solved step by step with the traps pointed out.',
      blocks: [
        { t: 'h', text: 'How to answer a query question' },
        { t: 'steps', items: [
          { title: 'Restate the output', text: 'Say what one result row represents: one employee, one department, one streak.' },
          { title: 'Ask about ties and NULLs', text: '"If two people share the top salary, do you want both?" This one question impresses.' },
          { title: 'Build in layers', text: 'Join, filter, group, rank. Name layers with CTEs and check each one.' },
          { title: 'Mention the index', text: 'Finish by saying which index would make it fast on a large table.' },
        ] },
        { t: 'h', text: 'The practice data' },
        { t: 'code', lang: 'sql', title: 'interview.sql', code: `CREATE TABLE departments (
  id   INT PRIMARY KEY,
  name VARCHAR(40) NOT NULL
);
CREATE TABLE employees (
  id            INT PRIMARY KEY,
  name          VARCHAR(40) NOT NULL,
  department_id INT NOT NULL,
  manager_id    INT,
  salary        INT NOT NULL,
  hired_on      DATE NOT NULL,
  FOREIGN KEY (department_id) REFERENCES departments(id),
  FOREIGN KEY (manager_id) REFERENCES employees(id)
);
CREATE TABLE logins (
  user_id    INT NOT NULL,
  login_date DATE NOT NULL
);

INSERT INTO departments VALUES
  (1, 'Engineering'), (2, 'Sales'), (3, 'Support'), (4, 'Legal');

INSERT INTO employees VALUES
  (1, 'Priya',  1, NULL, 220000, '2021-03-01'),
  (2, 'Arjun',  1, 1,    180000, '2022-01-15'),
  (3, 'Sana',   1, 1,    180000, '2022-07-01'),
  (4, 'Imran',  1, 2,    140000, '2023-02-10'),
  (5, 'Leela',  2, 1,    150000, '2021-11-05'),
  (6, 'Dev',    2, 5,    90000,  '2023-06-20'),
  (7, 'Tara',   2, 5,    160000, '2024-01-08'),
  (8, 'Joseph', 3, 1,    80000,  '2022-09-12'),
  (9, 'Nisha',  3, 8,    80000,  '2024-04-01');

INSERT INTO logins VALUES
  (1, '2026-07-01'), (1, '2026-07-02'), (1, '2026-07-03'), (1, '2026-07-06'),
  (2, '2026-07-01'), (2, '2026-07-03'), (2, '2026-07-04'), (3, '2026-07-05');`, notes: [
          { line: 13, text: 'Employees point at other employees: the classic self reference' },
          { line: 21, text: 'Legal has no employees, on purpose' },
          { line: 26, text: 'Arjun and Sana tie, on purpose' },
        ] },
        { t: 'diagram', kind: 'tree', title: 'Who reports to whom', root: { label: 'Priya', sub: '220000', children: [
          { label: 'Arjun', sub: '180000', children: [{ label: 'Imran', sub: '140000' }] },
          { label: 'Sana', sub: '180000' },
          { label: 'Leela', sub: '150000', children: [{ label: 'Dev', sub: '90000' }, { label: 'Tara', sub: '160000' }] },
          { label: 'Joseph', sub: '80000', children: [{ label: 'Nisha', sub: '80000' }] },
        ] } },
        { t: 'h', text: '1. Second highest salary' },
        { t: 'codetabs', tabs: [
          { label: 'Subquery', lang: 'sql', code: `SELECT MAX(salary) AS second_highest
FROM employees
WHERE salary < (SELECT MAX(salary) FROM employees);
-- 180000`, notes: [{ line: 3, text: 'The largest value below the largest. Returns NULL if there is no second value' }] },
          { label: 'Nth highest', lang: 'sql', code: `SELECT DISTINCT salary
FROM (
  SELECT salary,
         DENSE_RANK() OVER (ORDER BY salary DESC) AS r
  FROM employees
) AS ranked
WHERE r = 2;
-- 180000`, notes: [{ line: 4, text: 'DENSE_RANK has no gaps, so r = N is the Nth distinct salary' }] },
          { label: 'LIMIT', lang: 'sql', code: `SELECT DISTINCT salary
FROM employees
ORDER BY salary DESC
LIMIT 1 OFFSET 1;
-- 180000`, notes: [{ line: 1, text: 'Without DISTINCT a tie at the top would give the top value again' }] },
        ] },
        { t: 'hand', text: "\"Second highest salary\" means the second highest *number*, not the second person in the list. Arjun and Sana share 180000, so it counts once. That is why you see `DISTINCT`, `DENSE_RANK` or \"less than the maximum\"." },
        { t: 'h', text: '2. Top two earners in each department' },
        { t: 'code', lang: 'sql', title: 'top N per group', code: `WITH ranked AS (
  SELECT d.name AS department, e.name, e.salary,
         DENSE_RANK() OVER (PARTITION BY e.department_id
                            ORDER BY e.salary DESC) AS rnk
  FROM employees e
  JOIN departments d ON d.id = e.department_id
)
SELECT department, name, salary, rnk
FROM ranked
WHERE rnk <= 2
ORDER BY department, rnk, name;`, notes: [
          { line: 3, text: 'Restart the ranking for every department' },
          { line: 10, text: 'The filter must be outside: window functions are computed after WHERE' },
        ], output: `+-------------+--------+--------+-----+
| department  | name   | salary | rnk |
+-------------+--------+--------+-----+
| Engineering | Priya  | 220000 |   1 |
| Engineering | Arjun  | 180000 |   2 |
| Engineering | Sana   | 180000 |   2 |
| Sales       | Tara   | 160000 |   1 |
| Sales       | Leela  | 150000 |   2 |
| Support     | Joseph |  80000 |   1 |
| Support     | Nisha  |  80000 |   1 |
+-------------+--------+--------+-----+` },
        { t: 'quiz', q: 'You must return every employee whose salary is among the two highest distinct values in their department, ties included. Which function fits?', options: ['ROW_NUMBER', 'RANK', 'DENSE_RANK', 'NTILE'], answer: 2, why: 'DENSE_RANK counts distinct values without gaps. RANK skips numbers after a tie, and ROW_NUMBER would drop tied people.' },
        { t: 'h', text: '3. Earning more than the manager, and empty departments' },
        { t: 'code', lang: 'sql', title: 'self join', code: `SELECT e.name AS employee, e.salary,
       m.name AS manager,  m.salary AS manager_salary
FROM employees e
JOIN employees m ON m.id = e.manager_id
WHERE e.salary > m.salary;`, notes: [
          { line: 4, text: 'm is the same table seen as "managers"' },
        ], output: `+----------+--------+---------+----------------+
| employee | salary | manager | manager_salary |
+----------+--------+---------+----------------+
| Tara     | 160000 | Leela   |         150000 |
+----------+--------+---------+----------------+` },
        { t: 'code', lang: 'sql', title: 'headcount including zero', code: `SELECT d.name, COUNT(e.id) AS people
FROM departments d
LEFT JOIN employees e ON e.department_id = d.id
GROUP BY d.id, d.name
ORDER BY d.id;`, notes: [
          { line: 1, text: 'COUNT(e.id), not COUNT(*): the NULL row for Legal must count as zero' },
        ], output: `+-------------+--------+
| name        | people |
+-------------+--------+
| Engineering |      4 |
| Sales       |      3 |
| Support     |      2 |
| Legal       |      0 |
+-------------+--------+` },
        { t: 'h', text: '4. Above the department average' },
        { t: 'code', lang: 'sql', title: 'window average', code: `WITH x AS (
  SELECT name, department_id, salary,
         AVG(salary) OVER (PARTITION BY department_id) AS dept_avg
  FROM employees
)
SELECT name, department_id, salary
FROM x
WHERE salary > dept_avg
ORDER BY department_id, salary DESC;`, notes: [
          { line: 3, text: 'One pass over the table, instead of a correlated subquery per row' },
        ], output: `+-------+---------------+--------+
| name  | department_id | salary |
+-------+---------------+--------+
| Priya |             1 | 220000 |
| Tara  |             2 | 160000 |
| Leela |             2 | 150000 |
+-------+---------------+--------+` },
        { t: 'h', text: '5. Find and remove duplicates' },
        { t: 'code', lang: 'sql', title: 'duplicates on a practice table', code: `CREATE TABLE signups (
  id    INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(120) NOT NULL
);
INSERT INTO signups (email) VALUES
  ('a@example.com'), ('b@example.com'), ('a@example.com'), ('a@example.com');

SELECT email, COUNT(*) AS copies
FROM signups
GROUP BY email
HAVING COUNT(*) > 1;

DELETE s1
FROM signups s1
JOIN signups s2 ON s1.email = s2.email AND s1.id > s2.id;

ALTER TABLE signups ADD UNIQUE (email);`, notes: [
          { line: 11, text: 'Finds a@example.com with 3 copies' },
          { line: 13, text: 'MySQL multi-table delete: name the alias whose rows should go' },
          { line: 15, text: 'Every row that has an older twin is removed, so the lowest id survives (ids 1 and 2 remain)' },
          { line: 17, text: 'Fix the cause, so it cannot happen again' },
        ] },
        { t: 'h', text: '6. Consecutive login days' },
        { t: 'p', text: 'This is a **gaps and islands** problem. Number each user\'s dates in order. Within an unbroken run, the date and the number both rise by one, so **date minus number** stays the same. That constant labels the island.' },
        { t: 'diagram', kind: 'cells', title: 'User 1: date minus row number', caption: 'The first three share a result, so they form one streak. The jump to 07-06 starts a new one.', rows: [
          { label: 'date', cells: ['07-01', '07-02', '07-03', '07-06'] },
          { label: 'row number', cells: [1, 2, 3, 4] },
          { label: 'difference', cells: ['06-30', '06-30', '06-30', '07-02'], highlight: [0, 1, 2] },
        ] },
        { t: 'hand', text: "Watch two counters side by side: the date and the row number. On consecutive days both climb by one, so the gap between them stays put. Skip a day and the date jumps ahead, the difference changes, and a new island begins." },
        { t: 'code', lang: 'sql', title: 'streaks of two days or more', code: `WITH days AS (
  SELECT DISTINCT user_id, login_date FROM logins
),
numbered AS (
  SELECT user_id, login_date,
         DATE_SUB(login_date, INTERVAL ROW_NUMBER()
           OVER (PARTITION BY user_id ORDER BY login_date) DAY) AS grp
  FROM days
)
SELECT user_id,
       MIN(login_date) AS start_date,
       MAX(login_date) AS end_date,
       COUNT(*)        AS days
FROM numbered
GROUP BY user_id, grp
HAVING COUNT(*) >= 2
ORDER BY user_id, start_date;`, notes: [
          { line: 2, text: 'Two logins on one day must count once' },
          { line: 7, text: 'Subtract the row number, in days, from the date' },
          { line: 15, text: 'Each distinct grp value is one unbroken run' },
        ], output: `+---------+------------+------------+------+
| user_id | start_date | end_date   | days |
+---------+------------+------------+------+
|       1 | 2026-07-01 | 2026-07-03 |    3 |
|       2 | 2026-07-03 | 2026-07-04 |    2 |
+---------+------------+------------+------+` },
        { t: 'h', text: '7. Pivot rows into columns, and the median' },
        { t: 'code', lang: 'sql', title: 'conditional aggregation (bookshop orders)', code: `SELECT customer_id,
       SUM(status = 'delivered') AS delivered,
       SUM(status = 'shipped')   AS shipped,
       SUM(status NOT IN ('delivered', 'shipped')) AS other
FROM orders
GROUP BY customer_id
ORDER BY customer_id;`, notes: [
          { line: 2, text: 'MySQL has no PIVOT keyword. Each column is its own conditional sum' },
        ], output: `+-------------+-----------+---------+-------+
| customer_id | delivered | shipped | other |
+-------------+-----------+---------+-------+
|           1 |         1 |       1 |     0 |
|           2 |         1 |       0 |     0 |
|           3 |         0 |       0 |     1 |
|           4 |         0 |       0 |     1 |
+-------------+-----------+---------+-------+` },
        { t: 'code', lang: 'sql', title: 'median salary', code: `WITH r AS (
  SELECT salary,
         ROW_NUMBER() OVER (ORDER BY salary) AS rn,
         COUNT(*) OVER () AS n
  FROM employees
)
SELECT AVG(salary) AS median
FROM r
WHERE rn IN ((n + 1) DIV 2, (n + 2) DIV 2);
-- 150000.0000`, notes: [
          { line: 4, text: 'OVER () means the whole result: every row knows the total count' },
          { line: 9, text: 'Odd count: both expressions give the middle row. Even count: the two middle rows' },
        ] },
        { t: 'h3', text: 'Walkthrough: ranking Engineering and Sales by hand' },
        { t: 'table', title: 'DENSE_RANK restarts in each department', head: ['department', 'name', 'salary', 'rnk', 'kept by rnk <= 2?'], rows: [
          ['Engineering', 'Priya', '220000', '1', 'yes'],
          ['Engineering', 'Arjun', '180000', '2', 'yes'],
          ['Engineering', 'Sana', '180000', '2', 'yes'],
          ['Engineering', 'Imran', '140000', '3', 'no'],
          ['Sales', 'Tara', '160000', '1', 'yes'],
          ['Sales', 'Leela', '150000', '2', 'yes'],
          ['Sales', 'Dev', '90000', '3', 'no']
        ] },
        { t: 'table', title: 'signups before and after the duplicate delete', head: ['id', 'email', 'after DELETE'], rows: [
          ['1', 'a@example.com', 'kept (lowest id)'],
          ['2', 'b@example.com', 'kept'],
          ['3', 'a@example.com', 'deleted'],
          ['4', 'a@example.com', 'deleted']
        ] },
        { t: 'table', title: 'Mistakes interviewers watch for', head: ['Mistake', 'What goes wrong', 'Fix'], rows: [
          ['`LIMIT 1 OFFSET 1` without `DISTINCT`', 'A tie for first place is returned as "second"', 'Use `DISTINCT` or `DENSE_RANK`'],
          ['`COUNT(*)` after a `LEFT JOIN`', 'Empty departments show 1', '`COUNT(e.id)`'],
          ['`NOT IN` with a nullable column', 'No rows at all', '`NOT EXISTS`'],
          ['Window function in `WHERE`', 'Error', 'Filter in an outer query']
        ] },
        { t: 'analogy', title: 'A cook who knows the base recipes', text: "A good cook does not memorise a thousand dishes. They know a few bases and adapt them. Query rounds are the same: ranking, anti-join, self join, group and filter, gaps and islands. Name the base first, then add the details of the question." },
        { t: 'h', text: 'Pattern cheat-sheet' },
        { t: 'table', title: 'Question to technique', head: ['When you hear', 'Reach for'], rows: [
          ['"Nth highest"', '`DENSE_RANK`, or DISTINCT with LIMIT and OFFSET'],
          ['"Top N in each"', 'Window function with PARTITION BY, filter outside'],
          ['"Never", "without", "missing"', '`NOT EXISTS` or LEFT JOIN with IS NULL'],
          ['"Including those with zero"', 'LEFT JOIN and `COUNT(child.id)`'],
          ['"Compared with their manager / previous row"', 'Self join, or `LAG`'],
          ['"Running" or "cumulative"', '`SUM() OVER (ORDER BY ...)`'],
          ['"Consecutive"', 'Gaps and islands'],
          ['"Duplicates"', '`GROUP BY ... HAVING COUNT(*) > 1`'],
          ['"Rows into columns"', '`SUM(condition)` or `SUM(CASE ...)`'],
        ] },
        { t: 'callout', kind: 'interview', title: 'Think aloud', text: 'Interviewers grade your reasoning as much as the final query. State your assumption about ties, write the simple version, then improve it.' },
        { t: 'hand', text: 'Practise these on a blank screen until you can write them without peeking. Reading a solution feels like knowing it. It is not.' },
        { t: 'quiz', q: 'You list each department with its headcount using a LEFT JOIN. Which expression shows 0 for a department with no employees?', options: ['COUNT(*)', 'COUNT(employees.id)', 'SUM(1)', 'COUNT(departments.id)'], answer: 1, why: 'The unmatched department still produces one row with NULL employee columns. Only counting an employee column skips it.' },
        { t: 'qa', title: 'Rapid-fire theory round', items: [
          { q: 'What is the difference between UNION and UNION ALL?', a: 'UNION removes duplicate rows, which costs extra work. UNION ALL keeps every row and is faster.' },
          { q: 'What are DDL, DML, DCL and TCL?', a: 'DDL defines structure (CREATE, ALTER, DROP). DML works with data (INSERT, UPDATE, DELETE; SELECT is often listed here or as DQL). DCL controls permissions (GRANT, REVOKE). TCL controls transactions (COMMIT, ROLLBACK, SAVEPOINT).' },
          { q: 'What is the difference between DELETE, TRUNCATE and DROP?', a: 'DELETE removes chosen rows and can be rolled back. TRUNCATE empties the table, resets AUTO_INCREMENT and commits implicitly. DROP removes the table itself.' },
          { q: 'What is the logical execution order of a SELECT?', a: 'FROM and JOIN, WHERE, GROUP BY, HAVING, window functions, SELECT, DISTINCT, ORDER BY, LIMIT.' },
          { q: 'How would you design a "like" feature so one user can like a post only once?', a: 'A `post_likes(user_id, post_id, created_at)` table with primary key `(post_id, user_id)` and foreign keys. The key enforces the rule even under concurrent clicks. Add an index on `user_id` to list what a user liked, and cache the count if it is read heavily.' },
          { q: 'How do you find customers who bought every book in a category?', a: 'Group their purchases of that category by customer and keep groups where `COUNT(DISTINCT book_id)` equals the number of books in the category.' },
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Using `employees`, find each manager's name and number of direct reports, most first, then by name. A correct result: Priya 4, Leela 2, Arjun 1, Joseph 1." },
        { t: 'keypoints', items: [
          'Clarify what one result row means, and how ties should behave.',
          'DENSE_RANK solves Nth highest and top N with ties.',
          'LEFT JOIN plus COUNT of the child column handles zero cases.',
          'Gaps and islands: date minus row number.',
          'Delete duplicates with a self join, then add a UNIQUE constraint.',
          'Finish answers by naming the helpful index.',
        ] },
      ],
    },
  ],
};
