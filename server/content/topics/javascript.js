export default {
  id: 'javascript', title: 'JavaScript', icon: '⚡', color: '#facc15', desc: 'Language ki gehraai: closures, async, event loop, ES6+.', level: 'Beginner to Advanced',
  lectures: [
{
  id: 'values-types-coercion', title: 'Values, Types & Coercion', minutes: 22, part: 'Part 1 · Core Language',
  summary: 'var/let/const, the 8 types, why 0.1 + 0.2 is weird, and how == and + really decide what to do.',
  blocks: [
    { t: 'h', text: 'Declaring things: var, let, const' },
    { t: 'p', text: "JavaScript gives you three ways to create a variable. Two of them are modern and one is legacy that you must still *read* because old code and interviewers love it. The difference is not style. It is **scope**, **re-assignment** and **when you are allowed to touch the variable**." },
    { t: 'table', title: 'var vs let vs const', head: ['', '`var`', '`let`', '`const`'], rows: [
      ['Scope', 'function', 'block `{ }`', 'block `{ }`'],
      ['Re-assign', 'yes', 'yes', '**no**'],
      ['Re-declare in same scope', 'yes (silently!)', 'SyntaxError', 'SyntaxError'],
      ['Hoisted', 'yes, initialised to `undefined`', 'yes, but in the TDZ', 'yes, but in the TDZ'],
      ['Becomes `window` property', 'yes (top-level, scripts)', 'no', 'no'],
      ['Use today?', 'avoid', 'when value changes', '**default choice**']
    ] },
    { t: 'code', lang: 'js', title: 'const is not frozen', code: `const course = { title: 'JS Deep Dive', lessons: 10 };
course.lessons = 11;          // allowed: we mutate the object
console.log(course.lessons);

course = { title: 'New' };    // TypeError: Assignment to constant variable.

const frozen = Object.freeze({ a: 1 });
frozen.a = 99;                // silently ignored (TypeError in strict mode)
console.log(frozen.a);`, notes: [
      { line: 2, text: 'const locks the BINDING (the name), not the value inside the object' },
      { line: 5, text: 'Pointing the name at a new object is what const forbids' },
      { line: 7, text: 'Object.freeze makes the object itself read-only (shallow only)' }
    ], output: '11\n1' },
    { t: 'hand', tone: 'amber', text: "Rule of thumb: start with const. Change to let only when the compiler (you) complains. Never write var in new code. Interview me 'const makes object immutable?' ka jawab ek hi hai: NO." },

    { t: 'h', text: 'The 8 types' },
    { t: 'p', text: "JavaScript values are either **primitives** or **objects**. There are seven primitive types and one object type. Primitives are immutable and are compared by value. Objects are compared by reference (are they the *same* object in memory?)." },
    { t: 'table', title: 'Type cheat-sheet', head: ['Type', 'Example', '`typeof`', 'Notes'], rows: [
      ['string', "`'hi'`, `\"hi\"`", "`'string'`", 'UTF-16, immutable'],
      ['number', '`42`, `3.14`, `NaN`, `Infinity`', "`'number'`", '64-bit float for ints AND decimals'],
      ['bigint', '`9007199254740993n`', "`'bigint'`", 'Arbitrary-size integers, cannot mix with number'],
      ['boolean', '`true`, `false`', "`'boolean'`", ''],
      ['undefined', '`undefined`', "`'undefined'`", 'Variable declared but no value yet'],
      ['null', '`null`', "`'object'` (!)", 'Intentional "no value". typeof bug since 1995'],
      ['symbol', '`Symbol("id")`', "`'symbol'`", 'Unique keys, used by iterators etc.'],
      ['object', '`{}`, `[]`, `function(){}`, `new Date()`', "`'object'` / `'function'`", 'Arrays, functions, dates are all objects']
    ] },
    { t: 'code', lang: 'js', title: 'typeof and its famous quirks', code: `console.log(typeof 'hello');      // 'string'
console.log(typeof 42);           // 'number'
console.log(typeof undefined);    // 'undefined'
console.log(typeof null);         // 'object'  <- historical bug
console.log(typeof [1, 2]);       // 'object'
console.log(typeof (() => {}));   // 'function'
console.log(typeof NaN);          // 'number'

console.log(Array.isArray([1, 2]));   // true  (the right way to detect arrays)
console.log(value === null);          // check null explicitly`, notes: [
      { line: 4, text: 'null is a primitive, but typeof says object. Check with === null' },
      { line: 7, text: 'NaN means "Not a Number" yet its type is number' },
      { line: 9, text: 'typeof cannot tell arrays from objects, use Array.isArray' }
    ] },
    { t: 'callout', kind: 'interview', title: 'null vs undefined', text: "`undefined` = JS itself says 'nothing assigned yet' (missing arg, missing property, no return). `null` = *you* say 'intentionally empty'. `null == undefined` is true, `null === undefined` is false." },

    { t: 'h', text: 'Numbers: why 0.1 + 0.2 is not 0.3' },
    { t: 'p', text: "Every JS number is an IEEE-754 double (64-bit binary float). Some decimals, like 0.1, cannot be stored exactly in binary, the same way 1/3 cannot be written exactly in decimal. Python, Java and C++ show the same thing. It is not a JS bug." },
    { t: 'code', lang: 'js', title: 'Float surprises and the safe fixes', code: `console.log(0.1 + 0.2);                      // 0.30000000000000004
console.log(0.1 + 0.2 === 0.3);              // false
console.log(Math.abs(0.1 + 0.2 - 0.3) < Number.EPSILON); // true

console.log(Number.MAX_SAFE_INTEGER);        // 9007199254740991
console.log(9007199254740992 === 9007199254740993); // true (!)
console.log(9007199254740993n);              // BigInt keeps it exact

// money: work in paise (integers), not rupees (floats)
const priceInPaise = 19999;
console.log((priceInPaise / 100).toFixed(2)); // '199.99'`, notes: [
      { line: 3, text: 'Compare floats with a tolerance, never ===' },
      { line: 5, text: 'Beyond 2^53 - 1 integers lose precision' },
      { line: 6, text: 'Two different integers look equal: precision lost' },
      { line: 9, text: 'Store money as integer paise/cents to dodge float errors' }
    ] },
    { t: 'quiz', q: 'What does `typeof null` return?', options: ["'null'", "'object'", "'undefined'", "'number'"], answer: 1, why: "It is a 25-year-old bug that can never be fixed without breaking the web. Check null with `=== null`." },

    { t: 'h', text: 'Truthy, falsy and the logical operators' },
    { t: 'p', text: "In an `if`, `&&`, `||`, `!` or ternary, JS converts the value to a boolean. Only a short list converts to `false`. Memorise it, everything else is truthy." },
    { t: 'cards', items: [
      { icon: '🚫', title: 'The 8 falsy values', text: '`false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, `NaN`' },
      { icon: '⚠️', title: 'Surprising truthy', text: '`"0"`, `"false"`, `[]`, `{}`, `function(){}`, `new Boolean(false)` are all truthy' }
    ] },
    { t: 'code', lang: 'js', title: '|| vs ?? vs ?.', code: `const settings = { volume: 0, theme: '', user: null };

console.log(settings.volume || 50);    // 50  <- 0 is falsy, lost the real value!
console.log(settings.volume ?? 50);    // 0   <- only null/undefined fall through
console.log(settings.theme ?? 'dark'); // ''

console.log(settings.user?.profile?.name);       // undefined, no crash
console.log(settings.user?.profile?.name ?? 'Guest');

let retries;
retries ??= 3;     // assign only if null/undefined
console.log(retries);`, notes: [
      { line: 3, text: '|| treats every falsy value as missing. Wrong for 0, "" and false' },
      { line: 4, text: '?? is the "default only when really missing" operator' },
      { line: 7, text: 'Optional chaining stops and returns undefined if the left side is null/undefined' },
      { line: 11, text: 'Logical assignment (ES2021): ??=, ||=, &&=' }
    ], output: '50\n0\n\nundefined\nGuest\n3' },
    { t: 'callout', kind: 'mistake', title: 'The || default bug', text: "`const qty = input.qty || 1` turns a legitimate `0` into `1`. A cart with zero items becoming one item is a real production bug. Use `??`." },

    { t: 'h', text: 'Type coercion: JS converting things behind your back' },
    { t: 'p', text: "**Coercion** means a value is converted from one type to another, either explicitly (`Number('42')`) or implicitly (`'42' * 1`). Implicit coercion is where the memes come from, but it follows a small set of rules. Learn the rules and the memes stop being scary." },
    { t: 'steps', items: [
      { title: '`+` with a string', text: "If either side is a string (after converting objects to primitives), `+` is **concatenation**. `1 + '2'` is `'12'`." },
      { title: 'Every other maths operator', text: "`- * / % **` convert both sides to **numbers**. `'6' - 1` is `5`, `'abc' * 2` is `NaN`." },
      { title: 'Objects become primitives first', text: "Arrays and objects call `valueOf()` then `toString()`. `[1,2]` becomes `'1,2'`, `{}` becomes `'[object Object]'`." },
      { title: 'Conversion table for Number()', text: "`''`->0, `' 12 '`->12, `'12px'`->NaN, `true`->1, `null`->0, `undefined`->NaN, `[]`->0, `[5]`->5." }
    ] },
    { t: 'code', lang: 'js', title: 'Coercion in action', code: `console.log(1 + '2');        // '12'
console.log('5' - 2);        // 3
console.log('5' + 2);        // '52'
console.log(true + 1);       // 2
console.log([] + []);        // ''
console.log([] + {});        // '[object Object]'
console.log([1, 2] + [3]);   // '1,23'
console.log(+'');            // 0
console.log(+'abc');         // NaN
console.log(null + 1);       // 1
console.log(undefined + 1);  // NaN`, notes: [
      { line: 1, text: 'String present, so + concatenates' },
      { line: 2, text: '- only knows numbers, so "5" becomes 5' },
      { line: 5, text: 'Both arrays become "" via toString, then "" + ""' },
      { line: 8, text: 'Unary + is the shortest string-to-number conversion' },
      { line: 10, text: 'null becomes 0, undefined becomes NaN' }
    ] },
    { t: 'hand', tone: 'pink', text: "Explicit conversion > implicit. Use Number(x), String(x), Boolean(x) (or !!x) so readers know you meant it. Implicit coercion is fine only for tiny things like template strings or `if (arr.length)`." },

    { t: 'h', text: '== vs ===' },
    { t: 'p', text: "`===` (strict equality) compares without conversion: different types means false. `==` (loose equality) runs a coercion algorithm first. Use `===` by default. The one respected use of `==` is `x == null`, which checks both `null` and `undefined` in one go." },
    { t: 'diagram', kind: 'flow', title: 'How a == b decides (simplified)', direction: 'col', steps: [
      { label: 'Same type?', sub: 'compare like ===  (NaN is never equal to itself)', tone: 'violet' },
      { label: 'null or undefined?', sub: 'null == undefined is true, equals nothing else', tone: 'cyan' },
      { label: 'number vs string?', sub: 'string is converted to number', tone: 'amber' },
      { label: 'boolean involved?', sub: 'boolean becomes number (true -> 1), then retry', tone: 'pink' },
      { label: 'object vs primitive?', sub: 'object becomes primitive (valueOf/toString), then retry', tone: 'green' }
    ], edges: ['no', 'no', 'no', 'no'] },
    { t: 'table', title: 'The == hall of fame (and why)', head: ['Expression', 'Result', 'Why'], rows: [
      ["`'' == 0`", 'true', "'' becomes 0"],
      ["`'0' == false`", 'true', 'false becomes 0, then "0" becomes 0'],
      ['`[] == false`', 'true', '[] becomes "" becomes 0, false becomes 0'],
      ['`[] == ![]`', 'true', '![] is false, so same as above'],
      ['`null == 0`', 'false', 'null only loosely equals undefined'],
      ['`NaN == NaN`', 'false', 'NaN is not equal to anything, even itself'],
      ["`'b' + 'a' + +'a' + 'a'`", "'baNaNa'", "+'a' is NaN, then string concat"]
    ] },
    { t: 'code', lang: 'js', title: 'Object.is and NaN checks', code: `console.log(NaN === NaN);            // false
console.log(Object.is(NaN, NaN));    // true
console.log(Object.is(0, -0));       // false
console.log(0 === -0);               // true

console.log(isNaN('hello'));         // true  (coerces first, misleading)
console.log(Number.isNaN('hello'));  // false (only true for the real NaN)
console.log([NaN].includes(NaN));    // true
console.log([NaN].indexOf(NaN));     // -1`, notes: [
      { line: 2, text: 'Object.is is "same value" equality, almost === but fixes NaN and -0' },
      { line: 6, text: 'Global isNaN coerces its input. Avoid it' },
      { line: 7, text: 'Number.isNaN has no coercion, use this' },
      { line: 8, text: 'includes uses SameValueZero, so it finds NaN. indexOf uses ===' }
    ] },
    { t: 'quiz', q: 'What is the result of `[] + {}` ?', options: ["`'[object Object]'`", '`0`', '`NaN`', '`{}`'], answer: 0, why: "Neither side is a number. `[]` becomes `''`, `{}` becomes `'[object Object]'`, and + concatenates them." },

    { t: 'h', text: 'Strings and template literals' },
    { t: 'code', lang: 'js', title: 'Strings you will write daily', code: `const name = 'Riya';
const marks = 87.456;

console.log(\`Hi \${name}, you scored \${marks.toFixed(1)}%\`);   // template literal
console.log('  trim me  '.trim().toUpperCase());
console.log('a-b-c'.split('-'));                  // ['a','b','c']
console.log('abc'.includes('b'), 'abc'.startsWith('a'));
console.log('ha'.repeat(3), 'x'.padStart(3, '0'));
console.log('JS is fun'.replaceAll(' ', '_'));
console.log('hello'.at(-1));                      // 'o'

const multi = \`line one
line two\`;                                       // real newline, no \\n needed`, notes: [
      { line: 4, text: 'Backticks allow ${expression} and multi-line strings' },
      { line: 9, text: 'replaceAll replaces every match, replace only the first (for string patterns)' },
      { line: 10, text: 'at(-1) counts from the end' }
    ] },
    { t: 'callout', kind: 'remember', title: 'Strings are immutable', text: "`str[0] = 'X'` does nothing. Every string method returns a **new** string. Same for all primitives." },
    { t: 'qa', title: 'Interview round', items: [
      { q: 'What is the difference between == and ===?', a: "`===` checks type and value with no conversion. `==` converts types first using the abstract equality algorithm, which produces odd results like `[] == false`. Default to `===`; the accepted exception is `x == null` to test for null or undefined together." },
      { q: 'Is JavaScript statically or dynamically typed?', a: "Dynamically typed (types belong to values, not variables) and weakly typed (implicit coercion happens). TypeScript adds static checks on top, then erases them at build time." },
      { q: 'Why is 0.1 + 0.2 !== 0.3 and how do you handle it?', a: "Binary floating point cannot represent 0.1 or 0.2 exactly. Compare with a tolerance (`Number.EPSILON`), round with `toFixed`, or use integers (paise) / BigInt / a decimal library for money." },
      { q: 'Primitive vs reference types?', a: "Primitives are copied by value and immutable. Objects (arrays, functions, dates) are copied by reference: two variables can point to the same object, so mutating through one is visible through the other." }
    ] },
    { t: 'keypoints', items: [
      'Default to `const`, use `let` when you must re-assign, avoid `var`.',
      '`const` protects the binding, not the object contents.',
      '7 primitives + objects. `typeof null === "object"` is a legacy bug; arrays need `Array.isArray`.',
      'Falsy: false, 0, -0, 0n, "", null, undefined, NaN. Everything else is truthy.',
      'Prefer `??` over `||` for defaults, `?.` for safe property access.',
      '`+` concatenates if a string is involved; `- * /` always produce numbers.',
      'Use `===`. Know why `[] == false` is true, but do not rely on it.',
      'Floats are binary: compare with tolerance, store money in integers.'
    ] }
  ]
},
{
  id: 'functions-scope-hoisting', title: 'Functions, Scope & Hoisting', minutes: 22, part: 'Part 1 · Core Language',
  summary: 'Declarations vs expressions vs arrows, the scope chain, hoisting and the temporal dead zone explained properly.',
  blocks: [
    { t: 'h', text: 'Functions are values' },
    { t: 'p', text: "In JavaScript a function is just an object that happens to be callable. You can store it in a variable, pass it as an argument, return it from another function and attach properties to it. This is what people mean by **first-class functions**, and it is the foundation for callbacks, closures, `map/filter` and every framework you will ever use." },
    { t: 'codetabs', tabs: [
      { label: 'Declaration', lang: 'js', code: `function add(a, b) {
  return a + b;
}
console.log(add(2, 3));`, notes: [{ line: 1, text: 'Hoisted completely: callable even above this line' }] },
      { label: 'Expression', lang: 'js', code: `const add = function (a, b) {
  return a + b;
};
console.log(add(2, 3));`, notes: [{ line: 1, text: 'Only the variable is hoisted, not the function. Call before this line and you get an error' }] },
      { label: 'Arrow', lang: 'js', code: `const add = (a, b) => a + b;
const square = n => n * n;
const makeUser = (name) => ({ name, active: true });
console.log(add(2, 3));`, notes: [
        { line: 1, text: 'Expression body: the value after => is returned implicitly' },
        { line: 3, text: 'Wrap an object literal in () or JS thinks {} is a block' }
      ] }
    ] },
    { t: 'table', title: 'Arrow functions are not just shorter syntax', head: ['', 'Regular function', 'Arrow function'], rows: [
      ['`this`', 'decided by *how it is called*', 'taken from the surrounding code (lexical)'],
      ['`arguments` object', 'yes', 'no (use rest `...args`)'],
      ['Can be `new`-ed', 'yes', 'no, TypeError'],
      ['Has `prototype`', 'yes', 'no'],
      ['Good for', 'methods, constructors', 'callbacks, small helpers']
    ] },

    { t: 'h', text: 'Parameters: defaults, rest and spread' },
    { t: 'code', lang: 'js', title: 'Modern parameter handling', code: `function createOrder(item, qty = 1, { gift = false, note = '' } = {}) {
  return { item, qty, gift, note };
}
console.log(createOrder('Keyboard'));
console.log(createOrder('Mouse', 2, { gift: true }));

function sum(...nums) {            // rest: collects extras into a real array
  return nums.reduce((t, n) => t + n, 0);
}
console.log(sum(1, 2, 3, 4));

const scores = [40, 90, 65];
console.log(Math.max(...scores));  // spread: expands array into arguments`, notes: [
      { line: 1, text: 'Default values kick in only for undefined (not null)' },
      { line: 1, text: 'Destructured options object with its own defaults = clean "named arguments"' },
      { line: 7, text: 'Rest must be the last parameter' },
      { line: 13, text: 'Spread is the mirror image of rest' }
    ] },
    { t: 'callout', kind: 'tip', title: 'Pass-by-sharing', text: "Primitives are copied into the function. For objects, the *reference* is copied, so the function can mutate the caller's object, but re-assigning the parameter does not affect the caller. Interviewers call this 'pass by sharing'." },

    { t: 'h', text: 'Scope: where can I see this variable?' },
    { t: 'p', text: "**Scope** decides which parts of the code can access a variable. JS uses **lexical (static) scoping**: scope is fixed by where you *write* the code, not by where you call it from. There are four levels: global, module, function and block." },
    { t: 'code', lang: 'js', title: 'Block scope vs function scope', code: `function checkout(items) {
  if (items.length > 0) {
    var total = 0;          // function-scoped
    let discount = 10;      // block-scoped
    const tax = 18;         // block-scoped
  }
  console.log(typeof total);     // 'number'
  console.log(typeof discount);  // 'undefined', not visible out here
}

for (var i = 0; i < 3; i++) {}
console.log(i);                  // 3  <- var leaked out of the loop
for (let j = 0; j < 3; j++) {}
// console.log(j);               // ReferenceError`, notes: [
      { line: 3, text: 'var ignores if/for/while blocks. It only respects function boundaries' },
      { line: 4, text: 'let and const stay inside the nearest { }' },
      { line: 11, text: 'Classic leak: the loop counter survives after the loop' }
    ] },
    { t: 'diagram', kind: 'tree', title: 'The scope chain', root: { label: 'Global scope', sub: 'appName, helper()', children: [
      { label: 'outer() scope', sub: 'let count = 0', children: [
        { label: 'inner() scope', sub: 'let step = 2', children: [
          { label: 'block { } scope', sub: 'const temp = 5' }
        ] }
      ] },
      { label: 'other() scope', sub: 'its own variables, invisible to outer' }
    ] }, caption: 'Name lookup starts in the innermost scope and walks UP the tree until found. If it reaches Global and fails: ReferenceError. Lookup never walks down or sideways.' },
    { t: 'code', lang: 'js', title: 'Walking the chain', code: `const appName = 'JobReadyU';          // global

function outer() {
  let count = 0;                       // outer scope
  function inner() {
    const step = 2;                    // inner scope
    count += step;                     // found in outer
    console.log(appName, count);       // appName found in global
    // console.log(step2);             // not found anywhere -> ReferenceError
  }
  inner();
  // console.log(step);                // inner's variable: not visible here
}
outer();`, notes: [
      { line: 7, text: 'inner() does not have count, so the engine climbs one level and finds it' },
      { line: 8, text: 'Two levels up: still found. The chain is fixed at the place you wrote inner()' },
      { line: 12, text: 'Scope is one-way: parents cannot peek into children' }
    ], output: 'JobReadyU 2' },
    { t: 'hand', tone: 'violet', text: "Variable shadowing: agar inner scope me same naam ka variable declare kiya, toh wo bahar wale ko 'shadow' kar deta hai. Legal, but confusing. Linters warn about it." },

    { t: 'h', text: 'Hoisting, demystified' },
    { t: 'p', text: "Before running any code, the engine does a creation pass: it scans the scope and registers every declaration. People describe this as 'code moves to the top', but nothing moves. The names are simply **known before execution starts**. What differs is what value they hold at that moment." },
    { t: 'table', title: 'What hoisting does to each declaration', head: ['Declaration', 'Known before its line?', 'Value before its line', 'Result if you use it early'], rows: [
      ['`function f(){}`', 'yes', 'the full function', 'works'],
      ['`var x = 1`', 'yes', '`undefined`', 'undefined (no error)'],
      ['`let x`, `const x`', 'yes, but in the TDZ', 'uninitialised', 'ReferenceError'],
      ['`class C {}`', 'yes, but in the TDZ', 'uninitialised', 'ReferenceError'],
      ['`var f = function(){}`', 'name only', '`undefined`', 'TypeError: f is not a function'],
      ['`const f = () => {}`', 'in the TDZ', 'uninitialised', 'ReferenceError']
    ] },
    { t: 'code', lang: 'js', title: 'Hoisting demo', code: `console.log(greet('Aman'));      // works: declaration fully hoisted
function greet(n) { return 'Hi ' + n; }

console.log(count);              // undefined, not an error
var count = 5;

console.log(typeof helper);      // 'undefined'
var helper = function () {};

try {
  console.log(price);            // ReferenceError
} catch (e) {
  console.log(e.name + ': ' + e.message);
}
let price = 99;`, notes: [
      { line: 1, text: 'Function declarations are hoisted with their body' },
      { line: 4, text: 'var is hoisted and auto-initialised to undefined: a silent bug factory' },
      { line: 11, text: 'let exists but is locked until its declaration line runs' }
    ], output: "Hi Aman\nundefined\nundefined\nReferenceError: Cannot access 'price' before initialization" },
    { t: 'analogy', title: 'TDZ = reserved table', text: "Restaurant ne tumhare naam ki table book kar di (declaration hoisted), lekin tum pahunche nahi. Jab tak tum entry nahi karte (the line `let price = 99` runs), koi us table pe baith nahi sakta. Baithne ki koshish = ReferenceError. `var` me table pe ek khali plate pehle se rakhi hoti hai (`undefined`), isliye koi error nahi aata, bas confusion." },
    { t: 'callout', kind: 'info', title: 'Temporal Dead Zone', text: "The **TDZ** is the time between entering a scope and the line where a `let`/`const`/`class` is initialised. Even `typeof x` throws inside the TDZ. Same-scope function declarations are hoisted above it, which is why helper functions at the bottom of a file work." },
    { t: 'quiz', q: "What does this print?\n\n`var x = 1; function f() { console.log(x); var x = 2; } f();`", options: ['1', '2', 'undefined', 'ReferenceError'], answer: 2, why: "Inside f, `var x` is hoisted to the top of f and starts as undefined. It shadows the outer x, so console.log sees undefined before the assignment `x = 2` runs." },

    { t: 'h', text: 'More function features worth knowing' },
    { t: 'list', items: [
      '**IIFE**: `(function () { ... })();` runs immediately, used to create a private scope before modules existed.',
      '**Callbacks**: a function passed to another function to be called later (`arr.map(fn)`, `setTimeout(fn)`).',
      '**Higher-order function**: takes a function and/or returns a function.',
      '**Pure function**: same input, same output, no side effects. Easy to test, the base of React and Redux.',
      '**Recursion**: a function calling itself; needs a base case or you get `RangeError: Maximum call stack size exceeded`.',
      '**Function length / name**: `fn.length` is the number of declared params (before defaults/rest), `fn.name` the name.'
    ] },
    { t: 'code', lang: 'js', title: 'Higher-order functions and pure functions', code: `// higher-order: takes a function
function repeat(times, action) {
  for (let i = 0; i < times; i++) action(i);
}
repeat(3, i => console.log('Round', i + 1));

// higher-order: returns a function
const multiplyBy = factor => n => n * factor;
const double = multiplyBy(2);
console.log(double(21));

// impure vs pure
let cartTotal = 0;
function addImpure(price) { cartTotal += price; }       // changes outside world
const addPure = (total, price) => total + price;        // no side effects
console.log(addPure(100, 50));`, notes: [
      { line: 2, text: 'action is a callback: the caller decides what happens each round' },
      { line: 8, text: 'multiplyBy returns a new function that remembers factor (closure, next lecture)' },
      { line: 14, text: 'Mutating outer state makes testing and debugging painful' }
    ], output: 'Round 1\nRound 2\nRound 3\n42\n150' },
    { t: 'compare', left: { title: 'Declaration', tone: 'neutral', items: ['Hoisted with body', 'Has its own `this`', 'Good for top-level named helpers'], lang: 'js', code: 'function total(a, b) { return a + b; }' }, right: { title: 'Arrow', tone: 'neutral', items: ['Not usable before the line', 'Lexical `this`', 'Perfect for inline callbacks'], lang: 'js', code: 'const total = (a, b) => a + b;' } },
    { t: 'callout', kind: 'mistake', title: 'Arrow as object method', text: "`const user = { name: 'Neha', hi: () => this.name }` does not work: the arrow takes `this` from the surrounding scope (not `user`), so you get `undefined`. Use method shorthand `hi() { ... }`. More in the `this` lecture." },
    { t: 'qa', title: 'Interview round', items: [
      { q: 'What is hoisting?', a: "During the creation phase the engine registers declarations before executing code. `var` is initialised to `undefined`, function declarations are available with their body, and `let`/`const`/`class` are registered but uninitialised (TDZ). Nothing physically moves." },
      { q: 'var vs let vs const in terms of scope?', a: "`var` is function-scoped (ignores blocks); `let` and `const` are block-scoped. `var` can be re-declared and is initialised to undefined; `let`/`const` cannot be accessed before declaration (TDZ)." },
      { q: 'What is lexical scope?', a: "Scope is determined by where functions are written in the source, not where they are called. A function can access variables of the scopes enclosing its definition, found by walking the scope chain outward." },
      { q: 'Can a function declaration be hoisted but a function expression not?', a: "Yes. `function f(){}` is hoisted with its body. `var f = function(){}` hoists only `var f` (undefined), so calling early gives a TypeError; with `let`/`const` it is a ReferenceError." }
    ] },
    { t: 'keypoints', items: [
      'Functions are values: store, pass and return them freely.',
      'Arrow functions differ in `this`, `arguments` and `new`, not only in length.',
      'Default params, rest (`...args`) and destructured option objects replace most `arguments` hacks.',
      'Scope is lexical: lookup climbs from inner to outer, never the other way.',
      '`var` = function scope; `let`/`const` = block scope.',
      'Hoisting: functions fully, `var` as undefined, `let`/`const`/`class` stay in the TDZ.',
      'Prefer pure functions; side effects belong in clearly marked places.'
    ] }
  ]
},
{
  id: 'closures', title: 'Closures (and Real Patterns)', minutes: 20, part: 'Part 2 · Functions in Depth',
  summary: 'What a closure really is, the loop trap, private state, memoize, once, debounce and throttle.',
  blocks: [
    { t: 'h', text: 'What is a closure?' },
    { t: 'p', text: "A **closure** is a function bundled together with the variables from the place where it was *created*. Because JS scope is lexical, an inner function always keeps access to its outer scope, **even after the outer function has finished running**. That is the whole idea." },
    { t: 'analogy', title: 'Tiffin box', text: "Maa ne tiffin pack kiya (outer function ne variables bandhe). Tum office pahunch gaye, ghar door hai, lekin tiffin khol ke khana (the variable) ab bhi mil raha hai. Function ne apne saath 'ghar ka khana' le rakha hai. Yahi closure hai." },
    { t: 'code', lang: 'js', title: 'The smallest closure', code: `function makeCounter() {
  let count = 0;              // lives in makeCounter's scope
  return function increment() {
    count++;
    return count;
  };
}

const clicks = makeCounter();
const likes = makeCounter();

console.log(clicks(), clicks(), clicks());  // 1 2 3
console.log(likes());                       // 1  (separate count!)`, notes: [
      { line: 2, text: 'Normally count would be garbage-collected when makeCounter returns' },
      { line: 4, text: 'increment still references count, so the engine keeps it alive' },
      { line: 9, text: 'Every call to makeCounter creates a brand-new scope, so a fresh count' },
      { line: 12, text: 'clicks keeps updating ITS count. The two counters never interfere' }
    ], output: '1 2 3\n1' },
    { t: 'diagram', kind: 'graph', title: 'What lives where after makeCounter() returns', nodes: [
      { id: 'c1', label: 'clicks (function)', x: 12, y: 25, tone: 'violet' },
      { id: 'e1', label: 'scope A: count = 3', x: 62, y: 25, tone: 'green' },
      { id: 'c2', label: 'likes (function)', x: 12, y: 75, tone: 'violet' },
      { id: 'e2', label: 'scope B: count = 1', x: 62, y: 75, tone: 'green' },
      { id: 'g', label: 'Global scope', x: 88, y: 50, tone: 'gray' }
    ], edges: [
      { from: 'c1', to: 'e1', label: '[[Environment]]', directed: true },
      { from: 'c2', to: 'e2', label: '[[Environment]]', directed: true },
      { from: 'e1', to: 'g', directed: true },
      { from: 'e2', to: 'g', directed: true }
    ], caption: 'Each function object carries a hidden pointer to the scope where it was born. That pointer is the closure.' },
    { t: 'hand', tone: 'amber', text: "Closure copy of the value nahi leta, wo VARIABLE ko hi pakadta hai (live reference). Agar count baad me badla toh closure ko naya value dikhega." },

    { t: 'h', text: 'Use 1: private state (encapsulation)' },
    { t: 'p', text: "Before classes had `#private` fields, closures were the way to hide data. The outside world only gets the functions you return, never the variable itself." },
    { t: 'code', lang: 'js', title: 'A bank account nobody can cheat', code: `function createAccount(opening) {
  let balance = opening;                     // private

  return {
    deposit(amount) {
      if (amount <= 0) throw new Error('Invalid amount');
      balance += amount;
    },
    withdraw(amount) {
      if (amount > balance) throw new Error('Insufficient funds');
      balance -= amount;
    },
    getBalance: () => balance
  };
}

const acc = createAccount(1000);
acc.deposit(500);
console.log(acc.getBalance());   // 1500
console.log(acc.balance);        // undefined, there is no way in
acc.balance = 1e9;               // creates an unrelated property
console.log(acc.getBalance());   // 1500`, notes: [
      { line: 2, text: 'balance is not a property of any object: only these functions can see it' },
      { line: 6, text: 'Validation lives next to the data and cannot be bypassed' },
      { line: 20, text: 'Direct access is impossible: real encapsulation' }
    ], output: '1500\nundefined\n1500' },

    { t: 'h', text: 'The famous loop trap' },
    { t: 'p', text: "This is asked in almost every JavaScript interview. Read the code and predict the output before looking." },
    { t: 'codetabs', tabs: [
      { label: 'Broken (var)', lang: 'js', code: `for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100);
}
// prints: 3 3 3`, notes: [
        { line: 1, text: 'ONE shared i for the whole function' },
        { line: 2, text: 'By the time callbacks run (100ms later) the loop is long done and i is 3' }
      ] },
      { label: 'Fix 1: let', lang: 'js', code: `for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100);
}
// prints: 0 1 2`, notes: [{ line: 1, text: 'let creates a fresh i for EACH iteration, so each callback closes over its own copy' }] },
      { label: 'Fix 2: IIFE', lang: 'js', code: `for (var i = 0; i < 3; i++) {
  ((n) => setTimeout(() => console.log(n), 100))(i);
}
// prints: 0 1 2`, notes: [{ line: 2, text: 'Old-school fix: pass i into a function so the current value is captured as n' }] }
    ] },
    { t: 'quiz', q: 'Why does the `var` version print 3 3 3?', options: ['setTimeout is broken', 'All callbacks close over the same single `i`, which is 3 when they run', 'The loop runs 3 times extra', 'var makes functions async'], answer: 1, why: "Closures capture the variable, not its value at that moment. With `var` there is one `i`; with `let` each iteration gets its own." },

    { t: 'h', text: 'Use 2: function factories and memoize' },
    { t: 'code', lang: 'js', title: 'once() and memoize()', code: `function once(fn) {
  let done = false;
  let result;
  return function (...args) {
    if (!done) {
      result = fn.apply(this, args);
      done = true;
    }
    return result;
  };
}
const connectDb = once(() => { console.log('connecting...'); return 'conn#1'; });
console.log(connectDb(), connectDb());

function memoize(fn) {
  const cache = new Map();
  return function (n) {
    if (cache.has(n)) return cache.get(n);
    const value = fn.call(this, n);
    cache.set(n, value);
    return value;
  };
}
const slowSquare = n => { for (let i = 0; i < 1e7; i++); return n * n; };
const fastSquare = memoize(slowSquare);
fastSquare(12);   // slow, computed
fastSquare(12);   // instant, from cache`, notes: [
      { line: 2, text: 'done and result are private state shared by every call to the returned function' },
      { line: 6, text: 'apply(this, args) keeps the caller\'s this and arguments intact' },
      { line: 17, text: 'The cache survives between calls because the inner function closes over it' },
      { line: 16, text: 'Map handles any key type, unlike a plain object' }
    ], output: 'connecting...\nconn#1 conn#1' },

    { t: 'h', text: 'Use 3: debounce and throttle' },
    { t: 'p', text: "Search boxes, window resize, scroll and button spam fire events **dozens of times per second**. Running expensive work (an API call, layout) on each one is wasteful. These two closure-based tools control how often your function actually runs." },
    { t: 'table', title: 'Debounce vs Throttle', head: ['', 'Debounce', 'Throttle'], rows: [
      ['Idea', 'Wait until the user **stops** for N ms, then run once', 'Run **at most once every** N ms'],
      ['Timeline', 'Keeps resetting the timer on each event', 'Ignores events inside the cooldown window'],
      ['Analogy', 'Lift door: closes only after nobody enters for 5 sec', 'Machine gun with fixed fire rate'],
      ['Use for', 'Search-as-you-type, auto-save, validate on typing, resize end', 'Scroll position, mousemove, drag, infinite scroll check'],
      ['Result', 'Last call wins', 'First (or periodic) call wins']
    ] },
    { t: 'diagram', kind: 'cells', title: 'Same burst of events, two behaviours (each cell = 100ms, E = event, run = function fires)', rows: [
      { label: 'events', cells: ['E', 'E', 'E', 'E', '', '', '', 'E', '', ''] },
      { label: 'debounce 300ms', cells: ['', '', '', '', '', '', 'run', '', '', ''], highlight: [6] },
      { label: 'throttle 300ms', cells: ['run', '', '', 'run', '', '', '', 'run', '', ''], highlight: [0, 3, 7] }
    ] },
    { t: 'code', lang: 'js', title: 'Debounce and throttle from scratch', code: `function debounce(fn, delay = 300) {
  let timer;
  return function (...args) {
    clearTimeout(timer);                       // cancel the previous wait
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

function throttle(fn, interval = 300) {
  let lastRun = 0;
  return function (...args) {
    const now = Date.now();
    if (now - lastRun >= interval) {           // cooldown over?
      lastRun = now;
      fn.apply(this, args);
    }
  };
}

const searchApi = debounce(q => console.log('Searching', q), 400);
input.addEventListener('input', e => searchApi(e.target.value));

window.addEventListener('scroll', throttle(() => console.log('scrolled'), 200));`, notes: [
      { line: 2, text: 'timer is the closed-over variable that remembers the pending call' },
      { line: 4, text: 'Every new event cancels the old timer: only the final quiet moment fires' },
      { line: 10, text: 'lastRun persists between calls thanks to the closure' },
      { line: 13, text: 'Allowed only when enough time has passed since the last execution' },
      { line: 20, text: 'Wrap ONCE, outside the listener. Creating debounce inside the handler gives every call its own timer and does nothing' }
    ] },
    { t: 'callout', kind: 'interview', title: 'Write debounce on the whiteboard', text: "Very common in frontend and full-stack rounds. Remember the 3 lines: `clearTimeout(timer)`, `timer = setTimeout(...)`, and `fn.apply(this, args)`. Mention `leading`/`trailing` options and `cancel()` to impress." },

    { t: 'h', text: 'Closures and memory' },
    { t: 'p', text: "A closure keeps its **whole captured scope** alive as long as the function is reachable. Usually harmless, but a long-lived closure (an event listener, a global cache) holding a huge array is a classic memory leak." },
    { t: 'compare', left: { title: 'Leaky', tone: 'bad', items: ['Listener closes over `hugeData`', 'Never removed, so hugeData lives forever'], lang: 'js', code: `function setup() {
  const hugeData = new Array(1e6).fill('x');
  button.addEventListener('click', () => {
    console.log(hugeData.length);
  });
}` }, right: { title: 'Safer', tone: 'good', items: ['Keep only what you need', 'Remove listeners when done (AbortController or removeEventListener)'], lang: 'js', code: `function setup() {
  const size = 1e6;            // tiny number
  const ctrl = new AbortController();
  button.addEventListener('click', () => {
    console.log(size);
  }, { signal: ctrl.signal });
  return () => ctrl.abort();   // cleanup
}` } },
    { t: 'qa', title: 'Interview round', items: [
      { q: 'Define closure with an example.', a: "A closure is a function plus the lexical environment it was created in. Example: `makeCounter` returns an inner function that still reads and updates `count` after `makeCounter` has returned. Uses: private state, factories, callbacks that remember context, memoization, debounce/throttle, module pattern." },
      { q: 'Does a closure copy variables?', a: "No. It keeps a live reference to the variable's binding. If the outer variable changes later, the closure sees the new value." },
      { q: 'Debounce vs throttle?', a: "Debounce delays execution until events stop for N ms (last call wins). Throttle guarantees execution at most once per N ms (regular rate). Search input suits debounce; scroll handlers suit throttle." },
      { q: 'Can closures cause memory leaks?', a: "Yes, when a long-lived function (timer, listener, global) captures large objects and is never released. Remove listeners, clear intervals, and avoid capturing more than needed." }
    ] },
    { t: 'keypoints', items: [
      'Closure = function + the scope it was born in. It survives after the outer function returns.',
      'It captures variables by reference, not copies of values.',
      '`var` in loops shares one variable (3 3 3). `let` gives one per iteration (0 1 2).',
      'Great for private state, `once`, `memoize`, partial application and factories.',
      'Debounce = wait for quiet; throttle = limit the rate. Both are closures around a timer/timestamp.',
      'Long-lived closures keep their captured data alive: clean up listeners and timers.'
    ] }
  ]
},
{
  id: 'this-call-apply-bind', title: '`this`, call, apply & bind', minutes: 19, part: 'Part 2 · Functions in Depth',
  summary: 'The four rules that decide what `this` is, why it gets "lost", and how arrow functions and bind fix it.',
  blocks: [
    { t: 'h', text: 'The one sentence to remember' },
    { t: 'callout', kind: 'remember', title: 'this is decided at CALL time', text: "For a regular function, `this` is not about where the function is *written*. It is about **how it is called**. Look at the left of the dot at the call site. (Arrow functions are the exception: they use the `this` of the code around them.)" },
    { t: 'p', text: "Most `this` bugs come from forgetting this. A method is just a function, and the moment you pull it off its object, it forgets who it belonged to." },

    { t: 'h', text: 'The four binding rules' },
    { t: 'diagram', kind: 'flow', title: 'Which rule applies? Check in this order', direction: 'col', steps: [
      { label: '1. new Foo()', sub: 'this = the brand-new object being created', tone: 'green' },
      { label: '2. call / apply / bind', sub: 'this = whatever you passed in (explicit)', tone: 'violet' },
      { label: '3. obj.method()', sub: 'this = obj, the thing left of the dot (implicit)', tone: 'cyan' },
      { label: '4. plain fn()', sub: 'this = undefined in strict mode / modules, else globalThis (default)', tone: 'amber' }
    ], edges: ['else', 'else', 'else'], caption: 'Arrow functions skip all four: they inherit this lexically from the enclosing scope.' },
    { t: 'code', lang: 'js', title: 'All four rules in one file', code: `'use strict';

function showName() { return this ? this.name : 'no this'; }

const student = { name: 'Kabir', showName };

// 3. implicit: left of the dot
console.log(student.showName());           // 'Kabir'

// 4. default: nothing on the left
const detached = student.showName;
console.log(detached());                   // 'no this'  (undefined in strict mode)

// 2. explicit
console.log(showName.call({ name: 'Zoya' }));   // 'Zoya'

// 1. new
function Course(title) { this.title = title; }
const c = new Course('Closures');
console.log(c.title);`, notes: [
      { line: 8, text: 'student is left of the dot, so this = student' },
      { line: 11, text: 'Same function, called without an owner: this is undefined (strict) or window/global (sloppy)' },
      { line: 14, text: 'call() lets you choose this yourself' },
      { line: 17, text: 'new creates a fresh object and binds this to it' }
    ], output: 'Kabir\nno this\nZoya\nClosures' },
    { t: 'hand', tone: 'pink', text: "Modules aur classes ka code automatically strict mode me hota hai. Isliye wahan lost `this` pe silently window nahi milta, seedha TypeError: Cannot read properties of undefined." },

    { t: 'h', text: 'Losing this: the number one bug' },
    { t: 'code', lang: 'js', title: 'Three ways a method loses its owner', code: `class Timer {
  constructor() { this.seconds = 0; }
  tick() { this.seconds++; console.log(this.seconds); }
}
const t = new Timer();

setTimeout(t.tick, 1000);              // 1. passed as a callback
const { tick } = t;                    // 2. destructured
tick();
document.body.onclick = t.tick;        // 3. event handler: this = the element`, notes: [
      { line: 7, text: 'setTimeout calls the function itself, with nothing on the left of a dot' },
      { line: 8, text: 'Destructuring copies the function, the object connection is gone' },
      { line: 10, text: 'DOM handlers set this to the element, not your object' }
    ] },
    { t: 'codetabs', tabs: [
      { label: 'Arrow wrapper', lang: 'js', code: `setTimeout(() => t.tick(), 1000);
button.addEventListener('click', () => t.tick());`, notes: [{ line: 1, text: 'The call still looks like t.tick(), so the dot rule gives this = t' }] },
      { label: 'bind', lang: 'js', code: `setTimeout(t.tick.bind(t), 1000);
const safeTick = t.tick.bind(t);
safeTick();`, notes: [{ line: 1, text: 'bind returns a NEW function with this permanently fixed to t' }] },
      { label: 'Arrow class field', lang: 'js', code: `class Timer {
  seconds = 0;
  tick = () => {
    this.seconds++;
    console.log(this.seconds);
  };
}
setTimeout(new Timer().tick, 1000);`, notes: [{ line: 3, text: 'Each instance gets its own arrow function, whose this is the instance. Popular in React class components. Costs one function per instance.' }] }
    ] },

    { t: 'h', text: 'call, apply, bind' },
    { t: 'p', text: "All three exist to set `this` manually. `call` and `apply` invoke the function **immediately**. `bind` returns a **new function** to be called later." },
    { t: 'table', title: 'call vs apply vs bind', head: ['Method', 'Runs now?', 'Arguments', 'Returns'], rows: [
      ['`fn.call(thisArg, a, b)`', 'yes', 'one by one', 'result of fn'],
      ['`fn.apply(thisArg, [a, b])`', 'yes', 'as an array', 'result of fn'],
      ['`fn.bind(thisArg, a)`', '**no**', 'can pre-fill some (partial application)', 'a new bound function']
    ] },
    { t: 'code', lang: 'js', title: 'Borrowing methods and partial application', code: `const priya = { name: 'Priya' };
function intro(city, role) {
  return this.name + ' from ' + city + ', ' + role;
}

console.log(intro.call(priya, 'Pune', 'SDE'));
console.log(intro.apply(priya, ['Pune', 'SDE']));

const priyaFromPune = intro.bind(priya, 'Pune');   // city pre-filled
console.log(priyaFromPune('QA'));

console.log(priyaFromPune.call({ name: 'Other' }, 'Intern')); // bind wins

const nums = [4, 9, 2];
console.log(Math.max.apply(null, nums));           // old way
console.log(Math.max(...nums));                    // modern way`, notes: [
      { line: 6, text: 'Arguments listed individually: "Comma" starts with C' },
      { line: 7, text: 'Arguments in an array: "Array" starts with A' },
      { line: 9, text: 'bind fixes this AND the first argument, you supply the rest later' },
      { line: 12, text: 'A bound function ignores later call/apply attempts to change this' }
    ], output: 'Priya from Pune, SDE\nPriya from Pune, SDE\nPriya from Pune, QA\nPriya from Pune, Intern\n9\n9' },

    { t: 'h', text: 'Arrow functions and lexical this' },
    { t: 'compare', left: { title: 'Regular callback: this lost', tone: 'bad', lang: 'js', code: `const team = {
  name: 'Alpha',
  members: ['Ann', 'Raj'],
  list() {
    this.members.forEach(function (m) {
      console.log(this.name + ': ' + m);
      // this is undefined here
    });
  }
};` }, right: { title: 'Arrow callback: this inherited', tone: 'good', lang: 'js', code: `const team = {
  name: 'Alpha',
  members: ['Ann', 'Raj'],
  list() {
    this.members.forEach((m) => {
      console.log(this.name + ': ' + m);
    });
  }
};
team.list();` } },
    { t: 'analogy', title: 'Arrow = no personality of its own', text: "Regular function ek insaan hai jo har baar apna 'boss' (this) call dekh ke decide karta hai. Arrow function ek intern hai jisko apna koi boss nahi, wo jis cabin (scope) me paida hua uski manager ko hi follow karta hai, hamesha. call/bind se bhi boss badla nahi ja sakta." },
    { t: 'callout', kind: 'warn', title: 'Do NOT use arrows for', text: "Object methods that need `this` (`hi: () => this.name`), constructors (no `new`), prototype methods, and DOM handlers where you want `this` to be the element (use `e.currentTarget` instead)." },
    { t: 'quiz', q: "What does this print?\n\n`const user = { name: 'Dev', hi() { return this.name; } };\nconst fn = user.hi;\nconsole.log(fn());` (in a module / strict mode)", options: ["'Dev'", 'undefined', 'TypeError', "''"], answer: 2, why: "Detached call, strict mode: `this` is undefined, so `this.name` throws a TypeError. In a sloppy script `this` would be the global object and you would get `undefined` instead." },

    { t: 'h', text: 'this in special places' },
    { t: 'table', head: ['Where', '`this` is'], rows: [
      ['Top level of a script (browser)', '`window` (same as `globalThis`)'],
      ['Top level of an ES module', '`undefined`'],
      ['Top level of a CommonJS (Node) file', '`module.exports` (an empty object)'],
      ['Inside a class method', 'the instance, when called as `instance.method()`'],
      ['DOM event handler (regular function)', 'the element (`e.currentTarget`)'],
      ['Inside an arrow in a method', 'same as the enclosing method\'s `this`']
    ] },
    { t: 'code', lang: 'js', title: 'new: what really happens', code: `function Student(name) {
  // 1. const this = Object.create(Student.prototype)
  this.name = name;
  // 4. return this   (unless you return another object)
}
const s = new Student('Ira');

// A function that forgets "new" in sloppy mode pollutes globals:
// Student('Ira');   // this.name sets window.name`, notes: [
      { line: 2, text: 'new makes an empty object linked to Student.prototype' },
      { line: 3, text: 'The constructor body runs with this = that new object' },
      { line: 4, text: 'The object is returned automatically' }
    ] },
    { t: 'qa', title: 'Interview round', items: [
      { q: 'How is `this` determined?', a: "By how the function is called: `new` binding, explicit (`call/apply/bind`), implicit (`obj.fn()` gives `obj`), or default (undefined in strict mode, global otherwise). Arrow functions have no own `this` and use the enclosing one." },
      { q: 'Difference between call, apply and bind?', a: "`call` and `apply` invoke immediately; `call` takes arguments separately and `apply` takes an array. `bind` returns a new function with `this` (and optionally leading arguments) fixed, to be invoked later." },
      { q: 'Why does `this` become undefined inside a callback?', a: "A callback is invoked by someone else as a plain function, so the default rule applies. Fix with an arrow function, `bind`, or by wrapping in an arrow that calls `obj.method()`." },
      { q: 'Can you change `this` of an arrow function with call/bind?', a: "No. `call`, `apply` and `bind` can supply arguments but cannot change an arrow function's lexical `this`." }
    ] },
    { t: 'keypoints', items: [
      '`this` depends on the call site, not the definition (except arrows).',
      'Priority: `new` > `bind/call/apply` > `obj.method()` > default.',
      'Pulling a method off its object (callback, destructuring) loses `this`.',
      'Fix with arrow wrappers, `bind`, or arrow class fields.',
      '`call`/`apply` run now (args separate / array). `bind` returns a function for later.',
      'Arrow functions have lexical `this` and cannot be rebound or `new`-ed.'
    ] }
  ]
},
{
  id: 'objects-prototypes-classes', title: 'Objects, Prototypes & Classes', minutes: 24, part: 'Part 3 · Objects & Data',
  summary: 'Object basics, property descriptors, the prototype chain, how class really works, and inheritance.',
  blocks: [
    { t: 'h', text: 'Objects: the everything-container' },
    { t: 'p', text: "An object is a collection of **key-value pairs**. Keys are strings or symbols; values can be anything, including functions (then we call them methods). Almost everything non-primitive in JS is an object underneath: arrays, functions, dates, regexes, even class instances." },
    { t: 'code', lang: 'js', title: 'Modern object literal features', code: `const id = 'u_101';
const key = 'role';

const user = {
  id,                                  // shorthand for id: id
  name: 'Sana',
  [key]: 'admin',                      // computed key
  address: { city: 'Indore' },
  greet() { return 'Hi ' + this.name; },   // method shorthand
  get initial() { return this.name[0]; },  // getter
};

console.log(user.role, user['name'], user.initial);
console.log('city' in user, 'address' in user);       // 'in' checks keys (and the chain)
console.log(user.hasOwnProperty('name'));
console.log(Object.hasOwn(user, 'name'));             // modern, safer
delete user.role;

console.log(Object.keys(user));
console.log(Object.entries({ a: 1, b: 2 }));
console.log(Object.fromEntries([['x', 1], ['y', 2]]));`, notes: [
      { line: 5, text: 'Property shorthand: variable name becomes the key' },
      { line: 7, text: 'Square brackets compute the key at runtime' },
      { line: 10, text: 'Getter: accessed like a property, runs like a function' },
      { line: 16, text: 'Object.hasOwn(obj, key) (ES2022) replaces obj.hasOwnProperty(key)' },
      { line: 21, text: 'fromEntries is the reverse of entries, handy for transforming objects' }
    ], output: "admin Sana S\nfalse true\ntrue\ntrue\n[ 'id', 'name', 'address', 'greet', 'initial' ]\n[ [ 'a', 1 ], [ 'b', 2 ] ]\n{ x: 1, y: 2 }" },
    { t: 'h3', text: 'Copying: shallow vs deep' },
    { t: 'code', lang: 'js', title: 'References bite', code: `const a = { name: 'Om', tags: ['js'] };
const b = a;                       // same object, two names
b.name = 'Changed';
console.log(a.name);               // 'Changed'

const shallow = { ...a };          // copies top level only
shallow.tags.push('node');
console.log(a.tags);               // ['js', 'node'] <- shared inner array!

const deep = structuredClone(a);   // real deep copy
deep.tags.push('react');
console.log(a.tags.length);        // 2, untouched`, notes: [
      { line: 2, text: 'Assignment copies the reference, not the object' },
      { line: 6, text: 'Spread and Object.assign copy one level only' },
      { line: 10, text: 'structuredClone (built in) handles nested data, Dates, Maps, Sets. It cannot clone functions' }
    ], output: 'Changed\n[ \'js\', \'node\' ]\n2' },
    { t: 'callout', kind: 'tip', title: 'JSON trick: know its limits', text: "`JSON.parse(JSON.stringify(obj))` also deep-copies, but it drops `undefined`, functions and symbols, turns Dates into strings, and throws on circular references. Prefer `structuredClone`." },
    { t: 'quiz', q: 'After `const copy = { ...original }`, `copy.address.city = "Goa"` also changes `original.address.city`. Why?', options: ['Spread is a deep copy', 'Spread copies only the top level, nested objects are shared references', 'const makes objects shared', 'It does not change'], answer: 1, why: "Spread is shallow: `address` is an object, so only the reference is copied. Use `structuredClone` or copy the nested part too." },

    { t: 'h', text: 'Property descriptors (what is hiding behind a property)' },
    { t: 'code', lang: 'js', title: 'Controlling properties', code: `const product = { name: 'Laptop' };

Object.defineProperty(product, 'sku', {
  value: 'LP-42',
  writable: false,       // cannot be changed
  enumerable: false,     // hidden from for...in / Object.keys
  configurable: false    // cannot be deleted or redefined
});

product.sku = 'HACK';
console.log(product.sku, Object.keys(product));

console.log(Object.getOwnPropertyDescriptor(product, 'name'));

Object.freeze(product);     // no add / delete / change (shallow)
Object.seal(product);       // no add / delete, but values stay editable (if not frozen)`, notes: [
      { line: 5, text: 'Defaults for defineProperty are all false, the opposite of normal assignment' },
      { line: 10, text: 'Silently ignored in sloppy mode, TypeError in strict mode' },
      { line: 15, text: 'Freeze is shallow: nested objects stay mutable' }
    ], output: "LP-42 [ 'name' ]\n{ value: 'Laptop', writable: true, enumerable: true, configurable: true }" },

    { t: 'h', text: 'The prototype chain' },
    { t: 'p', text: "Every object has a hidden link to another object called its **prototype**. When you read `obj.x` and `obj` does not have `x`, JS follows the link and tries the prototype, then its prototype, and so on until it finds the property or reaches `null`. This is **prototypal inheritance** and it is how arrays get `.map` without each array owning a copy." },
    { t: 'diagram', kind: 'flow', title: 'Prototype chain of a Dog instance', steps: [
      { label: 'rex', sub: 'own: name, breed', tone: 'violet' },
      { label: 'Dog.prototype', sub: 'bark(), constructor', tone: 'cyan' },
      { label: 'Animal.prototype', sub: 'eat(), sleep()', tone: 'pink' },
      { label: 'Object.prototype', sub: 'toString, hasOwnProperty', tone: 'amber' },
      { label: 'null', sub: 'end of chain', tone: 'gray' }
    ], edges: ['[[Prototype]]', '[[Prototype]]', '[[Prototype]]', '[[Prototype]]'], caption: 'rex.eat(): not on rex, not on Dog.prototype, found on Animal.prototype. rex.fly(): reaches null, result undefined.' },
    { t: 'code', lang: 'js', title: 'Prototypes with no class keyword', code: `function Animal(name) {
  this.name = name;
}
Animal.prototype.eat = function () {
  return this.name + ' is eating';
};

function Dog(name, breed) {
  Animal.call(this, name);               // borrow the parent constructor
  this.breed = breed;
}
Dog.prototype = Object.create(Animal.prototype);   // link the chain
Dog.prototype.constructor = Dog;
Dog.prototype.bark = function () { return this.name + ' says woof'; };

const rex = new Dog('Rex', 'Labrador');
console.log(rex.eat(), '|', rex.bark());
console.log(Object.getPrototypeOf(rex) === Dog.prototype);   // true
console.log(rex instanceof Animal);                          // true
console.log(rex.hasOwnProperty('eat'));                      // false, inherited`, notes: [
      { line: 4, text: 'Methods go on the prototype so ALL instances share one copy' },
      { line: 9, text: 'Initialise parent fields on the new object' },
      { line: 12, text: 'Create an object whose prototype is Animal.prototype and make it Dog.prototype' },
      { line: 18, text: 'Prefer Object.getPrototypeOf over the old __proto__ accessor' },
      { line: 19, text: 'instanceof walks the chain looking for Animal.prototype' }
    ], output: "Rex is eating | Rex says woof\ntrue\ntrue\nfalse" },
    { t: 'table', title: '__proto__ vs prototype (the confusing pair)', head: ['', '`__proto__` / `[[Prototype]]`', '`prototype`'], rows: [
      ['Exists on', 'every object', 'functions only (constructors, classes)'],
      ['Points to', 'the object it inherits from', 'the object that **instances will inherit from**'],
      ['Set by', '`Object.create`, `new`, `Object.setPrototypeOf`', 'JS creates it for each normal function'],
      ['Relation', '`rex.__proto__ === Dog.prototype`', '`Dog.prototype.constructor === Dog`']
    ] },
    { t: 'hand', tone: 'green', text: "Yaad rakho: prototype = 'jis blueprint se bacche banenge', __proto__ = 'mera apna parent link'. `new Dog()` ka kaam hi ye link jodna hai: instance.__proto__ = Dog.prototype." },
    { t: 'code', lang: 'js', title: 'Object.create: prototypes without constructors', code: `const vehicle = {
  describe() { return this.wheels + ' wheels, ' + this.type; }
};

const bike = Object.create(vehicle);
bike.wheels = 2;
bike.type = 'bike';
console.log(bike.describe());

const bare = Object.create(null);     // truly empty: no toString, no inherited keys
bare.status = 'ok';                   // safe as a pure dictionary`, notes: [
      { line: 5, text: 'bike has no describe of its own: found one level up via the chain' },
      { line: 10, text: 'Null-prototype objects avoid key clashes like "constructor" or "__proto__"' }
    ], output: '2 wheels, bike' },

    { t: 'h', text: 'Classes: friendlier syntax over prototypes' },
    { t: 'p', text: "ES6 `class` does not add a new inheritance model. Under the hood the methods still sit on `Class.prototype` and `extends` still wires the prototype chain. What you gain is clearer syntax, private fields, `static`, and `super`." },
    { t: 'code', lang: 'js', title: 'A complete class', code: `class Account {
  static bankName = 'JobReady Bank';      // belongs to the class itself
  #balance = 0;                           // truly private (ES2022)

  constructor(owner, opening = 0) {
    this.owner = owner;
    this.#balance = opening;
  }

  get balance() { return this.#balance; }

  deposit(amount) {
    if (amount <= 0) throw new RangeError('Amount must be positive');
    this.#balance += amount;
    return this;                          // enables chaining
  }

  static compare(a, b) { return a.#balance - b.#balance; }

  toString() { return this.owner + ': ' + this.#balance; }
}

class Savings extends Account {
  constructor(owner, opening, rate) {
    super(owner, opening);               // must run before using this
    this.rate = rate;
  }
  addInterest() { return this.deposit(this.balance * this.rate); }
  toString() { return 'Savings of ' + super.toString(); }
}

const s = new Savings('Meera', 1000, 0.05);
s.deposit(500).addInterest();
console.log(String(s), Account.bankName);
// console.log(s.#balance);              // SyntaxError (outside the class)`, notes: [
      { line: 2, text: 'static members live on the class, call as Account.bankName' },
      { line: 3, text: '# makes a field private. Not even subclasses can touch it' },
      { line: 10, text: 'Getter without setter = read-only property' },
      { line: 15, text: 'Returning this lets calls chain: s.deposit(1).deposit(2)' },
      { line: 25, text: 'Derived constructors must call super() before touching this' },
      { line: 28, text: 'Subclass reads the public getter because #balance is private to Account' },
      { line: 29, text: 'super.method() calls the parent version' }
    ], output: 'Savings of Meera: 1575 JobReady Bank' },
    { t: 'table', title: 'class vs function constructor: what is really different', head: ['Point', 'class', 'function + prototype'], rows: [
      ['Callable without `new`', 'TypeError', 'works (pollutes `this`)'],
      ['Hoisting', 'TDZ like `let`', 'declaration hoisted'],
      ['Methods enumerable?', 'no', 'yes (when assigned manually)'],
      ['Strict mode', 'always', 'optional'],
      ['Private fields `#x`', 'yes', 'no'],
      ['Underlying mechanism', 'same prototype chain', 'same prototype chain']
    ] },
    { t: 'callout', kind: 'warn', title: 'Composition over inheritance', text: "Deep class hierarchies get brittle fast. Many teams prefer small objects/functions combined together (`const duck = { ...canSwim, ...canQuack }`) and keep inheritance shallow (1-2 levels). React itself moved from classes to functions + hooks." },
    { t: 'quiz', q: 'Where does a method defined inside `class A { run() {} }` live?', options: ['On each instance', 'On `A.prototype`', 'On `Object.prototype`', 'On `A` itself'], answer: 1, why: "All instances share one copy via the prototype. Only `static` methods live on the class (constructor function) itself." },
    { t: 'qa', title: 'Interview round', items: [
      { q: 'Explain prototypal inheritance.', a: "Each object has an internal [[Prototype]] link. Property lookup walks that chain until it finds the key or hits null. Methods live once on the prototype and are shared by all instances. `class` is syntax over this mechanism." },
      { q: 'What does `new` do step by step?', a: "1) Creates an empty object whose prototype is `Constructor.prototype`. 2) Calls the constructor with `this` set to that object. 3) Returns the object, unless the constructor returns a different object." },
      { q: 'How do you check if a property is own vs inherited?', a: "`Object.hasOwn(obj, key)` (or `hasOwnProperty`) is own-only; the `in` operator also checks the prototype chain; `Object.keys` returns own enumerable keys; `for...in` includes inherited enumerable ones." },
      { q: 'Shallow copy vs deep copy?', a: "Shallow (`{...obj}`, `Object.assign`, `slice`) copies only the first level, nested objects stay shared. Deep (`structuredClone`) copies everything recursively." },
      { q: 'Are JS classes real classes?', a: "They are syntactic sugar over constructor functions and prototypes. typeof a class is 'function'. Differences exist (TDZ, strict mode, private fields), but the model is still prototypal." }
    ] },
    { t: 'keypoints', items: [
      'Objects: shorthand, computed keys, getters, `Object.keys/entries/fromEntries`, `Object.hasOwn`.',
      'Assignment shares references; spread is shallow; `structuredClone` is deep.',
      '`freeze` is shallow; `defineProperty` controls writable/enumerable/configurable.',
      'Lookup walks the prototype chain up to `null`; methods live once on the prototype.',
      '`new` = make object, link prototype, run constructor, return it.',
      '`class` is sugar: `extends` links prototypes, `super` calls the parent, `#x` is truly private, `static` belongs to the class.',
      'Prefer composition; keep hierarchies shallow.'
    ] }
  ]
},
{
  id: 'arrays-modern-js-modules', title: 'Arrays, Modern Syntax & Modules', minutes: 25, part: 'Part 3 · Objects & Data',
  summary: 'map/filter/reduce, destructuring, spread, Map/Set, immutable updates, and ES modules vs CommonJS.',
  blocks: [
    { t: 'h', text: 'Arrays under the hood' },
    { t: 'p', text: "A JS array is an object with numeric keys and a magic `length`. Engines like V8 store dense arrays of the same type in fast contiguous memory, so it behaves like the array you know from C or Java as long as you do not leave holes or mix wildly different types." },
    { t: 'diagram', kind: 'cells', title: 'The array you picture', rows: [
      { label: 'marks', cells: [72, 88, 45, 91, 60], pointers: [{ index: 0, label: 'at(0)' }, { index: 4, label: 'at(-1)' }] },
      { label: 'index', cells: [0, 1, 2, 3, 4] }
    ], caption: 'at(-1) counts from the end. marks.length is 5, last valid index is length - 1.' },

    { t: 'h', text: 'The transformation trio: map, filter, reduce' },
    { t: 'p', text: "These three replace most `for` loops. They do not mutate the original array, and they chain nicely. Learn them deeply, because every React component and every interview uses them." },
    { t: 'code', lang: 'js', title: 'Pipeline over real-looking data', code: `const orders = [
  { id: 1, item: 'Keyboard', price: 1500, qty: 2, paid: true },
  { id: 2, item: 'Mouse',    price: 700,  qty: 1, paid: false },
  { id: 3, item: 'Monitor',  price: 9000, qty: 1, paid: true },
  { id: 4, item: 'Cable',    price: 150,  qty: 4, paid: true },
];

const revenue = orders
  .filter(o => o.paid)                         // keep only paid orders
  .map(o => o.price * o.qty)                   // each order -> its total
  .reduce((sum, amount) => sum + amount, 0);   // many -> one number

console.log(revenue);

const names = orders.map(({ item }) => item);
console.log(names);

const byId = orders.reduce((acc, o) => {
  acc[o.id] = o;                               // build a lookup table
  return acc;
}, {});
console.log(Object.keys(byId));`, notes: [
      { line: 9, text: 'filter: callback returns true/false, result is a shorter array' },
      { line: 10, text: 'map: always same length as input, one output per input' },
      { line: 11, text: 'reduce: carries an accumulator; the 0 at the end is the initial value' },
      { line: 15, text: 'Destructuring right in the parameter list' },
      { line: 18, text: 'reduce can build any shape: objects, groups, counts' }
    ], output: "12600\n[ 'Keyboard', 'Mouse', 'Monitor', 'Cable' ]\n[ '1', '2', '3', '4' ]" },
    { t: 'callout', kind: 'mistake', title: 'reduce without an initial value', text: "`[].reduce((a, b) => a + b)` throws a TypeError on an empty array. Always pass the initial value (the `0` above). Also: do not use `map` just to loop. If you ignore the returned array, you wanted `forEach` or `for...of`." },
    { t: 'table', title: 'Array method cheat-sheet', head: ['Goal', 'Method', 'Mutates?', 'Returns'], rows: [
      ['Transform each item', '`map`', 'no', 'new array'],
      ['Keep some', '`filter`', 'no', 'new array'],
      ['Collapse to one value', '`reduce`', 'no', 'anything'],
      ['First match / index', '`find` / `findIndex` (`findLast`)', 'no', 'item / index, or undefined / -1'],
      ['Any / all pass?', '`some` / `every`', 'no', 'boolean'],
      ['Contains?', '`includes`', 'no', 'boolean'],
      ['Flatten', '`flat(depth)`, `flatMap`', 'no', 'new array'],
      ['Add/remove at end', '`push` / `pop`', '**yes**', 'new length / removed'],
      ['Add/remove at start', '`unshift` / `shift`', '**yes**', 'new length / removed'],
      ['Cut or insert anywhere', '`splice`', '**yes**', 'removed items'],
      ['Copy a range', '`slice(start, end)`', 'no', 'new array'],
      ['Sort', '`sort` (in place) / `toSorted`', 'yes / no', 'array'],
      ['Reverse', '`reverse` / `toReversed`', 'yes / no', 'array'],
      ['Group', '`Object.groupBy(arr, fn)`', 'no', 'object of arrays']
    ] },
    { t: 'code', lang: 'js', title: 'sort has a nasty default', code: `console.log([10, 9, 1, 100].sort());                  // [1, 10, 100, 9]  (string order!)
console.log([10, 9, 1, 100].sort((a, b) => a - b));   // [1, 9, 10, 100]

const students = [{ n: 'Zed', m: 70 }, { n: 'Amy', m: 90 }, { n: 'Bob', m: 70 }];
const ranked = students.toSorted((a, b) => b.m - a.m || a.n.localeCompare(b.n));
console.log(ranked.map(s => s.n), students[0].n);

const grouped = Object.groupBy(students, s => s.m >= 80 ? 'distinction' : 'pass');
console.log(Object.keys(grouped));

console.log([1, [2, [3, [4]]]].flat(Infinity));
console.log(['a b', 'c'].flatMap(s => s.split(' ')));`, notes: [
      { line: 1, text: 'Default sort converts items to strings. ALWAYS pass a comparator for numbers' },
      { line: 2, text: 'Comparator: negative = a first, positive = b first, zero = keep order' },
      { line: 5, text: 'toSorted (ES2023) returns a copy: original array stays untouched. Ties broken by name' },
      { line: 8, text: 'Object.groupBy (ES2024; Node 21+, current browsers) replaces the reduce-grouping boilerplate' }
    ], output: "[ 1, 10, 100, 9 ]\n[ 1, 9, 10, 100 ]\n[ 'Amy', 'Bob', 'Zed' ] Zed\n[ 'pass', 'distinction' ]\n[ 1, 2, 3, 4 ]\n[ 'a', 'b', 'c' ]" },
    { t: 'quiz', q: 'What does `["1", "2", "3"].map(parseInt)` return?', options: ['[1, 2, 3]', '[1, NaN, NaN]', '[NaN, NaN, NaN]', '["1","2","3"]'], answer: 1, why: "map passes (value, index, array), so parseInt gets the index as its radix: parseInt('1',0) is 1, parseInt('2',1) is NaN (radix 1 invalid), parseInt('3',2) is NaN ('3' is not a binary digit). Use `.map(Number)`." },

    { t: 'h', text: 'Destructuring and spread/rest' },
    { t: 'p', text: "Destructuring unpacks arrays and objects into variables in one line. Spread (`...`) expands an iterable; rest (`...`) gathers the leftovers. Same three dots, opposite directions." },
    { t: 'code', lang: 'js', title: 'Destructuring patterns you will see in every codebase', code: `const [first, , third = 0, ...others] = [10, 20, undefined, 40, 50];
console.log(first, third, others);          // 10 0 [40, 50]

let a = 1, b = 2;
[a, b] = [b, a];                            // swap without a temp
console.log(a, b);

const res = { status: 200, data: { user: { id: 7, name: 'Tia' } }, ms: 31 };
const { status, data: { user: { name: userName } }, ms: latency = 0, retry = 3, ...meta } = res;
console.log(status, userName, latency, retry, meta);

function connect({ host = 'localhost', port = 5432 } = {}) {
  return host + ':' + port;
}
console.log(connect({ port: 6000 }));

for (const [i, item] of ['x', 'y'].entries()) console.log(i, item);`, notes: [
      { line: 1, text: 'Skip with a hole, default with =, collect the rest with ...' },
      { line: 5, text: 'Swap without a temporary variable' },
      { line: 9, text: 'Nested pattern + rename (name: userName) + default (retry = 3) + rest' },
      { line: 12, text: 'Destructuring in params gives named arguments with defaults' },
      { line: 17, text: 'entries() + destructuring: index and value in one loop' }
    ], output: "10 0 [ 40, 50 ]\n2 1\n200 Tia 31 3 {}\nlocalhost:6000\n0 x\n1 y" },
    { t: 'code', lang: 'js', title: 'Spread for immutable updates', code: `const state = { user: { name: 'Ila', city: 'Pune' }, todos: ['read', 'code'] };

const next = {
  ...state,                                   // copy top-level keys
  user: { ...state.user, city: 'Delhi' },     // replace nested object with a changed copy
  todos: [...state.todos, 'sleep'],           // new array with extra item
};

const withoutFirst = state.todos.slice(1);
const removed = state.todos.filter(t => t !== 'read');
const replaced = state.todos.map(t => t === 'code' ? 'debug' : t);

console.log(state.user.city, next.user.city, state.todos.length, next.todos.length);
console.log(next.todos.with(0, 'learn'));`, notes: [
      { line: 3, text: 'Never mutate: build a new object. This is how React/Redux detect changes' },
      { line: 5, text: 'Each nested level you change needs its own spread' },
      { line: 14, text: 'array.with(i, v) (ES2023) is the non-mutating "arr[i] = v"' }
    ], output: "Pune Delhi 2 3\n[ 'learn', 'code', 'sleep' ]" },
    { t: 'hand', tone: 'amber', text: "Mutating methods (push, pop, splice, sort, reverse) vs non-mutating (map, filter, slice, toSorted) ka farak React me bahut matter karta hai. State ko mutate kiya toh UI update nahi hoga." },

    { t: 'h', text: 'Map, Set and friends' },
    { t: 'cards', items: [
      { icon: '🗺️', title: 'Map', text: 'Key-value store with ANY key type and insertion order. Use instead of `{}` for dynamic keys. `.get/.set/.has/.size`.' },
      { icon: '🎯', title: 'Set', text: 'Unique values only. `new Set(arr)` de-duplicates in one line. `.has` is O(1) on average.' },
      { icon: '🪶', title: 'WeakMap / WeakSet', text: 'Keys must be objects and are held weakly, so they can be garbage-collected. Ideal for metadata caches.' },
      { icon: '🔣', title: 'Symbol', text: 'Unique, collision-proof property keys. Used for protocols like `Symbol.iterator`.' }
    ] },
    { t: 'code', lang: 'js', title: 'Map and Set in practice', code: `const unique = [...new Set([3, 1, 3, 2, 1])];
console.log(unique);

const stock = new Map();
stock.set('apple', 10).set('banana', 0);
stock.set(42, 'numbers can be keys too');
console.log(stock.get('apple'), stock.has('kiwi'), stock.size);

for (const [fruit, count] of stock) {
  if (typeof fruit === 'string') console.log(fruit, count);
}

const words = 'to be or not to be'.split(' ');
const freq = new Map();
for (const w of words) freq.set(w, (freq.get(w) ?? 0) + 1);
console.log(freq);`, notes: [
      { line: 1, text: 'Set removes duplicates, spread turns it back into an array' },
      { line: 5, text: 'set returns the Map, so calls chain' },
      { line: 15, text: 'Classic frequency counter: the DSA staple' }
    ], output: "[ 3, 1, 2 ]\n10 false 3\napple 10\nbanana 0\nMap(4) { 'to' => 2, 'be' => 2, 'or' => 1, 'not' => 1 }" },
    { t: 'table', title: 'Object vs Map', head: ['', 'Object', 'Map'], rows: [
      ['Key types', 'string / symbol', 'anything'],
      ['Order', 'integer-like keys first, then insertion', 'strictly insertion'],
      ['Size', '`Object.keys(o).length`', '`map.size`'],
      ['Inherited keys', 'possible clash (`toString`)', 'none'],
      ['JSON support', 'yes', 'no (convert first)'],
      ['Best for', 'fixed-shape records', 'dynamic dictionaries, caches']
    ] },

    { t: 'h', text: 'Other ES6+ features worth knowing' },
    { t: 'table', head: ['Feature', 'Example', 'Since'], rows: [
      ['Template literals', '`${a} + ${b}`', 'ES2015'],
      ['Default / rest / spread', '`(a = 1, ...r)`', 'ES2015'],
      ['`for...of`', 'loop over any iterable', 'ES2015'],
      ['`Array.includes`, `**`', '`arr.includes(x)`, `2 ** 8`', 'ES2016'],
      ['`async/await`, `Object.entries`', 'see async lecture', 'ES2017'],
      ['Object spread, `finally`', '`{ ...a }`, `promise.finally()`', 'ES2018'],
      ['`flat`, `flatMap`, `fromEntries`', '`arr.flat()`', 'ES2019'],
      ['`?.`, `??`, `BigInt`, `dynamic import()`', '`a?.b ?? c`', 'ES2020'],
      ['`??=`, `replaceAll`, `Promise.any`', '`x ??= 5`', 'ES2021'],
      ['`#private`, `at()`, top-level await, `Object.hasOwn`', '`arr.at(-1)`', 'ES2022'],
      ['`toSorted`, `findLast`, `with`', 'copy-based array methods', 'ES2023'],
      ['`Object.groupBy`, `Promise.withResolvers`', 'grouping, deferred promises', 'ES2024']
    ] },

    { t: 'h', text: 'Modules: splitting code into files' },
    { t: 'p', text: "Before modules, everything shared one global scope and files collided. **ES Modules (ESM)** give each file its own scope. You explicitly `export` what is public and `import` what you need. Bundlers and browsers can then drop unused code (tree-shaking)." },
    { t: 'codetabs', tabs: [
      { label: 'math.js (exports)', lang: 'js', code: `export const PI = 3.14159;
export function area(r) { return PI * r * r; }

export default class Circle {
  constructor(r) { this.r = r; }
}`, notes: [
        { line: 1, text: 'Named export: imported with the same name in braces' },
        { line: 4, text: 'Default export: one per file, imported with any name' }
      ] },
      { label: 'app.js (imports)', lang: 'js', code: `import Circle, { PI, area as circleArea } from './math.js';
import * as math from './math.js';

console.log(PI, circleArea(2), new Circle(1).r);
console.log(math.area(3));

const { default: Lazy } = await import('./heavy.js');   // dynamic import`, notes: [
        { line: 1, text: 'Default without braces, named with braces, rename with as' },
        { line: 2, text: 'Namespace import: everything as one object' },
        { line: 7, text: 'import() returns a promise: load code on demand (code-splitting)' }
      ] },
      { label: 'In HTML', lang: 'html', code: `<script type="module" src="app.js"></script>

<!-- modules: strict mode, deferred by default,
     own scope, loaded once, CORS rules apply -->`, notes: [{ line: 1, text: 'type="module" is required for import/export in the browser' }] }
    ] },
    { t: 'table', title: 'ESM vs CommonJS', head: ['', 'ES Modules', 'CommonJS (Node classic)'], rows: [
      ['Syntax', '`import` / `export`', '`require()` / `module.exports`'],
      ['Loading', 'static, analysed before running (tree-shakable)', 'dynamic, runs at call time'],
      ['Exports are', '**live bindings** (see updates)', 'copies of values'],
      ['Async?', 'yes, supports top-level `await`', 'no'],
      ['Node setup', '`"type": "module"` or `.mjs`', 'default for `.js`, or `.cjs`'],
      ['Where', 'browsers, modern Node, bundlers', 'older Node packages']
    ] },
    { t: 'callout', kind: 'tip', title: 'Real-world habits', text: "Prefer named exports (better auto-import and refactoring). Always include the file extension in Node ESM (`'./math.js'`). Avoid circular imports: file A imports B which imports A leads to half-initialised bindings." },
    { t: 'qa', title: 'Interview round', items: [
      { q: 'map vs forEach?', a: "`map` returns a new array of the callback results and is for transformations. `forEach` returns `undefined` and is only for side effects. Neither can be stopped early with `break`; use `for...of`, `some` or `every` if you need to." },
      { q: 'How do you remove duplicates from an array?', a: "`[...new Set(arr)]` for primitives. For objects, key by an id using a `Map` or `reduce`, because objects are compared by reference." },
      { q: 'Spread vs rest?', a: "Both use `...`. In a call, array literal or object literal it **spreads** (expands) values. In a parameter list or destructuring pattern it **collects** the remaining values (rest)." },
      { q: 'ESM vs CommonJS?', a: "ESM is the standard (`import/export`), statically analysable, async-capable, with live bindings. CommonJS is Node's older `require` system that loads synchronously and exports copies. New code should use ESM." },
      { q: 'Does `sort` mutate? What about default ordering?', a: "Yes, `sort` mutates and by default compares elements as strings, so `[10, 9, 1].sort()` gives `[1, 10, 9]`. Pass a comparator or use `toSorted` for a copy." }
    ] },
    { t: 'keypoints', items: [
      '`map` transforms, `filter` selects, `reduce` folds. Always give `reduce` an initial value.',
      '`sort()` is string-based and mutating: pass a comparator, or use `toSorted`.',
      'Know which methods mutate: push/pop/shift/unshift/splice/sort/reverse.',
      'Destructuring + defaults + rest make function signatures and data access concise.',
      'Spread builds new objects/arrays: the core of immutable updates.',
      '`Set` for uniqueness, `Map` for dynamic key-value data.',
      'ES modules: named vs default exports, live bindings, `type="module"`, dynamic `import()`.'
    ] }
  ]
},
{
  id: 'iterators-generators-errors', title: 'Iterators, Generators & Error Handling', minutes: 20, part: 'Part 4 · Advanced Language',
  summary: 'How for...of really works, pausable generator functions, and writing error handling that does not hide bugs.',
  blocks: [
    { t: 'h', text: 'The iteration protocol' },
    { t: 'p', text: "Arrays, strings, Maps, Sets and `arguments` all work with `for...of`, spread and destructuring. That is not magic. They all follow one tiny contract: an object is **iterable** if it has a method at `[Symbol.iterator]` that returns an **iterator**, an object with a `next()` method returning `{ value, done }`." },
    { t: 'diagram', kind: 'seq', title: 'What for (const x of iterable) does', actors: ['for...of loop', 'iterable', 'iterator'], messages: [
      { from: 0, to: 1, text: '[Symbol.iterator]()' },
      { from: 1, to: 2, text: 'creates iterator', dashed: true },
      { from: 0, to: 2, text: 'next()' },
      { from: 2, to: 0, text: '{ value: 10, done: false }', dashed: true },
      { from: 0, to: 2, text: 'next()' },
      { from: 2, to: 0, text: '{ value: undefined, done: true }', dashed: true }
    ], caption: 'The loop stops as soon as done is true. If you break out early, it also calls iterator.return() so resources can clean up.' },
    { t: 'code', lang: 'js', title: 'Making your own object iterable', code: `class Range {
  constructor(start, end, step = 1) {
    Object.assign(this, { start, end, step });
  }

  [Symbol.iterator]() {
    let current = this.start;
    const { end, step } = this;
    return {
      next: () => current <= end
        ? { value: (current += step) - step, done: false }
        : { value: undefined, done: true }
    };
  }
}

console.log([...new Range(1, 10, 3)]);       // spread uses the protocol
for (const n of new Range(1, 3)) console.log(n);
const [first, second] = new Range(5, 100);   // destructuring too
console.log(first, second);`, notes: [
      { line: 6, text: 'This well-known symbol is the hook for for...of, spread and destructuring' },
      { line: 10, text: 'Each next() call returns the next value and advances the state' },
      { line: 12, text: 'done: true ends the loop' },
      { line: 17, text: 'Spread, for...of, Array.from, Promise.all, Map(...) all consume iterables' }
    ], output: '[ 1, 4, 7, 10 ]\n1\n2\n3\n5 6' },
    { t: 'table', title: 'for, for...in, for...of, forEach', head: ['Loop', 'Gives you', 'Works on', 'break / await?'], rows: [
      ['`for (let i...)`', 'index', 'anything indexed', 'yes / yes'],
      ['`for...in`', 'enumerable **keys** (strings), includes inherited', 'objects (avoid for arrays)', 'yes / yes'],
      ['`for...of`', '**values**', 'any iterable', 'yes / yes'],
      ['`arr.forEach(fn)`', 'value, index', 'arrays', 'no / no (does not wait)']
    ] },
    { t: 'quiz', q: 'What does `for (const x in ["a", "b"])` log?', options: ["'a' then 'b'", "'0' then '1'", '0 then 1 (numbers)', 'Nothing'], answer: 1, why: "`for...in` loops over keys, and keys are always strings: '0' and '1'. Use `for...of` for values." },

    { t: 'h', text: 'Generators: functions that can pause' },
    { t: 'p', text: "A **generator** (`function*`) does not run when you call it. It returns an iterator. Each `next()` resumes it until the next `yield`, which hands a value out and **freezes the function** with all its local variables intact. That makes lazy sequences and custom iterables very short to write." },
    { t: 'code', lang: 'js', title: 'Generator basics', code: `function* idGenerator(prefix) {
  let n = 1;
  while (true) {                    // infinite, but lazy: no problem
    yield prefix + '-' + n++;
  }
}

const ids = idGenerator('ORD');
console.log(ids.next());            // { value: 'ORD-1', done: false }
console.log(ids.next().value);      // 'ORD-2'

function* take(iterable, count) {
  let i = 0;
  for (const item of iterable) {
    if (i++ >= count) return;
    yield item;
  }
}
console.log([...take(idGenerator('U'), 3)]);

// two-way communication
function* chat() {
  const name = yield 'What is your name?';
  const lang = yield 'Hi ' + name + ', favourite language?';
  return name + ' likes ' + lang;
}
const g = chat();
console.log(g.next().value);
console.log(g.next('Isha').value);
console.log(g.next('JS'));`, notes: [
      { line: 3, text: 'An infinite loop is safe: the function only advances when asked' },
      { line: 4, text: 'yield pauses here and hands out the value' },
      { line: 8, text: 'Nothing has run yet in idGenerator until the first next()' },
      { line: 23, text: 'The argument of next(x) becomes the RESULT of the paused yield' },
      { line: 25, text: 'return inside a generator produces the final { value, done: true }' }
    ], output: "{ value: 'ORD-1', done: false }\nORD-2\n[ 'U-1', 'U-2', 'U-3' ]\nWhat is your name?\nHi Isha, favourite language?\n{ value: 'Isha likes JS', done: true }" },
    { t: 'analogy', title: 'Pause button', text: "Normal function = pura video ek baar me chalta hai. Generator = video with pause button: `yield` pe pause, `next()` pe play. Aur har pause pe video ki saari state (variables) wahin ki wahin rehti hai." },
    { t: 'callout', kind: 'info', title: 'Where generators matter in real life', text: "Lazy pagination/streams, custom iterators, redux-saga, and conceptually `async/await` itself: an `async` function is like a generator that yields promises and a runner that resumes it when each promise settles. For await-in-loops there are **async generators**: `async function*` consumed with `for await...of`." },
    { t: 'code', lang: 'js', title: 'Async generator: paginated API', code: `async function* fetchAllPages(url) {
  let page = 1;
  while (true) {
    const res = await fetch(url + '?page=' + page);
    const { items, hasMore } = await res.json();
    yield* items;                    // delegate: yield each item one by one
    if (!hasMore) return;
    page++;
  }
}

for await (const product of fetchAllPages('/api/products')) {
  console.log(product.name);
  if (product.price > 5000) break;   // stops fetching further pages
}`, notes: [
      { line: 6, text: 'yield* hands over every item of another iterable' },
      { line: 12, text: 'for await...of awaits each step; pages are fetched lazily' },
      { line: 14, text: 'break stops the generator, so no extra pages are fetched' }
    ] },

    { t: 'h', text: 'Error handling' },
    { t: 'p', text: "Errors will happen: bad input, network drops, `undefined.name`. Good error handling means failing **loudly in development**, **gracefully for users**, and never swallowing a problem silently." },
    { t: 'code', lang: 'js', title: 'try / catch / finally', code: `function parseConfig(text) {
  try {
    const cfg = JSON.parse(text);
    if (!cfg.port) throw new Error('port is required');
    return cfg;
  } catch (err) {
    if (err instanceof SyntaxError) {
      throw new Error('Config is not valid JSON', { cause: err });
    }
    throw err;                      // do not swallow what you cannot handle
  } finally {
    console.log('parse attempt finished');   // runs on success AND failure
  }
}

try {
  parseConfig('{ bad json');
} catch (e) {
  console.log(e.message, '<-', e.cause.name);
}`, notes: [
      { line: 4, text: 'throw can throw anything, but always throw Error objects: they carry a stack trace' },
      { line: 7, text: 'Handle only errors you understand' },
      { line: 8, text: '{ cause } (ES2022) chains the original error for debugging' },
      { line: 10, text: 'Re-throw the rest so it surfaces somewhere' },
      { line: 12, text: 'finally always runs: cleanup of timers, file handles, spinners' }
    ], output: 'parse attempt finished\nConfig is not valid JSON <- SyntaxError' },
    { t: 'code', lang: 'js', title: 'Custom errors', code: `class ValidationError extends Error {
  constructor(field, message) {
    super(message);
    this.name = 'ValidationError';
    this.field = field;
  }
}

function validateAge(age) {
  if (!Number.isInteger(age) || age < 0) throw new ValidationError('age', 'Age must be a positive integer');
  return age;
}

try {
  validateAge(-5);
} catch (e) {
  if (e instanceof ValidationError) console.log('Fix field:', e.field);
  else throw e;
}`, notes: [
      { line: 1, text: 'Extending Error gives you a stack trace for free' },
      { line: 4, text: 'Set name so logs say ValidationError and not Error' },
      { line: 17, text: 'instanceof lets callers react to specific failure types' }
    ], output: 'Fix field: age' },
    { t: 'table', title: 'Built-in error types', head: ['Type', 'Typical cause'], rows: [
      ['`TypeError`', "`undefined.x`, calling a non-function, assigning to const"],
      ['`ReferenceError`', 'variable does not exist / TDZ'],
      ['`SyntaxError`', 'bad code or bad `JSON.parse` input'],
      ['`RangeError`', 'invalid array length, infinite recursion (stack overflow)'],
      ['`URIError`, `EvalError`', 'rare']
    ] },
    { t: 'callout', kind: 'mistake', title: 'The empty catch', text: "`catch (e) {}` hides bugs for months. At minimum log it. Also remember: `try/catch` only catches errors thrown **synchronously** inside it. A rejected promise or a `setTimeout` callback error escapes it. Async errors are handled with `.catch()` or `try/await/catch`, covered next." },
    { t: 'hand', tone: 'green', text: "Browser me global safety net: `window.addEventListener('error', ...)` aur `'unhandledrejection'`. Production me yahan se Sentry jaisa tool errors report karta hai. Node me `process.on('uncaughtException')`." },
    { t: 'qa', title: 'Interview round', items: [
      { q: 'What is an iterator vs an iterable?', a: "An iterable has a `[Symbol.iterator]()` method returning an iterator. An iterator has `next()` that returns `{ value, done }`. Generators are both: calling one returns an object that is its own iterator and is also iterable." },
      { q: 'What does `yield` do?', a: "It pauses the generator, returns a value to the caller of `next()`, and keeps local state. The next `next(arg)` resumes after the `yield`, with `arg` becoming the value of the yield expression." },
      { q: 'What happens when both try and finally contain return?', a: "`finally` runs last and its `return` overrides the try's return (and swallows a thrown error). That is why returning from `finally` is considered bad practice." },
      { q: 'for...in vs for...of?', a: "`for...in` iterates enumerable property keys (strings, including inherited). `for...of` iterates the values produced by an iterable's iterator." }
    ] },
    { t: 'keypoints', items: [
      'Iterable = has `[Symbol.iterator]`; iterator = has `next()` returning `{ value, done }`.',
      '`for...of`, spread, destructuring, `Array.from` all run on that protocol.',
      '`for...in` = keys; `for...of` = values.',
      'Generators (`function*` + `yield`) pause and resume with their state intact; great for lazy data.',
      'Async generators + `for await...of` stream async data.',
      'Throw `Error` objects (custom subclasses + `cause`), catch only what you can handle, re-throw the rest.',
      '`try/catch` handles synchronous errors only; `finally` always runs.'
    ] }
  ]
},
{
  id: 'async-promises-await', title: 'Async JavaScript: Callbacks to async/await', minutes: 24, part: 'Part 5 · Async & the Browser',
  summary: 'Why async exists, callback hell, promises and their combinators, async/await patterns, and error handling that actually works.',
  blocks: [
    { t: 'h', text: 'Why async at all?' },
    { t: 'p', text: "JavaScript runs your code on **one thread**. If you waited synchronously for a 2-second network call, the whole page (clicks, scrolling, animations) would freeze for 2 seconds. So slow things (network, timers, files, databases) are started and the result is delivered **later**, while the thread keeps working. How that 'later' is delivered has evolved three times." },
    { t: 'analogy', title: 'Restaurant', text: "Waiter (the single thread) order leke kitchen ko de deta hai aur table 2 ka order lene chala jata hai. Wo kitchen ke samne khada nahi rehta. Khana ready hone pe bell bajti hai (callback / promise resolve) aur wo serve kar deta hai. Ek waiter, bahut tables: yehi async hai." },
    { t: 'codetabs', tabs: [
      { label: '1. Callbacks', lang: 'js', code: `getUser(1, (err, user) => {
  if (err) return handle(err);
  getOrders(user.id, (err, orders) => {
    if (err) return handle(err);
    getInvoice(orders[0].id, (err, invoice) => {
      if (err) return handle(err);
      console.log(invoice.total);
    });
  });
});`, notes: [
        { line: 1, text: 'Error-first callback convention (Node style)' },
        { line: 3, text: 'Each dependent step nests deeper: the "pyramid of doom"' },
        { line: 2, text: 'Error handling repeated at every level' }
      ] },
      { label: '2. Promises', lang: 'js', code: `getUser(1)
  .then(user => getOrders(user.id))
  .then(orders => getInvoice(orders[0].id))
  .then(invoice => console.log(invoice.total))
  .catch(handle);`, notes: [
        { line: 2, text: 'Returning a promise from then flattens the chain' },
        { line: 5, text: 'One catch handles a failure from anywhere above' }
      ] },
      { label: '3. async/await', lang: 'js', code: `async function showInvoice() {
  try {
    const user = await getUser(1);
    const orders = await getOrders(user.id);
    const invoice = await getInvoice(orders[0].id);
    console.log(invoice.total);
  } catch (err) {
    handle(err);
  }
}`, notes: [
        { line: 3, text: 'Reads top to bottom like synchronous code, but never blocks the thread' },
        { line: 7, text: 'Ordinary try/catch works for awaited failures' }
      ] }
    ] },
    { t: 'callout', kind: 'warn', title: 'Inversion of control', text: "With callbacks you hand your function to code you do not control. It might call it twice, never, or too early. Promises fix this: a promise settles **once** and you attach handlers to it." },

    { t: 'h', text: 'Promises properly' },
    { t: 'p', text: "A **Promise** is an object representing a value that is not ready yet. It is in exactly one of three states, and once it leaves *pending* it never changes again." },
    { t: 'diagram', kind: 'graph', title: 'Promise states', nodes: [
      { id: 'p', label: 'pending', x: 12, y: 50, tone: 'amber' },
      { id: 'f', label: 'fulfilled (value)', x: 62, y: 20, tone: 'green' },
      { id: 'r', label: 'rejected (reason)', x: 62, y: 80, tone: 'red' },
      { id: 'then', label: '.then(onOk)', x: 92, y: 20, tone: 'violet' },
      { id: 'catch', label: '.catch(onErr)', x: 92, y: 80, tone: 'violet' }
    ], edges: [
      { from: 'p', to: 'f', label: 'resolve(v)', directed: true },
      { from: 'p', to: 'r', label: 'reject(e) / throw', directed: true },
      { from: 'f', to: 'then', directed: true },
      { from: 'r', to: 'catch', directed: true }
    ], caption: 'Settled = fulfilled or rejected. Handlers attached later still fire (queued as microtasks).' },
    { t: 'code', lang: 'js', title: 'Creating, chaining, and error flow', code: `const wait = (ms, value, fail = false) =>
  new Promise((resolve, reject) => {
    setTimeout(() => (fail ? reject(new Error('Boom')) : resolve(value)), ms);
  });

wait(100, 5)
  .then(n => n * 2)                       // returns a plain value -> next then gets 10
  .then(n => wait(100, n + 1))            // returns a promise -> chain waits for it
  .then(n => { throw new Error('Bad ' + n); })
  .then(() => console.log('skipped'))     // skipped: we are in rejected mode
  .catch(err => { console.log('caught', err.message); return 'recovered'; })
  .then(v => console.log('then after catch:', v))
  .finally(() => console.log('cleanup'));`, notes: [
      { line: 2, text: 'Executor runs synchronously; resolve/reject settle it later' },
      { line: 7, text: 'Whatever a then callback returns becomes the next promise\'s value' },
      { line: 9, text: 'A throw inside then turns the chain into a rejected state' },
      { line: 11, text: 'catch returns a value, so the chain is healthy again afterwards' },
      { line: 13, text: 'finally runs either way and passes the value/error through' }
    ], output: 'caught Bad 11\nthen after catch: recovered\ncleanup' },
    { t: 'hand', tone: 'pink', text: "Common galti: `.then(user => { getOrders(user.id); })` me `return` bhool jana. Bina return ke chain next step ka intezaar nahi karta aur agle then ko undefined milta hai." },
    { t: 'table', title: 'Promise combinators', head: ['Method', 'Resolves when', 'Rejects when', 'Use for'], rows: [
      ['`Promise.all([...])`', 'ALL fulfilled (array of values, same order)', 'the FIRST rejection', 'independent requests, all required'],
      ['`Promise.allSettled([...])`', 'all settled, array of `{status, value/reason}`', 'never', 'show partial results'],
      ['`Promise.race([...])`', 'first settled (either way)', 'first settled is a rejection', 'timeouts'],
      ['`Promise.any([...])`', 'first FULFILLED', 'all rejected (AggregateError)', 'fastest mirror / fallback']
    ] },

    { t: 'h', text: 'async / await' },
    { t: 'p', text: "`async` functions always return a promise. `await` pauses *that function only* until the promise settles and gives you the value (or throws the rejection). Other code keeps running while you wait. It is syntax over promises, nothing more." },
    { t: 'code', lang: 'js', title: 'Sequential vs parallel', code: `const delay = (ms, v) => new Promise(r => setTimeout(() => r(v), ms));

async function sequential() {
  console.time('seq');
  const a = await delay(500, 'profile');
  const b = await delay(500, 'orders');       // starts only after a finished
  console.timeEnd('seq');                      // ~1000ms
  return [a, b];
}

async function parallel() {
  console.time('par');
  const [a, b] = await Promise.all([delay(500, 'profile'), delay(500, 'orders')]);
  console.timeEnd('par');                      // ~500ms
  return [a, b];
}

await sequential();
await parallel();`, notes: [
      { line: 6, text: 'Independent calls awaited one after another waste time' },
      { line: 13, text: 'Start both first, then wait together: total time = slowest one' }
    ], output: 'seq: ~1000ms\npar: ~500ms' },
    { t: 'compare', left: { title: 'forEach + async: broken', tone: 'bad', items: ['forEach ignores returned promises', 'Code after the loop runs before the work finishes'], lang: 'js', code: `async function saveAll(items) {
  items.forEach(async (item) => {
    await save(item);
  });
  console.log('done');   // prints too early
}` }, right: { title: 'for...of or Promise.all', tone: 'good', items: ['for...of = one after another', 'Promise.all(map) = all at once'], lang: 'js', code: `async function saveAll(items) {
  // in order
  for (const item of items) await save(item);
  // or in parallel
  await Promise.all(items.map(save));
  console.log('done');
}` } },
    { t: 'h3', text: 'Error handling patterns' },
    { t: 'code', lang: 'js', title: 'fetch gotchas, timeout and retry', code: `async function getJson(url, { timeoutMs = 5000, retries = 2 } = {}) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(timeoutMs) });
      if (!res.ok) throw new Error('HTTP ' + res.status);   // fetch does NOT reject on 404/500
      return await res.json();
    } catch (err) {
      if (attempt === retries) throw err;                   // out of retries
      await new Promise(r => setTimeout(r, 2 ** attempt * 300));   // exponential backoff
    }
  }
}

try {
  const user = await getJson('/api/user/7');
  console.log(user.name);
} catch (err) {
  console.error('Could not load user:', err.message);
}`, notes: [
      { line: 4, text: 'AbortSignal.timeout cancels the request after N ms' },
      { line: 5, text: 'fetch only rejects on network failure. HTTP errors need a manual res.ok check' },
      { line: 6, text: 'return await inside try so a failure of json() is caught here' },
      { line: 9, text: 'Wait 300ms, 600ms, 1200ms... between attempts' }
    ] },
    { t: 'callout', kind: 'mistake', title: 'Unhandled rejections', text: "A rejected promise nobody handles prints a warning in browsers and **crashes the process in Node 15+**. Always `await` inside try/catch or end chains with `.catch`. Also: forgetting `await` means you hold a promise (always truthy!) instead of the value: `if (isAdmin(user))` is always true if `isAdmin` is async." },
    { t: 'code', lang: 'js', title: 'Handy utilities', code: `// Promise.allSettled: keep partial results
const results = await Promise.allSettled([fetch('/a'), fetch('/b'), fetch('/c')]);
const ok = results.filter(r => r.status === 'fulfilled').map(r => r.value);

// race for a timeout
const timeout = new Promise((_, rej) => setTimeout(() => rej(new Error('Timed out')), 3000));
const data = await Promise.race([fetch('/slow'), timeout]);

// Promise.withResolvers (ES2024): a promise you settle from outside
const { promise, resolve } = Promise.withResolvers();
button.addEventListener('click', () => resolve('clicked'), { once: true });
console.log(await promise);

// run N tasks with a limit? process in chunks
for (let i = 0; i < urls.length; i += 5) {
  await Promise.all(urls.slice(i, i + 5).map(u => fetch(u)));
}`, notes: [
      { line: 3, text: 'Failures are just entries in the array, so one bad call does not discard the rest' },
      { line: 7, text: 'Whoever settles first wins' },
      { line: 10, text: 'Handy for turning event-based APIs into awaitable ones' }
    ] },
    { t: 'quiz', q: 'What does an `async` function return when it does `return 5`?', options: ['5', 'A promise that fulfils with 5', 'undefined', 'A promise that is pending forever'], answer: 1, why: "`async` always wraps the result in a promise. A thrown error becomes a rejected promise." },
    { t: 'quiz', q: 'In `Promise.all([a, b, c])` where b rejects after 100ms and a, c take 5 seconds, when does the all-promise reject?', options: ['After 5 seconds', 'After 100ms', 'Never', 'After a and c finish'], answer: 1, why: "Promise.all rejects immediately on the first rejection. The others keep running, but their results are ignored. Use `allSettled` to wait for all." },
    { t: 'qa', title: 'Interview round', items: [
      { q: 'What is a promise and what are its states?', a: "An object representing the eventual result of an async operation. States: pending, then fulfilled or rejected (together called settled). Once settled it is immutable. Consumers attach `then/catch/finally`; handlers run as microtasks." },
      { q: 'Promise.all vs allSettled vs race vs any?', a: "`all`: all must succeed, rejects on first failure. `allSettled`: waits for everything, never rejects. `race`: first to settle wins. `any`: first to fulfil wins, rejects only if all reject." },
      { q: 'How do you run async calls in parallel with await?', a: "Create the promises first, then await them together: `await Promise.all([a(), b()])`. Awaiting one after another runs them sequentially." },
      { q: 'Is async/await blocking?', a: "It pauses only the async function, not the thread. The rest of the program continues, and the function resumes via a microtask when the awaited promise settles." },
      { q: 'Why does fetch not throw on 404?', a: "fetch rejects only for network-level failures. A 404/500 is still a valid HTTP response, so check `response.ok` yourself." }
    ] },
    { t: 'keypoints', items: [
      'JS is single-threaded; slow work is started and finished later via callbacks, promises or await.',
      'Promises settle once (fulfilled/rejected) and chain: return a value or a promise from `then`.',
      'A `catch` recovers the chain; `finally` is for cleanup.',
      '`async` functions return promises; `await` pauses only that function.',
      'Independent work: `Promise.all`. Do not use `await` in a loop when order does not matter.',
      '`forEach` does not wait for async callbacks: use `for...of` or `Promise.all(map)`.',
      '`fetch` rejects only on network failure: check `res.ok`. Add timeout and retry for flaky calls.'
    ] }
  ]
},
{
  id: 'event-loop-dom-events', title: 'The Event Loop, DOM & Events', minutes: 25, part: 'Part 5 · Async & the Browser',
  summary: 'Call stack, Web APIs, microtasks vs macrotasks drawn step by step, then DOM manipulation, bubbling, delegation and rendering.',
  blocks: [
    { t: 'h', text: 'The pieces of the runtime' },
    { t: 'p', text: "JavaScript the *language* has just a call stack and a heap. Everything async (timers, fetch, DOM events) comes from the **host environment**: the browser or Node. The **event loop** is the coordinator that moves finished async work back onto the stack when the stack is empty." },
    { t: 'diagram', kind: 'graph', title: 'The browser event loop', nodes: [
      { id: 'stack', label: 'Call Stack', x: 12, y: 50, tone: 'violet' },
      { id: 'api', label: 'Web APIs (timers, fetch, DOM)', x: 45, y: 12, tone: 'cyan' },
      { id: 'micro', label: 'Microtask Queue (promises)', x: 60, y: 50, tone: 'pink' },
      { id: 'task', label: 'Task Queue (setTimeout, events)', x: 60, y: 88, tone: 'amber' },
      { id: 'loop', label: 'Event Loop', x: 90, y: 68, tone: 'green' },
      { id: 'render', label: 'Render (style, layout, paint)', x: 90, y: 25, tone: 'gray' }
    ], edges: [
      { from: 'stack', to: 'api', label: 'setTimeout(), fetch()', directed: true },
      { from: 'api', to: 'task', label: 'timer done / event', directed: true },
      { from: 'api', to: 'micro', label: 'promise settled', directed: true },
      { from: 'micro', to: 'loop', directed: true },
      { from: 'task', to: 'loop', directed: true },
      { from: 'loop', to: 'stack', label: 'stack empty? push next', directed: true },
      { from: 'loop', to: 'render', directed: true }
    ], caption: 'The stack runs your code. Slow things are handed to Web APIs. When they finish, their callbacks wait in a queue. The loop feeds the stack only when it is completely empty.' },
    { t: 'steps', title: 'One turn of the loop', items: [
      { title: 'Run one task', text: "Take the oldest macrotask (the initial script, a timer callback, a click handler) and run it until the call stack is empty." },
      { title: 'Drain ALL microtasks', text: "Run every queued microtask (promise `.then`, `await` continuation, `queueMicrotask`), including new ones queued while draining. Only when the microtask queue is empty do we move on." },
      { title: 'Maybe render', text: "If it is time (about every 16ms for 60Hz), the browser runs `requestAnimationFrame` callbacks, then style, layout and paint." },
      { title: 'Repeat', text: "Pick the next macrotask. If the queue is empty, wait." }
    ] },
    { t: 'table', title: 'Microtasks vs macrotasks', head: ['', 'Microtask', 'Macrotask (task)'], rows: [
      ['Examples', '`promise.then/catch/finally`, `await` continuation, `queueMicrotask`, `MutationObserver`', '`setTimeout`, `setInterval`, DOM events, I/O, `MessageChannel`, `setImmediate` (Node)'],
      ['When they run', 'right after the current task, before anything else', 'one per loop turn'],
      ['Priority', '**higher**: all drained first', 'lower'],
      ['Can starve the loop?', 'yes: an endless microtask chain blocks rendering and timers', 'no: render can happen between tasks']
    ] },
    { t: 'h', text: 'Predicting output: the classic' },
    { t: 'code', lang: 'js', title: 'What prints, and in which order?', code: `console.log('1: script start');

setTimeout(() => console.log('2: timeout'), 0);

Promise.resolve()
  .then(() => console.log('3: promise 1'))
  .then(() => console.log('4: promise 2'));

queueMicrotask(() => console.log('5: microtask'));

console.log('6: script end');`, notes: [
      { line: 1, text: 'Synchronous: runs immediately on the stack' },
      { line: 3, text: 'Timer handed to Web APIs; callback goes to the TASK queue after 0ms' },
      { line: 5, text: 'then-callback goes to the MICROTASK queue (the promise is already resolved)' },
      { line: 7, text: 'This second then is queued only after the first one finishes' },
      { line: 11, text: 'Sync code finishes first, then microtasks drain, then the timer' }
    ], output: '1: script start\n6: script end\n3: promise 1\n5: microtask\n4: promise 2\n2: timeout' },
    { t: 'diagram', kind: 'seq', title: 'Same program: who hands work to whom', actors: ['Call stack', 'Microtask queue', 'Task queue'], messages: [
      { from: 0, to: 2, text: 'setTimeout: callback waits (2: timeout)' },
      { from: 0, to: 1, text: 'then(): promise 1 waits' },
      { from: 0, to: 1, text: 'queueMicrotask: 5 waits' },
      { from: 1, to: 0, text: 'script done, stack empty: run 3 (queues 4)', dashed: true },
      { from: 1, to: 0, text: 'run 5: microtask', dashed: true },
      { from: 1, to: 0, text: 'run 4: promise 2', dashed: true },
      { from: 2, to: 0, text: 'microtasks empty: run 2 timeout', dashed: true }
    ], caption: 'Sync logs (1 and 6) happen on the stack before any queue is touched.' },
    { t: 'quiz', q: "What is the output?\n\n`console.log('A'); setTimeout(() => console.log('B'), 0); Promise.resolve().then(() => console.log('C')); console.log('D');`", options: ['A B C D', 'A D B C', 'A D C B', 'A C D B'], answer: 2, why: "Sync first (A, D). Then microtasks (C). Then the macrotask timer (B), even though its delay is 0." },
    { t: 'code', lang: 'js', title: 'async/await is promise machinery too', code: `async function a() {
  console.log('a1');
  await b();                     // continuation goes to the microtask queue
  console.log('a2');
}
async function b() { console.log('b'); }

console.log('start');
a();
Promise.resolve().then(() => console.log('p'));
console.log('end');`, notes: [
      { line: 3, text: 'b() runs synchronously and returns a promise; everything after the await becomes a microtask' },
      { line: 9, text: 'a() pauses at its await and hands control back to the caller immediately' },
      { line: 10, text: 'Queued AFTER a2\'s continuation, so p prints after a2' }
    ], output: 'start\na1\nb\nend\na2\np' },
    { t: 'callout', kind: 'warn', title: 'Never block the stack', text: "A long synchronous loop (`for (i < 1e9)`), a huge `JSON.parse`, or heavy sorting freezes clicks, animations and timers, because nothing else can run until the stack empties. Fixes: split work into chunks with `setTimeout`/`requestIdleCallback`, move it to a **Web Worker**, or do it on the server." },
    { t: 'code', lang: 'js', title: 'setTimeout(fn, 0) is not instant', code: `const start = performance.now();

setTimeout(() => {
  console.log('timer ran after', Math.round(performance.now() - start), 'ms');
}, 10);

while (performance.now() - start < 200) { /* busy for 200ms */ }
console.log('loop done');`, notes: [
      { line: 3, text: 'The delay is a MINIMUM wait before the callback becomes eligible' },
      { line: 7, text: 'The stack is busy, so the timer must wait for the loop to finish' }
    ], output: 'loop done\ntimer ran after 200 ms' },
    { t: 'hand', tone: 'amber', text: "Node.js me thoda alag: `process.nextTick` sabse pehle (promises se bhi pehle), phir promise microtasks, aur timers/`setImmediate` event loop ke phases me chalte hain. Node lecture me detail aayegi. Browser interview ke liye upar wala model kaafi hai." },

    { t: 'h', text: 'The DOM in 5 minutes' },
    { t: 'p', text: "The **DOM** (Document Object Model) is the browser's live tree of objects built from your HTML. JavaScript reads and edits that tree and the browser redraws the page." },
    { t: 'diagram', kind: 'tree', title: 'HTML becomes a tree', root: { label: 'document', children: [
      { label: '<html>', children: [
        { label: '<head>', children: [{ label: '<title>' }] },
        { label: '<body>', children: [
          { label: '<ul id="todos">', children: [{ label: '<li>' }, { label: '<li>' }] },
          { label: '<button>' }
        ] }
      ] }
    ] } },
    { t: 'code', lang: 'js', title: 'Select, create, update', code: `const list = document.querySelector('#todos');          // first match (CSS selector)
const items = document.querySelectorAll('#todos li');   // static NodeList

function addTodo(text) {
  const li = document.createElement('li');
  li.textContent = text;                 // safe: treated as text
  li.classList.add('todo');
  li.dataset.id = crypto.randomUUID();   // <li data-id="...">
  list.append(li);
}

addTodo('Learn closures');
list.firstElementChild.classList.toggle('done');
list.firstElementChild.setAttribute('aria-checked', 'true');

// DANGER: user input into innerHTML = XSS
// list.innerHTML = '<li>' + userInput + '</li>';`, notes: [
      { line: 1, text: 'querySelector takes any CSS selector. getElementById is slightly faster, rarely matters' },
      { line: 6, text: 'textContent never parses HTML, so user input cannot inject scripts' },
      { line: 8, text: 'data-* attributes are available through the dataset object' },
      { line: 17, text: 'innerHTML parses HTML: never put untrusted strings in it' }
    ] },

    { t: 'h', text: 'Events: capture, target, bubble' },
    { t: 'p', text: "When you click a button, the event does not only fire on the button. It travels from the window **down** to the target (capturing), fires on the target, then travels back **up** through every ancestor (bubbling). Most listeners run in the bubbling phase." },
    { t: 'diagram', kind: 'layers', title: 'Click on the <button> inside <li> inside <ul>', layers: [
      { label: 'window / document', sub: '1. capture starts here (top)', tone: 'gray' },
      { label: '<ul id="todos">', sub: '2. capture listeners...   6. bubble listeners (delegation lives here)', tone: 'violet' },
      { label: '<li>', sub: '3. capture   5. bubble', tone: 'cyan' },
      { label: '<button>  (event.target)', sub: '4. TARGET phase: the actual click', tone: 'pink' }
    ], caption: 'Down = capturing, bottom = target, up = bubbling. addEventListener(type, fn) listens on the bubble way; pass { capture: true } for the way down.' },
    { t: 'code', lang: 'js', title: 'Event delegation', code: `const list = document.querySelector('#todos');

// one listener for 1000 items, even ones added later
list.addEventListener('click', (event) => {
  const btn = event.target.closest('button.delete');
  if (!btn || !list.contains(btn)) return;     // click was elsewhere

  const li = btn.closest('li');
  li.remove();
  console.log('removed', li.dataset.id, 'handled by', event.currentTarget.id);
});

document.querySelector('form').addEventListener('submit', (e) => {
  e.preventDefault();                          // stop the page reload
  // validate and send with fetch
});

link.addEventListener('click', (e) => e.stopPropagation());   // stops bubbling`, notes: [
      { line: 4, text: 'Attach ONE listener on the parent instead of one per child: less memory, works for dynamic items' },
      { line: 5, text: 'target = deepest clicked element; closest() climbs to the button you care about' },
      { line: 10, text: 'currentTarget = element the listener is attached to (the ul). target = what was clicked' },
      { line: 14, text: 'preventDefault cancels the browser default (navigation, form submit)' },
      { line: 18, text: 'stopPropagation stops the event travelling further. Use sparingly, it breaks analytics and other listeners' }
    ] },
    { t: 'table', title: 'Event cheat-sheet', head: ['Thing', 'Meaning'], rows: [
      ['`event.target`', 'the element that was actually clicked (deepest)'],
      ['`event.currentTarget`', 'the element whose listener is running now'],
      ['`preventDefault()`', 'cancel default action (links, forms, checkbox)'],
      ['`stopPropagation()`', 'stop moving up/down the tree'],
      ['`{ once: true }`', 'auto-remove listener after first call'],
      ['`{ passive: true }`', 'promise not to call preventDefault: smoother scroll/touch'],
      ['`focus` / `blur`', 'do NOT bubble. Use `focusin` / `focusout` for delegation'],
      ['`removeEventListener`', 'needs the SAME function reference you added']
    ] },
    { t: 'quiz', q: 'A click handler is attached to a `<ul>`. You click a `<span>` inside an `<li>`. What is `event.currentTarget`?', options: ['the span', 'the li', 'the ul', 'document'], answer: 2, why: "currentTarget is always the element the listener is attached to (the ul). event.target would be the span." },

    { t: 'h', text: 'Rendering cost and layout thrashing' },
    { t: 'p', text: "Reading layout values (`offsetHeight`, `getBoundingClientRect`) right after writing styles forces the browser to recalculate layout **synchronously**. Doing that in a loop is called layout thrashing." },
    { t: 'compare', left: { title: 'Thrashing', tone: 'bad', lang: 'js', code: `for (const box of boxes) {
  box.style.width = box.offsetWidth + 10 + 'px';
  // read, write, read, write...
}` }, right: { title: 'Batch reads, then writes', tone: 'good', lang: 'js', code: `const widths = boxes.map(b => b.offsetWidth);
boxes.forEach((b, i) => {
  b.style.width = widths[i] + 10 + 'px';
});

requestAnimationFrame(() => {
  // visual updates here, once per frame
});` } },
    { t: 'cards', items: [
      { icon: '🎞️', title: 'requestAnimationFrame', text: 'Runs just before the next paint. Use it for animation, not setTimeout.' },
      { icon: '👀', title: 'IntersectionObserver', text: 'Tells you when an element enters the viewport: lazy images, infinite scroll, no scroll listener needed.' },
      { icon: '🧱', title: 'DocumentFragment', text: 'Build many nodes off-screen, insert once: one reflow instead of hundreds.' },
      { icon: '🧵', title: 'Web Workers', text: 'Real second thread for CPU-heavy work. Communicates by postMessage, no DOM access.' }
    ] },
    { t: 'qa', title: 'Interview round', items: [
      { q: 'Explain the event loop.', a: "JS runs on one thread with a call stack. Async operations are delegated to Web APIs; when they complete, callbacks are queued. The event loop checks if the stack is empty, then runs all microtasks (promises), may render, and picks the next macrotask (timers, events). So microtasks always run before the next macrotask." },
      { q: 'Why does a promise callback run before setTimeout(fn, 0)?', a: "Promise reactions are microtasks and are drained right after the current task. setTimeout is a macrotask and waits for the next loop turn." },
      { q: 'What is event delegation and why use it?', a: "Attaching one listener to a common ancestor and using `event.target` (with `closest`) to find the real child. Less memory, handles dynamically added elements, simpler cleanup." },
      { q: 'Capturing vs bubbling?', a: "Events travel window to target (capture), run on the target, then travel back up (bubble). `addEventListener` defaults to bubble; pass `{ capture: true }` to listen on the way down. `stopPropagation` halts the travel." },
      { q: 'target vs currentTarget?', a: "`target` is the innermost element that triggered the event; `currentTarget` is the element the running listener is attached to." },
      { q: 'How do you avoid freezing the UI during heavy computation?', a: "Break work into chunks scheduled with `setTimeout`/`requestIdleCallback`, offload to a Web Worker, or move it to the server. Never run long synchronous loops on the main thread." }
    ] },
    { t: 'keypoints', items: [
      'One thread, one call stack. Async comes from Web APIs and queues.',
      'Loop turn: one macrotask, then ALL microtasks, then maybe render.',
      'Microtasks: promises, `await`, `queueMicrotask`. Macrotasks: timers, events, I/O.',
      '`setTimeout(fn, 0)` means "after the current work and all microtasks".',
      'Long sync work blocks everything: chunk it, or use a Worker.',
      'Events: capture, target, bubble. `target` vs `currentTarget`.',
      'Delegation: one parent listener + `event.target.closest(...)`.',
      'Use `textContent` for user text; `innerHTML` with user input is XSS. Batch DOM reads and writes.'
    ] }
  ]
},
{
  id: 'interview-questions-puzzles', title: 'Interview Questions & Output Puzzles', minutes: 25, part: 'Part 6 · Interview Prep',
  summary: 'The questions that actually get asked, a method for output prediction, 12 puzzles with explanations, and polyfills you should be able to write.',
  blocks: [
    { t: 'h', text: 'How JS interviews are structured' },
    { t: 'p', text: "Service and product companies test JavaScript in three layers. **Concept questions** (closure, `this`, event loop), **output prediction** (what does this print?), and **small coding tasks** (debounce, flatten, curry, polyfills). If you finished the earlier lectures, you already own the raw material. This lecture is practice and pattern recognition." },
    { t: 'cards', items: [
      { icon: '🧠', title: 'Concepts', text: 'Define, explain with a tiny example, name a real use. 60-90 seconds.' },
      { icon: '🔮', title: 'Output puzzles', text: 'Trace sync first, then microtasks, then timers. Say your reasoning aloud.' },
      { icon: '⌨️', title: 'Mini coding', text: 'Debounce, curry, deep clone, flatten, Promise.all, bind. Write clean, then handle edge cases.' },
      { icon: '🏗️', title: 'Practical', text: 'Fetch + render a list, handle errors, avoid race conditions. Often live in a browser/CodeSandbox.' }
    ] },
    { t: 'steps', title: 'A checklist for any "what is the output?" question', items: [
      { title: 'Scan declarations', text: "Which are `var`, `let/const`, function declarations? Hoisting and TDZ first. Note values that start as `undefined`." },
      { title: 'Mark the scope', text: "Is anything shadowed? Is a closure capturing a loop variable? `var` or `let`?" },
      { title: 'Find `this`', text: "For each function call: how is it called? Method, plain call, `new`, arrow, `bind`?" },
      { title: 'Split sync vs async', text: "Run all synchronous code first, top to bottom. Park timers in the task queue and promise callbacks in the microtask queue." },
      { title: 'Drain in order', text: "After the script: all microtasks (in queue order, including newly added ones), then timers by delay and order. Repeat." },
      { title: 'Check coercion', text: "Anywhere `==`, `+` with mixed types, or `typeof null` appears, apply the conversion rules." }
    ] },

    { t: 'h', text: 'Output puzzles, part 1: language basics' },
    { t: 'code', lang: 'js', title: 'Puzzle 1: hoisting', code: `console.log(typeof foo, typeof bar);
var foo = 1;
function bar() {}
var bar = 2;
console.log(typeof bar);`, notes: [
      { line: 1, text: 'function bar is hoisted with its body; var foo is hoisted as undefined' },
      { line: 4, text: 'By the time this runs, bar has been re-assigned to a number' }
    ], output: 'undefined function\nnumber' },
    { t: 'code', lang: 'js', title: 'Puzzle 2: TDZ and shadowing', code: `let x = 10;
{
  console.log(x);
  let x = 5;
}`, notes: [{ line: 3, text: 'The inner let x makes the whole block its own x. Using it before line 4 is the TDZ, so the outer x is not used' }], output: "ReferenceError: Cannot access 'x' before initialization" },
    { t: 'code', lang: 'js', title: 'Puzzle 3: the coercion round', code: `console.log(1 < 2 < 3);          // ?
console.log(3 > 2 > 1);          // ?
console.log([] + null + 1);      // ?
console.log(+true, +'', +[], +{});
console.log(0 == '0', 0 == [], '0' == []);
console.log(typeof typeof 1);
console.log(Math.max(), Math.min());`, notes: [
      { line: 1, text: '(1 < 2) is true, then true < 3 becomes 1 < 3 : true' },
      { line: 2, text: '(3 > 2) is true, then true > 1 becomes 1 > 1 : false' },
      { line: 3, text: '[] becomes "", + null gives "null", + 1 gives "null1"' },
      { line: 5, text: "'0' == [] compares two strings '0' and '' so false, while 0 == [] converts [] to 0" }
    ], output: "true\nfalse\nnull1\n1 0 0 NaN\ntrue true false\nstring\n-Infinity Infinity" },
    { t: 'code', lang: 'js', title: 'Puzzle 4: object keys', code: `const a = {};
const b = { key: 'b' };
const c = { key: 'c' };

a[b] = 123;
a[c] = 456;
console.log(a[b]);
console.log(Object.keys(a));`, notes: [
      { line: 5, text: 'Object keys become strings. Both b and c turn into "[object Object]"' },
      { line: 6, text: 'So c overwrote the same key' }
    ], output: "456\n[ '[object Object]' ]" },
    { t: 'code', lang: 'js', title: 'Puzzle 5: this and callbacks', code: `'use strict';
const course = {
  name: 'JS',
  lessons: ['a', 'b'],
  regular() { return this.lessons.map(function (l) { return String(this) + l; }); },
  arrow()   { return this.lessons.map(l => this.name + l); },
};
console.log(course.regular());
console.log(course.arrow());
const { arrow } = course;
try { arrow(); } catch (e) { console.log(e.constructor.name); }`, notes: [
      { line: 5, text: 'The inner function is a plain call: this is undefined in strict mode, not course' },
      { line: 6, text: 'Arrow inherits this from arrow(), which was called as course.arrow()' },
      { line: 10, text: 'Destructured: this is lost, so this.lessons throws a TypeError' }
    ], output: "[ 'undefineda', 'undefinedb' ]\n[ 'JSa', 'JSb' ]\nTypeError" },
    { t: 'quiz', q: 'What does `[1, 2, 3].map(n => { n * 2 })` return?', options: ['[2, 4, 6]', '[undefined, undefined, undefined]', '[1, 2, 3]', 'SyntaxError'], answer: 1, why: "With braces the arrow has a block body, so you need an explicit `return`. Without it every call returns undefined." },

    { t: 'h', text: 'Output puzzles, part 2: async order' },
    { t: 'code', lang: 'js', title: 'Puzzle 6: executor is synchronous', code: `console.log(1);

new Promise((resolve) => {
  console.log(2);
  resolve();
  console.log(3);
}).then(() => console.log(4));

console.log(5);`, notes: [
      { line: 4, text: 'The executor function runs immediately, not asynchronously' },
      { line: 5, text: 'resolve() does not stop the function: line 3 still runs' },
      { line: 7, text: 'Only the then callback is deferred (microtask)' }
    ], output: '1\n2\n3\n5\n4' },
    { t: 'code', lang: 'js', title: 'Puzzle 7: promise chain semantics', code: `Promise.resolve(1)
  .then(2)
  .then(v => { console.log('A', v); return v + 1; })
  .then(v => { throw new Error('fail ' + v); })
  .catch(e => { console.log('B', e.message); })
  .then(v => console.log('C', v))
  .finally(() => console.log('D'));`, notes: [
      { line: 2, text: 'then(2): a non-function is ignored and the value 1 passes through' },
      { line: 4, text: 'Throwing switches the chain to rejected until a catch' },
      { line: 5, text: 'catch returns undefined, chain is fulfilled again' }
    ], output: 'A 1\nB fail 2\nC undefined\nD' },
    { t: 'code', lang: 'js', title: 'Puzzle 8: the big one', code: `console.log('start');

setTimeout(() => console.log('timeout 1'), 0);

Promise.resolve().then(() => {
  console.log('micro 1');
  setTimeout(() => console.log('timeout 2'), 0);
  Promise.resolve().then(() => console.log('micro 2'));
});

setTimeout(() => console.log('timeout 3'), 0);

(async () => {
  console.log('async start');
  await null;
  console.log('async resume');
})();

console.log('end');`, notes: [
      { line: 3, text: 'Task queue: [timeout 1]' },
      { line: 5, text: 'Microtask queue: [micro 1]' },
      { line: 11, text: 'Task queue: [timeout 1, timeout 3]' },
      { line: 14, text: 'Runs synchronously, then pauses at await; resume goes to the microtask queue after micro 1' }
    ], output: 'start\nasync start\nend\nmicro 1\nasync resume\nmicro 2\ntimeout 1\ntimeout 3\ntimeout 2' },
    { t: 'hand', tone: 'violet', text: "Puzzle 8 ka trick: 'timeout 2' sabse last aata hai kyunki wo micro 1 ke ANDAR queue hua, jab timeout 1 aur 3 pehle se line me the. Queue FIFO hoti hai." },
    { t: 'code', lang: 'js', title: 'Puzzle 9: closures in loops', code: `for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log('var', i), 0);
}
for (let j = 0; j < 3; j++) {
  setTimeout(() => console.log('let', j), 0);
}
const fns = [];
for (var k = 0; k < 3; k++) fns.push(() => k);
console.log(fns.map(f => f()));`, notes: [
      { line: 2, text: 'Callbacks run after the loop: one shared i, now 3' },
      { line: 5, text: 'let makes a new j per iteration' }
    ], output: "[ 3, 3, 3 ]\nvar 3\nvar 3\nvar 3\nlet 0\nlet 1\nlet 2" },
    { t: 'quiz', q: 'In Puzzle 9, why is the array `[3, 3, 3]` printed BEFORE any timer output?', options: ['Arrays print faster', 'console.log of sync code runs before timer callbacks (macrotasks)', 'var loops are quicker', 'Timers run in reverse order'], answer: 1, why: "All synchronous code, including the last console.log, finishes before the first macrotask (timer) gets a turn." },
    { t: 'table', title: 'Quick-fire answers to memorise', head: ['Expression', 'Result'], rows: [
      ['`typeof null`', "`'object'`"],
      ['`typeof NaN`', "`'number'`"],
      ['`NaN === NaN`', '`false`'],
      ['`[10, 9, 1].sort()`', '`[1, 10, 9]`'],
      ['`[] == ![]`', '`true`'],
      ['`{} === {}`', '`false` (different references)'],
      ['`0.1 + 0.2`', '`0.30000000000000004`'],
      ['`parseInt("08")`', '`8`'],
      ['`[1, 2, 3] + [4]`', "`'1,2,34'`"],
      ['`"b" + "a" + +"a" + "a"`', "`'baNaNa'`"],
      ['`Array(3).fill().map((_, i) => i)`', '`[0, 1, 2]`'],
      ['`new Array(3)`', 'empty slots, `map` skips them']
    ] },

    { t: 'h', text: 'Coding tasks you must be able to write' },
    { t: 'code', lang: 'js', title: 'Polyfill bind, then curry', code: `Function.prototype.myBind = function (context, ...preset) {
  const fn = this;
  return function (...later) {
    return fn.apply(context, [...preset, ...later]);
  };
};

function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) return fn.apply(this, args);
    return (...more) => curried.apply(this, [...args, ...more]);
  };
}

const add3 = (a, b, c) => a + b + c;
const c = curry(add3);
console.log(c(1)(2)(3), c(1, 2)(3), c(1)(2, 3));

const greet = function (greeting, punct) { return greeting + ' ' + this.name + punct; };
console.log(greet.myBind({ name: 'Rhea' }, 'Hello')('!'));`, notes: [
      { line: 2, text: 'this inside a prototype method is the function being bound' },
      { line: 4, text: 'Merge arguments given at bind time with those given at call time' },
      { line: 10, text: 'fn.length = declared parameter count: enough arguments means call, else collect more' },
      { line: 11, text: 'Return a function that accumulates arguments until the count is reached' }
    ], output: '6 6 6\nHello Rhea!' },
    { t: 'code', lang: 'js', title: 'flatten, deep clone, Promise.all', code: `const flatten = (arr, depth = Infinity) =>
  arr.reduce((out, x) =>
    Array.isArray(x) && depth > 0 ? out.concat(flatten(x, depth - 1)) : out.concat(x), []);

console.log(flatten([1, [2, [3, [4]]]]));

function deepClone(value, seen = new WeakMap()) {
  if (value === null || typeof value !== 'object') return value;
  if (seen.has(value)) return seen.get(value);              // circular refs
  if (value instanceof Date) return new Date(value);
  const copy = Array.isArray(value) ? [] : {};
  seen.set(value, copy);
  for (const key of Object.keys(value)) copy[key] = deepClone(value[key], seen);
  return copy;
}

function promiseAll(promises) {
  return new Promise((resolve, reject) => {
    const results = [];
    let remaining = promises.length;
    if (remaining === 0) return resolve(results);
    promises.forEach((p, i) => {
      Promise.resolve(p).then(v => {
        results[i] = v;                                    // keep original order
        if (--remaining === 0) resolve(results);
      }, reject);                                          // first rejection wins
    });
  });
}`, notes: [
      { line: 3, text: 'Recursion on nested arrays; depth limits how far we go' },
      { line: 9, text: 'WeakMap remembers already-copied objects so cycles do not recurse forever' },
      { line: 24, text: 'Store at index i, not push: results must match the input order, not completion order' },
      { line: 26, text: 'Passing reject as the second argument settles the outer promise on the first failure' }
    ], output: '[ 1, 2, 3, 4 ]' },

    { t: 'h', text: 'Concept questions, rapid-fire' },
    { t: 'qa', title: 'Top 15 JavaScript interview questions', items: [
      { q: '1. What is a closure? Where have you used one?', a: "A function with access to its lexical scope even after the outer function returned. Used for private state, memoize, once, debounce/throttle, event handlers remembering context, partial application." },
      { q: '2. Explain the event loop.', a: "Call stack runs sync code. Async work goes to Web APIs; callbacks queue as microtasks (promises) or macrotasks (timers, events). When the stack is empty the loop runs all microtasks, may render, then takes one macrotask. Repeat." },
      { q: '3. var, let and const?', a: "`var` function-scoped, hoisted as undefined, re-declarable. `let`/`const` block-scoped with a TDZ. `const` forbids re-assignment but not mutation." },
      { q: '4. What is `this`?', a: "Set per call: `new`, explicit (`call/apply/bind`), implicit (object left of the dot), else default (undefined in strict / global). Arrows use the enclosing `this`." },
      { q: '5. == vs ===?', a: "`===` no coercion; `==` coerces with the abstract equality rules. Use `===`, except `x == null` to test null/undefined together." },
      { q: '6. Prototypal inheritance?', a: "Objects delegate property lookup to their prototype chain until `null`. `class` is syntax over that. `Object.create(proto)` links explicitly." },
      { q: '7. Shallow vs deep copy?', a: "Spread / `Object.assign` copy one level; nested references stay shared. `structuredClone` copies deeply (no functions)." },
      { q: '8. Promise vs async/await?', a: "async/await is syntax over promises. An async function returns a promise; await pauses it until settled. Errors via try/catch. Use `Promise.all` for parallel work." },
      { q: '9. What are microtasks and macrotasks?', a: "Microtasks: promise reactions, await continuations, queueMicrotask; drained completely after each task. Macrotasks: timers, DOM events, I/O; one per loop turn." },
      { q: '10. Hoisting?', a: "Declarations are registered before execution. Function declarations fully, `var` as undefined, `let/const/class` uninitialised in the TDZ." },
      { q: '11. Debounce vs throttle?', a: "Debounce waits for a pause in events (search box). Throttle caps execution to once per interval (scroll). Both use closures and timers." },
      { q: '12. Event bubbling and delegation?', a: "Events bubble from target to root; one listener on an ancestor can handle many children using `event.target.closest()`. Stop with `stopPropagation`." },
      { q: '13. What is the difference between null and undefined?', a: "`undefined`: not assigned / missing. `null`: intentional empty value. `typeof null` is 'object'. `null == undefined` but `null !== undefined`." },
      { q: '14. How do you handle errors in async code?', a: "`try/catch` around `await`, or `.catch()` on chains; check `res.ok` for fetch; handle `unhandledrejection` globally; use `allSettled` when partial failure is fine." },
      { q: '15. What are pure functions and why do they matter?', a: "Same input gives same output and no side effects. Easier to test, cache (memoize), reason about, and safe for React/Redux state updates." }
    ] },
    { t: 'callout', kind: 'interview', title: 'How to answer well', text: "Structure: **definition (1 line) → tiny example → why it matters / where used → one gotcha**. If you do not know, think out loud from first principles (scope, call site, queues). Interviewers reward clear reasoning even when the final output is wrong." },
    { t: 'compare', left: { title: 'Weak answer', tone: 'bad', items: ['"Closure is a function inside a function."', 'No example, no use case', 'Memorised line, cannot extend'] }, right: { title: 'Strong answer', tone: 'good', items: ['Defines: function + preserved lexical scope', 'Writes makeCounter in 6 lines', 'Mentions loop var bug, memoize, memory caveat'] } },
    { t: 'callout', kind: 'remember', title: 'Your next steps', text: "Re-write each puzzle without looking, predict, then run in the console or Node. Build a small project (todo with fetch, debounce search, localStorage) to feel it. Then move on to **TypeScript** and **React**: they assume everything in these 10 lectures." },
    { t: 'keypoints', items: [
      'Answer concept questions as: definition, example, use case, gotcha.',
      'Output questions: hoisting and scope, then `this`, then sync, microtasks, timers, then coercion.',
      'Sync code, then all microtasks (promises/await), then timers: always in that order.',
      'Be able to write from memory: debounce, throttle, bind, curry, flatten, deepClone, Promise.all, memoize.',
      'Know the traps: `typeof null`, `sort()`, `parseInt` in `map`, `forEach` + `await`, `var` in loops, `||` vs `??`.',
      'Explain your reasoning aloud: it is worth more than a lucky correct answer.'
    ] }
  ]
}
  ],
};
