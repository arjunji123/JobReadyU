export default {
  id: 'typescript', title: 'TypeScript', icon: '🔷', color: '#60a5fa', desc: 'JavaScript + types: bugs compile time pe pakdo.', level: 'Intermediate',
  lectures: [
    // ───────────────────────── 1 ─────────────────────────
    {
      id: 'why-typescript', title: 'Why TypeScript & how it compiles', minutes: 16, part: 'Part 1 · Foundations',
      summary: 'What TS really is, what happens to your types at build time, and the tsconfig flags that matter.',
      blocks: [
        { t: 'h', text: 'The problem TypeScript solves' },
        { t: 'p', text: 'JavaScript lets you do almost anything at runtime. That is its charm and its curse. You call `user.nmae` instead of `user.name`, you get `undefined`, and the bug shows up three screens later in production.' },
        { t: 'p', text: '**TypeScript is JavaScript plus a static type checker.** You describe the *shape* of your data, and a tool reads your code **before it runs** and tells you where the shapes do not match. Every valid JavaScript program is also a valid TypeScript program (syntax-wise), so you can adopt it gradually.' },
        { t: 'code', lang: 'ts', title: 'bug-caught.ts', code: `type User = { id: number; name: string };

function greet(user: User) {
  return "Hello, " + user.nmae.toUpperCase();
}

greet({ id: 1, name: "Asha" });
greet({ id: "2", name: "Ravi" });`, notes: [{ line: 4, text: 'Typo caught while typing, not at runtime' }, { line: 8, text: 'id must be number — "2" is rejected' }], output: `error TS2551: Property 'nmae' does not exist on type 'User'. Did you mean 'name'?
error TS2322: Type 'string' is not assignable to type 'number'.` },
        { t: 'analogy', title: 'Real life me', text: 'TypeScript ek **spell-checker** jaisa hai. Tum Word me likhte ho, galat spelling pe red line aati hai — par printing (runtime) pe spell-checker ka koi role nahi. Same: TS sirf likhte waqt madad karta hai, browser/Node ko uski khabar bhi nahi hoti.' },
        { t: 'h', text: 'Types are erased: the most important idea' },
        { t: 'p', text: 'Browsers and Node do not understand TypeScript. The compiler (`tsc`) does two separate jobs: it **type-checks** your code, and it **emits plain JavaScript** with every type annotation removed. This is called **type erasure**.' },
        { t: 'diagram', kind: 'flow', title: 'The compile pipeline', steps: [{ label: 'app.ts', sub: 'your source', tone: 'cyan' }, { label: 'Parser', sub: 'builds AST', tone: 'violet' }, { label: 'Type checker', sub: 'reports errors', tone: 'pink' }, { label: 'Emitter', sub: 'strips types, downlevels', tone: 'amber' }, { label: 'app.js + .d.ts + .map', sub: 'what actually runs', tone: 'green' }], edges: ['tokens + tree', 'typed AST', 'erase types', 'write files'] },
        { t: 'callout', kind: 'remember', title: 'Erasure has consequences', text: 'Types do not exist at runtime. You cannot write `if (x instanceof User)` when `User` is an interface, you cannot loop over a type, and you cannot validate an API response just by annotating it. If data comes from outside (network, files, user input), TS trusts *you* — it cannot check it.' },
        { t: 'code', lang: 'ts', title: 'before → after erasure', code: `interface Product {
  id: number;
  price: number;
}

function total(items: Product[], taxRate: number): number {
  return items.reduce((sum, p) => sum + p.price, 0) * (1 + taxRate);
}`, notes: [{ line: 1, text: 'Whole interface vanishes from output' }, { line: 6, text: 'Annotations : Product[] and : number are stripped' }], output: `// emitted JavaScript
function total(items, taxRate) {
    return items.reduce((sum, p) => sum + p.price, 0) * (1 + taxRate);
}` },
        { t: 'quiz', q: 'You annotate `const data = (await res.json()) as Product[]`. The server actually returns an object, not an array. What happens?', options: ['tsc throws a compile error', 'Nothing at compile time; it breaks later at runtime', 'TS converts the object to an array', 'The program refuses to start'], answer: 1, why: '`as` is a promise from you to the compiler. It does no runtime checking, because types are erased. Use a validator (like Zod) at boundaries.' },
        { t: 'h', text: 'Installing and running it' },
        { t: 'steps', items: [{ title: 'Install locally', text: '`npm i -D typescript` — keep the version per-project, so the whole team compiles the same way.' }, { title: 'Create the config', text: '`npx tsc --init` generates a `tsconfig.json`. Trim it to what you need.' }, { title: 'Type-check', text: '`npx tsc --noEmit` only checks and writes nothing. Most real projects run this in CI, while a bundler (Vite, esbuild, SWC) does the actual transpiling.' }, { title: 'Build or run', text: '`npx tsc` emits JS into `outDir`. For dev, `tsx file.ts` or `ts-node` runs TS directly.' }] },
        { t: 'hand', text: 'Bhai, modern tools (Vite, esbuild, SWC, Babel) sirf types **strip** karte hain — wo type-check nahi karte. Isliye alag se `tsc --noEmit` chalana zaroori hai, warna errors ignore ho jaate hain!', tone: 'amber' },
        { t: 'callout', kind: 'info', title: 'Running TS without a build step', text: 'Recent Node versions can run `.ts` files directly by stripping types (`--experimental-strip-types` first; enabled by default in newer releases). It only works for *erasable* syntax: things like `enum`, `namespace` and constructor parameter properties need real code generation, so TS 5.8 added `--erasableSyntaxOnly` to flag them. Still run `tsc --noEmit` for checking.' },
        { t: 'h', text: 'tsconfig.json: the flags that matter' },
        { t: 'code', lang: 'json', title: 'tsconfig.json (a sane modern baseline)', code: `{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "lib": ["ES2022", "DOM"],
    "outDir": "dist",
    "rootDir": "src",
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "sourceMap": true,
    "declaration": true
  },
  "include": ["src"]
}`, notes: [{ line: 3, text: 'Which JS version to emit. Newer = less rewriting by tsc' }, { line: 4, text: 'Module system + resolution rules; NodeNext mirrors real Node ESM/CJS' }, { line: 5, text: 'For bundler apps (Vite/webpack) use "bundler" resolution instead' }, { line: 6, text: 'lib = which built-in APIs exist (Promise, document...)' }, { line: 9, text: 'The big one — turns on the whole strict family' }, { line: 10, text: 'arr[i] becomes T | undefined — extra safe, not part of strict' }, { line: 12, text: 'Skip type-checking of node_modules .d.ts: faster, fewer false alarms' }, { line: 14, text: 'Emit .d.ts — needed if you publish a library' }] },
        { t: 'h3', text: 'What `strict: true` really switches on' },
        { t: 'table', title: 'The strict family', head: ['Flag', 'What it stops'], rows: [['`noImplicitAny`', 'Parameters/variables silently becoming `any` when TS cannot infer them'], ['`strictNullChecks`', '`null` and `undefined` sneaking into every type. **The most valuable flag.**'], ['`strictFunctionTypes`', 'Unsafe parameter assignment between function types (contravariance)'], ['`strictBindCallApply`', 'Wrong arguments to `.bind/.call/.apply`'], ['`strictPropertyInitialization`', 'Class fields never assigned in constructor'], ['`noImplicitThis`', '`this` with an unknown type'], ['`useUnknownInCatchVariables`', '`catch (e)` is `unknown`, not `any`'], ['`alwaysStrict`', 'Emits `"use strict"`']] },
        { t: 'callout', kind: 'tip', title: 'Always start strict', text: 'On a new project turn `strict` on from day one. Migrating an old JS codebase? Rename files one by one to `.ts`, keep `allowJs: true`, and tighten flags gradually. Turning strict on later is painful; starting with it is free.' },
        { t: 'compare', left: { title: 'Without strictNullChecks', tone: 'bad', items: ['`null` fits into every type', '`users.find(...)` looks like it always returns a User', 'Billion-dollar-mistake errors reach production'], lang: 'ts', code: `const u = users.find(x => x.id === 1);\nu.name; // no complaint` }, right: { title: 'With strictNullChecks', tone: 'good', items: ['`find` returns `User | undefined`', 'You must handle the missing case', 'Crashes become compile errors'], lang: 'ts', code: `const u = users.find(x => x.id === 1);\nu.name; // error: possibly undefined\nu?.name; // ok` } },
        { t: 'callout', kind: 'interview', title: 'Often asked', text: 'Is TypeScript compiled or interpreted? What does the TS compiler output? Answer: it is *transpiled* to JavaScript; types are erased, so there is zero runtime cost and zero runtime type safety.' },
        { t: 'keypoints', items: ['TypeScript = JavaScript + a static type checker; it adds no runtime behaviour.', '`tsc` type-checks and emits JS; types are erased, so they cannot validate runtime data.', 'Bundlers/Node-strip tools only remove types; run `tsc --noEmit` to actually check.', '`strict: true` is the non-negotiable baseline; `strictNullChecks` gives the biggest win.', 'Know `target`, `module`, `moduleResolution`, `lib`, `outDir`, `skipLibCheck` in tsconfig.'] },
      ],
    },

    // ───────────────────────── 2 ─────────────────────────
    {
      id: 'basic-types', title: 'Basic types, inference & unions', minutes: 18, part: 'Part 1 · Foundations',
      summary: 'Primitives, inference, unions, literals, tuples, enums and the special types any, unknown, never.',
      blocks: [
        { t: 'h', text: 'The primitives' },
        { t: 'p', text: 'TypeScript mirrors JavaScript\'s primitives with lowercase names: `string`, `number`, `boolean`, `bigint`, `symbol`, `null`, `undefined`. There is **one** `number` type for ints and floats alike.' },
        { t: 'callout', kind: 'mistake', title: 'String vs string', text: 'Never write `String`, `Number`, `Boolean` or `Object` (capitalised) as types. Those are the wrapper objects. Always use the lowercase primitives, and `object` or a specific shape instead of `Object`.' },
        { t: 'h', text: 'Annotation vs inference' },
        { t: 'p', text: 'You do not need to annotate everything. TS **infers** types from initial values and return statements. Write annotations where inference cannot see: function parameters, public API boundaries, and empty starting values.' },
        { t: 'code', lang: 'ts', title: 'inference.ts', code: `let city = "Pune";            // string
const maxRetries = 3;         // literal type 3 (const!)
let scores = [88, 92, 79];    // number[]
let ids = [];                 // any[] -> evolves as you push (careful)

function area(w: number, h: number) {
  return w * h;               // return type inferred: number
}

city = 42;                    // error`, notes: [{ line: 1, text: 'let => widened to the general type string' }, { line: 2, text: 'const => the exact literal 3, because it can never change' }, { line: 5, text: 'Parameters are NOT inferred — you must annotate them' }, { line: 9, text: 'Type number is not assignable to type string' }] },
        { t: 'hand', text: 'Rule of thumb: **annotate inputs, infer outputs** for small local functions. For exported functions, writing the return type too gives clearer errors and faster compiles.', tone: 'violet' },
        { t: 'h', text: 'Arrays, tuples and enums' },
        { t: 'code', lang: 'ts', title: 'collections.ts', code: `const names: string[] = ["Asha", "Ravi"];
const matrix: number[][] = [[1, 2], [3, 4]];
const readonlyIds: readonly number[] = [1, 2, 3];
// readonlyIds.push(4);  // error: push does not exist

// Tuple: fixed length, position-specific types
const point: [number, number] = [10, 20];
const response: [status: number, body: string] = [200, "ok"];

const [status, body] = response;   // destructuring keeps types`, notes: [{ line: 3, text: 'readonly arrays block mutation methods' }, { line: 7, text: 'Tuples: exact length and per-index types' }, { line: 8, text: 'Labels are for documentation/tooling only' }] },
        { t: 'p', text: 'React\'s `useState` returns a tuple `[value, setter]` — that is why array destructuring works so nicely with it.' },
        { t: 'h3', text: 'Enums vs union of literals' },
        { t: 'p', text: 'TS has `enum`, but unlike almost everything else it **generates runtime code** (an object). Many teams now prefer a union of string literals or an `as const` object. They are lighter, erasable, and play nicely with JSON.' },
        { t: 'codetabs', tabs: [{ label: 'enum', lang: 'ts', code: `enum Role { Admin = "ADMIN", User = "USER" }\n\nfunction canDelete(r: Role) {\n  return r === Role.Admin;\n}\ncanDelete(Role.Admin);\n// canDelete("ADMIN"); // error: plain string is not Role` }, { label: 'union literal', lang: 'ts', code: `type Role = "ADMIN" | "USER";\n\nfunction canDelete(r: Role) {\n  return r === "ADMIN";\n}\ncanDelete("ADMIN"); // fine, zero runtime output` }, { label: 'as const object', lang: 'ts', code: `const Role = { Admin: "ADMIN", User: "USER" } as const;\ntype Role = (typeof Role)[keyof typeof Role]; // "ADMIN" | "USER"\n\n// You get BOTH: a runtime object to iterate and a type\nObject.values(Role); // ["ADMIN", "USER"]` }] },
        { t: 'h', text: 'Union types and literal types' },
        { t: 'p', text: 'A **union** `A | B` means "one of these". A **literal type** pins a value exactly: `"GET"`, `404`, `true`. Combine them and you can model a closed set of choices — the foundation of most TS design.' },
        { t: 'code', lang: 'ts', title: 'unions.ts', code: `type HttpMethod = "GET" | "POST" | "PUT" | "DELETE";
type Id = number | string;

function request(url: string, method: HttpMethod = "GET") {
  // ...
}
request("/users", "POST");
request("/users", "post");     // error: not in the union

function formatId(id: Id) {
  return id.toUpperCase();     // error: toUpperCase doesn't exist on number
}`, notes: [{ line: 8, text: 'Typos in "magic strings" now fail at compile time' }, { line: 11, text: 'On a union you can only use members common to ALL options, until you narrow (next lecture)' }] },
        { t: 'h', text: 'any, unknown, never: the special three' },
        { t: 'diagram', kind: 'tree', title: 'Where types sit in the hierarchy', root: { label: 'unknown', sub: 'top type: anything fits in', children: [{ label: 'object / primitives', sub: 'string, number, boolean...', children: [{ label: 'literals', sub: '"GET", 42, true' }, { label: 'your types', sub: 'User, Product[]' }] }, { label: 'null | undefined', sub: 'only with strictNullChecks off do they fit everywhere' }, { label: 'never', sub: 'bottom type: nothing fits, assignable to all' }] } },
        { t: 'table', title: 'any vs unknown vs never', head: ['Type', 'Meaning', 'Can you use it?', 'When'], rows: [['`any`', 'Opt out of type checking', 'Anything, no errors', 'Gradual migration, last resort. It **spreads** like a virus.'], ['`unknown`', 'A value I know nothing about', 'Only after narrowing', 'Safe replacement for `any`: JSON, `catch`, external data'], ['`never`', 'A value that cannot exist', 'Nothing can be assigned to it', 'Functions that throw/loop forever, exhaustive checks'], ['`void`', 'No useful return value', 'Do not use the result', 'Functions that return nothing']] },
        { t: 'code', lang: 'ts', title: 'unknown-vs-any.ts', code: `function parse(json: string): unknown {
  return JSON.parse(json);
}

const data = parse('{"age": 21}');
// data.age;                       // error: 'data' is of type 'unknown'

if (typeof data === "object" && data !== null && "age" in data) {
  console.log((data as { age: number }).age);
}

function fail(msg: string): never {
  throw new Error(msg);
}`, notes: [{ line: 6, text: 'unknown forces you to check before touching' }, { line: 8, text: 'Narrow step by step: object, non-null, has key' }, { line: 12, text: 'never: this function never returns normally' }] },
        { t: 'callout', kind: 'warn', title: 'any is contagious', text: 'One `any` value flows through assignments and silently turns checking off for everything it touches. `JSON.parse` and `res.json()` return `any` — immediately give them a real type or validate them. Turn on the lint rule `no-explicit-any`.' },
        { t: 'quiz', q: 'Which is the safest type for the value caught in `catch (e)` or returned by an unknown API?', options: ['any', 'unknown', 'object', 'never'], answer: 1, why: '`unknown` accepts everything but forces you to narrow before use. `any` just switches the checker off.' },
        { t: 'h3', text: 'Handy extras: as const, type assertions, optional chaining' },
        { t: 'code', lang: 'ts', title: 'assertions.ts', code: `const config = {
  env: "prod",
  retries: 3,
} as const;
// type: { readonly env: "prod"; readonly retries: 3 }

const input = document.getElementById("email") as HTMLInputElement;
const maybe = document.getElementById("x");   // HTMLElement | null

const len = maybe?.textContent?.length ?? 0;
const mustExist = maybe!;                      // non-null assertion`, notes: [{ line: 4, text: 'as const: freezes literals + makes everything readonly' }, { line: 7, text: 'Assertion = "trust me". Only valid if types sufficiently overlap' }, { line: 10, text: '?. and ?? work like in modern JS; types follow' }, { line: 11, text: '! tells TS "not null" — a lie if wrong. Prefer a real check' }] },
        { t: 'hand', text: 'Dhyan se: `as` aur `!` runtime pe kuch nahi karte. Jitna zyada use karoge, utna TypeScript ka fayda kam. Pehle narrowing try karo, phir assertion.', tone: 'pink' },
        { t: 'qa', title: 'Quick interview round', items: [{ q: 'Difference between `any` and `unknown`?', a: '`any` disables type checking; you can do anything with it. `unknown` is the type-safe counterpart: you can assign anything to it but must narrow it (typeof, instanceof, a guard) before using it.' }, { q: 'When do you get `never`?', a: 'For functions that never return (throw/infinite loop), for impossible intersections like `string & number`, and for the leftover type after you have narrowed every union member, which is used for exhaustiveness checks.' }, { q: 'Are enums a good idea?', a: 'They emit runtime code and numeric enums are loose (any number is assignable in older versions). String-literal unions or `as const` objects are lighter and erasable, so many teams prefer them. Plain string enums are still fine and common.' }] },
        { t: 'keypoints', items: ['Use lowercase primitives; avoid `String`, `Object`.', 'Annotate function parameters and public boundaries; let inference do local work.', '`const` infers literal types, `let` widens; `as const` freezes whole objects.', 'Union + literal types model closed sets better than enums in most cases.', '`unknown` over `any`; `never` marks impossible values; `void` = no result.'] },
      ],
    },

    // ───────────────────────── 3 ─────────────────────────
    {
      id: 'objects-functions', title: 'Objects, interfaces & functions', minutes: 18, part: 'Part 2 · Shaping data',
      summary: 'interface vs type, optional/readonly, index signatures, function types, overloads and generics-free function typing.',
      blocks: [
        { t: 'h', text: 'Object types: structural typing' },
        { t: 'p', text: 'TypeScript is **structurally typed**: what matters is the *shape* of a value, not what it was declared as. If an object has the required properties with the right types, it fits. This is also called "duck typing, checked at compile time".' },
        { t: 'analogy', title: 'Real life me', text: 'Airport pe security ko sirf ye dekhna hai ki tumhare paas valid ID aur ticket hai. Wo ye nahi poochte ki tum kis company ke employee ho. TS bhi aise hi: `{ name, email }` wali koi bhi cheez `User` ban sakti hai.' },
        { t: 'code', lang: 'ts', title: 'structural.ts', code: `interface Point {
  x: number;
  y: number;
}

function distance(p: Point) {
  return Math.hypot(p.x, p.y);
}

const spot = { x: 3, y: 4, label: "gate" };
distance(spot);                       // fine — extra props OK here

distance({ x: 3, y: 4, label: "g" }); // error: fresh literal, excess property`, notes: [{ line: 10, text: 'Variable has extra "label", but it still satisfies Point' }, { line: 12, text: 'Excess property check ONLY applies to fresh object literals — it catches typos' }] },
        { t: 'h', text: 'interface vs type alias' },
        { t: 'p', text: 'Both describe object shapes and 90% of the time you can use either. The honest differences are small, but interviewers love them.' },
        { t: 'table', title: 'interface vs type', head: ['Feature', '`interface`', '`type`'], rows: [['Object shapes', 'yes', 'yes'], ['Unions, tuples, primitives, mapped/conditional types', 'no', '**yes**'], ['Extending', '`extends` (clear errors)', 'Intersection `&`'], ['Declaration merging (same name twice merges)', '**yes**', 'no (duplicate error)'], ['Class `implements`', 'yes', 'yes (if object shape)'], ['Error messages / perf on big hierarchies', 'Slightly better', 'Fine']] },
        { t: 'code', lang: 'ts', title: 'extending.ts', code: `interface Person {
  name: string;
  age?: number;           // optional
  readonly id: string;    // cannot be reassigned
}

interface Employee extends Person {
  company: string;
}

type Manager = Employee & { reports: Employee[] };

const e: Employee = { id: "e1", name: "Neha", company: "Infosys" };
e.name = "Neha S";        // ok
e.id = "e2";              // error: read-only property

// Declaration merging — interface only
interface Window { appVersion: string }`, notes: [{ line: 3, text: '? => type is number | undefined, key may be missing' }, { line: 4, text: 'readonly is compile-time only; no runtime freeze' }, { line: 7, text: 'extends: inherits all fields' }, { line: 11, text: '& combines two types into one that has all members' }, { line: 17, text: 'Reopens the global Window and adds a field — how libraries augment globals' }] },
        { t: 'hand', text: 'Practical rule: **object shape / public API → `interface`; everything else (unions, tuples, computed types) → `type`.** Team ka ek style choose karo aur consistent raho, bas.', tone: 'green' },
        { t: 'h3', text: 'Index signatures and Record' },
        { t: 'p', text: 'When keys are unknown ahead of time (a dictionary), use an index signature or `Record`.' },
        { t: 'code', lang: 'ts', title: 'dictionary.ts', code: `const stock: { [sku: string]: number } = {};
stock["A-100"] = 25;

const prices: Record<string, number> = { apple: 40, mango: 90 };

const qty = stock["Z-999"];          // number (but really undefined!)
// with noUncheckedIndexedAccess: number | undefined`, notes: [{ line: 6, text: 'Index access lies by default — enable noUncheckedIndexedAccess to be honest' }] },
        { t: 'quiz', q: 'Given `interface A { a: number }` declared twice in the same scope with different extra fields, what happens?', options: ['Compile error: duplicate identifier', 'The two declarations merge into one interface', 'The second overrides the first', 'Only allowed in .d.ts files'], answer: 1, why: 'Interfaces support declaration merging. A `type` alias declared twice is an error.' },
        { t: 'h', text: 'Typing functions' },
        { t: 'code', lang: 'ts', title: 'functions.ts', code: `function add(a: number, b: number): number {
  return a + b;
}

const greet = (name: string, greeting = "Hello"): string =>
  \`\${greeting}, \${name}\`;

function log(msg: string, ...tags: string[]): void {
  console.log(msg, tags);
}

type Comparator<T> = (a: T, b: T) => number;
const byAge: Comparator<{ age: number }> = (a, b) => a.age - b.age;

function fetchUser(id: number, cb?: (u: string) => void) {
  cb?.("Asha");
}`, notes: [{ line: 5, text: 'Default value => parameter is optional and typed from it' }, { line: 8, text: 'Rest parameters are always an array type' }, { line: 13, text: 'Function type alias: (params) => return' }, { line: 14, text: 'Parameters a and b are inferred from the contextual type — no annotations needed' }, { line: 16, text: 'Optional param must come after required ones' }] },
        { t: 'callout', kind: 'info', title: 'Contextual typing', text: 'In `arr.map(x => x * 2)` you never annotate `x`. TS knows `arr` is `number[]`, so it infers the callback parameter from *where the function is used*. That is why inline callbacks usually need no types, but standalone functions do.' },
        { t: 'h3', text: 'void vs undefined, and function assignability' },
        { t: 'list', items: ['`void` means "ignore the return". A callback typed `() => void` may legally return a value (callers just ignore it), so `[1,2].forEach(n => arr.push(n))` is fine.', 'Fewer parameters is always assignable: `(a) => ...` fits `(a, b) => ...`. Callers may pass extras that your function simply does not use.', 'A function that returns nothing in its own body is inferred as `void`; one that throws always is `never`.'] },
        { t: 'h', text: 'Function overloads' },
        { t: 'p', text: 'Sometimes one function behaves differently depending on its arguments and the return type should follow. **Overloads** let you list several call signatures, then write one implementation that covers all of them.' },
        { t: 'code', lang: 'ts', title: 'overloads.ts', code: `function toDate(ts: number): Date;
function toDate(y: number, m: number, d: number): Date;
function toDate(a: number, m?: number, d?: number): Date {
  if (m !== undefined && d !== undefined) {
    return new Date(a, m, d);
  }
  return new Date(a);
}

toDate(1700000000000);
toDate(2025, 0, 15);
toDate(2025, 0);        // error: no overload takes 2 args`, notes: [{ line: 1, text: 'Overload signatures: what callers see' }, { line: 3, text: 'Implementation signature: NOT callable from outside' }, { line: 12, text: 'Callers are checked against overloads only, not the implementation' }] },
        { t: 'callout', kind: 'tip', title: 'Prefer unions or generics when you can', text: 'If every overload has the same return type, a single signature with an optional parameter or a union is simpler. Overloads shine when the *return type depends on the input*. Also order them from most specific to most general — TS picks the first match.' },
        { t: 'h3', text: 'Typing `this` and callbacks' },
        { t: 'code', lang: 'ts', title: 'this-param.ts', code: `interface Button {
  label: string;
}

function onClick(this: Button, e: MouseEvent) {
  console.log(this.label, e.clientX);
}

const btn: Button = { label: "Save" };
onClick.call(btn, new MouseEvent("click"));
onClick(new MouseEvent("click"));   // error: wrong 'this'`, notes: [{ line: 5, text: 'A fake first parameter named this — erased at compile, only for checking' }, { line: 11, text: 'Caught at compile time, avoiding "undefined is not an object"' }] },
        { t: 'qa', title: 'Interview round', items: [{ q: 'What is structural typing?', a: 'Compatibility is decided by shape (members and their types), not by declared names or inheritance. Two unrelated declarations with the same shape are interchangeable. The opposite is nominal typing (Java, C#).' }, { q: 'What is the excess property check?', a: 'When you pass a **fresh object literal** directly to a typed target, TS rejects properties the target does not declare. It is a typo-catcher. Assign the literal to a variable first and it is not applied.' }, { q: 'How do overloads differ from a union parameter?', a: 'Overloads can tie each argument pattern to a specific return type. A union parameter with one return type cannot express "number in, Date out; string in, string out". The implementation signature is invisible to callers.' }] },
        { t: 'keypoints', items: ['TS is structurally typed; excess property checks only hit fresh object literals.', '`interface` for object shapes and merging; `type` for unions, tuples, computed types.', '`?` means optional (maybe undefined); `readonly` is compile-time only.', 'Use `Record<K,V>` / index signatures for dictionaries; enable `noUncheckedIndexedAccess`.', 'Contextual typing infers callback params; annotate standalone functions.', 'Overloads give per-signature return types; the implementation signature is hidden.'] },
      ],
    },

    // ───────────────────────── 4 ─────────────────────────
    {
      id: 'narrowing', title: 'Narrowing, guards & discriminated unions', minutes: 19, part: 'Part 2 · Shaping data',
      summary: 'How TS refines union types inside if-blocks, writing custom guards, and modelling state with discriminated unions.',
      blocks: [
        { t: 'h', text: 'What narrowing is' },
        { t: 'p', text: 'A union like `string | number` is useless until you find out which one you really have. **Narrowing** is TS following your control flow (`if`, `switch`, early `return`) and shrinking the type inside each branch. You do not annotate anything; the compiler just *reads your checks*.' },
        { t: 'diagram', kind: 'flow', title: 'Narrowing a value of type string | number | null', direction: 'row', steps: [{ label: 'value', sub: 'string | number | null', tone: 'violet' }, { label: 'if (value == null) return', sub: 'now string | number', tone: 'cyan' }, { label: 'typeof value === "string"', sub: 'branch: string', tone: 'green' }, { label: 'else', sub: 'what remains: number', tone: 'amber' }], edges: ['rule out null', 'test', 'leftovers'] },
        { t: 'code', lang: 'ts', title: 'narrowing-basics.ts', code: `function show(value: string | number | null) {
  if (value === null) {
    return "nothing";
  }
  // value: string | number

  if (typeof value === "string") {
    return value.toUpperCase();   // value: string
  }
  return value.toFixed(2);        // value: number
}

function len(x?: string[]) {
  if (!x) return 0;               // truthiness narrowing
  return x.length;                // x: string[]
}`, notes: [{ line: 2, text: 'Equality check removes null from the union' }, { line: 7, text: 'typeof is the classic primitive guard' }, { line: 10, text: 'After the early return, only number is left — flow analysis' }, { line: 14, text: 'Truthiness removes undefined (and "", 0 — careful!)' }] },
        { t: 'h', text: 'The built-in narrowing tools' },
        { t: 'table', title: 'Pick the right check', head: ['Check', 'Narrows', 'Use for', 'Gotcha'], rows: [['`typeof x === "string"`', 'primitives, function', 'string, number, boolean, bigint, symbol, function', '`typeof null === "object"`'], ['`x instanceof Date`', 'class instances', 'Error, Date, your classes', 'Fails across realms / for interfaces'], ['`"swim" in animal`', 'objects with that key', 'Unions of different object shapes', 'Checks the key exists, not its value'], ['`x === y` / `x != null`', 'literals, null/undefined', 'Removing null; `!= null` removes both', 'Prefer explicit over truthiness'], ['`Array.isArray(x)`', 'arrays', 'string | string[]', '—'], ['`if (x)` truthiness', 'falsy values out', 'Optional values', '`0`, `""` are removed too!']] },
        { t: 'callout', kind: 'mistake', title: 'The truthiness trap', text: 'If `count` is `number | undefined`, `if (!count)` also treats `0` as "missing". Write `if (count === undefined)` or use `??` instead of `||` when 0 and "" are valid values.' },
        { t: 'h3', text: 'Handling unknown errors in catch' },
        { t: 'code', lang: 'ts', title: 'catch.ts', code: `async function loadProfile(id: number) {
  try {
    const res = await fetch(\`/api/users/\${id}\`);
    if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
    return await res.json();
  } catch (err) {              // err: unknown (strict)
    if (err instanceof Error) {
      console.error(err.message);
    } else {
      console.error("Unknown failure", err);
    }
    return null;
  }
}`, notes: [{ line: 6, text: 'JS lets you throw anything, so unknown is the honest type' }, { line: 7, text: 'instanceof narrows to Error and unlocks .message' }] },
        { t: 'h', text: 'Custom type guards' },
        { t: 'p', text: 'When a check is too complex for built-ins, write a function whose return type is a **type predicate**: `value is Type`. If it returns true, TS narrows the argument in the calling code.' },
        { t: 'code', lang: 'ts', title: 'guards.ts', code: `interface Cat { meow(): void }
interface Dog { bark(): void }

function isCat(pet: Cat | Dog): pet is Cat {
  return "meow" in pet;
}

function talk(pet: Cat | Dog) {
  if (isCat(pet)) pet.meow();   // Cat
  else pet.bark();              // Dog
}

function isString(v: unknown): v is string {
  return typeof v === "string";
}

const mixed: unknown[] = ["a", 1, "b", null];
const onlyStrings = mixed.filter(isString);  // string[]`, notes: [{ line: 4, text: 'The predicate "pet is Cat" is the contract' }, { line: 17, text: 'filter with a guard returns a properly narrowed array' }] },
        { t: 'callout', kind: 'warn', title: 'Guards are on the honour system', text: 'TS does not verify that your predicate body is correct. If `isCat` returned `true` for dogs, the compiler would happily believe you. Keep guards small and test them. TS 5.5+ can infer simple predicates automatically from arrow functions like `x => x !== undefined`.' },
        { t: 'h3', text: 'Assertion functions' },
        { t: 'code', lang: 'ts', title: 'assert.ts', code: `function assertDefined<T>(v: T | null | undefined, name: string): asserts v is T {
  if (v == null) throw new Error(\`\${name} is required\`);
}

const el = document.querySelector("#app");   // Element | null
assertDefined(el, "#app");
el.classList.add("ready");                   // el: Element from here on`, notes: [{ line: 1, text: 'asserts v is T: if the function returns at all, v is T' }, { line: 7, text: 'No if-block needed — narrowing persists for the rest of the scope' }] },
        { t: 'h', text: 'Discriminated unions: TS\'s superpower' },
        { t: 'p', text: 'Give every variant a shared **literal property** (the discriminant, often `type`, `kind` or `status`). Checking it tells TS exactly which variant you hold. This is how you model API results, Redux actions, form states and reducers without ugly optional fields.' },
        { t: 'compare', left: { title: 'One fat object with optionals', tone: 'bad', items: ['Impossible states are allowed (`loading` with `error`)', '`data?` must be re-checked everywhere', 'Easy to forget a case'], lang: 'ts', code: `type State = {\n  loading: boolean;\n  data?: User[];\n  error?: string;\n};` }, right: { title: 'Discriminated union', tone: 'good', items: ['Only valid combinations exist', 'Narrowing by `status` unlocks the right fields', 'Compiler flags unhandled cases'], lang: 'ts', code: `type State =\n  | { status: "loading" }\n  | { status: "success"; data: User[] }\n  | { status: "error"; error: string };` } },
        { t: 'code', lang: 'ts', title: 'exhaustive.ts', code: `type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "rect"; w: number; h: number }
  | { kind: "square"; side: number };

function area(s: Shape): number {
  switch (s.kind) {
    case "circle":
      return Math.PI * s.radius ** 2;
    case "rect":
      return s.w * s.h;
    case "square":
      return s.side ** 2;
    default: {
      const _exhaustive: never = s;
      throw new Error(\`Unhandled shape: \${JSON.stringify(_exhaustive)}\`);
    }
  }
}`, notes: [{ line: 7, text: 'switching on the discriminant narrows s in each case' }, { line: 9, text: 'Only s.radius is visible here, s.w would be an error' }, { line: 15, text: 'After all cases, s is never. Add a new Shape and THIS line errors' }] },
        { t: 'hand', text: 'Ye `never` wala trick interview me bonus points dilata hai. Naya variant add karo, aur compiler har switch pe laal ho jata hai — refactor ke time bugs khud pakde jaate hain.', tone: 'violet' },
        { t: 'quiz', q: 'What type does `s` have in the `default` branch after all cases of `Shape` are handled?', options: ['Shape', 'unknown', 'never', 'undefined'], answer: 2, why: 'Every member of the union was eliminated, so nothing remains: `never`. Assigning it to a `never` variable proves exhaustiveness.' },
        { t: 'h3', text: 'satisfies: check shape without widening' },
        { t: 'code', lang: 'ts', title: 'satisfies.ts', code: `type Route = { path: string; auth: boolean };

const routes = {
  home: { path: "/", auth: false },
  admin: { path: "/admin", auth: true },
} satisfies Record<string, Route>;

routes.home.path;      // "/" is known; typos on keys are caught
routes.settings;       // error: no such key (a Record annotation would allow it)`, notes: [{ line: 6, text: 'satisfies validates against Route but keeps the narrow inferred type' }, { line: 9, text: 'With ": Record<string, Route>" this key would be allowed' }] },
        { t: 'qa', title: 'Interview round', items: [{ q: 'What is a discriminated union and why use it?', a: 'A union of object types that share a literal-typed property (the tag). Checking the tag narrows to one variant. It makes illegal states unrepresentable and gives exhaustive switch checking through `never`.' }, { q: 'Type guard vs type assertion?', a: 'A guard performs a real runtime check that TS uses for narrowing. An assertion (`as`) performs no check at all; it just overrides the compiler. Prefer guards.' }, { q: 'Why is `catch (e)` typed `unknown`?', a: 'Because JS can throw any value. With `useUnknownInCatchVariables` (part of strict) you must narrow, e.g. `e instanceof Error`, before reading `e.message`.' }] },
        { t: 'keypoints', items: ['Narrowing = TS following control flow (`typeof`, `instanceof`, `in`, equality, truthiness, early return).', 'Beware truthiness: it removes `0` and `""` too.', 'Custom guards use `x is T`; assertion functions use `asserts x is T`. Both rely on your honesty.', 'Discriminated unions + `switch` + `never` = exhaustive, refactor-proof code.', '`satisfies` validates a value against a type without losing its precise inferred type.'] },
      ],
    },

    // ───────────────────────── 5 ─────────────────────────
    {
      id: 'generics', title: 'Generics', minutes: 18, part: 'Part 3 · Advanced typing',
      summary: 'Write one reusable, type-safe function or type. Constraints, defaults, keyof and real-world examples.',
      blocks: [
        { t: 'h', text: 'The problem generics solve' },
        { t: 'p', text: 'Imagine a function that returns the first element of an array. For numbers it returns a number, for strings a string. Typing it as `any` loses the connection between input and output. Copy-pasting one version per type is silly. **Generics are type-level parameters**: a placeholder `T` that is filled in at the call site.' },
        { t: 'analogy', title: 'Real life me', text: 'Tiffin box ka dabba socho jiska size fixed nahi — jo daalo uska hi shape le leta hai. `Box<T>` bhi waisa hai: aloo daalo toh aloo ka box, roti daalo toh roti ka box, aur bahar nikalte waqt tumhe pata hota hai kya nikla.' },
        { t: 'code', lang: 'ts', title: 'first.ts', code: `function first(arr: any[]): any {
  return arr[0];
}
const a = first([1, 2, 3]);       // any — we lost the type

function firstOf<T>(arr: T[]): T | undefined {
  return arr[0];
}
const n = firstOf([1, 2, 3]);         // number | undefined
const s = firstOf(["a", "b"]);        // string | undefined
const u = firstOf<boolean>([]);       // explicit, rarely needed`, notes: [{ line: 6, text: 'T declared in <>, used to link input and output' }, { line: 9, text: 'T inferred as number from the argument' }, { line: 11, text: 'You can pass T explicitly, but inference usually does it' }] },
        { t: 'h', text: 'Constraints: extends' },
        { t: 'p', text: 'A bare `T` could be anything, so you cannot touch its properties. Add a **constraint** with `extends` to require a minimum shape.' },
        { t: 'code', lang: 'ts', title: 'constraints.ts', code: `function longest<T extends { length: number }>(a: T, b: T): T {
  return a.length >= b.length ? a : b;
}
longest("hello", "hi");         // string
longest([1, 2], [1, 2, 3]);     // number[]
longest(10, 20);                // error: number has no length

function getProp<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}
const user = { id: 7, name: "Asha" };
const nm = getProp(user, "name");   // string
getProp(user, "email");             // error: not a key of user`, notes: [{ line: 1, text: 'T must at least have a numeric length' }, { line: 8, text: 'K is restricted to the real keys of T' }, { line: 8, text: 'Return type T[K] = the type of that exact property' }, { line: 12, text: 'Returns string, not string | number — precise!' }] },
        { t: 'callout', kind: 'remember', title: 'keyof and T[K]', text: '`keyof T` gives the union of keys: `keyof {id: number; name: string}` is `"id" | "name"`. `T[K]` (indexed access) looks up the type of property K. Together they are the backbone of safe property helpers.' },
        { t: 'h3', text: 'Generic interfaces, types and defaults' },
        { t: 'code', lang: 'ts', title: 'generic-types.ts', code: `interface ApiResponse<T> {
  data: T;
  error: string | null;
  fetchedAt: number;
}

type Page<T, Meta = { total: number }> = {
  items: T[];
  meta: Meta;
};

interface Product { id: number; title: string }

const res: ApiResponse<Product[]> = {
  data: [{ id: 1, title: "Keyboard" }],
  error: null,
  fetchedAt: Date.now(),
};

const p: Page<Product> = { items: [], meta: { total: 0 } };`, notes: [{ line: 1, text: 'A reusable envelope for any payload type' }, { line: 7, text: 'Meta has a default type, like default arguments' }] },
        { t: 'h', text: 'Real-world generic examples' },
        { t: 'code', lang: 'ts', title: 'typed-fetch.ts', code: `async function getJson<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
  return (await res.json()) as T;
}

interface Todo { id: number; title: string; done: boolean }
const todos = await getJson<Todo[]>("/api/todos");
todos[0].title;     // string`, notes: [{ line: 1, text: 'Caller picks T, function just forwards it' }, { line: 4, text: 'Still an assertion! json() is any; validate at runtime for untrusted APIs' }, { line: 8, text: 'Here inference cannot guess T, so you pass it explicitly' }] },
        { t: 'code', lang: 'ts', title: 'generic-class-and-helpers.ts', code: `class Stack<T> {
  private items: T[] = [];
  push(item: T) { this.items.push(item); }
  pop(): T | undefined { return this.items.pop(); }
  peek(): T | undefined { return this.items.at(-1); }
  get size() { return this.items.length; }
}

const history = new Stack<string>();
history.push("/home");
history.push(42);                      // error

function groupBy<T, K extends PropertyKey>(
  list: T[],
  keyFn: (item: T) => K,
): Record<K, T[]> {
  const out = {} as Record<K, T[]>;
  for (const item of list) {
    (out[keyFn(item)] ??= []).push(item);
  }
  return out;
}

const byRole = groupBy(
  [{ n: "A", role: "dev" }, { n: "B", role: "qa" }],
  (u) => u.role,
);   // Record<string, {n: string; role: string}[]>`, notes: [{ line: 1, text: 'Class-level type parameter shared by all members' }, { line: 11, text: 'Wrong element type rejected' }, { line: 14, text: 'Two params: T for the item, K for the key the callback returns' }, { line: 18, text: 'Assertion needed because {} starts empty — contained inside the helper' }] },
        { t: 'hand', text: 'Generics ka golden rule: type parameter ko **kam se kam 2 jagah** use hona chahiye (input + output, ya do inputs). Agar `T` sirf ek jagah aaya, toh shayad generic ki zaroorat hi nahi.', tone: 'amber' },
        { t: 'h3', text: 'Common generic patterns' },
        { t: 'table', title: 'Patterns you will meet daily', head: ['Pattern', 'Example', 'Meaning'], rows: [['Constraint', '`<T extends object>`', 'T must be assignable to object'], ['Key constraint', '`<K extends keyof T>`', 'K must be a key of T'], ['Default', '`<T = string>`', 'Used when T is not provided/inferred'], ['Multiple params', '`<TInput, TOutput>`', 'Relate several types'], ['`const` type param (TS 5.0)', '`<const T extends readonly unknown[]>`', 'Infer literal/readonly tuples without `as const` at call site'], ['Built-in generics', '`Array<T>`, `Promise<T>`, `Map<K,V>`, `Set<T>`', 'You already use them!']] },
        { t: 'quiz', q: 'What is the return type of `getProp({ id: 7, name: "Asha" }, "id")` using `<T, K extends keyof T>(obj: T, key: K): T[K]`?', options: ['string | number', 'number', 'any', 'unknown'], answer: 1, why: 'K is inferred as the literal "id", so T[K] is exactly the type of the `id` property: number.' },
        { t: 'callout', kind: 'mistake', title: 'Over-genericising', text: 'Do not write `function log<T>(x: T): void`. A plain `unknown` parameter is simpler and means the same thing. Also avoid `T extends any` and casting everything inside the generic function to make it compile — that signals the signature is wrong.' },
        { t: 'qa', title: 'Interview round', items: [{ q: 'What are generics and why use them over `any`?', a: 'Generics parameterise types so a function/class/type works across many types while preserving the relationship between them (input type = output type). `any` throws that information away and disables checking.' }, { q: 'What does `T extends keyof U` mean?', a: 'T is restricted to be one of the property-name literals of U, so `U[T]` is a valid, precisely typed lookup.' }, { q: 'Can generics exist at runtime?', a: 'No. Type parameters are erased. You cannot write `new T()` or `typeof T`. If you need runtime access, pass a constructor or value: `create<T>(ctor: new () => T)`.' }] },
        { t: 'keypoints', items: ['Generics link types together: `<T>(x: T) => T` keeps input and output in sync.', 'Use `extends` to constrain what T can be; `K extends keyof T` for safe property access.', 'Generic interfaces/types/classes with defaults model reusable containers and API envelopes.', 'Type parameters are erased, so you cannot construct or inspect T at runtime.', 'If T appears once, you probably do not need a generic.'] },
      ],
    },

    // ───────────────────────── 6 ─────────────────────────
    {
      id: 'utility-mapped-types', title: 'Utility, mapped & conditional types', minutes: 20, part: 'Part 3 · Advanced typing',
      summary: 'Partial, Pick, Omit, Record, ReturnType and how they are built from mapped, conditional and template-literal types.',
      blocks: [
        { t: 'h', text: 'Building new types from old ones' },
        { t: 'p', text: 'You rarely write every type by hand. TypeScript lets you **derive** types from others: change one place, everything follows. This lecture goes from the ready-made *utility types* to the machinery inside them.' },
        { t: 'code', lang: 'ts', title: 'base-model.ts', code: `interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  role: "admin" | "user";
}`, notes: [{ line: 1, text: 'We will derive many types from this single source of truth' }] },
        { t: 'h', text: 'Built-in utility types' },
        { t: 'table', title: 'Cheat sheet (screenshot-worthy)', head: ['Utility', 'What it does', 'Example on User'], rows: [['`Partial<T>`', 'All props optional', 'Patch/update payloads'], ['`Required<T>`', 'All props required', 'Remove `?` after defaults applied'], ['`Readonly<T>`', 'All props readonly', 'Frozen config'], ['`Pick<T, K>`', 'Keep only keys K', '`Pick<User, "id" | "name">`'], ['`Omit<T, K>`', 'Drop keys K', '`Omit<User, "password">`'], ['`Record<K, V>`', 'Object with keys K, values V', '`Record<User["role"], string[]>`'], ['`Exclude<U, X>`', 'Remove members from a union', '`Exclude<"a"|"b", "a">` → `"b"`'], ['`Extract<U, X>`', 'Keep members of a union', '`Extract<string | number, number>`'], ['`NonNullable<T>`', 'Remove null/undefined', '`NonNullable<string | null>`'], ['`ReturnType<F>`', 'Return type of a function type', '`ReturnType<typeof fn>`'], ['`Parameters<F>`', 'Parameter tuple', '`Parameters<typeof fn>`'], ['`Awaited<T>`', 'Unwrap Promise', '`Awaited<Promise<string>>`']] },
        { t: 'code', lang: 'ts', title: 'utility-in-action.ts', code: `type PublicUser = Omit<User, "password">;
type UserPatch = Partial<Omit<User, "id">>;
type UserSummary = Pick<User, "id" | "name">;
type RoleCount = Record<User["role"], number>;   // { admin: number; user: number }

function updateUser(id: number, patch: UserPatch): PublicUser {
  // ...merge and save...
  return { id, name: "Asha", email: "a@x.com", role: "user" };
}
updateUser(1, { name: "Asha S" });          // ok
updateUser(1, { id: 5 });                   // error: id not allowed

async function loadUsers() {
  return [{ id: 1, name: "A" }] as Pick<User, "id" | "name">[];
}
type Loaded = Awaited<ReturnType<typeof loadUsers>>;   // Pick<User,...>[]`, notes: [{ line: 1, text: 'Never leak password in API responses — encode it in the type' }, { line: 2, text: 'Compose utilities: no id, everything optional' }, { line: 4, text: 'User["role"] is an indexed-access type' }, { line: 16, text: 'Derive from real code so types never drift from implementation' }] },
        { t: 'hand', text: '`Omit` aur `Pick` me keys **string literal union** hote hain. `Omit<User, "pasword">` (typo) pe error NAHI aata — Omit keys ko check nahi karta. Ye ek famous gotcha hai.', tone: 'pink' },
        { t: 'quiz', q: 'Which type is best for the body of a PATCH /users/:id request where any field except `id` may be sent?', options: ['`Partial<User>`', '`Partial<Omit<User, "id">>`', '`Pick<User, "id">`', '`Required<User>`'], answer: 1, why: 'Omit removes id (not editable), Partial makes the remaining fields optional.' },
        { t: 'h', text: 'typeof, keyof and indexed access' },
        { t: 'code', lang: 'ts', title: 'type-operators.ts', code: `const defaultSettings = {
  theme: "dark",
  fontSize: 14,
  notifications: true,
};

type Settings = typeof defaultSettings;
// { theme: string; fontSize: number; notifications: boolean }

type SettingKey = keyof Settings;          // "theme" | "fontSize" | "notifications"
type FontSize = Settings["fontSize"];      // number

const colors = ["red", "green", "blue"] as const;
type Color = (typeof colors)[number];      // "red" | "green" | "blue"`, notes: [{ line: 7, text: 'typeof in a TYPE position reads a value\'s type — not the JS typeof' }, { line: 10, text: 'keyof: union of property names' }, { line: 14, text: '[number] indexes a tuple/array to get the union of its elements' }] },
        { t: 'h', text: 'Mapped types' },
        { t: 'p', text: 'A mapped type loops over keys and builds a new object type: `{ [K in Keys]: ... }`. This is literally how `Partial`, `Readonly` and `Pick` are written.' },
        { t: 'code', lang: 'ts', title: 'mapped.ts', code: `type MyPartial<T> = { [K in keyof T]?: T[K] };
type MyReadonly<T> = { readonly [K in keyof T]: T[K] };
type MyPick<T, K extends keyof T> = { [P in K]: T[P] };

// Modifiers: + / - add or remove ? and readonly
type Mutable<T> = { -readonly [K in keyof T]: T[K] };
type Concrete<T> = { [K in keyof T]-?: T[K] };

// Key remapping with "as"
type Getters<T> = {
  [K in keyof T as \`get\${Capitalize<string & K>}\`]: () => T[K];
};
type UserGetters = Getters<Pick<User, "id" | "name">>;
// { getId: () => number; getName: () => string }`, notes: [{ line: 1, text: 'K in keyof T: iterate every key; ? makes it optional' }, { line: 6, text: '-readonly removes the modifier' }, { line: 7, text: '-? removes optionality (this is Required)' }, { line: 11, text: 'as clause renames keys using a template literal type' }] },
        { t: 'h', text: 'Conditional types and infer' },
        { t: 'p', text: 'A conditional type is an `if` at type level: `A extends B ? X : Y`. With `infer` you can *capture* a piece of the matched type.' },
        { t: 'code', lang: 'ts', title: 'conditional.ts', code: `type IsString<T> = T extends string ? true : false;
type A = IsString<"hi">;   // true
type B = IsString<42>;     // false

type ElementOf<T> = T extends (infer U)[] ? U : never;
type E = ElementOf<number[]>;     // number

type MyReturnType<F> = F extends (...args: any[]) => infer R ? R : never;
type R = MyReturnType<() => Promise<string>>;   // Promise<string>

// Distributive: applied to each member of a union
type ToArray<T> = T extends unknown ? T[] : never;
type X = ToArray<string | number>;   // string[] | number[]

type MyExclude<T, U> = T extends U ? never : T;
type Y = MyExclude<"a" | "b" | "c", "a">;   // "b" | "c"`, notes: [{ line: 1, text: 'extends here means "is assignable to"' }, { line: 5, text: 'infer U: "whatever the element type is, call it U"' }, { line: 8, text: 'This is exactly how ReturnType is implemented' }, { line: 12, text: 'With a naked type parameter, a union is split and mapped member by member' }, { line: 15, text: 'Exclude is a distributive conditional returning never to drop members' }] },
        { t: 'callout', kind: 'info', title: 'Distribution', text: 'In `T extends U ? X : Y`, if `T` is a naked type parameter and you pass a union, TS evaluates the condition for each member separately and unions the results. Wrap in a tuple `[T] extends [U]` to switch distribution off.' },
        { t: 'h', text: 'Template literal types' },
        { t: 'code', lang: 'ts', title: 'template-literals.ts', code: `type Method = "get" | "post";
type Resource = "users" | "orders";
type Endpoint = \`\${Method}:/\${Resource}\`;
// "get:/users" | "get:/orders" | "post:/users" | "post:/orders"

type EventName<T extends string> = \`on\${Capitalize<T>}\`;
type ClickEvt = EventName<"click">;   // "onClick"

type CssSize = \`\${number}px\` | \`\${number}rem\`;
const w: CssSize = "12px";
const bad: CssSize = "12em";          // error`, notes: [{ line: 3, text: 'Unions inside templates produce every combination' }, { line: 6, text: 'Intrinsic helpers: Uppercase, Lowercase, Capitalize, Uncapitalize' }, { line: 9, text: 'Pattern types: any number followed by px' }] },
        { t: 'diagram', kind: 'tree', title: 'How the pieces relate', root: { label: 'Type-level toolbox', children: [{ label: 'Query operators', sub: 'typeof, keyof, T[K]', children: [{ label: 'feed into' }] }, { label: 'Mapped types', sub: '{ [K in keyof T]: ... }', children: [{ label: 'Partial' }, { label: 'Readonly' }, { label: 'Pick / Record' }] }, { label: 'Conditional types', sub: 'A extends B ? X : Y + infer', children: [{ label: 'Exclude / Extract' }, { label: 'ReturnType / Parameters' }, { label: 'NonNullable / Awaited' }] }, { label: 'Template literals', sub: '`on${string}`', children: [{ label: 'Capitalize etc.' }] }] } },
        { t: 'callout', kind: 'tip', title: 'When to stop', text: 'Fancy type gymnastics is fun, but unreadable types cost the team more than the bugs they prevent. In app code, stay with utility types and simple generics. Save recursive conditional types for library code.' },
        { t: 'qa', title: 'Interview round', items: [{ q: 'How would you implement `Partial<T>` yourself?', a: '`type MyPartial<T> = { [K in keyof T]?: T[K] }`. A mapped type over the keys of T that adds the optional modifier.' }, { q: 'Difference between `Omit` and `Exclude`?', a: '`Omit<T, K>` removes **properties** from an object type. `Exclude<U, X>` removes **members** from a union type.' }, { q: 'What does `infer` do?', a: 'Inside the `extends` clause of a conditional type, `infer R` declares a type variable that TS fills in from the matched position, letting you extract things like return types, element types or promise payloads.' }, { q: 'How do you get a union type from an array of constants?', a: 'Declare it `as const` and use `(typeof arr)[number]`.' }] },
        { t: 'keypoints', items: ['Derive types instead of repeating them: `Partial`, `Pick`, `Omit`, `Record`, `ReturnType`, `Awaited`.', '`typeof`, `keyof` and `T[K]` turn values and shapes into types.', 'Mapped types `{ [K in keyof T]: ... }` power Partial/Readonly/Pick; `-?` and `-readonly` remove modifiers; `as` remaps keys.', 'Conditional types (`A extends B ? X : Y`) with `infer` extract pieces; they distribute over unions.', 'Template literal types build string unions like `"get:/users"` and event names.'] },
      ],
    },

    // ───────────────────────── 7 ─────────────────────────
    {
      id: 'classes-modules', title: 'Classes, modules & declaration files', minutes: 17, part: 'Part 4 · Real projects',
      summary: 'Access modifiers, abstract classes, parameter properties, ES modules, import type, .d.ts and @types.',
      blocks: [
        { t: 'h', text: 'Classes with types' },
        { t: 'p', text: 'JavaScript classes work as usual. TypeScript adds **field declarations**, **access modifiers**, `readonly`, `abstract`, and `implements`. Under `strictPropertyInitialization`, every field must be assigned in the constructor or have an initialiser.' },
        { t: 'code', lang: 'ts', title: 'account.ts', code: `class BankAccount {
  readonly id: string;
  private balance = 0;
  protected owner: string;
  static count = 0;

  constructor(id: string, owner: string) {
    this.id = id;
    this.owner = owner;
    BankAccount.count++;
  }

  deposit(amount: number): this {
    if (amount <= 0) throw new RangeError("amount must be positive");
    this.balance += amount;
    return this;
  }

  get current(): number {
    return this.balance;
  }
}

const acc = new BankAccount("A1", "Asha");
acc.deposit(500).deposit(250);
console.log(acc.current);      // 750
acc.balance = 1_000_000;       // error: 'balance' is private`, notes: [{ line: 2, text: 'readonly: assignable only in declaration or constructor' }, { line: 3, text: 'private: only inside this class (compile-time check)' }, { line: 4, text: 'protected: this class + subclasses' }, { line: 12, text: 'Returning this enables fluent chaining' }, { line: 19, text: 'Getter exposes read-only access without a setter' }, { line: 27, text: 'Compile error, but private is NOT enforced at runtime' }], output: '750' },
        { t: 'callout', kind: 'warn', title: 'private vs #private', text: 'TS `private` is erased, so at runtime the field is still a normal property that anyone can read. JavaScript\'s `#balance` is truly private (enforced by the engine). Use `#` when you need real encapsulation.' },
        { t: 'table', title: 'Modifier cheat-sheet', head: ['Modifier', 'Accessible from', 'Runtime enforced?'], rows: [['`public` (default)', 'everywhere', 'n/a'], ['`protected`', 'class + subclasses', 'no'], ['`private`', 'class only', 'no'], ['`#field`', 'class only', '**yes**'], ['`readonly`', 'read anywhere, write in constructor', 'no'], ['`static`', 'on the class itself, not instances', 'yes (normal JS)']] },
        { t: 'h3', text: 'Parameter properties, implements, abstract' },
        { t: 'code', lang: 'ts', title: 'oop.ts', code: `interface Logger {
  log(msg: string): void;
}

class ConsoleLogger implements Logger {
  log(msg: string) { console.log(msg); }
}

class Service {
  // parameter property: declares AND assigns the fields
  constructor(private readonly logger: Logger, public name: string) {}

  run() { this.logger.log(\`\${this.name} started\`); }
}

abstract class Shape {
  abstract area(): number;                 // subclasses must implement
  describe() { return \`area = \${this.area().toFixed(1)}\`; }
}

class Circle extends Shape {
  constructor(private r: number) { super(); }
  area() { return Math.PI * this.r ** 2; }
}

const s = new Shape();                     // error: cannot instantiate abstract
console.log(new Circle(2).describe());`, notes: [{ line: 5, text: 'implements: class promises to satisfy the shape (checked, then erased)' }, { line: 11, text: 'private readonly logger in constructor args = field + assignment in one line' }, { line: 17, text: 'abstract members have no body' }, { line: 26, text: 'Abstract classes cannot be new-ed' }], output: 'area = 12.6' },
        { t: 'callout', kind: 'tip', title: 'Dependency injection becomes easy', text: 'Because `Service` depends on the `Logger` *interface*, a test can pass a fake `{ log() {} }`. Structural typing means no class hierarchy is needed. (Parameter properties are non-erasable syntax; skip them if you use Node type stripping.)' },
        { t: 'h', text: 'Modules' },
        { t: 'p', text: 'Any file with a top-level `import` or `export` is a **module** with its own scope. Files without are *scripts* whose declarations leak into the global scope — a classic reason for the error "Cannot redeclare block-scoped variable". Add `export {}` to force module mode.' },
        { t: 'code', lang: 'ts', title: 'modules.ts', code: `// models.ts
export interface Course { id: number; title: string }
export type CourseId = Course["id"];
export const MAX_SEATS = 60;
export default class Enrollment {}

// app.ts
import Enrollment, { MAX_SEATS } from "./models.js";
import type { Course } from "./models.js";
import { type CourseId, MAX_SEATS as LIMIT } from "./models.js";

export type { Course };`, notes: [{ line: 2, text: 'Types are exported like values but vanish after compile' }, { line: 8, text: 'With module NodeNext, relative imports use the emitted .js extension' }, { line: 9, text: 'import type is fully erased — guaranteed no runtime import' }, { line: 10, text: 'Inline type modifier mixes both in one statement' }] },
        { t: 'callout', kind: 'info', title: 'Why import type exists', text: 'Under `verbatimModuleSyntax` (recommended) or `isolatedModules`, tools that compile one file at a time cannot know whether an import is a type or a value. Marking types with `import type` removes the ambiguity and avoids pulling code you only need for typing.' },
        { t: 'h', text: 'Declaration files (.d.ts) and @types' },
        { t: 'p', text: 'A `.d.ts` file contains **only types**, no implementation. It tells TS what a JavaScript library looks like. Libraries written in TS ship their own `.d.ts` (the `types` field in `package.json`). For plain-JS libraries, the community maintains **DefinitelyTyped**, installed as `@types/*`.' },
        { t: 'diagram', kind: 'flow', title: 'How TS finds types for `import x from "lib"`', steps: [{ label: 'lib/package.json', sub: '"types" or "exports" field', tone: 'violet' }, { label: 'Bundled .d.ts?', sub: 'yes: done', tone: 'green' }, { label: 'node_modules/@types/lib', sub: 'DefinitelyTyped', tone: 'cyan' }, { label: 'Not found', sub: 'TS7016 / TS2307 error', tone: 'red' }], edges: ['look for types', 'else', 'else'] },
        { t: 'code', lang: 'ts', title: 'declarations.d.ts', code: `// install: npm i -D @types/node @types/express @types/lodash

// Untyped library — quick stub so the project compiles:
declare module "legacy-chart-lib";

// Tell TS about a non-code import (bundler handles it)
declare module "*.svg" {
  const url: string;
  export default url;
}

// A global injected by a script tag
declare const APP_ENV: "dev" | "prod";

// Augment an existing type (e.g. Express Request)
declare global {
  namespace Express {
    interface Request { userId?: string }
  }
}
export {};`, notes: [{ line: 4, text: 'Shorthand ambient module: everything from it is any' }, { line: 7, text: 'Wildcard modules for images/CSS imports' }, { line: 13, text: 'declare = "this exists at runtime, trust me; do not emit code"' }, { line: 16, text: 'Global augmentation — only works inside a module, hence export {}' }] },
        { t: 'quiz', q: 'You add `import axios from "some-js-lib"` and get TS7016 "Could not find a declaration file". What is the best first step?', options: ['Set strict to false', 'Install `@types/some-js-lib` if it exists, else write a small `declare module`', 'Rename the library import to require()', 'Add // @ts-ignore everywhere'], answer: 1, why: 'Types come from the package itself, from DefinitelyTyped (`@types/...`), or from a local declaration you write.' },
        { t: 'hand', text: 'Yaad rakho: `@types/node`, `@types/express`, `@types/react` ko **devDependencies** me daalo. Runtime pe unki zaroorat nahi, sirf compile time pe chahiye.', tone: 'green' },
        { t: 'h3', text: 'Other things you will see in real repos' },
        { t: 'list', items: ['**Triple-slash directives** (`/// <reference types="vite/client" />`) pull in global type definitions.', '**Project references** and `tsc --build` split big monorepos into incremental pieces.', '**Path aliases** (`"paths": { "@/*": ["src/*"] }`) type-check only; your bundler or runtime must resolve them too.', '**`// @ts-expect-error`** is better than `@ts-ignore`: it errors if the problem later disappears.', '**Decorators**: standard TC39 decorators are supported since TS 5.0; the older `experimentalDecorators` mode is still used by some frameworks (Angular, NestJS in older setups).'] },
        { t: 'qa', title: 'Interview round', items: [{ q: 'Is TS `private` truly private?', a: 'Only at compile time. It is erased, so JS code (or `as any`) can still read the field. For real runtime privacy use ES `#private` fields.' }, { q: 'interface vs abstract class for contracts?', a: 'An interface is purely a type (zero runtime output) and a class can implement many. An abstract class exists at runtime, can hold shared implementation and state, but you can extend only one.' }, { q: 'What is a `.d.ts` file?', a: 'A declaration file containing only type information about JS code: shapes of functions, classes and modules. It emits nothing; it is how TS understands plain-JS libraries.' }, { q: 'What is `import type` for?', a: 'It imports a name solely for type usage and is guaranteed to be removed, which avoids accidental runtime imports and circular dependencies and works with single-file transpilers.' }] },
        { t: 'keypoints', items: ['Class features: `readonly`, `private`, `protected`, `static`, `abstract`, `implements`, parameter properties.', 'TS `private` is compile-time only; `#field` is runtime-private.', 'A file is a module only if it has top-level import/export; use `import type` for type-only imports.', '`.d.ts` files describe JS code; install `@types/*` as devDependencies or write `declare module`.', 'Prefer `@ts-expect-error` over `@ts-ignore`; augment globals with `declare global` inside a module.'] },
      ],
    },

    // ───────────────────────── 8 ─────────────────────────
    {
      id: 'ts-in-practice', title: 'TS in React & Express, errors, interview prep', minutes: 22, part: 'Part 4 · Real projects',
      summary: 'Typing components, hooks, events and Express handlers, validating at the boundary, reading compiler errors, and a full interview round.',
      blocks: [
        { t: 'h', text: 'TypeScript with React' },
        { t: 'p', text: 'Modern React + TS is mostly plain function components with a typed props object. You rarely need `React.FC`; just type the parameter.' },
        { t: 'code', lang: 'tsx', title: 'Button.tsx', code: `import { useState, type ReactNode, type ChangeEvent } from "react";

interface ButtonProps {
  label: string;
  variant?: "primary" | "ghost";
  onClick: (id: number) => void;
  children?: ReactNode;
}

export function Button({ label, variant = "primary", onClick, children }: ButtonProps) {
  return (
    <button className={variant} onClick={() => onClick(1)}>
      {label}{children}
    </button>
  );
}

export function SearchBox() {
  const [query, setQuery] = useState("");                 // string
  const [user, setUser] = useState<{ name: string } | null>(null);

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    setQuery(e.target.value);
  }
  return <input value={query} onChange={handleChange} />;
}`, notes: [{ line: 3, text: 'Props as an interface: the component\'s public contract' }, { line: 5, text: 'Union literal prop = autocomplete + typo safety' }, { line: 10, text: 'Destructure with defaults; no React.FC needed' }, { line: 19, text: 'Inferred from "" => string' }, { line: 20, text: 'Initial null means inference fails, so pass the generic explicitly' }, { line: 22, text: 'Event types are generic over the element: ChangeEvent<HTMLInputElement>' }] },
        { t: 'table', title: 'React typing cheat-sheet', head: ['Need', 'Type'], rows: [['Children', '`ReactNode`'], ['Click handler', '`React.MouseEvent<HTMLButtonElement>`'], ['Input change', '`React.ChangeEvent<HTMLInputElement>`'], ['Form submit', '`React.FormEvent<HTMLFormElement>`'], ['All props of a native element', '`React.ComponentProps<"button">`'], ['Ref to DOM node', '`useRef<HTMLInputElement>(null)`'], ['Reducer actions', 'Discriminated union (`{ type: "add" } | { type: "remove"; id: number }`)'], ['Context value', '`createContext<Ctx | null>(null)` + a hook that throws if null']] },
        { t: 'code', lang: 'tsx', title: 'generic-list.tsx', code: `interface ListProps<T> {
  items: T[];
  render: (item: T) => React.ReactNode;
  keyOf: (item: T) => string | number;
}

export function List<T>({ items, render, keyOf }: ListProps<T>) {
  return <ul>{items.map((it) => <li key={keyOf(it)}>{render(it)}</li>)}</ul>;
}

// <List items={courses} keyOf={c => c.id} render={c => c.title} />   // T inferred = Course`, notes: [{ line: 1, text: 'Generics make reusable components stay type-safe' }, { line: 7, text: 'T inferred from items; render/keyOf callbacks are then fully typed' }] },
        { t: 'h', text: 'TypeScript with Express' },
        { t: 'code', lang: 'ts', title: 'server.ts', code: `import express, { type Request, type Response, type NextFunction } from "express";

interface CreateUserBody { name: string; email: string }
interface UserParams { id: string }
interface UserDto { id: string; name: string; email: string }

const app = express();
app.use(express.json());

app.post(
  "/users",
  (req: Request<{}, UserDto, CreateUserBody>, res: Response<UserDto>) => {
    const { name, email } = req.body;
    res.status(201).json({ id: crypto.randomUUID(), name, email });
  },
);

app.get("/users/:id", (req: Request<UserParams>, res: Response<UserDto | { error: string }>) => {
  res.status(404).json({ error: \`No user \${req.params.id}\` });
});

app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  const message = err instanceof Error ? err.message : "Server error";
  res.status(500).json({ error: message });
});`, notes: [{ line: 11, text: 'Request<Params, ResBody, ReqBody, Query> — generic slots in that order' }, { line: 12, text: 'req.body now typed... but it is NOT validated at runtime!' }, { line: 17, text: 'Typing params gives typed req.params.id' }, { line: 21, text: 'Error handlers have 4 params; err is unknown, so narrow it' }] },
        { t: 'callout', kind: 'warn', title: 'Types do not validate requests', text: '`Request<{}, {}, CreateUserBody>` is a claim. A client can still POST `{"name": 5}`. Validate at the boundary (Zod, Valibot, Joi, class-validator) and **derive the type from the schema** so there is one source of truth.' },
        { t: 'code', lang: 'ts', title: 'zod-boundary.ts', code: `import { z } from "zod";

const CreateUser = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  age: z.number().int().optional(),
});

type CreateUserInput = z.infer<typeof CreateUser>;   // derived, never drifts

app.post("/users", (req, res) => {
  const parsed = CreateUser.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ errors: parsed.error.flatten() });
  }
  const input: CreateUserInput = parsed.data;        // truly validated
  res.status(201).json(input);
});`, notes: [{ line: 9, text: 'z.infer extracts the static type from the runtime schema' }, { line: 12, text: 'safeParse returns a discriminated union: success true/false' }, { line: 16, text: 'After the guard, data is typed AND checked' }] },
        { t: 'diagram', kind: 'seq', title: 'Where types end and runtime begins', actors: ['Browser', 'Express handler', 'Zod schema', 'Database'], messages: [{ from: 0, to: 1, text: 'POST /users {json}' }, { from: 1, to: 2, text: 'safeParse(req.body)' }, { from: 2, to: 1, text: 'success + typed data | error', dashed: true }, { from: 1, to: 3, text: 'insert(validated input)' }, { from: 1, to: 0, text: '201 / 400', dashed: true }] },
        { t: 'hand', text: 'Full-stack tip: types ko frontend aur backend ke beech **share** karo (monorepo ya tRPC / generated OpenAPI client). Ek jagah change, dono jagah compile error — API mismatch ka bug khatam.', tone: 'violet' },
        { t: 'h', text: 'Reading compiler errors without panic' },
        { t: 'p', text: 'TS errors look scary because they are long, but they read **bottom to top**: the last line is usually the root cause, and the lines above show how TS got there.' },
        { t: 'code', lang: 'ts', title: 'long-error.ts', code: `interface Order { id: number; items: { sku: string; qty: number }[] }

const order: Order = {
  id: 1,
  items: [{ sku: "A1", qty: "2" }],
};`, output: `error TS2322: Type '{ sku: string; qty: string; }' is not assignable to type '{ sku: string; qty: number; }'.
  Types of property 'qty' are incompatible.
    Type 'string' is not assignable to type 'number'.`, notes: [{ line: 5, text: 'Read the deepest line first: qty is a string but must be a number' }] },
        { t: 'table', title: 'Errors you will see weekly', head: ['Code', 'Message (short)', 'Usual fix'], rows: [['TS2322', 'Type X is not assignable to type Y', 'Fix the value, or widen the target type'], ['TS2345', 'Argument of type X is not assignable to parameter Y', 'Check the call site vs the function signature'], ['TS2339', 'Property p does not exist on type T', 'Typo? Narrow the union? Extend the interface?'], ['TS2532 / TS18048', 'Object / value is possibly undefined', 'Optional chaining, `??`, or a real check'], ['TS7006', 'Parameter implicitly has an any type', 'Annotate the parameter'], ['TS7053', 'Element implicitly has an any type (string index)', 'Use `keyof`, a Record, or narrow the key'], ['TS2307', 'Cannot find module', 'Install it, install `@types`, fix path/moduleResolution'], ['TS2741', 'Property x is missing in type', 'Add the property or make it optional'], ['TS2554', 'Expected N arguments, but got M', 'Check the signature / overloads']] },
        { t: 'compare', left: { title: 'Silencing the error', tone: 'bad', items: ['`as any` everywhere', '`// @ts-ignore` without a reason', 'Turning `strict` off'], lang: 'ts', code: `const user = (data as any).profile.name;` }, right: { title: 'Fixing the cause', tone: 'good', items: ['Narrow with a guard or schema', '`@ts-expect-error` + comment, only when truly needed', 'Model the real shape'], lang: 'ts', code: `const parsed = Profile.safeParse(data);\nconst name = parsed.success ? parsed.data.name : "Guest";` } },
        { t: 'h3', text: 'Debugging tips' },
        { t: 'list', items: ['Hover in the editor: the tooltip shows the inferred type. Use `type X = typeof value` as a scratchpad.', 'Use `satisfies` / explicit annotations to move the error to the line that is actually wrong.', 'Run `tsc --noEmit --watch` in a terminal for a live error list across files.', 'If an error mentions a huge expanded type, add an intermediate named `type` alias so the message shortens.', 'Stale errors after installing `@types`? Restart the TS server in your editor.'] },
        { t: 'h', text: 'Best practices checklist' },
        { t: 'cards', items: [{ icon: '🔒', title: 'strict: true', text: 'Plus `noUncheckedIndexedAccess` for new projects.' }, { icon: '🚫', title: 'Ban any', text: 'Use `unknown` and narrow. ESLint `no-explicit-any`.' }, { icon: '🧱', title: 'Validate boundaries', text: 'Zod/Valibot at API, env vars, localStorage, JSON.' }, { icon: '🔗', title: 'Derive types', text: 'Use `typeof`, `z.infer`, `ReturnType`, utility types.' }, { icon: '🧩', title: 'Unions over flags', text: 'Discriminated unions for states; exhaustive switch.' }, { icon: '⚡', title: 'tsc in CI', text: '`tsc --noEmit` in pipeline; bundler for output.' }] },
        { t: 'quiz', q: 'Your Express handler declares `req.body: CreateUserBody`. A client sends invalid JSON fields. What protects you?', options: ['TypeScript at runtime', 'The `Request` generic', 'A runtime validator such as Zod', 'Nothing is needed because the types match'], answer: 2, why: 'Types are erased and describe only what you *expect*. External input needs real runtime validation.' },
        { t: 'h', text: 'Interview Q&A round' },
        { t: 'qa', title: 'Top TypeScript interview questions', items: [{ q: 'What is TypeScript and why use it?', a: 'A typed superset of JavaScript that compiles to plain JS. Benefits: catches errors at compile time, better autocomplete and refactoring, self-documenting code, safer large codebases. Cost: build step, learning curve, and types do not exist at runtime.' }, { q: 'What is type erasure?', a: 'The compiler removes all type annotations, interfaces and aliases when emitting JavaScript. As a result there is no runtime type information and no runtime type checking.' }, { q: 'interface vs type?', a: 'Both describe shapes. Interfaces support declaration merging and `extends`; type aliases can also express unions, tuples, mapped and conditional types. Use interface for object contracts, type for the rest; be consistent.' }, { q: 'any vs unknown vs never?', a: '`any` opts out of checking; `unknown` is the safe top type requiring narrowing; `never` is the empty bottom type for impossible values and exhaustive checks.' }, { q: 'What are generics? Give an example.', a: 'Type parameters that let code work over many types while keeping relationships: `function first<T>(a: T[]): T | undefined`. Constraints use `extends`; `keyof` gives safe property access.' }, { q: 'Explain Partial, Pick, Omit, Record.', a: 'Partial makes all properties optional; Pick keeps selected keys; Omit removes selected keys; Record builds an object type from a key union and a value type. All are mapped types.' }, { q: 'How do you narrow a union type?', a: 'Using typeof, instanceof, `in`, equality, truthiness, discriminant properties in switch, user-defined type guards (`x is T`) and assertion functions.' }, { q: 'What does `strict` do?', a: 'Enables a family of checks: noImplicitAny, strictNullChecks, strictFunctionTypes, strictBindCallApply, strictPropertyInitialization, noImplicitThis, useUnknownInCatchVariables and alwaysStrict.' }, { q: 'How do you type data from an API?', a: 'Define an interface or, better, a Zod schema and derive the type with `z.infer`. Parse the response at the boundary; do not just cast with `as`.' }, { q: 'What is the difference between `as` and a type guard?', a: '`as` is an unchecked compile-time claim. A type guard is runtime code the compiler trusts to narrow, so it actually verifies the value.' }, { q: 'What is a declaration file?', a: 'A `.d.ts` file with type-only declarations describing JavaScript code. Libraries ship them or get them from `@types/*`.' }, { q: 'enum vs union of literals?', a: 'Enums emit runtime objects (and are not erasable syntax). String-literal unions are erased, simpler, and JSON-friendly; `as const` objects give both a value and a type.' }, { q: 'Does TS make your code faster?', a: 'No. Output is plain JS with no type overhead, and no speedup either. The gain is correctness and developer productivity.' }] },
        { t: 'callout', kind: 'interview', title: 'Coding-round favourite', text: 'Be ready to implement `MyPick`, `MyOmit`, `MyReadonly`, `MyReturnType`, and a typed `groupBy` or `debounce<T extends (...a: any[]) => void>(fn: T, ms: number)`. If you can write mapped + conditional types on a whiteboard, you stand out for fresher roles.' },
        { t: 'hand', text: 'Last advice: TS seekhne ka best tareeka hai ek chhota JS project lo, usse TS me convert karo, `strict` on rakho, aur har error ko samajh ke fix karo (any se nahi). Ek hafte me confidence aa jaata hai.', tone: 'amber' },
        { t: 'keypoints', items: ['React: type props with an interface, state with `useState<T>`, events with `ChangeEvent<HTMLInputElement>` and friends; no need for `React.FC`.', 'Express: `Request<Params, ResBody, ReqBody, Query>`; types are claims, so validate input with Zod and derive types from schemas.', 'Read errors bottom-up; fix causes with narrowing or better models instead of `any`.', 'Share types between frontend and backend to kill API drift.', 'Know the interview staples: erasure, interface vs type, any/unknown/never, generics, utility types, narrowing, strict flags.'] },
      ],
    },
  ],
};
