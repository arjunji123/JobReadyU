export default {
  id: 'sql-postgres', title: 'SQL & PostgreSQL', color: '#818cf8', desc: 'Queries, joins, indexes, transactions — real Postgres.', level: 'Beginner',
  lectures: [
    // ───────────────────────── 1
    {
      id: 'relational-model-setup', title: 'Relational model & Postgres setup', minutes: 22, part: 'Part 1 · Foundations',
      summary: 'Tables, rows, keys, and your first session in psql — the mental model everything else sits on.',
      blocks: [
        { t: 'h', text: 'Start here: what is a database?' },
        { t: 'p', text: 'An app has to remember things: who signed up, what they bought, what they scored. A **database** is an organised store for that data. The program that looks after it is the **database server**. It keeps the data safe on disk, and it answers requests.' },
        { t: 'p', text: 'You never open those files yourself. You send the server a request, called a **query**, written in a language called **SQL** (Structured Query Language, said "sequel" or "S-Q-L"). The program you type it into, or the app that sends it, is the **client**.' },
        { t: 'diagram', kind: 'seq', title: 'Every database conversation looks like this', actors: ['Client (you or your app)', 'Database server', 'Files on disk'], messages: [
          { from: 0, to: 1, text: 'SQL: show students from Pune' },
          { from: 1, to: 2, text: 'read the stored rows' },
          { from: 2, to: 1, text: 'raw data', dashed: true },
          { from: 1, to: 0, text: 'result: Aarav, Kabir', dashed: true },
        ] },
        { t: 'callout', kind: 'info', title: 'What you need before starting', text: 'Nothing. No programming experience is needed. Read the lectures in order and type the queries yourself, because each lecture builds on the data from the earlier ones. (Only the Node.js lecture near the end expects some JavaScript.)' },
        { t: 'h', text: 'Why relational databases still run the world' },
        { t: 'p', text: 'Almost every app you use — UPI, IRCTC, Swiggy, your college portal — keeps its important data in a **relational database**. Data lives in **tables**, tables are linked by **keys**, and you talk to them in **SQL**. The idea is from 1970 (E. F. Codd) and it has survived because it solves a hard problem: keeping data *correct* while many people change it at once.' },
        { t: 'p', text: '**PostgreSQL** (say "post-gres-Q-L", everyone just says Postgres) is the open-source relational database most startups and many big companies pick today. It is strict, standards-friendly, and has features other databases charge for: JSONB, full-text search, window functions, extensions like PostGIS and pgvector.' },
        { t: 'analogy', title: 'Think of it like this', text: 'A table is like an Excel sheet, but with rules. Every column has a fixed type (a number column cannot hold "abc"), every row is uniquely identified (a roll number), and one sheet can point to another sheet through that roll number. In Excel anyone can type anything. A database does not let that happen.' },
        { t: 'h', text: 'Your first look at two tables' },
        { t: 'p', text: 'A **relational database** stores data in tables. Here is a small `students` table. Each **row** is one student. Each **column** is one fact about them.' },
        { t: 'table', title: 'students', head: ['id', 'name', 'city'], rows: [
          ['1', 'Aarav', 'Pune'],
          ['2', 'Diya', 'Delhi'],
          ['5', 'Rohan', 'NULL'],
        ] },
        { t: 'p', text: 'Which courses did Aarav take? We do not cram that into the same row. A second table, `enrollments`, records one line per "student took course".' },
        { t: 'table', title: 'enrollments', head: ['student_id', 'course_id', 'score'], rows: [
          ['1', '1', '85'],
          ['1', '2', '72'],
          ['2', '1', '91'],
        ] },
        { t: 'list', items: [
          '`students.id` is different for every row. A column used to identify rows like this is the **primary key**.',
          '`enrollments.student_id = 1` means "Aarav". A column that points at another table\'s primary key is a **foreign key**.',
          '`NULL` means "no value / not known". We do not know Rohan\'s city. It is not the same as an empty text or zero.',
          'Each column has a **data type**: `id` holds whole numbers, `name` holds text.',
          'A **constraint** is a rule the database enforces, such as "id must be unique" (lecture 2).',
        ] },
        { t: 'hand', text: "A foreign key is like writing a roll number instead of copying the whole student again. Aarav's name lives in one place, and each of his enrollments just says \"1\". Fix a spelling once and it is fixed everywhere." },
        { t: 'h', text: 'The vocabulary you must own' },
        { t: 'table', title: 'Relational terms, formal vs everyday', head: ['Everyday word', 'Formal word', 'Meaning'], rows: [
          ['Table', 'Relation', 'A set of rows that all have the same columns'],
          ['Row', 'Tuple / record', 'One entity — one student, one order'],
          ['Column', 'Attribute / field', 'One property with a fixed data type'],
          ['Primary key (PK)', 'Row identifier', 'Unique and never NULL. Names one row'],
          ['Foreign key (FK)', 'Reference', 'A column whose value must exist as a PK in another table'],
          ['Schema', 'Namespace', 'A folder of tables inside a database (default: `public`)'],
        ] },
        { t: 'diagram', kind: 'graph', title: 'Our sample database (used in every lecture)', caption: 'students and courses are many-to-many, so enrollments sits in the middle holding two foreign keys.', nodes: [
          { id: 's', label: 'students', x: 12, y: 50, tone: 'violet' },
          { id: 'e', label: 'enrollments', x: 50, y: 50, tone: 'amber' },
          { id: 'c', label: 'courses', x: 88, y: 50, tone: 'green' },
          { id: 'i', label: 'instructors', x: 88, y: 12, tone: 'cyan' },
        ], edges: [{ from: 'e', to: 's', label: 'student_id', directed: true }, { from: 'e', to: 'c', label: 'course_id', directed: true }, { from: 'c', to: 'i', label: 'instructor_id', directed: true }] },
        { t: 'hand', text: 'These 4 tables will appear throughout the course. Get them settled in your head once; joins, indexes and transactions will all run on them.' },
        { t: 'h', text: 'How Postgres is organised' },
        { t: 'p', text: 'One running Postgres **server** (the docs call it a *cluster*) holds many **databases**. Each database has **schemas** (folders), and each schema holds your **tables**. It can also hold *views* (saved queries), *indexes* (lookup helpers) and *functions*, all covered later. A **role** is a user account or group. You always connect to *one* database as *one* role.' },
        { t: 'diagram', kind: 'layers', title: 'Postgres object hierarchy', layers: [
          { label: 'Cluster (one running server)', sub: 'port 5432 · many databases · many roles', tone: 'violet' },
          { label: 'Database', sub: 'jobreadyu, postgres, template1 …', tone: 'cyan' },
          { label: 'Schema', sub: 'public (default), analytics, auth …', tone: 'pink' },
          { label: 'Objects', sub: 'tables · views · indexes · sequences · functions', tone: 'green' },
        ] },
        { t: 'h', text: 'Installing and getting a prompt' },
        { t: 'p', text: 'You have three easy options. Pick one. All of them give you a place to type SQL.' },
        { t: 'table', title: 'Ways to get PostgreSQL', head: ['Option', 'What you do', 'Good when'], rows: [
          ['**Neon** (cloud, free tier)', 'Sign up at neon.com and use its SQL editor in the browser', 'You want zero installation'],
          ['**Installer**', 'Download from postgresql.org. On macOS: `brew install postgresql@18` then `brew services start postgresql@18`', 'You want it on your laptop'],
          ['**Docker**', 'One command runs Postgres in an isolated box', 'You already use Docker'],
        ] },
        { t: 'p', text: 'The **terminal** is the text window where you type commands (Terminal on macOS/Linux, PowerShell on Windows). **psql** is the official Postgres client that runs inside it. A browser SQL editor runs SQL fine, but the backslash commands below work only in psql. These notes work on PostgreSQL 15 or newer. Docker version:' },
        { t: 'code', lang: 'bash', title: 'terminal', code: `docker run --name pg -e POSTGRES_PASSWORD=secret -p 5432:5432 -d postgres:18
docker exec -it pg psql -U postgres
# or from your own machine, using a connection URL:
psql "postgresql://postgres:secret@localhost:5432/postgres"`, notes: [
          { line: 1, text: 'Sets a password and opens port 5432, the numbered "door" Postgres listens on' },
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
          ['`\\pset null \'<null>\'`', 'Show NULL as `<null>` instead of a blank'],
          ['`\\timing`', 'Show how long each query took'],
          ['`\\i file.sql`', 'Run a SQL file'],
          ['`\\q`', 'Quit'],
        ] },
        { t: 'p', text: 'The word you will type most is `SELECT`, which means "show me". The basic shape is `SELECT which_columns FROM which_table WHERE which_rows;`. Text values go in single quotes. Anything after `--` is a comment that Postgres ignores.' },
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
        { t: 'h3', text: 'Walkthrough: what the server does with your SELECT' },
        { t: 'diagram', kind: 'flow', title: 'From text to rows', steps: [
          { label: 'Parse', sub: 'is the SQL well formed?', tone: 'violet' },
          { label: 'Check names', sub: 'do the table and columns exist?', tone: 'cyan' },
          { label: 'Plan', sub: 'pick the cheapest way', tone: 'amber' },
          { label: 'Execute', sub: 'read rows from pages', tone: 'pink' },
          { label: 'Send', sub: 'rows back to the client', tone: 'green' }
        ], caption: 'Errors tell you which step failed: "syntax error" is step 1, "column does not exist" is step 2.' },
        { t: 'table', title: 'Symptom, cause, fix', head: ['What you see', 'Cause', 'Fix'], rows: [
          ['psql shows `postgres-#` and nothing runs', 'The statement has no semicolon yet', 'Type `;` and press Enter'],
          ['`relation "students" does not exist`', 'Not created yet, or you are in another database', 'Check with `\\dt` and `\\c jobreadyu`'],
          ['`column "pune" does not exist`', 'Text written in double quotes', "Use single quotes for text: `'Pune'`"],
          ['`connection refused`', 'The server is not running, or wrong port', 'Start it; Postgres uses 5432'],
          ['`password authentication failed`', 'Wrong user or password', 'Check the connection URL']
        ] },
        { t: 'callout', kind: 'warn', title: 'Single quotes and double quotes', text: "In SQL, `'Pune'` is a **value** (text). `\"Pune\"` is a **name** of a table or column. Mixing them up is the most common first-day error." },
        { t: 'h', text: 'SQL is declarative' },
        { t: 'p', text: 'In most programming languages you write *how*: go through the list one by one, check each item, collect the matches. In SQL you only write *what* you want. A part of Postgres called the **query planner** decides how to fetch it. You can later help it with indexes, and read its decisions (lecture 9).' },
        { t: 'compare', left: { title: 'Doing it by hand (the "how")', tone: 'neutral', items: ['Pick up the first student record', 'Is the city Pune? If yes, write the name down', 'Move to the next record', 'Repeat until none are left'] }, right: { title: 'Declarative SQL (the "what")', tone: 'good', lang: 'sql', code: `SELECT name
FROM students
WHERE city = 'Pune';` } },
        { t: 'hand', text: "It is like ordering food. You say what you want on the plate, not which pan to use. The planner is the cook, and it may cook differently when a table has five rows than when it has five million." },
        { t: 'callout', kind: 'info', title: 'SQL families', text: 'You will hear **DDL** (CREATE/ALTER/DROP — define structure), **DML** (INSERT/UPDATE/DELETE/SELECT — work with data), **DCL** (GRANT/REVOKE — permissions) and **TCL** (BEGIN/COMMIT/ROLLBACK — transactions, meaning groups of changes that are saved or undone together). You will learn each command later. Interviewers love this classification.' },
        { t: 'qa', title: 'Interview corner', items: [
          { q: 'What is the difference between a primary key and a unique key?', a: 'Both enforce uniqueness. A table has only **one** primary key and it can never be NULL. A table can have many UNIQUE constraints, and a UNIQUE column can hold NULLs (Postgres allows multiple NULLs because NULL is not equal to NULL).' },
          { q: 'What is a foreign key for?', a: 'It enforces **referential integrity**: a value in `enrollments.student_id` must exist in `students.id`. You cannot enroll a student who does not exist, and (by default) cannot delete a student who still has enrollments.' },
          { q: 'Why Postgres over MySQL? (Revisit this after the later lectures.)', a: 'Both are fine. Postgres is usually chosen for stricter standards compliance, richer types (JSONB, arrays, ranges), better window/CTE support, extensions (PostGIS, pgvector) and transactional DDL. MySQL has a long history in simple web hosting.' },
        ] },
        { t: 'quiz', q: "`enrollments.student_id` is a foreign key to `students.id`. You insert an enrollment for student 99, but no student has id 99. What happens with a normal foreign key?", options: ["The database rejects the insert with an error", "A student with id 99 is created automatically", "The row is stored with `student_id` set to NULL", "The row is stored and checked again later at night"], answer: 0, why: "A foreign key guarantees that the value exists in the referenced table. The database never invents the missing parent for you." },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Connect with psql and run `SELECT 7 * 6 AS answer, upper('pune') AS city, current_date AS today;`. A correct result is one row with three columns: `42`, `PUNE` and today's date. Then run `\\l` and find `jobreadyu` in the list." },
        { t: 'keypoints', items: [
          'A database server stores data; a client sends it SQL queries.',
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
      id: 'types-ddl-constraints', title: 'Data types, DDL & constraints', minutes: 22, part: 'Part 1 · Foundations',
      summary: 'Build the sample schema properly — right types, identity columns, and constraints that make bad data impossible.',
      blocks: [
        { t: 'h', text: 'Choosing data types — it matters more than you think' },
        { t: 'p', text: '**DDL** (Data Definition Language) is the part of SQL that builds tables. When you build one, you give every column a **data type**: the kind of value it can hold. The type decides storage size, allowed values, sort order and which operators work. Picking well early saves painful changes later.' },
        { t: 'table', title: 'The types you will actually use', head: ['Need', 'Use', 'Notes'], rows: [
          ['Whole numbers', '`integer` (4 B), `bigint` (8 B), `smallint`', 'Use `bigint` for IDs that may exceed 2.1 billion'],
          ['Money / exact decimals', '`numeric(10,2)`', 'Exact. Never use `float` for money — 0.1 + 0.2 ≠ 0.3'],
          ['Approximate decimals', '`double precision`, `real`', 'Scientific data, ratings averages'],
          ['Short/long text', '`text` (or `varchar(n)`)', 'In Postgres `text` is as fast as `varchar`. Use `varchar(n)` only if a hard limit is a business rule'],
          ['True/false', '`boolean`', 'Accepts true/false/NULL'],
          ['Date only', '`date`', '2026-12-06'],
          ['Timestamps', '`timestamptz`', 'Always prefer over `timestamp` — stores UTC, shows in session time zone'],
          ['Unique IDs', '`uuid`', 'Good for distributed or public IDs. Postgres 18 adds native `uuidv7()`'],
          ['Flexible JSON', '`jsonb`', 'Structured data inside one column (lecture 12)'],
          ['Lists', '`text[]`, `int[]`', 'Arrays are first-class — use sparingly'],
          ['Fixed choices', '`enum` or text + CHECK', 'An enum is a type with a fixed list of values. A CHECK rule (below) is easier to change'],
        ] },
        { t: 'callout', kind: 'mistake', title: 'The float-for-money bug', text: '`float8` stores decimals only approximately. `::` converts (casts) a value to a type. Run `SELECT 0.1::float8 + 0.2::float8;` and you get `0.30000000000000004`. Prices, fees, balances — always `numeric` or integer paise.' },
        { t: 'hand', text: 'Timestamps: always use `timestamptz`. A timestamp without a timezone will hand you a bug at 2 a.m. one day, when the server runs in UTC and the user is in IST.' },
        { t: 'h', text: 'CREATE TABLE — building the sample schema' },
        { t: 'p', text: '`CREATE TABLE` takes a table name, then a comma-separated list of columns. Each column is written as **name, type, rules**.' },
        { t: 'code', lang: 'sql', title: 'the shape of CREATE TABLE (do not run)', code: `CREATE TABLE table_name (
  column_name  data_type  optional_rules,
  another_one  data_type  optional_rules
);` },
        { t: 'p', text: 'Now build our four tables. Connect to your database (`\\c jobreadyu`) and paste this in, or save it as `schema.sql` and run `\\i schema.sql`. Order matters: a table must exist before another table can point to it.' },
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
          { line: 4, text: 'UNIQUE: no two rows may share it. Postgres builds an index (a lookup structure, lecture 9) to enforce it' },
          { line: 12, text: 'DEFAULT now() — filled in when you do not supply a value' },
          { line: 18, text: 'CHECK rejects any row where the condition is false' },
          { line: 19, text: 'REFERENCES makes this a foreign key. ON DELETE SET NULL: delete an instructor and the course keeps living, instructor_id becomes NULL' },
          { line: 23, text: 'CASCADE: deleting a student silently deletes their enrollments too' },
          { line: 27, text: 'Composite primary key: the same student cannot enroll in the same course twice' },
        ] },
        { t: 'hand', text: "Read `ON DELETE` as \"what happens to me if the row I point at disappears?\". `CASCADE`: I go too. `SET NULL`: I stay, but I forget who I pointed at. Nothing written: Postgres refuses the delete while I still point there." },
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
          { label: 'PK / UNIQUE', sub: 'already enrolled?', tone: 'violet' },
          { label: 'Foreign keys', sub: 'student & course exist?', tone: 'pink' },
          { label: 'Row stored', tone: 'green' },
        ], edges: ['', 'pass', 'pass', 'pass'] },
        { t: 'quiz', q: 'You delete a student who has 3 rows in `enrollments` (FK declared `ON DELETE CASCADE`). What happens?', options: ['Error: row is still referenced', 'Student and the 3 enrollment rows are deleted', 'Only the student is deleted; enrollments keep a dangling id', 'student_id in enrollments becomes NULL'], answer: 1, why: 'CASCADE propagates the delete. Without it (default NO ACTION) you would get an error; SET NULL would null the column (impossible here as it is NOT NULL).' },
        { t: 'h3', text: 'Watch the constraints say no' },
        { t: 'p', text: "Rules are only convincing when you see them work. Assume the four tables hold the sample rows added in the next lecture, and try these one at a time. Each one **fails**, and nothing is saved." },
        { t: 'code', lang: 'sql', title: 'Four inserts that Postgres refuses', code: `INSERT INTO students (name) VALUES ('Zoya');

INSERT INTO students (name, email) VALUES ('Zoya', 'aarav@mail.com');

INSERT INTO courses (title, fee) VALUES ('Go', -5);

INSERT INTO enrollments (student_id, course_id) VALUES (99, 1);`, notes: [
          { line: 1, text: 'email is missing' },
          { line: 3, text: 'That email is taken' },
          { line: 5, text: 'Negative fee' },
          { line: 7, text: 'There is no student 99' }
        ] },
        { t: 'table', title: 'The four error messages', head: ['Insert', 'Rule broken', 'Message (first line)'], rows: [
          ['1', 'NOT NULL', '`null value in column "email" of relation "students" violates not-null constraint`'],
          ['2', 'UNIQUE', '`duplicate key value violates unique constraint "students_email_key"`'],
          ['3', 'CHECK', '`new row for relation "courses" violates check constraint "courses_fee_check"`'],
          ['4', 'FOREIGN KEY', '`insert or update on table "enrollments" violates foreign key constraint "enrollments_student_id_fkey"`']
        ] },
        { t: 'analogy', title: 'A bouncer at the door', text: "Constraints are a bouncer standing in front of the table. It does not matter whether the visitor comes from your app, a script or someone typing in psql at midnight. Every row passes the same door and the same checks." },
        { t: 'diagram', kind: 'graph', title: 'What happens to related rows on DELETE', nodes: [
          { id: 's', label: 'students', x: 15, y: 25, tone: 'violet' },
          { id: 'e', label: 'enrollments', x: 50, y: 25, tone: 'cyan' },
          { id: 'c', label: 'courses', x: 85, y: 25, tone: 'amber' },
          { id: 'i', label: 'instructors', x: 85, y: 80, tone: 'green' }
        ], edges: [
          { from: 'e', to: 's', label: 'CASCADE', directed: true },
          { from: 'e', to: 'c', label: 'NO ACTION', directed: true },
          { from: 'c', to: 'i', label: 'SET NULL', directed: true }
        ], caption: 'Delete a student: their enrollments go too. Delete a course that has enrollments: refused. Delete an instructor: their courses stay, with `instructor_id` set to NULL.' },
        { t: 'h', text: 'ALTER and DROP' },
        { t: 'p', text: '`ALTER TABLE` changes a table that already exists. `DROP` removes it completely. Run these now, before you add any data. After the last line, your four tables are back to the same columns as before (plus one extra rule on `fee`).' },
        { t: 'code', lang: 'sql', title: 'changing a live schema', code: `ALTER TABLE students ADD COLUMN phone text;
ALTER TABLE students ALTER COLUMN city SET DEFAULT 'Unknown';
ALTER TABLE students RENAME COLUMN phone TO mobile;
ALTER TABLE courses ADD CONSTRAINT fee_sane CHECK (fee < 100000);
ALTER TABLE students DROP COLUMN mobile;
ALTER TABLE students ALTER COLUMN city DROP DEFAULT;

DROP TABLE IF EXISTS temp_import;
TRUNCATE enrollments;           -- DELETES ALL ROWS, keeps the table
-- DROP TABLE courses CASCADE;  -- would also drop dependent FKs/views`, notes: [
          { line: 1, text: 'Adding a nullable column is instant in Postgres (no table rewrite)' },
          { line: 4, text: 'Name your constraints so error messages are readable' },
          { line: 9, text: 'TRUNCATE is far faster than DELETE for emptying — but cannot be filtered by WHERE' },
          { line: 10, text: 'CASCADE on DROP is dangerous — it removes things you forgot depended on the table' },
        ] },
        { t: 'code', lang: "sql", title: "changing the type of a column", code: `CREATE TABLE import_demo (marks text);
INSERT INTO import_demo VALUES ('85'), ('91');

ALTER TABLE import_demo
  ALTER COLUMN marks TYPE integer USING marks::integer;

DROP TABLE import_demo;`, notes: [{ line: 1, text: "A throwaway table, so the course tables stay as they are" }, { line: 5, text: "USING says how to convert each old value. If even one value cannot be converted, the whole change fails and nothing is altered" }] },
        { t: 'callout', kind: 'tip', title: 'Postgres has transactional DDL', text: 'A **transaction** is a group of statements that succeed or fail together (lecture 10). Wrap schema changes in `BEGIN; ... COMMIT;` — if the 5th statement fails, all earlier ones are undone. MySQL cannot do this. It makes migrations much safer.' },
        { t: 'h', text: 'Sequences, serial and identity' },
        { t: 'p', text: 'How did `id` fill itself? Old tutorials show `id serial PRIMARY KEY`. It still works, but **identity columns** (`GENERATED ... AS IDENTITY`, SQL standard) are the modern choice. Under the hood both use a **sequence**, an independent counter. Sequences are *not* rolled back (undone) — a failed insert burns a number, so gaps in IDs are normal. Never rely on IDs being gapless.' },
        { t: 'hand', text: "A sequence is the token machine at a bank counter. Once a number is torn off it is gone, even if you leave without being served. So ids that read 1, 2, 4 are not a bug." },
        { t: 'codetabs', tabs: [
          { label: 'Identity (modern)', lang: 'sql', code: `id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY` },
          { label: 'serial (legacy)', lang: 'sql', code: `id serial PRIMARY KEY` },
          { label: 'UUID', lang: 'sql', code: `id uuid PRIMARY KEY DEFAULT gen_random_uuid()` },
        ] },
        { t: 'quiz', q: "A column is declared `score integer CHECK (score BETWEEN 0 AND 100)` without NOT NULL. What happens when you insert NULL into it?", options: ["It fails, because NULL is not between 0 and 100", "It is stored as 0", "It is accepted and stored as NULL", "It fails, because every CHECK column is automatically NOT NULL"], answer: 2, why: "A CHECK rejects a row only when the condition is FALSE. With NULL the result is UNKNOWN, so the row passes. Add NOT NULL if a value is required." },
        { t: 'callout', kind: 'interview', title: 'Natural vs surrogate keys', text: 'A **natural key** is real data (email, Aadhaar). A **surrogate key** is a meaningless generated id. Surrogates win in practice because real-world "unique" values change (people change emails). Keep UNIQUE on the natural value *and* use a surrogate PK.' },
        { t: 'qa', title: 'Interview corner', items: [
          { q: 'varchar(255) vs text in Postgres?', a: 'No performance difference. `text` has no length limit; `varchar(n)` adds a length check. Use `text` plus a `CHECK` if you need a limit.' },
          { q: 'Why timestamptz over timestamp?', a: '`timestamptz` stores an absolute instant (UTC internally) and converts to the session time zone on display. `timestamp` stores a wall-clock reading with no zone, which becomes ambiguous the moment two servers/users are in different zones.' },
          { q: 'Can a table have multiple foreign keys? Can a FK be NULL?', a: 'Yes to both. A NULL FK means "no relationship" (e.g. a course with no instructor yet). Add NOT NULL if the relationship is mandatory.' },
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Create `reviews(id, course_id, stars, comment)` where `stars` must be 1 to 5, `course_id` must be a real course and deleting a course deletes its reviews. A correct table accepts `(1, 5, 'great')`, refuses `stars = 6` and refuses `course_id = 99`. Check with `\\d reviews`, then `DROP TABLE reviews;`." },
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
      id: 'crud-filtering', title: 'CRUD, filtering & sorting', minutes: 25, part: 'Part 2 · Querying',
      summary: 'INSERT, SELECT, UPDATE, DELETE, WHERE, NULL logic, LIKE, ORDER BY, LIMIT — plus UPSERT and RETURNING.',
      blocks: [
        { t: 'h', text: 'Seed data we will query for the rest of the course' },
        { t: 'p', text: '**CRUD** stands for Create, Read, Update, Delete: the four things you do with data. In SQL they are `INSERT`, `SELECT`, `UPDATE` and `DELETE`. We start by inserting sample ("seed") data. Run this **once**, right after the schema from lecture 2.' },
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
        { t: 'diagram', kind: 'cells', title: 'What the data looks like (enrollments)', caption: 'Highlighted: scores above 90. Rohan (5) has no enrollments; DSA (4) has no students.', rows: [
          { label: 'student_id', cells: [1, 1, 2, 2, 3, 4] },
          { label: 'course_id', cells: [1, 2, 1, 3, 1, 2] },
          { label: 'score', cells: [85, 72, 91, 88, 85, 95], highlight: [2, 5] },
        ] },
        { t: 'h', text: 'SELECT — the workhorse' },
        { t: 'code', lang: 'sql', title: 'basic reads', code: `SELECT * FROM students;                       -- every column (avoid in app code)
SELECT name, city FROM students;              -- just what you need
SELECT title AS course, fee * 1.18 AS fee_with_gst
FROM courses;                                 -- expressions + aliases
SELECT DISTINCT city FROM students;           -- unique values (NULL shows once)`, notes: [
          { line: 1, text: 'SELECT * is fine in psql, but in code it breaks when columns are added and wastes bandwidth' },
          { line: 3, text: 'You can compute in SELECT. AS renames the output column' },
          { line: 5, text: 'DISTINCT removes duplicate result rows' },
        ] },
        { t: 'table', title: "Result of the third query (title and fee with GST)", head: ["course","fee_with_gst"], rows: [["SQL Basics","1178.8200"],["Node.js","1768.8200"],["React","1532.8200"],["DSA","2358.8200"]] },
        { t: 'p', text: "`SELECT *` returns all five students with every column, the second query returns just `name` and `city` for the same five, and `SELECT DISTINCT city` returns four values: Pune, Delhi, Mumbai and NULL, in no guaranteed order." },
        { t: 'h', text: 'Logical order of execution' },
        { t: 'p', text: 'You *write* SELECT first, but the database does not *run* it first. An **alias** is the new name you give with `AS`. Knowing the real order explains 90% of "why can\'t I use my alias in WHERE?" questions. (JOIN, GROUP BY and HAVING arrive in lectures 4 and 5.)' },
        { t: 'diagram', kind: 'flow', title: 'Logical processing order of a SELECT', steps: [
          { label: 'FROM / JOIN', sub: 'pick tables', tone: 'violet' },
          { label: 'WHERE', sub: 'filter rows', tone: 'cyan' },
          { label: 'GROUP BY', sub: 'form groups', tone: 'pink' },
          { label: 'HAVING', sub: 'filter groups', tone: 'amber' },
          { label: 'SELECT', sub: 'compute columns', tone: 'green' },
          { label: 'ORDER BY', sub: 'sort', tone: 'violet' },
          { label: 'LIMIT', sub: 'cut', tone: 'cyan' },
        ] },
        { t: 'hand', text: 'WHERE runs before SELECT, so you cannot use a SELECT alias inside WHERE. ORDER BY runs afterwards, so aliases work there.' },
        { t: 'h', text: 'WHERE — filtering rows' },
        { t: 'table', title: 'Operators you will use daily', head: ['Operator', 'Example', 'Meaning'], rows: [
          ['`= <> != < <= > >=`', '`fee >= 1300`', 'Comparison (`<>` and `!=` both mean not equal)'],
          ['`AND OR NOT`', '`city = \'Pune\' AND score > 80`', 'Combine conditions. AND binds tighter than OR — use parentheses'],
          ['`BETWEEN a AND b`', '`score BETWEEN 80 AND 90`', 'Inclusive on both ends'],
          ['`IN (...)`', '`city IN (\'Pune\',\'Delhi\')`', 'Matches any value in the list'],
          ['`LIKE` / `ILIKE`', '`name ILIKE \'a%\'`', '`%` any chars, `_` one char. ILIKE ignores case (Postgres only)'],
          ['`IS NULL`', '`city IS NULL`', 'The ONLY correct way to test for NULL'],
          ['`IS DISTINCT FROM`', '`a IS DISTINCT FROM b`', 'NULL-safe not-equal'],
          ['`~`, `~*`', '`email ~ \'^a.*com$\'`', 'Regular expression (text pattern) match; `~*` ignores case'],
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
        { t: 'hand', text: "Read NULL as \"I do not know\". Is an unknown city different from Pune? You cannot say. So Postgres does not say yes, and `WHERE` only lets a clear yes through." },
        { t: 'table', title: 'How UNKNOWN combines with AND / OR', head: ['a', 'b', 'a AND b', 'a OR b'], rows: [
          ['TRUE', 'UNKNOWN', 'UNKNOWN', 'TRUE'],
          ['FALSE', 'UNKNOWN', 'FALSE', 'UNKNOWN'],
          ['UNKNOWN', 'UNKNOWN', 'UNKNOWN', 'UNKNOWN'],
        ] },
        { t: 'quiz', q: 'How many rows does `SELECT * FROM students WHERE city <> \'Pune\'` return with our seed data?', options: ['3 (Diya, Meera, Rohan)', '2 (Diya, Meera)', '0', '5'], answer: 1, why: 'Rohan\'s city is NULL; NULL <> \'Pune\' is UNKNOWN, so he is excluded. You would need `OR city IS NULL`.' },
        { t: 'table', title: 'What the NULL queries return', head: ['Condition', 'Rows returned'], rows: [
          ['`city = NULL`', 'none'],
          ['`city IS NULL`', 'Rohan'],
          ["`city <> 'Pune'`", 'Diya, Meera'],
          ["`city <> 'Pune' OR city IS NULL`", 'Diya, Meera, Rohan']
        ] },
        { t: 'h', text: 'Everyday functions and CASE' },
        { t: 'p', text: 'A **function** takes values and returns a result, like `lower(name)`. You can use functions in `SELECT`, `WHERE` and `ORDER BY`. `CASE` is SQL\'s if/else: it picks a value based on conditions.' },
        { t: 'table', title: 'Functions you will meet again', head: ['Function', 'Does', 'Example result'], rows: [
          ['`lower(x)`, `upper(x)`', 'Change letter case', '`upper(\'pune\')` → PUNE'],
          ['`length(x)`, `trim(x)`', 'Count characters, strip outer spaces', '`length(\'SQL\')` → 3'],
          ['`round(n, 1)`', 'Round to 1 decimal place', '`round(87.25, 1)` → 87.3'],
          ['`now()`, `current_date`', 'Current moment, current day', 'depends on when you run it'],
          ['`date_trunc(\'month\', t)`', 'Cut a timestamp down to the month', 'first day of that month'],
          ['`EXTRACT(YEAR FROM t)`', 'Pull out one part', '2026'],
          ['`value::type`', 'Convert (cast) to a type', '`\'42\'::int` → 42'],
        ] },
        { t: 'code', lang: 'sql', title: 'CASE and date maths', code: `SELECT student_id, course_id, score,
       CASE
         WHEN score >= 90 THEN 'excellent'
         WHEN score >= 80 THEN 'good'
         ELSE 'keep practising'
       END AS grade
FROM enrollments
ORDER BY score DESC, student_id;

-- who joined in the last 7 days?
SELECT name FROM students
WHERE joined_at >= now() - interval '7 days';`, notes: [
          { line: 3, text: 'Conditions are checked top to bottom; the first TRUE one wins' },
          { line: 5, text: 'ELSE is the fallback. Without it, no match gives NULL' },
          { line: 12, text: 'An interval is a length of time you can add to or subtract from a date' },
        ] },
        { t: 'quiz', q: "A table holds Diya (Delhi), Aarav (Pune) and Kabir (Pune). Which names does `WHERE city = 'Delhi' OR city = 'Pune' AND name = 'Kabir'` return?", options: ["Only Kabir", "Diya, Aarav and Kabir", "Diya and Kabir", "No rows"], answer: 2, why: "AND is applied before OR, so this reads as: anyone from Delhi, or someone from Pune who is called Kabir. Brackets around the OR would change the meaning." },
        { t: 'table', title: "Result of the CASE query", head: ["student_id","course_id","score","grade"], rows: [["4","2","95","excellent"],["2","1","91","excellent"],["2","3","88","good"],["1","1","85","good"],["3","1","85","good"],["1","2","72","keep practising"]] },
        { t: 'h', text: 'ORDER BY, LIMIT, OFFSET' },
        { t: 'code', lang: 'sql', title: 'sorting and paging', code: `SELECT student_id, score FROM enrollments
ORDER BY score DESC, student_id ASC     -- tie-break for stable results
LIMIT 3;

SELECT name FROM students
ORDER BY city DESC NULLS LAST;          -- DESC puts NULLs first by default

-- page 3, 10 per page (OFFSET gets slow on deep pages)
SELECT * FROM students ORDER BY id LIMIT 10 OFFSET 20;

-- keyset pagination: fast at any depth
SELECT * FROM students WHERE id > 20 ORDER BY id LIMIT 10;`, notes: [
          { line: 2, text: 'Multiple sort keys. Always add a unique tie-breaker for deterministic pages' },
          { line: 6, text: 'NULLS FIRST / NULLS LAST controls where NULLs land' },
          { line: 9, text: 'OFFSET 20 still reads and throws away 20 rows. Page 10,000 is painful' },
          { line: 12, text: 'Keyset (cursor) pagination: remember the last id you saw. An index (lecture 9) jumps straight to it' },
        ] },
        { t: 'callout', kind: 'warn', title: 'No ORDER BY = no order', text: 'Without `ORDER BY`, row order is **not guaranteed** — even if it looks sorted today. Never write code that relies on it.' },
        { t: 'table', title: "Top 3 scores (first query above)", head: ["student_id","score"], rows: [["4","95"],["2","91"],["2","88"]] },
        { t: 'diagram', kind: 'cells', title: 'LIMIT 2 OFFSET 2 on five sorted ids', rows: [
          { label: 'sorted ids', cells: [1, 2, 3, 4, 5], highlight: [2, 3], pointers: [{ index: 2, label: 'returned from here' }] }
        ], caption: 'OFFSET rows are still read and then thrown away, which is why deep pages get slow.' },
        { t: 'h', text: 'INSERT, UPDATE, DELETE — and RETURNING' },
        { t: 'p', text: 'Postgres can hand back the rows you just changed with `RETURNING`. It saves a second query, and it is how an app gets the generated `id` back.' },
        { t: 'p', text: 'We want to practise without spoiling the seed data, because later lectures expect it. So we use a safety net: `BEGIN;` starts a trial run, and `ROLLBACK;` throws away every change made since `BEGIN`. (`COMMIT;` would keep them. More in lecture 10.)' },
        { t: 'code', lang: 'sql', title: 'writing data', code: `BEGIN;

INSERT INTO students (name, email, city)
VALUES ('Ishita', 'ishita@mail.com', 'Pune')
RETURNING id, joined_at;

UPDATE courses
SET fee = fee * 0.9
WHERE title = 'DSA'
RETURNING id, fee;

DELETE FROM enrollments
WHERE student_id = 3 AND course_id = 1;

ROLLBACK;  -- undo all of it; seed data is safe`, notes: [
          { line: 5, text: 'RETURNING gives you the generated id + defaults without a SELECT' },
          { line: 9, text: 'FORGET the WHERE and you update EVERY row. Run a SELECT with the same WHERE first' },
          { line: 13, text: 'Same for DELETE — no WHERE deletes the whole table' },
        ] },
        { t: 'callout', kind: 'tip', title: 'Safe habit', text: 'In psql type `BEGIN;` before any risky UPDATE/DELETE. Check how many rows changed and look at them with a SELECT. Happy? `COMMIT;`. Oops? `ROLLBACK;`. This single habit has saved careers.' },
        { t: 'h', text: 'UPSERT — INSERT ... ON CONFLICT' },
        { t: 'p', text: 'A normal `INSERT` fails if the row would break a UNIQUE or primary key rule. **Upsert** means "insert, or if it already exists, do something else instead".' },
        { t: 'code', lang: 'sql', title: 'insert-or-update', code: `BEGIN;

INSERT INTO enrollments (student_id, course_id, score)
VALUES (1, 1, 90)
ON CONFLICT (student_id, course_id)
DO UPDATE SET score = EXCLUDED.score
RETURNING *;

INSERT INTO students (name, email)
VALUES ('Aarav', 'aarav@mail.com')
ON CONFLICT (email) DO NOTHING;

ROLLBACK;`, notes: [
          { line: 5, text: 'Conflict target: the unique/PK columns that might collide' },
          { line: 6, text: 'EXCLUDED is the row you tried to insert — copy its score onto the existing row' },
          { line: 11, text: 'DO NOTHING skips the duplicate quietly, so running it twice is harmless' },
        ] },
        { t: 'hand', text: "`EXCLUDED` is the row that was turned away at the door. The old row stays in the table, and `EXCLUDED.score` lets you copy the newcomer's value onto it." },
        { t: 'qa', title: 'Interview corner', items: [
          { q: 'DELETE vs TRUNCATE vs DROP?', a: '**DELETE** removes rows (you can filter with WHERE; it works row by row and runs row triggers, which are automatic actions covered in lecture 11). **TRUNCATE** empties the whole table quickly and keeps the id counter unless you add `RESTART IDENTITY`. Both can be rolled back in Postgres. **DROP** removes the table itself — structure and data.' },
          { q: 'Why does `WHERE col = NULL` return nothing?', a: 'NULL means unknown, so `= NULL` evaluates to UNKNOWN, and WHERE only keeps TRUE rows. Use `IS NULL`.' },
          { q: 'LIKE vs ILIKE vs regex?', a: 'LIKE is case-sensitive with `%` and `_`. ILIKE is the case-insensitive Postgres variant. `~` and `~*` do full regex. Leading-wildcard patterns (`%abc`) cannot use a normal index (lecture 9).' },
        ] },
        { t: 'h3', text: 'Common mistakes' },
        { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['Every row was updated', '`UPDATE` without `WHERE`', 'Run inside `BEGIN`, check the count, `ROLLBACK` if wrong'],
          ['Rows with NULL are missing', '`<>` or `NOT IN` against NULL', 'Add `OR col IS NULL`'],
          ['Pages show a row twice', 'Sort column has ties', 'Add a unique tie-breaker such as `id`'],
          ['`column "grade" does not exist` in WHERE', 'WHERE runs before SELECT', 'Repeat the expression or wrap in a subquery'],
          ["`LIKE 'a%'` finds nothing", '`LIKE` is case-sensitive', 'Use `ILIKE`']
        ] },
        { t: 'analogy', title: 'A librarian with a form', text: "A query is a request slip. `FROM` says which shelf, `WHERE` which books to pull, `ORDER BY` how to stack them and `LIMIT` how many to hand over. The librarian fills in the steps in that order, even though you wrote what you wanted to see (`SELECT`) first." },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "List the title and fee of courses costing between 1000 and 1500, cheapest first. A correct result is two rows: `React 1299.00` then `Node.js 1499.00`." },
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
      id: 'aggregation-group-by', title: 'Aggregation: GROUP BY & HAVING', minutes: 20, part: 'Part 2 · Querying',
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
        { t: 'hand', text: "After `GROUP BY course_id`, one output row stands for a whole pile of rows. You may print the label on the pile (`course_id`) or a fact about the pile (count, average). A single `score` is neither, because the pile holds several of them." },
        { t: 'code', lang: "sql", title: "two grouping columns, and what happens to NULL", code: `SELECT course_id, score >= 90 AS topper, COUNT(*) AS n
FROM enrollments
GROUP BY course_id, score >= 90
ORDER BY course_id, topper;

SELECT city, COUNT(*) AS n
FROM students
GROUP BY city
ORDER BY city NULLS LAST;`, notes: [{ line: 3, text: "One group for every different COMBINATION of the two values" }, { line: 8, text: "All NULL cities fall into one group of their own. Here that is Rohan" }], output: ` course_id | topper | n
-----------+--------+---
         1 | f      | 2
         1 | t      | 1
         2 | f      | 1
         2 | t      | 1
         3 | f      | 1

  city  | n
--------+---
 Delhi  | 1
 Mumbai | 1
 Pune   | 2
        | 1` },
        { t: 'h3', text: 'Walkthrough: how one grouped query runs' },
        { t: 'diagram', kind: 'flow', title: 'WHERE, then GROUP BY, then HAVING', steps: [
          { label: '6 rows', sub: 'FROM enrollments', tone: 'violet' },
          { label: '5 rows', sub: 'WHERE score >= 80', tone: 'cyan' },
          { label: '3 groups', sub: 'GROUP BY course_id', tone: 'amber' },
          { label: '1 group', sub: 'HAVING COUNT(*) >= 2', tone: 'green' }
        ], caption: 'These numbers belong to the WHERE and HAVING query further down. Score 72 is dropped first; courses 2 and 3 then have one row each.' },
        { t: 'table', title: 'The groups after WHERE score >= 80', head: ['course_id', 'scores in the pile', 'COUNT(*)', 'passes HAVING?'], rows: [
          ['1', '85, 91, 85', '3', 'yes'],
          ['2', '95', '1', 'no'],
          ['3', '88', '1', 'no']
        ] },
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
        ], output: ` course_id | enrolled |      avg_score
-----------+----------+---------------------
         1 |        3 | 87.0000000000000000` },
        { t: 'hand', text: 'Rule of thumb: if a condition is not about an aggregate, put it in WHERE, not HAVING. Fewer rows means a faster query.' },
        { t: 'quiz', q: 'Which query is valid in Postgres?', options: ['`SELECT city, name, COUNT(*) FROM students GROUP BY city`', '`SELECT city, COUNT(*) FROM students WHERE COUNT(*) > 1 GROUP BY city`', '`SELECT city, COUNT(*) FROM students GROUP BY city HAVING COUNT(*) > 1`', '`SELECT COUNT(*) FROM students GROUP BY`'], answer: 2, why: 'A: name is neither grouped nor aggregated. B: aggregates are not allowed in WHERE. D: GROUP BY needs a column. Only C uses HAVING correctly.' },
        { t: 'h', text: 'Conditional aggregation with FILTER' },
        { t: 'p', text: 'Want several different counts in a single pass — like a pivot? Use `FILTER` (Postgres/standard) or `CASE` from lecture 3 (works everywhere).' },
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
        { t: 'hand', text: "`FILTER` is a doorman for one column only. `COUNT(*)` still counts everyone in the group, while `COUNT(*) FILTER (...)` counts just those it lets in. A `WHERE` would have thrown the rows out for every column." },
        { t: 'quiz', q: "A column `rating` holds the three values 4, NULL and 2. What do `AVG(rating)` and `COUNT(*)` return?", options: ["2 and 3", "3 and 2", "3 and 3", "NULL and 3"], answer: 2, why: "AVG skips the NULL, so it is (4 + 2) / 2 = 3. COUNT(*) counts rows, so all three are counted." },
        { t: 'table', title: "Result of the FILTER query", head: ["course_id","total","toppers","avg_rest"], rows: [["1","3","1","85.0"],["2","2","1","72.0"],["3","1","0","88.0"]] },
        { t: 'h3', text: 'Aggregates after a join, and on no rows' },
        { t: 'p', text: "Two things surprise people in real reports. First, to include things with **zero** matches, you need a `LEFT JOIN` and you must count a column from the optional table. (Joins are explained in the next lecture; read this again after it.) Second, aggregates over no rows return NULL, except `COUNT`, which returns 0." },
        { t: 'table', title: "COUNT(*) against COUNT(column) after a LEFT JOIN", head: ["title","count_star","enrolled"], rows: [["SQL Basics","3","3"],["Node.js","2","2"],["React","1","1"],["DSA","1","0"]] },
        { t: 'table', title: "SELECT COUNT(*), SUM(score), AVG(score) FROM enrollments WHERE score > 100", head: ["count","sum","avg"], rows: [["0","`NULL`","`NULL`"]] },
        { t: 'p', text: "DSA has no students, yet `COUNT(*)` says 1, because the join still produced one row for the course. `COUNT(e.student_id)` skips that NULL and says 0. For totals that should read 0 rather than NULL, write `COALESCE(SUM(score), 0)`." },
        { t: 'analogy', title: 'Counting votes', text: "`GROUP BY` is a counting hall: ballots are first sorted into one box per candidate, then each box is counted. `WHERE` throws out spoiled ballots before sorting. `HAVING` looks at the box totals and announces only candidates above a threshold." },
        { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['`must appear in the GROUP BY clause`', 'A plain column that is neither grouped nor aggregated', 'Group by it, or wrap it in an aggregate'],
          ['`aggregate functions are not allowed in WHERE`', 'WHERE runs before groups exist', 'Move it to `HAVING`'],
          ['Totals are too large', 'A join multiplied the rows before `SUM`', 'Aggregate in a subquery first, then join'],
          ['Average is higher than expected', '`AVG` ignores NULL scores', '`AVG(COALESCE(score, 0))` if missing means zero'],
          ['`ROUND(double precision, integer) does not exist`', '`ROUND` with places needs `numeric`', 'Cast with `::numeric`']
        ] },
        { t: 'h', text: 'GROUPING SETS, ROLLUP — subtotals' },
        { t: 'p', text: 'A report often needs a total line under the groups. `ROLLUP` adds it for you. (`GROUPING SETS` is the general form, where you list exactly which groupings you want.)' },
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
        { t: 'callout', kind: 'info', title: 'Also handy', text: '`SELECT DISTINCT ON (course_id) course_id, student_id, score FROM enrollments ORDER BY course_id, score DESC;` returns the top scorer per course — a Postgres-only shortcut. If two students tie, add `, student_id` to the ORDER BY so the pick is predictable. Window functions (lecture 7) are the portable way.' },
        { t: 'qa', title: 'Interview corner', items: [
          { q: 'COUNT(*) vs COUNT(column) vs COUNT(1)?', a: '`COUNT(*)` and `COUNT(1)` are identical: count rows. `COUNT(column)` counts only rows where that column is not NULL.' },
          { q: 'Can you use a SELECT alias in HAVING or WHERE?', a: 'Not in WHERE/HAVING in standard SQL, since those run before SELECT. Repeat the expression, or wrap the query in a subquery or CTE (lecture 6). ORDER BY and GROUP BY (Postgres extension) can use aliases.' },
          { q: 'What does AVG do with NULLs?', a: 'Ignores them — the average is over non-NULL values only. If NULL should count as 0, use `AVG(COALESCE(score,0))`.' },
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Show each student_id with the number of courses and the average score, only for students with more than one course, best average first. A correct result is two rows: student 2 with `2` and `89.5`, then student 1 with `2` and `78.5`." },
        { t: 'keypoints', items: [
          'Aggregates collapse rows; GROUP BY makes one result row per group.',
          'Every SELECT column is either in GROUP BY or inside an aggregate. (Exception: if you group by a table\'s primary key, you may select its other columns.)',
          'WHERE filters rows before grouping; HAVING filters groups after.',
          '`COUNT(*)` counts rows, `COUNT(col)` skips NULLs. AVG/SUM also skip NULLs.',
          '`FILTER (WHERE ...)` gives clean conditional aggregates; ROLLUP gives subtotals.',
        ] },
      ],
    },
    // ───────────────────────── 5
    {
      id: 'joins', title: 'JOINs, all of them', minutes: 24, part: 'Part 3 · Combining data',
      summary: 'INNER, LEFT, RIGHT, FULL, CROSS, self-joins and anti-joins — with the exact rows that match or vanish.',
      blocks: [
        { t: 'h', text: 'Why we need joins' },
        { t: 'p', text: 'Good schemas split data into tables so nothing is stored twice (lecture 8). The price: to answer "which student took which course?" you must **join** tables back together using the keys. A join pairs rows from two tables where the **ON** condition is true.' },
        { t: 'analogy', title: 'Think of it like this', text: 'One class attendance sheet lists only roll numbers, and another sheet lists a name next to each roll number. Matching the two sheets by roll number is a JOIN. A roll number present in both is an INNER JOIN result; one present in only one sheet shows up with NULLs in a LEFT JOIN.' },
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
        { t: 'p', text: 'psql shows NULL as a blank. Type `\\pset null \'<null>\'` once so you can see it, as in the outputs below.' },
        { t: 'code', lang: 'sql', title: 'left join', code: `SELECT s.name, e.course_id
FROM students s
LEFT JOIN enrollments e ON e.student_id = s.id
ORDER BY s.id, e.course_id;`, notes: [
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
        { t: 'h3', text: 'Walkthrough: how an inner join pairs rows' },
        { t: 'p', text: "Think of the join as testing every possible pair of rows and keeping those where `ON` is true. Postgres uses smarter methods inside, but the answer is always the same as this." },
        { t: 'table', title: 'Pairs tested for the first two students', head: ['student', 'enrollment (student_id, course_id)', 's.id = e.student_id?', 'in the result?'], rows: [
          ['1 Aarav', '(1, 1)', 'yes', 'yes'],
          ['1 Aarav', '(1, 2)', 'yes', 'yes'],
          ['1 Aarav', '(2, 1)', 'no', 'no'],
          ['2 Diya', '(1, 1)', 'no', 'no'],
          ['2 Diya', '(2, 1)', 'yes', 'yes']
        ] },
        { t: 'h', text: 'The join family on one page' },
        { t: 'table', title: 'Join types cheat-sheet', head: ['Join', 'Keeps', 'Our data returns', 'Typical use'], rows: [
          ['`INNER JOIN`', 'Only pairs that satisfy ON', '6 rows (no Rohan)', 'Normal lookups'],
          ['`LEFT JOIN`', 'All left rows + matches (NULL if none)', '7 rows (Rohan with NULLs)', '"All students, even those with no enrollments"'],
          ['`RIGHT JOIN`', 'All right rows + matches', 'Mirror of LEFT', 'Rare — swap table order and use LEFT'],
          ['`FULL OUTER JOIN`', 'All rows from both sides', 'Unmatched on either side appear with NULLs', 'Data reconciliation / diffs'],
          ['`CROSS JOIN`', 'Every left row × every right row', '5 × 4 = 20 rows', 'Generating combinations, calendars'],
          ['`NATURAL JOIN`', 'Joins on same-named columns', 'Avoid — breaks silently when columns change', 'Almost never'],
          ['`LATERAL JOIN`', 'Right side may use the left row', 'Depends on the subquery', 'Top-N per group (lecture 6)'],
        ] },
        { t: 'diagram', kind: 'cells', title: 'Courses vs enrollments: who is unmatched?', caption: 'DSA (4) has no students; this is what FULL / RIGHT JOIN expose.', rows: [
          { label: 'courses.id', cells: [1, 2, 3, 4], highlight: [0, 1, 2], pointers: [{ index: 3, label: 'no match' }] },
          { label: 'enrollments.course_id', cells: [1, 1, 1, 2, 2, 3], highlight: [0, 1, 2, 3, 4, 5] },
        ] },
        { t: 'code', lang: 'sql', title: 'full outer join', code: `SELECT s.name, c.title
FROM enrollments e
FULL OUTER JOIN students s ON s.id = e.student_id
FULL OUTER JOIN courses  c ON c.id = e.course_id
WHERE e.student_id IS NULL                  -- keep only unmatched rows
ORDER BY s.name;`, notes: [
          { line: 3, text: 'Rohan (no enrollment row) appears with c.title NULL' },
          { line: 4, text: 'DSA (no enrollment row) appears with s.name NULL' },
          { line: 5, text: 'No enrollment row means nothing matched. A handy audit query' },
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
ORDER BY e.score DESC, s.name;`, notes: [
          { line: 3, text: 'Chain joins: each ON links the new table to something already present' },
          { line: 5, text: 'LEFT JOIN so a course with NO instructor is not lost (an inner join would drop its students)' },
          { line: 6, text: 'WHERE on the left/inner side is safe. See the warning below for the right side of a LEFT JOIN' },
        ], output: ` name  |   title    | score |  taught_by
-------+------------+-------+-------------
 Meera | Node.js    |    95 | Sandeep Rao
 Diya  | SQL Basics |    91 | Neha Verma
 Diya  | React      |    88 | Sandeep Rao
 Aarav | SQL Basics |    85 | Neha Verma
 Kabir | SQL Basics |    85 | Neha Verma` },
        { t: 'quiz', q: "One student has 3 enrollment rows and 2 payment rows. You join `students` to both tables in the same query. How many result rows does that student get?", options: ["3", "5", "2", "6"], answer: 3, why: "Every enrollment pairs with every payment: 3 times 2. Any SUM over those rows is inflated, so total each side in a subquery or CTE first." },
        { t: 'callout', kind: 'mistake', title: 'The sneaky LEFT JOIN + WHERE bug', text: '`LEFT JOIN enrollments e ON ... WHERE e.score > 80` throws away the NULL rows, silently turning your LEFT JOIN back into an INNER JOIN. If the condition is about the optional side, put it in the **ON** clause: `LEFT JOIN enrollments e ON e.student_id = s.id AND e.score > 80`.' },
        { t: 'hand', text: "`ON` is the matchmaking rule: who may pair up. `WHERE` is an inspection afterwards, on the finished rows. Rohan survives matchmaking with a blank partner, then fails `e.score > 80` at inspection, because a blank score is not above anything." },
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
        { t: 'hand', text: 'If a NULL sneaks into a NOT IN list, the whole result comes back empty. Interviewers love asking about this trap. NOT EXISTS is always safe.' },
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
        { t: 'hand', text: "Imagine two photocopies of the students list, one labelled `a` and one labelled `b`. The join compares a line on one copy with a line on the other. `a.id < b.id` stops you pairing someone with themselves, or listing the same pair twice." },
        { t: 'table', title: "Self join: pairs from the same city", head: ["first","second","city"], rows: [["Aarav","Kabir","Pune"]] },
        { t: 'p', text: "The `CROSS JOIN` returns 5 students x 4 courses = **20 rows**: every combination, whether or not anyone enrolled." },
        { t: 'h', text: 'USING, and how the planner executes joins' },
        { t: 'p', text: '`JOIN enrollments e USING (student_id)` is shorthand when both sides use the *same* column name, and it merges the column in the output. Our `students` table calls its column `id`, so this form does not fit that pair; keep using `ON` there. Under the hood Postgres picks one of three methods. You will see their names in `EXPLAIN`, the command that shows a query\'s plan (lecture 9, where indexes are explained too).' },
        { t: 'table', title: 'Join algorithms', head: ['Algorithm', 'How', 'Best when'], rows: [
          ['**Nested Loop**', 'For each outer row, look up inner (ideally via index)', 'Outer side is small, inner has an index'],
          ['**Hash Join**', 'Build a hash table (instant key lookup) of the smaller side, probe it with the other', 'Large unsorted inputs, equality joins'],
          ['**Merge Join**', 'Both sides sorted on the key; walk them together', 'Already sorted / indexed inputs, huge joins'],
        ] },
        { t: 'qa', title: 'Interview corner', items: [
          { q: 'INNER JOIN vs LEFT JOIN?', a: 'INNER keeps only rows with a match on both sides. LEFT keeps every left row and fills right columns with NULL when nothing matches.' },
          { q: 'How do you find rows in A with no match in B?', a: 'Anti-join: `NOT EXISTS (SELECT 1 FROM B WHERE B.a_id = A.id)` or `LEFT JOIN B ... WHERE B.a_id IS NULL`. Avoid `NOT IN` when the subquery column can be NULL.' },
          { q: 'What is a self join? Give a real example.', a: 'Joining a table to itself under two aliases, e.g. employees with a `manager_id` pointing at employees: `SELECT e.name, m.name AS manager FROM employees e LEFT JOIN employees m ON m.id = e.manager_id`.' },
          { q: 'What happens if the ON condition is missing or always true?', a: 'You get a Cartesian product (every row × every row). Row count explodes — a common cause of runaway queries.' },
        ] },
        { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['Far more rows than expected', 'Missing or incomplete `ON` condition', 'Match on the full key'],
          ['Sums are doubled', 'Two one-to-many joins multiply each other', 'Aggregate each side separately, then join'],
          ['`LEFT JOIN` loses rows', '`WHERE` filters the optional side', 'Move the condition into `ON`'],
          ['`column reference "id" is ambiguous`', 'Both tables have `id`', 'Prefix with the alias: `s.id`']
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "List every course title with the number of students and the instructor name, including courses with neither. A correct result has four rows: SQL Basics 3 Neha Verma, Node.js 2 Sandeep Rao, React 1 Sandeep Rao, DSA 0 NULL." },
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
      id: 'subqueries-ctes', title: 'Subqueries, CTEs & recursion', minutes: 24, part: 'Part 3 · Combining data',
      summary: 'Queries inside queries, readable WITH blocks, set operations, and recursive CTEs for hierarchies.',
      blocks: [
        { t: 'h', text: 'Subqueries — a SELECT used as a value or a table' },
        { t: 'p', text: 'A **subquery** is a SELECT written inside brackets, inside another statement. The inner query produces a result, and the outer query uses it. Example question: "which courses cost more than average?" You first need the average, then compare against it.' },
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
        { t: 'p', text: '`IN` asks "is it equal to any of these?". Its relatives are `ANY` and `ALL`: `fee > ANY (SELECT fee ...)` means bigger than at least one value, and `fee > ALL (SELECT fee ...)` means bigger than every value.' },
        { t: 'table', title: "Scalar subquery: courses pricier than the average fee (1449)", head: ["title","fee"], rows: [["Node.js","1499.00"],["DSA","1999.00"]] },
        { t: 'table', title: "List subquery: students who took SQL Basics", head: ["name"], rows: [["Aarav"],["Diya"],["Kabir"]] },
        { t: 'table', title: "Derived table: average of the per-student averages", head: ["avg_of_averages"], rows: [["87.00"]] },
        { t: 'h', text: 'Correlated subqueries and EXISTS' },
        { t: 'p', text: 'A **correlated** subquery refers to a column of the outer query, so conceptually it re-runs for every outer row. The planner often rewrites it into a join, but think of it as a loop when reasoning.' },
        { t: 'code', lang: 'sql', title: 'correlated', code: `-- each student's best score, via correlated subquery
SELECT s.name,
       (SELECT MAX(e.score) FROM enrollments e WHERE e.student_id = s.id) AS best
FROM students s;

-- EXISTS stops at the first match: cheap
SELECT c.title FROM courses c
WHERE EXISTS (SELECT 1 FROM enrollments e
              WHERE e.course_id = c.id AND e.score >= 90);  -- Node, SQL`, notes: [
          { line: 3, text: 's.id comes from the OUTER query — that is what makes it correlated' },
          { line: 8, text: 'SELECT 1 — EXISTS only cares whether a row exists, not what it contains' },
        ] },
        { t: 'hand', text: "A plain subquery runs on its own and hands over one answer. A correlated one keeps asking \"which row are we on now?\". Picture going down the students list and, for each name, doing a small search in `enrollments`." },
        { t: 'h3', text: 'LATERAL — a subquery in FROM that sees the current row' },
        { t: 'p', text: 'A normal subquery in `FROM` cannot look at the other tables listed there. `LATERAL` lets it, so it runs once per left row and can return several rows and columns. The classic use is "top N per group".' },
        { t: 'code', lang: 'sql', title: 'best 2 scores in every course', code: `SELECT c.title, top.student_id, top.score
FROM courses c
CROSS JOIN LATERAL (
  SELECT student_id, score
  FROM enrollments e
  WHERE e.course_id = c.id
  ORDER BY score DESC, student_id
  LIMIT 2
) AS top
ORDER BY c.id, top.score DESC;`, notes: [
          { line: 3, text: 'For each course, run the bracketed query once' },
          { line: 6, text: 'c.id comes from the row on the left. Only LATERAL allows this in FROM' },
          { line: 8, text: 'LIMIT applies per course. Use LEFT JOIN LATERAL (...) ON true to keep DSA, which has no rows' },
        ], output: `   title    | student_id | score
------------+------------+-------
 SQL Basics |          2 |    91
 SQL Basics |          1 |    85
 Node.js    |          4 |    95
 Node.js    |          1 |    72
 React      |          2 |    88` },
        { t: 'table', title: "Each student's best score (correlated subquery)", head: ["name","best"], rows: [["Aarav","85"],["Diya","91"],["Kabir","85"],["Meera","95"],["Rohan","`NULL`"]] },
        { t: 'p', text: "Rohan has no enrollments, so his inner query finds nothing and the column shows NULL. The `EXISTS` query returns **SQL Basics** and **Node.js**, the two courses where somebody scored 90 or more." },
        { t: 'h', text: 'CTEs — WITH makes queries readable' },
        { t: 'p', text: 'A **Common Table Expression** (CTE) names a subquery up front so the main query reads top-to-bottom like a story. Since Postgres 12 non-recursive CTEs referenced once are inlined like subqueries, so there is no performance penalty; add `MATERIALIZED` to force the old compute-once behaviour.' },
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
        { t: 'hand', text: 'In an interview, breaking a query into CTEs is better than writing a deeply nested subquery. The interviewer can see how you think.' },
        { t: 'h', text: 'Data-modifying CTEs' },
        { t: 'p', text: 'The body of a CTE can also be an `INSERT`, `UPDATE` or `DELETE` with `RETURNING`. That lets you move rows in one step.' },
        { t: 'code', lang: 'sql', title: 'move rows atomically', code: `CREATE TABLE enrollments_archive (LIKE enrollments);

WITH removed AS (
  DELETE FROM enrollments
  WHERE score < 40
  RETURNING *
)
INSERT INTO enrollments_archive
SELECT * FROM removed;`, notes: [
          { line: 1, text: 'An empty table with the same columns as enrollments' },
          { line: 4, text: 'DELETE inside WITH, returning the deleted rows. No seed score is below 40, so nothing moves' },
          { line: 8, text: 'Insert them elsewhere in the SAME statement — all or nothing' },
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
SELECT student_id FROM enrollments WHERE course_id = 2
ORDER BY student_id;`, notes: [
          { line: 3, text: 'Both sides need the same number and compatible types of columns' },
        ], output: ` student_id
------------
          2
          3` },
        { t: 'quiz', q: "Query A returns the values 1, 2, 2 and query B returns 2, 3. How many rows does `A UNION B` return?", options: ["5", "4", "2", "3"], answer: 3, why: "UNION removes all duplicates, including the repeated 2 inside A, leaving 1, 2, 3. UNION ALL would return all 5 rows." },
        { t: 'h', text: 'Recursive CTEs — walking hierarchies' },
        { t: 'p', text: 'Org charts, category trees, comment threads, "friends of friends": data where a row points to another row of the *same* table. A **recursive CTE** has two parts joined by `UNION ALL`: an **anchor** (starting rows) and a **recursive step** that refers to the CTE itself. It repeats until the step returns no new rows.' },
        { t: 'diagram', kind: 'tree', title: 'Example: categories table (id, name, parent_id)', root: { label: 'Courses', sub: 'id 1', children: [
          { label: 'Programming', sub: 'id 2', children: [{ label: 'SQL', sub: 'id 4' }, { label: 'JavaScript', sub: 'id 5', children: [{ label: 'React', sub: 'id 6' }] }] },
          { label: 'Core CS', sub: 'id 3', children: [{ label: 'DSA', sub: 'id 7' }] },
        ] } },
        { t: 'p', text: 'Create that table first. `parent_id` is a foreign key pointing back to the same table; the top row has no parent, so it is NULL.' },
        { t: 'code', lang: 'sql', title: 'categories setup', code: `CREATE TABLE categories (
  id        integer PRIMARY KEY,
  name      text NOT NULL,
  parent_id integer REFERENCES categories(id)
);

INSERT INTO categories VALUES
  (1, 'Courses', NULL),
  (2, 'Programming', 1), (3, 'Core CS', 1),
  (4, 'SQL', 2), (5, 'JavaScript', 2),
  (6, 'React', 5), (7, 'DSA', 3);` },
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
        { t: 'hand', text: "A recursive CTE is a loop in disguise. Start with the top row. Ask \"who are the children of the rows I just found?\", then ask again about those. When a round comes back empty, stop. Each round works only on the newest rows." },
        { t: 'callout', kind: 'warn', title: 'Infinite loops', text: 'If the data has a cycle (A → B → A) a recursive CTE never ends. Guard with a depth limit (`WHERE depth < 20`), track visited ids in an array, or use the `CYCLE` clause (Postgres 14 and later).' },
        { t: 'quiz', q: 'What does a recursive CTE stop on?', options: ['When depth reaches 100 automatically', 'When the recursive step returns zero new rows', 'When it reaches the table\'s last row', 'It never stops by itself unless you use LIMIT'], answer: 1, why: 'Each round feeds the previous round\'s rows into the step. When the step produces nothing, recursion ends. (Cycles are the exception — then it never produces nothing.)' },
        { t: 'qa', title: 'Interview corner', items: [
          { q: 'Subquery vs JOIN — which is faster?', a: 'Often the planner turns IN/EXISTS subqueries into joins anyway, so they are equal. Write what is clearest; check the plan with EXPLAIN (lecture 9) if speed matters.' },
          { q: 'CTE vs subquery vs temp table?', a: 'CTE: readability, lives for one statement. Subquery: same but inline. Temp table (`CREATE TEMP TABLE`): a real table that disappears when your connection ends, can be indexed — use for big intermediate results reused many times.' },
          { q: 'UNION vs UNION ALL?', a: 'UNION removes duplicates (extra sort/hash work). UNION ALL just appends. Default to UNION ALL unless you need dedupe.' },
        ] },
        { t: 'analogy', title: 'Rough work on the side', text: "A subquery is a sum you do in the margin so you can use the answer in the main line. A CTE is the same rough work written above, with a label, so the main line reads like a sentence. Recursion is following a family tree: start at one person, ask for their children, then ask each child the same question until nobody has any." },
        { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['`more than one row returned by a subquery used as an expression`', 'A scalar position got several rows', 'Use `IN`, or aggregate to one value'],
          ['`NOT IN` returns nothing', 'The list contains NULL', 'Use `NOT EXISTS`'],
          ['`subquery in FROM must have an alias`', 'Postgres 15 and earlier require a name', 'Add `AS t`'],
          ['The query never finishes', 'Recursive CTE over a cycle', 'Add a depth limit']
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Using a CTE, list students whose average score is above the average of all enrollment scores (86). A correct result is two rows: Diya (89.5) and Meera (95)." },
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
ORDER BY course_id, score DESC, student_id;`, notes: [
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
        { t: 'hand', text: "Read `OVER (PARTITION BY course_id)` like this: for this row, glance at all rows of the same course, work out the number, and write it next to me. Nobody gets merged. Six rows go in and six rows come out." },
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
        { t: 'hand', text: '"Top N per group" is a pattern that pays off the more you practise it. ROW_NUMBER + PARTITION BY + an outer WHERE rn <= N. That is all.' },
        { t: 'quiz', q: 'Scores are 100, 90, 90, 80. What does DENSE_RANK() give the 80?', options: ['3', '4', '2', '1'], answer: 0, why: 'DENSE_RANK: 100 → 1, both 90s → 2, 80 → 3. RANK would give 4 (gap after the tie). ROW_NUMBER would give 4 as well.' },
        { t: 'h3', text: 'Walkthrough: one partition, three ranking functions' },
        { t: 'table', title: "Course 1, ranked three ways", head: ["student_id","score","row_number","rank","dense_rank"], rows: [["2","91","1","1","1"],["1","85","2","2","2"],["3","85","3","2","2"]] },
        { t: 'p', text: "Students 1 and 3 both scored 85. `ROW_NUMBER` still gives them different numbers, so the tie-breaker decides who is 2 and who is 3. `RANK` and `DENSE_RANK` give both of them 2." },
        { t: 'table', title: "Top scorer per course (result of the query above)", head: ["course_id","student_id","score"], rows: [["1","2","91"],["2","4","95"],["3","2","88"]] },
        { t: 'h', text: 'Running totals and frames' },
        { t: 'p', text: 'When you add `ORDER BY` inside `OVER`, an aggregate becomes cumulative. The **frame** is the slice of the partition the function actually reads. With `ORDER BY`, the default frame is "from the start of the partition up to the current row and its *peers*" (rows that tie with it in the ORDER BY). Write the frame yourself for moving averages: `1 PRECEDING` means one row before.' },
        { t: 'code', lang: 'sql', title: 'cumulative and moving', code: `SELECT id, title, fee,
       SUM(fee) OVER (ORDER BY id)                                   AS running_total,
       AVG(fee) OVER (ORDER BY id
         ROWS BETWEEN 1 PRECEDING AND CURRENT ROW)::numeric(8,2) AS avg_last_2
FROM courses
ORDER BY id;`, notes: [
          { line: 2, text: 'ORDER BY inside OVER turns SUM into a running sum' },
          { line: 4, text: 'Explicit frame: current row and the one before. ROWS counts rows; the other mode, RANGE, treats tied rows as one block' },
        ], output: ` id |   title    |   fee   | running_total | avg_last_2
----+------------+---------+---------------+------------
  1 | SQL Basics |  999.00 |        999.00 |     999.00
  2 | Node.js    | 1499.00 |       2498.00 |    1249.00
  3 | React      | 1299.00 |       3797.00 |    1399.00
  4 | DSA        | 1999.00 |       5796.00 |    1649.00` },
        { t: 'diagram', kind: 'cells', title: 'Frame: ROWS BETWEEN 1 PRECEDING AND CURRENT ROW', caption: 'For the React row the window slides to cover Node.js and React.', rows: [
          { label: 'fee', cells: [999, 1499, 1299, 1999], highlight: [1, 2], pointers: [{ index: 1, label: 'start' }, { index: 2, label: 'current' }] },
        ] },
        { t: 'hand', text: "The frame is a small viewing slot that moves down the table with you. On each row it covers a different set of neighbours, and the function sees only what is inside. A running total is a slot that keeps growing from the top." },
        { t: 'quiz', q: "A table has one row per day with amounts 10, 20 and 30 on three different days. What does `SUM(amount) OVER (ORDER BY day)` show on those rows?", options: ["60, 60, 60", "10, 30, 60", "10, 20, 30", "30, 50, 30"], answer: 1, why: "ORDER BY inside OVER makes the sum cumulative. Without it, every row would show the full total of 60." },
        { t: 'h', text: 'LAG, LEAD, FIRST_VALUE' },
        { t: 'code', lang: 'sql', title: 'looking at neighbours', code: `SELECT id, title, fee,
       LAG(fee)  OVER (ORDER BY id) AS prev_fee,
       LEAD(fee) OVER (ORDER BY id) AS next_fee,
       fee - LAG(fee, 1, fee) OVER (ORDER BY id) AS change_from_prev,
       FIRST_VALUE(title) OVER (ORDER BY fee DESC) AS priciest
FROM courses
ORDER BY id;`, notes: [
          { line: 2, text: 'LAG(x) = value from the previous row; NULL for the first' },
          { line: 4, text: 'LAG(x, offset, default): 3rd arg replaces NULL' },
          { line: 5, text: 'FIRST_VALUE with ORDER BY DESC gives the max-fee course name on every row' },
        ], output: ` id |   title    |   fee   | prev_fee | next_fee | change_from_prev | priciest
----+------------+---------+----------+----------+------------------+----------
  1 | SQL Basics |  999.00 |          |  1499.00 |             0.00 | DSA
  2 | Node.js    | 1499.00 |   999.00 |  1299.00 |           500.00 | DSA
  3 | React      | 1299.00 |  1499.00 |  1999.00 |          -200.00 | DSA
  4 | DSA        | 1999.00 |  1299.00 |          |           700.00 | DSA` },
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
        { t: 'diagram', kind: 'flow', title: 'Where window functions run', steps: [
          { label: 'FROM, WHERE', tone: 'violet' },
          { label: 'GROUP BY, HAVING', tone: 'cyan' },
          { label: 'Window functions', sub: 'see the remaining rows', tone: 'amber' },
          { label: 'ORDER BY, LIMIT', tone: 'green' }
        ], caption: 'Because `WHERE` runs earlier, you cannot filter on a window result there. Wrap the query and filter outside.' },
        { t: 'analogy', title: 'A report card with class average', text: "`GROUP BY` gives you one sheet with the class average, and the students are gone from it. A window function hands every student their own report card, and prints the class average and their rank in a corner of it." },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "For each enrollment show the student_id, score and the difference from the best score in that course. A correct result has 6 rows; the best student of each course shows `0`, student 1 shows `-6` in course 1 and `-23` in course 2." },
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
      id: 'schema-design-normalization', title: 'Schema design & normalization', minutes: 24, part: 'Part 5 · Design & performance',
      summary: 'Relationships, ER thinking, 1NF to BCNF with worked examples — and when to break the rules on purpose.',
      blocks: [
        { t: 'h', text: 'Start with entities and relationships' },
        { t: 'p', text: 'Design on paper first. List the **entities** (nouns: student, course, instructor), their **attributes**, and the **relationships** between them. Each relationship has a *cardinality* (how many of one thing can link to how many of another) that decides where the foreign key goes. A drawing of this is called an **ER diagram** (entity-relationship).' },
        { t: 'table', title: 'Relationship cheat-sheet', head: ['Type', 'Example', 'How to model'], rows: [
          ['One-to-one', 'user and profile', 'FK with UNIQUE on one side (or just merge the tables)'],
          ['One-to-many', 'instructor → courses', 'FK on the **many** side: `courses.instructor_id`'],
          ['Many-to-many', 'students and courses', 'Junction table with two FKs: `enrollments(student_id, course_id)`'],
        ] },
        { t: 'diagram', kind: 'graph', title: 'ER diagram of our schema', caption: 'One instructor teaches many courses; one student and one course relate through many enrollments.', nodes: [
          { id: 'ins', label: 'instructors (1)', x: 85, y: 12, tone: 'cyan' },
          { id: 'cou', label: 'courses (N)', x: 85, y: 50, tone: 'green' },
          { id: 'enr', label: 'enrollments (N)', x: 50, y: 50, tone: 'amber' },
          { id: 'stu', label: 'students (1)', x: 12, y: 50, tone: 'violet' },
        ], edges: [{ from: 'ins', to: 'cou', label: 'teaches', directed: true }, { from: 'stu', to: 'enr', label: 'has', directed: true }, { from: 'cou', to: 'enr', label: 'has', directed: true }] },
        { t: 'quiz', q: "One department has many employees, and each employee belongs to one department. Where does the foreign key go?", options: ["A `department_id` column on `employees`", "A list of employee ids in a column on `departments`", "A junction table holding both ids", "A foreign key on both tables, pointing at each other"], answer: 0, why: "In a one-to-many link the key goes on the \"many\" side. A junction table is for many-to-many." },
        { t: 'h', text: 'Why normalize? Anomalies' },
        { t: 'p', text: 'Imagine one fat table, `course_sheet`, where every row repeats everything:' },
        { t: 'table', title: 'course_sheet: a badly designed table', head: ['student', 'course', 'instructor', 'instructor_email'], rows: [
          ['Aarav', 'SQL Basics', 'Neha', 'neha@jru.dev'],
          ['Aarav', 'Node.js', 'Sandeep', 'sandeep@jru.dev'],
          ['Diya', 'SQL Basics', 'Neha', 'neha@jru.dev'],
        ] },
        { t: 'list', items: [
          '**Update anomaly**: Neha changes her email — you must fix every row; miss one and the data contradicts itself.',
          '**Insert anomaly**: you cannot add a new course until someone enrolls (no student to put in the row).',
          '**Delete anomaly**: delete the only enrollment for a course and you lose the course and its instructor altogether.',
        ] },
        { t: 'p', text: '**Normalization** is a recipe of rules that removes these anomalies by storing each fact exactly once. Each rule is called a normal form; each builds on the earlier one.' },
        { t: 'h', text: 'The normal forms, with examples' },
        { t: 'p', text: 'Four words first. `X → Y` is read "X determines Y": if you know X, there is only one possible Y (a course id determines its title). This is a **functional dependency**, and X is the **determinant**. A **candidate key** is a smallest set of columns that identifies a row (one of them becomes the primary key). A **composite key** is a key made of two or more columns. A **non-key column** is one that is part of no candidate key.' },
        { t: 'steps', items: [
          { title: '1NF — atomic values, no repeating groups', text: 'Every cell holds one value; no comma-separated lists, no `phone1, phone2, phone3` columns. Every row is uniquely identifiable (has a key).' },
          { title: '2NF — no partial dependency', text: 'Applies to composite keys. Every non-key column must depend on the WHOLE key, not just a part of it.' },
          { title: '3NF — no transitive dependency', text: 'Non-key columns must depend on the key, "the whole key, and nothing but the key". A non-key column must not depend on another non-key column.' },
          { title: 'BCNF — every determinant is a candidate key', text: 'A stricter 3NF. If X determines Y, then X must be able to identify the whole row (a superkey: a key, possibly with extra columns). Fixes rare cases where candidate keys overlap.' },
        ] },
        { t: 'hand', text: 'A trick to remember it: "The key (1NF), the whole key (2NF), and nothing but the key (3NF), so help me Codd."' },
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
        { t: 'hand', text: "Ask each column: \"what do I need to know to find your value?\". `score` needs both the student and the course. `course_title` needs only the course. A column that needs just half of the key is living in the wrong table." },
        { t: 'h3', text: '3NF violation and fix' },
        { t: 'p', text: '`courses(id, title, instructor_id, instructor_email)`. Here `id → instructor_id → instructor_email`. The email depends on the instructor, not on the course: a **transitive dependency**. Move `instructor_email` to the `instructors` table.' },
        { t: 'hand', text: "A 3NF problem is a fact about a fact. The course tells you the instructor, and the instructor tells you the email. The email is really about the instructor, so it moves in with the instructor." },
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
        { t: 'p', text: 'Normalized designs are great for correctness and writes. Reads that need 6 joins can be slow. Deliberate **denormalization** (breaking these rules on purpose) copies data to make reads cheap — but now *you* must keep copies in sync.' },
        { t: 'cards', items: [
          { title: 'Counters / aggregates', text: 'Store `courses.enrolled_count`, updated by the app or a trigger (lecture 11), instead of COUNT(*) on every page view.' },
          { title: 'Historical snapshots', text: 'An order must keep the price it was bought at. Copy `unit_price` into order_items — that is *correct*, not denormalized.' },
          { title: 'Reporting tables', text: 'Nightly summary tables or materialized views (saved query results, lecture 11) for dashboards.' },
          { title: 'JSONB blobs', text: 'Truly variable attributes (product specs) fit a JSONB column better than 40 sparse columns.' },
        ] },
        { t: 'h3', text: 'Walkthrough: splitting the bad sheet' },
        { t: 'p', text: "Take `course_sheet` and ask of every column: which thing is this a fact about? Facts about the same thing go in the same table." },
        { t: 'steps', items: [
          { title: 'List the facts', text: 'Student name, course title, instructor name, instructor email.' },
          { title: 'Find the things', text: 'There are three: students, courses and instructors, plus one relationship, "this student takes this course".' },
          { title: 'Give each thing a table and a key', text: '`students(id, name)`, `instructors(id, name, email)`, `courses(id, title, instructor_id)`.' },
          { title: 'Record the relationship', text: '`enrollments(student_id, course_id)`, one row per pair.' },
          { title: 'Check the three anomalies', text: 'A new email is now one `UPDATE`. A course can exist with no students. Removing the last enrollment keeps the course.' }
        ] },
        { t: 'diagram', kind: 'tree', title: 'Which facts hang from which key', root: { label: 'course_sheet', tone: 'red', children: [
          { label: 'students', sub: 'key: id', tone: 'violet', children: [{ label: 'name' }] },
          { label: 'courses', sub: 'key: id', tone: 'cyan', children: [{ label: 'title' }, { label: 'instructor_id' }] },
          { label: 'instructors', sub: 'key: id', tone: 'green', children: [{ label: 'name' }, { label: 'email' }] },
          { label: 'enrollments', sub: 'key: student_id + course_id', tone: 'amber' }
        ] } },
        { t: 'h', text: 'From design to SQL' },
        { t: 'p', text: 'Here is a small shop, showing a one-to-one link, a one-to-many link, a many-to-many link and a price snapshot. Do not run it in your course database; it is a separate example.' },
        { t: 'code', lang: 'sql', title: 'shop schema (separate example)', code: `CREATE TABLE users (
  id    integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email text NOT NULL UNIQUE
);
CREATE TABLE profiles (               -- one-to-one
  user_id integer PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  bio     text
);
CREATE TABLE products (
  id    integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name  text NOT NULL,
  price numeric(10,2) NOT NULL
);
CREATE TABLE orders (                 -- one user, many orders
  id      integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id integer NOT NULL REFERENCES users(id)
);
CREATE TABLE order_items (            -- orders <-> products
  order_id   integer REFERENCES orders(id) ON DELETE CASCADE,
  product_id integer REFERENCES products(id),
  quantity   integer NOT NULL CHECK (quantity > 0),
  unit_price numeric(10,2) NOT NULL,
  PRIMARY KEY (order_id, product_id)
);`, notes: [
          { line: 6, text: 'The foreign key is also the primary key, so each user can have only one profile' },
          { line: 16, text: 'The foreign key sits on the "many" side' },
          { line: 18, text: 'The junction table turns many-to-many into two one-to-many links' },
          { line: 22, text: 'Copied from products at order time, so a later price change does not rewrite history' },
        ] },
        { t: 'h', text: 'Design checklist' },
        { t: 'list', ordered: true, items: [
          'Give every table a primary key (surrogate id is fine) and put UNIQUE on natural identifiers.',
          'Declare every foreign key, and usually add an index on it (lecture 9). Postgres does not do that for you.',
          'Choose delete behaviour per FK: CASCADE only for true parent-owns-child data.',
          'Add NOT NULL by default; allow NULL only when "unknown" is meaningful.',
          'Use `created_at` / `updated_at` timestamptz columns. Consider soft delete (marking a row with a `deleted_at` time instead of removing it) only when you truly need undo or history.',
          'Name things consistently: plural tables, snake_case columns, `<table_singular>_id` for FKs.',
        ] },
        { t: 'callout', kind: 'interview', title: 'Design question to practise', text: 'Design the database for a food-delivery app: users, restaurants, menu items, orders, order items, delivery partners. Where are the many-to-many relationships? What do you snapshot (price at order time)? What indexes will the "my orders" screen need?' },
        { t: 'qa', title: 'Interview corner', items: [
          { q: 'What is normalization and why do it?', a: 'Organising tables so each fact is stored once, using normal forms (1NF–BCNF). It prevents update, insert and delete anomalies and saves space.' },
          { q: 'Explain 3NF in one line.', a: 'Every non-key attribute depends on the key, the whole key, and nothing but the key.' },
          { q: 'Is denormalization bad?', a: 'No, it is a tradeoff: faster reads in exchange for redundancy and sync risk. Normalize first, denormalize with measurements.' },
          { q: 'How do you model many-to-many?', a: 'A junction (associative) table with FKs to both sides, usually with a composite PK, and any relationship attributes (score, enrolled_at) as extra columns.' },
        ] },
        { t: 'analogy', title: 'One phone book, not many scraps', text: "If your friend's number is written on ten scraps of paper, a change means finding all ten, and you will miss one. Keep it in one contact entry and have everything else say \"ask the contact\". That is normalization: one fact, one place, and pointers to it." },
        { t: 'table', title: 'Design mistakes and what they cost', head: ['Mistake', 'What goes wrong', 'Fix'], rows: [
          ['`phone1, phone2, phone3` columns', 'A fourth number needs a schema change', 'A `phones` table'],
          ['`tags` stored as `"sql,node"`', 'No foreign key, slow searching', 'A junction table (or an array for simple labels)'],
          ['No foreign keys "for speed"', 'Orphan rows pointing at nothing', 'Declare them and index them'],
          ['Order lines read the current product price', 'Old invoices change when prices change', 'Copy `unit_price` into the line'],
          ['Real-world value as primary key', 'It changes and every reference must change', 'Surrogate id plus a `UNIQUE` constraint']
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Design tables for a library: members, books, several copies per book, and loans with a due date. A correct design has four tables, loans point at a **copy** (not at a book), authors with many books are not stored as a comma list, and \"which copies are out now?\" is `WHERE returned_at IS NULL`." },
        { t: 'keypoints', items: [
          'Cardinality decides FK placement: FK on the "many" side; many-to-many needs a junction table.',
          'Anomalies (update/insert/delete) are what normalization prevents.',
          '1NF atomic; 2NF no partial dependency; 3NF no transitive dependency; BCNF every determinant is a key.',
          'Denormalize deliberately (counters, snapshots, reporting) and only with evidence.',
          'Postgres does not index foreign keys automatically; add those indexes yourself (lecture 9).',
        ] },
      ],
    },
    // ───────────────────────── 9
    {
      id: 'indexes-explain', title: 'Indexes & EXPLAIN ANALYZE', minutes: 25, part: 'Part 5 · Design & performance',
      summary: 'How a B-tree finds a row among millions, reading query plans, composite/partial/GIN indexes — and when indexes hurt.',
      blocks: [
        { t: 'h', text: 'The problem: Seq Scan' },
        { t: 'p', text: 'Without an index, to find `WHERE email = \'diya@mail.com\'` Postgres reads **every row** of the table: a **sequential scan**. Fine for 5 students, terrible for 5 million. An **index** is a separate sorted structure that lets the database jump straight to the matching rows.' },
        { t: 'analogy', title: 'Think of it like this', text: 'At the back of a textbook there is an **index** page: "Normalization — page 214". You do not read the whole book. You look in the index and open page 214 directly. A database index works the same way, but every new entry also means updating the index (which is why writes get a little slower).' },
        { t: 'h', text: 'Inside a B-tree' },
        { t: 'p', text: 'The default index type is a **B-tree** (balanced tree). Postgres reads and writes data in 8 KB blocks called **pages**. The table\'s own pages, where full rows live in no particular order, are called the **heap**. Each index page holds hundreds of keys (the values being searched), so the tree is very wide and very shallow: a table with **millions** of rows needs only about **3–4 levels**, i.e. 3–4 page reads to find any key. Leaf pages are linked left-to-right, which makes range queries (`BETWEEN`, `ORDER BY`) cheap.' },
        { t: 'hand', text: "The heap is the pile of full rows, in no useful order. The index is a separate sorted list of \"value, and where its row is\". So a lookup is usually two moves: find the address in the index, then go and fetch the row from the heap." },
        { t: 'diagram', kind: 'tree', title: 'B-tree on an id column (simplified)', caption: 'Real pages hold hundreds of keys. Each leaf entry also stores where its row sits in the heap.', root: { label: '50 | 100', sub: 'root page', children: [
          { label: '10 | 25', sub: 'ids < 50', children: [{ label: '1–9' }, { label: '10–24' }, { label: '25–49' }] },
          { label: '60 | 80', sub: '50 to 99', children: [{ label: '50–59' }, { label: '60–79' }, { label: '80–99' }] },
          { label: '120', sub: 'ids ≥ 100', children: [{ label: '100–119' }, { label: '120+' }] },
        ] } },
        { t: 'list', items: [
          'Search for 65: root says "between 50 and 100" → middle internal page says "60–79" → that bottom-level page (**leaf**) holds 65 plus a pointer (**tid**) to the row in the heap.',
          'Lookup cost grows very slowly with table size (written O(log n)): about 4 page reads even for hundreds of millions of rows.',
          'Inserts keep the tree balanced by splitting full pages. That is the extra write cost of every index.',
        ] },
        { t: 'hand', text: 'Postgres automatically creates a B-tree index for primary keys and UNIQUE constraints. It does NOT create one for foreign keys. You have to add that yourself.' },
        { t: 'h', text: 'Creating indexes' },
        { t: 'p', text: '`CREATE INDEX index_name ON table_name (column);` is the whole basic form. The rest below are variations you will pick up as you need them.' },
        { t: 'code', lang: 'sql', title: 'index variety', code: `-- plain B-tree on a lookup column
CREATE INDEX idx_enrollments_course ON enrollments (course_id);

-- composite: column ORDER matters
CREATE INDEX idx_enroll_course_score ON enrollments (course_id, score DESC);

-- partial: index only the rows you query (not yet graded)
CREATE INDEX idx_ungraded ON enrollments (course_id) WHERE score IS NULL;

-- expression index: case-insensitive email lookup
CREATE INDEX idx_students_lower_email ON students (lower(email));

-- covering: INCLUDE adds payload columns for index-only scans
CREATE INDEX idx_courses_instr ON courses (instructor_id) INCLUDE (title);

-- production: build without blocking writes
CREATE INDEX CONCURRENTLY idx_students_city ON students (city);`, notes: [
          { line: 2, text: 'Index every foreign key you JOIN or filter on' },
          { line: 5, text: 'Good for WHERE course_id = ? and WHERE course_id = ? ORDER BY score DESC. Not for filtering on score alone' },
          { line: 8, text: 'Much smaller than a full index when you only ever search a small slice of the rows' },
          { line: 11, text: 'The query must use exactly lower(email) = ... to hit this index' },
          { line: 14, text: 'INCLUDE columns are stored in the index but not searchable, so some queries never touch the table' },
          { line: 17, text: 'CONCURRENTLY avoids blocking inserts and updates while building (takes longer, cannot run inside a transaction)' },
        ] },
        { t: 'h', text: 'Composite index: the leftmost-prefix rule' },
        { t: 'p', text: 'An index on `(a, b, c)` is sorted by a, then b within a, then c within b — like a phone book sorted by surname, then first name. It helps queries that filter on `a`, or `a,b`, or `a,b,c`. It usually does **not** help a query on only `b` or `c`.' },
        { t: 'table', title: 'Index on (course_id, score): which queries can use it?', head: ['Query', 'Uses index?', 'Why'], rows: [
          ['`WHERE course_id = 1`', 'Yes', 'Leftmost column'],
          ['`WHERE course_id = 1 AND score > 80`', 'Yes — best case', 'Seek course 1, then range-scan scores'],
          ['`WHERE course_id = 1 ORDER BY score`', 'Yes, and no sort step', 'Index is already ordered'],
          ['`WHERE score > 80`', 'Poorly / no', 'Skips the leading column. Postgres 18+ can "skip scan" it if `course_id` has few distinct values'],
          ['`WHERE course_id > 1 AND score = 90`', 'Partly', 'Range on first column stops precise use of the second'],
        ] },
        { t: 'callout', kind: 'tip', title: 'Column order rule of thumb', text: 'Put **equality** columns first, then the **range/sort** column last. `(status, created_at)` serves `WHERE status = \'paid\' ORDER BY created_at DESC LIMIT 20` perfectly.' },
        { t: 'h', text: 'Reading EXPLAIN ANALYZE' },
        { t: 'p', text: '`EXPLAIN` shows the plan the planner *intends* to use. `EXPLAIN ANALYZE` actually **runs** the query and adds real timings and row counts. (It really executes — wrap UPDATE/DELETE in a transaction and ROLLBACK.) `EXPLAIN (ANALYZE, BUFFERS)` also shows page reads.' },
        { t: 'p', text: 'Five rows are too few to show anything: Postgres will rightly just read them all. Make a separate practice table with a million rows. `generate_series(1, n)` produces the numbers 1 to n.' },
        { t: 'code', lang: 'sql', title: 'a million rows to practise on', code: `CREATE TABLE big_students (
  id    integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email text NOT NULL,
  city  text NOT NULL
);

INSERT INTO big_students (email, city)
SELECT 'user' || n || '@mail.com',
       (ARRAY['Pune','Delhi','Mumbai'])[1 + n % 3]
FROM generate_series(1, 1000000) AS n;

ANALYZE big_students;`, notes: [
          { line: 8, text: 'INSERT ... SELECT inserts the result of a query' },
          { line: 9, text: 'Picks one of three cities by the remainder of n / 3' },
          { line: 12, text: 'Collects statistics so the planner knows what the table looks like' },
        ] },
        { t: 'code', lang: 'sql', title: 'a lookup with no index on email', code: `EXPLAIN ANALYZE
SELECT * FROM big_students WHERE email = 'user777777@mail.com';`, output: `Gather  (cost=1000.00..13561.43 rows=1 width=29)
        (actual time=130.226..133.765 rows=1 loops=1)
  Workers Planned: 2
  Workers Launched: 2
  ->  Parallel Seq Scan on big_students
        (cost=0.00..12561.33 rows=1 width=29)
        (actual time=89.308..96.340 rows=0 loops=3)
        Filter: (email = 'user777777@mail.com'::text)
        Rows Removed by Filter: 333333
Planning Time: 4.731 ms
Execution Time: 133.809 ms` },
        { t: 'callout', kind: 'remember', title: 'Spot the smell', text: '`Parallel Seq Scan` means several processes ("workers") share the full read. `Rows Removed by Filter: 333333` times `loops=3` = about a million rows read to return **one**. That is what a missing index looks like.' },
        { t: 'code', lang: 'sql', title: 'same query with an index', code: `CREATE INDEX idx_big_email ON big_students (email);

EXPLAIN ANALYZE
SELECT * FROM big_students WHERE email = 'user777777@mail.com';`, output: `Index Scan using idx_big_email on big_students
        (cost=0.42..8.44 rows=1 width=29)
        (actual time=0.103..0.105 rows=1 loops=1)
  Index Cond: (email = 'user777777@mail.com'::text)
Planning Time: 0.719 ms
Execution Time: 0.129 ms` },
        { t: 'p', text: 'About 134 ms became 0.13 ms. `Index Cond` means the index itself did the filtering and nothing was thrown away. Your timings will differ, and newer versions print a few extra lines (PostgreSQL 18 added buffer counts), but the shape is the same. Run `DROP TABLE big_students;` when you finish.' },
        { t: 'hand', text: "When you read a plan, compare work done with work needed. A million rows read to return one is waste. A `Seq Scan` is not bad by itself: reading everything is right when you want most of it, and wrong when you want one needle." },
        { t: 'diagram', kind: 'flow', title: 'How to read a plan', steps: [
          { label: 'Innermost first', sub: 'leaf nodes run first', tone: 'violet' },
          { label: 'cost=a..b', sub: 'planner estimate, arbitrary units', tone: 'cyan' },
          { label: 'actual time', sub: 'real ms (ANALYZE only)', tone: 'pink' },
          { label: 'rows: est vs actual', sub: 'big mismatch = stale stats', tone: 'amber' },
          { label: 'loops', sub: 'multiply time by loops', tone: 'green' },
        ] },
        { t: 'table', title: 'Scan node types', head: ['Node', 'Meaning', 'Good when'], rows: [
          ['`Seq Scan`', 'Read the whole table', 'Table is small, or you need most rows'],
          ['`Index Scan`', 'Walk the index, then fetch each row from the heap', 'Few rows match'],
          ['`Index Only Scan`', 'Answer from the index alone (works best on a recently vacuumed table)', 'All needed columns are in the index'],
          ['`Bitmap Index Scan` + `Bitmap Heap Scan`', 'Collect matching row locations, then read heap pages in order', 'Medium selectivity, or combining several indexes (OR / AND)'],
        ] },
        { t: 'quiz', q: 'A query returns 60% of a table. What will the planner most likely do even if an index exists?', options: ['Use the index anyway, indexes are always faster', 'Do a Seq Scan, because reading almost everything randomly via the index is slower', 'Refuse to run', 'Rebuild the index first'], answer: 1, why: 'Index lookups do random I/O per row. When a large fraction of the table is needed, one sequential pass is cheaper. The planner estimates this from statistics.' },
        { t: 'h', text: 'When indexes do NOT help (or hurt)' },
        { t: 'compare', left: { title: 'Index is ignored / useless', tone: 'bad', items: ['`WHERE lower(email) = ...` with an index on plain `email`', '`WHERE name LIKE \'%arav\'` (leading wildcard)', '`WHERE id::text = \'5\'` (casting the column)', 'Columns with very few different values (a true/false flag)', 'Tiny tables'] }, right: { title: 'Index costs you', tone: 'neutral', items: ['Every INSERT/UPDATE/DELETE must also update each index', 'Disk space and memory (cache) usage', 'Slower bulk loads — drop and recreate indexes for huge imports', 'Too many overlapping indexes confuse maintenance', 'Unused indexes: check `pg_stat_user_indexes`'] } },
        { t: 'callout', kind: 'mistake', title: 'Function on the column kills the index', text: '`WHERE date(joined_at) = \'2026-01-01\'` cannot use an index on `joined_at`. Rewrite as a range: `WHERE joined_at >= \'2026-01-01\' AND joined_at < \'2026-01-02\'`. Same for `WHERE fee + 100 > 1500` — move the arithmetic to the constant side.' },
        { t: 'quiz', q: "There is a B-tree index on `joined_at`. Which filter can use it to jump to one day's rows?", options: ["`WHERE date(joined_at) = '2026-01-01'`", "`WHERE joined_at::text LIKE '2026-01-01%'`", "`WHERE joined_at >= '2026-01-01' AND joined_at < '2026-01-02'`", "`WHERE EXTRACT(DOY FROM joined_at) = 1`"], answer: 2, why: "The index is sorted by the raw column value. A plain range on the bare column can use it; wrapping the column in a function or cast cannot." },
        { t: 'h3', text: 'Walkthrough: finding one email both ways' },
        { t: 'table', title: 'The same lookup on a million rows', head: ['Step', 'Without an index', 'With idx_big_email'], rows: [
          ['1', 'Open the first table page', 'Read the root page of the B-tree'],
          ['2', 'Compare every email on it', 'Follow the pointer for the range holding `user777777`'],
          ['3', 'Repeat for every page (several workers share it)', 'Reach a leaf page, find the entry'],
          ['4', 'Return the one match', 'Fetch that one row from the heap']
        ] },
        { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['Index exists but plan shows `Seq Scan`', 'Table is small, or most rows match', 'Nothing: the planner is right'],
          ['Estimate says 10 rows, actual 100000', 'Stale statistics', '`ANALYZE tablename;`'],
          ['`WHERE lower(email) = ...` is slow', 'Index is on `email`, not on `lower(email)`', 'Create an expression index'],
          ['Deleting a parent row is slow', 'The foreign key column has no index', 'Index the referencing column'],
          ['`EXPLAIN ANALYZE` deleted real rows', 'ANALYZE runs the statement', 'Wrap it in `BEGIN; ... ROLLBACK;`']
        ] },
        { t: 'h', text: 'Other index types' },
        { t: 'table', title: 'Postgres index types', head: ['Type', 'Good for', 'Example'], rows: [
          ['**B-tree** (default)', '`= < > BETWEEN`, ORDER BY. Prefix `LIKE \'abc%\'` needs `text_pattern_ops` (or the C collation)', 'ids, emails, dates'],
          ['**Hash**', 'Only equality', 'Rarely better than B-tree'],
          ['**GIN**', '"Contains" over multi-value data: JSONB, arrays, full-text', '`CREATE INDEX ON events USING gin (payload)`'],
          ['**GiST**', 'Geometry, ranges, nearest-neighbour', 'PostGIS, exclusion constraints'],
          ['**BRIN**', 'Huge append-only tables where values correlate with physical order (timestamps)', 'Tiny index on a log table'],
          ['**HNSW / IVFFlat**', 'Vector similarity (pgvector extension)', 'AI embeddings search'],
        ] },
        { t: 'h', text: 'Keeping the planner informed' },
        { t: 'p', text: 'The planner decides using **statistics** (row counts, value distributions) gathered by `ANALYZE`. Autovacuum does this in the background, but after a bulk load run `ANALYZE table;` yourself. **Autovacuum** is a background helper. Besides statistics, it cleans up old copies of updated and deleted rows (`VACUUM`); lecture 10 explains why those copies exist.' },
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
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "On `big_students`, run `EXPLAIN ANALYZE SELECT * FROM big_students WHERE city = 'Pune' AND id < 100;`, then drop and re-create the email index and compare the email lookup. A correct observation: the id condition uses the primary key index, and without the email index the email lookup returns to a sequential scan that is hundreds of times slower. Exact timings depend on your machine." },
        { t: 'keypoints', items: [
          'B-tree = wide, shallow, balanced; 3–4 page reads to find any row among millions.',
          'PK and UNIQUE get indexes automatically; foreign keys do not.',
          'Composite indexes follow the leftmost-prefix rule; equality columns first.',
          'EXPLAIN ANALYZE: compare estimated vs actual rows; look for Seq Scans removing millions of rows.',
          'Wrapping an indexed column in a function, or a leading `%`, defeats a B-tree. Use an expression index, or a trigram index (lecture 12).',
          'Partial, covering (INCLUDE), GIN, GiST, BRIN solve specific problems. Every index taxes writes.',
        ] },
      ],
    },
    // ───────────────────────── 10
    {
      id: 'transactions-acid-mvcc', title: 'Transactions, ACID, isolation & MVCC', minutes: 25, part: 'Part 6 · Correctness & concurrency',
      summary: 'Atomic money transfers, the four ACID guarantees, isolation levels and anomalies, MVCC snapshots, row locks and deadlocks.',
      blocks: [
        { t: 'h', text: 'A transaction is an all-or-nothing unit' },
        { t: 'p', text: 'Transfer ₹500 from Aarav\'s wallet to Diya\'s: that takes two UPDATEs. If the server crashes between them, ₹500 vanishes. A **transaction** groups statements so they either **all** take effect (`COMMIT`) or **none** do (`ROLLBACK`).' },
        { t: 'code', lang: 'sql', title: 'setup: two small tables for this lecture', code: `CREATE TABLE wallets (
  student_id integer PRIMARY KEY REFERENCES students(id),
  balance    numeric(10,2) NOT NULL CHECK (balance >= 0)
);
INSERT INTO wallets VALUES (1, 1000), (2, 1000);

CREATE TABLE jobs (
  id     integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  status text NOT NULL DEFAULT 'pending'
);
INSERT INTO jobs (status) VALUES ('pending'), ('pending');` },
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
          { label: 'COMMIT', sub: 'saved to disk, visible', tone: 'green' },
        ], edges: ['', 'success'] },
        { t: 'diagram', kind: 'flow', title: 'Failure path', steps: [
          { label: 'BEGIN', tone: 'violet' }, { label: 'statements', tone: 'cyan' }, { label: 'error / ROLLBACK', sub: 'all changes discarded', tone: 'red' },
        ], edges: ['', 'fails'] },
        { t: 'h', text: 'ACID' },
        { t: 'cards', items: [
          { title: 'Atomicity', text: 'All statements succeed or none do. Failed halfway = rolled back.' },
          { title: 'Consistency', text: 'A transaction moves the DB from one valid state to another — constraints (CHECK, FK, UNIQUE) always hold at commit.' },
          { title: 'Isolation', text: 'Concurrent transactions do not see each other\'s half-done work (to a degree set by the isolation level).' },
          { title: 'Durability', text: 'Once COMMIT returns, data survives a crash. Postgres first writes the change to the **WAL** (write-ahead log, a running journal of changes) and forces it onto disk.' },
        ] },
        { t: 'hand', text: 'Interview tip: here "Consistency" means database constraints, not app-level rules. And "C" depends on the other three (A, I, D).' },
        { t: 'h', text: 'Concurrency anomalies' },
        { t: 'p', text: 'A **session** is one connection to the database. When many sessions touch the same data at once (**concurrency**), strange things can happen. An **anomaly** is one of those wrong results. Names to know:' },
        { t: 'table', title: 'Anomalies', head: ['Anomaly', 'What happens', 'Example'], rows: [
          ['**Dirty read**', 'You read data another transaction has not committed (and may roll back)', 'See a balance of ₹500 that is later rolled back'],
          ['**Non-repeatable read**', 'Re-reading the same row gives a different value', 'balance 1000 then 800 inside one transaction'],
          ['**Phantom read**', 'Re-running a range query returns new/missing rows', '`COUNT(*) WHERE city = \'Pune\'` goes from 2 to 3'],
          ['**Lost update**', 'Two read-modify-write cycles overwrite each other', 'Both read stock = 10, both write 9'],
          ['**Write skew**', 'Two transactions each read overlapping data, then write different rows, breaking a rule', 'Two doctors both go off-call, leaving nobody on call'],
        ] },
        { t: 'diagram', kind: 'seq', title: 'Lost update: two buyers, one stock count', actors: ['Session A', 'stock row', 'Session B'], messages: [
          { from: 0, to: 1, text: 'reads stock = 10' },
          { from: 2, to: 1, text: 'reads stock = 10' },
          { from: 0, to: 1, text: 'writes stock = 9' },
          { from: 2, to: 1, text: 'writes stock = 9 (should be 8)' },
        ] },
        { t: 'h', text: 'Isolation levels in Postgres' },
        { t: 'p', text: 'An **isolation level** is a setting for how much a transaction is shielded from others. Stricter levels prevent more anomalies, but may force you to retry. A **snapshot** below means a frozen view of the committed data at one moment.' },
        { t: 'table', title: 'What can still happen in Postgres', head: ['Level', 'Non-repeatable read', 'Phantom', 'How it behaves'], rows: [
          ['READ UNCOMMITTED', 'Possible', 'Possible', 'Postgres treats it exactly as READ COMMITTED'],
          ['**READ COMMITTED** (default)', 'Possible', 'Possible', 'Each statement sees data committed before *that statement* started'],
          ['REPEATABLE READ', 'No', 'No', 'One snapshot for the whole transaction. A conflicting write fails with "could not serialize access"; retry'],
          ['SERIALIZABLE', 'No', 'No', 'As if transactions ran one at a time. Also stops write skew; retry on error 40001'],
        ] },
        { t: 'p', text: 'No level in Postgres allows dirty reads. To watch isolation yourself, open **two** psql windows connected to `jobreadyu`: window A runs the code below line by line, and window B changes the balance between the two SELECTs.' },
        { t: 'code', lang: 'sql', title: 'choosing a level', code: `BEGIN ISOLATION LEVEL REPEATABLE READ;
SELECT balance FROM wallets WHERE student_id = 1;   -- 500
-- window B: UPDATE wallets SET balance = 800 WHERE student_id = 1;
SELECT balance FROM wallets WHERE student_id = 1;   -- still 500 (same snapshot)
COMMIT;`, notes: [
          { line: 1, text: 'Or SET TRANSACTION ISOLATION LEVEL ... as the first statement' },
          { line: 4, text: 'Under READ COMMITTED this second SELECT would return 800' },
        ] },
        { t: 'hand', text: "A snapshot is a photograph of the data. READ COMMITTED takes a new photo for every statement, so other people's commits can appear in the middle of your transaction. REPEATABLE READ takes one photo at your first query and keeps looking at it until you finish." },
        { t: 'h', text: 'MVCC — how Postgres does it without blocking readers' },
        { t: 'p', text: '**Multi-Version Concurrency Control**: an UPDATE never overwrites a row in place. It writes a **new version** of the row and marks the old one as expired. Each row version carries two hidden columns: `xmin` (transaction that created it) and `xmax` (transaction that deleted/replaced it). A query takes a **snapshot** and sees only the versions that were committed when the snapshot was taken.' },
        { t: 'table', title: 'Row versions after updating 1000 to 800 (transaction 750)', head: ['version', 'balance', 'xmin', 'xmax'], rows: [
          ['old (v1)', '1000', '700', '750'],
          ['new (v2)', '800', '750', '0 (still current)'],
        ] },
        { t: 'hand', text: "Postgres keeps books like a careful accountant: never erase, just strike out the old line and write a new one. `xmin` says who wrote a line and `xmax` says who struck it out. An older reader can still read the struck line, so it never has to wait." },
        { t: 'diagram', kind: 'seq', title: 'Reader is never blocked by a writer', actors: ['Session A (reader)', 'Table (row versions)', 'Session B (writer)'], messages: [
          { from: 0, to: 1, text: 'BEGIN; SELECT balance → sees v1 = 1000' },
          { from: 2, to: 1, text: 'UPDATE → creates v2 = 800 (v1.xmax = txB)' },
          { from: 2, to: 1, text: 'COMMIT' },
          { from: 0, to: 1, text: 'SELECT again (READ COMMITTED) → v2 = 800' },
          { from: 1, to: 0, text: 'with REPEATABLE READ you would still see v1', dashed: true },
        ] },
        { t: 'callout', kind: 'info', title: 'Readers do not block writers, writers do not block readers', text: 'That is MVCC\'s big win. Two *writers* on the **same row** still queue up. The price of MVCC: old row versions pile up as "dead tuples". **VACUUM** (run automatically by autovacuum) reclaims them. Table bloat and long-open transactions that stop vacuum are common production issues.' },
        { t: 'h', text: 'Locks: row-level, explicit, and deadlocks' },
        { t: 'p', text: 'A **lock** is a "this is mine for now" mark. UPDATE and DELETE take a **row lock** until the transaction ends. A second writer on that row waits. To read-then-write safely (avoid lost updates), lock the row first:' },
        { t: 'code', lang: 'sql', title: 'safe read-modify-write', code: `BEGIN;
SELECT balance FROM wallets WHERE student_id = 1 FOR UPDATE;   -- lock row
-- app checks balance >= 500 ...
UPDATE wallets SET balance = balance - 500 WHERE student_id = 1;
COMMIT;

-- queue workers: grab jobs without waiting on each other
BEGIN;
SELECT id FROM jobs
WHERE status = 'pending'
ORDER BY id
LIMIT 1
FOR UPDATE SKIP LOCKED;
-- ... do the job, mark it done ...
COMMIT;`, notes: [
          { line: 2, text: 'FOR UPDATE locks the selected rows; competing transactions wait here' },
          { line: 4, text: 'Often you can skip the explicit lock: add AND balance >= 500 to the UPDATE and check that 1 row changed' },
          { line: 13, text: 'SKIP LOCKED makes Postgres a decent job queue — each worker gets a different row' },
        ] },
        { t: 'quiz', q: "Stock is 10. Two sessions run `UPDATE products SET stock = stock - 1 WHERE id = 7` at the same moment, at the default isolation level. What is the final stock?", options: ["9, because one update overwrites the other", "10, because both are rolled back", "It depends, and one session always gets an error", "8, because the second update waits and then uses the new value"], answer: 3, why: "The second UPDATE waits for the row lock, then works on the latest committed row. A lost update happens when your app reads the value first and writes back its own calculation." },
        { t: 'diagram', kind: 'seq', title: 'Classic deadlock', actors: ['Txn 1', 'Row A', 'Row B', 'Txn 2'], messages: [
          { from: 0, to: 1, text: 'locks A' }, { from: 3, to: 2, text: 'locks B' },
          { from: 0, to: 2, text: 'wants B … waits' }, { from: 3, to: 1, text: 'wants A … waits' },
          { from: 1, to: 0, text: 'DEADLOCK: Postgres aborts one txn (error 40P01)', dashed: true },
        ] },
        { t: 'callout', kind: 'tip', title: 'Avoiding deadlocks', text: 'A **deadlock** is two transactions each waiting for the other. Always touch rows in a **consistent order** (e.g. lower student_id first). Keep transactions short. Retry on deadlock (40P01) and serialization failure (40001).' },
        { t: 'quiz', q: 'Default Postgres isolation level is READ COMMITTED. In a single transaction you `SELECT COUNT(*)` twice and another session commits an INSERT in between. What do you see?', options: ['Same count both times', 'Second count is higher (phantom row)', 'An error is thrown', 'The second SELECT blocks until you commit'], answer: 1, why: 'Under READ COMMITTED every statement gets a fresh snapshot, so the newly committed row appears. Use REPEATABLE READ for one stable snapshot.' },
        { t: 'h3', text: 'Walkthrough: a transfer that fails half way' },
        { t: 'table', title: 'Balances start at 1000 and 1000; try to move 1500', head: ['Step', 'Wallet 1', 'Wallet 2', 'What others see'], rows: [
          ['`BEGIN`', '1000', '1000', '1000 / 1000'],
          ['Add 1500 to wallet 2', '1000', '2500 (not committed)', '1000 / 1000'],
          ['Subtract 1500 from wallet 1', 'CHECK fails', '2500 (not committed)', '1000 / 1000'],
          ['`ROLLBACK`', '1000', '1000', '1000 / 1000']
        ] },
        { t: 'analogy', title: 'A pencil draft, then ink', text: "A transaction is working in pencil on your own copy of the page. Nobody else sees the pencil marks. `COMMIT` inks them onto the shared page all at once. `ROLLBACK` rubs them out. There is never a moment when others see half your changes." },
        { t: 'h', text: 'Other useful pieces' },
        { t: 'list', items: [
          '**SAVEPOINT** lets you roll back part of a transaction: `SAVEPOINT s1; ... ROLLBACK TO s1;`.',
          '**Advisory locks** (`pg_advisory_xact_lock(key)`) are locks whose meaning your app decides, e.g. "only one nightly job runs at a time".',
          'One failed statement inside a transaction puts it in an **aborted** state: everything until ROLLBACK errors with "current transaction is aborted".',
          '**Optimistic concurrency**: add a `version` column; `UPDATE ... WHERE id = $1 AND version = $2` (`$1`, `$2` are values the app fills in) and check that a row changed.',
          '**Idempotency keys** (a unique id per request, with a UNIQUE constraint) make a retried payment count only once.',
        ] },
        { t: 'qa', title: 'Interview corner', items: [
          { q: 'Explain ACID with an example.', a: 'Bank transfer: Atomicity (debit and credit both happen or neither), Consistency (CHECK balance >= 0 holds), Isolation (another session never sees the money missing from both accounts), Durability (after COMMIT a crash does not lose it).' },
          { q: 'What is MVCC?', a: 'Instead of locking rows for readers, the DB keeps multiple row versions and each transaction reads from a snapshot. Readers never block writers and vice versa. Dead versions are cleaned up by VACUUM.' },
          { q: 'What does Postgres use as default isolation level and what are its limits?', a: 'READ COMMITTED. Each statement sees the latest committed data, so non-repeatable reads and phantoms can occur inside a transaction.' },
          { q: 'How do you prevent a lost update?', a: 'Use `SELECT ... FOR UPDATE`, atomic `SET x = x - n` statements, optimistic version checks, or REPEATABLE READ/SERIALIZABLE with retry.' },
          { q: 'What is a deadlock and how does Postgres handle it?', a: 'Two transactions each hold a lock the other needs. Postgres detects the cycle (after `deadlock_timeout`, 1s default), aborts one transaction with an error, and the other proceeds. The app should retry.' },
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Open two psql windows. In A run `BEGIN; UPDATE wallets SET balance = balance + 1 WHERE student_id = 1;`. In B select that wallet, then try the same update. Correct behaviour: B's select shows the old balance at once, B's update **waits**, and it finishes the moment A commits. The final balance is 2 higher." },
        { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['`current transaction is aborted, commands ignored`', 'An earlier statement in the transaction failed', '`ROLLBACK`, then start again'],
          ['`could not serialize access due to concurrent update`', 'REPEATABLE READ or SERIALIZABLE found a conflict', 'Retry the whole transaction'],
          ['`deadlock detected`', 'Two transactions locked rows in opposite order', 'Lock in one agreed order and retry'],
          ['An update hangs for ever', 'Another session holds the lock and is `idle in transaction`', 'Look in `pg_stat_activity`; commit sooner']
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
      id: 'views-functions-roles', title: 'Views, functions, roles & backups', minutes: 18, part: 'Part 7 · The Postgres toolbox',
      summary: 'Save queries, run logic inside the database, control who can do what, and move data in and out safely.',
      blocks: [
        { t: 'h', text: 'Views: save a query under a name' },
        { t: 'p', text: 'If you keep writing the same join, save it as a **view**. A view stores no data. Each time you select from it, Postgres runs the saved query, so the answer is always fresh. A **materialized view** stores the *result* instead: faster to read, but out of date until you refresh it.' },
        { t: 'code', lang: 'sql', title: 'view and materialized view', code: `CREATE VIEW course_stats AS
SELECT c.id, c.title,
       COUNT(e.student_id)    AS enrolled,
       ROUND(AVG(e.score), 1) AS avg_score
FROM courses c
LEFT JOIN enrollments e ON e.course_id = c.id
GROUP BY c.id;

SELECT * FROM course_stats ORDER BY id;

CREATE MATERIALIZED VIEW daily_signups AS
SELECT joined_at::date AS day, COUNT(*) AS n
FROM students
GROUP BY 1;

CREATE UNIQUE INDEX ON daily_signups (day);
REFRESH MATERIALIZED VIEW CONCURRENTLY daily_signups;`, notes: [
          { line: 1, text: 'A view is used like a table in SELECT' },
          { line: 7, text: 'Grouping by the primary key lets you also select c.title' },
          { line: 14, text: 'GROUP BY 1 means: group by the first column in SELECT' },
          { line: 17, text: 'CONCURRENTLY lets people keep reading during the refresh. It needs the unique index above' },
        ], output: ` id |   title    | enrolled | avg_score
----+------------+----------+-----------
  1 | SQL Basics |        3 |      87.0
  2 | Node.js    |        2 |      83.5
  3 | React      |        1 |      88.0
  4 | DSA        |        0 |` },
        { t: 'compare', left: { title: 'View', tone: 'neutral', items: ['Stores the query only', 'Always current', 'As slow as the query itself'] }, right: { title: 'Materialized view', tone: 'neutral', items: ['Stores the result rows', 'Stale until `REFRESH`', 'Fast to read, can be indexed'] } },
        { t: 'hand', text: "A view is a saved question. A materialized view is a saved answer. Ask the saved question and you get today's data. Read the saved answer and you get the data as it was at the last `REFRESH`." },
        { t: 'table', title: "SELECT * FROM course_stats", head: ["id","title","enrolled","avg_score"], rows: [["1","SQL Basics","3","87.0"],["2","Node.js","2","83.5"],["3","React","1","88.0"],["4","DSA","0","`NULL`"]] },
        { t: 'diagram', kind: 'seq', title: 'View against materialized view', actors: ['You', 'View', 'Materialized view', 'Tables'], messages: [
          { from: 0, to: 1, text: 'SELECT' },
          { from: 1, to: 3, text: 'run the stored query now' },
          { from: 3, to: 0, text: 'fresh rows', dashed: true },
          { from: 0, to: 2, text: 'SELECT' },
          { from: 2, to: 0, text: 'stored rows, maybe old', dashed: true },
          { from: 0, to: 2, text: 'REFRESH MATERIALIZED VIEW' },
          { from: 2, to: 3, text: 'recompute and store' }
        ] },
        { t: 'h', text: 'Functions: logic that lives in the database' },
        { t: 'p', text: 'You have used built-in functions such as `lower()`. You can write your own. The simplest kind is just a query with a name and inputs. For if/else, variables and loops, Postgres has its own small language, **PL/pgSQL**.' },
        { t: 'code', lang: 'sql', title: 'your own function', code: `CREATE FUNCTION course_count(p_student integer)
RETURNS bigint
LANGUAGE sql
STABLE
AS $$
  SELECT COUNT(*) FROM enrollments WHERE student_id = p_student;
$$;

SELECT name, course_count(id) AS courses
FROM students
ORDER BY id;`, notes: [
          { line: 1, text: 'One input, a whole number, named p_student' },
          { line: 4, text: 'STABLE promises the function only reads data' },
          { line: 5, text: '$$ marks where the body starts and ends, so you can use quotes inside it' },
        ], output: ` name  | courses
-------+---------
 Aarav |       2
 Diya  |       2
 Kabir |       1
 Meera |       1
 Rohan |       0` },
        { t: 'table', title: "SELECT name, course_count(id) AS courses FROM students", head: ["name","courses"], rows: [["Aarav","2"],["Diya","2"],["Kabir","1"],["Meera","1"],["Rohan","0"]] },
        { t: 'h', text: 'Triggers: run a function automatically' },
        { t: 'p', text: 'A **trigger** tells Postgres: "whenever a row is inserted, updated or deleted here, run this function". The usual example is keeping an `updated_at` column correct, no matter which app made the change.' },
        { t: 'diagram', kind: 'flow', title: 'What an UPDATE does with a BEFORE trigger', steps: [
          { label: 'UPDATE courses', tone: 'violet' },
          { label: 'Trigger fires', sub: 'once per changed row', tone: 'amber' },
          { label: 'Function edits NEW', sub: 'updated_at = now()', tone: 'cyan' },
          { label: 'Row saved', tone: 'green' },
        ] },
        { t: 'code', lang: 'sql', title: 'updated_at trigger', code: `ALTER TABLE courses
  ADD COLUMN updated_at timestamptz NOT NULL DEFAULT now();

CREATE FUNCTION set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at := now();
  RETURN NEW;
END;
$$;

CREATE TRIGGER courses_updated_at
BEFORE UPDATE ON courses
FOR EACH ROW
EXECUTE FUNCTION set_updated_at();`, notes: [
          { line: 8, text: 'Here BEGIN ... END wraps a block of code. It does not start a transaction' },
          { line: 9, text: 'NEW is the row about to be saved (OLD is the row before the change)' },
          { line: 10, text: 'A BEFORE trigger must return the row to save' },
          { line: 16, text: 'Runs once for every affected row' },
        ] },
        { t: 'callout', kind: 'warn', title: 'Triggers are invisible', text: 'Someone reading your app code cannot see them. Use them for small bookkeeping (timestamps, audit logs), not for core business logic that people need to find and test.' },
        { t: 'quiz', q: 'You need a dashboard total that is slow to compute, and it is fine if it is an hour old. What fits best?', options: ['A normal view', 'A materialized view refreshed every hour', 'A trigger on SELECT', 'A temporary table in each request'], answer: 1, why: 'A materialized view stores the result, so reads are cheap, and you decide when to refresh. A normal view would recompute every time. There is no trigger on SELECT.' },
        { t: 'h', text: 'Roles and permissions' },
        { t: 'p', text: 'So far you have probably worked as an all-powerful user (a **superuser** or owner). Your app should not. Create a **role** for it and `GRANT` only what it needs. This is the **principle of least privilege**: if the app is hacked, the damage stays small.' },
        { t: 'code', lang: 'sql', title: 'a limited app user', code: `CREATE ROLE app_user LOGIN PASSWORD 'change-me';

GRANT CONNECT ON DATABASE jobreadyu TO app_user;
GRANT USAGE ON SCHEMA public TO app_user;
GRANT SELECT, INSERT, UPDATE, DELETE
  ON ALL TABLES IN SCHEMA public TO app_user;

CREATE ROLE reporter LOGIN PASSWORD 'change-me-too';
GRANT USAGE ON SCHEMA public TO reporter;
GRANT SELECT ON course_stats TO reporter;

REVOKE DELETE ON students FROM app_user;`, notes: [
          { line: 1, text: 'LOGIN makes it a user that can connect' },
          { line: 4, text: 'Without USAGE on the schema, the role cannot reach anything inside it' },
          { line: 6, text: 'Covers tables that exist now. For future ones, see ALTER DEFAULT PRIVILEGES' },
          { line: 10, text: 'reporter can read the view without any access to the tables behind it' },
          { line: 12, text: 'REVOKE takes a permission back' },
        ] },
        { t: 'hand', text: "Permissions work like keys in a building. `CONNECT` gets you through the front door, `USAGE` on the schema into the corridor, and `SELECT` on a table opens one room. If you see \"permission denied\", check which of the keys is missing." },
        { t: 'quiz', q: "You run `GRANT SELECT ON ALL TABLES IN SCHEMA public TO reporter`. Next week you create a new table in that schema. With no other settings, can `reporter` read it?", options: ["Yes, the grant covers the whole schema forever", "Yes, every new table is readable by every role", "No, the grant covered only the tables that existed at that moment", "Only if `reporter` creates the table again"], answer: 2, why: "ON ALL TABLES applies to existing tables. Use ALTER DEFAULT PRIVILEGES for future ones, or grant again." },
        { t: 'table', title: 'What app_user may do', head: ['Statement run as app_user', 'Allowed?', 'Why'], rows: [
          ['`SELECT * FROM students`', 'yes', '`SELECT` was granted'],
          ['`UPDATE courses SET fee = 0`', 'yes', '`UPDATE` was granted, so add checks in the app'],
          ['`DROP TABLE students`', 'no', 'Only the owner (or a superuser) can drop'],
          ['`CREATE ROLE x`', 'no', 'No `CREATEROLE` right'],
          ['`TRUNCATE enrollments`', 'no', '`TRUNCATE` is a separate privilege that was not granted']
        ] },
        { t: 'h', text: 'Getting data in and out' },
        { t: 'p', text: 'Spreadsheets travel as **CSV** files (comma-separated values). psql\'s `\\copy` reads and writes them on your own computer. For a backup of a whole database, use the `pg_dump` tool in the terminal.' },
        { t: 'code', lang: 'sql', title: 'CSV with psql', code: `\\copy students TO 'students.csv' WITH (FORMAT csv, HEADER)

CREATE TABLE students_import (LIKE students);
\\copy students_import FROM 'students.csv' WITH (FORMAT csv, HEADER)`, notes: [
          { line: 1, text: 'Export: one line, no semicolon, because it is a meta-command' },
          { line: 4, text: 'Import into a spare table first, check it, then INSERT ... SELECT the good rows' },
        ] },
        { t: 'code', lang: 'bash', title: 'backup and restore (terminal)', code: `pg_dump -Fc -d jobreadyu -f jobreadyu.dump

createdb jobreadyu_copy
pg_restore -d jobreadyu_copy jobreadyu.dump`, notes: [
          { line: 1, text: '-Fc is the compressed "custom" format that pg_restore reads. Add -h and -U for a remote server' },
          { line: 4, text: 'Restoring into a fresh database is how you prove the backup works' },
        ] },
        { t: 'hand', text: 'A backup you have never restored is only a hope. Try the restore once, before you need it.' },
        { t: 'qa', title: 'Interview corner', items: [
          { q: 'View vs materialized view?', a: 'A view is a stored query run each time (always current). A materialized view stores the results on disk, is fast to read, and must be refreshed.' },
          { q: 'What is a trigger?', a: 'A function the database runs automatically when rows are inserted, updated or deleted. Useful for timestamps and audit logs; risky when it hides business logic.' },
          { q: 'Function vs procedure in Postgres?', a: 'A function returns a value and is used inside a query. A procedure is run with `CALL` and can commit or roll back inside itself.' },
          { q: 'Why should an app not connect as the superuser?', a: 'Least privilege. A bug or SQL injection can then only do what that role is allowed to do, not drop tables or read everything.' },
        ] },
        { t: 'analogy', title: 'Shortcuts, helpers and keys', text: "A view is a bookmark to a search. A function is a calculator button you added yourself. A trigger is an automatic door closer: it acts whether or not you remember. Roles are the keys, and good security gives each person only the keys their job needs." },
        { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['Materialized view shows old numbers', 'Never refreshed', 'Schedule `REFRESH MATERIALIZED VIEW`'],
          ['`permission denied for table`', 'The role lacks a grant', '`GRANT`, and set default privileges for future tables'],
          ['A column changes "by itself"', 'A trigger on the table', 'Look with `\\d tablename`'],
          ['Restore fails: database does not exist', '`pg_restore -d` needs it to exist', '`createdb` first']
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Create a view `student_summary` with name, city and number of courses, including students with none. A correct result has 5 rows with Aarav 2, Diya 2, Kabir 1, Meera 1, Rohan 0. Insert an enrollment and select again: the view updates without any refresh." },
        { t: 'keypoints', items: [
          'A view is a saved query; a materialized view is a saved result that needs `REFRESH`.',
          'Functions package logic; triggers run a function automatically on data changes.',
          '`GRANT` / `REVOKE` control access. Give your app its own limited role.',
          '`\\copy` moves CSV files; `pg_dump` and `pg_restore` back up and restore. Test the restore.',
        ] },
      ],
    },
    // ───────────────────────── 12
    {
      id: 'jsonb-search-extensions', title: 'JSONB, full-text search & extensions', minutes: 22, part: 'Part 7 · The Postgres toolbox',
      summary: 'Document-style data inside SQL, real search without a separate search engine, arrays, and extensions like pg_trgm and pgvector.',
      blocks: [
        { t: 'h', text: 'JSONB — flexible data, still in Postgres' },
        { t: 'p', text: '**JSON** is a common text format for nested data: `{"level": "beginner", "tags": ["sql", "db"]}`. Curly braces hold *key: value* pairs (an *object*), square brackets hold a list (an *array*). Postgres has two JSON types. `json` stores the raw text. **`jsonb`** stores a parsed binary form: slightly slower to insert, much faster to query, **indexable**. Always pick `jsonb` unless you need to preserve key order and whitespace exactly.' },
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
UPDATE courses SET meta = meta || '{"certificate":true}'    -- merge keys
WHERE title = 'SQL Basics';
UPDATE courses SET meta = meta - 'certificate'              -- remove key
WHERE title = 'SQL Basics';`, notes: [
          { line: 7, text: '-> returns jsonb (chainable); ->> returns text (end of the chain)' },
          { line: 9, text: '#>> walks a path of keys; cast to the type you need' },
          { line: 11, text: '@> means "contains": left JSON includes right JSON. This is the operator GIN indexes accelerate' },
          { line: 13, text: 'jsonb_set replaces a nested value without rewriting the whole object in your app code' },
          { line: 14, text: '|| merges, - deletes a key. Without the WHERE, every course would change' },
        ] },
        { t: 'hand', text: "`->` hands you another piece of JSON, so you can keep digging. `->>` hands you plain text, so the digging is over. A handy habit: use `->` for every step on the way down and `->>` only for the last one." },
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
        { t: 'quiz', q: "A `jsonb` column `meta` holds `{\"weeks\": 6}`. What does `meta ->> 'weeks'` return?", options: ["The text value `6`, which you cast if you need a number", "The integer 6, ready for arithmetic", "A jsonb object with one key", "NULL, because `->>` only works on arrays"], answer: 0, why: "`->>` always returns text. Write `(meta ->> 'weeks')::int` before comparing or adding it as a number." },
        { t: 'p', text: 'A B-tree sorts whole values, so it cannot look *inside* a document. For that there is **GIN**, an "inverted" index: for each key, value or word it keeps the list of rows that contain it.' },
        { t: 'code', lang: 'sql', title: 'indexing jsonb', code: `-- whole-document GIN: supports @>, ?, ?|, ?&
CREATE INDEX idx_courses_meta ON courses USING gin (meta);

-- smaller/faster, supports only @> and path ops
CREATE INDEX idx_courses_meta_p ON courses USING gin (meta jsonb_path_ops);

-- one hot key? a plain B-tree expression index is best
CREATE INDEX idx_courses_level ON courses ((meta ->> 'level'));`, notes: [
          { line: 2, text: 'GIN = inverted index: maps every key/value to the rows containing it' },
          { line: 8, text: 'For equality/range on ONE known key, B-tree on the expression beats GIN. Query must use the same expression' },
        ] },
        { t: 'hand', text: 'Rule: if you keep using a field in WHERE/JOIN/ORDER BY, make it a proper column. Keep JSONB for "everything else".' },
        { t: 'table', title: "Result of the SELECT above: SQL Basics, before the later updates", head: ["title","syllabus_json","weeks_text","weeks_int","first_tag"], rows: [["SQL Basics","{\"weeks\": 6}","6","6","sql"]] },
        { t: 'h', text: 'Full-text search' },
        { t: 'p', text: '`LIKE \'%sql%\'` is slow and dumb: no stemming ("running" ≠ "run"), no ranking. Postgres has real full-text search: text → **tsvector** (a list of words reduced to their root, called *stemming*, with their positions) and a search string → **tsquery**, matched with `@@`. Common words like "the" (*stop-words*) are dropped.' },
        { t: 'diagram', kind: 'flow', title: 'How full-text search works', steps: [
          { label: 'Raw text', sub: '"Learning SQL joins quickly"', tone: 'violet' },
          { label: 'Parse + stem + drop stop-words', sub: "'join':3 'learn':1 'quick':4 'sql':2", tone: 'cyan' },
          { label: 'tsvector (GIN indexed)', tone: 'pink' },
          { label: 'query: websearch_to_tsquery', sub: "'join sql'", tone: 'amber' },
          { label: 'Match @@ + rank', tone: 'green' },
        ] },
        { t: 'hand', text: "Full-text search boils both the document and your search down to root words before comparing them. \"Learning\" becomes `learn`, so a search for \"learns\" still finds it. `LIKE` compares raw letters and knows nothing about words." },
        { t: 'code', lang: 'sql', title: 'search over course titles + descriptions', code: `ALTER TABLE courses ADD COLUMN description text;
UPDATE courses SET description = 'Learn SQL queries and data modeling'
WHERE title = 'SQL Basics';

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
          { line: 5, text: 'Generated column: Postgres computes it and keeps it in sync' },
          { line: 7, text: 'Weight A (title) ranks higher than B (description)' },
          { line: 11, text: 'GIN index makes @@ fast over millions of rows' },
          { line: 15, text: 'ts_headline marks the matched words in a snippet' },
          { line: 16, text: 'Understands search-box syntax: quotes for phrases, OR, and -word to exclude' },
        ] },
        { t: 'callout', kind: 'tip', title: 'Typo-tolerant "contains" search with pg_trgm', text: 'An **extension** is an add-on you switch on. `pg_trgm` compares text by its 3-letter pieces: `CREATE EXTENSION pg_trgm; CREATE INDEX ON students USING gin (name gin_trgm_ops);` makes `ILIKE \'%arav%\'` and the "looks similar" test `name % \'Arav\'` fast on large tables. Great for autocomplete boxes.' },
        { t: 'table', title: "Result of the search query", head: ["title","rank","snippet"], rows: [["SQL Basics","0.28876537","Learn <b>SQL</b> queries and <b>data</b> <b>modeling</b>"]] },
        { t: 'h', text: 'Arrays' },
        { t: 'p', text: 'An **array** column holds a list of values of one type. It suits short, simple lists. If the items need their own details or foreign keys, use a separate table instead.' },
        { t: 'code', lang: 'sql', title: 'arrays', code: `ALTER TABLE students ADD COLUMN skills text[] DEFAULT '{}';
UPDATE students SET skills = ARRAY['sql','node'] WHERE id = 1;

SELECT name FROM students WHERE 'sql' = ANY (skills);
SELECT name FROM students WHERE skills @> ARRAY['sql','node'];`, notes: [
          { line: 1, text: 'text[] means "a list of text values"' },
          { line: 4, text: 'ANY checks if the value equals any element' },
          { line: 5, text: '@> on arrays = contains all of these' },
        ] },
        { t: 'table', title: "Who has 'sql' among their skills", head: ["name"], rows: [["Aarav"]] },
        { t: 'h', text: 'Extensions — Postgres is a platform' },
        { t: 'p', text: '`CREATE EXTENSION name;` loads extra types, functions and index methods into your database. On managed services (Neon, Supabase, RDS) most popular ones are one command away.' },
        { t: 'table', title: 'Extensions worth knowing', head: ['Extension', 'Adds', 'Why you care'], rows: [
          ['`pgcrypto`', 'Hashing and encryption functions', 'Token hashing (`gen_random_uuid()` is built in since PG13)'],
          ['`pg_trgm`', 'Trigram similarity + fuzzy LIKE indexes', 'Autocomplete, typo tolerance'],
          ['`pg_stat_statements`', 'Per-query execution statistics', 'Find slow, frequent queries (also needs `shared_preload_libraries`)'],
          ['`PostGIS`', 'Geospatial types and queries', '"Restaurants within 3 km"'],
          ['`citext`', 'Case-insensitive text type', 'Emails without lower() everywhere'],
          ['`pgvector`', 'Vector type + similarity search', 'Embeddings for semantic search and RAG'],
        ] },
        { t: 'h3', text: 'pgvector in 20 seconds' },
        { t: 'p', text: 'AI apps turn text into **embeddings**: long lists of numbers (say 1536 of them) produced by an AI model, also called *vectors*. Similar meaning = nearby vectors. With pgvector you store them next to your normal data and find nearest neighbours in SQL — no separate vector DB needed for many apps. The extension must be installed on the server first (Neon includes it; with Docker use the `pgvector/pgvector:pg18` image).' },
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
          { line: 10, text: 'HNSW = approximate nearest-neighbour index: very fast, may miss a few true matches. A vector column indexed this way is limited to 2,000 dimensions' },
          { line: 13, text: '<=> is cosine distance (<-> is L2, <#> negative inner product). Smaller = more similar' },
          { line: 15, text: 'You can mix vector search with ordinary WHERE filters and joins — that is the big advantage' },
        ] },
        { t: 'callout', kind: 'warn', title: 'Filters plus an HNSW index can return too few rows', text: 'The index picks nearest candidates first and your `WHERE` is applied afterwards, so you may get fewer than `LIMIT` rows. pgvector 0.8 and later can keep scanning: `SET hnsw.iterative_scan = strict_order;`.' },
        { t: 'quiz', q: 'You often run `WHERE meta @> \'{"level":"beginner"}\'` on a big jsonb column. Best index?', options: ['B-tree on meta', 'GIN on meta', 'Hash on meta', 'No index will help'], answer: 1, why: 'B-tree cannot answer "contains" over a document. GIN (jsonb_ops or jsonb_path_ops) indexes the keys/values inside the document and supports @>.' },
        { t: 'qa', title: 'Interview corner', items: [
          { q: 'json vs jsonb?', a: '`json` keeps the exact text (order, duplicates, whitespace) and is re-parsed on each use. `jsonb` is binary, deduplicates keys, supports GIN indexes and many more operators. Use jsonb by default.' },
          { q: 'Postgres or MongoDB for flexible data?', a: 'If your data is mostly relational with some flexible fields, Postgres + JSONB gives you transactions, joins and constraints plus flexibility. If your entire model is deeply nested documents with little cross-document relation, a document DB can fit; but many teams find Postgres enough.' },
        ] },
        { t: 'h3', text: 'Walkthrough: from document to match' },
        { t: 'table', title: 'What to_tsvector and the query actually compare', head: ['Step', 'Value'], rows: [
          ['Original text', '`Learning databases by running queries`'],
          ['Split into words, drop filler such as "by"', 'learning, databases, running, queries'],
          ['Reduce each to its stem', '`databas`, `learn`, `queri`, `run` (with their positions)'],
          ['Search "run query" becomes', "`'run' & 'queri'`"],
          ['`@@` asks', 'are both stems present? yes']
        ] },
        { t: 'diagram', kind: 'tree', title: 'A jsonb document is a tree you walk', root: { label: 'meta', tone: 'violet', children: [
          { label: 'level', sub: '"beginner"' },
          { label: 'tags', sub: 'array', tone: 'cyan', children: [{ label: '0', sub: '"sql"' }, { label: '1', sub: '"db"' }] },
          { label: 'syllabus', sub: 'object', tone: 'amber', children: [{ label: 'weeks', sub: '6' }] }
        ] }, caption: '`meta -> \'tags\' ->> 0` goes down to tags, then takes position 0 as text.' },
        { t: 'analogy', title: 'A drawer of labelled envelopes', text: "Normal columns are boxes on a printed form: fixed and checked. A `jsonb` column is an envelope stapled to the form where odd extras go. A GIN index is the index at the back of a book: it lists every word or key and the pages (rows) that contain it." },
        { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['`operator does not exist: text = integer`', '`->>` returns text', 'Cast: `(meta ->> \'weeks\')::int`'],
          ['A key lookup returns NULL silently', 'Misspelt key', 'Check with `jsonb_object_keys`, or add a CHECK'],
          ['GIN index is not used', 'The query uses `->>` equality, not `@>`', 'Rewrite with `@>`, or index the expression'],
          ['Search misses part of a word', 'Full-text search matches whole stems', 'Use `pg_trgm` for substrings']
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Add `meta` for the React course with level `intermediate` and tags `js` and `ui`, then write one query that finds courses tagged `ui` using `@>`. A correct result is exactly one row, `React`. Hint: `meta @> '{\"tags\": [\"ui\"]}'`." },
        { t: 'keypoints', items: [
          'Use `jsonb` for variable attributes; keep hot, queried fields as real columns.',
          '`->` jsonb, `->>` text, `@>` contains; GIN indexes accelerate containment.',
          'Full-text search: tsvector + tsquery + `@@`, with a GIN index and a generated column.',
          'Arrays hold short simple lists; use a separate table when the items matter on their own.',
          'Extensions (pg_trgm, PostGIS, pgvector…) turn Postgres into a search, geo and vector engine.',
        ] },
      ],
    },
    // ───────────────────────── 13
    {
      id: 'cleaning-messy-data', title: 'Importing and cleaning messy data', minutes: 16, part: 'Part 7 · The Postgres toolbox',
      summary: 'Load a bad spreadsheet export safely, clean it with SQL and prove nothing was lost.',
      blocks: [
        { t: 'p', text: "Real data arrives dirty: extra spaces, five spellings of one city, dates as text, the same customer twice. Cleaning it is daily work in data, backend and customer-facing engineering roles. The safe habit is simple: **never load straight into your real tables**." },
        { t: 'diagram', kind: 'flow', title: 'The staging pattern', direction: 'row', steps: [
          { label: 'CSV file', sub: 'as received', tone: 'gray' },
          { label: 'Staging table', sub: 'every column is text', tone: 'amber' },
          { label: 'Profile', sub: 'count the problems', tone: 'violet' },
          { label: 'Clean view', sub: 'trim, cast, dedupe', tone: 'cyan' },
          { label: 'Real table', sub: 'constraints on', tone: 'green' },
        ] },
        { t: 'analogy', title: 'Washing vegetables', text: "Groceries do not go from the bag into the pot. They sit in the sink first, where you wash, sort and throw out the bad ones. The staging table is your sink." },

        { t: 'h', text: 'Step 1: load everything as text' },
        { t: 'p', text: "If the staging column is `numeric`, one value like `N/A` aborts the whole import. Text accepts anything, so you can look at the problems after loading." },
        { t: 'code', lang: 'sql', title: 'load.sql', code: `CREATE TABLE staging_customers (
  email     text,
  full_name text,
  city      text,
  joined    text,
  spend     text
);

-- from psql, reading a file on your own computer:
-- \\copy staging_customers FROM 'customers.csv' WITH (FORMAT csv, HEADER true)

-- sample rows so you can follow along without the file
INSERT INTO staging_customers VALUES
  ('  Asha@Example.com ', 'asha  rao',  'Bengaluru', '2025-01-15', '1,200'),
  ('asha@example.com',    'Asha Rao',   'bangalore', '2025-03-02', '300'),
  ('ravi@example.com',    'Ravi Kumar', 'PUNE ',     '15/02/2025', 'N/A'),
  ('meera@example.com',   'Meera N',    '',          '2025-02-30', '950'),
  ('',                    'Unknown',    'Pune',      '2025-04-01', '10');`, notes: [
          { line: 5, text: 'Dates and numbers stay text until you have checked them' },
          { line: 10, text: '\\copy runs in psql and sends your local file. Plain COPY reads a file on the database server' },
          { line: 17, text: '30 February does not exist, but it looks like a date' },
        ] },

        { t: 'h', text: 'Step 2: profile before you fix' },
        { t: 'p', text: "**Profiling** means measuring what is wrong. It decides your rules, and gives you numbers to show the people who own the data." },
        { t: 'code', lang: 'sql', title: 'profile.sql', code: `SELECT count(*)                                        AS rows,
       count(*) FILTER (WHERE trim(email) = '')        AS no_email,
       count(DISTINCT lower(trim(email)))              AS distinct_emails,
       count(*) FILTER (
         WHERE spend !~ '^[0-9,]+([.][0-9]+)?$')       AS bad_spend,
       count(*) FILTER (
         WHERE NOT pg_input_is_valid(joined, 'date'))  AS bad_date
FROM staging_customers;

SELECT lower(trim(city)) AS city, count(*)
FROM staging_customers
GROUP BY 1
ORDER BY 2 DESC, 1;`, notes: [
          { line: 5, text: '!~ means "does not match this regular expression"' },
          { line: 7, text: 'pg_input_is_valid (PostgreSQL 16+) tests a value without raising an error' },
          { line: 10, text: 'Listing the variants shows which spellings you must map' },
        ] },
        { t: 'quiz', q: 'Why load a messy CSV into a staging table whose columns are all text?', options: ['Text columns make queries faster', 'So one bad value does not abort the whole load and you can inspect it', 'Postgres cannot import numbers from CSV', 'Because indexes require text'], answer: 1, why: 'A typed column rejects the entire COPY at the first bad value. Text keeps every row so you can measure and fix.' },

        { t: 'table', title: "profile.sql, first query", head: ["rows","no_email","distinct_emails","bad_spend","bad_date"], rows: [["5","1","4","1","2"]] },
        { t: 'table', title: "profile.sql, second query: spellings of city", head: ["city","count"], rows: [["pune","2"],["","1"],["bangalore","1"],["bengaluru","1"]] },
        { t: 'h', text: 'Step 3: clean with a view' },
        { t: 'table', title: 'The cleaning toolbox', head: ['Problem', 'Tool'], rows: [
          ['Spaces around text', '`trim()`'],
          ['Repeated spaces inside', '`regexp_replace(x, \'\\s+\', \' \', \'g\')`'],
          ['Mixed capitals', '`lower()`, `upper()`, `initcap()`'],
          ['Empty string that means unknown', '`NULLIF(x, \'\')`'],
          ['Known spelling variants', 'A mapping table joined on the raw value'],
          ['Text to number or date', '`CASE` check first, then `::numeric` or `::date`'],
          ['Duplicates', '`DISTINCT ON` or `row_number()`'],
        ] },
        { t: 'code', lang: 'sql', title: 'clean.sql', code: `CREATE TABLE city_map (raw text PRIMARY KEY, city text NOT NULL);
INSERT INTO city_map VALUES
  ('bengaluru', 'Bengaluru'), ('bangalore', 'Bengaluru'), ('pune', 'Pune');

CREATE VIEW clean_customers AS
SELECT DISTINCT ON (lower(trim(s.email)))
       lower(trim(s.email))                                   AS email,
       initcap(regexp_replace(trim(s.full_name), '\\s+', ' ', 'g')) AS full_name,
       m.city,
       CASE WHEN pg_input_is_valid(s.joined, 'date')
            THEN s.joined::date END                           AS joined,
       CASE WHEN s.spend ~ '^[0-9,]+([.][0-9]+)?$'
            THEN replace(s.spend, ',', '')::numeric END       AS spend
FROM staging_customers s
LEFT JOIN city_map m ON m.raw = lower(trim(s.city))
WHERE trim(s.email) <> ''
ORDER BY lower(trim(s.email)), joined DESC NULLS LAST;

SELECT * FROM clean_customers;`, notes: [
          { line: 6, text: 'Keep one row per email: the first in the ORDER BY order' },
          { line: 11, text: 'A bad value becomes NULL: honest, instead of an invented date' },
          { line: 15, text: 'LEFT JOIN keeps rows whose city is missing or unmapped' },
          { line: 17, text: 'joined here is the cleaned date: newest first, rows without a date last' },
        ] },
        { t: 'callout', kind: 'warn', title: 'Dates in two formats', text: "`pg_input_is_valid` follows the server's `DateStyle`, so `02/03/2025` may be read as February or March, and `15/02/2025` is rejected under the usual US setting. Ask the data owner for the format and convert with `to_date(x, 'DD/MM/YYYY')` for rows matching that pattern. Never guess." },
        { t: 'hand', text: "Choosing which duplicate wins is a business rule, not a technical one. Write it down and get someone to agree." },

        { t: 'table', title: "SELECT * FROM clean_customers", head: ["email","full_name","city","joined","spend"], rows: [["asha@example.com","Asha Rao","Bengaluru","2025-03-02","300"],["meera@example.com","Meera N","`NULL`","`NULL`","950"],["ravi@example.com","Ravi Kumar","Pune","`NULL`","`NULL`"]] },
        { t: 'h3', text: 'Walkthrough: what happened to each raw row' },
        { t: 'table', title: 'Five raw rows become three clean rows', head: ['Raw row', 'What the view did'], rows: [
          ['`  Asha@Example.com ` joined 2025-01-15', 'Trimmed and lowercased; lost to the newer Asha row'],
          ['`asha@example.com` joined 2025-03-02', 'Kept: newest date wins. `bangalore` mapped to `Bengaluru`'],
          ['Ravi, `15/02/2025`, `N/A`', 'Kept; spend is NULL. This date is not valid under the default date style, so it is NULL too'],
          ['Meera, empty city, `2025-02-30`', 'Kept; city NULL, joined NULL (February has no 30th)'],
          ['Empty email', 'Rejected by the `WHERE`']
        ] },
        { t: 'h3', text: 'Rescuing a second date format' },
        { t: 'p', text: "If the source team confirms that slash dates are always day, month, year, you can convert them instead of losing them. Choose the format by **pattern**, never by guessing per row." },
        { t: 'code', lang: 'sql', title: 'Accept both confirmed formats', code: `SELECT joined AS raw,
       CASE
         WHEN joined ~ '^[0-9]{2}/[0-9]{2}/[0-9]{4}$'
           THEN to_date(joined, 'DD/MM/YYYY')
         WHEN pg_input_is_valid(joined, 'date')
           THEN joined::date
       END AS parsed
FROM staging_customers;`, notes: [
          { line: 3, text: '~ matches a regular expression: two digits, slash, two digits, slash, four digits' },
          { line: 4, text: 'to_date reads text using the layout you state. It raises an error for impossible dates such as 31/02' },
          { line: 5, text: 'Everything else must already be a valid date, or it becomes NULL' }
        ] },
        { t: 'table', title: "Result", head: ["raw","parsed"], rows: [["2025-01-15","2025-01-15"],["2025-03-02","2025-03-02"],["15/02/2025","2025-02-15"],["2025-02-30","`NULL`"],["2025-04-01","2025-04-01"]] },
        { t: 'h', text: 'Step 4: move into the real table' },
        { t: 'code', lang: 'sql', title: 'promote.sql', code: `CREATE TABLE customers (
  email     text PRIMARY KEY,
  full_name text NOT NULL,
  city      text,
  joined    date,
  spend     numeric(12,2) CHECK (spend >= 0)
);

BEGIN;
INSERT INTO customers (email, full_name, city, joined, spend)
SELECT email, full_name, city, joined, spend FROM clean_customers
ON CONFLICT (email) DO UPDATE
  SET full_name = EXCLUDED.full_name,
      city      = COALESCE(EXCLUDED.city,   customers.city),
      joined    = COALESCE(EXCLUDED.joined, customers.joined),
      spend     = COALESCE(EXCLUDED.spend,  customers.spend);
COMMIT;`, notes: [
          { line: 6, text: 'Constraints are the final gate for anything your cleaning missed' },
          { line: 12, text: 'Running the import twice updates rows instead of failing: it is idempotent' },
          { line: 14, text: 'A blank in the new file does not erase a value you already had' },
        ] },
        { t: 'table', title: "SELECT * FROM customers after promote.sql", head: ["email","full_name","city","joined","spend"], rows: [["asha@example.com","Asha Rao","Bengaluru","2025-03-02","300.00"],["meera@example.com","Meera N","`NULL`","`NULL`","950.00"],["ravi@example.com","Ravi Kumar","Pune","`NULL`","`NULL`"]] },
        { t: 'h', text: 'Step 5: reconcile' },
        { t: 'p', text: "**Reconciling** means accounting for every row: loaded, merged as a duplicate, or rejected with a reason. Save the rejected rows and send them back to whoever owns the source." },
        { t: 'code', lang: 'sql', title: 'report.sql', code: `SELECT *,
       CASE
         WHEN trim(email) = ''                      THEN 'no email'
         WHEN NOT pg_input_is_valid(joined, 'date') THEN 'bad date'
         WHEN spend !~ '^[0-9,]+([.][0-9]+)?$'      THEN 'bad spend'
       END AS problem
FROM staging_customers
WHERE trim(email) = ''
   OR NOT pg_input_is_valid(joined, 'date')
   OR spend !~ '^[0-9,]+([.][0-9]+)?$';`, notes: [
          { line: 6, text: 'The first matching reason is reported for each row' },
        ] },
        { t: 'hand', text: "'We imported 9,800 of 10,000 rows; here are the 200 and why' builds far more trust than 'done'." },
        { t: 'callout', kind: 'info', title: 'Personal data', text: "Customer files hold private information. Do not paste them into online tools, keep them out of Git and delete staging copies when you no longer need them." },
        { t: 'quiz', q: 'What does `NULLIF(city, \'\')` return when `city` is an empty string?', options: ['An empty string', 'The text "NULL"', 'NULL', 'An error'], answer: 2, why: 'NULLIF returns NULL when its two arguments are equal, otherwise the first argument.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'How would you import a large messy CSV?', a: 'Load it into a text staging table with COPY, profile it, write cleaning rules in SQL, insert into constrained tables inside a transaction, and report rejected rows.' },
          { q: 'How do you remove duplicates and keep the newest?', a: 'DISTINCT ON the key with ORDER BY key then date descending, or row_number() partitioned by the key and keep number 1.' },
          { q: 'Why make an import idempotent?', a: 'Imports get rerun after failures or corrections. With ON CONFLICT on a natural key, running it again does not create duplicates.' },
        ] },
        { t: 'diagram', kind: 'cells', title: 'The numbers must add up', rows: [
          { label: 'loaded', cells: ['row 1', 'row 2', 'row 3', 'row 4', 'row 5'] },
          { label: 'outcome', cells: ['merged', 'kept', 'kept', 'kept', 'rejected'], highlight: [1, 2, 3] }
        ], caption: '5 loaded = 3 kept + 1 merged duplicate + 1 rejected.' },
        { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['`invalid input syntax for type numeric`', 'A value such as `N/A` reached a cast', 'Test with a pattern or `pg_input_is_valid` first'],
          ['`ON CONFLICT DO UPDATE command cannot affect row a second time`', 'The source holds the same key twice', 'Deduplicate with `DISTINCT ON` first'],
          ['Trimmed values still differ', 'Tabs or non-breaking spaces', 'Look with `length()` and clean with `regexp_replace`'],
          ['Rerunning doubles the rows', 'No key and no `ON CONFLICT`', 'Make the load an upsert']
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Add a staging row `('RAVI@example.com ', 'ravi kumar', 'pune', '2025-05-01', '2,500')` and rerun the view and the promote step. A correct result still has 3 customers, and Ravi now shows city `Pune`, joined `2025-05-01` and spend `2500.00`." },
        { t: 'keypoints', items: [
          'Stage as text, then clean, then insert into constrained tables',
          'Profile first so your rules come from the data',
          'trim, lower, NULLIF, regexp_replace, mapping tables, DISTINCT ON',
          'Unknown is NULL; never invent values',
          'Make it rerunnable and account for every row',
        ] },
      ],
    },
    {
      id: 'postgres-from-node', title: 'Postgres from Node.js, migrations & Neon', minutes: 24, part: 'Part 8 · Real-world usage',
      summary: 'The pg driver, parameterized queries, connection pooling, transactions in code, migrations, and serverless Postgres on Neon.',
      blocks: [
        { t: 'callout', kind: 'info', title: 'This lecture needs some JavaScript', text: 'It uses JavaScript and Node.js, taught in the JavaScript and Node.js topics. New to both? Read the diagrams, the SQL injection section and the migrations section now, and return for the code later.' },
        { t: 'h', text: 'The stack: Express → pg → Postgres' },
        { t: 'p', text: '**Node.js** runs JavaScript on a server. **Express** is a library for answering web requests. **pg** (node-postgres) is the *driver*: the library that sends your SQL to Postgres and gives rows back. Install them with `npm install express pg`.' },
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
});

pool.on('error', (err) => console.error('Idle client error', err));

export const query = (text, params) => pool.query(text, params);
export default pool;`, notes: [
          { line: 3, text: 'A Pool keeps a set of open connections. Opening a Postgres connection is expensive (TCP + TLS + auth, a whole backend process) — never connect per request' },
          { line: 4, text: 'An environment variable is a setting given to the program from outside. Never put the URL in git' },
          { line: 5, text: 'Postgres has a connection limit (default max_connections = 100). 10 app instances x max 10 = 100: plan it!' },
                    { line: 7, text: 'Fail fast, as an error you can see, instead of waiting forever' },
          { line: 10, text: 'Without this listener an error on an idle connection can crash your process' },
        ] },
        { t: 'p', text: 'Cloud databases require **TLS** (an encrypted connection). Ask for it in the URL itself with `?sslmode=verify-full`, which also checks the server\'s identity. If you set both `sslmode` in the URL and an `ssl` option in code, the URL wins.' },
        { t: 'h', text: 'Parameterized queries — SQL injection killer' },
        { t: 'p', text: '**SQL injection** is when text typed by a user gets run as part of your SQL. The cure is to send the SQL and the values separately, using placeholders `$1`, `$2`.' },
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
        { t: 'hand', text: "With string building, the database gets one sentence and cannot tell which words are yours and which came from the user. With `$1`, it gets the sentence and the value separately, like a printed form with a blank box. Whatever goes in the box stays a value." },
        { t: 'callout', kind: 'warn', title: 'Placeholders are for VALUES only', text: 'You cannot parameterize table names, column names or `ORDER BY` direction (`ORDER BY $1` sorts by the constant). For those, whitelist in code: `const col = {name:\'name\', score:\'score\'}[req.query.sort] ?? \'id\'`, then interpolate the whitelisted string.' },
        { t: 'p', text: 'Here are two API endpoints. Mount this router with `app.use(\'/courses\', router)`, after `app.use(express.json())` so that `req.body` is filled in.' },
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
        { t: 'quiz', q: "With the default settings of the `pg` library, you run `SELECT COUNT(*) AS total FROM students`. What type is `rows[0].total` in JavaScript?", options: ["A number", "A BigInt", "A string", "An array with one number"], answer: 2, why: "COUNT returns a `bigint`, which `pg` hands over as a string so that no digits are lost. Cast with `COUNT(*)::int` when the count is small." },
        { t: 'h', text: 'Transactions in code — use ONE client' },
        { t: 'p', text: '`pool.query` may run each call on a **different** connection, so BEGIN and COMMIT would land on different sessions. For transactions, check out one client and release it in `finally`.' },
        { t: 'hand', text: "`BEGIN` is remembered by one particular connection, like something said on one phone line. `pool.query` may use a different line each time, so your `COMMIT` could reach a line that never heard the `BEGIN`. Borrow one line and stay on it." },
        { t: 'code', lang: 'js', title: 'enrollStudent.js', code: `import pool from './db.js';

export async function enroll(studentId, courseId) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const { rows: [course] } = await client.query(
      'SELECT fee FROM courses WHERE id = $1 FOR SHARE', [courseId]);
    if (!course) throw new Error('No such course');

    const paid = await client.query(
      \`UPDATE wallets SET balance = balance - $1
        WHERE student_id = $2 AND balance >= $1\`,
      [course.fee, studentId]);
    if (paid.rowCount === 0) throw new Error('Not enough balance');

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
          { line: 8, text: 'FOR SHARE stops others changing this course row until we finish' },
          { line: 13, text: 'balance >= $1 makes the check and the debit one atomic step' },
          { line: 15, text: 'Zero rows changed means the debit did not happen, so we must not enroll' },
          { line: 23, text: 'Any error → undo everything, then rethrow so the caller sees it' },
          { line: 26, text: 'ALWAYS release in finally, else you leak connections and the pool eventually freezes' },
        ] },
        { t: 'hand', text: 'A connection leak is a silent killer: forget client.release() and your app hangs after about 10 requests. Always release in a finally block.' },
        { t: 'h3', text: 'Walkthrough: two buyers and the pool' },
        { t: 'diagram', kind: 'seq', title: 'Why a transaction needs its own client', actors: ['enroll()', 'pool', 'connection A', 'connection B'], messages: [
          { from: 0, to: 1, text: 'pool.connect()' },
          { from: 1, to: 0, text: 'here is connection A', dashed: true },
          { from: 0, to: 2, text: 'BEGIN, SELECT, INSERT' },
          { from: 0, to: 2, text: 'COMMIT' },
          { from: 0, to: 1, text: 'client.release()' },
          { from: 1, to: 3, text: 'other requests use B meanwhile' }
        ] },
        { t: 'table', title: 'Database error codes worth handling', head: ['err.code', 'Meaning', 'Reply with'], rows: [
          ['`23505`', 'unique violation (already enrolled, email taken)', '409'],
          ['`23503`', 'foreign key violation (no such course)', '400 or 404'],
          ['`23502`', 'a required value is missing', '400'],
          ['`23514`', 'check constraint failed', '400'],
          ['`40001` / `40P01`', 'serialization failure or deadlock', 'retry the whole transaction']
        ] },
        { t: 'h', text: 'Migrations — version control for your schema' },
        { t: 'p', text: 'Never change production schema by typing SQL by hand. A **migration** is a numbered, ordered script file (`001_create_students.sql`) that moves the schema forward; a tool records which ones ran. Everybody — laptop, CI, staging, production — ends up with the same schema.' },
        { t: 'table', title: 'Migration tooling in the Node world', head: ['Tool', 'Style', 'Pick when'], rows: [
          ['`node-pg-migrate`', 'Plain SQL or JS migrations, up/down', 'You like raw SQL and a small tool'],
          ['**Drizzle** (`drizzle-kit`)', 'TypeScript schema → generated SQL migrations, typed query builder', 'TS project, SQL-like type-safe queries'],
          ['**Prisma** (`prisma migrate`)', 'Schema file → migrations, big ORM client', 'You want an ORM with generated types'],
          ['`Knex` migrations', 'JS migration files + query builder', 'Existing Knex codebases'],
          ['Flyway / Liquibase / dbmate', 'Language-neutral SQL files', 'Polyglot teams'],
        ] },
        { t: 'code', lang: 'sql', title: 'migrations/003_add_course_level.sql', code: `-- up: apply the change
ALTER TABLE courses ADD COLUMN level text NOT NULL DEFAULT 'beginner';

-- down: undo it
ALTER TABLE courses DROP COLUMN level;`, notes: [
          { line: 2, text: 'With a constant DEFAULT this is quick on PG 11+, even on a big table' },
          { line: 5, text: 'Dropping a column destroys its data, so "down" is not always a true undo' },
        ] },
        { t: 'callout', kind: 'warn', title: 'Indexes on a live table', text: 'Use `CREATE INDEX CONCURRENTLY`, in its own migration. It cannot run inside a transaction, so many tools need a "no transaction" setting for that file.' },
        { t: 'callout', kind: 'tip', title: 'Zero-downtime schema changes', text: 'Use the **expand → migrate → contract** pattern: (1) add the new column (nullable), (2) deploy code that writes both, backfill old rows in batches, (3) switch reads, (4) later drop the old column. Never rename or drop columns in the same deploy that stops using them.' },
        { t: 'h', text: 'ORM or raw SQL?' },
        { t: 'p', text: 'An **ORM** (object-relational mapper) lets you work with rows as JavaScript objects and writes the SQL for you. A **query builder** is the in-between: you build SQL using function calls.' },
        { t: 'compare', left: { title: 'Raw SQL / query builder', tone: 'neutral', items: ['Full power: windows, CTEs, JSONB, locks', 'Predictable performance', 'You manage mapping and types', 'Great for learning and for reporting queries'] }, right: { title: 'ORM (Prisma, Drizzle, TypeORM)', tone: 'neutral', items: ['Faster CRUD development', 'Types generated from schema', 'Beware N+1 queries (a query per row in a loop)', 'Escape hatch to raw SQL still needed'] } },
        { t: 'callout', kind: 'interview', title: 'N+1 problem', text: 'Loading 50 courses then looping `await query("... WHERE course_id = $1")` fires **51** queries. Fix with one JOIN, or `WHERE course_id = ANY($1)` with an array parameter, and group in JS.' },
        { t: 'h', text: 'Neon — serverless Postgres' },
        { t: 'p', text: '**Neon** hosts real PostgreSQL with a free tier, which makes it a very popular choice for side projects and Vercel/Next.js apps. What is different from a plain VM-hosted Postgres:' },
        { t: 'cards', items: [
          { title: 'Scale to zero', text: 'Idle compute suspends and wakes on the next connection. By default this happens after 5 idle minutes. The next query waits a few hundred ms extra while it wakes (a *cold start*).' },
          { title: 'Branching', text: 'Copy-on-write branches of your data in seconds. One branch per pull request or per developer — test migrations on production-like data safely.' },
          { title: 'Pooled connection string', text: 'The host with `-pooler` goes through PgBouncer, a separate pooler that shares few real connections among many clients. Use it for serverless apps that open many short connections. Use the direct string for migrations and session features.' },
          { title: 'Serverless driver', text: '`@neondatabase/serverless` talks over HTTP/WebSockets for runtimes where raw TCP is unavailable (Edge, Workers).' },
        ] },
        { t: 'code', lang: 'bash', title: '.env', code: `# Pooled: use in your app at runtime
DATABASE_URL="postgresql://app_user:***@ep-quiet-sun-123456-pooler.ap-southeast-1.aws.neon.tech/jobreadyu?sslmode=verify-full"

# Direct: use for migrations (session-level features, advisory locks)
DIRECT_URL="postgresql://app_user:***@ep-quiet-sun-123456.ap-southeast-1.aws.neon.tech/jobreadyu?sslmode=verify-full"`, notes: [
          { line: 2, text: 'Note -pooler in the host. Transaction mode: a real connection is lent only for one transaction' },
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
        { t: 'analogy', title: 'A taxi rank', text: "Opening a database connection is like ordering a car to be built. A pool is a rank with a few taxis already waiting: take one, use it, bring it back. If passengers keep the cars (no `release`), the rank empties and everyone else stands waiting." },
        { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['App hangs after a few requests', 'Clients never released', '`client.release()` in `finally`'],
          ['`too many clients already`', 'Many pools, or many app copies', 'One pool per process; use a pooler'],
          ['`count` behaves like text: `"5" + 1` is `"51"`', '`bigint` arrives as a string', 'Cast in SQL (`::int`) or use `Number()`'],
          ['`bind message supplies 1 parameters, but ... requires 2`', 'Placeholders and the array do not match', 'Count `$1`, `$2` against the values']
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Add `GET /courses/:id` that returns one course or 404, and 400 when `id` is not a whole number. A correct result: `/courses/1` gives the SQL Basics row with `fee` as the string `\"999.00\"`, `/courses/99` gives 404, and `/courses/1%20OR%201=1` gives 400 without ever reaching the database." },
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
    // ───────────────────────── 14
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
        { t: 'hand', text: 'First think up a small sample dataset and write the expected output, then write the query. People who jump straight into the query forget edge cases (ties, NULLs).' },
        { t: 'p', text: 'Besides our usual tables, these problems use three small ones. Create them so you can run every answer.' },
        { t: 'code', lang: 'sql', title: 'practice tables', code: `CREATE TABLE employees (
  id         integer PRIMARY KEY,
  name       text,
  dept       text,
  salary     integer,
  manager_id integer REFERENCES employees(id)
);
INSERT INTO employees VALUES
  (1, 'Asha', 'Eng', 90000, NULL), (2, 'Vikram', 'Eng', 95000, 1),
  (3, 'Nisha', 'Eng', 70000, 1),   (4, 'Farhan', 'Sales', 60000, 1),
  (5, 'Tara', 'Sales', 65000, 4);

CREATE TABLE logins (student_id integer, login_date date);
INSERT INTO logins VALUES
  (1, '2026-03-01'), (1, '2026-03-02'), (1, '2026-03-03'),
  (1, '2026-03-07'), (1, '2026-03-08'), (2, '2026-03-05');

CREATE TABLE signups (   -- no UNIQUE rule, so duplicates got in
  id    integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email text
);
INSERT INTO signups (email) VALUES
  ('a@mail.com'), ('b@mail.com'), ('a@mail.com');` },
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
        { t: 'hand', text: "\"Second highest salary\" means the second highest *number*, not the second person in the list. If two people share the top salary, the answer is the next amount down. That is why each solution compares values or removes duplicates." },
        { t: 'p', text: 'With our rows, all three return `90000`.' },
        { t: 'callout', kind: 'interview', title: 'Follow-ups', text: '"Now the Nth?" → DENSE_RANK with `r = N` (the other forms change `OFFSET N-1`). "Per department?" → add `PARTITION BY dept`. "Why DENSE_RANK not RANK?" → because tied top salaries would make RANK skip 2.' },
        { t: 'table', title: 'employees (from the setup above)', head: ['id', 'name', 'dept', 'salary', 'manager_id'], rows: [
          ['1', 'Asha', 'Eng', '90000', '`NULL`'], ['2', 'Vikram', 'Eng', '95000', '1'], ['3', 'Nisha', 'Eng', '70000', '1'], ['4', 'Farhan', 'Sales', '60000', '1'], ['5', 'Tara', 'Sales', '65000', '4']
        ] },
        { t: 'h', text: 'Problem 2 — Find duplicates' },
        { t: 'code', lang: 'sql', title: 'duplicate emails', code: `SELECT email, COUNT(*) AS times
FROM signups
GROUP BY email
HAVING COUNT(*) > 1;

-- show the full duplicate rows
SELECT *
FROM (SELECT s.*, COUNT(*) OVER (PARTITION BY email) AS c
      FROM signups s) t
WHERE c > 1;`, notes: [
          { line: 3, text: 'Group by the columns that define "duplicate"' },
          { line: 4, text: 'HAVING filters groups — only repeated ones remain' },
          { line: 8, text: 'Window COUNT keeps every row, so you see the whole duplicate rows, not just the email' },
        ] },
        { t: 'table', title: "Result of the first query", head: ["email","times"], rows: [["a@mail.com","2"]] },
        { t: 'table', title: "Result of the second query", head: ["id","email","c"], rows: [["1","a@mail.com","2"],["3","a@mail.com","2"]] },
        { t: 'h', text: 'Problem 3 — Delete duplicates, keep one' },
        { t: 'code', lang: 'sql', title: 'dedupe', code: `DELETE FROM signups
WHERE id IN (
  SELECT id FROM (
    SELECT id,
           ROW_NUMBER() OVER (PARTITION BY email ORDER BY id) AS rn
    FROM signups
  ) t
  WHERE rn > 1
);

-- then prevent it forever
ALTER TABLE signups ADD CONSTRAINT signups_email_key UNIQUE (email);`, notes: [
          { line: 5, text: 'Number the rows within each email; the oldest (lowest id) gets 1' },
          { line: 8, text: 'Delete everything except rn = 1' },
          { line: 12, text: 'The real fix: a constraint. Interviewers love hearing this' },
        ] },
        { t: 'table', title: "signups after the DELETE", head: ["id","email"], rows: [["1","a@mail.com"],["2","b@mail.com"]] },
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
        { t: 'table', title: 'Example output if students had joined across three months (illustration)', head: ['month', 'signups', 'total_so_far', 'growth_pct'], rows: [
          ['2026-01', '4', '4', '`NULL`'], ['2026-02', '6', '10', '50.0'], ['2026-03', '3', '13', '-50.0']
        ] },
        { t: 'p', text: "With our seed data all five students joined at the same moment, so you will see one row with 5 signups and a NULL growth figure. The first month never has a previous month to compare with." },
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
        { t: 'table', title: "Result: top scorer per course", head: ["title","name","score"], rows: [["SQL Basics","Diya","91"],["Node.js","Meera","95"],["React","Diya","88"]] },
        { t: 'h', text: 'Problem 6 — Employees earning more than their manager' },
        { t: 'code', lang: 'sql', title: 'self join', code: `SELECT e.name AS employee, e.salary, m.name AS manager, m.salary AS manager_salary
FROM employees e
JOIN employees m ON m.id = e.manager_id
WHERE e.salary > m.salary;`, notes: [
          { line: 3, text: 'Same table twice. Plain JOIN drops employees without a manager (the CEO) — which is what we want here' },
        ] },
        { t: 'table', title: "Result: earns more than the manager", head: ["employee","salary","manager","manager_salary"], rows: [["Vikram","95000","Asha","90000"],["Tara","65000","Farhan","60000"]] },
        { t: 'h', text: 'Problem 7 — Longest login streak (gaps and islands)' },
        { t: 'p', text: 'Consecutive dates are tricky because you cannot compare "this row to the next" easily. The trick: subtract a running row number from the date. Rows in an unbroken streak get the **same** result — an "island" id.' },
        { t: 'diagram', kind: 'cells', title: 'date − row_number = island key', caption: 'Days 1,2,3 then a gap, then 7,8. Subtracting 1,2,3,4,5 gives 0,0,0,3,3 — two islands.', rows: [
          { label: 'login day', cells: [1, 2, 3, 7, 8], highlight: [0, 1, 2] },
          { label: 'row_number', cells: [1, 2, 3, 4, 5] },
          { label: 'day − rn', cells: [0, 0, 0, 3, 3], highlight: [3, 4] },
        ] },
        { t: 'hand', text: "Watch two counters side by side: the date and the row number. On consecutive days both climb by one, so the gap between them stays put. Skip a day and the date jumps ahead, the difference changes, and a new island begins." },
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
LIMIT 1;   -- student 1: 2026-03-01 to 2026-03-03, 3 days`, notes: [
          { line: 2, text: 'DISTINCT first — two logins on the same day must not break the trick' },
          { line: 6, text: 'date minus integer = date in Postgres. Same island → same value' },
          { line: 14, text: 'Group by the island to get each streak\'s start, end and length' },
        ] },
        { t: 'table', title: "The intermediate step for student 1 and 2 (the grp CTE)", head: ["student_id","day","island"], rows: [["1","2026-03-01","2026-02-28"],["1","2026-03-02","2026-02-28"],["1","2026-03-03","2026-02-28"],["1","2026-03-07","2026-03-03"],["1","2026-03-08","2026-03-03"],["2","2026-03-05","2026-03-04"]] },
        { t: 'h', text: 'Problem 8 — Pivot and median' },
        { t: 'code', lang: 'sql', title: 'count per city as columns; median score', code: `SELECT COUNT(*) FILTER (WHERE city = 'Pune')   AS pune,
       COUNT(*) FILTER (WHERE city = 'Delhi')  AS delhi,
       COUNT(*) FILTER (WHERE city = 'Mumbai') AS mumbai
FROM students;

SELECT PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY score) AS median_score
FROM enrollments;`, notes: [
          { line: 1, text: 'Pivot = one conditional aggregate per output column' },
          { line: 6, text: 'Postgres has no MEDIAN(). This gives it, averaging the two middle values when needed (86.5 here)' },
        ] },
        { t: 'quiz', q: 'Table `t(x)` holds 1, 2, 2, NULL. What does `SELECT COUNT(*), COUNT(x), COUNT(DISTINCT x) FROM t` return?', options: ['4, 3, 2', '4, 4, 3', '3, 3, 2', '4, 3, 3'], answer: 0, why: 'COUNT(*) counts all 4 rows; COUNT(x) skips the NULL → 3; COUNT(DISTINCT x) counts unique non-NULL values {1,2} → 2.' },
        { t: 'quiz', q: 'You need students with NO enrollments. Which approach is simply wrong?', options: ['`NOT EXISTS (SELECT 1 FROM enrollments e WHERE e.student_id = s.id)`', '`LEFT JOIN enrollments e ON e.student_id = s.id WHERE e.student_id IS NULL`', '`s.id NOT IN (SELECT student_id FROM enrollments)` when student_id is NOT NULL', '`INNER JOIN enrollments e ON e.student_id = s.id WHERE e.student_id IS NULL`'], answer: 3, why: 'An INNER JOIN only keeps matched rows, so e.student_id can never be NULL — zero rows. (NOT IN is safe here only because the column is NOT NULL.)' },
        { t: 'table', title: "Pivot result", head: ["pune","delhi","mumbai"], rows: [["2","1","1"]] },
        { t: 'table', title: "Median result (middle of 72, 85, 85, 88, 91, 95)", head: ["median_score"], rows: [["86.5"]] },
        { t: 'h', text: 'Theory questions that follow the coding' },
        { t: 'qa', title: 'Rapid-fire Q&A', items: [
          { q: 'WHERE vs HAVING?', a: 'WHERE filters rows before grouping and cannot use aggregates. HAVING filters groups after aggregation.' },
          { q: 'INNER vs LEFT vs FULL OUTER JOIN?', a: 'INNER: matching rows only. LEFT: all left rows, NULLs for non-matches. FULL: all rows from both sides, NULLs where unmatched.' },
          { q: 'UNION vs UNION ALL?', a: 'UNION removes duplicates (extra work); UNION ALL keeps everything and is faster.' },
          { q: 'What is the difference between DELETE, TRUNCATE and DROP?', a: 'DELETE removes chosen rows (WHERE allowed, row-by-row). TRUNCATE empties the table fast (no WHERE). DROP removes the table and its definition.' },
          { q: 'What are the types of keys?', a: 'Primary, candidate, alternate, composite, foreign, surrogate. A candidate key is any minimal column set that uniquely identifies a row; one becomes the primary key, the rest are alternate keys.' },
          { q: 'What is an index? Downsides?', a: 'Sorted structure (usually a B-tree) for fast lookups. Costs: slower writes, extra storage; useless when the query returns most rows or wraps the column in a function.' },
          { q: 'What is a view? A stored procedure? A trigger?', a: 'View: a saved query. Function/procedure: reusable server-side logic (SQL or PL/pgSQL). Trigger: function that fires automatically on INSERT/UPDATE/DELETE.' },
          { q: 'Explain normalization and denormalization.', a: 'Normalization removes redundancy via normal forms (1NF–BCNF) to avoid anomalies; denormalization adds controlled redundancy for read speed.' },
          { q: 'What is the difference between a clustered and non-clustered index?', a: 'A clustered index defines the physical row order (one per table) in engines like SQL Server/InnoDB. Non-clustered is a separate structure pointing to rows. In Postgres, all indexes are separate from the heap.' },
          { q: 'How would you find and fix a slow query?', a: 'Reproduce it, run `EXPLAIN (ANALYZE, BUFFERS)`, look for Seq Scans on big tables, bad row estimates (run ANALYZE), missing/unsuited indexes, N+1 patterns, huge sorts. Fix index or query shape, re-measure. Use `pg_stat_statements` to find the worst offenders.' },
          { q: 'What are ACID properties? Which isolation level is Postgres default?', a: 'Atomicity, Consistency, Isolation, Durability. Default is READ COMMITTED.' },
          { q: 'What is the difference between RANK, DENSE_RANK and ROW_NUMBER?', a: 'Ties: RANK repeats and skips (1,2,2,4); DENSE_RANK repeats without skipping (1,2,2,3); ROW_NUMBER never repeats (1,2,3,4).' },
          { q: 'What is a CTE and when would you prefer it over a subquery?', a: 'A named, reusable step defined with WITH. Prefer it for readability, multiple references, recursion, and data-modifying pipelines.' },
          { q: 'What is the N+1 query problem?', a: 'One query for N parent rows, then N more for children. Fix with a JOIN or a single `= ANY($1)` batch query.' },
        ] },
        { t: 'table', title: 'Mistakes interviewers watch for', head: ['Mistake', 'What goes wrong', 'Fix'], rows: [
          ['`ROW_NUMBER` when ties should count', 'One of the tied rows disappears', '`RANK` or `DENSE_RANK`'],
          ['`NOT IN` over a nullable column', 'Empty result', '`NOT EXISTS`'],
          ['Integer division for percentages', '`1 / 2` is `0`', 'Multiply by `100.0` first'],
          ['`BETWEEN` on timestamps for a month', 'Most of the last day is missed', "`>= start AND < next month's start`"]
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
        { t: 'diagram', kind: 'flow', title: 'Solving any query question', steps: [
          { label: 'What is one output row?', sub: 'a student? a course?', tone: 'violet' },
          { label: 'Which tables?', sub: 'and how they join', tone: 'cyan' },
          { label: 'Filter rows', sub: 'WHERE', tone: 'amber' },
          { label: 'Group or window', sub: 'collapse or keep rows', tone: 'pink' },
          { label: 'Check edges', sub: 'ties, NULLs, empty', tone: 'green' }
        ] },
        { t: 'analogy', title: 'A chess opening', text: "Strong players do not invent the first moves at the board; they recognise the position. SQL questions are the same: once you see \"this is top N per group\", the first lines write themselves and your thinking goes into the edge cases." },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Using `employees`, return the highest paid person in each department. A correct result is two rows: `Eng Vikram 95000` and `Sales Tara 65000`. Then change it to show the second highest: `Eng Asha 90000` and `Sales Farhan 60000`." },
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
