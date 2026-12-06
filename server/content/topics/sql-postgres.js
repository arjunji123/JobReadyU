export default {
  id: 'sql-postgres', title: 'SQL & PostgreSQL', icon: '🐘', color: '#818cf8', desc: 'Queries, joins, indexes, transactions — real Postgres.', level: 'Beginner',
  lectures: [
    // ───────────────────────── 1
    {
      id: 'relational-model-setup', title: 'Relational model & Postgres setup', minutes: 16, part: 'Part 1 · Foundations',
      summary: 'Tables, rows, keys, and your first session in psql — the mental model everything else sits on.',
      blocks: [
        { t: 'h', text: 'Why relational databases still run the world' },
        { t: 'p', text: 'Almost every app you use — UPI, IRCTC, Swiggy, your college portal — keeps its important data in a **relational database**. Data lives in **tables**, tables are linked by **keys**, and you talk to them in **SQL**. The idea is from 1970 (E. F. Codd) and it has survived because it solves a hard problem: keeping data *correct* while many people change it at once.' },
        { t: 'p', text: '**PostgreSQL** (say "post-gres-Q-L", everyone just says Postgres) is the open-source relational database most startups and many big companies pick today. It is strict, standards-friendly, and has features other databases charge for: JSONB, full-text search, window functions, extensions like PostGIS and pgvector.' },
        { t: 'analogy', title: 'Real life me aise samjho', text: 'Ek table ek Excel sheet jaisi hai, par rules ke saath. Har column ka fixed type hota hai (number me "abc" nahi ja sakta), har row unique pehchani jaati hai (roll number), aur ek sheet doosri sheet ko roll number se point karti hai. Excel me koi bhi kuch bhi type kar deta hai — database aisa hone nahi deta.' },
        { t: 'h', text: 'The vocabulary you must own' },
        { t: 'table', title: 'Relational terms, formal vs everyday', head: ['Everyday word', 'Formal word', 'Meaning'], rows: [
          ['Table', 'Relation', 'A set of rows that all have the same columns'],
          ['Row', 'Tuple / record', 'One entity — one student, one order'],
          ['Column', 'Attribute / field', 'One property with a fixed data type'],
          ['Primary key (PK)', 'Candidate key chosen to identify rows', 'Unique + NOT NULL. Names a row forever'],
          ['Foreign key (FK)', 'Reference', 'A column whose value must exist as a PK in another table'],
          ['Schema', 'Namespace', 'A folder of tables inside a database (default: `public`)'],
        ] },
        { t: 'diagram', kind: 'graph', title: 'Our sample database (used in every lecture)', caption: 'students and courses are many-to-many, so enrollments sits in the middle holding two foreign keys.', nodes: [
          { id: 's', label: 'students', x: 12, y: 50, tone: 'violet' },
          { id: 'e', label: 'enrollments', x: 50, y: 50, tone: 'amber' },
          { id: 'c', label: 'courses', x: 88, y: 50, tone: 'green' },
          { id: 'i', label: 'instructors', x: 88, y: 12, tone: 'cyan' },
        ], edges: [{ from: 'e', to: 's', label: 'student_id', directed: true }, { from: 'e', to: 'c', label: 'course_id', directed: true }, { from: 'c', to: 'i', label: 'instructor_id', directed: true }] },
        { t: 'hand', text: 'Yeh 4 tables poore course me aayenge. Ek baar dimaag me baitha lo — joins, indexes, transactions sab isi pe chalenge.', tone: 'violet' },
        { t: 'h', text: 'How Postgres is organised' },
        { t: 'p', text: 'A Postgres **server** (cluster) hosts many **databases**. Each database has **schemas**, each schema has **tables**, **views**, **indexes**, **functions**. A **role** is a user or group. Your app connects to *one* database as *one* role.' },
        { t: 'diagram', kind: 'layers', title: 'Postgres object hierarchy', layers: [
          { label: 'Cluster (one running server)', sub: 'port 5432 · many databases · many roles', tone: 'violet' },
          { label: 'Database', sub: 'jobreadyu, postgres, template1 …', tone: 'cyan' },
          { label: 'Schema', sub: 'public (default), analytics, auth …', tone: 'pink' },
          { label: 'Objects', sub: 'tables · views · indexes · sequences · functions', tone: 'green' },
        ] },
        { t: 'h', text: 'Installing and getting a prompt' },
        { t: 'p', text: 'Easiest paths: **Docker** (one command, no installation mess), the installer from postgresql.org, `brew install postgresql@17` on macOS, or a free cloud database like **Neon** (we cover it in lecture 12). Docker version:' },
        { t: 'code', lang: 'bash', title: 'terminal', code: `docker run --name pg -e POSTGRES_PASSWORD=secret -p 5432:5432 -d postgres:17
docker exec -it pg psql -U postgres
# or from your own machine, using a connection URL:
psql "postgresql://postgres:secret@localhost:5432/postgres"`, notes: [
          { line: 1, text: 'POSTGRES_PASSWORD is mandatory; -p maps the container port to your machine' },
          { line: 2, text: 'psql is the official command-line client — learn it, it is fast' },
          { line: 4, text: 'URL form: user:password@host:port/database. Same format your Node app will use' },
        ] },
        { t: 'h', text: 'psql survival kit' },
        { t: 'p', text: 'Two kinds of commands in psql. **SQL** statements end with a semicolon. **Meta-commands** start with a backslash, are psql-only, and need no semicolon.' },
        { t: 'table', title: 'psql meta-commands worth memorising', head: ['Command', 'Does'], rows: [
          ['`\\l`', 'List databases'],
          ['`\\c jobreadyu`', 'Connect to a database'],
          ['`\\dt`', 'List tables in current schema'],
          ['`\\d students`', 'Describe a table: columns, types, indexes, FKs'],
          ['`\\d+ students`', 'Same with extra detail (size, storage)'],
          ['`\\du`', 'List roles'],
          ['`\\x`', 'Toggle expanded (vertical) output — great for wide rows'],
          ['`\\timing`', 'Show how long each query took'],
          ['`\\i file.sql`', 'Run a SQL file'],
          ['`\\q`', 'Quit'],
        ] },
        { t: 'code', lang: 'sql', title: 'first session', code: `CREATE DATABASE jobreadyu;
\\c jobreadyu
SELECT version();
SELECT now(), current_user, current_database();
SELECT 2 + 3 AS five, 'Hello ' || 'Postgres' AS greeting;`, notes: [
          { line: 1, text: 'Creates a new database. Names are lowercase by convention' },
          { line: 2, text: 'Meta-command: switch into the new database' },
          { line: 4, text: 'SELECT without FROM works in Postgres — handy as a calculator' },
          { line: 5, text: '|| concatenates strings. AS gives the output column a name' },
        ], output: ` five |    greeting
------+----------------
    5 | Hello Postgres` },
        { t: 'callout', kind: 'tip', title: 'SQL is case-insensitive... mostly', text: 'Keywords (`select`, `SELECT`) are case-insensitive. Unquoted identifiers are **folded to lowercase**, so `Students` and `students` are the same table. Write keywords in UPPERCASE, identifiers in `snake_case` and you will never fight quoting.' },
        { t: 'quiz', q: 'You type `\\dt` in psql. What do you get?', options: ['A list of all databases', 'A list of tables in the current schema', 'The time taken by the last query', 'A description of one table'], answer: 1, why: '`\\dt` = describe tables. `\\l` lists databases, `\\timing` shows durations and `\\d name` describes one table.' },
        { t: 'h', text: 'SQL is declarative' },
        { t: 'p', text: 'In JavaScript you write *how*: loop, filter, push. In SQL you write *what* you want, and the **query planner** picks how — which index, which join order. That is why the same SQL can get faster when the database grows smarter, and why understanding the planner (lecture 9) is a superpower.' },
        { t: 'compare', left: { title: 'Imperative (JS)', tone: 'neutral', lang: 'js', code: `const result = [];
for (const s of students) {
  if (s.city === 'Pune') result.push(s.name);
}` }, right: { title: 'Declarative (SQL)', tone: 'good', lang: 'sql', code: `SELECT name
FROM students
WHERE city = 'Pune';` } },
        { t: 'callout', kind: 'info', title: 'SQL families', text: 'You will hear **DDL** (CREATE/ALTER/DROP — define structure), **DML** (INSERT/UPDATE/DELETE/SELECT — work with data), **DCL** (GRANT/REVOKE — permissions) and **TCL** (BEGIN/COMMIT/ROLLBACK — transactions). Interviewers love this classification.' },
        { t: 'qa', title: 'Interview corner', items: [
          { q: 'What is the difference between a primary key and a unique key?', a: 'Both enforce uniqueness. A table has only **one** primary key and it can never be NULL. A table can have many UNIQUE constraints, and a UNIQUE column can hold NULLs (Postgres allows multiple NULLs because NULL is not equal to NULL).' },
          { q: 'What is a foreign key for?', a: 'It enforces **referential integrity**: a value in `enrollments.student_id` must exist in `students.id`. You cannot enroll a student who does not exist, and (by default) cannot delete a student who still has enrollments.' },
          { q: 'Why Postgres over MySQL?', a: 'Both are fine. Postgres is usually chosen for stricter standards compliance, richer types (JSONB, arrays, ranges), better window/CTE support, extensions (PostGIS, pgvector) and transactional DDL. MySQL has a long history in simple web hosting.' },
        ] },
        { t: 'keypoints', items: [
          'Relational DB = tables + rows + typed columns + keys linking tables.',
          'PK identifies a row; FK points to another table\'s PK and enforces integrity.',
          'Hierarchy: cluster > database > schema > objects. Default schema is `public`.',
          'psql: SQL needs `;`, meta-commands (`\\dt`, `\\d table`, `\\x`) start with a backslash.',
          'SQL is declarative — you state the result, the planner picks the plan.',
          'Our sample schema: students, courses, enrollments, instructors.',
        ] },
      ],
    },
    // ───────────────────────── 2
    {
      id: 'types-ddl-constraints', title: 'Data types, DDL & constraints', minutes: 18, part: 'Part 1 · Foundations',
      summary: 'Build the sample schema properly — right types, identity columns, and constraints that make bad data impossible.',
      blocks: [
        { t: 'h', text: 'Choosing data types — it matters more than you think' },
        { t: 'p', text: 'The type decides storage size, allowed values, sort order and which operators work. Picking well early saves painful migrations later.' },
        { t: 'table', title: 'The types you will actually use', head: ['Need', 'Use', 'Notes'], rows: [
          ['Whole numbers', '`integer` (4 B), `bigint` (8 B), `smallint`', 'Use `bigint` for IDs that may exceed 2.1 billion'],
          ['Money / exact decimals', '`numeric(10,2)`', 'Exact. Never use `float` for money — 0.1 + 0.2 ≠ 0.3'],
          ['Approximate decimals', '`double precision`, `real`', 'Scientific data, ratings averages'],
          ['Short/long text', '`text` (or `varchar(n)`)', 'In Postgres `text` is as fast as `varchar`. Use `varchar(n)` only if a hard limit is a business rule'],
          ['True/false', '`boolean`', 'Accepts true/false/NULL'],
          ['Date only', '`date`', '2026-12-06'],
          ['Timestamps', '`timestamptz`', 'Always prefer over `timestamp` — stores UTC, shows in session time zone'],
          ['Unique IDs', '`uuid`', 'Good for distributed or public IDs. Postgres 18 adds native `uuidv7()`'],
          ['Flexible JSON', '`jsonb`', 'Binary, indexable (lecture 11)'],
          ['Lists', '`text[]`, `int[]`', 'Arrays are first-class — use sparingly'],
          ['Fixed choices', '`enum` or text + CHECK', 'CHECK is easier to change than an enum'],
        ] },
        { t: 'callout', kind: 'mistake', title: 'The float-for-money bug', text: 'Run `SELECT 0.1::float8 + 0.2::float8;` and you get `0.30000000000000004`. Prices, fees, balances — always `numeric` or integer paise.' },
        { t: 'hand', text: 'Timestamps: hamesha `timestamptz`. Bina timezone wala timestamp ek din tumhe raat 2 baje bug dega, jab server UTC pe ho aur user IST me.', tone: 'amber' },
        { t: 'h', text: 'CREATE TABLE — building the sample schema' },
        { t: 'code', lang: 'sql', title: 'schema.sql', code: `CREATE TABLE instructors (
  id    integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name  text NOT NULL,
  email text NOT NULL UNIQUE
);

CREATE TABLE students (
  id        integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name      text        NOT NULL,
  email     text        NOT NULL UNIQUE,
  city      text,
  joined_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE courses (
  id            integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  title         text         NOT NULL,
  fee           numeric(8,2) NOT NULL CHECK (fee >= 0),
  instructor_id integer REFERENCES instructors(id) ON DELETE SET NULL
);

CREATE TABLE enrollments (
  student_id  integer NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  course_id   integer NOT NULL REFERENCES courses(id),
  enrolled_at timestamptz NOT NULL DEFAULT now(),
  score       integer CHECK (score BETWEEN 0 AND 100),
  PRIMARY KEY (student_id, course_id)
);`, notes: [
          { line: 2, text: 'Identity column: auto-numbering, the modern replacement for serial. ALWAYS stops you from inserting your own value by accident' },
          { line: 4, text: 'UNIQUE creates an index behind the scenes to enforce it' },
          { line: 12, text: 'DEFAULT now() — filled in when you do not supply a value' },
          { line: 18, text: 'CHECK rejects any row where the condition is false' },
          { line: 19, text: 'FK with ON DELETE SET NULL: delete an instructor and the course keeps living, instructor_id becomes NULL' },
          { line: 23, text: 'CASCADE: deleting a student silently deletes their enrollments too' },
          { line: 27, text: 'Composite primary key: the same student cannot enroll in the same course twice' },
        ] },
        { t: 'h', text: 'Constraints — your last line of defence' },
        { t: 'p', text: 'Your Node code *will* have bugs; validation in the frontend can be bypassed with curl. Constraints live in the database, so **no code path** can break them. Think of them as unit tests that run on every write.' },
        { t: 'table', title: 'Constraint cheat-sheet', head: ['Constraint', 'Guarantees', 'Example'], rows: [
          ['`NOT NULL`', 'A value must be present', '`name text NOT NULL`'],
          ['`UNIQUE`', 'No two rows share the value(s)', '`email text UNIQUE`'],
          ['`PRIMARY KEY`', 'UNIQUE + NOT NULL, one per table', '`PRIMARY KEY (student_id, course_id)`'],
          ['`FOREIGN KEY`', 'Value exists in the referenced table', '`REFERENCES students(id)`'],
          ['`CHECK`', 'A boolean rule holds for every row', '`CHECK (fee >= 0)`'],
          ['`DEFAULT`', 'Fallback value (not a constraint, but related)', '`DEFAULT now()`'],
          ['`EXCLUDE`', 'No two rows "overlap" (advanced)', 'No double-booked rooms'],
        ] },
        { t: 'diagram', kind: 'flow', title: 'What happens on INSERT INTO enrollments …', steps: [
          { label: 'Fill defaults', sub: 'enrolled_at = now()', tone: 'cyan' },
          { label: 'NOT NULL / CHECK', sub: 'score 0–100?', tone: 'amber' },
          { label: 'Foreign keys', sub: 'student & course exist?', tone: 'pink' },
          { label: 'PK / UNIQUE', sub: 'already enrolled?', tone: 'violet' },
          { label: 'Row stored', tone: 'green' },
        ], edges: ['', 'pass', 'pass', 'pass'] },
        { t: 'quiz', q: 'You delete a student who has 3 rows in `enrollments` (FK declared `ON DELETE CASCADE`). What happens?', options: ['Error: row is still referenced', 'Student and the 3 enrollment rows are deleted', 'Only the student is deleted; enrollments keep a dangling id', 'student_id in enrollments becomes NULL'], answer: 1, why: 'CASCADE propagates the delete. Without it (default NO ACTION) you would get an error; SET NULL would null the column (impossible here as it is NOT NULL).' },
        { t: 'h', text: 'ALTER and DROP' },
        { t: 'code', lang: 'sql', title: 'changing a live schema', code: `ALTER TABLE students ADD COLUMN phone text;
ALTER TABLE students ALTER COLUMN city SET DEFAULT 'Unknown';
ALTER TABLE students RENAME COLUMN phone TO mobile;
ALTER TABLE courses ADD CONSTRAINT fee_sane CHECK (fee < 100000);
ALTER TABLE students DROP COLUMN mobile;

DROP TABLE IF EXISTS temp_import;
TRUNCATE enrollments;           -- fast empty, keeps structure
-- DROP TABLE courses CASCADE;  -- would also drop dependent FKs/views`, notes: [
          { line: 1, text: 'Adding a nullable column is instant in Postgres (no table rewrite)' },
          { line: 4, text: 'Name your constraints so error messages are readable' },
          { line: 8, text: 'TRUNCATE is far faster than DELETE for emptying — but cannot be filtered by WHERE' },
          { line: 9, text: 'CASCADE on DROP is dangerous — it removes things you forgot depended on the table' },
        ] },
        { t: 'callout', kind: 'tip', title: 'Postgres has transactional DDL', text: 'Wrap schema changes in `BEGIN; ... COMMIT;` — if the 5th statement fails, all earlier ones roll back. MySQL cannot do this. It makes migrations much safer.' },
        { t: 'h', text: 'Sequences, serial and identity' },
        { t: 'p', text: 'Old tutorials show `id serial PRIMARY KEY`. It still works, but **identity columns** (`GENERATED ... AS IDENTITY`, SQL standard) are the modern choice. Under the hood both use a **sequence**, an independent counter. Sequences are *not* rolled back — a failed insert burns a number, so gaps in IDs are normal. Never rely on IDs being gapless.' },
        { t: 'codetabs', tabs: [
          { label: 'Identity (modern)', lang: 'sql', code: `id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY` },
          { label: 'serial (legacy)', lang: 'sql', code: `id serial PRIMARY KEY` },
          { label: 'UUID', lang: 'sql', code: `id uuid PRIMARY KEY DEFAULT gen_random_uuid()` },
        ] },
        { t: 'callout', kind: 'interview', title: 'Natural vs surrogate keys', text: 'A **natural key** is real data (email, Aadhaar). A **surrogate key** is a meaningless generated id. Surrogates win in practice because real-world "unique" values change (people change emails). Keep UNIQUE on the natural value *and* use a surrogate PK.' },
        { t: 'qa', title: 'Interview corner', items: [
          { q: 'varchar(255) vs text in Postgres?', a: 'No performance difference. `text` has no length limit; `varchar(n)` adds a length check. Use `text` plus a `CHECK` if you need a limit.' },
          { q: 'Why timestamptz over timestamp?', a: '`timestamptz` stores an absolute instant (UTC internally) and converts to the session time zone on display. `timestamp` stores a wall-clock reading with no zone, which becomes ambiguous the moment two servers/users are in different zones.' },
          { q: 'Can a table have multiple foreign keys? Can a FK be NULL?', a: 'Yes to both. A NULL FK means "no relationship" (e.g. a course with no instructor yet). Add NOT NULL if the relationship is mandatory.' },
        ] },
        { t: 'keypoints', items: [
          'Use `numeric` for money, `timestamptz` for time, `text` for strings, `bigint`/identity/uuid for ids.',
          'Constraints (NOT NULL, UNIQUE, PK, FK, CHECK) make bad data impossible, whatever the app does.',
          'Foreign key actions: NO ACTION (default), CASCADE, SET NULL, SET DEFAULT, RESTRICT.',
          'Composite PK `(student_id, course_id)` models many-to-many join tables.',
          'DDL is transactional in Postgres — wrap migrations in BEGIN/COMMIT.',
          'Sequence gaps are normal; do not depend on gapless ids.',
        ] },
      ],
    },
    // ───────────────────────── 3
    {
      id: 'crud-filtering', title: 'CRUD, filtering & sorting', minutes: 20, part: 'Part 2 · Querying',
      summary: 'INSERT, SELECT, UPDATE, DELETE, WHERE, NULL logic, LIKE, ORDER BY, LIMIT — plus UPSERT and RETURNING.',
      blocks: [
        { t: 'h', text: 'Seed data we will query for the rest of the course' },
        { t: 'code', lang: 'sql', title: 'seed.sql', code: `INSERT INTO instructors (name, email) VALUES
  ('Neha Verma', 'neha@jru.dev'),
  ('Sandeep Rao', 'sandeep@jru.dev');

INSERT INTO students (name, email, city) VALUES
  ('Aarav',  'aarav@mail.com',  'Pune'),
  ('Diya',   'diya@mail.com',   'Delhi'),
  ('Kabir',  'kabir@mail.com',  'Pune'),
  ('Meera',  'meera@mail.com',  'Mumbai'),
  ('Rohan',  'rohan@mail.com',  NULL);

INSERT INTO courses (title, fee, instructor_id) VALUES
  ('SQL Basics', 999,  1),
  ('Node.js',    1499, 2),
  ('React',      1299, 2),
  ('DSA',        1999, NULL);

INSERT INTO enrollments (student_id, course_id, score) VALUES
  (1, 1, 85), (1, 2, 72),
  (2, 1, 91), (2, 3, 88),
  (3, 1, 85),
  (4, 2, 95);`, notes: [
          { line: 1, text: 'Multi-row INSERT: one round trip, much faster than separate statements' },
          { line: 5, text: 'We list columns explicitly — id and joined_at fill themselves' },
          { line: 10, text: 'Rohan has no city: NULL means "unknown", not empty string' },
          { line: 16, text: 'DSA has no instructor, and nobody is enrolled in it — perfect for join demos later' },
        ] },
        { t: 'diagram', kind: 'cells', title: 'What the data looks like (enrollments)', caption: 'Rohan (5) has no enrollments; DSA (4) has no students. Remember this for JOINs.', rows: [
          { label: 'student_id', cells: [1, 1, 2, 2, 3, 4] },
          { label: 'course_id', cells: [1, 2, 1, 3, 1, 2] },
          { label: 'score', cells: [85, 72, 91, 88, 85, 95], highlight: [2, 5] },
        ] },
        { t: 'h', text: 'SELECT — the workhorse' },
        { t: 'code', lang: 'sql', title: 'basic reads', code: `SELECT * FROM students;                       -- every column (avoid in app code)
SELECT name, city FROM students;              -- just what you need
SELECT name AS student, fee * 1.18 AS fee_with_gst
FROM courses;                                 -- expressions + aliases
SELECT DISTINCT city FROM students;           -- unique values (NULL shows once)`, notes: [
          { line: 1, text: 'SELECT * is fine in psql, but in code it breaks when columns are added and wastes bandwidth' },
          { line: 3, text: 'You can compute in SELECT. AS renames the output column' },
          { line: 5, text: 'DISTINCT removes duplicate result rows' },
        ] },
        { t: 'h', text: 'Logical order of execution' },
        { t: 'p', text: 'You *write* SELECT first, but the database does not *run* it first. Knowing the real order explains 90% of "why can\'t I use my alias in WHERE?" questions.' },
        { t: 'diagram', kind: 'flow', title: 'Logical processing order of a SELECT', steps: [
          { label: 'FROM / JOIN', sub: 'pick tables', tone: 'violet' },
          { label: 'WHERE', sub: 'filter rows', tone: 'cyan' },
          { label: 'GROUP BY', sub: 'form groups', tone: 'pink' },
          { label: 'HAVING', sub: 'filter groups', tone: 'amber' },
          { label: 'SELECT', sub: 'compute columns', tone: 'green' },
          { label: 'ORDER BY', sub: 'sort', tone: 'violet' },
          { label: 'LIMIT', sub: 'cut', tone: 'cyan' },
        ] },
        { t: 'hand', text: 'WHERE SELECT se pehle chalta hai, isliye WHERE me SELECT wala alias nahi chalega. ORDER BY baad me chalta hai, wahan alias chalta hai.', tone: 'amber' },
        { t: 'h', text: 'WHERE — filtering rows' },
        { t: 'table', title: 'Operators you will use daily', head: ['Operator', 'Example', 'Meaning'], rows: [
          ['`= <> != < <= > >=`', '`fee >= 1300`', 'Comparison (`<>` and `!=` both mean not equal)'],
          ['`AND OR NOT`', '`city = \'Pune\' AND score > 80`', 'Combine conditions. AND binds tighter than OR — use parentheses'],
          ['`BETWEEN a AND b`', '`score BETWEEN 80 AND 90`', 'Inclusive on both ends'],
          ['`IN (...)`', '`city IN (\'Pune\',\'Delhi\')`', 'Matches any value in the list'],
          ['`LIKE` / `ILIKE`', '`name ILIKE \'a%\'`', '`%` any chars, `_` one char. ILIKE ignores case (Postgres only)'],
          ['`IS NULL`', '`city IS NULL`', 'The ONLY correct way to test for NULL'],
          ['`IS DISTINCT FROM`', '`a IS DISTINCT FROM b`', 'NULL-safe not-equal'],
          ['`~`, `~*`', '`email ~ \'^a.*com$\'`', 'POSIX regex match (`~*` ignores case)'],
        ] },
        { t: 'h', text: 'NULL — the thing that bites everyone' },
        { t: 'p', text: 'NULL is not zero, not empty string — it means **unknown**. Anything compared to unknown is unknown. SQL uses **three-valued logic**: TRUE, FALSE, UNKNOWN. `WHERE` keeps only rows where the condition is TRUE, so UNKNOWN rows silently vanish.' },
        { t: 'code', lang: 'sql', title: 'NULL traps', code: `SELECT * FROM students WHERE city = NULL;        -- 0 rows! NULL = NULL is unknown
SELECT * FROM students WHERE city IS NULL;       -- Rohan
SELECT * FROM students WHERE city <> 'Pune';     -- Diya, Meera — Rohan is MISSING
SELECT * FROM students
WHERE city <> 'Pune' OR city IS NULL;            -- now Rohan is included
SELECT name, COALESCE(city, 'Unknown') FROM students;  -- replace NULL on output
SELECT NULLIF(score, 0) FROM enrollments;        -- turn 0 into NULL (avoids divide-by-zero)`, notes: [
          { line: 1, text: '= NULL never matches, not even NULL itself' },
          { line: 3, text: 'NULL <> \'Pune\' is UNKNOWN, so Rohan is filtered out. Classic bug' },
          { line: 6, text: 'COALESCE returns the first non-NULL argument' },
          { line: 7, text: 'NULLIF(a,b) returns NULL if a = b. Great for 1 / NULLIF(x,0)' },
        ] },
        { t: 'quiz', q: 'How many rows does `SELECT * FROM students WHERE city <> \'Pune\'` return with our seed data?', options: ['3 (Diya, Meera, Rohan)', '2 (Diya, Meera)', '0', '5'], answer: 1, why: 'Rohan\'s city is NULL; NULL <> \'Pune\' is UNKNOWN, so he is excluded. You would need `OR city IS NULL`.' },
        { t: 'h', text: 'ORDER BY, LIMIT, OFFSET' },
        { t: 'code', lang: 'sql', title: 'sorting and paging', code: `SELECT student_id, score FROM enrollments
ORDER BY score DESC, student_id ASC     -- tie-break for stable results
LIMIT 3;

SELECT name FROM students
ORDER BY city NULLS LAST;               -- NULLs sort FIRST on DESC by default

-- page 3, 10 per page (OFFSET gets slow on deep pages)
SELECT * FROM students ORDER BY id LIMIT 10 OFFSET 20;

-- keyset pagination: fast at any depth
SELECT * FROM students WHERE id > 20 ORDER BY id LIMIT 10;`, notes: [
          { line: 2, text: 'Multiple sort keys. Always add a unique tie-breaker for deterministic pages' },
          { line: 6, text: 'NULLS FIRST / NULLS LAST controls where NULLs land' },
          { line: 9, text: 'OFFSET 20 still reads and throws away 20 rows. Page 10,000 is painful' },
          { line: 12, text: 'Keyset (a.k.a. cursor) pagination uses an index seek — remember the last id you saw' },
        ] },
        { t: 'callout', kind: 'warn', title: 'No ORDER BY = no order', text: 'Without `ORDER BY`, row order is **not guaranteed** — even if it looks sorted today. Never write code that relies on it.' },
        { t: 'h', text: 'INSERT, UPDATE, DELETE — and RETURNING' },
        { t: 'p', text: 'Postgres can hand back the rows you just changed with `RETURNING`. It saves a second query, and it is how your Node code gets the generated `id` back.' },
        { t: 'code', lang: 'sql', title: 'writing data', code: `INSERT INTO students (name, email, city)
VALUES ('Ishita', 'ishita@mail.com', 'Pune')
RETURNING id, joined_at;

UPDATE courses
SET fee = fee * 0.9
WHERE title = 'DSA'
RETURNING id, fee;

DELETE FROM enrollments
WHERE student_id = 3 AND course_id = 1;`, notes: [
          { line: 3, text: 'RETURNING gives you the generated id + defaults without a SELECT' },
          { line: 7, text: 'FORGET the WHERE and you update EVERY row. Run a SELECT with the same WHERE first' },
          { line: 11, text: 'Same for DELETE — no WHERE deletes the whole table' },
        ] },
        { t: 'callout', kind: 'tip', title: 'Safe habit', text: 'In psql type `BEGIN;` before any risky UPDATE/DELETE. Check the row count and a SELECT. Happy? `COMMIT;`. Oops? `ROLLBACK;`. This single habit has saved careers.' },
        { t: 'h', text: 'UPSERT — INSERT ... ON CONFLICT' },
        { t: 'code', lang: 'sql', title: 'insert-or-update', code: `INSERT INTO enrollments (student_id, course_id, score)
VALUES (1, 1, 90)
ON CONFLICT (student_id, course_id)
DO UPDATE SET score = EXCLUDED.score
RETURNING *;

INSERT INTO students (name, email)
VALUES ('Aarav', 'aarav@mail.com')
ON CONFLICT (email) DO NOTHING;`, notes: [
          { line: 3, text: 'Conflict target: the unique/PK columns that might collide' },
          { line: 4, text: 'EXCLUDED is the row you tried to insert — copy its score onto the existing row' },
          { line: 9, text: 'DO NOTHING silently skips duplicates — idempotent inserts' },
        ] },
        { t: 'qa', title: 'Interview corner', items: [
          { q: 'DELETE vs TRUNCATE vs DROP?', a: '**DELETE** removes rows (filterable, fires row triggers, logged row-by-row, can be rolled back). **TRUNCATE** empties the whole table quickly, resets nothing unless `RESTART IDENTITY`, and is also transactional in Postgres. **DROP** removes the table itself — structure and data.' },
          { q: 'Why does `WHERE col = NULL` return nothing?', a: 'NULL means unknown, so `= NULL` evaluates to UNKNOWN, and WHERE only keeps TRUE rows. Use `IS NULL`.' },
          { q: 'LIKE vs ILIKE vs regex?', a: 'LIKE is case-sensitive with `%` and `_`. ILIKE is the case-insensitive Postgres variant. `~` and `~*` do full regex. Leading-wildcard patterns (`%abc`) cannot use a normal B-tree index.' },
        ] },
        { t: 'keypoints', items: [
          'Multi-row INSERT and RETURNING cut round trips.',
          'Logical order: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT.',
          'NULL = unknown. Use IS NULL, IS DISTINCT FROM, COALESCE, NULLIF.',
          'No ORDER BY, no guaranteed order. Add a tie-breaker. Prefer keyset over deep OFFSET.',
          'Always WHERE your UPDATE/DELETE — and test inside BEGIN/ROLLBACK first.',
          'ON CONFLICT gives you UPSERT: DO UPDATE or DO NOTHING.',
        ] },
      ],
    },
    // ───────────────────────── 4
    {
      id: 'aggregation-group-by', title: 'Aggregation: GROUP BY & HAVING', minutes: 16, part: 'Part 2 · Querying',
      summary: 'Collapse many rows into answers: COUNT, SUM, AVG, GROUP BY, HAVING, FILTER, and the NULL gotchas.',
      blocks: [
        { t: 'h', text: 'Aggregate functions: many rows in, one value out' },
        { t: 'p', text: 'An **aggregate** reads a set of rows and returns a single value. Without GROUP BY, the whole table is one big group.' },
        { t: 'table', title: 'Core aggregates', head: ['Function', 'Returns', 'Ignores NULL?'], rows: [
          ['`COUNT(*)`', 'Number of rows', 'No — counts every row'],
          ['`COUNT(col)`', 'Number of non-NULL values', 'Yes'],
          ['`COUNT(DISTINCT col)`', 'Number of unique non-NULL values', 'Yes'],
          ['`SUM(col)`, `AVG(col)`', 'Total, mean', 'Yes (all-NULL input gives NULL)'],
          ['`MIN(col)`, `MAX(col)`', 'Smallest, largest (works on text and dates too)', 'Yes'],
          ['`STRING_AGG(col, \', \')`', 'Values joined into one string', 'Yes'],
          ['`ARRAY_AGG(col)`', 'Values collected into an array', 'No'],
        ] },
        { t: 'code', lang: 'sql', title: 'whole-table aggregates', code: `SELECT COUNT(*)            AS students,
       COUNT(city)         AS with_city,
       COUNT(DISTINCT city) AS cities
FROM students;`, notes: [
          { line: 1, text: 'COUNT(*) = 5, counts Rohan too' },
          { line: 2, text: 'COUNT(city) = 4 — NULL skipped' },
          { line: 3, text: 'DISTINCT cities = 3 (Pune, Delhi, Mumbai)' },
        ], output: ` students | with_city | cities
----------+-----------+--------
        5 |         4 |      3` },
        { t: 'h', text: 'GROUP BY — one result row per group' },
        { t: 'p', text: 'Imagine sorting enrollments into piles, one pile per course, then summarising each pile. That is GROUP BY.' },
        { t: 'diagram', kind: 'cells', title: 'GROUP BY course_id on enrollments', caption: 'Rows are bucketed by course_id; each bucket collapses into one output row with COUNT and AVG.', rows: [
          { label: 'course 1 (SQL)', cells: [85, 91, 85], highlight: [0, 1, 2] },
          { label: 'course 2 (Node)', cells: [72, 95] },
          { label: 'course 3 (React)', cells: [88] },
          { label: 'result: count, avg', cells: ['1 → 3, 87.0', '2 → 2, 83.5', '3 → 1, 88.0'] },
        ] },
        { t: 'code', lang: 'sql', title: 'per-course stats', code: `SELECT course_id,
       COUNT(*)              AS enrolled,
       ROUND(AVG(score), 1)  AS avg_score,
       MAX(score)            AS best
FROM enrollments
GROUP BY course_id
ORDER BY enrolled DESC;`, notes: [
          { line: 1, text: 'Every non-aggregated column in SELECT must appear in GROUP BY' },
          { line: 3, text: 'ROUND(numeric, 1) — AVG over integers returns numeric in Postgres' },
          { line: 6, text: 'Group key can also be an expression: GROUP BY date_trunc(\'month\', enrolled_at)' },
          { line: 7, text: 'ORDER BY can use the alias because it runs after SELECT' },
        ], output: ` course_id | enrolled | avg_score | best
-----------+----------+-----------+------
         1 |        3 |      87.0 |   91
         2 |        2 |      83.5 |   95
         3 |        1 |      88.0 |   88` },
        { t: 'callout', kind: 'mistake', title: 'The classic error', text: '`SELECT course_id, score, COUNT(*) FROM enrollments GROUP BY course_id;` fails: *column "enrollments.score" must appear in the GROUP BY clause or be used in an aggregate function.* Which score would it show — there are three in the group! (MySQL used to silently pick one. Postgres refuses, thankfully.)' },
        { t: 'h', text: 'WHERE vs HAVING' },
        { t: 'compare', left: { title: 'WHERE', tone: 'neutral', items: ['Filters individual **rows**', 'Runs BEFORE grouping', 'Cannot use aggregates', 'Can use an index → faster'] }, right: { title: 'HAVING', tone: 'neutral', items: ['Filters whole **groups**', 'Runs AFTER grouping', 'Can use aggregates (`COUNT(*) > 1`)', 'Use only for aggregate conditions'] } },
        { t: 'code', lang: 'sql', title: 'WHERE and HAVING together', code: `SELECT course_id, COUNT(*) AS enrolled, AVG(score) AS avg_score
FROM enrollments
WHERE score >= 80          -- row filter first
GROUP BY course_id
HAVING COUNT(*) >= 2       -- group filter second
ORDER BY avg_score DESC;`, notes: [
          { line: 3, text: 'Rows with score < 80 never enter any group' },
          { line: 5, text: 'Only courses with 2+ remaining rows survive. Only course 1 does (85, 91, 85)' },
        ] },
        { t: 'hand', text: 'Rule of thumb: jo condition aggregate pe nahi hai, use WHERE me daalo, HAVING me nahi. Kam rows → tez query.', tone: 'green' },
        { t: 'quiz', q: 'Which query is valid in Postgres?', options: ['`SELECT city, name, COUNT(*) FROM students GROUP BY city`', '`SELECT city, COUNT(*) FROM students WHERE COUNT(*) > 1 GROUP BY city`', '`SELECT city, COUNT(*) FROM students GROUP BY city HAVING COUNT(*) > 1`', '`SELECT COUNT(*) FROM students GROUP BY`'], answer: 2, why: 'A: name is neither grouped nor aggregated. B: aggregates are not allowed in WHERE. D: GROUP BY needs a column. Only C uses HAVING correctly.' },
        { t: 'h', text: 'Conditional aggregation with FILTER' },
        { t: 'p', text: 'Want several different counts in a single pass — like a pivot? Use `FILTER` (Postgres/standard) or `CASE` (works everywhere).' },
        { t: 'codetabs', tabs: [
          { label: 'FILTER', lang: 'sql', code: `SELECT course_id,
       COUNT(*)                          AS total,
       COUNT(*) FILTER (WHERE score >= 90) AS toppers,
       AVG(score) FILTER (WHERE score < 90) AS avg_rest
FROM enrollments
GROUP BY course_id;` },
          { label: 'CASE (portable)', lang: 'sql', code: `SELECT course_id,
       COUNT(*) AS total,
       SUM(CASE WHEN score >= 90 THEN 1 ELSE 0 END) AS toppers
FROM enrollments
GROUP BY course_id;` },
        ] },
        { t: 'h', text: 'GROUPING SETS, ROLLUP — subtotals' },
        { t: 'code', lang: 'sql', title: 'subtotals and grand total', code: `SELECT course_id, COUNT(*) AS enrolled
FROM enrollments
GROUP BY ROLLUP (course_id)
ORDER BY course_id NULLS LAST;`, notes: [
          { line: 3, text: 'ROLLUP adds one extra row with course_id = NULL holding the grand total (6)' },
        ], output: ` course_id | enrolled
-----------+----------
         1 |        3
         2 |        2
         3 |        1
           |        6` },
        { t: 'callout', kind: 'info', title: 'Also handy', text: '`SELECT DISTINCT ON (course_id) course_id, student_id, score FROM enrollments ORDER BY course_id, score DESC;` returns the top scorer per course — a Postgres-only shortcut. Window functions (lecture 7) are the portable way.' },
        { t: 'qa', title: 'Interview corner', items: [
          { q: 'COUNT(*) vs COUNT(column) vs COUNT(1)?', a: '`COUNT(*)` and `COUNT(1)` are identical: count rows. `COUNT(column)` counts only rows where that column is not NULL.' },
          { q: 'Can you use a SELECT alias in HAVING or WHERE?', a: 'Not in WHERE/HAVING in standard SQL, since those run before SELECT. Repeat the expression, or wrap in a subquery/CTE. ORDER BY and GROUP BY (Postgres extension) can use aliases.' },
          { q: 'What does AVG do with NULLs?', a: 'Ignores them — the average is over non-NULL values only. If NULL should count as 0, use `AVG(COALESCE(score,0))`.' },
        ] },
        { t: 'keypoints', items: [
          'Aggregates collapse rows; GROUP BY makes one result row per group.',
          'Every SELECT column is either in GROUP BY or inside an aggregate.',
          'WHERE filters rows before grouping; HAVING filters groups after.',
          '`COUNT(*)` counts rows, `COUNT(col)` skips NULLs. AVG/SUM also skip NULLs.',
          '`FILTER (WHERE ...)` gives clean conditional aggregates; ROLLUP gives subtotals.',
        ] },
      ],
    },
    // ───────────────────────── 5
    {
      id: 'joins', title: 'JOINs, all of them', minutes: 22, part: 'Part 3 · Combining data',
      summary: 'INNER, LEFT, RIGHT, FULL, CROSS, self-joins and anti-joins — with the exact rows that match or vanish.',
      blocks: [
        { t: 'h', text: 'Why we need joins' },
        { t: 'p', text: 'Good schemas split data into tables so nothing is stored twice (lecture 8). The price: to answer "which student took which course?" you must **join** tables back together using the keys. A join pairs rows from two tables where the **ON** condition is true.' },
        { t: 'analogy', title: 'Real life me aise samjho', text: 'Class ki attendance sheet pe sirf roll numbers likhe hain, aur ek doosri sheet pe roll number ke saamne naam. Dono sheets ko roll number se milana = JOIN. Jo roll number dono me hai woh INNER JOIN; jo sirf ek sheet me hai, woh LEFT JOIN me NULL ke saath dikhega.' },
        { t: 'h', text: 'Our two sides' },
        { t: 'diagram', kind: 'cells', title: 'students.id vs enrollments.student_id', caption: 'Highlighted cells find a partner on the other side. Rohan (5) has no enrollments. Aarav (1) and Diya (2) appear twice on the right.', rows: [
          { label: 'students.id', cells: [1, 2, 3, 4, 5], highlight: [0, 1, 2, 3] },
          { label: 'enrollments.student_id', cells: [1, 1, 2, 2, 3, 4], highlight: [0, 1, 2, 3, 4, 5] },
        ] },
        { t: 'h', text: 'INNER JOIN — only the matches' },
        { t: 'code', lang: 'sql', title: 'inner join', code: `SELECT s.name, e.course_id, e.score
FROM students s
INNER JOIN enrollments e ON e.student_id = s.id
ORDER BY s.name, e.course_id;`, notes: [
          { line: 2, text: 's is a table alias — short and makes columns unambiguous' },
          { line: 3, text: 'ON states how rows pair up: FK = PK. INNER is optional; plain JOIN means INNER JOIN' },
        ], output: `  name  | course_id | score
--------+-----------+-------
 Aarav  |         1 |    85
 Aarav  |         2 |    72
 Diya   |         1 |    91
 Diya   |         3 |    88
 Kabir  |         1 |    85
 Meera  |         2 |    95
(6 rows)       -- Rohan is gone` },
        { t: 'p', text: 'Aarav shows up twice because he has two enrollments: a join produces **one output row per matching pair**. This is also the root of most "my SUM is double what it should be" bugs.' },
        { t: 'h', text: 'LEFT JOIN — keep everything from the left' },
        { t: 'code', lang: 'sql', title: 'left join', code: `SELECT s.name, e.course_id
FROM students s
LEFT JOIN enrollments e ON e.student_id = s.id
ORDER BY s.id;`, notes: [
          { line: 3, text: 'Every student appears at least once. When no enrollment matches, e.* columns are NULL' },
        ], output: `  name  | course_id
--------+-----------
 Aarav  |         1
 Aarav  |         2
 Diya   |         1
 Diya   |         3
 Kabir  |         1
 Meera  |         2
 Rohan  |    <null>` },
        { t: 'diagram', kind: 'cells', title: 'LEFT JOIN: how Rohan\'s output row is built', rows: [
          { label: 'students row', cells: ['5', 'Rohan', 'NULL city'], highlight: [1] },
          { label: 'right side', cells: ['no match', '→ NULL', 'NULL'], highlight: [1, 2] },
          { label: 'output row', cells: ['Rohan', 'NULL', 'NULL'], highlight: [1, 2] },
        ] },
        { t: 'h', text: 'The join family on one page' },
        { t: 'table', title: 'Join types cheat-sheet', head: ['Join', 'Keeps', 'Our data returns', 'Typical use'], rows: [
          ['`INNER JOIN`', 'Only pairs that satisfy ON', '6 rows (no Rohan)', 'Normal lookups'],
          ['`LEFT JOIN`', 'All left rows + matches (NULL if none)', '7 rows (Rohan with NULLs)', '"All students, even those with no enrollments"'],
          ['`RIGHT JOIN`', 'All right rows + matches', 'Mirror of LEFT', 'Rare — swap table order and use LEFT'],
          ['`FULL OUTER JOIN`', 'All rows from both sides', 'Unmatched on either side appear with NULLs', 'Data reconciliation / diffs'],
          ['`CROSS JOIN`', 'Every left row × every right row', '5 × 4 = 20 rows', 'Generating combinations, calendars'],
          ['`NATURAL JOIN`', 'Joins on same-named columns', 'Avoid — breaks silently when columns change', 'Almost never'],
          ['`LATERAL JOIN`', 'Right side may reference left row', 'Top-N per group', 'Advanced, very powerful'],
        ] },
        { t: 'diagram', kind: 'cells', title: 'Courses vs enrollments: who is unmatched?', caption: 'DSA (4) has no students; this is what FULL / RIGHT JOIN expose.', rows: [
          { label: 'courses.id', cells: [1, 2, 3, 4], highlight: [0, 1, 2], pointers: [{ index: 3, label: 'no match' }] },
          { label: 'enrollments.course_id', cells: [1, 1, 1, 2, 2, 3], highlight: [0, 1, 2, 3, 4, 5] },
        ] },
        { t: 'code', lang: 'sql', title: 'full outer join', code: `SELECT s.name, c.title
FROM enrollments e
FULL OUTER JOIN students s ON s.id = e.student_id
FULL OUTER JOIN courses  c ON c.id = e.course_id
WHERE e.student_id IS NULL OR e.course_id IS NULL;   -- unmatched on either side`, notes: [
          { line: 3, text: 'Rohan (no enrollment row) appears with c.title NULL' },
          { line: 4, text: 'DSA (no enrollment row) appears with s.name NULL' },
          { line: 5, text: 'Filtering to NULLs on the FK side leaves only orphans — a handy audit query' },
        ], output: ` name  | title
-------+--------
 Rohan | <null>
<null> | DSA` },
        { t: 'h', text: 'Joining three tables' },
        { t: 'code', lang: 'sql', title: 'student → enrollment → course', code: `SELECT s.name, c.title, e.score, i.name AS taught_by
FROM students s
JOIN enrollments e ON e.student_id = s.id
JOIN courses     c ON c.id = e.course_id
LEFT JOIN instructors i ON i.id = c.instructor_id
WHERE e.score >= 85
ORDER BY e.score DESC;`, notes: [
          { line: 3, text: 'Chain joins: each ON links the new table to something already present' },
          { line: 5, text: 'LEFT JOIN so courses with NO instructor are not lost (DSA would be, otherwise)' },
          { line: 6, text: 'WHERE on the left/inner side is safe. See the warning below for the right side of a LEFT JOIN' },
        ] },
        { t: 'callout', kind: 'mistake', title: 'The sneaky LEFT JOIN + WHERE bug', text: '`LEFT JOIN enrollments e ON ... WHERE e.score > 80` throws away the NULL rows, silently turning your LEFT JOIN back into an INNER JOIN. If the condition is about the optional side, put it in the **ON** clause: `LEFT JOIN enrollments e ON e.student_id = s.id AND e.score > 80`.' },
        { t: 'quiz', q: 'You want every student and the number of courses they take, including students with zero. Which is right?', options: ['`FROM students s JOIN enrollments e ON ... GROUP BY s.id` with `COUNT(*)`', '`FROM students s LEFT JOIN enrollments e ON ... GROUP BY s.id` with `COUNT(*)`', '`FROM students s LEFT JOIN enrollments e ON ... GROUP BY s.id` with `COUNT(e.course_id)`', '`FROM enrollments e RIGHT JOIN students s` with `COUNT(s.id)`'], answer: 2, why: 'With LEFT JOIN Rohan has one output row of NULLs; COUNT(*) would call that 1 course. COUNT(e.course_id) skips NULL and gives 0. Option 4 is wrong for the same reason (s.id is never NULL).' },
        { t: 'h', text: 'Anti-join and semi-join patterns' },
        { t: 'p', text: '"Students with **no** enrollment" is an **anti-join**. Three ways — the first two are the idiomatic ones.' },
        { t: 'codetabs', tabs: [
          { label: 'NOT EXISTS', lang: 'sql', code: `SELECT s.name
FROM students s
WHERE NOT EXISTS (
  SELECT 1 FROM enrollments e WHERE e.student_id = s.id
);` },
          { label: 'LEFT JOIN … IS NULL', lang: 'sql', code: `SELECT s.name
FROM students s
LEFT JOIN enrollments e ON e.student_id = s.id
WHERE e.student_id IS NULL;` },
          { label: 'NOT IN (careful!)', lang: 'sql', code: `-- Breaks if the subquery returns ANY NULL: returns zero rows!
SELECT name FROM students
WHERE id NOT IN (SELECT student_id FROM enrollments);` },
        ] },
        { t: 'hand', text: 'NOT IN ke andar NULL aa gaya toh poora result khali. Interview me ye trap bahut puchte hain. NOT EXISTS hamesha safe hai.', tone: 'pink' },
        { t: 'h', text: 'Self join and CROSS join' },
        { t: 'code', lang: 'sql', title: 'self join & cross join', code: `-- Pairs of students from the same city (each pair once)
SELECT a.name, b.name, a.city
FROM students a
JOIN students b ON a.city = b.city AND a.id < b.id;

-- Every student x every course (e.g. to build an "all possible" grid)
SELECT s.name, c.title FROM students s CROSS JOIN courses c;`, notes: [
          { line: 4, text: 'Same table twice with different aliases. a.id < b.id prevents (Aarav,Kabir) and (Kabir,Aarav) both showing, and self-pairs' },
          { line: 7, text: 'CROSS JOIN has no ON. 5 x 4 = 20 rows. Dangerous on big tables: 1M x 1M = a trillion' },
        ] },
        { t: 'h', text: 'USING, and how the planner executes joins' },
        { t: 'p', text: '`JOIN enrollments e USING (student_id)` is shorthand when both sides use the *same* column name, and it merges the column in the output. Under the hood Postgres picks one of three algorithms — you will see them in EXPLAIN.' },
        { t: 'table', title: 'Join algorithms', head: ['Algorithm', 'How', 'Best when'], rows: [
          ['**Nested Loop**', 'For each outer row, look up inner (ideally via index)', 'Outer side is small, inner has an index'],
          ['**Hash Join**', 'Build a hash table of the smaller side, probe with the other', 'Large unsorted inputs, equality joins'],
          ['**Merge Join**', 'Both sides sorted on the key; walk them together', 'Already sorted / indexed inputs, huge joins'],
        ] },
        { t: 'qa', title: 'Interview corner', items: [
          { q: 'INNER JOIN vs LEFT JOIN?', a: 'INNER keeps only rows with a match on both sides. LEFT keeps every left row and fills right columns with NULL when nothing matches.' },
          { q: 'How do you find rows in A with no match in B?', a: 'Anti-join: `NOT EXISTS (SELECT 1 FROM B WHERE B.a_id = A.id)` or `LEFT JOIN B ... WHERE B.a_id IS NULL`. Avoid `NOT IN` when the subquery column can be NULL.' },
          { q: 'What is a self join? Give a real example.', a: 'Joining a table to itself under two aliases, e.g. employees with a `manager_id` pointing at employees: `SELECT e.name, m.name AS manager FROM employees e LEFT JOIN employees m ON m.id = e.manager_id`.' },
          { q: 'What happens if the ON condition is missing or always true?', a: 'You get a Cartesian product (every row × every row). Row count explodes — a common cause of runaway queries.' },
        ] },
        { t: 'keypoints', items: [
          'A join creates one output row per matching pair — duplicates on one side multiply rows.',
          'INNER = matches only; LEFT = all left + NULLs; FULL = all both sides; CROSS = cartesian product.',
          'Conditions on the optional side of a LEFT JOIN belong in ON, not WHERE.',
          'Anti-join = NOT EXISTS or LEFT JOIN … IS NULL. NOT IN + NULL = empty result.',
          'Planner picks Nested Loop, Hash or Merge join based on size and indexes.',
        ] },
      ],
    },
    // ───────────────────────── 6
    {
      id: 'subqueries-ctes', title: 'Subqueries, CTEs & recursion', minutes: 18, part: 'Part 3 · Combining data',
      summary: 'Queries inside queries, readable WITH blocks, set operations, and recursive CTEs for hierarchies.',
      blocks: [
        { t: 'h', text: 'Subqueries — a SELECT used as a value or a table' },
        { t: 'table', title: 'Where a subquery can live', head: ['Position', 'Returns', 'Example'], rows: [
          ['Scalar (in SELECT / WHERE)', 'One value', '`WHERE fee > (SELECT AVG(fee) FROM courses)`'],
          ['List (with IN / ANY / ALL)', 'One column, many rows', '`WHERE id IN (SELECT student_id FROM enrollments)`'],
          ['Table (in FROM)', 'A full derived table (needs an alias)', '`FROM (SELECT ... ) AS t`'],
          ['Existence (EXISTS)', 'true/false per outer row', '`WHERE EXISTS (SELECT 1 ...)`'],
        ] },
        { t: 'code', lang: 'sql', title: 'subquery flavours', code: `-- scalar: courses pricier than average
SELECT title, fee FROM courses
WHERE fee > (SELECT AVG(fee) FROM courses);

-- list: students who took SQL Basics
SELECT name FROM students
WHERE id IN (SELECT e.student_id FROM enrollments e
             JOIN courses c ON c.id = e.course_id
             WHERE c.title = 'SQL Basics');

-- derived table: average of per-student averages
SELECT AVG(avg_score) FROM (
  SELECT student_id, AVG(score) AS avg_score
  FROM enrollments GROUP BY student_id
) AS per_student;`, notes: [
          { line: 3, text: 'Scalar subquery must return exactly one row and one column, else error' },
          { line: 7, text: 'IN list subquery: Postgres handles it as a semi-join, usually efficiently' },
          { line: 15, text: 'Derived tables MUST have an alias (per_student)' },
        ] },
        { t: 'h', text: 'Correlated subqueries and EXISTS' },
        { t: 'p', text: 'A **correlated** subquery refers to a column of the outer query, so conceptually it re-runs for every outer row. The planner often rewrites it into a join, but think of it as a loop when reasoning.' },
        { t: 'code', lang: 'sql', title: 'correlated', code: `-- each student's best score, via correlated subquery
SELECT s.name,
       (SELECT MAX(e.score) FROM enrollments e WHERE e.student_id = s.id) AS best
FROM students s;

-- EXISTS stops at the first match: cheap
SELECT c.title FROM courses c
WHERE EXISTS (SELECT 1 FROM enrollments e
              WHERE e.course_id = c.id AND e.score >= 90);`, notes: [
          { line: 3, text: 's.id comes from the OUTER query — that is what makes it correlated' },
          { line: 8, text: 'SELECT 1 — EXISTS only cares whether a row exists, not what it contains' },
        ] },
        { t: 'h', text: 'CTEs — WITH makes queries readable' },
        { t: 'p', text: 'A **Common Table Expression** names a subquery up front so the main query reads top-to-bottom like a story. Since Postgres 12 non-recursive CTEs referenced once are inlined like subqueries, so there is no performance penalty; add `MATERIALIZED` to force the old compute-once behaviour.' },
        { t: 'code', lang: 'sql', title: 'step-by-step with CTEs', code: `WITH course_stats AS (
  SELECT course_id, COUNT(*) AS enrolled, AVG(score) AS avg_score
  FROM enrollments
  GROUP BY course_id
),
popular AS (
  SELECT * FROM course_stats WHERE enrolled >= 2
)
SELECT c.title, p.enrolled, ROUND(p.avg_score, 1) AS avg_score
FROM popular p
JOIN courses c ON c.id = p.course_id
ORDER BY p.avg_score DESC;`, notes: [
          { line: 1, text: 'Each CTE is a named temporary result usable by later CTEs and the main query' },
          { line: 6, text: 'popular builds on course_stats — layered thinking instead of a deeply nested query' },
          { line: 11, text: 'Main query joins the final CTE back to courses to get the title' },
        ], output: `   title    | enrolled | avg_score
------------+----------+-----------
 SQL Basics |        3 |      87.0
 Node.js    |        2 |      83.5` },
        { t: 'hand', text: 'Interview me nested subquery likhne se acha hai CTE me tod ke likhna. Interviewer ko tumhari soch dikhti hai.', tone: 'violet' },
        { t: 'h', text: 'Data-modifying CTEs' },
        { t: 'code', lang: 'sql', title: 'move rows atomically', code: `WITH removed AS (
  DELETE FROM enrollments
  WHERE score < 40
  RETURNING *
)
INSERT INTO enrollments_archive
SELECT * FROM removed;`, notes: [
          { line: 2, text: 'DELETE inside WITH, returning the deleted rows' },
          { line: 7, text: 'Insert them elsewhere in the SAME statement — all or nothing' },
        ] },
        { t: 'h', text: 'Set operations' },
        { t: 'table', title: 'UNION, INTERSECT, EXCEPT', head: ['Operator', 'Result', 'Dedupes?'], rows: [
          ['`A UNION B`', 'Rows in A or B', 'Yes (slower — sorts/hashes)'],
          ['`A UNION ALL B`', 'All rows of A then B', 'No — fastest. Prefer when duplicates cannot occur or do not matter'],
          ['`A INTERSECT B`', 'Rows in both', 'Yes'],
          ['`A EXCEPT B`', 'Rows in A but not in B', 'Yes'],
        ] },
        { t: 'code', lang: 'sql', title: 'set ops', code: `-- students who took SQL Basics but NOT Node.js
SELECT student_id FROM enrollments WHERE course_id = 1
EXCEPT
SELECT student_id FROM enrollments WHERE course_id = 2;`, notes: [
          { line: 3, text: 'Both sides need the same number and compatible types of columns' },
        ], output: ` student_id
------------
          2
          3` },
        { t: 'h', text: 'Recursive CTEs — walking hierarchies' },
        { t: 'p', text: 'Org charts, category trees, comment threads, "friends of friends": data where a row points to another row of the *same* table. A **recursive CTE** has two parts joined by `UNION ALL`: an **anchor** (starting rows) and a **recursive step** that refers to the CTE itself. It repeats until the step returns no new rows.' },
        { t: 'diagram', kind: 'tree', title: 'Example: categories table (id, name, parent_id)', root: { label: 'Courses', sub: 'id 1', children: [
          { label: 'Programming', sub: 'id 2', children: [{ label: 'SQL', sub: 'id 4' }, { label: 'JavaScript', sub: 'id 5', children: [{ label: 'React', sub: 'id 6' }] }] },
          { label: 'Core CS', sub: 'id 3', children: [{ label: 'DSA', sub: 'id 7' }] },
        ] } },
        { t: 'code', lang: 'sql', title: 'recursive CTE', code: `WITH RECURSIVE tree AS (
  SELECT id, name, parent_id, 0 AS depth, name::text AS path
  FROM categories
  WHERE parent_id IS NULL                 -- anchor: the root

  UNION ALL

  SELECT c.id, c.name, c.parent_id, t.depth + 1, t.path || ' > ' || c.name
  FROM categories c
  JOIN tree t ON c.parent_id = t.id       -- step: children of rows found so far
)
SELECT repeat('  ', depth) || name AS indented, path
FROM tree
ORDER BY path;`, notes: [
          { line: 4, text: 'Anchor runs once. It seeds the working set' },
          { line: 6, text: 'UNION ALL glues anchor and step together' },
          { line: 8, text: 'depth and path are accumulated on the way down' },
          { line: 10, text: 'The step joins the base table to the CTE itself — each round finds the next level' },
        ], output: ` indented         | path
------------------+--------------------------------------
 Courses          | Courses
   Core CS        | Courses > Core CS
     DSA          | Courses > Core CS > DSA
   Programming    | Courses > Programming
     JavaScript   | Courses > Programming > JavaScript
       React      | Courses > Programming > JavaScript > React
     SQL          | Courses > Programming > SQL` },
        { t: 'diagram', kind: 'flow', title: 'How the recursion unrolls', direction: 'row', steps: [
          { label: 'Round 0', sub: 'Courses', tone: 'violet' },
          { label: 'Round 1', sub: 'Programming, Core CS', tone: 'cyan' },
          { label: 'Round 2', sub: 'SQL, JavaScript, DSA', tone: 'pink' },
          { label: 'Round 3', sub: 'React', tone: 'amber' },
          { label: 'Round 4', sub: 'no rows → STOP', tone: 'green' },
        ], edges: ['children of ↑', 'children of ↑', 'children of ↑', 'empty'] },
        { t: 'callout', kind: 'warn', title: 'Infinite loops', text: 'If the data has a cycle (A → B → A) a recursive CTE never ends. Guard with a depth limit (`WHERE depth < 20`), track visited ids in an array, or use the `CYCLE` clause available since Postgres 14.' },
        { t: 'quiz', q: 'What does a recursive CTE stop on?', options: ['When depth reaches 100 automatically', 'When the recursive step returns zero new rows', 'When it reaches the table\'s last row', 'It never stops by itself unless you use LIMIT'], answer: 1, why: 'Each round feeds the previous round\'s rows into the step. When the step produces nothing, recursion ends. (Cycles are the exception — then it never produces nothing.)' },
        { t: 'qa', title: 'Interview corner', items: [
          { q: 'Subquery vs JOIN — which is faster?', a: 'Often the planner turns IN/EXISTS subqueries into joins anyway, so they are equal. Write what is clearest; check with EXPLAIN if performance matters.' },
          { q: 'CTE vs subquery vs temp table?', a: 'CTE: readability, lives for one statement. Subquery: same but inline. Temp table: persists for the session, can be indexed and analysed — use for big intermediate results reused many times.' },
          { q: 'UNION vs UNION ALL?', a: 'UNION removes duplicates (extra sort/hash work). UNION ALL just appends. Default to UNION ALL unless you need dedupe.' },
        ] },
        { t: 'keypoints', items: [
          'Subqueries can be scalar, list, derived-table, or EXISTS; derived tables need aliases.',
          'Correlated subqueries reference the outer row. EXISTS is the safe way to test presence.',
          'CTEs (WITH) name steps so complex queries read top-down; no longer an optimisation fence in PG12+.',
          'UNION ALL is faster than UNION; EXCEPT/INTERSECT compare whole rows.',
          'Recursive CTE = anchor + UNION ALL + recursive step; guard against cycles.',
        ] },
      ],
    },
    // ───────────────────────── 7
    {
      id: 'window-functions', title: 'Window functions', minutes: 18, part: 'Part 4 · Advanced querying',
      summary: 'Rank, running totals, LAG/LEAD and moving averages — calculations across rows without collapsing them.',
      blocks: [
        { t: 'h', text: 'The problem GROUP BY cannot solve' },
        { t: 'p', text: 'GROUP BY *collapses* rows. But often you want each row **plus** a number computed from its neighbours: "each score and its rank in the course", "each month and the running total". A **window function** computes over a set of related rows (the *window*) while keeping every row.' },
        { t: 'compare', left: { title: 'GROUP BY', tone: 'neutral', items: ['3 courses → 3 rows', 'Individual rows are gone', 'Cannot show score next to course average'] }, right: { title: 'Window function', tone: 'good', items: ['6 enrollments → 6 rows', 'Every row kept', 'Score and course average side by side'] } },
        { t: 'h', text: 'Anatomy of OVER()' },
        { t: 'code', lang: 'sql', title: 'syntax', code: `function_name(args) OVER (
  PARTITION BY col      -- split into independent groups (optional)
  ORDER BY col          -- order inside each partition (optional)
  frame_clause          -- which rows around the current one (optional)
)`, notes: [
          { line: 2, text: 'PARTITION BY = like GROUP BY but without collapsing' },
          { line: 3, text: 'ORDER BY defines "previous/next" and rank order' },
          { line: 4, text: 'ROWS BETWEEN … AND … narrows the window for moving calculations' },
        ] },
        { t: 'code', lang: 'sql', title: 'score vs course average', code: `SELECT student_id, course_id, score,
       ROUND(AVG(score) OVER (PARTITION BY course_id), 1) AS course_avg,
       ROUND(score - AVG(score) OVER (PARTITION BY course_id), 1) AS diff
FROM enrollments
ORDER BY course_id, score DESC;`, notes: [
          { line: 2, text: 'No ORDER BY inside OVER → the window is the whole partition' },
          { line: 3, text: 'Window functions can be used inside expressions' },
        ], output: ` student_id | course_id | score | course_avg |  diff
------------+-----------+-------+------------+-------
          2 |         1 |    91 |       87.0 |   4.0
          1 |         1 |    85 |       87.0 |  -2.0
          3 |         1 |    85 |       87.0 |  -2.0
          4 |         2 |    95 |       83.5 |  11.5
          1 |         2 |    72 |       83.5 | -11.5
          2 |         3 |    88 |       88.0 |   0.0` },
        { t: 'h', text: 'Ranking: ROW_NUMBER vs RANK vs DENSE_RANK' },
        { t: 'p', text: 'This trio is the most-asked window topic in interviews. They differ only in how they treat **ties**. Our globally sorted scores contain a tie (85, 85):' },
        { t: 'diagram', kind: 'cells', title: 'ORDER BY score DESC across all enrollments', caption: 'Meera 95, Diya 91, Diya 88, Aarav 85, Kabir 85, Aarav 72. The tied pair is highlighted.', rows: [
          { label: 'score', cells: [95, 91, 88, 85, 85, 72], highlight: [3, 4] },
          { label: 'ROW_NUMBER', cells: [1, 2, 3, 4, 5, 6] },
          { label: 'RANK', cells: [1, 2, 3, 4, 4, 6], highlight: [3, 4, 5] },
          { label: 'DENSE_RANK', cells: [1, 2, 3, 4, 4, 5], highlight: [3, 4, 5] },
        ] },
        { t: 'table', title: 'Ranking functions', head: ['Function', 'Ties get', 'After a tie of 2', 'Use for'], rows: [
          ['`ROW_NUMBER()`', 'Different numbers (arbitrary order unless you add a tie-break)', '…4, 5, 6', 'Dedupe, pagination, "pick one per group"'],
          ['`RANK()`', 'Same number', '…4, 4, **6** (gap)', 'Olympic style ranking'],
          ['`DENSE_RANK()`', 'Same number', '…4, 4, **5** (no gap)', '"Nth highest salary"'],
          ['`NTILE(n)`', 'Splits into n buckets', '—', 'Quartiles, percentiles'],
        ] },
        { t: 'code', lang: 'sql', title: 'top scorer per course', code: `SELECT course_id, student_id, score
FROM (
  SELECT e.*,
         ROW_NUMBER() OVER (PARTITION BY course_id
                            ORDER BY score DESC, student_id) AS rn
  FROM enrollments e
) ranked
WHERE rn = 1;`, notes: [
          { line: 4, text: 'Restart numbering for every course' },
          { line: 5, text: 'Tie-break on student_id so the result is deterministic' },
          { line: 8, text: 'You cannot filter on a window function in WHERE — wrap in a subquery/CTE first, then filter' },
        ] },
        { t: 'hand', text: '"Top N per group" — ye pattern jitna practice karoge utna kaam aayega. ROW_NUMBER + PARTITION BY + outer WHERE rn <= N. Bas.', tone: 'green' },
        { t: 'quiz', q: 'Scores are 100, 90, 90, 80. What does DENSE_RANK() give the 80?', options: ['3', '4', '2', '1'], answer: 0, why: 'DENSE_RANK: 100 → 1, both 90s → 2, 80 → 3. RANK would give 4 (gap after the tie). ROW_NUMBER would give 4 as well.' },
        { t: 'h', text: 'Running totals and frames' },
        { t: 'p', text: 'When you add `ORDER BY` inside `OVER`, an aggregate becomes cumulative. The default frame is "from the start of the partition up to the current row (and its peers)". Make it explicit for moving averages.' },
        { t: 'code', lang: 'sql', title: 'cumulative and moving', code: `SELECT id, title, fee,
       SUM(fee) OVER (ORDER BY id)                                   AS running_total,
       AVG(fee) OVER (ORDER BY id ROWS BETWEEN 1 PRECEDING AND CURRENT ROW) AS avg_last_2
FROM courses
ORDER BY id;`, notes: [
          { line: 2, text: 'ORDER BY inside OVER turns SUM into a running sum' },
          { line: 3, text: 'Explicit frame: current row and the one before. Use ROWS (physical) rather than RANGE unless you need peers' },
        ], output: ` id |   title    |   fee   | running_total | avg_last_2
----+------------+---------+---------------+------------
  1 | SQL Basics |  999.00 |        999.00 |     999.00
  2 | Node.js    | 1499.00 |       2498.00 |    1249.00
  3 | React      | 1299.00 |       3797.00 |    1399.00
  4 | DSA        | 1999.00 |       5796.00 |    1649.00` },
        { t: 'diagram', kind: 'cells', title: 'Frame: ROWS BETWEEN 1 PRECEDING AND CURRENT ROW', caption: 'For the React row the window slides to cover Node.js and React.', rows: [
          { label: 'fee', cells: [999, 1499, 1299, 1999], highlight: [1, 2], pointers: [{ index: 1, label: 'start' }, { index: 2, label: 'current' }] },
        ] },
        { t: 'h', text: 'LAG, LEAD, FIRST_VALUE' },
        { t: 'code', lang: 'sql', title: 'looking at neighbours', code: `SELECT id, title, fee,
       LAG(fee)  OVER (ORDER BY id) AS prev_fee,
       LEAD(fee) OVER (ORDER BY id) AS next_fee,
       fee - LAG(fee, 1, fee) OVER (ORDER BY id) AS change_from_prev,
       FIRST_VALUE(title) OVER (ORDER BY fee DESC) AS priciest
FROM courses;`, notes: [
          { line: 2, text: 'LAG(x) = value from the previous row; NULL for the first' },
          { line: 4, text: 'LAG(x, offset, default): 3rd arg replaces NULL' },
          { line: 5, text: 'FIRST_VALUE with ORDER BY DESC gives the max-fee course name on every row' },
        ] },
        { t: 'table', title: 'Window function menu', head: ['Family', 'Functions', 'Typical question'], rows: [
          ['Ranking', '`ROW_NUMBER`, `RANK`, `DENSE_RANK`, `NTILE`', 'Top N per group'],
          ['Offset', '`LAG`, `LEAD`', 'Change vs previous month'],
          ['Value', '`FIRST_VALUE`, `LAST_VALUE`, `NTH_VALUE`', 'Compare to the best/first'],
          ['Aggregate as window', '`SUM`, `AVG`, `COUNT`, `MIN`, `MAX` … `OVER`', 'Running totals, share of total'],
          ['Distribution', '`PERCENT_RANK`, `CUME_DIST`', 'Percentile of a score'],
        ] },
        { t: 'callout', kind: 'mistake', title: 'LAST_VALUE surprise', text: 'With `ORDER BY` the default frame ends at the *current row*, so `LAST_VALUE(x) OVER (ORDER BY ...)` just returns the current row\'s value. Add `ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING`.' },
        { t: 'callout', kind: 'tip', title: 'Reuse a window', text: 'Name it once: `... SUM(fee) OVER w, AVG(fee) OVER w FROM courses WINDOW w AS (ORDER BY id)`.' },
        { t: 'qa', title: 'Interview corner', items: [
          { q: 'GROUP BY vs window function?', a: 'GROUP BY returns one row per group. A window function keeps all rows and adds a computed column from a window of related rows.' },
          { q: 'Find the 3rd highest score without LIMIT/OFFSET.', a: '`SELECT DISTINCT score FROM (SELECT score, DENSE_RANK() OVER (ORDER BY score DESC) r FROM enrollments) t WHERE r = 3;`' },
          { q: 'Why can\'t I put a window function in WHERE?', a: 'Windows are computed after WHERE/GROUP BY/HAVING (logical order). Compute in a subquery or CTE, then filter outside.' },
        ] },
        { t: 'keypoints', items: [
          '`func() OVER (PARTITION BY … ORDER BY … frame)` — computes across rows, keeps rows.',
          'ROW_NUMBER unique; RANK has gaps after ties; DENSE_RANK does not.',
          'ORDER BY in OVER makes aggregates cumulative; ROWS frames give moving averages.',
          'LAG/LEAD peek at neighbours; to filter on a window result, wrap it in a CTE/subquery.',
        ] },
      ],
    },
    // ───────────────────────── 8
    {
      id: 'schema-design-normalization', title: 'Schema design & normalization', minutes: 20, part: 'Part 5 · Design & performance',
      summary: 'Relationships, ER thinking, 1NF to BCNF with worked examples — and when to break the rules on purpose.',
      blocks: [
        { t: 'h', text: 'Start with entities and relationships' },
        { t: 'p', text: 'Design on paper first. List the **entities** (nouns: student, course, instructor), their **attributes**, and the **relationships** between them. Each relationship has a *cardinality* that decides where the foreign key goes.' },
        { t: 'table', title: 'Relationship cheat-sheet', head: ['Type', 'Example', 'How to model'], rows: [
          ['One-to-one', 'user ↔ profile', 'FK with UNIQUE on one side (or just merge the tables)'],
          ['One-to-many', 'instructor → courses', 'FK on the **many** side: `courses.instructor_id`'],
          ['Many-to-many', 'students ↔ courses', 'Junction table with two FKs: `enrollments(student_id, course_id)`'],
        ] },
        { t: 'diagram', kind: 'graph', title: 'ER diagram of our schema', caption: 'One instructor teaches many courses; one student and one course relate through many enrollments.', nodes: [
          { id: 'ins', label: 'instructors (1)', x: 85, y: 12, tone: 'cyan' },
          { id: 'cou', label: 'courses (N)', x: 85, y: 50, tone: 'green' },
          { id: 'enr', label: 'enrollments (N)', x: 50, y: 50, tone: 'amber' },
          { id: 'stu', label: 'students (1)', x: 12, y: 50, tone: 'violet' },
        ], edges: [{ from: 'ins', to: 'cou', label: 'teaches', directed: true }, { from: 'stu', to: 'enr', label: 'has', directed: true }, { from: 'cou', to: 'enr', label: 'has', directed: true }] },
        { t: 'h', text: 'Why normalize? Anomalies' },
        { t: 'p', text: 'Imagine one fat table, `course_sheet`, where every row repeats everything:' },
        { t: 'table', title: 'A badly designed table', head: ['student', 'email', 'course', 'instructor', 'instructor_email', 'score'], rows: [
          ['Aarav', 'aarav@mail.com', 'SQL Basics', 'Neha', 'neha@jru.dev', '85'],
          ['Aarav', 'aarav@mail.com', 'Node.js', 'Sandeep', 'sandeep@jru.dev', '72'],
          ['Diya', 'diya@mail.com', 'SQL Basics', 'Neha', 'neha@jru.dev', '91'],
        ] },
        { t: 'list', items: [
          '**Update anomaly**: Neha changes her email — you must fix every row; miss one and the data contradicts itself.',
          '**Insert anomaly**: you cannot add a new course until someone enrolls (no student to put in the row).',
          '**Delete anomaly**: delete the only enrollment for a course and you lose the course and its instructor altogether.',
        ] },
        { t: 'p', text: '**Normalization** is a recipe of rules that removes these anomalies by storing each fact exactly once. Each rule is called a normal form; each builds on the earlier one.' },
        { t: 'h', text: 'The normal forms, with examples' },
        { t: 'steps', items: [
          { title: '1NF — atomic values, no repeating groups', text: 'Every cell holds one value; no comma-separated lists, no `phone1, phone2, phone3` columns. Every row is uniquely identifiable (has a key).' },
          { title: '2NF — no partial dependency', text: 'Applies to composite keys. Every non-key column must depend on the WHOLE key, not just a part of it.' },
          { title: '3NF — no transitive dependency', text: 'Non-key columns must depend on the key, "the whole key, and nothing but the key". A non-key column must not depend on another non-key column.' },
          { title: 'BCNF — every determinant is a candidate key', text: 'A stricter 3NF. If X determines Y, then X must be a key (superkey). Fixes rare overlapping-key cases.' },
        ] },
        { t: 'hand', text: 'Yaad rakhne ka trick: "The key (1NF), the whole key (2NF), and nothing but the key (3NF), so help me Codd."', tone: 'violet' },
        { t: 'h3', text: '1NF violation and fix' },
        { t: 'compare', left: { title: 'Violates 1NF', tone: 'bad', lang: 'text', code: `students
id | name  | courses
1  | Aarav | "SQL, Node.js"
2  | Diya  | "SQL, React"` }, right: { title: 'Fixed', tone: 'good', lang: 'text', code: `students(id, name)
enrollments(student_id, course_id)
  1,1
  1,2
  2,1
  2,3` } },
        { t: 'p', text: 'The comma-list makes "who took Node.js?" a string-matching nightmare, and you cannot enforce a foreign key on it.' },
        { t: 'h3', text: '2NF violation and fix' },
        { t: 'p', text: 'Suppose `enrollments(student_id, course_id, score, course_title)` with key `(student_id, course_id)`. `course_title` depends only on `course_id` — **part** of the key. Same title is repeated for every student: partial dependency.' },
        { t: 'code', lang: 'text', title: '2NF fix', code: `BEFORE: enrollments(student_id, course_id, score, course_title)
                              key: (student_id, course_id)
                              course_id -> course_title   (partial!)

AFTER : enrollments(student_id, course_id, score)
        courses(course_id, course_title)`, notes: [
          { line: 3, text: 'A dependency on only part of a composite key is the signature of a 2NF problem' },
          { line: 5, text: 'Move the dependent attribute into the table keyed by that part' },
        ] },
        { t: 'h3', text: '3NF violation and fix' },
        { t: 'p', text: '`courses(id, title, instructor_id, instructor_email)`. Here `id → instructor_id → instructor_email`. The email depends on the instructor, not on the course: a **transitive dependency**. Move `instructor_email` to the `instructors` table.' },
        { t: 'h3', text: 'BCNF in one example' },
        { t: 'p', text: 'Table `student_teaching(student, subject, teacher)` where each teacher teaches only one subject, and a student has one teacher per subject. Keys: `(student, subject)` and `(student, teacher)`. But `teacher → subject`, and `teacher` alone is **not** a key — a BCNF violation. Split into `teacher_subject(teacher, subject)` and `student_teacher(student, teacher)`.' },
        { t: 'table', title: 'Normal forms at a glance', head: ['Form', 'Rule', 'Kills'], rows: [
          ['1NF', 'Atomic cells, a key exists', 'Lists in a cell, repeating columns'],
          ['2NF', '1NF + no partial dependence on composite key', 'Duplicate data tied to part of a key'],
          ['3NF', '2NF + no transitive dependence', 'Duplicate data via non-key → non-key'],
          ['BCNF', 'Every determinant is a candidate key', 'Leftover anomalies with overlapping keys'],
        ] },
        { t: 'quiz', q: '`orders(order_id, customer_id, customer_city)` with key `order_id`. Which normal form is violated?', options: ['1NF', '2NF', '3NF (transitive: order_id → customer_id → customer_city)', 'None'], answer: 2, why: 'The key is a single column so 2NF cannot be violated. customer_city depends on customer_id, a non-key column: transitive dependency, a 3NF violation. Move city to a customers table.' },
        { t: 'h', text: 'When to denormalize' },
        { t: 'p', text: 'Normalized designs are great for correctness and writes. Reads that need 6 joins can be slow. Deliberate **denormalization** copies data to make reads cheap — but now *you* must keep copies in sync.' },
        { t: 'cards', items: [
          { icon: '🧮', title: 'Counters / aggregates', text: 'Store `courses.enrolled_count` updated by trigger or app, instead of COUNT(*) on every page view.' },
          { icon: '📸', title: 'Historical snapshots', text: 'An order must keep the price it was bought at. Copy `unit_price` into order_items — that is *correct*, not denormalized.' },
          { icon: '📊', title: 'Reporting tables', text: 'Materialized views or nightly summary tables for dashboards.' },
          { icon: '🧾', title: 'JSONB blobs', text: 'Truly variable attributes (product specs) fit a JSONB column better than 40 sparse columns.' },
        ] },
        { t: 'h', text: 'Design checklist' },
        { t: 'list', ordered: true, items: [
          'Give every table a primary key (surrogate id is fine) and put UNIQUE on natural identifiers.',
          'Declare every foreign key — and index it (Postgres does not auto-index FKs!).',
          'Choose delete behaviour per FK: CASCADE only for true parent-owns-child data.',
          'Add NOT NULL by default; allow NULL only when "unknown" is meaningful.',
          'Use `created_at` / `updated_at` timestamptz columns. Consider soft delete (`deleted_at`) only when you truly need undo/audit.',
          'Name things consistently: plural tables, snake_case columns, `<table_singular>_id` for FKs.',
        ] },
        { t: 'callout', kind: 'interview', title: 'Design question to practise', text: 'Design the database for a food-delivery app: users, restaurants, menu items, orders, order items, delivery partners. Where are the many-to-many relationships? What do you snapshot (price at order time)? What indexes will the "my orders" screen need?' },
        { t: 'qa', title: 'Interview corner', items: [
          { q: 'What is normalization and why do it?', a: 'Organising tables so each fact is stored once, using normal forms (1NF–BCNF). It prevents update, insert and delete anomalies and saves space.' },
          { q: 'Explain 3NF in one line.', a: 'Every non-key attribute depends on the key, the whole key, and nothing but the key.' },
          { q: 'Is denormalization bad?', a: 'No, it is a tradeoff: faster reads in exchange for redundancy and sync risk. Normalize first, denormalize with measurements.' },
          { q: 'How do you model many-to-many?', a: 'A junction (associative) table with FKs to both sides, usually with a composite PK, and any relationship attributes (score, enrolled_at) as extra columns.' },
        ] },
        { t: 'keypoints', items: [
          'Cardinality decides FK placement: FK on the "many" side; many-to-many needs a junction table.',
          'Anomalies (update/insert/delete) are what normalization prevents.',
          '1NF atomic; 2NF no partial dependency; 3NF no transitive dependency; BCNF every determinant is a key.',
          'Denormalize deliberately (counters, snapshots, reporting) and only with evidence.',
          'Always index foreign keys yourself in Postgres.',
        ] },
      ],
    },
    // ───────────────────────── 9
    {
      id: 'indexes-explain', title: 'Indexes & EXPLAIN ANALYZE', minutes: 24, part: 'Part 5 · Design & performance',
      summary: 'How a B-tree finds a row among millions, reading query plans, composite/partial/GIN indexes — and when indexes hurt.',
      blocks: [
        { t: 'h', text: 'The problem: Seq Scan' },
        { t: 'p', text: 'Without an index, to find `WHERE email = \'diya@mail.com\'` Postgres reads **every row** of the table: a **sequential scan**. Fine for 5 students, terrible for 5 million. An **index** is a separate sorted structure that lets the database jump straight to the matching rows.' },
        { t: 'analogy', title: 'Real life me aise samjho', text: 'Textbook ke peeche **index** page hota hai: "Normalization — page 214". Tum poori kitaab nahi padhte, index me dekhte ho aur seedha page 214 kholte ho. Database index bhi yahi hai — par har nayi entry ke saath index ko update bhi karna padta hai (isliye writes thode slow).' },
        { t: 'h', text: 'Inside a B-tree' },
        { t: 'p', text: 'The default index type is a **B-tree** (balanced tree). Data lives in 8 KB **pages**. Each page holds hundreds of keys, so the tree is very wide and very shallow: a table with **millions** of rows needs only about **3–4 levels**, i.e. 3–4 page reads to find any key. Leaf pages are linked left-to-right, which makes range queries (`BETWEEN`, `ORDER BY`) cheap.' },
        { t: 'diagram', kind: 'tree', title: 'B-tree on students.id (simplified: real pages hold hundreds of keys)', root: { label: 'Root  [ 50 | 100 ]', sub: 'one page', children: [
          { label: 'Internal  [ 10 | 25 ]', sub: 'ids < 50', children: [{ label: 'Leaf 1–9 → heap tids' }, { label: 'Leaf 10–24 → heap tids' }, { label: 'Leaf 25–49 → heap tids' }] },
          { label: 'Internal  [ 60 | 80 ]', sub: '50 ≤ ids < 100', children: [{ label: 'Leaf 50–59' }, { label: 'Leaf 60–79' }, { label: 'Leaf 80–99' }] },
          { label: 'Internal  [ 120 ]', sub: 'ids ≥ 100', children: [{ label: 'Leaf 100–119' }, { label: 'Leaf 120+' }] },
        ] } },
        { t: 'list', items: [
          'Search for 65: root says "between 50 and 100" → middle internal page says "60–79" → that leaf holds 65 plus a pointer (**tid**) to the row in the table (the **heap**).',
          'Lookup cost is O(log n) page reads — about 4 even for hundreds of millions of rows.',
          'Inserts keep the tree balanced by splitting full pages. That is the extra write cost of every index.',
        ] },
        { t: 'hand', text: 'Primary key aur UNIQUE constraint ke liye Postgres khud B-tree index banata hai. Foreign key ke liye NAHI banata — wo tumhe khud banana hai.', tone: 'amber' },
        { t: 'h', text: 'Creating indexes' },
        { t: 'code', lang: 'sql', title: 'index variety', code: `-- plain B-tree on a lookup column
CREATE INDEX idx_enrollments_course ON enrollments (course_id);

-- composite: column ORDER matters
CREATE INDEX idx_enroll_course_score ON enrollments (course_id, score DESC);

-- partial: index only the rows you query
CREATE INDEX idx_active_students ON students (email) WHERE deleted_at IS NULL;

-- expression index: case-insensitive email lookup
CREATE INDEX idx_students_lower_email ON students (lower(email));

-- covering: INCLUDE adds payload columns for index-only scans
CREATE INDEX idx_courses_instr ON courses (instructor_id) INCLUDE (title);

-- production: build without blocking writes
CREATE INDEX CONCURRENTLY idx_students_city ON students (city);`, notes: [
          { line: 2, text: 'Index every foreign key you JOIN or filter on' },
          { line: 5, text: 'Good for WHERE course_id = ? and WHERE course_id = ? ORDER BY score DESC. Not for filtering on score alone' },
          { line: 8, text: 'Much smaller and faster than a full index when most rows are irrelevant (soft-deleted, archived)' },
          { line: 11, text: 'The query must use exactly lower(email) = ... to hit this index' },
          { line: 14, text: 'INCLUDE columns are stored in the leaf but not searchable — enables Index Only Scan' },
          { line: 17, text: 'CONCURRENTLY avoids locking out writes (takes longer, cannot run inside a transaction)' },
        ] },
        { t: 'h', text: 'Composite index: the leftmost-prefix rule' },
        { t: 'p', text: 'An index on `(a, b, c)` is sorted by a, then b within a, then c within b — like a phone book sorted by surname, then first name. It helps queries that filter on `a`, or `a,b`, or `a,b,c`. It does **not** help a query on only `b` or `c`.' },
        { t: 'table', title: 'Index on (course_id, score): which queries can use it?', head: ['Query', 'Uses index?', 'Why'], rows: [
          ['`WHERE course_id = 1`', 'Yes', 'Leftmost column'],
          ['`WHERE course_id = 1 AND score > 80`', 'Yes — best case', 'Seek course 1, then range-scan scores'],
          ['`WHERE course_id = 1 ORDER BY score`', 'Yes, and no sort step', 'Index is already ordered'],
          ['`WHERE score > 80`', 'Poorly / no', 'Skips the leading column'],
          ['`WHERE course_id > 1 AND score = 90`', 'Partly', 'Range on first column stops precise use of the second'],
        ] },
        { t: 'callout', kind: 'tip', title: 'Column order rule of thumb', text: 'Put **equality** columns first, then the **range/sort** column last. `(status, created_at)` serves `WHERE status = \'paid\' ORDER BY created_at DESC LIMIT 20` perfectly.' },
        { t: 'h', text: 'Reading EXPLAIN ANALYZE' },
        { t: 'p', text: '`EXPLAIN` shows the plan the planner *intends* to use. `EXPLAIN ANALYZE` actually **runs** the query and adds real timings and row counts. (It really executes — wrap UPDATE/DELETE in a transaction and ROLLBACK.) `EXPLAIN (ANALYZE, BUFFERS)` also shows page reads.' },
        { t: 'code', lang: 'sql', title: 'a lookup with no index (1,000,000 students, email not indexed)', code: `EXPLAIN ANALYZE
SELECT * FROM students WHERE email = 'user777777@mail.com';`, output: `Gather  (cost=1000.00..13880.43 rows=1 width=60) (actual time=48.2..61.9 rows=1 loops=1)
  Workers Planned: 2
  Workers Launched: 2
  ->  Parallel Seq Scan on students  (cost=0.00..12880.33 rows=1 width=60)
        (actual time=39.4..55.1 rows=0 loops=3)
        Filter: (email = 'user777777@mail.com'::text)
        Rows Removed by Filter: 333333
Planning Time: 0.09 ms
Execution Time: 62.1 ms` },
        { t: 'callout', kind: 'remember', title: 'Spot the smell', text: '`Parallel Seq Scan` + `Rows Removed by Filter: 333333` per worker = about a million rows read to return **one**. That is what a missing index looks like.' },
        { t: 'code', lang: 'sql', title: 'same query with an index', code: `-- email is UNIQUE, so Postgres already created students_email_key
EXPLAIN ANALYZE SELECT * FROM students WHERE email = 'user777777@mail.com';`, output: `Index Scan using students_email_key on students  (cost=0.42..8.44 rows=1 width=60)
                                         (actual time=0.031..0.032 rows=1 loops=1)
  Index Cond: (email = 'user777777@mail.com'::text)
Planning Time: 0.11 ms
Execution Time: 0.05 ms` },
        { t: 'p', text: '62 ms became 0.05 ms. `Index Cond` means the index itself did the filtering and nothing was thrown away. Try it with and without an index on your own data: nothing teaches this like watching the number drop.' },
        { t: 'diagram', kind: 'flow', title: 'How to read a plan', steps: [
          { label: 'Innermost first', sub: 'leaf nodes run first', tone: 'violet' },
          { label: 'cost=a..b', sub: 'planner estimate, arbitrary units', tone: 'cyan' },
          { label: 'actual time', sub: 'real ms (ANALYZE only)', tone: 'pink' },
          { label: 'rows: est vs actual', sub: 'big mismatch = stale stats', tone: 'amber' },
          { label: 'loops', sub: 'multiply time by loops', tone: 'green' },
        ] },
        { t: 'table', title: 'Scan node types', head: ['Node', 'Meaning', 'Good when'], rows: [
          ['`Seq Scan`', 'Read the whole table', 'Table is small, or you need most rows'],
          ['`Index Scan`', 'Walk index, fetch each row from heap', 'Few rows match'],
          ['`Index Only Scan`', 'Answer entirely from the index (needs visibility map to be fresh)', 'All needed columns are in the index'],
          ['`Bitmap Index Scan` + `Bitmap Heap Scan`', 'Collect matching row locations, then read heap pages in order', 'Medium selectivity, or combining several indexes (OR / AND)'],
        ] },
        { t: 'quiz', q: 'A query returns 60% of a table. What will the planner most likely do even if an index exists?', options: ['Use the index anyway, indexes are always faster', 'Do a Seq Scan, because reading almost everything randomly via the index is slower', 'Refuse to run', 'Rebuild the index first'], answer: 1, why: 'Index lookups do random I/O per row. When a large fraction of the table is needed, one sequential pass is cheaper. The planner estimates this from statistics.' },
        { t: 'h', text: 'When indexes do NOT help (or hurt)' },
        { t: 'compare', left: { title: 'Index is ignored / useless', tone: 'bad', items: ['`WHERE lower(email) = ...` with an index on plain `email`', '`WHERE name LIKE \'%arav\'` (leading wildcard)', '`WHERE city = 123` type mismatches that force casts', 'Very low selectivity columns (boolean, gender)', 'Tiny tables'] }, right: { title: 'Index costs you', tone: 'neutral', items: ['Every INSERT/UPDATE/DELETE must also update each index', 'Disk space and memory (cache) usage', 'Slower bulk loads — drop and recreate indexes for huge imports', 'Too many overlapping indexes confuse maintenance', 'Unused indexes: check `pg_stat_user_indexes`'] } },
        { t: 'callout', kind: 'mistake', title: 'Function on the column kills the index', text: '`WHERE date(joined_at) = \'2026-01-01\'` cannot use an index on `joined_at`. Rewrite as a range: `WHERE joined_at >= \'2026-01-01\' AND joined_at < \'2026-01-02\'`. Same for `WHERE fee + 100 > 1500` — move the arithmetic to the constant side.' },
        { t: 'h', text: 'Other index types' },
        { t: 'table', title: 'Postgres index types', head: ['Type', 'Good for', 'Example'], rows: [
          ['**B-tree** (default)', '`= < > BETWEEN`, ORDER BY, prefix LIKE `\'abc%\'`', 'ids, emails, dates'],
          ['**Hash**', 'Only equality', 'Rarely better than B-tree'],
          ['**GIN**', '"Contains" over multi-value data: JSONB, arrays, full-text', '`CREATE INDEX ON events USING gin (payload)`'],
          ['**GiST**', 'Geometry, ranges, nearest-neighbour', 'PostGIS, exclusion constraints'],
          ['**BRIN**', 'Huge append-only tables where values correlate with physical order (timestamps)', 'Tiny index on a log table'],
          ['**HNSW / IVFFlat**', 'Vector similarity (pgvector extension)', 'AI embeddings search'],
        ] },
        { t: 'h', text: 'Keeping the planner informed' },
        { t: 'p', text: 'The planner decides using **statistics** (row counts, value distributions) gathered by `ANALYZE`. Autovacuum does this in the background, but after a bulk load run `ANALYZE table;` yourself. Also: Postgres has **MVCC** (next lecture), so dead row versions pile up until `VACUUM` cleans them; autovacuum handles it, and long-running transactions can block it.' },
        { t: 'code', lang: 'sql', title: 'practical toolbox', code: `ANALYZE students;                          -- refresh statistics
EXPLAIN (ANALYZE, BUFFERS) SELECT ...;     -- plan + real I/O

-- indexes never used since stats reset
SELECT relname, indexrelname, idx_scan
FROM pg_stat_user_indexes
WHERE idx_scan = 0;

-- biggest tables and their index overhead
SELECT relname, pg_size_pretty(pg_total_relation_size(relid)) AS total
FROM pg_catalog.pg_statio_user_tables
ORDER BY pg_total_relation_size(relid) DESC LIMIT 5;`, notes: [
          { line: 1, text: 'Bad statistics produce bad plans — first thing to check when a plan looks silly' },
          { line: 7, text: 'idx_scan = 0 over a long period suggests a dead index you pay for on every write (keep PK/UNIQUE ones!)' },
        ] },
        { t: 'qa', title: 'Interview corner', items: [
          { q: 'What is an index and how does it speed up queries?', a: 'A separate sorted data structure (usually a B-tree) mapping column values to row locations. Lookups become O(log n) page reads instead of scanning the whole table.' },
          { q: 'Clustered vs non-clustered index — what about Postgres?', a: 'In engines like SQL Server/MySQL InnoDB, a clustered index *is* the table, sorted by key. Postgres stores table rows in an unordered heap and every index is secondary; `CLUSTER` reorders once but does not maintain order.' },
          { q: 'Does the order of columns in a composite index matter?', a: 'Yes. It supports the leftmost prefixes. Put equality columns first and range/sort column last.' },
          { q: 'Why not index every column?', a: 'Each index slows writes, takes space and cache, and many are never used. Index for your real query patterns, verified with EXPLAIN.' },
        ] },
        { t: 'keypoints', items: [
          'B-tree = wide, shallow, balanced; 3–4 page reads to find any row among millions.',
          'PK and UNIQUE get indexes automatically; foreign keys do not.',
          'Composite indexes follow the leftmost-prefix rule; equality columns first.',
          'EXPLAIN ANALYZE: compare estimated vs actual rows; look for Seq Scans removing millions of rows.',
          'Wrapping an indexed column in a function, or a leading `%`, defeats a B-tree. Use expression indexes or trigram/GIN.',
          'Partial, covering (INCLUDE), GIN, GiST, BRIN solve specific problems. Every index taxes writes.',
        ] },
      ],
    },
    // ───────────────────────── 10
    {
      id: 'transactions-acid-mvcc', title: 'Transactions, ACID, isolation & MVCC', minutes: 24, part: 'Part 6 · Correctness & concurrency',
      summary: 'Atomic money transfers, the four ACID guarantees, isolation levels and anomalies, MVCC snapshots, row locks and deadlocks.',
      blocks: [
        { t: 'h', text: 'A transaction is an all-or-nothing unit' },
        { t: 'p', text: 'Transfer ₹500 from Aarav\'s wallet to Diya\'s: two UPDATEs (on a small `wallets(student_id, balance)` table). If the server crashes between them, ₹500 vanishes. A **transaction** groups statements so they either **all** take effect (`COMMIT`) or **none** do (`ROLLBACK`).' },
        { t: 'code', lang: 'sql', title: 'money transfer', code: `BEGIN;

UPDATE wallets SET balance = balance - 500 WHERE student_id = 1;
UPDATE wallets SET balance = balance + 500 WHERE student_id = 2;

COMMIT;       -- or ROLLBACK; to undo everything since BEGIN`, notes: [
          { line: 1, text: 'Starts a transaction. Outside BEGIN every statement is its own auto-committed transaction' },
          { line: 3, text: 'Nothing here is visible to other sessions yet' },
          { line: 6, text: 'COMMIT makes both changes durable and visible together' },
        ] },
        { t: 'diagram', kind: 'flow', title: 'Transaction lifecycle', steps: [
          { label: 'BEGIN', tone: 'violet' }, { label: 'statements', sub: 'changes are private', tone: 'cyan' },
          { label: 'COMMIT', sub: 'write WAL, flush, visible', tone: 'green' },
        ], edges: ['', 'success'] },
        { t: 'diagram', kind: 'flow', title: 'Failure path', steps: [
          { label: 'BEGIN', tone: 'violet' }, { label: 'statements', tone: 'cyan' }, { label: 'error / ROLLBACK', sub: 'all changes discarded', tone: 'red' },
        ], edges: ['', 'fails'] },
        { t: 'h', text: 'ACID' },
        { t: 'cards', items: [
          { icon: '⚛️', title: 'Atomicity', text: 'All statements succeed or none do. Failed halfway = rolled back.' },
          { icon: '✅', title: 'Consistency', text: 'A transaction moves the DB from one valid state to another — constraints (CHECK, FK, UNIQUE) always hold at commit.' },
          { icon: '🔒', title: 'Isolation', text: 'Concurrent transactions do not see each other\'s half-done work (to a degree set by the isolation level).' },
          { icon: '💾', title: 'Durability', text: 'Once COMMIT returns, data survives a crash. Postgres writes to the **WAL** (write-ahead log) and fsyncs before acknowledging.' },
        ] },
        { t: 'hand', text: 'Interview tip: "Consistency" ka matlab yahan app-level rules nahi, DB constraints hain. Aur "C" baaki teen (A, I, D) ke upar depend karta hai.', tone: 'violet' },
        { t: 'h', text: 'Concurrency anomalies' },
        { t: 'p', text: 'When many sessions touch the same data, strange things can happen. Names to know:' },
        { t: 'table', title: 'Anomalies', head: ['Anomaly', 'What happens', 'Example'], rows: [
          ['**Dirty read**', 'You read data another transaction has not committed (and may roll back)', 'See a balance of ₹500 that is later rolled back'],
          ['**Non-repeatable read**', 'Re-reading the same row gives a different value', 'balance 1000 then 800 inside one transaction'],
          ['**Phantom read**', 'Re-running a range query returns new/missing rows', '`COUNT(*) WHERE city = \'Pune\'` goes from 2 to 3'],
          ['**Lost update**', 'Two read-modify-write cycles overwrite each other', 'Both read stock = 10, both write 9'],
          ['**Write skew**', 'Two transactions each read overlapping data, then write different rows, breaking a rule', 'Two doctors both go off-call, leaving nobody on call'],
        ] },
        { t: 'h', text: 'Isolation levels in Postgres' },
        { t: 'table', title: 'SQL standard levels vs what Postgres really does', head: ['Level', 'Dirty read', 'Non-repeatable', 'Phantom', 'Postgres notes'], rows: [
          ['READ UNCOMMITTED', 'No*', 'Possible', 'Possible', '*Postgres treats it as READ COMMITTED — dirty reads never happen'],
          ['**READ COMMITTED** (default)', 'No', 'Possible', 'Possible', 'Each statement sees data committed before *that statement* started'],
          ['REPEATABLE READ', 'No', 'No', 'No (Postgres)', 'One snapshot for the whole transaction. May fail with "could not serialize access" — retry'],
          ['SERIALIZABLE', 'No', 'No', 'No', 'Behaves as if transactions ran one at a time (SSI). Detects write skew; you must retry on error 40001'],
        ] },
        { t: 'code', lang: 'sql', title: 'choosing a level', code: `BEGIN ISOLATION LEVEL REPEATABLE READ;
SELECT balance FROM wallets WHERE student_id = 1;   -- 1000
-- ... another session commits balance = 800 ...
SELECT balance FROM wallets WHERE student_id = 1;   -- still 1000 (same snapshot)
COMMIT;`, notes: [
          { line: 1, text: 'Or SET TRANSACTION ISOLATION LEVEL ... as the first statement' },
          { line: 4, text: 'Under READ COMMITTED this second SELECT would return 800' },
        ] },
        { t: 'h', text: 'MVCC — how Postgres does it without blocking readers' },
        { t: 'p', text: '**Multi-Version Concurrency Control**: an UPDATE never overwrites a row in place. It writes a **new version** of the row and marks the old one as expired. Each row version carries two hidden columns: `xmin` (transaction that created it) and `xmax` (transaction that deleted/replaced it). A query takes a **snapshot** and sees only the versions that were committed when the snapshot was taken.' },
        { t: 'diagram', kind: 'seq', title: 'Reader is never blocked by a writer', actors: ['Session A (reader)', 'Table (row versions)', 'Session B (writer)'], messages: [
          { from: 0, to: 1, text: 'BEGIN; SELECT balance → sees v1 = 1000' },
          { from: 2, to: 1, text: 'UPDATE → creates v2 = 800 (v1.xmax = txB)' },
          { from: 2, to: 1, text: 'COMMIT' },
          { from: 0, to: 1, text: 'SELECT again (READ COMMITTED) → v2 = 800' },
          { from: 1, to: 0, text: 'with REPEATABLE READ you would still see v1', dashed: true },
        ] },
        { t: 'callout', kind: 'info', title: 'Readers do not block writers, writers do not block readers', text: 'That is MVCC\'s big win. Two *writers* on the **same row** still queue up. The price of MVCC: old row versions pile up as "dead tuples". **VACUUM** (run automatically by autovacuum) reclaims them. Table bloat and long-open transactions that stop vacuum are common production issues.' },
        { t: 'h', text: 'Locks: row-level, explicit, and deadlocks' },
        { t: 'p', text: 'UPDATE and DELETE take a **row lock** until the transaction ends. A second writer on that row waits. To read-then-write safely (avoid lost updates), lock the row first:' },
        { t: 'code', lang: 'sql', title: 'safe read-modify-write', code: `BEGIN;
SELECT balance FROM wallets WHERE student_id = 1 FOR UPDATE;   -- lock row
-- app checks balance >= 500 ...
UPDATE wallets SET balance = balance - 500 WHERE student_id = 1;
COMMIT;

-- queue workers: grab jobs without waiting on each other
SELECT id FROM jobs
WHERE status = 'pending'
ORDER BY id
LIMIT 1
FOR UPDATE SKIP LOCKED;`, notes: [
          { line: 2, text: 'FOR UPDATE locks the selected rows; competing transactions wait here' },
          { line: 4, text: 'Often you can avoid the explicit lock: UPDATE ... SET balance = balance - 500 WHERE balance >= 500 is atomic by itself' },
          { line: 12, text: 'SKIP LOCKED makes Postgres a decent job queue — each worker gets a different row' },
        ] },
        { t: 'diagram', kind: 'seq', title: 'Classic deadlock', actors: ['Txn 1', 'Row A', 'Row B', 'Txn 2'], messages: [
          { from: 0, to: 1, text: 'locks A' }, { from: 3, to: 2, text: 'locks B' },
          { from: 0, to: 2, text: 'wants B … waits' }, { from: 3, to: 1, text: 'wants A … waits' },
          { from: 1, to: 0, text: 'DEADLOCK: Postgres aborts one txn (error 40P01)', dashed: true },
        ] },
        { t: 'callout', kind: 'tip', title: 'Avoiding deadlocks', text: 'Always touch rows in a **consistent order** (e.g. lower student_id first). Keep transactions short. Retry on deadlock (40P01) and serialization failure (40001).' },
        { t: 'quiz', q: 'Default Postgres isolation level is READ COMMITTED. In a single transaction you `SELECT COUNT(*)` twice and another session commits an INSERT in between. What do you see?', options: ['Same count both times', 'Second count is higher (phantom row)', 'An error is thrown', 'The second SELECT blocks until you commit'], answer: 1, why: 'Under READ COMMITTED every statement gets a fresh snapshot, so the newly committed row appears. Use REPEATABLE READ for one stable snapshot.' },
        { t: 'h', text: 'Other useful pieces' },
        { t: 'list', items: [
          '**SAVEPOINT** lets you roll back part of a transaction: `SAVEPOINT s1; ... ROLLBACK TO s1;`.',
          '**Advisory locks** (`pg_advisory_xact_lock(key)`) are app-defined mutexes — e.g. "only one cron instance runs".',
          'One failed statement inside a transaction puts it in an **aborted** state: everything until ROLLBACK errors with "current transaction is aborted".',
          '**Optimistic concurrency**: add a `version` column; `UPDATE ... WHERE id = $1 AND version = $2` and check the affected row count.',
          '**Idempotency keys** + unique constraints make retries safe in payment-style APIs.',
        ] },
        { t: 'qa', title: 'Interview corner', items: [
          { q: 'Explain ACID with an example.', a: 'Bank transfer: Atomicity (debit and credit both happen or neither), Consistency (CHECK balance >= 0 holds), Isolation (another session never sees the money missing from both accounts), Durability (after COMMIT a crash does not lose it).' },
          { q: 'What is MVCC?', a: 'Instead of locking rows for readers, the DB keeps multiple row versions and each transaction reads from a snapshot. Readers never block writers and vice versa. Dead versions are cleaned up by VACUUM.' },
          { q: 'What does Postgres use as default isolation level and what are its limits?', a: 'READ COMMITTED. Each statement sees the latest committed data, so non-repeatable reads and phantoms can occur inside a transaction.' },
          { q: 'How do you prevent a lost update?', a: 'Use `SELECT ... FOR UPDATE`, atomic `SET x = x - n` statements, optimistic version checks, or REPEATABLE READ/SERIALIZABLE with retry.' },
          { q: 'What is a deadlock and how does Postgres handle it?', a: 'Two transactions each hold a lock the other needs. Postgres detects the cycle (after `deadlock_timeout`, 1s default), aborts one transaction with an error, and the other proceeds. The app should retry.' },
        ] },
        { t: 'keypoints', items: [
          'BEGIN … COMMIT/ROLLBACK groups statements atomically. Postgres even makes DDL transactional.',
          'ACID: Atomicity, Consistency, Isolation, Durability (via WAL).',
          'Default READ COMMITTED; REPEATABLE READ = snapshot per transaction; SERIALIZABLE needs retries.',
          'MVCC keeps row versions (xmin/xmax); readers never block writers; VACUUM cleans dead versions.',
          '`SELECT … FOR UPDATE` locks rows; `SKIP LOCKED` powers queues; lock in consistent order to avoid deadlocks.',
        ] },
      ],
    },
    // ───────────────────────── 11
    {
      id: 'jsonb-search-extensions', title: 'JSONB, full-text search & extensions', minutes: 18, part: 'Part 7 · Postgres superpowers',
      summary: 'Document-style data inside SQL, real search without Elasticsearch, views, and extensions like pg_trgm and pgvector.',
      blocks: [
        { t: 'h', text: 'JSONB — flexible data, still in Postgres' },
        { t: 'p', text: 'Postgres has two JSON types. `json` stores the raw text. **`jsonb`** stores a parsed binary form: slightly slower to insert, much faster to query, **indexable**. Always pick `jsonb` unless you need to preserve key order and whitespace exactly.' },
        { t: 'p', text: 'Good use: attributes that genuinely vary per row (course extras, webhook payloads, user preferences). Bad use: stuffing your core relational columns into JSON to "avoid migrations" — you lose constraints, types and joins.' },
        { t: 'code', lang: 'sql', title: 'working with jsonb', code: `ALTER TABLE courses ADD COLUMN meta jsonb NOT NULL DEFAULT '{}';

UPDATE courses SET meta = '{"level":"beginner","tags":["sql","db"],"syllabus":{"weeks":6}}'
WHERE title = 'SQL Basics';

SELECT title,
       meta -> 'syllabus'            AS syllabus_json,   -- keeps json type
       meta -> 'syllabus' ->> 'weeks' AS weeks_text,      -- ->> returns text
       (meta #>> '{syllabus,weeks}')::int AS weeks_int,   -- path operator
       meta -> 'tags' ->> 0          AS first_tag
FROM courses WHERE meta @> '{"level":"beginner"}';          -- containment

UPDATE courses SET meta = jsonb_set(meta, '{syllabus,weeks}', '8') WHERE title = 'SQL Basics';
UPDATE courses SET meta = meta || '{"certificate":true}';   -- merge keys
UPDATE courses SET meta = meta - 'certificate';             -- remove key`, notes: [
          { line: 7, text: '-> returns jsonb (chainable); ->> returns text (end of the chain)' },
          { line: 9, text: '#>> walks a path of keys; cast to the type you need' },
          { line: 11, text: '@> means "contains": left JSON includes right JSON. This is the operator GIN indexes accelerate' },
          { line: 13, text: 'jsonb_set replaces a nested value without rewriting the whole object in your app code' },
          { line: 14, text: '|| merges, - deletes a key' },
        ] },
        { t: 'table', title: 'JSONB operator cheat-sheet', head: ['Operator', 'Meaning', 'Example'], rows: [
          ['`->`', 'Get field/element as jsonb', '`meta -> \'tags\'`'],
          ['`->>`', 'Get field/element as text', '`meta ->> \'level\'`'],
          ['`#>` / `#>>`', 'Get at path', '`meta #>> \'{syllabus,weeks}\'`'],
          ['`@>` / `<@`', 'Contains / is contained by', '`meta @> \'{"level":"beginner"}\'`'],
          ['`?` / `?|` / `?&`', 'Key exists / any / all', '`meta ? \'tags\'`'],
          ['`||`', 'Concatenate/merge', '`meta || \'{"a":1}\'`'],
          ['`-`', 'Delete key / array element', '`meta - \'a\'`'],
          ['`@?` / `@@`', 'SQL/JSON path query', '`meta @? \'$.tags[*] ? (@ == "sql")\'`'],
        ] },
        { t: 'code', lang: 'sql', title: 'indexing jsonb', code: `-- whole-document GIN: supports @>, ?, ?|, ?&
CREATE INDEX idx_courses_meta ON courses USING gin (meta);

-- smaller/faster, supports only @> and path ops
CREATE INDEX idx_courses_meta_p ON courses USING gin (meta jsonb_path_ops);

-- one hot key? a plain B-tree expression index is best
CREATE INDEX idx_courses_level ON courses ((meta ->> 'level'));`, notes: [
          { line: 2, text: 'GIN = inverted index: maps every key/value to the rows containing it' },
          { line: 8, text: 'For equality/range on ONE known key, B-tree on the expression beats GIN. Query must use the same expression' },
        ] },
        { t: 'hand', text: 'Rule: jo field tum WHERE/JOIN/ORDER BY me baar baar use karte ho, usko proper column banao. JSONB sirf "baaki sab" ke liye.', tone: 'amber' },
        { t: 'h', text: 'Full-text search' },
        { t: 'p', text: '`LIKE \'%sql%\'` is slow and dumb: no stemming ("running" ≠ "run"), no ranking. Postgres has real full-text search: text → **tsvector** (normalised, stemmed words with positions) and a search string → **tsquery**, matched with `@@`.' },
        { t: 'diagram', kind: 'flow', title: 'How full-text search works', steps: [
          { label: 'Raw text', sub: '"Learning SQL joins quickly"', tone: 'violet' },
          { label: 'Parse + stem + drop stop-words', sub: "'join':3 'learn':1 'quick':4 'sql':2", tone: 'cyan' },
          { label: 'tsvector (GIN indexed)', tone: 'pink' },
          { label: 'query: websearch_to_tsquery', sub: "'join sql'", tone: 'amber' },
          { label: 'Match @@ + rank', tone: 'green' },
        ] },
        { t: 'code', lang: 'sql', title: 'search over course titles + descriptions', code: `ALTER TABLE courses ADD COLUMN description text;

ALTER TABLE courses ADD COLUMN search tsvector
  GENERATED ALWAYS AS (
    setweight(to_tsvector('english', coalesce(title, '')), 'A') ||
    setweight(to_tsvector('english', coalesce(description, '')), 'B')
  ) STORED;

CREATE INDEX idx_courses_search ON courses USING gin (search);

SELECT title,
       ts_rank(search, q) AS rank,
       ts_headline('english', description, q) AS snippet
FROM courses, websearch_to_tsquery('english', 'sql OR "data modeling" -mongo') AS q
WHERE search @@ q
ORDER BY rank DESC
LIMIT 10;`, notes: [
          { line: 3, text: 'Generated column: Postgres keeps it in sync automatically' },
          { line: 5, text: 'Weight A (title) ranks higher than B (description)' },
          { line: 9, text: 'GIN index makes @@ fast over millions of rows' },
          { line: 13, text: 'ts_headline highlights matched words in a snippet' },
          { line: 14, text: 'websearch_to_tsquery understands user-friendly syntax: quotes for phrases, OR, and -word to exclude' },
        ] },
        { t: 'callout', kind: 'tip', title: 'Typo-tolerant "contains" search with pg_trgm', text: '`CREATE EXTENSION pg_trgm; CREATE INDEX ON students USING gin (name gin_trgm_ops);` makes `ILIKE \'%arav%\'` and fuzzy `name % \'Arrav\'` fast. Great for autocomplete boxes.' },
        { t: 'h', text: 'Arrays, views and materialized views' },
        { t: 'code', lang: 'sql', title: 'handy features', code: `-- arrays
ALTER TABLE students ADD COLUMN skills text[] DEFAULT '{}';
UPDATE students SET skills = ARRAY['sql','node'] WHERE id = 1;
SELECT name FROM students WHERE 'sql' = ANY (skills);
SELECT name FROM students WHERE skills @> ARRAY['sql','node'];

-- view: a saved query, always fresh
CREATE VIEW course_stats AS
SELECT c.id, c.title, COUNT(e.student_id) AS enrolled, ROUND(AVG(e.score),1) AS avg_score
FROM courses c LEFT JOIN enrollments e ON e.course_id = c.id
GROUP BY c.id;

-- materialized view: saved RESULT, refresh on demand
CREATE MATERIALIZED VIEW daily_signups AS
SELECT date_trunc('day', joined_at) AS day, COUNT(*) AS n FROM students GROUP BY 1;
REFRESH MATERIALIZED VIEW CONCURRENTLY daily_signups;  -- needs a UNIQUE index on it`, notes: [
          { line: 4, text: 'ANY checks if the value equals any element' },
          { line: 5, text: '@> on arrays = contains all' },
          { line: 8, text: 'A view stores no data. It is a name for a query — good for abstraction and permissions' },
          { line: 14, text: 'A materialized view stores the computed rows physically: fast reads, stale until refreshed' },
          { line: 16, text: 'CONCURRENTLY refreshes without blocking readers' },
        ] },
        { t: 'h', text: 'Extensions — Postgres is a platform' },
        { t: 'p', text: '`CREATE EXTENSION name;` loads extra types, functions and index methods into your database. On managed services (Neon, Supabase, RDS) most popular ones are one command away.' },
        { t: 'table', title: 'Extensions worth knowing', head: ['Extension', 'Adds', 'Why you care'], rows: [
          ['`pgcrypto`', 'Hashing, `gen_random_uuid()`', 'UUIDs, token hashing'],
          ['`pg_trgm`', 'Trigram similarity + fuzzy LIKE indexes', 'Autocomplete, typo tolerance'],
          ['`pg_stat_statements`', 'Per-query execution statistics', 'Find your slowest, most frequent queries'],
          ['`PostGIS`', 'Geospatial types and queries', '"Restaurants within 3 km"'],
          ['`citext`', 'Case-insensitive text type', 'Emails without lower() everywhere'],
          ['`pgvector`', 'Vector type + similarity search', 'Embeddings for semantic search and RAG'],
        ] },
        { t: 'h3', text: 'pgvector in 20 seconds' },
        { t: 'p', text: 'AI apps turn text into **embeddings** (arrays of, say, 1536 floats). Similar meaning = nearby vectors. With pgvector you store them next to your normal data and find nearest neighbours in SQL — no separate vector DB needed for many apps.' },
        { t: 'code', lang: 'sql', title: 'semantic search sketch', code: `CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE lesson_chunks (
  id        bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  course_id integer REFERENCES courses(id),
  content   text NOT NULL,
  embedding vector(1536)
);

CREATE INDEX ON lesson_chunks USING hnsw (embedding vector_cosine_ops);

-- $1 = embedding of the user's question, computed by your app
SELECT content, 1 - (embedding <=> $1) AS similarity
FROM lesson_chunks
WHERE course_id = 1
ORDER BY embedding <=> $1
LIMIT 5;`, notes: [
          { line: 7, text: 'The dimension must match your embedding model' },
          { line: 10, text: 'HNSW = approximate nearest-neighbour index: fast, very good recall, uses more memory to build' },
          { line: 13, text: '<=> is cosine distance (<-> is L2, <#> negative inner product). Smaller = more similar' },
          { line: 15, text: 'You can mix vector search with ordinary WHERE filters and joins — that is the big advantage' },
        ] },
        { t: 'quiz', q: 'You often run `WHERE meta @> \'{"level":"beginner"}\'` on a big jsonb column. Best index?', options: ['B-tree on meta', 'GIN on meta', 'Hash on meta', 'No index will help'], answer: 1, why: 'B-tree cannot answer "contains" over a document. GIN (jsonb_ops or jsonb_path_ops) indexes the keys/values inside the document and supports @>.' },
        { t: 'qa', title: 'Interview corner', items: [
          { q: 'json vs jsonb?', a: '`json` keeps the exact text (order, duplicates, whitespace) and is re-parsed on each use. `jsonb` is binary, deduplicates keys, supports GIN indexes and many more operators. Use jsonb by default.' },
          { q: 'View vs materialized view?', a: 'A view is a stored query run each time (always current). A materialized view stores the results on disk, is fast to read, and must be refreshed.' },
          { q: 'Postgres or MongoDB for flexible data?', a: 'If your data is mostly relational with some flexible fields, Postgres + JSONB gives you transactions, joins and constraints plus flexibility. If your entire model is deeply nested documents with little cross-document relation, a document DB can fit; but many teams find Postgres enough.' },
        ] },
        { t: 'keypoints', items: [
          'Use `jsonb` for variable attributes; keep hot, queried fields as real columns.',
          '`->` jsonb, `->>` text, `@>` contains; GIN indexes accelerate containment.',
          'Full-text search: tsvector + tsquery + `@@`, with a GIN index and a generated column.',
          'Views = saved queries; materialized views = saved results needing REFRESH.',
          'Extensions (pg_trgm, PostGIS, pgvector…) turn Postgres into a search, geo and vector engine.',
        ] },
      ],
    },
    // ───────────────────────── 12
    {
      id: 'postgres-from-node', title: 'Postgres from Node.js, migrations & Neon', minutes: 22, part: 'Part 8 · Real-world usage',
      summary: 'The pg driver, parameterized queries, connection pooling, transactions in code, migrations, and serverless Postgres on Neon.',
      blocks: [
        { t: 'h', text: 'The stack: Express → pg → Postgres' },
        { t: 'diagram', kind: 'seq', title: 'One API request', actors: ['Browser', 'Express route', 'pg Pool', 'Postgres'], messages: [
          { from: 0, to: 1, text: 'GET /courses/1/students' },
          { from: 1, to: 2, text: 'pool.query(sql, [1])' },
          { from: 2, to: 3, text: 'reuse an open connection' },
          { from: 3, to: 2, text: 'rows', dashed: true },
          { from: 2, to: 1, text: '{ rows, rowCount }', dashed: true },
          { from: 1, to: 0, text: 'JSON response', dashed: true },
        ] },
        { t: 'h', text: 'Connecting with node-postgres (pg)' },
        { t: 'code', lang: 'js', title: 'db.js', code: `import pg from 'pg';

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  max: 10,                       // connections held by THIS process
  idleTimeoutMillis: 30_000,
  connectionTimeoutMillis: 5_000,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: true } : false,
});

pool.on('error', (err) => console.error('Idle client error', err));

export const query = (text, params) => pool.query(text, params);
export default pool;`, notes: [
          { line: 3, text: 'A Pool keeps a set of open connections. Opening a Postgres connection is expensive (TCP + TLS + auth, a whole backend process) — never connect per request' },
          { line: 4, text: 'Keep the URL in an environment variable, never in git' },
          { line: 5, text: 'Postgres has a connection limit (default max_connections = 100). 10 app instances x max 10 = 100: plan it!' },
          { line: 7, text: 'Fail fast instead of hanging when the pool is exhausted' },
          { line: 8, text: 'Cloud databases require TLS; Neon, Supabase etc. give you a URL with sslmode=require' },
          { line: 11, text: 'Without this listener an error on an idle connection can crash your process' },
        ] },
        { t: 'h', text: 'Parameterized queries — SQL injection killer' },
        { t: 'compare', left: { title: 'NEVER: string building', tone: 'bad', lang: 'js', code: `const { rows } = await query(
  \`SELECT * FROM students WHERE email = '\${req.query.email}'\`
);
// ?email=x' OR '1'='1  → returns EVERY student
// ?email=x'; DROP TABLE students; --` }, right: { title: 'ALWAYS: placeholders', tone: 'good', lang: 'js', code: `const { rows } = await query(
  'SELECT * FROM students WHERE email = $1',
  [req.query.email]
);
// value travels separately from the SQL text;
// it can never be parsed as SQL` } },
        { t: 'callout', kind: 'warn', title: 'Placeholders are for VALUES only', text: 'You cannot parameterize table names, column names or `ORDER BY` direction (`ORDER BY $1` sorts by the constant). For those, whitelist in code: `const col = {name:\'name\', score:\'score\'}[req.query.sort] ?? \'id\'`, then interpolate the whitelisted string.' },
        { t: 'code', lang: 'js', title: 'routes/courses.js', code: `import express from 'express';
import { query } from '../db.js';
const router = express.Router();

router.get('/:id/students', async (req, res, next) => {
  try {
    const { rows } = await query(
      \`SELECT s.id, s.name, e.score
         FROM enrollments e
         JOIN students s ON s.id = e.student_id
        WHERE e.course_id = $1
        ORDER BY e.score DESC NULLS LAST
        LIMIT $2 OFFSET $3\`,
      [req.params.id, 20, 0]
    );
    res.json(rows);
  } catch (err) { next(err); }
});

router.post('/', async (req, res, next) => {
  const { title, fee } = req.body;
  try {
    const { rows } = await query(
      'INSERT INTO courses (title, fee) VALUES ($1, $2) RETURNING *',
      [title, fee]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    if (err.code === '23505') return res.status(409).json({ error: 'Already exists' });
    if (err.code === '23514') return res.status(400).json({ error: 'Invalid value' });
    next(err);
  }
});

export default router;`, notes: [
          { line: 8, text: 'Template literal is fine for static SQL text; $1.. keep user input out of it' },
          { line: 13, text: 'Same parameter style for LIMIT/OFFSET. pg sends values as text and Postgres coerces them' },
          { line: 14, text: 'Params array maps to $1, $2, $3 in order. The result is { rows, rowCount, fields }; rows is an array of plain objects' },
          { line: 24, text: 'RETURNING gives you the created row including id and defaults in ONE round trip' },
          { line: 29, text: 'Postgres error codes: 23505 unique_violation, 23503 foreign_key_violation, 23502 not_null, 23514 check_violation' },
        ] },
        { t: 'callout', kind: 'mistake', title: 'Type surprises', text: '`bigint` and `numeric` come back as **strings** in `pg` (JS numbers cannot hold them safely), and `timestamptz` comes back as a JS `Date`. Cast in SQL (`COUNT(*)::int`, `fee::float8` for display) or configure `pg.types.setTypeParser`.' },
        { t: 'h', text: 'Transactions in code — use ONE client' },
        { t: 'p', text: '`pool.query` may run each call on a **different** connection, so BEGIN and COMMIT would land on different sessions. For transactions, check out one client and release it in `finally`.' },
        { t: 'code', lang: 'js', title: 'enrollStudent.js', code: `import pool from './db.js';

export async function enroll(studentId, courseId) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const { rows: [course] } = await client.query(
      'SELECT fee FROM courses WHERE id = $1 FOR UPDATE', [courseId]);
    if (!course) throw new Error('No such course');

    await client.query(
      'UPDATE wallets SET balance = balance - $1 WHERE student_id = $2 AND balance >= $1',
      [course.fee, studentId]);
    await client.query(
      'INSERT INTO enrollments (student_id, course_id) VALUES ($1, $2)',
      [studentId, courseId]);

    await client.query('COMMIT');
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}`, notes: [
          { line: 4, text: 'Borrow one connection from the pool' },
          { line: 6, text: 'All statements below share this session, so they share the transaction' },
          { line: 8, text: 'FOR UPDATE keeps the fee row steady while we work' },
          { line: 12, text: 'balance >= $1 makes the debit conditional and atomic. Check rowCount to detect "insufficient funds"' },
          { line: 20, text: 'Any error → undo everything, then rethrow so the caller sees it' },
          { line: 23, text: 'ALWAYS release in finally, else you leak connections and the pool eventually freezes' },
        ] },
        { t: 'hand', text: 'Connection leak ek silent killer hai: client.release() bhoole toh 10 requests ke baad app hang. Hamesha finally me.', tone: 'pink' },
        { t: 'h', text: 'Migrations — version control for your schema' },
        { t: 'p', text: 'Never change production schema by typing SQL by hand. A **migration** is a numbered, ordered script (`001_create_students.sql`) that moves the schema forward; a tool records which ones ran. Everybody — laptop, CI, staging, production — ends up with the same schema.' },
        { t: 'table', title: 'Migration tooling in the Node world', head: ['Tool', 'Style', 'Pick when'], rows: [
          ['`node-pg-migrate`', 'Plain SQL or JS migrations, up/down', 'You like raw SQL and a small tool'],
          ['**Drizzle** (`drizzle-kit`)', 'TypeScript schema → generated SQL migrations, typed query builder', 'TS project, SQL-like type-safe queries'],
          ['**Prisma** (`prisma migrate`)', 'Schema file → migrations, big ORM client', 'You want an ORM with generated types'],
          ['`Knex` migrations', 'JS migration files + query builder', 'Existing Knex codebases'],
          ['Flyway / Liquibase / dbmate', 'Language-neutral SQL files', 'Polyglot teams'],
        ] },
        { t: 'code', lang: 'sql', title: 'migrations/003_add_course_description.sql', code: `-- up
ALTER TABLE courses ADD COLUMN description text;
CREATE INDEX CONCURRENTLY idx_enrollments_student ON enrollments (student_id);

-- down
DROP INDEX IF EXISTS idx_enrollments_student;
ALTER TABLE courses DROP COLUMN description;`, notes: [
          { line: 2, text: 'Adding a nullable column is instant. Adding NOT NULL DEFAULT is also fast on PG 11+' },
          { line: 3, text: 'CONCURRENTLY cannot run inside a transaction — some tools need a "no transaction" flag for such migrations' },
        ] },
        { t: 'callout', kind: 'tip', title: 'Zero-downtime schema changes', text: 'Use the **expand → migrate → contract** pattern: (1) add the new column (nullable), (2) deploy code that writes both, backfill old rows in batches, (3) switch reads, (4) later drop the old column. Never rename or drop columns in the same deploy that stops using them.' },
        { t: 'h', text: 'ORM or raw SQL?' },
        { t: 'compare', left: { title: 'Raw SQL / query builder', tone: 'neutral', items: ['Full power: windows, CTEs, JSONB, locks', 'Predictable performance', 'You manage mapping and types', 'Great for learning and for reporting queries'] }, right: { title: 'ORM (Prisma, Drizzle, TypeORM)', tone: 'neutral', items: ['Faster CRUD development', 'Types generated from schema', 'Beware N+1 queries (a query per row in a loop)', 'Escape hatch to raw SQL still needed'] } },
        { t: 'callout', kind: 'interview', title: 'N+1 problem', text: 'Loading 50 courses then looping `await query("... WHERE course_id = $1")` fires **51** queries. Fix with one JOIN, or `WHERE course_id = ANY($1)` with an array parameter, and group in JS.' },
        { t: 'h', text: 'Neon — serverless Postgres' },
        { t: 'p', text: '**Neon** hosts real PostgreSQL with a generous free tier, which makes it a very popular choice for side projects and Vercel/Next.js apps. What is different from a plain VM-hosted Postgres:' },
        { t: 'cards', items: [
          { icon: '💤', title: 'Scale to zero', text: 'Idle compute suspends and wakes on the next connection. First query after idle can take a short cold start (hundreds of ms to ~a second), so do not panic at one slow request.' },
          { icon: '🌿', title: 'Branching', text: 'Copy-on-write branches of your data in seconds. One branch per pull request or per developer — test migrations on production-like data safely.' },
          { icon: '🔌', title: 'Pooled connection string', text: 'The host with `-pooler` goes through PgBouncer (transaction mode). Use it for serverless/lambda/edge apps that open many short connections. Use the direct string for migrations and session features.' },
          { icon: '⚡', title: 'Serverless driver', text: '`@neondatabase/serverless` talks over HTTP/WebSockets for runtimes where raw TCP is unavailable (Edge, Workers).' },
        ] },
        { t: 'code', lang: 'bash', title: '.env', code: `# Pooled: use in your app at runtime
DATABASE_URL="postgresql://app_user:***@ep-quiet-sun-123456-pooler.ap-southeast-1.aws.neon.tech/jobreadyu?sslmode=require"

# Direct: use for migrations (session-level features, advisory locks)
DIRECT_URL="postgresql://app_user:***@ep-quiet-sun-123456.ap-southeast-1.aws.neon.tech/jobreadyu?sslmode=require"`, notes: [
          { line: 2, text: 'Note -pooler in the host: PgBouncer in transaction mode multiplexes many clients onto few connections' },
          { line: 5, text: 'Same database, no pooler. Migration tools often need this one' },
        ] },
        { t: 'callout', kind: 'warn', title: 'Pooling caveat', text: 'With transaction-mode pooling, **session state** (SET variables, advisory session locks, LISTEN/NOTIFY, temp tables) may not stick between statements. Normal queries and BEGIN…COMMIT blocks work fine because the connection is held for the whole transaction.' },
        { t: 'quiz', q: 'Which is the SAFE way to query by email in Node?', options: ['Build the SQL with a template literal that contains `${email}`', 'Concatenate: `"... email = \'" + email + "\'"`', '`query("SELECT * FROM students WHERE email = $1", [email])`', 'Escape quotes by hand with `.replace("\'", "")`'], answer: 2, why: 'Only parameterized queries keep data out of the SQL text. Hand escaping is error-prone and the first two are textbook SQL injection.' },
        { t: 'qa', title: 'Interview corner', items: [
          { q: 'Why use a connection pool?', a: 'Opening a Postgres connection is costly and servers cap connections. A pool reuses a limited set of open connections across requests, cutting latency and protecting the DB.' },
          { q: 'How do you prevent SQL injection?', a: 'Parameterized queries / prepared statements, never string concatenation; whitelist identifiers; least-privilege DB role; validate input.' },
          { q: 'Why can\'t I run a transaction with pool.query?', a: 'Each call can use a different connection. Transactions are per-connection, so use `pool.connect()` to get one client, run BEGIN…COMMIT on it, and release it.' },
          { q: 'What is a database migration?', a: 'A versioned script that evolves the schema, tracked in a table so each runs once and in order — reproducible schema across environments.' },
        ] },
        { t: 'keypoints', items: [
          'Use `pg.Pool` once per process; size it against Postgres `max_connections`.',
          'Always `$1, $2` parameters for values; whitelist identifiers. This is how you stop SQL injection.',
          'Transactions need a single `client` from `pool.connect()` and `release()` in `finally`.',
          'Check `err.code` (23505 etc.) to turn DB errors into proper HTTP responses; `bigint`/`numeric` arrive as strings.',
          'Migrations are version control for schema; prefer expand → migrate → contract for zero downtime.',
          'Neon: scale-to-zero, branching, pooled vs direct connection strings, serverless driver for edge.',
        ] },
      ],
    },
    // ───────────────────────── 13
    {
      id: 'sql-interview-problems', title: 'SQL interview problems & theory Q&A', minutes: 24, part: 'Part 9 · Interview prep',
      summary: 'The classic problems — Nth highest, duplicates, running totals, streaks, top-N per group — with patterns you can reuse, plus theory questions.',
      blocks: [
        { t: 'h', text: 'How SQL rounds actually go' },
        { t: 'p', text: 'Most fresher interviews (online assessments, HackerRank/LeetCode SQL, the first technical round) use the **same 12–15 patterns**. If you can recognise the pattern, the query writes itself. Say your plan out loud: "I will group by X, then filter with HAVING" — interviewers grade your thinking as much as your syntax.' },
        { t: 'table', title: 'Pattern → tool', head: ['The question sounds like', 'Reach for'], rows: [
          ['"Nth highest / lowest"', '`DENSE_RANK()` or `OFFSET n-1 LIMIT 1` with `DISTINCT`'],
          ['"Top N per group"', '`ROW_NUMBER() OVER (PARTITION BY …)` + outer filter'],
          ['"Find duplicates"', '`GROUP BY … HAVING COUNT(*) > 1`'],
          ['"X with no Y" / "never did"', '`NOT EXISTS` or `LEFT JOIN … IS NULL`'],
          ['"Running total / cumulative"', '`SUM() OVER (ORDER BY …)`'],
          ['"Compared to previous row/month"', '`LAG()` / `LEAD()`'],
          ['"Consecutive days / streaks"', 'Gaps-and-islands: `date - ROW_NUMBER()`'],
          ['"Earns more than their manager"', 'Self join'],
          ['"Pivot / count by category as columns"', 'Conditional aggregation: `COUNT(*) FILTER (WHERE …)`'],
          ['"Median / percentile"', '`PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY …)`'],
          ['"Tree / hierarchy / reports to"', 'Recursive CTE'],
        ] },
        { t: 'hand', text: 'Pehle chhota sample data soch ke expected output likho, phir query. Seedha query likhne wale log edge cases (ties, NULL) bhool jaate hain.', tone: 'green' },
        { t: 'p', text: 'Besides our usual tables, assume `employees(id, name, dept, salary, manager_id)` and `logins(student_id, login_date)`.' },
        { t: 'h', text: 'Problem 1 — Second highest salary' },
        { t: 'p', text: 'The most famous SQL question. Expected: the 2nd highest **distinct** salary, or NULL if there is none.' },
        { t: 'codetabs', tabs: [
          { label: 'Subquery MAX', lang: 'sql', code: `SELECT MAX(salary) AS second_highest
FROM employees
WHERE salary < (SELECT MAX(salary) FROM employees);` },
          { label: 'DENSE_RANK', lang: 'sql', code: `SELECT MAX(salary) AS second_highest   -- MAX turns "no row" into NULL
FROM (
  SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS r
  FROM employees
) t
WHERE r = 2;` },
          { label: 'LIMIT OFFSET', lang: 'sql', code: `SELECT (SELECT DISTINCT salary
        FROM employees
        ORDER BY salary DESC
        OFFSET 1 LIMIT 1) AS second_highest;` },
        ] },
        { t: 'callout', kind: 'interview', title: 'Follow-ups', text: '"Now the Nth?" → DENSE_RANK with `r = N` (the other forms change `OFFSET N-1`). "Per department?" → add `PARTITION BY dept`. "Why DENSE_RANK not RANK?" → because tied top salaries would make RANK skip 2.' },
        { t: 'h', text: 'Problem 2 — Find duplicates' },
        { t: 'code', lang: 'sql', title: 'duplicate emails', code: `SELECT email, COUNT(*) AS times
FROM students
GROUP BY email
HAVING COUNT(*) > 1;

-- show the full duplicate rows
SELECT *
FROM (SELECT s.*, COUNT(*) OVER (PARTITION BY email) AS c FROM students s) t
WHERE c > 1;`, notes: [
          { line: 3, text: 'Group by the columns that define "duplicate"' },
          { line: 4, text: 'HAVING filters groups — only repeated ones remain' },
          { line: 8, text: 'Window COUNT keeps every row, so you see the whole duplicate rows, not just the key' },
        ] },
        { t: 'h', text: 'Problem 3 — Delete duplicates, keep one' },
        { t: 'code', lang: 'sql', title: 'dedupe', code: `DELETE FROM students
WHERE id IN (
  SELECT id FROM (
    SELECT id,
           ROW_NUMBER() OVER (PARTITION BY email ORDER BY id) AS rn
    FROM students
  ) t
  WHERE rn > 1
);

-- then prevent it forever
ALTER TABLE students ADD CONSTRAINT students_email_key UNIQUE (email);`, notes: [
          { line: 5, text: 'Number the rows within each email; the oldest (lowest id) gets 1' },
          { line: 8, text: 'Delete everything except rn = 1' },
          { line: 12, text: 'The real fix: a constraint. Interviewers love hearing this' },
        ] },
        { t: 'h', text: 'Problem 4 — Running total and month-over-month' },
        { t: 'code', lang: 'sql', title: 'monthly signups with growth', code: `WITH monthly AS (
  SELECT date_trunc('month', joined_at) AS month, COUNT(*) AS signups
  FROM students
  GROUP BY 1
)
SELECT month,
       signups,
       SUM(signups) OVER (ORDER BY month) AS total_so_far,
       ROUND(100.0 * (signups - LAG(signups) OVER (ORDER BY month))
             / NULLIF(LAG(signups) OVER (ORDER BY month), 0), 1) AS growth_pct
FROM monthly
ORDER BY month;`, notes: [
          { line: 2, text: 'Aggregate first, then apply windows over the aggregated rows' },
          { line: 8, text: 'Cumulative sum — ORDER BY inside OVER' },
          { line: 9, text: 'LAG = previous month. First month has NULL growth, which is correct' },
          { line: 10, text: 'NULLIF avoids division by zero' },
        ] },
        { t: 'h', text: 'Problem 5 — Top scorer in each course (with ties)' },
        { t: 'code', lang: 'sql', title: 'use RANK to keep ties', code: `SELECT c.title, s.name, r.score
FROM (
  SELECT course_id, student_id, score,
         RANK() OVER (PARTITION BY course_id ORDER BY score DESC) AS rnk
  FROM enrollments
) r
JOIN courses  c ON c.id = r.course_id
JOIN students s ON s.id = r.student_id
WHERE r.rnk = 1;`, notes: [
          { line: 4, text: 'RANK (not ROW_NUMBER) so two students tied at the top both appear. Say that you considered ties' },
        ] },
        { t: 'h', text: 'Problem 6 — Employees earning more than their manager' },
        { t: 'code', lang: 'sql', title: 'self join', code: `SELECT e.name AS employee, e.salary, m.name AS manager, m.salary AS manager_salary
FROM employees e
JOIN employees m ON m.id = e.manager_id
WHERE e.salary > m.salary;`, notes: [
          { line: 3, text: 'Same table twice. Plain JOIN drops employees without a manager (the CEO) — which is what we want here' },
        ] },
        { t: 'h', text: 'Problem 7 — Longest login streak (gaps and islands)' },
        { t: 'p', text: 'Consecutive dates are tricky because you cannot compare "this row to the next" easily. The trick: subtract a running row number from the date. Rows in an unbroken streak get the **same** result — an "island" id.' },
        { t: 'diagram', kind: 'cells', title: 'date − row_number = island key', caption: 'Days 1,2,3 then a gap, then 7,8. Subtracting 1,2,3,4,5 gives 0,0,0,3,3 — two islands.', rows: [
          { label: 'login day', cells: [1, 2, 3, 7, 8], highlight: [0, 1, 2] },
          { label: 'row_number', cells: [1, 2, 3, 4, 5] },
          { label: 'day − rn', cells: [0, 0, 0, 3, 3], highlight: [3, 4] },
        ] },
        { t: 'code', lang: 'sql', title: 'streaks per student', code: `WITH d AS (
  SELECT DISTINCT student_id, login_date::date AS day FROM logins
),
grp AS (
  SELECT student_id, day,
         day - (ROW_NUMBER() OVER (PARTITION BY student_id ORDER BY day))::int AS island
  FROM d
)
SELECT student_id,
       MIN(day) AS streak_start,
       MAX(day) AS streak_end,
       COUNT(*) AS days
FROM grp
GROUP BY student_id, island
ORDER BY days DESC
LIMIT 1;`, notes: [
          { line: 2, text: 'DISTINCT first — two logins on the same day must not break the trick' },
          { line: 6, text: 'date minus integer = date in Postgres. Same island → same value' },
          { line: 14, text: 'Group by the island to get each streak\'s start, end and length' },
        ] },
        { t: 'h', text: 'Problem 8 — Pivot and median' },
        { t: 'code', lang: 'sql', title: 'count per city as columns; median score', code: `SELECT COUNT(*) FILTER (WHERE city = 'Pune')   AS pune,
       COUNT(*) FILTER (WHERE city = 'Delhi')  AS delhi,
       COUNT(*) FILTER (WHERE city = 'Mumbai') AS mumbai
FROM students;

SELECT PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY score) AS median_score
FROM enrollments;`, notes: [
          { line: 1, text: 'Pivot = one conditional aggregate per output column' },
          { line: 6, text: 'Postgres has no MEDIAN(); this ordered-set aggregate is how you get it (interpolates between middle values)' },
        ] },
        { t: 'quiz', q: 'Table `t(x)` holds 1, 2, 2, NULL. What does `SELECT COUNT(*), COUNT(x), COUNT(DISTINCT x) FROM t` return?', options: ['4, 3, 2', '4, 4, 3', '3, 3, 2', '4, 3, 3'], answer: 0, why: 'COUNT(*) counts all 4 rows; COUNT(x) skips the NULL → 3; COUNT(DISTINCT x) counts unique non-NULL values {1,2} → 2.' },
        { t: 'quiz', q: 'You need students with NO enrollments. Which approach is simply wrong?', options: ['`NOT EXISTS (SELECT 1 FROM enrollments e WHERE e.student_id = s.id)`', '`LEFT JOIN enrollments e ON e.student_id = s.id WHERE e.student_id IS NULL`', '`s.id NOT IN (SELECT student_id FROM enrollments)` when student_id is NOT NULL', '`INNER JOIN enrollments e ON e.student_id = s.id WHERE e.student_id IS NULL`'], answer: 3, why: 'An INNER JOIN only keeps matched rows, so e.student_id can never be NULL — zero rows. (NOT IN is safe here only because the column is NOT NULL.)' },
        { t: 'h', text: 'Theory questions that follow the coding' },
        { t: 'qa', title: 'Rapid-fire Q&A', items: [
          { q: 'WHERE vs HAVING?', a: 'WHERE filters rows before grouping and cannot use aggregates. HAVING filters groups after aggregation.' },
          { q: 'INNER vs LEFT vs FULL OUTER JOIN?', a: 'INNER: matching rows only. LEFT: all left rows, NULLs for non-matches. FULL: all rows from both sides, NULLs where unmatched.' },
          { q: 'UNION vs UNION ALL?', a: 'UNION removes duplicates (extra work); UNION ALL keeps everything and is faster.' },
          { q: 'What is the difference between DELETE, TRUNCATE and DROP?', a: 'DELETE removes chosen rows (WHERE allowed, row-by-row). TRUNCATE empties the table fast (no WHERE). DROP removes the table and its definition.' },
          { q: 'What are the types of keys?', a: 'Primary, candidate, alternate, composite, foreign, surrogate. A candidate key is any minimal column set that uniquely identifies a row; one becomes the primary key, the rest are alternate keys.' },
          { q: 'What is an index? Downsides?', a: 'Sorted structure (B-tree) for fast lookups. Costs: slower writes, extra storage; useless when the query returns most rows or wraps the column in a function.' },
          { q: 'What is a view? A stored procedure? A trigger?', a: 'View: a saved query. Function/procedure: reusable server-side logic (PL/pgSQL). Trigger: function that fires automatically on INSERT/UPDATE/DELETE.' },
          { q: 'Explain normalization and denormalization.', a: 'Normalization removes redundancy via normal forms (1NF–BCNF) to avoid anomalies; denormalization adds controlled redundancy for read speed.' },
          { q: 'What is the difference between a clustered and non-clustered index?', a: 'A clustered index defines the physical row order (one per table) in engines like SQL Server/InnoDB. Non-clustered is a separate structure pointing to rows. In Postgres, all indexes are separate from the heap.' },
          { q: 'How would you find and fix a slow query?', a: 'Reproduce it, run `EXPLAIN (ANALYZE, BUFFERS)`, look for Seq Scans on big tables, bad row estimates (run ANALYZE), missing/unsuited indexes, N+1 patterns, huge sorts. Fix index or query shape, re-measure. Use `pg_stat_statements` to find the worst offenders.' },
          { q: 'What are ACID properties? Which isolation level is Postgres default?', a: 'Atomicity, Consistency, Isolation, Durability. Default is READ COMMITTED.' },
          { q: 'What is the difference between RANK, DENSE_RANK and ROW_NUMBER?', a: 'Ties: RANK repeats and skips (1,2,2,4); DENSE_RANK repeats without skipping (1,2,2,3); ROW_NUMBER never repeats (1,2,3,4).' },
          { q: 'What is a CTE and when would you prefer it over a subquery?', a: 'A named, reusable step defined with WITH. Prefer it for readability, multiple references, recursion, and data-modifying pipelines.' },
          { q: 'What is the N+1 query problem?', a: 'One query for N parent rows, then N more for children. Fix with a JOIN or a single `= ANY($1)` batch query.' },
        ] },
        { t: 'h', text: 'Query-writing checklist for the interview' },
        { t: 'steps', items: [
          { title: 'Restate and clarify', text: 'Ties? NULLs? Duplicates? "Highest" distinct or not? Time range?' },
          { title: 'Sketch the tables and expected output', text: 'Three sample rows on paper. It exposes edge cases early.' },
          { title: 'Build in layers', text: 'FROM/JOIN first, then WHERE, then GROUP BY, then windows, then ORDER BY/LIMIT — mirror the logical order.' },
          { title: 'Use CTEs to name steps', text: 'Readable beats clever. Avoid deep nesting.' },
          { title: 'Test on edge cases and mention performance', text: 'Empty result, NULLs, ties, and which index you would add.' },
        ] },
        { t: 'callout', kind: 'remember', title: 'Practice plan', text: 'Rebuild our sample schema, then solve 2 problems a day from LeetCode\'s Database section (Second Highest Salary, Duplicate Emails, Department Top Three Salaries, Consecutive Numbers, Rank Scores, Trips and Users) and from HackerRank SQL. Always write the plan, run it, then check with EXPLAIN.' },
        { t: 'keypoints', items: [
          'Map the question to a pattern: rank, top-N per group, anti-join, running total, LAG, gaps-and-islands, self-join, pivot.',
          'Think about ties and NULLs out loud — that is what separates good answers.',
          'DENSE_RANK for Nth highest, ROW_NUMBER for dedupe/one-per-group, RANK when ties should all win.',
          'Fix duplicates at the root with a UNIQUE constraint after cleaning.',
          'Be ready to explain EXPLAIN, indexes, ACID/isolation and normalization — they follow every coding round.',
        ] },
      ],
    },
  ],
};
