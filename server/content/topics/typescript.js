export default {
  id: 'typescript', title: 'TypeScript', icon: 'typescript', color: '#60a5fa', desc: 'JavaScript with types — catch bugs before they ship.', level: 'Intermediate',
  lectures: [
    // ───────────────────────── 1 ─────────────────────────
    {
      id: 'why-typescript', title: 'Why TypeScript & how it compiles', minutes: 22, part: 'Part 1 · Foundations',
      summary: 'What TS really is, what happens to your types at build time, and the tsconfig flags that matter.',
      blocks: [
        { t: 'h', text: 'The problem TypeScript solves' },
        { t: 'p', text: 'JavaScript lets you do almost anything at runtime. That is its charm and its curse. You call `user.nmae` instead of `user.name`, you get `undefined`, and the bug shows up three screens later in production.' },
        { t: 'p', text: '**TypeScript is JavaScript plus a static type checker.** You describe the *shape* of your data, and a tool reads your code **before it runs** and tells you where the shapes do not match. Every valid JavaScript program is also a valid TypeScript program (syntax-wise), so you can adopt it gradually.' },
        { t: 'callout', kind: 'remember', title: 'Three words you will see everywhere', text: 'A **type** is a description of what a value is allowed to be: a number, a piece of text, an object with certain properties. **Static** checking means "checked by reading the code, without running it". The opposite is **dynamic** or **runtime** checking, which happens while the program runs. Plain JavaScript only has the second kind.' },
        { t: 'h3', text: 'The one piece of new syntax you need right now' },
        { t: 'p', text: 'In TypeScript you can write a colon and a type after a name. That is called a **type annotation**. The `type` keyword gives a name to a shape so you can reuse it. The next two lectures cover both properly; for now, just learn to read them.' },
        { t: 'code', lang: 'ts', title: 'reading-annotations.ts', code: `let age: number = 21;
let city: string = "Pune";

// a name for an object shape
type Course = { title: string; seats: number };

// parameter types, then the return type
function describe(course: Course): string {
  return course.title + " (" + course.seats + " seats)";
}`, notes: [{ line: 1, text: 'Read as: age is a number' }, { line: 5, text: 'Any object with a text title and numeric seats' }, { line: 8, text: 'course must be a Course; the function returns a string' }] },
        { t: 'code', lang: 'ts', title: 'bug-caught.ts', code: `type User = { id: number; name: string };

function greet(user: User) {
  return "Hello, " + user.nmae.toUpperCase();
}

greet({ id: 1, name: "Asha" });
greet({ id: "2", name: "Ravi" });`, notes: [{ line: 4, text: 'Typo caught while typing, not at runtime' }, { line: 8, text: 'id must be number — "2" is rejected' }], output: `error TS2339: Property 'nmae' does not exist on type 'User'.
error TS2322: Type 'string' is not assignable to type 'number'.` },
        { t: 'p', text: 'You never ran that code, yet you already know about two bugs. Plain JavaScript would have crashed on the first call (`user.nmae` is `undefined`, and `undefined` has no `toUpperCase`), but only when that line actually executed. A rarely used screen could hide such a crash for months.' },
        { t: 'table', title: 'The same mistake, found at different times', head: ['Mistake', 'Plain JavaScript', 'TypeScript'], rows: [['Typo in a property name', 'Silent `undefined` at runtime', 'Red underline as you type'], ['Passing text where a number is expected', '`"5" + 1` gives `"51"`', 'Rejected before running'], ['Forgetting that a search can find nothing', 'Crash for some users', 'You are forced to handle it'], ['Renaming a property used in 40 files', 'Search and hope', 'Every broken use is listed'], ['Server sends unexpected data', 'Breaks at runtime', '**Still breaks at runtime**']] },
        { t: 'callout', kind: 'info', title: 'The editor benefit', text: 'The same checker runs inside your editor. VS Code uses it for autocomplete, "go to definition", safe rename and hover tooltips. Many developers say this daily help is worth even more than the error messages.' },
        { t: 'analogy', title: 'In real life', text: 'TypeScript is like a **spell-checker**. You type in Word, a red line appears under a wrong spelling, but once the document is printed (runtime) the spell-checker plays no role at all. Same here: TS only helps while you write, and the browser or Node never even knows it existed.' },
        { t: 'h', text: 'Types are erased: the most important idea' },
        { t: 'p', text: 'Browsers and Node do not understand TypeScript. The compiler (`tsc`) does two separate jobs: it **type-checks** your code, and it **emits plain JavaScript** with every type annotation removed. This is called **type erasure**.' },
        { t: 'diagram', kind: 'flow', title: 'The compile pipeline', steps: [{ label: 'app.ts', sub: 'your source', tone: 'cyan' }, { label: 'Parser', sub: 'builds AST', tone: 'violet' }, { label: 'Type checker', sub: 'reports errors', tone: 'pink' }, { label: 'Emitter', sub: 'strips types, downlevels', tone: 'amber' }, { label: 'app.js + .d.ts + .map', sub: 'what actually runs', tone: 'green' }], edges: ['tokens + tree', 'typed AST', 'erase types', 'write files'] },
        { t: 'hand', text: 'Picture two workers who share one input file but not each other\'s results. One reads your types and **complains**. The other **deletes** the types and writes JavaScript. The browser only ever meets the second one\'s output, so it never knows types existed.' },
        { t: 'table', title: 'The words in that diagram', head: ['Term', 'Plain meaning'], rows: [['**Parser**', 'Reads your text and turns it into a structured tree'], ['**AST** (abstract syntax tree)', 'That tree: "a function, with these parameters, with this body"'], ['**Type checker**', 'Walks the tree and verifies that types match'], ['**Emit**', 'Write output files'], ['**Downlevel**', 'Rewrite newer JavaScript syntax into older syntax'], ['`.d.ts` file', 'Types only, so other projects can type-check against your code'], ['`.map` file (source map)', 'Links the output back to your `.ts` lines for debugging']] },
        { t: 'callout', kind: 'warn', title: 'Type errors do not stop the output', text: 'Checking and emitting are independent. By default `tsc` writes the `.js` files **even when it reports errors**. If you want a failed check to produce no output, set `noEmitOnError: true`. In a pipeline, the non-zero exit code of `tsc` is what should stop the release.' },
        { t: 'p', text: 'One more word before the next box. Writing `value as SomeType` is a **type assertion**: you tell the compiler "treat this value as that type, I know better". It converts nothing and checks nothing at runtime.' },
        { t: 'callout', kind: 'remember', title: 'Erasure has consequences', text: 'Types do not exist at runtime. You cannot write `if (x instanceof User)` when `User` is only a type (such as an `interface`, a named object shape), you cannot loop over a type, and you cannot validate an API response just by annotating it. If data comes from outside (network, files, user input), TS trusts *you* — it cannot check it.' },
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
        { t: 'hand', text: 'So a type is a promise **you** make while writing, not a guard that stands at the door while the program runs. Data from a server, a form or a file can still be anything. Where it comes from outside, check it with real code.' },
        { t: 'quiz', q: 'You annotate `const data = (await res.json()) as Product[]`. The server actually returns an object, not an array. What happens?', options: ['tsc throws a compile error', 'Nothing at compile time; it breaks later at runtime', 'TS converts the object to an array', 'The program refuses to start'], answer: 1, why: '`as` is a promise from you to the compiler. It does no runtime checking, because types are erased. Check outside data with real code, for example a validation library such as Zod (shown in a later lecture).' },
        { t: 'diagram', kind: 'layers', title: 'What exists at each stage', layers: [
      { label: 'Your editor', sub: 'types give autocomplete and red underlines', tone: 'violet' },
      { label: 'tsc (type check)', sub: 'reads types and reports mismatches', tone: 'cyan' },
      { label: 'Emitted JavaScript', sub: 'all type syntax removed', tone: 'amber' },
      { label: 'Node or the browser', sub: 'runs plain JavaScript and knows nothing about your types', tone: 'green' },
    ] },
        { t: 'h', text: 'Installing and running it' },
        { t: 'steps', items: [{ title: 'Install Node.js', text: 'The TypeScript tools run on Node, and installing Node also gives you `npm` and `npx` (the tools that install and run packages).' }, { title: 'Make a project and install TypeScript', text: '`npm init -y` then `npm i -D typescript`. `-D` marks it as a development tool. Keeping it per project means the whole team uses the same version. Also run `npm pkg set type=module`, so Node and TypeScript treat your files as modern modules.' }, { title: 'Create the config', text: '`npx tsc --init` generates a `tsconfig.json`, the settings file for the compiler.' }, { title: 'Write a file', text: 'Create `hello.ts` next to the config.' }, { title: 'Check and build', text: '`npx tsc` checks every file in the project and writes the `.js` files. `npx tsc --noEmit` only checks and writes nothing.' }, { title: 'Run the result', text: '`node hello.js`. Node runs the JavaScript, which has no trace of your types.' }] },
        { t: 'code', lang: 'ts', title: 'hello.ts', code: `const learner: string = "Meera";
const day: number = 1;

console.log("Day " + day + ": hello, " + learner);

export {};`, notes: [{ line: 1, text: 'Annotation, erased in the output' }, { line: 6, text: 'Marks the file as its own module (see the modules lecture)' }], output: 'Day 1: hello, Meera' },
        { t: 'callout', kind: 'mistake', title: 'tsc hello.ts inside a project', text: 'Naming a file (`npx tsc hello.ts`) makes `tsc` ignore your `tsconfig.json`. Since TypeScript 6.0 it is an error to do that in a folder that has a config. Run plain `npx tsc` instead.' },
        { t: 'h3', text: 'Four ways TypeScript code gets run' },
        { t: 'table', title: 'Who strips the types, who checks them', head: ['Tool', 'What it does', 'Type-checks?'], rows: [['`tsc`', 'Checks, and emits `.js`', '**Yes**'], ['Bundler (Vite, esbuild)', 'Combines files for the browser, stripping types', 'No'], ['`tsx file.ts`', 'Runs a `.ts` file directly in development', 'No'], ['`node file.ts`', 'Node itself strips the types and runs', 'No']] },
        { t: 'hand', text: 'Heads up: tools such as Vite, esbuild, SWC and Babel only **strip** types. They do not type-check. So you must run `tsc --noEmit` separately, otherwise type errors slip through silently!' },
        { t: 'callout', kind: 'info', title: 'Running TS directly in Node', text: 'Node 22.18+ and 23.6+ run `.ts` files with no flag by stripping the types, and the feature is marked stable from Node 24.12 and 25.2. It only accepts **erasable** syntax, meaning syntax that can be deleted without writing new code. `enum`, `namespace` with values and constructor parameter properties (all covered later) are not erasable. The `erasableSyntaxOnly` option makes `tsc` flag them. Node ignores `tsconfig.json` and does not check types.' },
        { t: 'callout', kind: 'info', title: 'TypeScript 6 and 7', text: 'TypeScript **7.0** (July 2026) is the compiler rewritten in the Go language. It is typically around 8 to 12 times faster on large projects, and the language you write is the same. 6.0 and 7.0 changed several defaults: `strict` is now on, and `types` is empty, so you list global type packages such as `node` yourself. Old tutorials may show options that are now errors (`target: "es5"`, `baseUrl`, `moduleResolution: "node"`). Version 7.0 has no programming interface for other tools yet, so some projects (for example those using typescript-eslint) keep 6.0 installed alongside it.' },
        { t: 'h', text: 'tsconfig.json: the flags that matter' },
        { t: 'p', text: 'Two ideas first. A **module system** is the rule for how files `import` each other. **Module resolution** is how an import path such as `"./user.js"` is turned into a real file. The right settings depend on who runs your code: Node itself, or a bundler.' },
        { t: 'codetabs', tabs: [{ label: 'Node project', lang: 'json', code: `{
  "compilerOptions": {
    "target": "es2024",
    "module": "nodenext",
    "lib": ["es2024"],
    "types": ["node"],
    "rootDir": "src",
    "outDir": "dist",
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "verbatimModuleSyntax": true,
    "skipLibCheck": true,
    "sourceMap": true
  },
  "include": ["src"]
}`, notes: [{ line: 3, text: 'Which JavaScript version to emit' }, { line: 4, text: 'Follow Node rules for both ESM and CommonJS' }, { line: 5, text: 'Which built-in APIs exist (no DOM on a server)' }, { line: 6, text: 'Load Node globals; needs npm i -D @types/node' }, { line: 7, text: 'Source folder in, outDir folder out' }, { line: 11, text: 'Type-only imports must say "import type"' }] }, { label: 'Browser app (bundler)', lang: 'json', code: `{
  "compilerOptions": {
    "target": "es2022",
    "module": "esnext",
    "moduleResolution": "bundler",
    "lib": ["es2022", "dom", "dom.iterable"],
    "jsx": "react-jsx",
    "noEmit": true,
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "skipLibCheck": true
  },
  "include": ["src"]
}`, notes: [{ line: 5, text: 'Resolve imports the way Vite and friends do' }, { line: 6, text: 'dom gives you document, window, fetch' }, { line: 7, text: 'Needed for React .tsx files' }, { line: 8, text: 'The bundler writes the output; tsc only checks' }] }] },
        { t: 'quiz', q: '`node app.ts` runs without complaint, yet your editor shows a type error in that file. Why is that possible?', options: ['The editor is always wrong', 'Node fixes type errors automatically', 'Type errors only apply to `.js` files', 'Running the file only strips the types, it does not check them'], answer: 3, why: 'Stripping types and checking types are separate jobs. Run `tsc --noEmit` to do the checking.' },
        { t: 'callout', kind: 'warn', title: 'Node projects: set the module type', text: 'With `module: "nodenext"`, the `type` field in `package.json` decides what kind of module a `.ts` file is. Set `"type": "module"`. Without it, `verbatimModuleSyntax` rejects your `import` and `export` lines with error TS1295.' },
        { t: 'list', items: ['`skipLibCheck` skips checking the `.d.ts` files inside installed packages: faster, and fewer errors you cannot fix.', '`noUncheckedIndexedAccess` makes `arr[i]` have the type "item **or** `undefined`". It is not part of `strict`, so turn it on yourself.', '`include` lists the folders that belong to the project.', 'Library authors also set `declaration: true` to emit `.d.ts` files.'] },
        { t: 'h3', text: 'What `strict: true` really switches on' },
        { t: 'p', text: '`strict` is one switch that turns on several smaller checks. You do not need to understand every row today. Terms such as `any`, `unknown` and `this` are explained in the next lectures.' },
        { t: 'table', title: 'The strict family', head: ['Flag', 'What it stops'], rows: [['`noImplicitAny`', 'A parameter silently going unchecked because it has no type'], ['`strictNullChecks`', '`null` and `undefined` sneaking into every type. **The most valuable one.**'], ['`strictFunctionTypes`', 'Using a function where it could receive an argument it cannot handle'], ['`strictBindCallApply`', 'Wrong arguments to `.bind`, `.call`, `.apply`'], ['`strictPropertyInitialization`', 'Class fields that are never given a value'], ['`noImplicitThis`', '`this` with an unknown type'], ['`useUnknownInCatchVariables`', 'Using a caught error without checking what it is'], ['`strictBuiltinIteratorReturn`', 'Treating the end value of built-in iterators as anything'], ['`alwaysStrict`', 'Non-strict JavaScript mode (cannot be turned off now)']] },
        { t: 'callout', kind: 'tip', title: 'Always start strict', text: 'On a new project turn `strict` on from day one. Moving an old JavaScript codebase? The lecture on errors and migration shows how to do it one file at a time. Turning strict on later is painful; starting with it is free.' },
        { t: 'compare', left: { title: 'Without strictNullChecks', tone: 'bad', items: ['`null` fits into every type', '`users.find(...)` looks like it always returns a User', 'Billion-dollar-mistake errors reach production'], lang: 'ts', code: `const u = users.find(x => x.id === 1);\nu.name; // no complaint` }, right: { title: 'With strictNullChecks', tone: 'good', items: ['`find` returns `User | undefined`', 'You must handle the missing case', 'Crashes become compile errors'], lang: 'ts', code: `const u = users.find(x => x.id === 1);\nu.name; // error: possibly undefined\nu?.name; // ok` } },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Write `price.ts` with `function total(price: number, qty: number) { return price * qty; }` and add `console.log(total("10", 2));`. Put it in the project you set up above and run `npx tsc --noEmit` (no file name). Correct result: one error on the first argument. Then run the file with a recent Node (`node price.ts`): it prints `20`, because Node strips the types without checking them.' },
        { t: 'qa', title: 'Interview check', items: [{ q: 'What does TypeScript add to JavaScript?', a: 'A static type system that is checked before the code runs, which also powers better autocomplete and refactoring. The output is ordinary JavaScript.' }, { q: 'Do TypeScript types protect you at runtime?', a: 'No. Types are removed from the output. Data that arrives from outside, such as an API response, must be validated with real code.' }, { q: 'What is the benefit of `strict: true`?', a: 'It turns on a family of checks, most importantly strict null checks, so possibly missing values must be handled before use.' }] },
        { t: 'callout', kind: 'interview', title: 'Often asked', text: 'Is TypeScript compiled or interpreted? What does the TS compiler output? Answer: it is *transpiled* to JavaScript; types are erased, so there is zero runtime cost and zero runtime type safety.' },
        { t: 'keypoints', items: ['TypeScript = JavaScript + a static type checker; it adds no runtime behaviour.', '`tsc` type-checks and emits JS; types are erased, so they cannot validate runtime data.', 'Bundlers/Node-strip tools only remove types; run `tsc --noEmit` to actually check.', '`strict: true` is the non-negotiable baseline; `strictNullChecks` gives the biggest win.', 'Know `target`, `module`, `moduleResolution`, `lib`, `types`, `outDir`, `skipLibCheck` in tsconfig.', '`tsc` still writes JavaScript when there are type errors, unless `noEmitOnError` is set.'] },
      ],
    },

    // ───────────────────────── 2 ─────────────────────────
    {
      id: 'basic-types', title: 'Basic types, inference & unions', minutes: 28, part: 'Part 1 · Foundations',
      summary: 'Primitives, inference, unions, literals, tuples, enums and the special types any, unknown, never.',
      blocks: [
        { t: 'h', text: 'The primitives' },
        { t: 'p', text: 'TypeScript mirrors JavaScript\'s primitives with lowercase names: `string`, `number`, `boolean`, `bigint`, `symbol`, `null`, `undefined`. There is **one** `number` type for ints and floats alike.' },
        { t: 'callout', kind: 'mistake', title: 'String vs string', text: 'Never write `String`, `Number`, `Boolean` or `Object` (capitalised) as types. Those are the wrapper objects. Always use the lowercase primitives, and `object` or a specific shape instead of `Object`.' },
        { t: 'code', lang: 'ts', title: 'primitives.ts', code: `let fullName: string = "Asha Rao";
let marks: number = 91.5;
let passed: boolean = true;
let big: bigint = 9007199254740993n;
let key: symbol = Symbol("id");
let nothing: null = null;
let notYet: undefined = undefined;

marks = "ninety";   // error: string is not a number
passed = 1;         // error: number is not a boolean`, notes: [{ line: 2, text: 'Integers and decimals are both number' }, { line: 4, text: 'bigint literals end in n (needs target ES2020+)' }, { line: 9, text: 'A variable keeps its type for life' }] },
        { t: 'h', text: 'Annotation vs inference' },
        { t: 'p', text: 'You do not need to annotate everything. TS **infers** types from initial values and return statements. Write annotations where inference cannot see: function parameters, public API boundaries, and empty starting values.' },
        { t: 'code', lang: 'ts', title: 'inference.ts', code: `let city = "Pune";            // string
const maxRetries = 3;         // type is 3
let scores = [88, 92, 79];    // number[]

function area(w: number, h: number) {
  return w * h;               // return type: number
}

city = 42;                    // error
function double(n) {          // error: n is implicitly any
  return n * 2;
}`, notes: [{ line: 1, text: 'let can change, so TS picks the general type string' }, { line: 2, text: 'const cannot change, so TS keeps the exact value' }, { line: 5, text: 'Parameters are NOT inferred from the body: annotate them' }, { line: 9, text: 'number is not assignable to string' }, { line: 10, text: 'No annotation and nothing to infer from' }] },
        { t: 'p', text: 'Going from the exact value `"Pune"` to the general type `string` is called **widening**. A type that allows only one exact value, such as `3` or `"Pune"`, is called a **literal type**.' },
        { t: 'hand', text: 'Why does `const` get the exact type? Because it can never change, so "this is exactly `3`" is safe to say. A `let` may be reassigned, so TypeScript allows for any number. The type answers "what could this hold **later**?", not just "what is in it now?".' },
        { t: 'table', title: 'What TypeScript infers', head: ['You write', 'Inferred type', 'Why'], rows: [['`let a = "hi"`', '`string`', '`let` may be reassigned'], ['`const b = "hi"`', '`"hi"`', 'Can never be anything else'], ['`const c = { role: "admin" }`', '`{ role: string }`', 'Properties can still be reassigned'], ['`const d = [1, "a"]`', '`(string | number)[]`', 'An array holding either kind'], ['`let e = null`', 'starts open, settles on assignment', 'Annotate it: `let e: User | null`']] },
        { t: 'callout', kind: 'warn', title: 'Empty arrays', text: '`const ids = []` starts as an "evolving" array: TypeScript watches what you `push` and builds the type from that. It is easy to get a type you did not mean, so write `const ids: number[] = []`.' },
        { t: 'hand', text: 'Rule of thumb: **annotate inputs, infer outputs** for small local functions. For exported functions, writing the return type too gives clearer errors and faster compiles. And hover over any name in your editor to see what was inferred.' },
        { t: 'h', text: 'Object types and type aliases' },
        { t: 'p', text: 'To describe an object, list its properties and their types inside braces. Writing that inline gets repetitive, so you can give it a name with `type`. Such a name is called a **type alias**. A `?` after a property name means the property may be missing.' },
        { t: 'code', lang: 'ts', title: 'object-types.ts', code: `// inline object type
function label(p: { name: string; price: number }) {
  return p.name + ": " + p.price;
}

// the same idea with a name
type Student = {
  name: string;
  rollNo: number;
  email?: string;
};

const s: Student = { name: "Ravi", rollNo: 12 };
s.email.length;                       // error: possibly undefined
const t: Student = { name: "Isha" };  // error: rollNo is missing`, notes: [{ line: 2, text: 'Fine for a one-off shape' }, { line: 7, text: 'Reusable name; it creates no JavaScript' }, { line: 10, text: 'Optional: its type is string or undefined' }, { line: 14, text: 'You must check before using it' }] },
        { t: 'h', text: 'Union types and literal types' },
        { t: 'p', text: 'A **union** `A | B` means "one of these". Combine it with literal types and you can describe a closed set of choices. This is the foundation of most TypeScript design.' },
        { t: 'code', lang: 'ts', title: 'unions.ts', code: `type HttpMethod = "GET" | "POST" | "PUT" | "DELETE";
type Id = number | string;

function request(url: string, method: HttpMethod = "GET") {
  console.log(method, url);
}
request("/users", "POST");
request("/users", "post");     // error: not in the union

function formatId(id: Id) {
  return id.toUpperCase();     // error: number has no toUpperCase
}

function formatSafe(id: Id) {
  if (typeof id === "string") {
    return id.toUpperCase();   // id is string here
  }
  return id.toFixed(0);        // id is number here
}`, notes: [{ line: 1, text: 'Exactly these four strings, nothing else' }, { line: 8, text: 'Typos in "magic strings" now fail while you type' }, { line: 11, text: 'On a union you may only use what ALL members share' }, { line: 15, text: 'Checking the type is called narrowing (lecture 4)' }] },
        { t: 'diagram', kind: 'cells', title: 'A union is a set of allowed values', rows: [{ label: 'string', cells: ['""', '"a"', '"GET"', '...'] }, { label: 'HttpMethod', cells: ['"GET"', '"POST"', '"PUT"', '"DELETE"'] }, { label: 'boolean', cells: ['true', 'false'] }], caption: 'A type is the set of values it allows. A union adds sets together; a literal is a set with one value.' },
        { t: 'callout', kind: 'mistake', title: 'The literal that got widened', text: '`const req = { method: "GET" }` infers `method: string`, so passing `req.method` to a function expecting `HttpMethod` fails. Fix it with `const req = { method: "GET" } as const`, or annotate the object.' },
        { t: 'quiz', q: '`let status: "draft" | "sent";` Which assignment is rejected?', options: ['`status = "deleted";`', '`status = "draft";`', '`status = "sent";`', 'None, any string is fine'], answer: 0, why: 'A union of literal types is a closed list. Only those exact strings are allowed, so typos are caught too.' },
        { t: 'h', text: 'Arrays, tuples and enums' },
        { t: 'code', lang: 'ts', title: 'collections.ts', code: `const names: string[] = ["Asha", "Ravi"];
const matrix: number[][] = [[1, 2], [3, 4]];
const readonlyIds: readonly number[] = [1, 2, 3];
// readonlyIds.push(4);  // error: push does not exist

// Tuple: fixed length, position-specific types
const point: [number, number] = [10, 20];
const response: [status: number, body: string] = [200, "ok"];

const [status, body] = response;   // destructuring keeps types`, notes: [{ line: 3, text: 'readonly arrays block mutation methods' }, { line: 7, text: 'Tuples: exact length and per-index types' }, { line: 8, text: 'Labels are for documentation/tooling only' }] },
        { t: 'p', text: 'You can also write an array type as `Array<string>`. It means exactly the same as `string[]`. The angle brackets fill in a "type slot"; you will learn to create your own in the Generics lecture.' },
        { t: 'table', title: 'Array or tuple?', head: ['', 'Array `number[]`', 'Tuple `[string, number]`'], rows: [['Length', 'Any', 'Fixed'], ['Types', 'Same type for every item', 'A type per position'], ['Example', 'A list of marks', 'A `[name, age]` pair'], ['`Object.entries` gives', 'an array of tuples', 'each item is `[key, value]`']] },
        { t: 'callout', kind: 'info', title: 'Where tuples show up', text: 'A function can return two things as a tuple, and the caller destructures them. If you go on to learn React, its `useState` works exactly this way.' },
        { t: 'h3', text: 'Enums vs union of literals' },
        { t: 'p', text: 'An **enum** is a named set of constants. Unlike almost everything else in TypeScript it **generates real JavaScript** (an object). The two lighter alternatives are a union of string literals, and a plain object marked `as const` (which tells TypeScript to keep the exact values and make them read-only).' },
        { t: 'code', lang: 'ts', title: 'numeric-enum.ts', code: `enum Level { Easy, Medium, Hard }   // 0, 1, 2

console.log(Level.Medium);          // 1
console.log(Level[1]);              // "Medium"
console.log(Object.keys(Level).length);  // 6, not 3`, notes: [{ line: 1, text: 'Without values, members are numbered from 0' }, { line: 4, text: 'Numeric enums also map number back to name' }, { line: 5, text: 'So the object holds both directions: a classic surprise' }], output: `1
Medium
6` },
        { t: 'codetabs', tabs: [{ label: 'enum', lang: 'ts', code: `enum Role { Admin = "ADMIN", User = "USER" }\n\nfunction canDelete(r: Role) {\n  return r === Role.Admin;\n}\ncanDelete(Role.Admin);\n// canDelete("ADMIN"); // error: plain string is not Role` }, { label: 'union literal', lang: 'ts', code: `type Role = "ADMIN" | "USER";\n\nfunction canDelete(r: Role) {\n  return r === "ADMIN";\n}\ncanDelete("ADMIN"); // fine, zero runtime output` }, { label: 'as const object', lang: 'ts', code: `const Role = { Admin: "ADMIN", User: "USER" } as const;\n// "the type of any value inside Role": "ADMIN" | "USER"\ntype Role = (typeof Role)[keyof typeof Role];\n\n// You get BOTH: a runtime object to iterate and a type\nObject.values(Role); // ["ADMIN", "USER"]` }] },
        { t: 'p', text: 'Do not worry about decoding `(typeof Role)[keyof typeof Role]` yet. The Utility types lecture breaks `typeof` and `keyof` down piece by piece.' },
        { t: 'analogy', title: 'Labelled jars', text: 'A type is the label on a kitchen jar. `string` says only text goes in. A union says "rice or wheat". `unknown` is an unlabelled jar: you must look inside before cooking. `any` is a jar you promised never to check.' },
        { t: 'table', title: 'Three look-alikes that confuse people', head: ['Type', 'Accepts', 'Use it?'], rows: [
      ['`object`', 'Anything that is not a primitive: objects, arrays, functions', 'Sometimes, as a generic constraint'],
      ['`{}`', 'Any value except `null` and `undefined`, even `42` and `"a"`', 'Rarely. It does not mean "empty object"'],
      ['`Object`', 'Almost the same as `{}`', 'No. Avoid it'],
      ['`Record<string, unknown>`', 'An object whose property values you must check', 'Yes, for "some object, contents unknown"'],
    ] },
        { t: 'h', text: 'any, unknown, never: the special three' },
        { t: 'diagram', kind: 'layers', title: 'From widest to narrowest', layers: [{ label: 'unknown', sub: 'any value at all', tone: 'violet' }, { label: 'string, number, objects', sub: 'ordinary types', tone: 'cyan' }, { label: '"GET", 42, true', sub: 'one exact value', tone: 'green' }, { label: 'never', sub: 'no value at all', tone: 'gray' }], caption: 'A value of a lower type fits into a higher one, not the other way round. any ignores this ladder completely.' },
        { t: 'table', title: 'any vs unknown vs never', head: ['Type', 'Meaning', 'Can you use it?', 'When'], rows: [['`any`', 'Opt out of type checking', 'Anything, no errors', 'Gradual migration, last resort. It **spreads** like a virus.'], ['`unknown`', 'A value I know nothing about', 'Only after narrowing', 'Safe replacement for `any`: JSON, `catch`, external data'], ['`never`', 'A value that cannot exist', 'Nothing can be assigned to it', 'Functions that throw/loop forever, exhaustive checks'], ['`void`', 'No useful return value', 'Do not use the result', 'Functions that return nothing']] },
        { t: 'code', lang: 'ts', title: 'unknown-vs-any.ts', code: `const loose: any = "hello";
loose.toFixed(2);           // no error, crashes at runtime
const total: number = loose;   // no error either

const data: unknown = JSON.parse('{"age": 21}');
data.age;                   // error: data is unknown

if (typeof data === "object" && data !== null && "age" in data) {
  if (typeof data.age === "number") {
    console.log(data.age + 1);   // data.age is number
  }
}

function fail(msg: string): never {
  throw new Error(msg);
}`, notes: [{ line: 2, text: 'any switches checking off completely' }, { line: 3, text: 'And the lie spreads to a "number"' }, { line: 6, text: 'unknown forces you to check before touching' }, { line: 8, text: 'Step by step: an object, not null, has the key' }, { line: 14, text: 'never: this function never returns normally' }] },
        { t: 'callout', kind: 'warn', title: 'any is contagious', text: 'One `any` value flows through assignments and silently turns checking off for everything it touches. `JSON.parse` and `res.json()` return `any`, so store the result as `unknown` and check it. A **linter** (a tool that flags risky code patterns) can ban hand-written `any` with the rule `no-explicit-any`.' },
        { t: 'code', lang: 'ts', title: 'void.ts', code: `function logIt(msg: string): void {
  console.log(msg);
}

const result = logIt("saved");
result.toString();   // error: void has nothing to use`, notes: [{ line: 1, text: 'void: callers should ignore what comes back' }, { line: 6, text: 'There is no useful value here' }] },
        { t: 'quiz', q: 'Which is the safest type for the value caught in `catch (e)` or returned by an unknown API?', options: ['any', 'unknown', 'object', 'never'], answer: 1, why: '`unknown` accepts everything but forces you to narrow before use. `any` just switches the checker off.' },
        { t: 'h3', text: 'as const, assertions and the DOM' },
        { t: 'code', lang: 'ts', title: 'as-const.ts', code: `const config = { env: "prod", retries: 3 };
// { env: string; retries: number }

const frozen = { env: "prod", retries: 3 } as const;
// { readonly env: "prod"; readonly retries: 3 }

frozen.retries = 5;     // error: read-only property`, notes: [{ line: 1, text: 'Normal inference widens the values' }, { line: 4, text: 'Keep exact values and forbid reassignment' }, { line: 7, text: 'Compile-time only: nothing is frozen at runtime' }] },
        { t: 'h3', text: 'Typing DOM code' },
        { t: 'p', text: 'TypeScript knows the browser APIs. `getElementById` returns `HTMLElement | null` because the element may not exist, and a plain `HTMLElement` has no `.value`. Either check what you got, or assert it.' },
        { t: 'code', lang: 'ts', title: 'dom.ts', code: `const el = document.getElementById("email");  // HTMLElement | null
el.focus();                       // error: possibly null

// Option 1: a real check (safe)
if (el instanceof HTMLInputElement) {
  console.log(el.value);
}

// Option 2: assertions (you take the risk)
const input = el as HTMLInputElement;
const sure = el!;                 // "this is not null"

// ?. and ?? work as in JavaScript
const len = el?.textContent?.length ?? 0;

// querySelector with a tag name is already specific
const form = document.querySelector("form"); // HTMLFormElement | null`, notes: [{ line: 2, text: 'The null case must be handled first' }, { line: 5, text: 'Checks at runtime, so TS can trust it' }, { line: 10, text: 'Allowed only between related types' }, { line: 11, text: 'Non-null assertion: crashes later if wrong' }, { line: 17, text: 'The tag name picks the element type' }] },
        { t: 'hand', text: 'Careful: `as` and `!` do nothing at runtime. The more you use them, the less TypeScript helps you. Try narrowing first, and reach for an assertion only as a last resort.' },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Write `describe(value: string | number | boolean)` that returns a different sentence for each kind. Correct result: no `any`, no assertions, hovering `value` inside each branch shows a single type, and `describe(null)` is a compile error under `strict`.' },
        { t: 'qa', title: 'Quick interview round', items: [{ q: 'Difference between `any` and `unknown`?', a: '`any` disables type checking; you can do anything with it. `unknown` is the type-safe counterpart: you can assign anything to it but must narrow it (typeof, instanceof, a guard) before using it.' }, { q: 'When do you get `never`?', a: 'For functions that never return (throw/infinite loop), for impossible combinations like `string & number` (`&` is covered in the next lecture), and for the leftover type after you have narrowed every union member, which is used for exhaustiveness checks.' }, { q: 'Are enums a good idea?', a: 'They emit runtime code, numeric enums add reverse mappings, and before TypeScript 5.0 any number was accepted. String-literal unions or `as const` objects are lighter and erasable, so many teams prefer them. Plain string enums are still fine and common.' }] },
        { t: 'keypoints', items: ['Use lowercase primitives; avoid `String`, `Object`.', 'Annotate function parameters and public boundaries; let inference do local work.', '`const` infers literal types, `let` widens; `as const` keeps exact values in whole objects.', 'Union + literal types model closed sets better than enums in most cases.', '`unknown` over `any`; `never` marks impossible values; `void` = no result.'] },
      ],
    },

    // ───────────────────────── 3 ─────────────────────────
    {
      id: 'objects-functions', title: 'Objects, interfaces & functions', minutes: 27, part: 'Part 2 · Shaping data',
      summary: 'interface vs type, optional and readonly, index signatures, function types, async functions, overloads and this.',
      blocks: [
        { t: 'h', text: 'Object types: structural typing' },
        { t: 'p', text: 'TypeScript is **structurally typed**: what matters is the *shape* of a value, not what it was declared as. If an object has the required properties with the right types, it fits. This is also called "duck typing, checked at compile time".' },
        { t: 'analogy', title: 'In real life', text: 'At the airport, security only checks that you have a valid ID and a ticket. They don\'t ask which company you work for. TypeScript works the same way: anything with `{ name, email }` can be a `User`.' },
        { t: 'p', text: 'An `interface` is a second way to name an object shape. Read it like a `type` alias without the `=`.' },
        { t: 'code', lang: 'ts', title: 'structural.ts', code: `interface Point {
  x: number;
  y: number;
}

function distance(p: Point) {
  return Math.hypot(p.x, p.y);
}

const spot = { x: 3, y: 4, label: "gate" };
distance(spot);                    // fine: extra property allowed

distance({ x: 3, y: 4, label: "g" });  // error: excess property`, notes: [{ line: 1, text: 'Same job as type Point = { ... }' }, { line: 11, text: 'It has x and y, so it is a valid Point' }, { line: 13, text: 'Object written in place: unknown keys are rejected' }] },
        { t: 'hand', text: 'TypeScript asks "does it have what I need?", not "what is it called?". Extra properties are normally harmless. The exception is an object written **on the spot**: there an unknown key is most likely your typo, so it is flagged.' },
        { t: 'p', text: 'Why the two different answers? When you write an object **directly** where a type is expected (a *fresh* object literal), an unknown key is almost certainly a typo, so TypeScript runs an **excess property check**. A value already stored in a variable may be used elsewhere with those extra fields, so it is allowed.' },
        { t: 'diagram', kind: 'cells', title: 'Structural typing: only the shape is compared', rows: [
      { label: 'Required: Point', cells: ['x: number', 'y: number'] },
      { label: 'Given: pin', cells: ['x: number', 'y: number', 'label: string'], highlight: [0, 1] },
    ] },
        { t: 'h3', text: 'When the same shape is a problem: branded types' },
    { t: 'p', text: 'Structural typing has a blind spot. A user id and an order id are both strings, so TypeScript happily lets you pass one where the other belongs. A **branded type** adds an imaginary property to tell them apart. It exists only for the checker.' },
    { t: 'code', lang: 'ts', title: 'branded.ts', code: `type UserId = string & { readonly __brand: 'UserId' };
type OrderId = string & { readonly __brand: 'OrderId' };

const toUserId = (raw: string) => raw as UserId;
const toOrderId = (raw: string) => raw as OrderId;

function loadUser(id: UserId) { return 'user ' + id; }

const uid = toUserId('u-1');
const oid = toOrderId('o-9');

loadUser(uid);         // fine
loadUser(oid);         // error: OrderId is not a UserId
loadUser('u-2');       // error: a plain string is not a UserId`, notes: [
      { line: 1, text: 'A string plus a label that no real value has' },
      { line: 4, text: 'One small door where a plain string becomes a UserId. Validate here' },
      { line: 13, text: 'The mix-up is now caught, with no runtime cost' },
    ] },
        { t: 'h', text: 'interface vs type alias' },
        { t: 'p', text: 'Both describe object shapes and 90% of the time you can use either. The honest differences are small, but interviewers love them.' },
        { t: 'table', title: 'interface vs type', head: ['Feature', '`interface`', '`type`'], rows: [['Object shapes', 'yes', 'yes'], ['Can name unions, tuples, primitives', 'no', '**yes**'], ['Computed types (later lectures)', 'no', '**yes**'], ['Extending', '`extends` (clear errors)', 'Intersection `&`'], ['Declaration merging (same name twice merges)', '**yes**', 'no (duplicate error)'], ['Class `implements`', 'yes', 'yes (if object shape)'], ['Error messages / perf on big hierarchies', 'Slightly better', 'Fine']] },
        { t: 'code', lang: 'ts', title: 'extending.ts', code: `interface Person {
  name: string;
  age?: number;           // optional
  readonly id: string;    // cannot be reassigned
}

interface Employee extends Person {
  company: string;
}

type Manager = Employee & { reports: Employee[] };

const e: Employee = { id: "e1", name: "Neha", company: "Acme" };
e.name = "Neha S";        // ok
e.id = "e2";              // error: read-only property

e.age.toFixed();          // error: age is possibly undefined`, notes: [{ line: 3, text: 'The key may be missing; reading gives number or undefined' }, { line: 4, text: 'Compile-time only: nothing is frozen at runtime' }, { line: 7, text: 'extends: all of Person plus company' }, { line: 11, text: 'An intersection (&) has ALL members of both sides' }, { line: 17, text: 'Check optional values before using them' }] },
        { t: 'compare', left: { title: 'Union: A | B', tone: 'neutral', items: ['Value is an A **or** a B', 'Only shared members are usable until you check'], lang: 'ts', code: `type Id = string | number;` }, right: { title: 'Intersection: A & B', tone: 'neutral', items: ['Value is an A **and** a B', 'All members of both are usable'], lang: 'ts', code: `type Row = Person & Timestamps;` } },
        { t: 'callout', kind: 'warn', title: 'Conflicting properties', text: 'If two sides of `&` disagree, say `{ id: string } & { id: number }`, the `id` property becomes `never` and no value can satisfy it. `interface ... extends` reports the clash immediately, which is one reason to prefer it for building object types.' },
        { t: 'quiz', q: 'What must a value of type `{ a: string } & { b: number }` have?', options: ['Either `a` or `b`', 'Both `a` and `b`', 'Only `a`', 'Neither'], answer: 1, why: 'An intersection combines requirements, so the value must satisfy both sides. A union (`|`) is the "either one" form.' },
        { t: 'h3', text: 'Declaration merging' },
        { t: 'code', lang: 'ts', title: 'merging.ts', code: `interface Settings { theme: string }
interface Settings { fontSize: number }

// Settings now has BOTH properties
const s: Settings = { theme: "dark", fontSize: 14 };

type Plan = { name: string };      // error: duplicate identifier
type Plan = { price: number };     // error: duplicate identifier`, notes: [{ line: 2, text: 'Same name again: members are added' }, { line: 7, text: 'A type alias cannot be reopened' }] },
        { t: 'p', text: 'Merging is how libraries let you add fields to their types. For example, writing `interface Window { appVersion: string }` in a global declaration file teaches TypeScript about a property you attach to `window`. The modules lecture shows where such a line must live.' },
        { t: 'hand', text: 'Practical rule: **object shape / public API → `interface`; everything else (unions, tuples, computed types) → `type`.** Pick one style for your team and stay consistent. That matters most.' },
        { t: 'h3', text: 'Index signatures and Record' },
        { t: 'p', text: 'Sometimes you do not know the key names in advance, for example a stock list keyed by product code. An **index signature** `{ [key: string]: number }` says "any string key, each holding a number". `Record<string, number>` says the same thing. `Record` is a built-in type with two slots: key type and value type.' },
        { t: 'code', lang: 'ts', title: 'dictionary.ts', code: `const stock: { [sku: string]: number } = {};
stock["A-100"] = 25;

const prices: Record<string, number> = { apple: 40, mango: 90 };

const qty = stock["Z-999"];   // typed number, really undefined!

// A fixed set of keys: every one is required
type Size = "S" | "M" | "L";
const chart: Record<Size, number> = { S: 36, M: 40 }; // error: L`, notes: [{ line: 1, text: 'sku is only a label for readers' }, { line: 6, text: 'noUncheckedIndexedAccess makes this number | undefined' }, { line: 10, text: 'With a union of keys, a missing one is reported' }] },
        { t: 'quiz', q: 'Given `interface A { a: number }` declared twice in the same scope with different extra fields, what happens?', options: ['Compile error: duplicate identifier', 'The two declarations merge into one interface', 'The second overrides the first', 'Only allowed in .d.ts files'], answer: 1, why: 'Interfaces support declaration merging. A `type` alias declared twice is an error.' },
        { t: 'h3', text: 'Optional, undefined, and read-only in depth' },
        { t: 'code', lang: 'ts', title: 'optional-readonly.ts', code: `type A = { note?: string };            // key may be absent
type B = { note: string | undefined }; // key must be written

const a: A = {};
const b: B = {};                       // error: note is missing

type Team = { readonly members: string[] };
const team: Team = { members: ["Asha"] };
team.members = [];                     // error: read-only
team.members.push("Ravi");             // allowed!

function show(list: readonly string[]) {
  list.push("x");                      // error: no push
}
show(team.members);`, notes: [{ line: 2, text: 'You must mention the key, even to say undefined' }, { line: 10, text: 'readonly protects the property, not what is inside' }, { line: 12, text: 'Promises the caller you will not modify the list' }] },
        { t: 'callout', kind: 'tip', title: 'Accept readonly arrays', text: 'If a function only reads a list, type the parameter as `readonly T[]`. It then accepts both normal and read-only arrays. The stricter `exactOptionalPropertyTypes` option (switched on by `tsc --init`) also stops you from writing `note: undefined` into an optional property.' },
        { t: 'h', text: 'Typing functions' },
        { t: 'code', lang: 'ts', title: 'functions.ts', code: `function add(a: number, b: number): number {
  return a + b;
}

const greet = (name: string, greeting = "Hello"): string =>
  \`\${greeting}, \${name}\`;

function log(msg: string, ...tags: string[]): void {
  console.log(msg, tags);
}

type Student = { name: string; marks: number };
type Comparator = (a: Student, b: Student) => number;

const byMarks: Comparator = (a, b) => b.marks - a.marks;

function save(name: string, done?: (id: number) => void) {
  done?.(name.length);
}`, notes: [{ line: 5, text: 'A default makes the parameter optional and typed' }, { line: 8, text: 'Rest parameters always have an array type' }, { line: 13, text: 'A function type: (params) => return type' }, { line: 15, text: 'a and b get their types from Comparator' }, { line: 17, text: '? marks an optional parameter; it goes last' }] },
        { t: 'callout', kind: 'info', title: 'Contextual typing', text: 'In `arr.map(x => x * 2)` you never annotate `x`. TS knows `arr` is `number[]`, so it infers the callback parameter from *where the function is used*. That is why inline callbacks usually need no types, but standalone functions do.' },
        { t: 'h3', text: 'Async functions return a Promise' },
        { t: 'p', text: 'An `async` function always returns a promise, so its return type is written `Promise<X>`, where `X` is what you get after `await`. A promise with no useful value is `Promise<void>`.' },
        { t: 'code', lang: 'ts', title: 'async-types.ts', code: `type User = { id: number; name: string };

async function findUser(id: number): Promise<User | null> {
  if (id <= 0) return null;
  return { id, name: "Asha" };
}

async function main(): Promise<void> {
  const pending = findUser(1);   // Promise<User | null>
  pending.name;                  // error: forgot await

  const user = await findUser(1);   // User | null
  console.log(user?.name);
}`, notes: [{ line: 3, text: 'The promise eventually holds a User or null' }, { line: 10, text: 'A very common bug, caught at once' }, { line: 12, text: 'await unwraps the Promise' }] },
        { t: 'h3', text: 'Which functions fit where' },
        { t: 'list', items: ['`void` in a function **type** means "the caller ignores the result". A callback typed `() => void` may return a value, so `names.forEach(n => out.push(n))` is fine even though `push` returns a number.', 'A function with **fewer** parameters fits where more are expected. `names.map(n => n.length)` is fine although `map` also passes an index and the array.', 'A parameter with a **narrower** type does not fit. A handler that only handles `string` cannot stand in for one that may receive `string | number`.'] },
        { t: 'code', lang: 'ts', title: 'assignability.ts', code: `type Handler = (value: string | number) => void;

const wide: Handler = (v) => console.log(v);

const onlyText = (v: string) => console.log(v.toUpperCase());
const bad: Handler = onlyText;   // error under strictFunctionTypes

// the other direction is safe
const takesString: (v: string) => void = wide;`, notes: [{ line: 6, text: 'bad(42) would call toUpperCase on a number' }, { line: 9, text: 'Something that accepts more can accept less' }] },
        { t: 'hand', text: 'Think about who calls the function. The caller of a `Handler` is allowed to pass a number. A function that only knows how to handle strings would be handed that number and break. So a handler that accepts **more** is a safe stand-in, and one that accepts **less** is not.' },
        { t: 'diagram', kind: 'flow', title: 'Why the narrow handler is rejected', steps: [{ label: 'Caller', sub: 'may pass 42', tone: 'cyan' }, { label: 'Handler type', sub: 'string | number', tone: 'violet' }, { label: 'onlyText', sub: 'only string', tone: 'red' }, { label: 'Crash', sub: '42.toUpperCase', tone: 'red' }], edges: ['trusts the type', 'if allowed', 'at runtime'] },
        { t: 'callout', kind: 'info', title: 'The formal words', text: 'Parameters are checked **contravariantly** (the replacement may accept more, never less) and return values **covariantly** (it may return something more specific, never less). One exception: methods written as `onChange(v: string): void` inside an interface are still checked loosely, while the property form `onChange: (v: string) => void` is checked strictly.' },
        { t: 'table', title: 'Four ways to write a function type', head: ['Where', 'Syntax'], rows: [['Declaration', '`function area(w: number): number`'], ['Arrow function', '`(w: number): number => w * w`'], ['Type alias', '`type Area = (w: number) => number`'], ['Inside an object type', '`area(w: number): number`']] },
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
        { t: 'p', text: 'In JavaScript, `this` depends on **how** a function is called (see the JavaScript topic). TypeScript lets you say what `this` must be, by listing it as a pretend first parameter.' },
        { t: 'code', lang: 'ts', title: 'this-param.ts', code: `interface Button {
  label: string;
}

function onClick(this: Button, e: MouseEvent) {
  console.log(this.label, e.clientX);
}

const btn: Button = { label: "Save" };
onClick.call(btn, new MouseEvent("click"));
onClick(new MouseEvent("click"));   // error: wrong 'this'`, notes: [{ line: 5, text: 'A fake first parameter named this — erased at compile, only for checking' }, { line: 11, text: 'Caught at compile time instead of crashing on undefined' }] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Type a function `createUser(input)` that takes `name`, an optional `age` and a read-only `id`, and returns a `Promise` of the user. Correct result: `user.id = 2` is an error, calling it without `age` is fine, and using the result without `await` and reading `.name` is an error.' },
        { t: 'qa', title: 'Interview round', items: [{ q: 'What is structural typing?', a: 'Compatibility is decided by shape (members and their types), not by declared names or inheritance. Two unrelated declarations with the same shape are interchangeable. The opposite is nominal typing (Java, C#).' }, { q: 'What is the excess property check?', a: 'When you pass a **fresh object literal** directly to a typed target, TS rejects properties the target does not declare. It is a typo-catcher. Assign the literal to a variable first and it is not applied.' }, { q: 'How do overloads differ from a union parameter?', a: 'Overloads can tie each argument pattern to a specific return type. A union parameter with one return type cannot express "number in, Date out; string in, string out". The implementation signature is invisible to callers.' }] },
        { t: 'keypoints', items: ['TS is structurally typed; excess property checks only hit fresh object literals.', '`interface` for object shapes and merging; `type` for unions, tuples, computed types.', '`?` means optional (maybe undefined); `readonly` is compile-time only.', 'Use `Record<K,V>` / index signatures for dictionaries; enable `noUncheckedIndexedAccess`.', 'Contextual typing infers callback params; annotate standalone functions.', 'Overloads give per-signature return types; the implementation signature is hidden.'] },
      ],
    },

    // ───────────────────────── 4 ─────────────────────────
    {
      id: 'narrowing', title: 'Narrowing, guards & discriminated unions', minutes: 25, part: 'Part 2 · Shaping data',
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
}`, notes: [{ line: 2, text: 'Equality check removes null from the union' }, { line: 7, text: 'typeof is the classic primitive guard' }, { line: 10, text: 'After the early return, only number is left: flow analysis' }, { line: 14, text: 'Truthiness check removes undefined' }] },
        { t: 'hand', text: 'TypeScript reads your `if`s the way you do. After `if (value === null) return`, it knows that on every line below, null is impossible. You are not converting anything. You are **ruling options out** until one is left.' },
        { t: 'analogy', title: 'A detective ruling out suspects', text: 'You start with "it is a string, a number or null". Each check removes suspects. After `if (value === null) return;` null is gone for the rest of the function, and TypeScript remembers that for you.' },
        { t: 'h', text: 'The built-in narrowing tools' },
        { t: 'table', title: 'Pick the right check', head: ['Check', 'Narrows', 'Use for', 'Gotcha'], rows: [['`typeof x === "string"`', 'primitives, function', 'string, number, boolean, bigint, symbol, function', '`typeof null === "object"`'], ['`x instanceof Date`', 'class instances', 'Error, Date, your classes', 'Fails across realms / for interfaces'], ['`"swim" in animal`', 'objects with that key', 'Unions of different object shapes', 'Checks the key exists, not its value'], ['`x === y` / `x != null`', 'literals, null/undefined', 'Removing null; `!= null` removes both', 'Prefer explicit over truthiness'], ['`Array.isArray(x)`', 'arrays', 'string | string[]', '—'], ['`if (x)` truthiness', 'falsy values out', 'Optional values', '`0`, `""` are removed too!']] },
        { t: 'p', text: '**Truthiness** means JavaScript treating a value as true or false inside `if`. The falsy values are `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined` and `NaN`. Two words from the table: a **guard** is a check that narrows a type, and a **realm** is a separate JavaScript world such as an iframe, with its own copy of `Array` and `Error`.' },
        { t: 'callout', kind: 'mistake', title: 'The truthiness trap', text: 'If `count` is `number | undefined`, `if (!count)` also treats `0` as "missing". Write `if (count === undefined)` or use `??` instead of `||` when 0 and "" are valid values.' },
        { t: 'h3', text: 'in and instanceof in action' },
        { t: 'code', lang: 'ts', title: 'in-instanceof.ts', code: `type Bird = { fly: () => void };
type Fish = { swim: () => void };

function move(animal: Bird | Fish) {
  if ("swim" in animal) {
    animal.swim();         // Fish
  } else {
    animal.fly();          // Bird
  }
}

function when(input: Date | string) {
  if (input instanceof Date) {
    return input.getFullYear();            // Date
  }
  return new Date(input).getFullYear();    // string
}`, notes: [{ line: 5, text: 'Only Fish has swim, so the key decides' }, { line: 13, text: 'Works for anything created with a class' }, { line: 16, text: 'Date was handled, so only string is left' }] },
        { t: 'h3', text: 'Narrowing follows assignments, and can be lost' },
        { t: 'code', lang: 'ts', title: 'flow.ts', code: `let value: string | number = Math.random() > 0.5 ? "7" : 7;

value = "hello";
value.toUpperCase();       // string after this assignment

value = 10;
value.toFixed(1);          // now number

let nickname: string | undefined = "Ash";
const print = () => {
  nickname.length;         // error: possibly undefined
};
nickname = undefined;`, notes: [{ line: 3, text: 'TS tracks what was assigned last' }, { line: 11, text: 'The callback may run after the reassignment' }, { line: 13, text: 'This later change is why TS cannot trust the check' }] },
        { t: 'callout', kind: 'tip', title: 'Copy into a const', text: 'If narrowing disappears inside a callback, copy the value into a `const` first. A `const` can never change, so the narrowed type stays valid everywhere. Since TypeScript 5.4, narrowing also survives into callbacks created after the last assignment.' },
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
        { t: 'quiz', q: '`const n: number | undefined = 0; const shown = n || 10;` What is `shown`, and what should you write to keep the 0?', options: ['0, nothing to change', '10; use `n ?? 10`', 'undefined; use `n!`', '10; use `n as number`'], answer: 1, why: '`||` replaces every falsy value, including 0. `??` replaces only `null` and `undefined`.' },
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
        { t: 'callout', kind: 'warn', title: 'Guards are on the honour system', text: 'TypeScript does not verify that the body of your `value is Type` function is correct. If `isCat` returned `true` for dogs, the compiler would believe you. Keep guards small and test them.' },
        { t: 'code', lang: 'ts', title: 'inferred-guards.ts', code: `const names: (string | undefined)[] = ["a", undefined, "b"];

const good = names.filter((n) => n !== undefined);   // string[]
const bad = names.filter(Boolean);   // (string | undefined)[]

bad[0]?.toUpperCase();`, notes: [{ line: 3, text: 'TS 5.5+ infers the predicate from this arrow' }, { line: 4, text: 'Passing Boolean does not narrow the type' }] },
        { t: 'h3', text: 'Assertion functions' },
        { t: 'p', text: 'An **assertion function** is a guard that throws instead of returning `false`. Its return type is written `asserts value is Type`, meaning "if this function returns at all, the value has that type".' },
        { t: 'code', lang: 'ts', title: 'assert.ts', code: `function assertString(
  v: unknown,
  name: string,
): asserts v is string {
  if (typeof v !== "string") {
    throw new Error(name + " must be a string");
  }
}

const raw: unknown = localStorage.getItem("token");
assertString(raw, "token");
raw.length;                   // raw: string from here on`, notes: [{ line: 4, text: 'Returning normally proves the type' }, { line: 12, text: 'No if-block needed for the rest of the scope' }] },
        { t: 'h', text: 'Discriminated unions: TS\'s superpower' },
        { t: 'p', text: 'Give every variant a shared **literal property** (the discriminant, often `type`, `kind` or `status`). Checking it tells TS exactly which variant you hold. This is how you model API results, Redux actions, form states and reducers without ugly optional fields.' },
        { t: 'hand', text: 'It is like a form with a tick box at the top: "card" or "cash". Once you see which box is ticked, you know which fields below must be filled. With one object full of optional fields, nothing stops "cash" arriving with a card number.' },
        { t: 'compare', left: { title: 'One fat object with optionals', tone: 'bad', items: ['Impossible states are allowed (`loading` with `error`)', '`data?` must be re-checked everywhere', 'Easy to forget a case'], lang: 'ts', code: `type State = {\n  loading: boolean;\n  data?: User[];\n  error?: string;\n};` }, right: { title: 'Discriminated union', tone: 'good', items: ['Only valid combinations exist', 'Narrowing by `status` unlocks the right fields', 'Compiler flags unhandled cases'], lang: 'ts', code: `type State =\n  | { status: "loading" }\n  | { status: "success"; data: User[] }\n  | { status: "error"; error: string };` } },
        { t: 'diagram', kind: 'tree', title: 'One tag, one set of fields', root: { label: 'Shape', sub: 'check s.kind', children: [{ label: '"circle"', sub: 'radius' }, { label: '"rect"', sub: 'w, h' }, { label: '"square"', sub: 'side' }] } },
        { t: 'p', text: '**Exhaustive** means "every case is handled". You can ask the compiler to prove it: after all the cases, nothing is left, so the value has type `never`. Assigning it to a `never` variable only compiles while that stays true.' },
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
      throw new Error(\`Unhandled: \${JSON.stringify(_exhaustive)}\`);
    }
  }
}`, notes: [{ line: 7, text: 'switching on the discriminant narrows s in each case' }, { line: 9, text: 'Only s.radius is visible here, s.w would be an error' }, { line: 15, text: 'After all cases, s is never. Add a new Shape and THIS line errors' }] },
        { t: 'hand', text: 'This `never` trick earns bonus points in interviews. Add a new variant and the compiler lights up red at every switch, so bugs get caught for you during refactors.' },
        { t: 'quiz', q: 'What type does `s` have in the `default` branch after all cases of `Shape` are handled?', options: ['Shape', 'unknown', 'never', 'undefined'], answer: 2, why: 'Every member of the union was eliminated, so nothing remains: `never`. Assigning it to a `never` variable proves exhaustiveness.' },
        { t: 'h3', text: 'A pattern you will reuse: success or failure' },
        { t: 'p', text: 'Throwing errors is invisible to the type system: nothing in a function signature says what it may throw. For failures you **expect**, such as bad user input, you can return a discriminated union instead, so the caller is forced to look.' },
        { t: 'code', lang: 'ts', title: 'result.ts', code: `type ParseResult =
  | { ok: true; value: number }
  | { ok: false; reason: string };

function parseAge(text: string): ParseResult {
  const n = Number(text);
  if (!Number.isInteger(n) || n <= 0) {
    return { ok: false, reason: "not a positive whole number" };
  }
  return { ok: true, value: n };
}

const r = parseAge("abc");
r.value;                      // error: not on every variant

if (r.ok) {
  console.log(r.value + 1);   // success branch
} else {
  console.log(r.reason);      // failure branch
}`, notes: [{ line: 1, text: 'ok is the tag: true or false' }, { line: 14, text: 'You cannot read the value without checking' }, { line: 16, text: 'One check unlocks the matching fields' }], output: 'not a positive whole number' },
        { t: 'h3', text: 'satisfies: check shape without widening' },
        { t: 'p', text: 'An annotation (`const x: T = ...`) checks the value but then **forgets** the details: `x` is just a `T`. Writing `value satisfies T` checks it and **keeps** what TypeScript inferred.' },
        { t: 'code', lang: 'ts', title: 'satisfies.ts', code: `type Color = string | [number, number, number];

const annotated: Record<string, Color> = {
  brand: "#60a5fa",
  danger: [220, 38, 38],
};
annotated.brand.toUpperCase();   // error: might be a tuple
annotated.brnad;                 // no complaint about the typo

const theme = {
  brand: "#60a5fa",
  danger: [220, 38, 38],
} satisfies Record<string, Color>;

theme.brand.toUpperCase();       // known to be a string
theme.danger[0].toFixed();       // known to be a tuple
theme.brnad;                     // error: no such key`, notes: [{ line: 7, text: 'The annotation lost which value is which' }, { line: 13, text: 'Validate every entry, keep the precise types' }, { line: 17, text: 'The exact keys are remembered too' }] },
        { t: 'table', title: 'Three ways to narrow with your own code', head: ['Style', 'Return type', 'On failure', 'Use when'], rows: [['Inline check', 'none', 'else branch', 'One-off'], ['Type guard', '`v is T`', 'returns false', 'You want to branch'], ['Assertion function', '`asserts v is T`', 'throws', 'Bad data is a bug']] },
        { t: 'list', items: ['Check the **discriminant** itself (`state.status`), not whether a field happens to exist.', 'Keep the tag a literal type. If it widens to `string`, narrowing stops working.', 'Destructure after narrowing, or destructure the tag together with its data in the same statement.', 'If TypeScript refuses to narrow a property you re-read through a computed key, store it in a `const` first.'] },
        { t: 'quiz', q: 'A function has the return type `v is User` but its body is just `return true`. What happens?', options: ['Compile error', 'It compiles, and wrong data is treated as a User', 'TypeScript adds the missing checks', 'It always narrows to never'], answer: 1, why: 'The compiler trusts the predicate. The body is your responsibility, so test guards like any other code.' },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Model a payment as `card` (has `last4`), `upi` (has `upiId`) or `cash`, with a `method` field. Write `receipt(p)` with a `switch` and a `never` check in `default`. Correct result: it compiles; adding a fourth method `wallet` makes the `default` line fail until you handle it.' },
        { t: 'qa', title: 'Interview round', items: [{ q: 'What is a discriminated union and why use it?', a: 'A union of object types that share a literal-typed property (the tag). Checking the tag narrows to one variant. It makes illegal states unrepresentable and gives exhaustive switch checking through `never`.' }, { q: 'Type guard vs type assertion?', a: 'A guard performs a real runtime check that TS uses for narrowing. An assertion (`as`) performs no check at all; it just overrides the compiler. Prefer guards.' }, { q: 'Why is `catch (e)` typed `unknown`?', a: 'Because JS can throw any value. With `useUnknownInCatchVariables` (part of strict) you must narrow, e.g. `e instanceof Error`, before reading `e.message`.' }] },
        { t: 'keypoints', items: ['Narrowing = TS following control flow (`typeof`, `instanceof`, `in`, equality, truthiness, early return).', 'Beware truthiness: it removes `0` and `""` too.', 'Custom guards use `x is T`; assertion functions use `asserts x is T`. Both rely on your honesty.', 'Discriminated unions + `switch` + `never` = exhaustive, refactor-proof code.', '`satisfies` validates a value against a type without losing its precise inferred type.', 'Narrowing can be lost in callbacks if the variable is reassigned; a `const` keeps it.'] },
      ],
    },

    // ───────────────────────── 5 ─────────────────────────
    {
      id: 'generics', title: 'Generics', minutes: 25, part: 'Part 3 · Advanced typing',
      summary: 'Write one reusable, type-safe function or type. Constraints, defaults, keyof and real-world examples.',
      blocks: [
        { t: 'h', text: 'The problem generics solve' },
        { t: 'p', text: 'Imagine a function that returns the first element of an array. For numbers it returns a number, for strings a string. Typing it as `any` loses the connection between input and output. Copy-pasting one version per type is silly. **Generics are type-level parameters**: a placeholder `T` that is filled in at the call site.' },
        { t: 'analogy', title: 'In real life', text: 'Think of a lunch box whose size is not fixed: it takes the shape of whatever you put in. `Box<T>` works the same way. Put in potatoes and you get a potato box, put in bread and you get a bread box, and when you take something out you know exactly what it is.' },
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
        { t: 'p', text: 'Read `<T>` as "this function has a type slot called T". You do not choose it when writing the function. Each **call** chooses it, usually without you writing anything, because TypeScript looks at the arguments. That is **type argument inference**.' },
        { t: 'hand', text: '`T` is a blank to be filled in at each call, and every `T` in that signature gets the **same** filling. So "takes `T[]`, returns `T`" is a promise: whatever kind goes in, that kind comes out. `any` makes no such promise and the information is lost.' },
        { t: 'table', title: 'What happens at each call', head: ['Call', 'T becomes', 'So the result is'], rows: [['`firstOf([1, 2, 3])`', '`number`', '`number | undefined`'], ['`firstOf(["a", "b"])`', '`string`', '`string | undefined`'], ['`firstOf([1, "a"])`', '`string | number`', '`string | number | undefined`'], ['`firstOf<boolean>([])`', '`boolean` (you said so)', '`boolean | undefined`']] },
        { t: 'code', lang: 'ts', title: 'two-params.ts', code: `function pair<A, B>(a: A, b: B): [A, B] {
  return [a, b];
}
const entry = pair("age", 21);        // [string, number]

function mapAll<T, R>(list: T[], change: (item: T) => R): R[] {
  const out: R[] = [];
  for (const item of list) out.push(change(item));
  return out;
}
const lengths = mapAll(["hi", "hello"], (w) => w.length); // number[]

function same<T>(a: T, b: T) { return a === b; }
same(1, 2);
same(1, "2");           // error: T is already number`, notes: [{ line: 1, text: 'As many slots as you need, comma separated' }, { line: 6, text: 'T is the input item, R is whatever you turn it into' }, { line: 11, text: 'w is typed from T; R is read from the return' }, { line: 15, text: 'One T must satisfy both arguments' }] },
        { t: 'diagram', kind: 'flow', title: 'How mapAll(["hi"], w => w.length) is typed', steps: [{ label: 'list', sub: 'string[], so T = string', tone: 'cyan' }, { label: 'w', sub: 'typed as T = string', tone: 'violet' }, { label: 'w.length', sub: 'number, so R = number', tone: 'amber' }, { label: 'result', sub: 'R[] = number[]', tone: 'green' }], edges: ['flows into', 'body returns', 'fills'] },
        { t: 'h', text: 'Constraints: extends' },
        { t: 'p', text: 'A bare `T` could be anything, so you cannot touch its properties. Add a **constraint** with `extends` to require a minimum shape.' },
        { t: 'hand', text: '`extends` here does not mean inheritance. Read it as "**at least**". `T extends { length: number }` says: pick any type you like, as long as it has a numeric `length`. And the caller still gets their full type back, not just the part you required.' },
        { t: 'p', text: 'Two operators appear in the next example. `keyof T` means "the names of the properties of T", as a union of strings. `T[K]` means "the type of property K inside T".' },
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
getProp(user, "email");             // error: not a key of user`, notes: [{ line: 1, text: 'T must at least have a numeric length' }, { line: 8, text: 'K is restricted to the real keys of T' }, { line: 8, text: 'Return type T[K] = the type of that exact property' }, { line: 12, text: 'Returns string, not string | number: precise!' }] },
        { t: 'callout', kind: 'remember', title: 'keyof and T[K]', text: '`keyof T` gives the union of keys: `keyof {id: number; name: string}` is `"id" | "name"`. `T[K]` (indexed access) looks up the type of property K. Together they are the backbone of safe property helpers.' },
        { t: 'diagram', kind: 'cells', title: 'One generic function, T filled in per call', rows: [
      { label: 'first([10, 20])', cells: ['T = number', 'takes number[]', 'returns number | undefined'] },
      { label: "first(['a', 'b'])", cells: ['T = string', 'takes string[]', 'returns string | undefined'] },
    ] },
        { t: 'h3', text: 'The error every generics beginner meets' },
        { t: 'code', lang: 'ts', title: 'wrong-return.ts', code: `function reset<T extends { id: number }>(item: T): T {
  return { id: 0 };            // error: not assignable to T
}

// If all you need is "something with an id", say so
function resetId(item: { id: number }): { id: number } {
  return { id: 0 };
}

// If you must give back the same kind of thing, copy it
function resetKeep<T extends { id: number }>(item: T): T {
  return { ...item, id: 0 };
}`, notes: [{ line: 2, text: 'T may have more fields, e.g. name, that are lost here' }, { line: 12, text: 'Keeps every extra field the caller had' }] },
        { t: 'p', text: 'The message says `T` "could be instantiated with a different subtype". In plain words: the **caller** decides what `T` is, and you cannot invent a value of a type you have not seen.' },
        { t: 'quiz', q: 'Why use `<T>(x: T): T` instead of `(x: any): any`?', options: ['It runs faster', 'It allows fewer values at runtime', 'The result keeps the type of whatever was passed in', 'It adds a runtime type check'], answer: 2, why: 'Both accept anything, but only the generic version connects the output type to the input type, so checking continues after the call.' },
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
        { t: 'p', text: 'You have already used built-in generic types: `Array<T>`, `Promise<T>`, `Map<K, V>` and `Set<T>`. When there is nothing to infer from, you fill the slot yourself, as in `new Map<string, number>()` or `new Set<number>()`.' },
        { t: 'code', lang: 'ts', title: 'typed-fetch.ts', code: `async function getJson<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
  return (await res.json()) as T;
}

interface Todo { id: number; title: string; done: boolean }
const todos = await getJson<Todo[]>("/api/todos");
todos[0].title;     // string`, notes: [{ line: 1, text: 'Caller picks T, function just forwards it' }, { line: 4, text: 'Still an assertion! json() is any; validate at runtime for untrusted APIs' }, { line: 8, text: 'Here inference cannot guess T, so you pass it explicitly' }] },
        { t: 'p', text: 'Classes can take type slots too. In this example `private` means "usable only inside the class"; the classes lecture covers it fully.' },
        { t: 'code', lang: 'ts', title: 'stack.ts', code: `class Stack<T> {
  private items: T[] = [];
  push(item: T) { this.items.push(item); }
  pop(): T | undefined { return this.items.pop(); }
  peek(): T | undefined { return this.items.at(-1); }
  get size() { return this.items.length; }
}

const pages = new Stack<string>();
pages.push("/home");
pages.push(42);          // error: number is not a string`, notes: [{ line: 1, text: 'One type parameter shared by all members' }, { line: 11, text: 'Wrong element type rejected' }] },
        { t: 'code', lang: 'ts', title: 'group-by.ts', code: `function groupBy<T, K extends PropertyKey>(
  list: T[],
  keyFn: (item: T) => K,
): Partial<Record<K, T[]>> {
  const out: Partial<Record<K, T[]>> = {};
  for (const item of list) {
    (out[keyFn(item)] ??= []).push(item);
  }
  return out;
}

const byRole = groupBy(
  [{ n: "A", role: "dev" }, { n: "B", role: "qa" }],
  (u) => u.role,
);
byRole["dev"]?.length;`, notes: [{ line: 1, text: 'PropertyKey = string | number | symbol' }, { line: 4, text: 'Partial: a group may not exist (next lecture)' }, { line: 7, text: 'Create the array the first time a key appears' }, { line: 16, text: 'So you must handle a missing group' }] },
        { t: 'callout', kind: 'info', title: 'Built in now', text: 'Recent JavaScript has `Object.groupBy(list, keyFn)`, which TypeScript types the same way (add `es2024` to `lib`). Writing your own is still a favourite interview exercise.' },
        { t: 'hand', text: 'The golden rule of generics: a type parameter should appear in **at least 2 places** (input and output, or two inputs). If `T` appears only once, you probably don\'t need a generic at all.' },
        { t: 'h3', text: 'Putting it together: one store for any record' },
        { t: 'p', text: 'This is the shape of generic code you meet in real projects. The class is written once, and each use gets full checking for its own record type.' },
        { t: 'code', lang: 'ts', title: 'store.ts', code: `type HasId = { id: number };

class Store<T extends HasId> {
  private rows = new Map<number, T>();

  add(row: T): void {
    this.rows.set(row.id, row);
  }
  find(id: number): T | undefined {
    return this.rows.get(id);
  }
  update(id: number, changes: Partial<Omit<T, "id">>): boolean {
    const row = this.rows.get(id);
    if (!row) return false;
    this.rows.set(id, { ...row, ...changes });
    return true;
  }
}

type Book = { id: number; title: string; pages: number };
const books = new Store<Book>();
books.add({ id: 1, title: "Clean Code", pages: 464 });
books.update(1, { pages: 470 });
books.add({ id: 2, title: "Refactoring" });   // error: no pages`, notes: [{ line: 3, text: 'Any record type is fine if it has a numeric id' }, { line: 4, text: 'The built-in Map is generic too' }, { line: 12, text: 'Any field except id, all optional (next lecture)' }, { line: 21, text: 'From here on, T means Book' }] },
        { t: 'h3', text: 'Common generic patterns' },
        { t: 'table', title: 'Patterns you will meet daily', head: ['Pattern', 'Example', 'Meaning'], rows: [['Constraint', '`<T extends object>`', 'T must be assignable to object'], ['Key constraint', '`<K extends keyof T>`', 'K must be a key of T'], ['Default', '`<T = string>`', 'Used when T is not provided/inferred'], ['Multiple params', '`<TInput, TOutput>`', 'Relate several types'], ['`const` type param (TS 5.0)', '`<const T extends readonly unknown[]>`', 'Infer literal/readonly tuples without `as const` at call site'], ['Built-in generics', '`Array<T>`, `Promise<T>`, `Map<K,V>`, `Set<T>`', 'You already use them!']] },
        { t: 'h3', text: 'Controlling inference: const and NoInfer' },
        { t: 'code', lang: 'ts', title: 'inference-control.ts', code: `function asList<T>(items: T[]) { return items; }
function exact<const T extends readonly unknown[]>(items: T) {
  return items;
}
const a = asList(["dev", "qa"]);   // string[]
const b = exact(["dev", "qa"]);    // readonly ["dev", "qa"]

function pick<C extends string>(
  options: C[],
  initial: NoInfer<C>,
) {
  return { options, initial };
}
pick(["red", "green"], "red");
pick(["red", "green"], "blue");    // error: not in options`, notes: [{ line: 2, text: 'const T: keep literals, as if "as const" was written' }, { line: 10, text: 'Check this argument, but do not learn C from it' }, { line: 15, text: 'Without NoInfer, C would just grow to include "blue"' }] },
        { t: 'quiz', q: 'What is the return type of `getProp({ id: 7, name: "Asha" }, "id")` using `<T, K extends keyof T>(obj: T, key: K): T[K]`?', options: ['string | number', 'number', 'any', 'unknown'], answer: 1, why: 'K is inferred as the literal "id", so T[K] is exactly the type of the `id` property: number.' },
        { t: 'h3', text: 'Passing a class when you need a real value' },
        { t: 'p', text: 'Because `T` is erased, `new T()` is impossible. Pass the class itself as an argument. The type `new () => T` means "something I can call with `new` that produces a `T`".' },
        { t: 'code', lang: 'ts', title: 'factory.ts', code: `class Cart { items: string[] = []; }
class Wishlist { names: string[] = []; }

function createMany<T>(ctor: new () => T, count: number): T[] {
  return Array.from({ length: count }, () => new ctor());
}

const carts = createMany(Cart, 3);       // Cart[]
const lists = createMany(Wishlist, 1);   // Wishlist[]
carts[0]?.items.push("pen");`, notes: [{ line: 4, text: 'ctor exists at runtime; T is learned from it' }, { line: 8, text: 'No type argument needed' }] },
        { t: 'h3', text: 'How to design a generic signature' },
        { t: 'steps', items: [{ title: 'Write it for one concrete type', text: 'Get `firstNumber(list: number[]): number` working first.' }, { title: 'Find what varies', text: 'Here only the item type changes. That becomes `T`.' }, { title: 'Link input to output', text: '`first<T>(list: T[]): T | undefined`.' }, { title: 'Add only the constraint you need', text: 'If the body reads `.id`, require `T extends { id: number }`, nothing more.' }, { title: 'Test the call sites', text: 'Hover over the results. If you see `unknown` or `any`, inference had nothing to learn from.' }] },
        { t: 'callout', kind: 'mistake', title: 'Over-genericising', text: 'Do not write `function log<T>(x: T): void`. A plain `unknown` parameter is simpler and means the same thing. Also avoid `T extends any` and casting everything inside the generic function to make it compile — that signals the signature is wrong.' },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Write `groupBy<T, K extends keyof T>(items: T[], key: K)` returning `Map<T[K], T[]>`. Correct result: `groupBy(orders, "status")` gives a map keyed by your status type, and `groupBy(orders, "colour")` is an error.' },
        { t: 'qa', title: 'Interview round', items: [{ q: 'What are generics and why use them over `any`?', a: 'Generics parameterise types so a function/class/type works across many types while preserving the relationship between them (input type = output type). `any` throws that information away and disables checking.' }, { q: 'What does `T extends keyof U` mean?', a: 'T is restricted to be one of the property-name literals of U, so `U[T]` is a valid, precisely typed lookup.' }, { q: 'Can generics exist at runtime?', a: 'No. Type parameters are erased. You cannot write `new T()` or `typeof T`. If you need runtime access, pass a constructor or value: `create<T>(ctor: new () => T)`.' }] },
        { t: 'keypoints', items: ['Generics link types together: `<T>(x: T) => T` keeps input and output in sync.', 'Use `extends` to constrain what T can be; `K extends keyof T` for safe property access.', 'Generic interfaces/types/classes with defaults model reusable containers and API envelopes.', 'Type parameters are erased, so you cannot construct or inspect T at runtime.', 'If T appears once, you probably do not need a generic.'] },
      ],
    },

    // ───────────────────────── 6 ─────────────────────────
    {
      id: 'utility-mapped-types', title: 'Type operators, utility & mapped types', minutes: 21, part: 'Part 3 · Advanced typing',
      summary: 'typeof, keyof, indexed access, Partial, Pick, Omit, Record, ReturnType and the mapped types behind them.',
      blocks: [
        { t: 'h', text: 'Building new types from old ones' },
        { t: 'p', text: 'You rarely write every type by hand. TypeScript lets you **derive** types from others: change one place, everything follows. This lecture starts with three small operators, moves to the ready-made *utility types*, then opens them up to see how they work.' },
        { t: 'code', lang: 'ts', title: 'base-model.ts', code: `interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  role: "admin" | "user";
}`, notes: [{ line: 1, text: 'We will derive many types from this single source of truth' }] },
        { t: 'h', text: 'typeof, keyof and indexed access' },
        { t: 'p', text: 'These three **type operators** produce a type from something you already have. `typeof value` (written where a type is expected) gives the type of a variable. `keyof T` gives the property names of a type. `T["name"]`, called **indexed access**, gives the type of one property.' },
        { t: 'code', lang: 'ts', title: 'type-operators.ts', code: `const defaultSettings = {
  theme: "dark",
  fontSize: 14,
  notifications: true,
};

type Settings = typeof defaultSettings;
// { theme: string; fontSize: number; notifications: boolean }

type SettingKey = keyof Settings;
// "theme" | "fontSize" | "notifications"
type FontSize = Settings["fontSize"];      // number
type Values = Settings[SettingKey];        // string | number | boolean

const colors = ["red", "green", "blue"] as const;
type Color = (typeof colors)[number];      // "red" | "green" | "blue"`, notes: [{ line: 7, text: 'In a type position, typeof reads the type of a value' }, { line: 10, text: 'A union of the property names' }, { line: 13, text: 'Index with a union, get a union of types' }, { line: 16, text: '[number] means "any element of this array"' }] },
        { t: 'diagram', kind: 'flow', title: 'Reading (typeof colors)[number]', steps: [{ label: 'colors', sub: 'a value', tone: 'cyan' }, { label: 'typeof colors', sub: 'readonly ["red", "green", "blue"]', tone: 'violet' }, { label: '[number]', sub: 'any position', tone: 'amber' }, { label: 'Color', sub: '"red" | "green" | "blue"', tone: 'green' }], edges: ['typeof', 'index', 'result'] },
        { t: 'hand', text: '`typeof colors` asks "what is the type of this value?". `[number]` then asks "what do I get if I index it with any number?", meaning any one element. Out comes the union of all elements. Types are worked from the inside outwards, like brackets in maths.' },
        { t: 'callout', kind: 'mistake', title: 'Two different typeof', text: 'In `if (typeof x === "string")` it is the JavaScript operator and runs in your program. In `type T = typeof x` it is TypeScript only and disappears at build time.' },
        { t: 'analogy', title: 'In real life', text: 'A spreadsheet formula points at other cells instead of repeating their numbers. Derived types work the same way: edit the original and every type built from it updates.' },
        { t: 'p', text: 'Indexed access also reaches into nested data. This is handy when a library or a generated file gives you one large type and you need the type of one small part.' },
        { t: 'code', lang: 'ts', title: 'nested-access.ts', code: `type ApiOrder = {
  id: string;
  customer: { name: string; city: string };
  items: { sku: string; qty: number }[];
};

type Customer = ApiOrder["customer"];
type Item = ApiOrder["items"][number];
type City = ApiOrder["customer"]["city"];     // string

function totalQty(items: Item[]): number {
  return items.reduce((sum, i) => sum + i.qty, 0);
}`, notes: [{ line: 7, text: 'The type of one property' }, { line: 8, text: 'Into the array, then "any element"' }, { line: 11, text: 'No second copy of the item shape to maintain' }] },
        { t: 'h', text: 'Built-in utility types' },
        { t: 'table', title: 'Cheat sheet (screenshot-worthy)', head: ['Utility', 'What it does', 'Example on User'], rows: [['`Partial<T>`', 'All props optional', 'Patch/update payloads'], ['`Required<T>`', 'All props required', 'Remove `?` after defaults applied'], ['`Readonly<T>`', 'All props readonly', 'Frozen config'], ['`Pick<T, K>`', 'Keep only keys K', '`Pick<User, "id" | "name">`'], ['`Omit<T, K>`', 'Drop keys K', '`Omit<User, "password">`'], ['`Record<K, V>`', 'Object with keys K, values V', '`Record<User["role"], string[]>`'], ['`Exclude<U, X>`', 'Remove members from a union', '`Exclude<"a"|"b", "a">` → `"b"`'], ['`Extract<U, X>`', 'Keep members of a union', '`Extract<string | number, number>`'], ['`NonNullable<T>`', 'Remove null/undefined', '`NonNullable<string | null>`'], ['`ReturnType<F>`', 'Return type of a function type', '`ReturnType<typeof fn>`'], ['`Parameters<F>`', 'Parameter tuple', '`Parameters<typeof fn>`'], ['`Awaited<T>`', 'Unwrap Promise', '`Awaited<Promise<string>>`']] },
        { t: 'code', lang: 'ts', title: 'utility-in-action.ts', code: `type PublicUser = Omit<User, "password">;
type UserPatch = Partial<Omit<User, "id">>;
type UserSummary = Pick<User, "id" | "name">;
type RoleCount = Record<User["role"], number>;
// { admin: number; user: number }

function updateUser(id: number, patch: UserPatch): PublicUser {
  // ...merge and save...
  return { id, name: "Asha", email: "a@x.com", role: "user" };
}
updateUser(1, { name: "Asha S" });          // ok
updateUser(1, { id: 5 });                   // error: id not allowed

async function loadUsers() {
  return [{ id: 1, name: "A" }] as Pick<User, "id" | "name">[];
}
type Loaded = Awaited<ReturnType<typeof loadUsers>>;
// Pick<User, "id" | "name">[]`, notes: [{ line: 1, text: 'Never leak password in API responses — encode it in the type' }, { line: 2, text: 'Compose utilities: no id, everything optional' }, { line: 4, text: 'User["role"] is an indexed-access type' }, { line: 17, text: 'Derive from real code so types never drift from it' }] },
        { t: 'h3', text: 'The union and function helpers' },
        { t: 'p', text: 'The first group of utilities reshapes objects. A second group works on **unions**, and a third reads information out of **function types**. These save you from retyping what already exists, especially with functions from a library that does not export its types.' },
        { t: 'code', lang: 'ts', title: 'union-and-function-helpers.ts', code: `type Status = "draft" | "review" | "published" | "archived";

type Visible = Exclude<Status, "draft" | "archived">;
// "review" | "published"
type Final = Extract<Status, "published" | "deleted">;
// "published"
type Name = NonNullable<string | null | undefined>;   // string

function createOrder(userId: number, items: string[]) {
  return { orderId: "o-1", userId, items };
}

type Args = Parameters<typeof createOrder>;
// [userId: number, items: string[]]
type Order = ReturnType<typeof createOrder>;
// { orderId: string; userId: number; items: string[] }

const args: Args = [7, ["pen"]];
const order: Order = createOrder(...args);`, notes: [{ line: 3, text: 'Remove members from a union' }, { line: 5, text: 'Keep only what appears on both sides' }, { line: 13, text: 'The parameter list as a tuple' }, { line: 15, text: 'No need to write the result shape by hand' }] },
        { t: 'callout', kind: 'warn', title: 'Utility types are shallow', text: '`Readonly<Config>` stops `config.db = other`, but `config.db.port = 1` is still allowed. `Partial` is the same: only the first level becomes optional. The next lecture shows a recursive version.' },
        { t: 'code', lang: 'ts', title: 'omit-gotcha.ts', code: `type User = { id: number; name: string; password: string };

type Leaky = Omit<User, "pasword">;     // typo, but no error
const u: Leaky = { id: 1, name: "A", password: "x" };  // still there

type Safe = Pick<User, "nmae">;         // error: not a key

type StrictOmit<T, K extends keyof T> = Omit<T, K>;
type Caught = StrictOmit<User, "pasword">;   // error: not a key`, notes: [{ line: 3, text: 'Nothing was removed' }, { line: 6, text: 'Pick does check its keys' }, { line: 8, text: 'A one-line helper that closes the hole' }] },
        { t: 'hand', text: '`Pick` checks its keys, `Omit` does not. A typo like `Omit<User, "pasword">` silently keeps the password in your "public" type. This is a famous gotcha.' },
        { t: 'quiz', q: 'Which type is best for the body of a PATCH /users/:id request where any field except `id` may be sent?', options: ['`Partial<User>`', '`Partial<Omit<User, "id">>`', '`Pick<User, "id">`', '`Required<User>`'], answer: 1, why: 'Omit removes id (not editable), Partial makes the remaining fields optional.' },
        { t: 'h3', text: 'Record as a completeness check' },
        { t: 'p', text: 'Using `Record` with a union of keys means every member needs an entry. It is a very practical way to make sure labels, colours or handlers are not forgotten when a new value is added.' },
        { t: 'code', lang: 'ts', title: 'status-labels.ts', code: `const statuses = ["pending", "paid", "shipped"] as const;
type Status = (typeof statuses)[number];

const labels: Record<Status, string> = {
  pending: "Waiting for payment",
  paid: "Packing",
  shipped: "On the way",
};

const colours: Record<Status, string> = {   // error: no shipped
  pending: "amber",
  paid: "blue",
};

function isStatus(s: string): s is Status {
  return (statuses as readonly string[]).includes(s);
}`, notes: [{ line: 1, text: 'One list gives both a runtime array and a type' }, { line: 10, text: 'A missing member is reported immediately' }, { line: 15, text: 'The same array validates text from outside' }] },
        { t: 'h', text: 'Mapped types' },
        { t: 'p', text: 'A **mapped type** loops over a union of keys and builds a new object type: `{ [K in Keys]: ... }`. Read it like a `for...of` loop that runs at type-checking time. This is how `Partial`, `Readonly` and `Pick` are written.' },
        { t: 'diagram', kind: 'cells', title: 'MyPartial<{ id: number; name: string }>, one key at a time', rows: [{ label: 'keyof T', cells: ['"id"', '"name"'] }, { label: 'T[K]', cells: ['number', 'string'] }, { label: 'result', cells: ['id?: number', 'name?: string'] }] },
        { t: 'hand', text: 'Read `[K in keyof T]` as a `for` loop that runs while type-checking: "for each property name K in T, make a property K". `T[K]` is "the type it had before". Add `?` or `readonly` inside the loop and every property gets it.' },
        { t: 'code', lang: 'ts', title: 'mapped.ts', code: `type MyPartial<T> = { [K in keyof T]?: T[K] };
type MyReadonly<T> = { readonly [K in keyof T]: T[K] };
type MyPick<T, K extends keyof T> = { [P in K]: T[P] };

// Modifiers: + / - add or remove ? and readonly
type Mutable<T> = { -readonly [K in keyof T]: T[K] };
type Concrete<T> = { [K in keyof T]-?: T[K] };

// Key remapping with "as". string & K keeps only string keys
type Getters<T> = {
  [K in keyof T as \`get\${Capitalize<string & K>}\`]: () => T[K];
};
type UserGetters = Getters<Pick<User, "id" | "name">>;
// { getId: () => number; getName: () => string }`, notes: [{ line: 1, text: 'K in keyof T: iterate every key; ? makes it optional' }, { line: 6, text: '-readonly removes the modifier' }, { line: 7, text: '-? removes optionality (this is Required)' }, { line: 11, text: 'as renames each key (template literal types: next lecture)' }] },
        { t: 'p', text: 'Mapped types are useful in everyday code too. When two objects must always have the same keys, derive one from the other and the compiler keeps them in step.' },
        { t: 'code', lang: 'ts', title: 'form-errors.ts', code: `type SignupForm = { email: string; password: string; age: number };

type FormErrors<T> = { [K in keyof T]?: string };
type Validators<T> = { [K in keyof T]: (value: T[K]) => boolean };

const errors: FormErrors<SignupForm> = { email: "Invalid email" };

const rules: Validators<SignupForm> = {
  email: (v) => v.includes("@"),
  password: (v) => v.length >= 8,
  age: (v) => v >= 18,
};`, notes: [{ line: 3, text: 'Same keys, every value an optional message' }, { line: 4, text: 'Each rule receives the type of its own field' }, { line: 8, text: 'Add a form field and this object errors until updated' }] },
        { t: 'steps', items: [{ title: 'Start with Omit<User, "id">', text: 'The built-in definition is `Pick<T, Exclude<keyof T, K>>`.' }, { title: 'keyof User', text: '`"id" | "name" | "email" | "password" | "role"`' }, { title: 'Exclude removes "id"', text: '`"name" | "email" | "password" | "role"`' }, { title: 'Pick keeps those keys', text: 'A mapped type walks the four keys and copies each property type.' }] },
        { t: 'table', title: 'A few more built-ins', head: ['Utility', 'Gives you'], rows: [['`InstanceType<typeof Cls>`', 'The type that `new Cls()` creates'], ['`ConstructorParameters<typeof Cls>`', 'The constructor arguments as a tuple'], ['`Uppercase<S>`, `Lowercase<S>`', 'A string literal type in another case'], ['`NoInfer<T>`', 'Stops a position from deciding `T` (see Generics)']] },
        { t: 'quiz', q: 'You add `"cancelled"` to a `Status` union. Which declaration will report an error until you update it?', options: ['`Record<Status, string>`', '`Partial<Record<Status, string>>`', '`Record<string, string>`', '`Status[]`'], answer: 0, why: '`Record<Status, string>` requires an entry for every member. The others allow keys to be missing.' },
        { t: 'callout', kind: 'tip', title: 'Where to derive from', text: 'Pick one **source of truth** (a model type, a constant object, a function) and derive everything else. If two types describe the same data and are typed by hand, they will drift apart.' },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'From one `User` type (`id`, `name`, `email`, `passwordHash`), derive `PublicUser`, `NewUser` (no `id`) and `UserPatch` (all optional, no `id`) without retyping any field. Correct result: adding `phone` to `User` appears in all three, and `PublicUser` never offers `passwordHash` in autocomplete.' },
        { t: 'qa', title: 'Interview round', items: [{ q: 'How would you implement `Partial<T>` yourself?', a: '`type MyPartial<T> = { [K in keyof T]?: T[K] }`. A mapped type over the keys of T that adds the optional modifier.' }, { q: 'Difference between `Omit` and `Exclude`?', a: '`Omit<T, K>` removes **properties** from an object type. `Exclude<U, X>` removes **members** from a union type.' }, { q: 'How do you get a union type from an array of constants?', a: 'Declare it `as const` and use `(typeof arr)[number]`.' }, { q: 'Is `Partial` or `Readonly` deep?', a: 'No. They only change the top level. Nested objects keep their original modifiers unless you write a recursive type.' }] },
        { t: 'keypoints', items: ['Derive types instead of repeating them: `Partial`, `Pick`, `Omit`, `Record`, `ReturnType`, `Awaited`.', '`typeof`, `keyof` and `T[K]` turn values and shapes into types.', 'Mapped types `{ [K in keyof T]: ... }` power Partial/Readonly/Pick; `-?` and `-readonly` remove modifiers; `as` remaps keys.', '`Pick` checks its keys but `Omit` does not.', 'Utility types change only the top level of an object.'] },
      ],
    },

    // ───────────────────────── 7 ─────────────────────────
    {
      id: 'conditional-template-types', title: 'Conditional, infer & template literal types', minutes: 21, part: 'Part 3 · Advanced typing',
      summary: 'Types that make decisions, pull pieces out of other types, and build strings. The machinery behind library typings.',
      blocks: [
        { t: 'h', text: 'Types that make decisions' },
        { t: 'p', text: 'A **conditional type** is an `if` for types, written like the JavaScript ternary: `A extends B ? X : Y`. Here `extends` is a question: "can every value of A be used where a B is expected?" If yes, the result is `X`, otherwise `Y`.' },
        { t: 'analogy', title: 'In real life', text: 'A sorting machine at a post office reads each parcel and sends it down one of two belts. A conditional type reads the type you give it and chooses which type comes out.' },
        { t: 'code', lang: 'ts', title: 'conditional.ts', code: `type IsString<T> = T extends string ? true : false;

type A = IsString<"hi">;     // true
type B = IsString<42>;       // false

type IdLabel<T> = T extends number ? "numeric" : "text";

function labelFor<T extends number | string>(id: T): IdLabel<T> {
  const label = typeof id === "number" ? "numeric" : "text";
  return label as IdLabel<T>;
}

const x = labelFor(7);       // "numeric"
const y = labelFor("A7");    // "text"`, notes: [{ line: 1, text: 'A type with a slot, and a yes/no question about it' }, { line: 8, text: 'The return type now depends on the argument type' }, { line: 10, text: 'TS cannot verify an open conditional, so assert once' }] },
        { t: 'h', text: 'infer: capture a piece' },
        { t: 'p', text: 'Inside the `extends` part you can write `infer U`. It means "whatever is in this position, call it `U`". You can then use `U` in the true branch.' },
        { t: 'hand', text: '`infer` is the blank in a pattern. You say "if this looks like **an array of something**, tell me the something". TypeScript lines your pattern up against the real type and whatever falls in the blank gets the name `U`. If the shape does not match, you get the other branch.' },
        { t: 'code', lang: 'ts', title: 'infer.ts', code: `type ElementOf<T> = T extends (infer U)[] ? U : never;
type E = ElementOf<string[]>;            // string

type Unwrap<T> = T extends Promise<infer V> ? V : T;
type P = Unwrap<Promise<number>>;        // number
type Q = Unwrap<boolean>;                // boolean

type Fn = (...args: any[]) => any;
type MyReturn<F extends Fn> =
  F extends (...args: any[]) => infer R ? R : never;
type R = MyReturn<() => Promise<string>>;   // Promise<string>

type FirstArg<F> =
  F extends (first: infer A, ...rest: any[]) => any ? A : never;
type G = FirstArg<(id: number, name: string) => void>;  // number`, notes: [{ line: 1, text: 'If T is some array, name its item type U' }, { line: 4, text: 'The idea behind Awaited, one level only' }, { line: 10, text: 'The idea behind ReturnType' }, { line: 14, text: 'infer can sit in a parameter position too' }] },
        { t: 'diagram', kind: 'flow', title: 'Evaluating ElementOf<string[]>', steps: [{ label: 'T', sub: 'string[]', tone: 'cyan' }, { label: 'Match', sub: 'against (infer U)[]', tone: 'violet' }, { label: 'U', sub: 'captured: string', tone: 'amber' }, { label: 'Result', sub: 'string', tone: 'green' }], edges: ['compare shapes', 'it fits', 'true branch'] },
        { t: 'quiz', q: 'Given `type Unwrap<T> = T extends Promise<infer V> ? V : T`, what is `Unwrap<Promise<Promise<string>>>`?', options: ['string', 'Promise<string>', 'never', 'unknown'], answer: 1, why: 'The condition runs once and removes one layer. The built-in `Awaited` calls itself again to remove every layer.' },
        { t: 'h', text: 'Distribution over unions' },
        { t: 'p', text: 'There is one surprise. When the checked type is a **naked type parameter** (just `T`, not wrapped in anything) and you pass a union, the condition runs once **per member** and the results are joined. This is called **distribution**.' },
        { t: 'diagram', kind: 'tree', title: 'ToArray<string | number>', root: { label: 'string | number', sub: 'split up', children: [{ label: 'string', sub: 'gives string[]' }, { label: 'number', sub: 'gives number[]' }] }, caption: 'The results are joined: string[] | number[]' },
        { t: 'hand', text: 'With a union, the question is asked **once per member**, not once for the whole lot: string gives `string[]`, number gives `number[]`, and the answers are joined. So you get "an array of strings or an array of numbers", not one mixed array. Wrap both sides in `[ ]` to ask once.' },
        { t: 'code', lang: 'ts', title: 'distribution.ts', code: `type ToArray<T> = T extends unknown ? T[] : never;
type X = ToArray<string | number>;    // string[] | number[]

type ToArrayAll<T> = [T] extends [unknown] ? T[] : never;
type Y = ToArrayAll<string | number>; // (string | number)[]

type MyExclude<T, U> = T extends U ? never : T;
type Z = MyExclude<"a" | "b" | "c", "a">;   // "b" | "c"`, notes: [{ line: 1, text: 'Naked T: runs once for each union member' }, { line: 4, text: 'Wrapping both sides in [ ] switches that off' }, { line: 7, text: 'never vanishes from a union, so members get dropped' }] },
        { t: 'callout', kind: 'warn', title: 'Omit and unions', text: '`Omit` does not distribute. Applied to a discriminated union it keeps only the **shared** keys and loses the variant fields. The fix is a small helper: `type DistOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;`.' },
        { t: 'h', text: 'Template literal types' },
        { t: 'p', text: 'JavaScript template strings build text at runtime. **Template literal types** use the same backtick syntax to describe which strings are allowed.' },
        { t: 'code', lang: 'ts', title: 'template-literals.ts', code: `type Method = "get" | "post";
type Resource = "users" | "orders";
type Endpoint = \`\${Method}:/\${Resource}\`;
// "get:/users" | "get:/orders" | "post:/users" | "post:/orders"

type EventName<T extends string> = \`on\${Capitalize<T>}\`;
type ClickEvt = EventName<"click">;   // "onClick"

type CssSize = \`\${number}px\` | \`\${number}rem\`;
const w: CssSize = "12px";
const bad: CssSize = "12em";          // error

type ParamOf<S> = S extends \`\${string}:\${infer P}\` ? P : never;
type Id = ParamOf<"/users/:userId">;  // "userId"`, notes: [{ line: 3, text: 'Unions inside a template give every combination' }, { line: 6, text: 'Also: Uppercase, Lowercase, Uncapitalize' }, { line: 9, text: 'Any number followed by a unit' }, { line: 13, text: 'infer works inside strings: parse a route' }] },
        { t: 'h3', text: 'Combining the tools: pick keys by value type' },
        { t: 'p', text: 'A common task is "give me only the text fields". Remapping with `as` plus a conditional type does it: a key renamed to `never` is dropped from the result.' },
        { t: 'code', lang: 'ts', title: 'pick-by-type.ts', code: `type PickByType<T, V> = {
  [K in keyof T as T[K] extends V ? K : never]: T[K];
};

type Product = {
  id: number;
  title: string;
  brand: string;
  price: number;
};

type TextFields = PickByType<Product, string>;
// { title: string; brand: string }

function search(p: Product, field: keyof TextFields, q: string) {
  return p[field].toLowerCase().includes(q);
}`, notes: [{ line: 2, text: 'Keep the key only if its value type matches' }, { line: 12, text: 'id and price are gone' }, { line: 15, text: 'Only searchable fields can be passed' }] },
        { t: 'steps', items: [{ title: 'Visit "id"', text: '`number extends string` is false, so the key becomes `never` and is removed.' }, { title: 'Visit "title"', text: '`string extends string` is true, so the key stays.' }, { title: 'Visit "brand"', text: 'True again, it stays.' }, { title: 'Visit "price"', text: 'False, removed.' }] },
        { t: 'h', text: 'Recursive types' },
        { t: 'p', text: 'A type may refer to itself. That describes nested data such as JSON, and lets a mapped type reach every level of an object.' },
        { t: 'code', lang: 'ts', title: 'recursive.ts', code: `type Json =
  | string | number | boolean | null
  | Json[]
  | { [key: string]: Json };

type DeepReadonly<T> = T extends (...args: any[]) => any
  ? T
  : T extends object
    ? { readonly [K in keyof T]: DeepReadonly<T[K]> }
    : T;

type Config = DeepReadonly<{ db: { port: number } }>;
declare const cfg: Config;
cfg.db.port = 1;          // error: read-only, even when nested`, notes: [{ line: 1, text: 'Every shape valid JSON can take' }, { line: 6, text: 'Leave functions as they are' }, { line: 9, text: 'Objects: apply the same type to every property' }, { line: 13, text: 'declare: pretend this value exists, emit nothing' }] },
        { t: 'h3', text: 'Worked example: parameters from a route string' },
    { t: 'p', text: '`ParamOf` earlier found one parameter. Real routes have several, so the type has to call itself on the rest of the string, just as a recursive function would.' },
    { t: 'code', lang: 'ts', title: 'routes.ts', code: `type Params<S extends string> =
  S extends \`\${string}:\${infer P}/\${infer Rest}\`
    ? P | Params<Rest>
    : S extends \`\${string}:\${infer P}\`
      ? P
      : never;

type A = Params<'/users/:userId/orders/:orderId'>;
type B = Params<'/health'>;

function link<S extends string>(path: S, values: Record<Params<S>, string>) {
  return path.replace(/:(\\w+)/g, (_, key) => values[key as Params<S>]);
}

link('/users/:userId', { userId: '7' });
link('/users/:userId', { id: '7' });       // error: 'id' does not exist`, notes: [
      { line: 2, text: 'A parameter followed by more path: keep P and look at the Rest' },
      { line: 4, text: 'The last parameter: nothing comes after it' },
      { line: 8, text: '"userId" | "orderId"' },
      { line: 9, text: 'never: there are no parameters' },
      { line: 11, text: 'The values object must have exactly the names found in the path' },
    ] },
    { t: 'diagram', kind: 'flow', direction: 'col', title: 'How A is worked out', steps: [
      { label: "'/users/:userId/orders/:orderId'", sub: 'first pattern matches: P = userId, Rest = orders/:orderId', tone: 'violet' },
      { label: "Params<'orders/:orderId'>", sub: 'no slash after the colon, so the second pattern matches', tone: 'cyan' },
      { label: 'P = orderId', sub: 'recursion stops', tone: 'amber' },
      { label: '"userId" | "orderId"', sub: 'the pieces joined into a union', tone: 'green' },
    ] },
        { t: 'h', text: 'A real use: a typed event hub' },
        { t: 'p', text: 'Here is where these ideas pay off. We list each event name with the data it carries, once. Then the compiler checks every publisher and listener against that list.' },
        { t: 'code', lang: 'ts', title: 'event-hub.ts', code: `type Events = {
  login: { userId: number };
  logout: undefined;
  purchase: { total: number };
};

type HandlerName = \`on\${Capitalize<keyof Events>}\`;
// "onLogin" | "onLogout" | "onPurchase"

type WithData = {
  [K in keyof Events]: Events[K] extends undefined ? never : K;
}[keyof Events];          // "login" | "purchase"

function emit<K extends keyof Events>(name: K, data: Events[K]) {
  console.log(name, data);
}

emit("login", { userId: 7 });
emit("purchase", { userId: 7 });     // error: wrong data
emit("signup", { userId: 7 });       // error: unknown event`, notes: [{ line: 1, text: 'The single source of truth' }, { line: 7, text: 'Build related names from the keys' }, { line: 12, text: 'Map, then read all values: never ones disappear' }, { line: 14, text: 'The event name decides what data is allowed' }] },
        { t: 'table', title: 'Which tool for which job', head: ['You want to', 'Use', 'Built-in example'], rows: [['Change every property', 'Mapped type', '`Partial`, `Readonly`'], ['Filter a union', 'Conditional + `never`', '`Exclude`, `Extract`'], ['Pull a part out of a type', 'Conditional + `infer`', '`ReturnType`, `Awaited`'], ['Describe string patterns', 'Template literal', '`Capitalize`'], ['Handle nesting', 'Recursion', '`Awaited`']] },
        { t: 'diagram', kind: 'tree', title: 'How the pieces relate', root: { label: 'Type-level toolbox', children: [{ label: 'Query operators', sub: 'typeof, keyof, T[K]', children: [{ label: 'feed the rest' }] }, { label: 'Mapped types', sub: '{ [K in keyof T]: ... }', children: [{ label: 'Partial' }, { label: 'Readonly' }, { label: 'Pick / Record' }] }, { label: 'Conditional types', sub: 'A extends B ? X : Y + infer', children: [{ label: 'Exclude / Extract' }, { label: 'ReturnType / Parameters' }, { label: 'Awaited' }] }, { label: 'Template literals', sub: '`on${string}`', children: [{ label: 'Capitalize etc.' }] }] } },
        { t: 'callout', kind: 'tip', title: 'When to stop', text: 'Clever type puzzles are fun, but unreadable types can cost a team more than the bugs they prevent. In application code, stay with utility types and simple generics. Save recursive conditional types for shared libraries.' },
        { t: 'hand', text: 'To debug a complex type, hover over a type alias that uses it with a concrete input. Build it one line at a time and check each step.' },
        { t: 'quiz', q: 'What is `Extract<"a" | "b" | 1, string>`?', options: ['"a" | "b"', '1', 'string', 'never'], answer: 0, why: '`Extract` distributes over the union and keeps the members assignable to `string`.' },
        { t: 'table', title: 'Surprises with never and any', head: ['Expression', 'Result', 'Why'], rows: [['`IsString<never>`', '`never`', '`never` is an empty union, so nothing runs'], ['`IsString<any>`', '`boolean`', '`any` takes both branches'], ['`IsString<string | 1>`', '`boolean`', 'true and false from the two members']] },
        { t: 'callout', kind: 'mistake', title: 'Types are not code', text: 'A conditional type does no work at runtime. `IsString<T>` cannot be used in an `if`. To branch while the program runs you still need `typeof`, `in` or a guard.' },
        { t: 'table', title: 'Why my clever type does not work', head: ['Symptom', 'Cause', 'Fix'], rows: [
      ['You get `string[] | number[]` but wanted one mixed array', 'The condition distributed over the union', 'Wrap both sides: `[T] extends [U]`'],
      ['The result is `never`', 'The pattern did not match, or the input was `never`', 'Test the type with one concrete input at a time'],
      ['Hover shows the alias name, not the result', 'The editor keeps the short form', 'Assign a wrong value to it and read the error, as with `const x: A = 1`'],
      ['`Type instantiation is excessively deep`', 'Recursion with no reachable stop, or very long input', 'Add a base case, or simplify the type'],
      ['The return inside a generic function needs `as`', 'TypeScript cannot resolve a condition while `T` is still unknown', 'Assert once inside, or use function overloads'],
    ] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Write `Getters<T>` that turns `{ name: string; age: number }` into `{ getName: () => string; getAge: () => number }`, using a mapped type with `as` and a template literal. Correct result: hovering shows both getters, and `getters.getAge().toUpperCase()` is an error. Hint: the key is `get${Capitalize<K & string>}`.' },
        { t: 'qa', title: 'Interview round', items: [{ q: 'What does `infer` do?', a: 'Inside the `extends` clause of a conditional type, `infer R` declares a type variable that TypeScript fills from the matched position, so you can extract return types, element types or promise values.' }, { q: 'What is a distributive conditional type?', a: 'A conditional type over a naked type parameter. When given a union it is applied to each member separately and the results are unioned. Wrap in a tuple to prevent it.' }, { q: 'How would you write `NonNullable` yourself?', a: '`type MyNonNullable<T> = T extends null | undefined ? never : T`. The built-in one is now written `T & {}`, which has the same effect.' }] },
        { t: 'keypoints', items: ['`A extends B ? X : Y` chooses a type; `extends` means "is assignable to".', '`infer` captures part of the matched type.', 'A naked type parameter distributes over unions; `[T]` stops it.', 'Template literal types describe string patterns and can be parsed with `infer`.', 'Types can be recursive; keep that mostly for library code.'] },
      ],
    },

    // ───────────────────────── 8 ─────────────────────────
    {
      id: 'classes-modules', title: 'Classes, modules & declaration files', minutes: 27, part: 'Part 4 · Real projects',
      summary: 'Access modifiers, abstract classes, parameter properties, ES modules, import type, .d.ts and @types.',
      blocks: [
        { t: 'h', text: 'Classes with types' },
        { t: 'p', text: 'JavaScript classes work as usual. TypeScript adds **field declarations**, **access modifiers**, `readonly`, `abstract`, and `implements`. Under `strictPropertyInitialization`, every field must be assigned in the constructor or have an initialiser.' },
        { t: 'p', text: 'An **access modifier** is a keyword that says who may use a member. **Encapsulation** means keeping internal data hidden so outside code can only go through your methods. A **field** is a variable that belongs to each object.' },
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
acc.balance = 1_000_000;       // error: 'balance' is private`, notes: [{ line: 2, text: 'Assignable only here or in the constructor' }, { line: 3, text: 'Only code inside this class (checked, not enforced)' }, { line: 4, text: 'This class and its subclasses' }, { line: 16, text: 'Returning this allows chaining calls' }, { line: 19, text: 'A getter gives read access with no way to write' }, { line: 27, text: 'A compile error only: private is erased' }], output: '750' },
        { t: 'callout', kind: 'warn', title: 'private vs #private', text: 'TS `private` is erased, so at runtime the field is still a normal property that anyone can read. JavaScript\'s `#balance` is truly private (enforced by the engine). Use `#` when you need real encapsulation.' },
        { t: 'hand', text: 'TypeScript `private` is a "Staff only" sign: the compiler stops you walking in, but the door is not locked once the program runs. `#field` is a locked door that JavaScript itself enforces. For secrets that must not leak at runtime, use the lock.' },
        { t: 'table', title: 'Modifier cheat-sheet', head: ['Modifier', 'Accessible from', 'Runtime enforced?'], rows: [['`public` (default)', 'everywhere', 'n/a'], ['`protected`', 'class + subclasses', 'no'], ['`private`', 'class only', 'no'], ['`#field`', 'class only', '**yes**'], ['`readonly`', 'read anywhere, write in constructor', 'no'], ['`static`', 'on the class itself, not instances', 'yes (normal JS)']] },
        { t: 'code', lang: 'ts', title: 'private-and-setter.ts', code: `class Wallet {
  private hint = "visible at runtime";
  #pin = "4321";
  #balance = 0;

  get balance() { return this.#balance; }
  set balance(value: number) {
    if (value < 0) throw new RangeError("cannot be negative");
    this.#balance = value;
  }
}

const w = new Wallet();
w.balance = 100;                 // runs the setter
console.log(JSON.stringify(w));  // only "hint" appears
console.log(w["hint"]);          // brackets slip past private`, notes: [{ line: 3, text: 'JavaScript private field: hidden for real' }, { line: 7, text: 'A setter can validate before saving' }, { line: 15, text: 'TypeScript private is an ordinary property' }], output: `{"hint":"visible at runtime"}
visible at runtime` },
        { t: 'analogy', title: 'A bank branch', text: '`public` is the front counter anyone can use. `private` is the vault: only the branch itself goes in. `protected` is the staff room, open to this branch and the branches built from it. An `interface` is the list of services every branch promises to offer.' },
        { t: 'h3', text: 'Parameter properties, implements, abstract' },
        { t: 'list', items: ['`implements SomeInterface` asks the compiler to check that the class has everything the interface lists.', 'An **abstract class** is a half-finished base class: you cannot create it, only extend it.', 'A **parameter property** is a modifier written on a constructor parameter, which creates and fills a field for you.'] },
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

const s = new Shape();      // error: cannot create abstract class
console.log(new Circle(2).describe());`, notes: [{ line: 5, text: 'implements: the class must satisfy the shape' }, { line: 11, text: 'Declares the fields and assigns them in one line' }, { line: 17, text: 'No body: every subclass must provide it' }, { line: 26, text: 'An abstract class cannot be created directly' }], output: 'area = 12.6' },
        { t: 'callout', kind: 'tip', title: 'Swapping parts becomes easy', text: 'Handing a class the things it needs from outside is called **dependency injection**. Because `Service` depends on the `Logger` *interface*, a test can pass a fake `{ log() {} }`. Structural typing means no class hierarchy is needed. (Parameter properties are non-erasable syntax; skip them if you use Node type stripping.)' },
        { t: 'h3', text: 'override, and two implements surprises' },
        { t: 'code', lang: 'ts', title: 'override.ts', code: `class Notifier {
  send(message: string) { console.log(message); }
}

class EmailNotifier extends Notifier {
  override send(message: string) { console.log("Email:", message); }
  override sendAll() {}      // error: base has no sendAll
}

interface Greeter { greet(name: string): string }

class Bot implements Greeter {
  greet(name) {              // error: name is implicitly any
    return "Hi " + name;
  }
}`, notes: [{ line: 6, text: 'States the intent to replace a parent method' }, { line: 7, text: 'Catches typos and renamed parent methods' }, { line: 13, text: 'implements only checks; it does not supply types' }] },
        { t: 'p', text: 'Turn on `noImplicitOverride` to make the `override` keyword compulsory. Also remember that a class name is two things at once: a **value** you can call with `new`, and a **type** describing its instances.' },
        { t: 'table', title: 'interface or abstract class?', head: ['Question', 'interface', 'abstract class'], rows: [['Exists at runtime?', 'No', 'Yes'], ['Can hold working code?', 'No', 'Yes'], ['How many can a class use?', 'Many', 'One'], ['Works with `instanceof`?', 'No', 'Yes']] },
        { t: 'callout', kind: 'info', title: 'Classes are compared by shape too', text: 'Two classes with the same public members are interchangeable. Adding a `private`, `protected` or `#` member changes that: a value then has to come from that class (or a subclass) to fit.' },
        { t: 'h', text: 'Decorators' },
        { t: 'p', text: "A **decorator** is a function written with `@` above a class or class member. It can wrap or register the thing below it. You will read them constantly in Angular and NestJS: `@Component`, `@Injectable`, `@Get`. TypeScript 5.0 added support for the **standard** decorators, with no flag needed." },
        { t: 'code', lang: 'ts', title: 'A logging method decorator', code: `function logged<This, Args extends unknown[], Return>(
  method: (this: This, ...args: Args) => Return,
  context: ClassMethodDecoratorContext<This, (this: This, ...args: Args) => Return>,
) {
  return function (this: This, ...args: Args): Return {
    console.log('calling ' + String(context.name), args);
    return method.apply(this, args);
  };
}

class PriceService {
  rate = 1.18;

  @logged
  withTax(amount: number) {
    return Math.round(amount * this.rate);
  }
}

console.log(new PriceService().withTax(100));`, output: `calling withTax [ 100 ]
118`, notes: [
          { line: 3, text: 'context describes what is decorated: its name, kind and more' },
          { line: 5, text: 'The returned function replaces the method. A normal function keeps this' },
          { line: 14, text: 'Applied once, when the class is defined, not on each call' },
        ] },
        { t: 'callout', kind: 'info', title: 'Two kinds of decorators', text: "Many existing Angular and NestJS projects set `experimentalDecorators` in `tsconfig.json`. That is the older design, with different function signatures; it also allows decorating parameters. A decorator written for one style usually does not work in the other, so follow what your framework's project uses. Decorators also need a compile step: Node's built-in type stripping cannot run them." },
        { t: 'h', text: 'Modules' },
        { t: 'p', text: 'Any file with a top-level `import` or `export` is a **module** with its own scope. Files without are *scripts* whose declarations leak into the global scope — a classic reason for the error "Cannot redeclare block-scoped variable". Add `export {}` to force module mode.' },
        { t: 'p', text: 'You know `import` and `export` from JavaScript. TypeScript adds one thing: you can also export and import **types**. Node has two module systems, the modern **ESM** (`import`) and the older **CommonJS** (`require`); the `module` setting decides which rules apply.' },
        { t: 'codetabs', tabs: [{ label: 'models.ts', lang: 'ts', code: `export interface Course { id: number; title: string }
export type CourseId = Course["id"];
export const MAX_SEATS = 60;
export default class Enrollment {}`, notes: [{ line: 1, text: 'Types are exported like values, then vanish' }] }, { label: 'app.ts', lang: 'ts', code: `import Enrollment, { MAX_SEATS } from "./models.js";
import type { Course } from "./models.js";
import { type CourseId } from "./models.js";

export type { Course };`, notes: [{ line: 1, text: 'With module nodenext you write .js, the emitted name' }, { line: 2, text: 'Removed completely from the output' }, { line: 3, text: 'The type modifier can also go on one name' }] }] },
        { t: 'table', title: 'What to write after the path', head: ['Your setup', 'Relative import'], rows: [['`tsc` output run by Node', '`"./models.js"`'], ['Bundler (Vite and friends)', '`"./models"` works'], ['Node running `.ts` directly', '`"./models.ts"` (set `allowImportingTsExtensions` and `noEmit`)'], ['`.ts` imports, still emitting JS', 'Add `rewriteRelativeImportExtensions` (TS 5.7+)']] },
        { t: 'callout', kind: 'info', title: 'Why import type exists', text: 'Under `verbatimModuleSyntax` (recommended) or `isolatedModules`, tools that compile one file at a time cannot know whether an import is a type or a value. Marking types with `import type` removes the ambiguity and avoids pulling code you only need for typing.' },
        { t: 'quiz', q: 'What happens to `import type { Course } from "./models"` in the emitted JavaScript?', options: ['It becomes a `require` call', 'It copies the interface into the file', 'It causes a runtime error', 'It is removed completely'], answer: 3, why: 'import type brings in only types, which do not exist at runtime, so the whole statement is erased.' },
        { t: 'diagram', kind: 'graph', title: 'Imports form a graph of files', nodes: [
      { id: 'm', label: 'main.ts', x: 10, y: 50, tone: 'violet' },
      { id: 's', label: 'userService.ts', x: 45, y: 25, tone: 'cyan' },
      { id: 't', label: 'types.ts', x: 85, y: 50, tone: 'gray' },
      { id: 'd', label: 'db.ts', x: 45, y: 80, tone: 'amber' },
    ], edges: [
      { from: 'm', to: 's', label: 'import', directed: true },
      { from: 'm', to: 'd', label: 'import', directed: true },
      { from: 's', to: 't', label: 'import type (erased)', directed: true },
      { from: 's', to: 'd', label: 'import', directed: true },
    ] },
        { t: 'h3', text: 'Mixing with CommonJS packages' },
        { t: 'p', text: 'Many older packages are written in CommonJS. In an ES module you can normally use a default import, `import pkg from "name"`, and TypeScript allows this out of the box (`esModuleInterop` is always on now). A **default export** is the one unnamed main export of a file; **named exports** are imported with braces.' },
        { t: 'table', title: 'Common import errors', head: ['Message', 'Usual cause'], rows: [['TS2307 Cannot find module', 'Not installed, or wrong path'], ['TS2835 needs an explicit file extension', 'Missing `.js` under `nodenext`'], ['TS1484 must use a type-only import', 'Add `type` (`verbatimModuleSyntax`)'], ['TS2305 has no exported member', 'Wrong name, or it is a default export']] },
        { t: 'h', text: 'Declaration files (.d.ts) and @types' },
        { t: 'p', text: 'A `.d.ts` file contains **only types**, no implementation. It tells TS what a JavaScript library looks like. Libraries written in TS ship their own `.d.ts` (the `types` field in `package.json`). For plain-JS libraries, the community maintains **DefinitelyTyped**, installed as `@types/*`.' },
        { t: 'diagram', kind: 'flow', title: 'How TS finds types for import x from "lib"', steps: [{ label: 'lib package', sub: 'ships its own .d.ts?', tone: 'violet' }, { label: '@types/lib', sub: 'community types?', tone: 'cyan' }, { label: 'Your .d.ts', sub: 'declare module?', tone: 'amber' }, { label: 'TS7016', sub: 'no types found', tone: 'red' }], edges: ['if not', 'if not', 'if not'] },
        { t: 'p', text: 'To **declare** something is to describe it without creating it: "this exists at runtime, here is its type". A declaration for a whole module is called an **ambient module**. Adding members to a type that someone else defined is called **augmentation**.' },
        { t: 'hand', text: 'A `.d.ts` file is a menu without a kitchen. It lists what a library offers and what each item takes and returns, but cooks nothing. If the menu is wrong, the checker believes it anyway and the surprise arrives at runtime.' },
        { t: 'code', lang: 'ts', title: 'math-lib.d.ts', code: `// describes a plain JavaScript package named "tiny-math"
declare module "tiny-math" {
  export function clamp(n: number, min: number, max: number): number;
  export const PI: number;
}`, notes: [{ line: 2, text: 'The name must match what you import' }, { line: 3, text: 'A signature with no body' }] },
        { t: 'codetabs', tabs: [{ label: 'global.d.ts (no imports)', lang: 'ts', code: `// Untyped library: a stub so the project compiles
declare module "legacy-chart-lib";

// A non-code import handled by your bundler
declare module "*.svg" {
  const url: string;
  export default url;
}

// A global added by a script tag
declare const APP_ENV: "dev" | "prod";

interface Window { appVersion: string }`, notes: [{ line: 2, text: 'Everything imported from it is any' }, { line: 5, text: 'A wildcard for images, CSS and similar' }, { line: 11, text: 'Describes it; emits no code' }, { line: 13, text: 'Merges with the built-in Window' }] }, { label: 'express.d.ts (a module)', lang: 'ts', code: `export {};

declare global {
  namespace Express {
    interface Request {
      userId?: string;
    }
  }
}`, notes: [{ line: 1, text: 'Makes this file a module' }, { line: 3, text: 'Needed to reach global types from a module' }, { line: 5, text: 'Merges a field into the Express request type' }] }] },
        { t: 'callout', kind: 'mistake', title: 'Do not mix the two', text: 'The moment a `.d.ts` file gets a top-level `import` or `export`, it becomes a module. Its `declare const` is then private to the file, and `declare module "legacy-chart-lib"` no longer creates a new module. Keep global declarations in a file with no imports or exports, and make sure `include` covers it. (A **namespace**, seen above, is an older way of grouping names that you mostly meet in type declarations.)' },
        { t: 'quiz', q: 'You add `import chart from "some-js-lib"` and get TS7016 "Could not find a declaration file". What is the best first step?', options: ['Set strict to false', 'Install `@types/some-js-lib` if it exists, else write a small `declare module`', 'Rename the library import to require()', 'Add // @ts-ignore everywhere'], answer: 1, why: 'Types come from the package itself, from DefinitelyTyped (`@types/...`), or from a local declaration you write.' },
        { t: 'hand', text: 'Remember: put `@types/node`, `@types/express` and `@types/react` in **devDependencies**. They are not needed at runtime, only at compile time.' },
        { t: 'h3', text: 'Other things you will see in real repos' },
        { t: 'list', items: ['**Triple-slash directives** (`/// <reference types="vite/client" />`) pull in global type definitions.', '**Project references** and `tsc --build` split big monorepos into incremental pieces.', '**Path aliases** (`"paths": { "@/*": ["./src/*"] }`) only affect type checking; your bundler or runtime must resolve them too. The old `baseUrl` option was removed in TypeScript 7.', '**`// @ts-expect-error`** is better than `@ts-ignore`: it errors if the problem later disappears.', '**Decorators** are `@name` labels placed on classes and members. The standard JavaScript proposal is supported since TS 5.0; frameworks such as Angular and NestJS may use the older `experimentalDecorators` mode.'] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Write an interface `Storage` with `get` and `set`, a class `MemoryStorage implements Storage` with a `private` Map, and export both from `storage.ts`. Import the interface with `import type`. Correct result: reading the Map from outside is a compile error, and a second class that forgets `set` fails at the `implements` line.' },
        { t: 'qa', title: 'Interview round', items: [{ q: 'Is TS `private` truly private?', a: 'Only at compile time. It is erased, so JS code (or `as any`) can still read the field. For real runtime privacy use ES `#private` fields.' }, { q: 'interface vs abstract class for contracts?', a: 'An interface is purely a type (zero runtime output) and a class can implement many. An abstract class exists at runtime, can hold shared implementation and state, but you can extend only one.' }, { q: 'What is a `.d.ts` file?', a: 'A declaration file containing only type information about JS code: shapes of functions, classes and modules. It emits nothing; it is how TS understands plain-JS libraries.' }, { q: 'What is `import type` for?', a: 'It imports a name solely for type usage and is guaranteed to be removed, which avoids accidental runtime imports and circular dependencies and works with single-file transpilers.' }] },
        { t: 'keypoints', items: ['Class features: `readonly`, `private`, `protected`, `static`, `abstract`, `implements`, parameter properties.', 'TS `private` is compile-time only; `#field` is runtime-private.', 'A file is a module only if it has top-level import/export; use `import type` for type-only imports.', '`.d.ts` files describe JS code; install `@types/*` as devDependencies or write `declare module`.', 'Prefer `@ts-expect-error` over `@ts-ignore`; augment globals with `declare global` inside a module.'] },
      ],
    },

    // ───────────────────────── 9 ─────────────────────────
    {
      id: 'errors-and-migration', title: 'Compiler errors, runtime validation & migration', minutes: 22, part: 'Part 4 · Real projects',
      summary: 'Read long errors calmly, check data that comes from outside, and move a JavaScript project to TypeScript.',
      blocks: [
        { t: 'h', text: 'Reading compiler errors without panic' },
        { t: 'p', text: 'TypeScript errors can be long, but they have a structure. The **first line** says what failed at the top level. Each indented line goes one step deeper, and the **deepest line** is usually the real cause. Read the first line (and its location) to know where, then jump to the last line to know why.' },
        { t: 'hand', text: 'A long error is one sentence told in zoom levels: "this object does not fit, **because** this property does not fit, **because** this type is wrong". Read the first line to find where you are, then jump to the last and most indented line for the real cause.' },
        { t: 'code', lang: 'ts', title: 'long-error.ts', code: `interface Order {
  id: number;
  items: { sku: string; qty: number }[];
}

const incoming = [{ sku: "A1", qty: "2" }];

const order: Order = {
  id: 1,
  items: incoming,      // error: see the output
};`, output: `error TS2322: Type '{ sku: string; qty: string; }[]' is not assignable to type '{ sku: string; qty: number; }[]'.
  Type '{ sku: string; qty: string; }' is not assignable to type '{ sku: string; qty: number; }'.
    Types of property 'qty' are incompatible.
      Type 'string' is not assignable to type 'number'.`, notes: [{ line: 6, text: 'The real mistake is here: qty is text' }, { line: 10, text: 'The error is reported here, where the two meet' }] },
        { t: 'table', title: 'Errors you will see weekly', head: ['Code', 'Message (short)', 'Usual fix'], rows: [['TS2322', 'Type X is not assignable to type Y', 'Fix the value, or widen the target type'], ['TS2345', 'Argument of type X is not assignable to parameter Y', 'Check the call site vs the function signature'], ['TS2339', 'Property p does not exist on type T', 'Typo? Narrow the union? Extend the interface?'], ['TS2532 / TS18048', 'Object / value is possibly undefined', 'Optional chaining, `??`, or a real check'], ['TS7006', 'Parameter implicitly has an any type', 'Annotate the parameter'], ['TS7053', 'Element implicitly has an any type (string index)', 'Use `keyof`, a Record, or narrow the key'], ['TS2307', 'Cannot find module', 'Install it, install `@types`, fix path/moduleResolution'], ['TS2741', 'Property x is missing in type', 'Add the property or make it optional'], ['TS2554', 'Expected N arguments, but got M', 'Check the signature / overloads']] },
        { t: 'h3', text: 'Two errors that confuse almost everyone' },
        { t: 'code', lang: 'ts', title: 'string-key.ts', code: `const prices = { tea: 10, coffee: 30 };

function priceOf(item: string) {
  return prices[item];        // error: TS7053
}

// Fix 1: only accept real keys
function priceOfKey(item: keyof typeof prices) {
  return prices[item];
}

// Fix 2: accept any string, then prove it is a key
function isItem(s: string): s is keyof typeof prices {
  return Object.hasOwn(prices, s);
}
function lookup(s: string) {
  return isItem(s) ? prices[s] : 0;
}`, notes: [{ line: 4, text: 'A string could be "juice", which is not there' }, { line: 8, text: 'Push the requirement to the caller' }, { line: 13, text: 'For text from users or URLs' }] },
        { t: 'code', lang: 'ts', title: 'object-keys.ts', code: `const marks = { maths: 90, physics: 80 };

for (const key of Object.keys(marks)) {
  marks[key];                 // error: key is just a string
}

for (const [subject, score] of Object.entries(marks)) {
  console.log(subject, score);   // string, number
}`, notes: [{ line: 3, text: 'Typed string[], because objects may hold extra keys' }, { line: 7, text: 'Usually what you wanted anyway' }] },
        { t: 'compare', left: { title: 'Silencing the error', tone: 'bad', items: ['`as any` everywhere', '`// @ts-ignore` without a reason', 'Turning `strict` off'], lang: 'ts', code: `const user = (data as any).profile.name;` }, right: { title: 'Fixing the cause', tone: 'good', items: ['Narrow with a guard or schema', '`@ts-expect-error` + comment, only when truly needed', 'Model the real shape'], lang: 'ts', code: `const result = Profile.safeParse(data);\nconst name = result.success ? result.data.name : "Guest";` } },
        { t: 'h3', text: 'Debugging tips' },
        { t: 'list', items: ['Hover in the editor: the tooltip shows the inferred type. Use `type X = typeof value` as a scratchpad.', 'Use `satisfies` / explicit annotations to move the error to the line that is actually wrong.', 'Run `tsc --noEmit --watch` in a terminal for a live error list across files.', 'If an error mentions a huge expanded type, add an intermediate named `type` alias so the message shortens.', 'Stale errors after installing `@types`? Restart the TS server in your editor.'] },
        { t: 'quiz', q: 'An error ends with: "Type \'string | undefined\' is not assignable to type \'string\'". What is the best fix?', options: ['Add `as any`', 'Handle the missing case with a check or `??`', 'Turn off `strictNullChecks`', 'Rename the variable'], answer: 1, why: 'The value really can be `undefined`. Decide what should happen then.' },
        { t: 'h3', text: 'A calm routine for a confusing error' },
        { t: 'steps', items: [{ title: 'Fix the first error first', text: 'One wrong type often causes a chain of others further down.' }, { title: 'Hover both sides', text: 'See what TypeScript thinks the value is, and what the target expects.' }, { title: 'Annotate the middle', text: 'Give an intermediate value an explicit type. The error moves to where the wrong value is created.' }, { title: 'Shrink it', text: 'Copy the few relevant lines into a scratch file or the online TypeScript Playground.' }, { title: 'Ask why, then fix', text: 'If your answer is `as`, explain to yourself why the compiler is wrong. Usually it is not.' }] },
        { t: 'diagram', kind: 'tree', title: 'Read a long error from the outside in', root: { label: "Type 'A' is not assignable to type 'B'", sub: 'the headline: which two things', tone: 'red', children: [
      { label: "Types of property 'user' are incompatible", sub: 'where to look', tone: 'amber', children: [
        { label: "Type 'string' is not assignable to type 'number'", sub: 'the real cause is the deepest line', tone: 'green' },
      ] },
    ] } },
        { t: 'h', text: 'Data from outside is unknown' },
        { t: 'p', text: 'A **boundary** is any place where data enters your program: an API response, a request body, `localStorage`, a file, an environment variable (a setting passed in from outside). Types are erased, so nothing checks these automatically. You must write a real check that runs.' },
        { t: 'diagram', kind: 'flow', title: 'Check once, at the door', steps: [{ label: 'Outside data', sub: 'unknown', tone: 'red' }, { label: 'Validator', sub: 'runs at runtime', tone: 'amber' }, { label: 'Your code', sub: 'trusted types', tone: 'green' }], edges: ['enters', 'passes'] },
        { t: 'hand', text: 'Think of airport security. You check bags **once**, at the entrance, and inside the terminal everyone can relax. Validate data where it enters, and from then on the types are trustworthy. Without that check, the type on the inside is only a hopeful label.' },
        { t: 'code', lang: 'ts', title: 'manual-check.ts', code: `type Profile = { name: string; age: number };

function isProfile(v: unknown): v is Profile {
  return (
    typeof v === "object" && v !== null &&
    "name" in v && typeof v.name === "string" &&
    "age" in v && typeof v.age === "number"
  );
}

const raw: unknown = JSON.parse('{"name":"Asha","age":"21"}');
console.log(isProfile(raw) ? raw.name : "bad data");`, notes: [{ line: 3, text: 'A guard you write by hand' }, { line: 5, text: 'Every property has to be checked' }, { line: 11, text: 'age arrives as text, which a cast would miss' }], output: 'bad data' },
        { t: 'p', text: 'This works, but the type and the check are written twice and can drift apart. A **validation library** solves that: you describe the shape once as a **schema** (an object that can check values), and derive the type from it. Zod is a popular choice; install it with `npm i zod`.' },
        { t: 'code', lang: 'ts', title: 'zod-basics.ts', code: `import * as z from "zod";

const Profile = z.object({
  name: z.string().min(2),
  email: z.email(),
  age: z.number().int().optional(),
});

type Profile = z.infer<typeof Profile>;

const result = Profile.safeParse({ name: "A", email: "nope" });

if (result.success) {
  console.log(result.data.name);        // typed and checked
} else {
  console.log(z.flattenError(result.error).fieldErrors);
}`, notes: [{ line: 3, text: 'A runtime object that knows the rules' }, { line: 9, text: 'The static type, derived from the schema' }, { line: 11, text: 'Never throws; returns success true or false' }, { line: 13, text: 'A discriminated union, so narrowing works' }] },
        { t: 'p', text: 'The same idea gives you a safe version of the typed fetch helper from the Generics lecture. Instead of choosing a type and hoping, the caller passes a schema, and the type follows from it.' },
        { t: 'code', lang: 'ts', title: 'safe-fetch.ts', code: `import * as z from "zod";

async function getValid<S extends z.ZodType>(
  url: string,
  schema: S,
): Promise<z.output<S>> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
  const body: unknown = await res.json();
  return schema.parse(body);
}

const Todo = z.object({ id: z.number(), title: z.string() });
const todos = await getValid("/api/todos", z.array(Todo));
todos[0]?.title.toUpperCase();`, notes: [{ line: 3, text: 'S is whichever schema the caller passes' }, { line: 9, text: 'Treat the response as unknown' }, { line: 10, text: 'Throws if the data does not match' }, { line: 14, text: 'The result type comes from the schema' }] },
        { t: 'callout', kind: 'tip', title: 'Environment variables', text: 'In Node, every `process.env.X` is `string | undefined`. Validate them once at startup with a schema and export the typed result. A missing setting then fails at boot, not halfway through a request.' },
        { t: 'h', text: 'Moving a JavaScript project to TypeScript' },
        { t: 'p', text: 'You do not need to rewrite everything at once. `.js` and `.ts` files can live in the same project, so you can move one file at a time and keep shipping.' },
        { t: 'steps', items: [{ title: 'Add the tools', text: 'Install `typescript`, create `tsconfig.json`, and set `allowJs: true` so `.js` files are part of the project.' }, { title: 'Check JavaScript lightly', text: 'Add `// @ts-check` at the top of one `.js` file (or set `checkJs`) to see errors before renaming anything.' }, { title: 'Rename leaf files first', text: 'Start with files that import little, such as helpers and constants. Rename to `.ts` and fix the errors.' }, { title: 'Type the boundaries', text: 'Add types and validation where data enters. Install `@types/*` for libraries that need it.' }, { title: 'Tighten', text: 'If you started with `strict: false`, enable the flags one by one, and finally `strict: true`.' }] },
        { t: 'code', lang: 'js', title: 'JSDoc types in a .js file', code: `// @ts-check

/**
 * @param {number} price
 * @param {number} [taxRate]
 * @returns {number}
 */
export function withTax(price, taxRate = 0.18) {
  return price * (1 + taxRate);
}

withTax("100");   // flagged by the checker`, notes: [{ line: 1, text: 'Turns on type checking for this file' }, { line: 4, text: 'JSDoc: types written inside a comment' }, { line: 5, text: 'Square brackets mean optional' }] },
        { t: 'table', title: 'Escape hatches, from best to worst', head: ['Tool', 'What it does', 'When'], rows: [['`unknown` + a check', 'Stays safe', 'Default choice'], ['`as SomeType`', 'Overrides the type', 'You know something TS cannot'], ['`// @ts-expect-error`', 'Silences the next line, and complains if no error exists', 'Temporary, with a reason'], ['`// @ts-ignore`', 'Silences the next line forever', 'Avoid'], ['`any`', 'Turns checking off and spreads', 'Last resort']] },
        { t: 'h3', text: 'Keeping the project honest' },
        { t: 'p', text: '**CI** (continuous integration) is a server that runs checks automatically on every change you push. Add a type check there, so a broken type can never reach the main branch unnoticed.' },
        { t: 'code', lang: 'json', title: 'package.json', code: `{
  "scripts": {
    "typecheck": "tsc --noEmit",
    "build": "tsc --noEmit && vite build",
    "test": "vitest run"
  }
}`, notes: [{ line: 3, text: 'Run this locally and in CI' }, { line: 4, text: '&& stops the build if the check fails' }, { line: 5, text: 'Test runners strip types, so they do not replace the check' }] },
        { t: 'table', title: 'Temporary settings while migrating', head: ['Setting', 'Why', 'Later'], rows: [['`allowJs: true`', 'Mix `.js` and `.ts`', 'Remove'], ['`checkJs: false`', 'No flood of errors from old files', 'Check file by file'], ['`strict: false`', 'Required: strict is the default now', 'Set to `true`']] },
        { t: 'p', text: 'A linter adds checks the compiler does not make. With **typescript-eslint**, the rules that matter most here are `no-explicit-any` and `no-floating-promises`, which flags a promise you forgot to `await`.' },
        { t: 'analogy', title: 'In real life', text: 'Migration is like renovating a house while living in it. You finish one room at a time, and the rest of the house keeps working.' },
        { t: 'hand', text: 'Count your `any`s now and then. A migration is finished when they stop appearing, not when the last file is renamed.' },
        { t: 'quiz', q: 'Why is `// @ts-expect-error` better than `// @ts-ignore`?', options: ['It runs faster', 'It reports an error once the line no longer has a problem', 'It fixes the problem', 'It only works in tests'], answer: 1, why: 'So stale suppressions do not stay hidden in the code for years.' },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Take a small JavaScript file of yours, rename it to `.ts` and turn on `strict`. Fix errors without writing `any`. Correct result: `tsc --noEmit` is silent, and every value that comes from `JSON.parse` or `fetch` is typed `unknown` and checked before use.' },
        { t: 'qa', title: 'Interview round', items: [{ q: 'How would you migrate a large JavaScript codebase?', a: 'Incrementally: add TypeScript with `allowJs`, check files with `@ts-check`, rename leaf modules first, type and validate boundaries, then tighten compiler flags, with `tsc --noEmit` in CI throughout.' }, { q: 'Why is `as User` not validation?', a: 'It is erased at build time. No code runs to compare the actual value with the type.' }] },
        { t: 'keypoints', items: ['Read an error from its first line (where) to its deepest line (why).', 'Anything from outside is `unknown` until a runtime check proves otherwise.', 'A schema library such as Zod gives one source for both the check and the type.', 'Migrate file by file with `allowJs` and `@ts-check`.', 'Prefer `@ts-expect-error` with a reason over `@ts-ignore` and `any`.'] },
      ],
    },

    // ───────────────────────── 10 ─────────────────────────
    {
      id: 'ts-in-practice', title: 'TypeScript in React & Express, plus interview prep', minutes: 27, part: 'Part 4 · Real projects',
      summary: 'Typing components, hooks, events and Express handlers, validating requests, coding challenges and a full interview round.',
      blocks: [
        { t: 'callout', kind: 'info', title: 'A preview of two later topics', text: '**React** (a library for building user interfaces) and **Express** (a library for building web servers on Node) have their own topics later. You can read this lecture now to see TypeScript at work, or come back after learning them. The interview section at the end needs neither.' },
        { t: 'h', text: 'TypeScript with React' },
        { t: 'p', text: 'Modern React + TS is mostly plain function components with a typed props object. You rarely need `React.FC`; just type the parameter.' },
        { t: 'table', title: 'React words used below', head: ['Word', 'Plain meaning'], rows: [['**Component**', 'A function that returns a piece of the screen'], ['**JSX** (`.tsx` file)', 'HTML-like syntax written inside TypeScript'], ['**Props**', 'The object of inputs passed to a component'], ['**State**', 'Data a component remembers between redraws'], ['**Hook**', 'A function such as `useState` that gives a component a feature']] },
        { t: 'code', lang: 'tsx', title: 'Button.tsx', code: `import { useState, type ReactNode, type ChangeEvent } from "react";

interface ButtonProps {
  label: string;
  variant?: "primary" | "ghost";
  onClick: (id: number) => void;
  children?: ReactNode;
}

export function Button(
  { label, variant = "primary", onClick, children }: ButtonProps,
) {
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
}`, notes: [{ line: 3, text: 'Props as an interface: the public contract' }, { line: 5, text: 'A union prop gives autocomplete and typo safety' }, { line: 11, text: 'Type the parameter; React.FC is not needed' }, { line: 21, text: 'Inferred from "" as string' }, { line: 22, text: 'null alone is not enough to infer, so say the type' }, { line: 24, text: 'Event types name the element they come from' }] },
        { t: 'table', title: 'React typing cheat-sheet', head: ['Need', 'Type'], rows: [['Children', '`ReactNode`'], ['Click handler', '`React.MouseEvent<HTMLButtonElement>`'], ['Input change', '`React.ChangeEvent<HTMLInputElement>`'], ['Form submit', '`React.SubmitEvent<HTMLFormElement>`'], ['All props of a native element', '`React.ComponentProps<"button">`'], ['Ref to DOM node', '`useRef<HTMLInputElement>(null)`'], ['Reducer actions', 'Discriminated union (`{ type: "add" } | { type: "remove"; id: number }`)'], ['Context value', '`createContext<Ctx | null>(null)` + a hook that throws if null']] },
        { t: 'callout', kind: 'info', title: 'FormEvent is deprecated', text: 'Many tutorials type a form submit handler as `React.FormEvent`. Current React type definitions mark it as deprecated; use `React.SubmitEvent` instead.' },
        { t: 'code', lang: 'tsx', title: 'hooks.tsx', code: `import { useReducer, useRef, type SubmitEvent } from "react";

type Action =
  | { type: "add"; title: string }
  | { type: "clear" };

function reducer(todos: string[], action: Action): string[] {
  switch (action.type) {
    case "add": return [...todos, action.title];
    case "clear": return [];
  }
}

export function Todos() {
  const [todos, dispatch] = useReducer(reducer, []);
  const inputRef = useRef<HTMLInputElement>(null);

  function submit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    dispatch({ type: "add", title: inputRef.current?.value ?? "" });
  }

  return (
    <form onSubmit={submit}>
      <input ref={inputRef} />
      <p>{todos.length} tasks</p>
    </form>
  );
}`, notes: [{ line: 3, text: 'Discriminated union: one shape per action' }, { line: 8, text: 'Narrowing; TS knows every case returns' }, { line: 16, text: 'Starts as null until the input appears' }, { line: 20, text: 'A wrong type name or missing title is an error' }] },
        { t: 'p', text: '**Context** is React\'s way to share a value with many components without passing props through each level. It needs a starting value, which is usually `null`, so wrap it in a small hook that removes the `null` for everyone else.' },
        { t: 'code', lang: 'tsx', title: 'auth-context.tsx', code: `import { createContext, useContext } from "react";

type Auth = { userName: string; logout: () => void };

export const AuthContext = createContext<Auth | null>(null);

export function useAuth(): Auth {
  const value = useContext(AuthContext);
  if (!value) {
    throw new Error("useAuth needs an AuthContext provider");
  }
  return value;
}`, notes: [{ line: 5, text: 'Be honest: there may be no provider' }, { line: 7, text: 'Return type has no null' }, { line: 9, text: 'Narrow once here instead of in every component' }] },
        { t: 'code', lang: 'tsx', title: 'generic-list.tsx', code: `interface ListProps<T> {
  items: T[];
  render: (item: T) => React.ReactNode;
  keyOf: (item: T) => string | number;
}

export function List<T>({ items, render, keyOf }: ListProps<T>) {
  return (
    <ul>
      {items.map((it) => <li key={keyOf(it)}>{render(it)}</li>)}
    </ul>
  );
}

// <List items={courses} keyOf={c => c.id}
//       render={c => c.title} />      // T is inferred as Course`, notes: [{ line: 1, text: 'A generic keeps a reusable component type-safe' }, { line: 7, text: 'T comes from items, which then types both callbacks' }] },
        { t: 'hand', text: 'A generic component lets the list decide the types for its helpers. Give it an array of users and `render` automatically receives a user. You did not write that anywhere else: `T` was read from `items` and carried to the other props.' },
        { t: 'h', text: 'TypeScript with Express' },
        { t: 'p', text: 'An Express server maps a method and path to a **handler**, a function that receives `req` (the incoming request) and `res` (your reply). `req.params` holds parts of the URL such as `:id`, and `req.body` holds the data sent by the client. A **DTO** (data transfer object) is the shape you send over the network. Express types need `npm i -D @types/express @types/node`.' },
        { t: 'code', lang: 'ts', title: 'server.ts', code: `import express, {
  type Request, type Response, type NextFunction,
} from "express";

interface CreateUserBody { name: string; email: string }
interface UserDto { id: string; name: string; email: string }

const app = express();
app.use(express.json());

app.post("/users", (
  req: Request<{}, UserDto, CreateUserBody>,
  res: Response<UserDto>,
) => {
  const { name, email } = req.body;
  res.status(201).json({ id: crypto.randomUUID(), name, email });
});

app.get("/users/:id", (req: Request<{ id: string }>, res) => {
  res.status(404).json({ error: \`No user \${req.params.id}\` });
});

app.use((
  err: unknown, _req: Request, res: Response, _next: NextFunction,
) => {
  const message = err instanceof Error ? err.message : "Server error";
  res.status(500).json({ error: message });
});`, notes: [{ line: 12, text: 'Slots in order: Params, ResBody, ReqBody, Query' }, { line: 15, text: 'Typed, but NOT checked at runtime' }, { line: 19, text: 'req.params.id is typed as string' }, { line: 24, text: 'Error handlers take 4 parameters; narrow err' }] },
        { t: 'callout', kind: 'warn', title: 'Types do not validate requests', text: '`Request<{}, {}, CreateUserBody>` is a claim. A client can still POST `{"name": 5}`. Validate at the boundary (Zod, Valibot, Joi, class-validator) and **derive the type from the schema** so there is one source of truth.' },
        { t: 'code', lang: 'ts', title: 'zod-boundary.ts', code: `import express from "express";
import * as z from "zod";

const app = express();
app.use(express.json());

const CreateUser = z.object({
  name: z.string().min(2),
  email: z.email(),
});
type CreateUserInput = z.infer<typeof CreateUser>;

app.post("/users", (req, res) => {
  const parsed = CreateUser.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ errors: z.flattenError(parsed.error) });
    return;
  }
  const input: CreateUserInput = parsed.data;
  res.status(201).json(input);
});`, notes: [{ line: 11, text: 'The type is derived from the schema' }, { line: 14, text: 'The real check, run on every request' }, { line: 17, text: 'Stop here so the code below only sees good data' }, { line: 19, text: 'Typed AND verified' }] },
        { t: 'diagram', kind: 'seq', title: 'Where types end and runtime begins', actors: ['Browser', 'Express handler', 'Zod schema', 'Database'], messages: [{ from: 0, to: 1, text: 'POST /users {json}' }, { from: 1, to: 2, text: 'safeParse(req.body)' }, { from: 2, to: 1, text: 'success + typed data | error', dashed: true }, { from: 1, to: 3, text: 'insert(validated input)' }, { from: 1, to: 0, text: '201 / 400', dashed: true }] },
        { t: 'hand', text: 'Full-stack tip: **share** types between frontend and backend (a monorepo, tRPC, or a generated OpenAPI client). Change one side and the other fails to compile, so API mismatch bugs disappear.' },
        { t: 'quiz', q: 'The server changes a response field name. When does a shared type file help you?', options: ['The type checker flags the client code that still uses the old name', 'The browser renames the field automatically', 'Old deployed clients update themselves', 'It validates the live response at runtime'], answer: 0, why: 'Both sides compile against the same type, so mismatched code fails the check. It is still a compile-time tool: already deployed code and bad data are not covered.' },
        { t: 'analogy', title: 'A signed contract', text: 'A shared type is a contract both sides keep a copy of. It stops your own front end and back end from drifting apart. It cannot stop a stranger sending nonsense, which is why a runtime check still stands at the door.' },
        { t: 'h3', text: 'Sharing types between client and server' },
        { t: 'p', text: 'When both sides are TypeScript, keep the request and response shapes in one shared file and import it from both. Use `import type`, so no server code ends up in the browser bundle.' },
        { t: 'codetabs', tabs: [{ label: 'shared/api.ts', lang: 'ts', code: `export type User = { id: string; name: string };

export type ApiResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string };`, notes: [{ line: 3, text: 'A generic discriminated union for every endpoint' }] }, { label: 'client.ts', lang: 'ts', code: `import type { ApiResult, User } from "../shared/api.js";

export async function loadUser(id: string): Promise<string> {
  const res = await fetch("/users/" + id);
  const body = (await res.json()) as ApiResult<User>;
  return body.ok ? body.data.name : body.error;
}`, notes: [{ line: 1, text: 'Types only; erased from the bundle' }, { line: 5, text: 'Still a promise, fine only if you own both ends' }, { line: 6, text: 'Both outcomes must be handled' }] }] },
        { t: 'diagram', kind: 'flow', direction: 'row', title: 'One schema, used twice', steps: [
      { label: 'Shared schema', sub: 'written once', tone: 'violet' },
      { label: 'Inferred type', sub: 'client and server compile against it', tone: 'cyan' },
      { label: 'Runtime parse', sub: 'server checks the real request', tone: 'amber' },
      { label: 'Trusted value', sub: 'typed and verified', tone: 'green' },
    ] },
        { t: 'table', title: 'Ways to share types across the network', head: ['Approach', 'What it is', 'Fits when'], rows: [
      ['**Shared folder** or **monorepo**', 'One repository holding client, server and a shared package of types', 'One team owns both sides'],
      ['**tRPC**', 'A library where the client calls server functions and infers their types, with no code generation', 'Both sides are TypeScript'],
      ['**OpenAPI client**', 'A description file of the API, from which types and functions are generated', 'Other languages or outside teams call the API'],
    ] },
        { t: 'h', text: 'Coding challenges' },
        { t: 'p', text: 'Interviewers often ask you to type a small utility. Try each one yourself before reading the solution.' },
        { t: 'code', lang: 'ts', title: 'debounce.ts', code: `// run fn only after calls stop for ms milliseconds
function debounce<A extends unknown[]>(
  fn: (...args: A) => void,
  ms: number,
) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  return (...args: A): void => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

const search = debounce((q: string) => console.log(q), 300);
search("type");
search(42);          // error: number is not a string`, notes: [{ line: 2, text: 'A captures the whole parameter list as a tuple' }, { line: 6, text: 'Works in both browser and Node' }, { line: 7, text: 'Same parameters as the original function' }] },
        { t: 'code', lang: 'ts', title: 'classics.ts', code: `type MyPick<T, K extends keyof T> = { [P in K]: T[P] };

type MyOmit<T, K extends PropertyKey> = {
  [P in keyof T as P extends K ? never : P]: T[P];
};

type MyAwaited<T> =
  T extends Promise<infer V> ? MyAwaited<V> : T;

type A = MyOmit<{ a: 1; b: 2 }, "a">;          // { b: 2 }
type B = MyAwaited<Promise<Promise<number>>>;  // number`, notes: [{ line: 3, text: 'Remapping a key to never removes it' }, { line: 7, text: 'Recursion peels every Promise layer' }] },
        { t: 'h', text: 'Best practices checklist' },
        { t: 'cards', items: [{ title: 'strict: true', text: 'Plus `noUncheckedIndexedAccess` for new projects.' }, { title: 'Ban any', text: 'Use `unknown` and narrow. ESLint `no-explicit-any`.' }, { title: 'Validate boundaries', text: 'Zod/Valibot at API, env vars, localStorage, JSON.' }, { title: 'Derive types', text: 'Use `typeof`, `z.infer`, `ReturnType`, utility types.' }, { title: 'Unions over flags', text: 'Discriminated unions for states; exhaustive switch.' }, { title: 'tsc in CI', text: '`tsc --noEmit` in pipeline; bundler for output.' }] },
        { t: 'quiz', q: 'Your Express handler declares `req.body: CreateUserBody`. A client sends invalid JSON fields. What protects you?', options: ['TypeScript at runtime', 'The `Request` generic', 'A runtime validator such as Zod', 'Nothing is needed because the types match'], answer: 2, why: 'Types are erased and describe only what you *expect*. External input needs real runtime validation.' },
        { t: 'h', text: 'Interview Q&A round' },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Write a generic React `Table<T extends { id: string }>` with a `columns` prop whose `key` must be `keyof T`. Correct result: a column key with a typo is a compile error, and the row passed to a `render` function is typed as `T` without any cast.' },
        { t: 'qa', title: 'Top TypeScript interview questions', items: [{ q: 'What is TypeScript and why use it?', a: 'A typed superset of JavaScript that compiles to plain JS. Benefits: catches errors at compile time, better autocomplete and refactoring, self-documenting code, safer large codebases. Cost: build step, learning curve, and types do not exist at runtime.' }, { q: 'What is type erasure?', a: 'The compiler removes all type annotations, interfaces and aliases when emitting JavaScript. As a result there is no runtime type information and no runtime type checking.' }, { q: 'interface vs type?', a: 'Both describe shapes. Interfaces support declaration merging and `extends`; type aliases can also express unions, tuples, mapped and conditional types. Use interface for object contracts, type for the rest; be consistent.' }, { q: 'any vs unknown vs never?', a: '`any` opts out of checking; `unknown` is the safe top type requiring narrowing; `never` is the empty bottom type for impossible values and exhaustive checks.' }, { q: 'What are generics? Give an example.', a: 'Type parameters that let code work over many types while keeping relationships: `function first<T>(a: T[]): T | undefined`. Constraints use `extends`; `keyof` gives safe property access.' }, { q: 'Explain Partial, Pick, Omit, Record.', a: 'Partial makes all properties optional; Pick keeps selected keys; Omit removes selected keys; Record builds an object type from a key union and a value type. Partial, Pick and Record are mapped types; Omit combines Pick with Exclude.' }, { q: 'How do you narrow a union type?', a: 'Using typeof, instanceof, `in`, equality, truthiness, discriminant properties in switch, user-defined type guards (`x is T`) and assertion functions.' }, { q: 'What does `strict` do?', a: 'Enables a family of checks: noImplicitAny, strictNullChecks, strictFunctionTypes, strictBindCallApply, strictPropertyInitialization, noImplicitThis, useUnknownInCatchVariables, strictBuiltinIteratorReturn and alwaysStrict. It is on by default since TypeScript 6.0.' }, { q: 'How do you type data from an API?', a: 'Define an interface or, better, a Zod schema and derive the type with `z.infer`. Parse the response at the boundary; do not just cast with `as`.' }, { q: 'What is the difference between `as` and a type guard?', a: '`as` is an unchecked compile-time claim. A type guard is runtime code the compiler trusts to narrow, so it actually verifies the value.' }, { q: 'What is a declaration file?', a: 'A `.d.ts` file with type-only declarations describing JavaScript code. Libraries ship them or get them from `@types/*`.' }, { q: 'enum vs union of literals?', a: 'Enums emit runtime objects (and are not erasable syntax). String-literal unions are erased, simpler, and JSON-friendly; `as const` objects give both a value and a type.' }, { q: 'Does TS make your code faster?', a: 'No. Output is plain JS with no type overhead, and no speedup either. The gain is correctness and developer productivity.' }] },
        { t: 'callout', kind: 'interview', title: 'Coding-round favourite', text: 'Be ready to implement `MyPick`, `MyOmit`, `MyReadonly`, `MyReturnType`, a typed `groupBy` and a typed `debounce`. If you can write mapped + conditional types on a whiteboard, you stand out for fresher roles.' },
        { t: 'hand', text: 'Last advice: the best way to learn TS is to take a small JS project, convert it to TS, keep `strict` on, and fix every error by understanding it (not by reaching for `any`). Within a week your confidence will jump.' },
        { t: 'keypoints', items: ['React: type props with an interface, state with `useState<T>`, events with `ChangeEvent<HTMLInputElement>` and friends; no need for `React.FC`.', 'Express: `Request<Params, ResBody, ReqBody, Query>`; types are claims, so validate input with Zod and derive types from schemas.', 'Model state and actions as discriminated unions.', 'Share types between frontend and backend to kill API drift.', 'Know the interview staples: erasure, interface vs type, any/unknown/never, generics, utility types, narrowing, strict flags.'] },
      ],
    },
  ],
};
