// Interview questions for the front-end core: JavaScript, TypeScript, HTML and CSS.
export default [
  {
    id: 'js-var-let-const',
    topic: 'javascript', lecture: 'functions-scope-hoisting',
    q: 'What is the difference between var, let and const in JavaScript?',
    level: 'easy', kind: 'concept', round: 'screening',
    companies: ['tcs', 'infosys', 'wipro', 'cognizant', 'capgemini', 'accenture', 'adobe', 'early-startup'],
    mins: 3,
    short: "var is function-scoped, hoisted and initialised as undefined, and it can be redeclared. let and const are block-scoped and sit in the temporal dead zone until their line runs. const prevents reassigning the binding but does not make an object immutable. In modern code use const by default, let when you must reassign, and avoid var.",
    answer: [
      { t: 'p', text: "The three keywords differ in **scope** (where the name is visible), **hoisting** (what happens before the line runs) and **reassignment**. Most interview traps come from mixing these up." },
      {
        t: 'code', lang: 'js', title: 'Scope in action',
        code: `function demo() {
  if (true) {
    var a = 1;
    let b = 2;
    const c = 3;
  }
  console.log(a);
  console.log(typeof b);
}
demo();`,
        output: "1\nundefined",
        notes: [
          { line: 3, text: "`var` ignores the if-block. It belongs to the whole function, so `a` is still visible on line 7." },
          { line: 4, text: "`let` and `const` stop at the closing brace of the block." },
          { line: 8, text: "`typeof` on a name that is not in scope returns 'undefined' instead of throwing. Reading `b` directly would throw a ReferenceError." },
        ],
      },
      {
        t: 'table', title: 'Cheat sheet',
        head: ['', 'var', 'let', 'const'],
        rows: [
          ['Scope', 'Function', 'Block', 'Block'],
          ['Hoisted', 'Yes, value is undefined', 'Yes, but in the temporal dead zone', 'Yes, but in the temporal dead zone'],
          ['Redeclare in same scope', 'Allowed', 'SyntaxError', 'SyntaxError'],
          ['Reassign', 'Yes', 'Yes', 'No (TypeError)'],
          ['Becomes window property (global, script)', 'Yes', 'No', 'No'],
        ],
      },
      { t: 'callout', kind: 'mistake', title: 'const is not deep immutability', text: "`const user = { name: 'Asha' }; user.name = 'Ravi'` works. Only the binding is fixed, not the object it points to. Use `Object.freeze` or a copy-on-write style if you need real immutability." },
      { t: 'callout', kind: 'interview', title: 'What a strong answer adds', text: "Mention that `let` in a `for` loop creates a fresh binding per iteration, which is why closures in loops behave correctly with `let` but not with `var`." },
    ],
    followups: ['What is the temporal dead zone?', 'Why do callbacks in a var loop all print the same value?', 'Does const make an array immutable?'],
    tags: ['scope', 'hoisting', 'es6'],
  },
  {
    id: 'js-hoisting-tdz-output',
    topic: 'javascript', lecture: 'functions-scope-hoisting',
    q: 'What does this code print, and why? (hoisting, function declarations, temporal dead zone)',
    level: 'easy', kind: 'output', round: 'online-test',
    companies: ['tcs', 'infosys', 'wipro', 'cognizant', 'hcltech', 'techmahindra', 'capgemini', 'accenture'],
    mins: 4,
    short: "Declarations are processed before any code runs. var gets the value undefined, function declarations are fully available, and let or const exist but cannot be touched until their line runs. That is why the first line prints undefined, the second throws a ReferenceError and a function expression assigned to a var is not callable early.",
    answer: [
      { t: 'p', text: "Before executing a scope, the engine scans it and creates every binding. What it puts inside each binding depends on the keyword. This two-phase behaviour is what people call **hoisting**." },
      {
        t: 'code', lang: 'js', title: 'Predict the output',
        code: `console.log(a);
var a = 5;
try { console.log(b); } catch (e) { console.log(e.name); }
let b = 6;
console.log(typeof greet, typeof sayHi);
function greet() {}
var sayHi = function () {};`,
        output: "undefined\nReferenceError\nfunction undefined",
        notes: [
          { line: 1, text: "`var a` was hoisted and set to undefined, so this logs undefined. The assignment `= 5` has not happened yet." },
          { line: 3, text: "`b` is hoisted too, but it is in the temporal dead zone until line 4 runs. Touching it throws a ReferenceError." },
          { line: 5, text: "`greet` is a declaration, so the whole function is hoisted. `sayHi` is a var, so only the name is hoisted and it holds undefined." },
        ],
      },
      {
        t: 'diagram', kind: 'flow', title: 'Two phases for every scope',
        steps: [
          { label: 'Creation phase', sub: 'Find all declarations', tone: 'violet' },
          { label: 'var', sub: 'initialised to undefined', tone: 'amber' },
          { label: 'function declaration', sub: 'initialised to the function', tone: 'green' },
          { label: 'let / const / class', sub: 'uninitialised (TDZ)', tone: 'red' },
          { label: 'Execution phase', sub: 'Run line by line', tone: 'cyan' },
        ],
      },
      { t: 'callout', kind: 'warn', title: 'Classes behave like let', text: "A `class` declaration is hoisted but also stays in the temporal dead zone. `new Person()` before the class line throws a ReferenceError." },
      { t: 'callout', kind: 'interview', title: 'Say it precisely', text: "Hoisting does not move code to the top. It is the engine creating bindings before execution. Avoid the phrase 'declarations move up'." },
    ],
    followups: ['What is the temporal dead zone and why does it exist?', 'What happens if a function declaration and a var share a name?', 'Are function declarations inside blocks hoisted?'],
    tags: ['hoisting', 'tdz'],
  },
  {
    id: 'js-equality-coercion-output',
    topic: 'javascript', lecture: 'values-types-coercion',
    q: 'What is the difference between == and === ? Predict the result of a few tricky comparisons.',
    level: 'easy', kind: 'output', round: 'screening',
    companies: ['tcs', 'infosys', 'wipro', 'cognizant', 'accenture', 'hcltech', 'agency', 'early-startup'],
    mins: 4,
    short: "=== compares value and type with no conversion. == converts the operands to a common type first, using rules that surprise people. Use === by default. The one common use of == is `x == null`, which is true for both null and undefined.",
    answer: [
      { t: 'p', text: "`===` (strict equality) returns false immediately when the types differ. `==` (loose equality) runs the **abstract equality algorithm**, which coerces values, usually towards numbers. The rules are consistent but hard to remember, so most style guides ban `==`." },
      {
        t: 'code', lang: 'js', title: 'Tricky comparisons',
        code: `console.log(0 == '', null == undefined, null == 0, NaN == NaN, [] == false, '1' === 1);`,
        output: "true true false false true false",
        notes: [
          { line: 1, text: "In order: '' becomes 0 so it is true; null equals only undefined; null does not equal 0; NaN is never equal to itself; [] becomes '' then 0 and false becomes 0; types differ so strict equality is false." },
        ],
      },
      {
        t: 'table', title: 'Why each result happens',
        head: ['Expression', 'Result', 'Reason'],
        rows: [
          ["0 == ''", 'true', "'' converts to the number 0"],
          ['null == undefined', 'true', 'Special rule: they equal only each other'],
          ['null == 0', 'false', 'null is not converted to a number in ==, so no match'],
          ['NaN == NaN', 'false', 'NaN is not equal to anything. Use Number.isNaN or Object.is'],
          ['[] == false', 'true', '[] to "" to 0, and false to 0'],
          ["'1' === 1", 'false', 'Different types'],
        ],
      },
      { t: 'callout', kind: 'tip', title: 'Comparing safely', text: "Use `Number.isNaN(x)` for NaN checks and `Object.is(a, b)` when you need to tell +0 from -0 or treat NaN as equal to NaN. `x == null` is an accepted shortcut for 'null or undefined'." },
    ],
    followups: ['What does Object.is do differently from ===?', 'Why is typeof null equal to "object"?', 'What is the output of [1,2] == "1,2"?'],
    tags: ['coercion', 'equality'],
  },
  {
    id: 'js-closure-loop-output',
    topic: 'javascript', lecture: 'closures',
    q: 'What does this loop print? Why do var and let behave differently with setTimeout?',
    level: 'easy', kind: 'output', round: 'screening',
    companies: ['tcs', 'infosys', 'wipro', 'cognizant', 'capgemini', 'adobe', 'microsoft', 'agency'],
    mins: 4,
    short: "A var loop shares one i across all iterations, so by the time the timers fire the loop has finished and every callback sees 3. A let loop creates a new binding for each iteration, so every callback keeps its own i and prints 0, 1, 2.",
    answer: [
      { t: 'p', text: "`setTimeout` callbacks run after the current code finishes, even with a delay of 0. The question is what `i` is at that moment, and that depends on how many bindings exist." },
      {
        t: 'code', lang: 'js', title: 'var versus let',
        code: `for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}
for (let j = 0; j < 3; j++) {
  setTimeout(() => console.log(j), 0);
}`,
        output: "3\n3\n3\n0\n1\n2",
        notes: [
          { line: 1, text: "One function-scoped `i`. The loop ends with i = 3 before any timer runs." },
          { line: 2, text: "All three arrows close over the same `i`, so they all read 3." },
          { line: 4, text: "With `let`, the engine copies the value into a fresh binding at the start of each iteration." },
        ],
      },
      {
        t: 'compare',
        left: { title: 'var i', tone: 'bad', items: ['One shared binding', 'Closures see the final value', 'Fix: wrap in an IIFE or use let'] },
        right: { title: 'let j', tone: 'good', items: ['New binding per iteration', 'Each closure keeps its own value', 'Works without extra code'] },
      },
      { t: 'callout', kind: 'tip', title: 'The old fix', text: "Before let existed, people wrote `(function (n) { setTimeout(() => console.log(n), 0); })(i);` to create a new scope per iteration. You may still be asked to write it." },
    ],
    followups: ['How would you fix the var version without using let?', 'What if the delay is increasing, for example i * 1000?', 'How do closures keep variables alive in memory?'],
    tags: ['closures', 'loops', 'var-let'],
  },
  {
    id: 'js-this-binding-output',
    topic: 'javascript', lecture: 'this-call-apply-bind',
    q: 'How is the value of `this` decided in JavaScript? Predict the output of this snippet.',
    level: 'medium', kind: 'output', round: 'technical',
    companies: ['adobe', 'microsoft', 'google', 'flipkart', 'tcs', 'infosys', 'cognizant', 'growth-startup'],
    mins: 6,
    short: "this is decided by how a function is called, not where it is written. The order is: new, then call/apply/bind, then a method call like obj.fn(), then the default (undefined in strict mode, global object otherwise). Arrow functions have no this of their own and use the one from where they were defined.",
    answer: [
      { t: 'p', text: "Ask one question: **how was this function called?** Look at the call site and apply the rules from highest to lowest priority." },
      {
        t: 'code', lang: 'js', title: 'Same function, four call styles',
        code: `'use strict';
const user = { name: 'Asha', hello() { return this && this.name; } };
const hello = user.hello;
console.log(user.hello());
console.log(hello());
console.log(hello.call({ name: 'Ravi' }));
const bound = hello.bind({ name: 'Meera' });
console.log(bound.call({ name: 'Ignored' }));`,
        output: "Asha\nundefined\nRavi\nMeera",
        notes: [
          { line: 4, text: "Method call: `this` is the object before the dot, so Asha." },
          { line: 5, text: "The function was copied out of the object. Nothing is before the dot, so strict mode gives `this = undefined`. The `&&` guard turns that into undefined instead of an error." },
          { line: 6, text: "`call` sets `this` explicitly." },
          { line: 8, text: "A bound function keeps its first binding. A later `call` cannot change it." },
        ],
      },
      {
        t: 'table', title: 'Priority of the rules',
        head: ['Rule', 'Call looks like', 'this is'],
        rows: [
          ['1. new', 'new Fn()', 'The new object'],
          ['2. Explicit', 'fn.call(x), fn.apply(x), fn.bind(x)()', 'x'],
          ['3. Implicit', 'obj.fn()', 'obj'],
          ['4. Default', 'fn()', 'undefined (strict) or globalThis'],
          ['Arrow', 'any', 'this of the enclosing scope'],
        ],
      },
      { t: 'callout', kind: 'mistake', title: 'Losing this', text: "Passing `obj.method` as a callback (`button.onclick = obj.method`, `setTimeout(obj.method)`) detaches it from obj. Fix with `obj.method.bind(obj)` or an arrow wrapper." },
    ],
    followups: ['Why does an arrow function ignore call and bind?', 'What is this inside a class method passed as a callback?', 'What is this at the top level of an ES module?'],
    tags: ['this', 'bind'],
  },
  {
    id: 'js-arrow-vs-regular',
    topic: 'javascript', lecture: 'this-call-apply-bind',
    q: 'How do arrow functions differ from regular functions? When should you not use an arrow function?',
    level: 'easy', kind: 'concept', round: 'screening',
    companies: ['tcs', 'infosys', 'wipro', 'cognizant', 'accenture', 'capgemini', 'adobe', 'early-startup'],
    mins: 4,
    short: "Arrow functions have no own this, arguments, super or prototype, and they cannot be used with new. They take this from the surrounding scope, which makes them ideal for callbacks inside methods. Avoid them for object methods that need this, constructors, and prototype methods.",
    answer: [
      { t: 'p', text: "An arrow function is a shorter syntax, but the real difference is behaviour: it does **not create its own `this`**. It reads `this` from the scope where it was written, like any other variable." },
      {
        t: 'code', lang: 'js', title: 'Where arrows help and where they fail',
        code: `const timer = {
  seconds: 0,
  start() {
    setTimeout(() => { this.seconds++; console.log('arrow', this.seconds); }, 0);
  },
};
timer.start();

const Make = () => {};
try { new Make(); } catch (e) { console.log(e.constructor.name + ': ' + e.message); }

const counter = { n: 0, inc: () => this === counter };
console.log(counter.inc());`,
        output: "TypeError: Make is not a constructor\nfalse\narrow 1",
        notes: [
          { line: 4, text: "The arrow reuses `this` from `start()`, which is `timer`. A regular function here would lose it." },
          { line: 10, text: "Arrows have no [[Construct]] behaviour, so `new` throws." },
          { line: 12, text: "`inc` as an arrow takes `this` from the surrounding scope, not from `counter`, so the comparison is false. The timer callback from line 4 prints last because timers run after the synchronous code." },
        ],
      },
      {
        t: 'compare',
        left: { title: 'Use an arrow for', tone: 'good', items: ['Callbacks inside methods (map, setTimeout, promise handlers)', 'Short inline functions', 'React handlers defined in a component'] },
        right: { title: 'Use a regular function for', tone: 'bad', items: ['Object methods that read this', 'Constructors and prototype methods', 'Functions that need arguments or generators (function*)'] },
      },
      { t: 'callout', kind: 'interview', title: 'Extra points', text: "Arrow functions also cannot be generators and cannot be given a different `this` with call, apply or bind (those only change the arguments)." },
    ],
    followups: ['What is the value of arguments inside an arrow function?', 'Can you use bind on an arrow function?', 'Why do class field arrow functions avoid the lost this problem?'],
    tags: ['arrow', 'this'],
  },
  {
    id: 'js-call-apply-bind',
    topic: 'javascript', lecture: 'this-call-apply-bind',
    q: 'Explain call, apply and bind. How are they different and when would you use each?',
    level: 'easy', kind: 'concept', round: 'technical',
    companies: ['tcs', 'infosys', 'wipro', 'cognizant', 'hcltech', 'techmahindra', 'adobe', 'flipkart'],
    mins: 4,
    short: "All three set this for a function. call runs it immediately with arguments listed one by one, apply runs it immediately with an array of arguments, and bind does not run it but returns a new function with this (and optionally some arguments) fixed.",
    answer: [
      { t: 'p', text: "Every function inherits `call`, `apply` and `bind` from `Function.prototype`. They answer the question: *what should `this` be for this one call?*" },
      {
        t: 'code', lang: 'js', title: 'Same function, three ways',
        code: `function intro(city, role) {
  return this.name + ' from ' + city + ' is a ' + role;
}
const dev = { name: 'Asha' };
console.log(intro.call(dev, 'Pune', 'developer'));
console.log(intro.apply(dev, ['Pune', 'developer']));
const fromPune = intro.bind(dev, 'Pune');
console.log(fromPune('tester'));`,
        output: "Asha from Pune is a developer\nAsha from Pune is a developer\nAsha from Pune is a tester",
        notes: [
          { line: 5, text: "`call(thisArg, a, b)`: arguments passed one by one, runs now." },
          { line: 6, text: "`apply(thisArg, [a, b])`: arguments in an array, runs now." },
          { line: 7, text: "`bind` returns a new function. Here `city` is pre-filled, which is called partial application." },
        ],
      },
      {
        t: 'table',
        head: ['Method', 'Runs now?', 'Arguments', 'Returns'],
        rows: [
          ['call', 'Yes', 'Listed: a, b, c', 'Result of the function'],
          ['apply', 'Yes', 'One array: [a, b, c]', 'Result of the function'],
          ['bind', 'No', 'Listed, pre-filled', 'A new bound function'],
        ],
      },
      { t: 'callout', kind: 'tip', title: 'Where you still see them', text: "Borrowing methods (`Array.prototype.slice.call(arguments)`), `Math.max.apply(null, list)` (now `Math.max(...list)`), and binding handlers in older class components." },
    ],
    followups: ['Can you call bind twice to change this again?', 'How would you implement bind yourself?', 'What happens if you pass null as thisArg in strict and sloppy mode?'],
    tags: ['this', 'bind', 'call'],
  },
  {
    id: 'js-bind-call-polyfill',
    topic: 'javascript', lecture: 'this-call-apply-bind',
    q: 'Implement Function.prototype.bind and Function.prototype.call from scratch.',
    level: 'hard', kind: 'coding', round: 'machine-coding',
    companies: ['flipkart', 'phonepe', 'swiggy', 'meesho', 'adobe', 'microsoft', 'atlassian', 'growth-startup'],
    mins: 12,
    short: "For call, temporarily attach the function to the context object under a unique Symbol key, invoke it as a method, then delete the key. For bind, return a new function that calls the original with apply, merging the pre-filled arguments with the new ones, and handle the case where the bound function is used with new.",
    answer: [
      { t: 'p', text: "Both polyfills rely on one fact: **a function called as `obj.fn()` gets `this = obj`**. For `call` we fake that by temporarily making the function a property of the context." },
      {
        t: 'code', lang: 'js', title: 'myCall and myBind',
        code: `Function.prototype.myCall = function (context, ...args) {
  context = context == null ? globalThis : Object(context);
  const key = Symbol('fn');
  context[key] = this;
  const result = context[key](...args);
  delete context[key];
  return result;
};

Function.prototype.myBind = function (context, ...preset) {
  if (typeof this !== 'function') throw new TypeError('Bind must be called on a function');
  const fn = this;
  function bound(...later) {
    const ctx = this instanceof bound ? this : context;
    return fn.apply(ctx, [...preset, ...later]);
  }
  if (fn.prototype) bound.prototype = Object.create(fn.prototype);
  return bound;
};

function intro(city, role) { return this.name + ' - ' + city + ' - ' + role; }
console.log(intro.myCall({ name: 'Asha' }, 'Pune', 'dev'));
const b = intro.myBind({ name: 'Ravi' }, 'Delhi');
console.log(b('tester'));
function Point(x, y) { this.x = x; this.y = y; }
const P1 = Point.myBind({ ignored: true }, 1);
console.log(new P1(2).x, new P1(2).y);`,
        output: "Asha - Pune - dev\nRavi - Delhi - tester\n1 2",
        notes: [
          { line: 2, text: "Primitives are wrapped with `Object()`. A null or undefined context falls back to the global object, matching sloppy mode." },
          { line: 3, text: "A Symbol key cannot clash with any property the object already has." },
          { line: 6, text: "Always clean up, otherwise the context object is polluted." },
          { line: 14, text: "`this instanceof bound` is true when the bound function is called with `new`. In that case the bound context must be ignored." },
          { line: 17, text: "The new object should still inherit from the original prototype." },
        ],
      },
      { t: 'callout', kind: 'interview', title: 'What to say next', text: "`apply` is the same as `call` with an array: `context[key](...argsArray)`. Mention that a real bound function has no `prototype` of its own and that `name` becomes 'bound fn'. Those are details a polyfill may skip." },
    ],
    complexity: { time: 'O(n) in the number of arguments', space: 'O(n)' },
    followups: ['How would you implement apply?', 'Why use a Symbol instead of a string key?', 'What does bind do when the function is used with new?'],
    tags: ['polyfill', 'bind', 'call'],
  },
  {
    id: 'js-prototype-chain',
    topic: 'javascript', lecture: 'objects-prototypes-classes',
    q: 'Explain the prototype chain. How does JavaScript find a property that is not on the object itself?',
    level: 'medium', kind: 'concept', round: 'technical',
    companies: ['adobe', 'microsoft', 'google', 'amazon', 'tcs', 'infosys', 'wipro', 'cognizant'],
    mins: 5,
    short: "Every object has a hidden link, [[Prototype]], to another object. When you read a property, JavaScript looks on the object, then on its prototype, then on that prototype's prototype, until it finds the property or reaches null. Methods are shared this way instead of being copied onto every instance.",
    answer: [
      { t: 'p', text: "JavaScript uses **prototypal inheritance**. Objects inherit directly from other objects. A constructor function or a class only decides which object becomes the prototype of the instances it creates." },
      {
        t: 'code', lang: 'js', title: 'Walking the chain',
        code: `function Animal(name) { this.name = name; }
Animal.prototype.speak = function () { return this.name + ' makes a sound'; };

const dog = new Animal('Rex');
console.log(dog.speak());
console.log(Object.getPrototypeOf(dog) === Animal.prototype);
console.log(dog.hasOwnProperty('speak'), 'speak' in dog);
console.log(Object.getPrototypeOf(Animal.prototype) === Object.prototype);`,
        output: "Rex makes a sound\ntrue\nfalse true\ntrue",
        notes: [
          { line: 2, text: "`speak` lives once on `Animal.prototype` and is shared by all instances." },
          { line: 6, text: "`new` links the new object to `Animal.prototype`. Use `Object.getPrototypeOf`, not the old `__proto__`." },
          { line: 7, text: "`hasOwnProperty` checks only the object. The `in` operator walks the whole chain." },
        ],
      },
      {
        t: 'diagram', kind: 'flow', title: 'Lookup path for dog.speak()',
        steps: [
          { label: 'dog', sub: "own: name", tone: 'violet' },
          { label: 'Animal.prototype', sub: 'speak found here', tone: 'green' },
          { label: 'Object.prototype', sub: 'toString, hasOwnProperty', tone: 'amber' },
          { label: 'null', sub: 'end of chain', tone: 'gray' },
        ],
        edges: ['[[Prototype]]', '[[Prototype]]', '[[Prototype]]'],
      },
      { t: 'callout', kind: 'mistake', title: 'prototype versus [[Prototype]]', text: "`Fn.prototype` is a property on constructor functions. It becomes the [[Prototype]] of instances created with `new Fn()`. The instance itself has no `prototype` property." },
      { t: 'list', items: ['Writing a property on an instance never changes the prototype; it creates an own property that shadows it.', 'Use `Object.create(proto)` to make an object with a chosen prototype, and `Object.create(null)` for a dictionary with no inherited keys.', 'Long chains slow down lookups slightly. Engines optimise this heavily, so do not worry in practice.'] },
    ],
    followups: ['What does the new operator do step by step?', 'What is the difference between Object.create and new?', 'How would you check if a property is inherited or own?'],
    tags: ['prototype', 'inheritance'],
  },
  {
    id: 'js-class-vs-prototype',
    topic: 'javascript', lecture: 'objects-prototypes-classes',
    q: 'Are ES6 classes real classes? How do they relate to prototypes, and what do extends, super and # fields do?',
    level: 'medium', kind: 'concept', round: 'technical',
    companies: ['adobe', 'microsoft', 'atlassian', 'flipkart', 'tcs', 'infosys', 'accenture', 'growth-startup'],
    mins: 6,
    short: "Classes are syntax on top of prototypes, not a new object model. A class is a function, its methods live on the prototype, and extends wires up two prototype links. Differences from old constructors: classes must be called with new, are in the temporal dead zone before their line, and support private # fields, static members and super.",
    answer: [
      { t: 'p', text: "`class` is **sugar over constructor functions and prototypes**, but a very useful sugar. The behaviour is cleaner and a few features (private fields, strict mode, safe `super`) are only available through classes." },
      {
        t: 'code', lang: 'js', title: 'A small class hierarchy',
        code: `class Account {
  #balance = 0;
  static count = 0;
  constructor(owner) { this.owner = owner; Account.count++; }
  deposit(n) { this.#balance += n; return this; }
  get balance() { return this.#balance; }
}
class Savings extends Account {
  addInterest(rate) { return this.deposit(this.balance * rate); }
}
const s = new Savings('Asha');
s.deposit(1000).addInterest(0.05);
console.log(s.balance, Account.count, typeof Account);
console.log(Object.getPrototypeOf(Savings) === Account);
try { Account('x'); } catch (e) { console.log(e.constructor.name); }`,
        output: "1050 1 function\ntrue\nTypeError",
        notes: [
          { line: 2, text: "`#balance` is truly private. Code outside the class body cannot read it, not even with bracket syntax." },
          { line: 3, text: "`static` members belong to the class itself, not to instances." },
          { line: 8, text: "`extends` links `Savings.prototype` to `Account.prototype` and `Savings` itself to `Account` (so statics are inherited)." },
          { line: 15, text: "Calling a class without `new` throws. A plain constructor function would silently run with a wrong `this`." },
        ],
      },
      {
        t: 'compare',
        left: { title: 'Constructor function', tone: 'bad', items: ['Can be called without new by mistake', 'Inheritance needs manual prototype wiring', 'No private fields (only closures)'] },
        right: { title: 'class', tone: 'good', items: ['Throws if called without new', 'extends and super handle the wiring', 'Private #fields, static blocks, accessors'] },
      },
      { t: 'callout', kind: 'warn', title: 'Subclass constructors', text: "In a subclass constructor you must call `super(...)` before touching `this`, otherwise you get a ReferenceError. Methods defined as class fields (`handle = () => {...}`) are created per instance, not shared on the prototype." },
    ],
    followups: ['What is the difference between a method and a class field arrow function?', 'How would you do inheritance without classes?', 'What are getters, setters and static blocks?'],
    tags: ['classes', 'prototype', 'oop'],
  },
  {
    id: 'js-event-loop-explained',
    topic: 'javascript', lecture: 'event-loop-dom-events',
    q: 'Explain the JavaScript event loop. What are the call stack, microtask queue and macrotask queue?',
    level: 'medium', kind: 'concept', round: 'technical',
    companies: ['google', 'amazon', 'adobe', 'microsoft', 'flipkart', 'swiggy', 'tcs', 'infosys', 'growth-startup'],
    mins: 6,
    short: "JavaScript runs one thing at a time on the call stack. Async work such as timers, network and DOM events is handled by the host (browser or Node), which later puts callbacks in queues. When the stack is empty the event loop first drains all microtasks (promise callbacks, queueMicrotask), then runs one macrotask (timer, I/O, event), and repeats.",
    answer: [
      { t: 'p', text: "The language is **single-threaded**, yet it never waits for a slow task because the *host environment* does the waiting. The event loop is the rule that decides which finished callback runs next." },
      {
        t: 'diagram', kind: 'flow', title: 'One turn of the loop',
        steps: [
          { label: 'Run a task', sub: 'script or one macrotask on the call stack', tone: 'violet' },
          { label: 'Drain microtasks', sub: 'all promise reactions, until the queue is empty', tone: 'green' },
          { label: 'Render', sub: 'browser may paint', tone: 'amber' },
          { label: 'Pick next macrotask', sub: 'timer, click, message, network', tone: 'cyan' },
        ],
        edges: ['stack empty', 'queue empty', 'frame ready'],
      },
      {
        t: 'table',
        head: ['', 'Microtasks', 'Macrotasks'],
        rows: [
          ['Examples', '.then / .catch / .finally, await continuation, queueMicrotask, MutationObserver', 'setTimeout, setInterval, DOM events, I/O, MessageChannel'],
          ['When they run', 'After the current task, before anything else', 'One per loop turn'],
          ['Starvation risk', 'A microtask that keeps adding microtasks blocks rendering', 'Low, the browser can paint between them'],
        ],
      },
      {
        t: 'code', lang: 'js', title: 'A first taste',
        code: `setTimeout(() => console.log('timeout'), 0);
Promise.resolve().then(() => console.log('promise'));
console.log('sync');`,
        output: "sync\npromise\ntimeout",
        notes: [
          { line: 1, text: "The timer callback goes to the macrotask queue after at least 0 ms." },
          { line: 2, text: "The promise callback goes to the microtask queue and runs as soon as the sync code ends." },
        ],
      },
      { t: 'callout', kind: 'interview', title: 'Add this', text: "Heavy synchronous work blocks the loop and freezes the page. Split it with `setTimeout` or `requestIdleCallback`, move it to a Web Worker, or stream it in chunks. In Node.js the loop has phases (timers, poll, check) and `process.nextTick` runs before promise microtasks." },
    ],
    followups: ['Why does setTimeout(fn, 0) not run immediately?', 'Where does requestAnimationFrame fit in?', 'How does Node.js differ with process.nextTick and setImmediate?'],
    tags: ['event-loop', 'async'],
  },
  {
    id: 'js-event-loop-order-output',
    topic: 'javascript', lecture: 'event-loop-dom-events',
    q: 'What is the order of the logs? (setTimeout, Promise.then, queueMicrotask and sync code)',
    level: 'easy', kind: 'output', round: 'online-test',
    companies: ['tcs', 'infosys', 'wipro', 'cognizant', 'hcltech', 'capgemini', 'adobe', 'agency', 'early-startup'],
    mins: 4,
    short: "Synchronous code always runs first. Then all microtasks (promise callbacks and queueMicrotask, in the order they were queued), and only then the timer callback, even when the timer delay is 0.",
    answer: [
      { t: 'p', text: "Rule of thumb: **sync, then microtasks, then macrotasks.** Inside each group, order is first-queued, first-run." },
      {
        t: 'code', lang: 'js', title: 'Predict the order',
        code: `console.log('1 start');
setTimeout(() => console.log('2 timeout'), 0);
Promise.resolve().then(() => console.log('3 promise'));
queueMicrotask(() => console.log('4 microtask'));
console.log('5 end');`,
        output: "1 start\n5 end\n3 promise\n4 microtask\n2 timeout",
        notes: [
          { line: 1, text: "Runs immediately as part of the script task." },
          { line: 2, text: "Handed to the timer system. Callback waits in the macrotask queue." },
          { line: 3, text: "The promise is already resolved, so its callback is queued as a microtask right away." },
          { line: 5, text: "Last sync line. After it the call stack is empty and microtasks drain, in order, before the timer." },
        ],
      },
      {
        t: 'diagram', kind: 'seq', title: 'Who runs when',
        actors: ['Call stack', 'Microtask queue', 'Macrotask queue'],
        messages: [
          { from: 0, to: 0, text: 'log 1 start, log 5 end' },
          { from: 0, to: 2, text: 'timer callback queued', dashed: true },
          { from: 0, to: 1, text: 'promise and microtask queued', dashed: true },
          { from: 1, to: 0, text: 'run 3 promise, then 4 microtask' },
          { from: 2, to: 0, text: 'run 2 timeout' },
        ],
      },
      { t: 'callout', kind: 'tip', title: 'Exam shortcut', text: "Mark every line as S (sync), M (microtask) or T (timer). Write all S lines first in order, then M, then T." },
    ],
    followups: ['What changes if the timer delay is 100 ms and the promise handler is slow?', 'What if a microtask queues another microtask?', 'Where does process.nextTick run in Node.js?'],
    tags: ['event-loop', 'microtask'],
  },
  {
    id: 'js-async-await-order-output',
    topic: 'javascript', lecture: 'event-loop-dom-events',
    q: 'Predict the output when async/await, a promise chain and setTimeout are mixed. Explain what await does to the order.',
    level: 'hard', kind: 'output', round: 'technical',
    companies: ['google', 'meta', 'amazon', 'adobe', 'microsoft', 'atlassian', 'razorpay', 'cred'],
    mins: 8,
    short: "An async function runs synchronously until its first await. At the await the rest of the function is queued as a microtask continuation, so code after the call keeps running. Promise reactions and continuations then run in the order they were queued, and the timer goes last.",
    answer: [
      { t: 'p', text: "`await x` is roughly `Promise.resolve(x).then(continueFunction)`. Everything before the first `await` is plain synchronous code. Everything after it becomes a **microtask**." },
      {
        t: 'code', lang: 'js', title: 'Trace it line by line',
        code: `async function a() {
  console.log('a1');
  await b();
  console.log('a2');
}
async function b() {
  console.log('b1');
}
console.log('start');
setTimeout(() => console.log('timeout'), 0);
a();
new Promise((resolve) => { console.log('p1'); resolve(); })
  .then(() => console.log('then1'))
  .then(() => console.log('then2'));
console.log('end');`,
        output: "start\na1\nb1\np1\nend\na2\nthen1\nthen2\ntimeout",
        notes: [
          { line: 11, text: "`a()` runs synchronously: it logs a1, calls `b()` which logs b1 and returns an already-resolved promise." },
          { line: 3, text: "`await` on that resolved promise queues the continuation (`a2`) as the first microtask." },
          { line: 12, text: "The Promise executor runs synchronously, so p1 prints now. Its first `.then` is queued second." },
          { line: 14, text: "`then2` can only be queued after `then1` finishes, so it runs after a2 and then1." },
        ],
      },
      {
        t: 'steps',
        items: [
          { title: 'Sync phase', text: "start, a1, b1, p1, end. Timer registered, two microtasks queued: [a2, then1]." },
          { title: 'Microtask phase', text: "Run a2. Run then1, which queues then2. Run then2. Queue is empty." },
          { title: 'Macrotask phase', text: "The timer fires and logs timeout." },
        ],
      },
      { t: 'callout', kind: 'warn', title: 'Version detail', text: "Before V8 7.2 (Node 12), `await` of a native promise took three ticks instead of one, so older articles show a different order. Today `await promise` costs one tick. Awaiting a non-native thenable still costs extra ticks." },
    ],
    followups: ['What is the order if b() were declared as a normal function returning a non-promise?', 'What if you write await new Promise(r => setTimeout(r, 0))?', 'How does return await differ from return inside try/catch?'],
    tags: ['event-loop', 'async-await', 'microtask'],
  },
  {
    id: 'js-promise-chain-output',
    topic: 'javascript', lecture: 'async-promises-await',
    q: 'What does this promise chain print? How do then, catch and finally pass values along?',
    level: 'medium', kind: 'output', round: 'technical',
    companies: ['tcs', 'infosys', 'cognizant', 'adobe', 'microsoft', 'razorpay', 'phonepe', 'early-startup'],
    mins: 5,
    short: "Each then returns a new promise. A returned value becomes the next input, a thrown error skips to the next catch, and a catch that returns normally recovers the chain. finally runs either way, ignores its own return value and passes the previous result through.",
    answer: [
      { t: 'p', text: "Think of a promise chain as **two tracks**: a success track and an error track. A thrown error moves you to the error track. A `catch` that returns a value moves you back." },
      {
        t: 'code', lang: 'js', title: 'Follow the track',
        code: `Promise.resolve(1)
  .then((v) => { console.log('A', v); return v + 1; })
  .then((v) => { console.log('B', v); throw new Error('boom'); })
  .then(() => console.log('C'))
  .catch((e) => { console.log('D', e.message); return 'recovered'; })
  .finally(() => { console.log('E'); return 'ignored'; })
  .then((v) => console.log('F', v));`,
        output: "A 1\nB 2\nD boom\nE\nF recovered",
        notes: [
          { line: 3, text: "Throwing inside a handler rejects the promise returned by this `then`." },
          { line: 4, text: "C is skipped because this `then` has no rejection handler. The rejection falls through." },
          { line: 5, text: "`catch` handles it and returns a value, so the chain is fulfilled again." },
          { line: 6, text: "`finally` gets no argument, and its return value is discarded, so F still receives 'recovered'." },
        ],
      },
      {
        t: 'diagram', kind: 'flow', title: 'Success and error tracks',
        steps: [
          { label: 'then A', sub: 'returns 2', tone: 'green' },
          { label: 'then B', sub: 'throws', tone: 'red' },
          { label: 'then C', sub: 'skipped', tone: 'gray' },
          { label: 'catch D', sub: 'returns recovered', tone: 'amber' },
          { label: 'finally E', sub: 'passes value on', tone: 'cyan' },
          { label: 'then F', sub: 'recovered', tone: 'green' },
        ],
      },
      { t: 'callout', kind: 'mistake', title: 'Forgetting to return', text: "`.then(() => fetchUser())` without `return` inside braces starts the work but the next `then` does not wait for it. Always return the promise inside a handler." },
    ],
    followups: ['What if finally throws an error?', 'What is the difference between .then(a, b) and .then(a).catch(b)?', 'What happens to a rejected promise with no handler?'],
    tags: ['promises', 'chaining'],
  },
  {
    id: 'js-foreach-async-bug',
    topic: 'javascript', lecture: 'async-promises-await',
    q: 'This async function returns an empty array. Find the bug and fix it.',
    level: 'medium', kind: 'debug', round: 'technical',
    companies: ['razorpay', 'swiggy', 'zomato', 'meesho', 'cognizant', 'growth-startup', 'early-startup', 'agency'],
    mins: 5,
    short: "forEach ignores the promises returned by an async callback, so loadAll returns the array before any await finishes. Use Promise.all with map to run requests in parallel, or a for...of loop with await to run them one by one.",
    answer: [
      { t: 'p', text: "`Array.prototype.forEach` calls your callback and throws the return value away. An `async` callback returns a promise, which nobody waits for. The outer function reaches `return results` immediately." },
      {
        t: 'code', lang: 'js', title: 'The bug',
        code: `const fetchUser = (id) => new Promise((resolve) => setTimeout(() => resolve({ id }), 10));

async function loadAll(ids) {
  const results = [];
  ids.forEach(async (id) => {
    results.push(await fetchUser(id));
  });
  return results;
}
loadAll([1, 2]).then((r) => console.log(r.length));`,
        output: "0",
        notes: [
          { line: 5, text: "`forEach` starts two async callbacks and returns. It does not wait for them." },
          { line: 8, text: "At this point `results` is still empty." },
        ],
      },
      {
        t: 'codetabs',
        tabs: [
          {
            label: 'Parallel', lang: 'js',
            code: `const fetchUser = (id) => new Promise((resolve) => setTimeout(() => resolve({ id }), 10));

async function loadAll(ids) {
  return Promise.all(ids.map((id) => fetchUser(id)));
}
loadAll([1, 2]).then((users) => console.log(users.map((u) => u.id)));`,
            output: "[ 1, 2 ]",
            notes: [{ line: 4, text: "`map` returns the promises, `Promise.all` waits for all of them and keeps the order." }],
          },
          {
            label: 'Sequential', lang: 'js',
            code: `const fetchUser = (id) => new Promise((resolve) => setTimeout(() => resolve({ id }), 10));

async function loadAll(ids) {
  const results = [];
  for (const id of ids) {
    results.push(await fetchUser(id));
  }
  return results;
}
loadAll([1, 2]).then((users) => console.log(users.map((u) => u.id)));`,
            output: "[ 1, 2 ]",
            notes: [{ line: 6, text: "`for...of` supports `await`, so each request waits for the previous one." }],
          },
        ],
      },
      { t: 'callout', kind: 'interview', title: 'Choose on purpose', text: "Parallel is faster but can overload an API. For 1000 ids use a concurrency limit (process in batches of 5 to 10). Use sequential only when order or rate limits matter." },
    ],
    followups: ['How would you limit concurrency to 3 requests at a time?', 'What happens to the other requests if one Promise.all item rejects?', 'Do map, filter and reduce wait for async callbacks?'],
    tags: ['async-await', 'foreach', 'promise-all'],
  },
  {
    id: 'js-async-error-handling',
    topic: 'javascript', lecture: 'async-promises-await',
    q: 'How do you handle errors in async/await and promises? What are the common mistakes?',
    level: 'medium', kind: 'concept', round: 'technical',
    companies: ['tcs', 'infosys', 'cognizant', 'accenture', 'razorpay', 'phonepe', 'stripe', 'growth-startup'],
    mins: 5,
    short: "Wrap awaited calls in try/catch, or attach .catch to a promise chain. Remember that fetch only rejects on network failure, so check response.ok yourself. try/catch does not catch an error from a promise you forgot to await, and an unhandled rejection can crash Node.js or log a console error in the browser.",
    answer: [
      { t: 'p', text: "With `async/await`, a rejected promise becomes a thrown exception at the `await`. That lets you use ordinary `try/catch/finally`." },
      {
        t: 'code', lang: 'js', title: 'A safe request wrapper',
        code: `async function getJson(url) {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return await res.json();
  } catch (err) {
    console.error('Request failed:', err.message);
    throw err;
  } finally {
    console.log('done');
  }
}`,
        notes: [
          { line: 4, text: "`fetch` resolves on HTTP 404 or 500. You must turn those into errors yourself." },
          { line: 5, text: "`return await` inside try makes sure rejections from `res.json()` are caught here. A bare `return promise` would escape the try." },
          { line: 8, text: "Rethrow when you only wanted to log, so callers still know it failed." },
        ],
      },
      {
        t: 'table', title: 'Mistakes that show up in reviews',
        head: ['Mistake', 'What happens', 'Fix'],
        rows: [
          ['Missing await inside try', 'Rejection escapes the catch', 'await the call or return await'],
          ['Empty catch block', 'Failures are silent', 'Log, show a message or rethrow'],
          ['Not checking response.ok', 'A 500 page is treated as success', 'Throw on !res.ok'],
          ['Promise.all with one failure', 'Whole call rejects, other results are lost', 'Use Promise.allSettled when partial results are fine'],
          ['No global handler', 'Silent unhandled rejections', "Listen to 'unhandledrejection' (browser) or process.on('unhandledRejection')"],
        ],
      },
      { t: 'callout', kind: 'tip', title: 'Good habit', text: "Catch an error where you can do something useful about it (retry, fallback, user message). Let it bubble up otherwise. Do not wrap every line in try/catch." },
    ],
    followups: ['What is the difference between return and return await inside try?', 'How would you retry a failed request with backoff?', 'How do you cancel a fetch request?'],
    tags: ['async-await', 'errors', 'promises'],
  },
  {
    id: 'js-promise-all-polyfill',
    topic: 'javascript', lecture: 'async-promises-await',
    q: 'Implement Promise.all from scratch.',
    level: 'hard', kind: 'coding', round: 'machine-coding',
    companies: ['flipkart', 'phonepe', 'razorpay', 'swiggy', 'adobe', 'microsoft', 'atlassian', 'growth-startup'],
    mins: 10,
    short: "Return a new promise. Convert each input with Promise.resolve, store each result at its own index so the order is preserved, count down the remaining items and resolve when the counter reaches zero. If any input rejects, reject immediately. Handle the empty input case by resolving with an empty array.",
    answer: [
      { t: 'p', text: "Two details separate a correct answer from a naive one: results must keep the **input order** (not the completion order), and plain values or thenables in the input must work, not only real promises." },
      {
        t: 'code', lang: 'js', title: 'promiseAll',
        code: `function promiseAll(promises) {
  return new Promise((resolve, reject) => {
    const items = Array.from(promises);
    const results = new Array(items.length);
    let remaining = items.length;
    if (remaining === 0) return resolve(results);
    items.forEach((item, i) => {
      Promise.resolve(item).then((value) => {
        results[i] = value;
        if (--remaining === 0) resolve(results);
      }, reject);
    });
  });
}

const delay = (ms, v) => new Promise((res) => setTimeout(() => res(v), ms));
promiseAll([delay(30, 'a'), 2, delay(10, 'c')]).then(console.log);
promiseAll([delay(10, 'x'), Promise.reject(new Error('fail'))]).catch((e) => console.log(e.message));`,
        output: "fail\n[ 'a', 2, 'c' ]",
        notes: [
          { line: 3, text: "Accept any iterable, like the real `Promise.all`." },
          { line: 6, text: "Empty input resolves right away. Without this check the promise would stay pending forever." },
          { line: 8, text: "`Promise.resolve` wraps plain values such as `2`." },
          { line: 9, text: "Write to `results[i]`, not `push`. 'c' finishes first but must stay at index 2." },
          { line: 11, text: "Passing `reject` as the second argument gives fail-fast behaviour. Later rejections are ignored automatically." },
        ],
      },
      {
        t: 'compare',
        left: { title: 'Naive version', tone: 'bad', items: ['results.push(value) breaks the order', 'Fails for non-promise values', 'Hangs on an empty array'] },
        right: { title: 'Correct version', tone: 'good', items: ['results[i] = value keeps the order', 'Promise.resolve wraps every item', 'Counter and empty check'] },
      },
      { t: 'callout', kind: 'interview', title: 'Follow-up you will get', text: "Write `allSettled` (collect {status, value} or {status, reason} for every item, never reject), `race` (resolve or reject with the first settled), and `any` (first fulfilled, reject with AggregateError if all fail). They differ only in what happens inside the `then` callbacks." },
    ],
    complexity: { time: 'O(n)', space: 'O(n)' },
    followups: ['How would you implement Promise.allSettled and Promise.race?', 'How would you add a concurrency limit?', 'What if the same promise appears twice in the input?'],
    tags: ['promises', 'polyfill'],
  },
  {
    id: 'js-promise-combinators',
    topic: 'javascript', lecture: 'async-promises-await',
    q: 'Compare Promise.all, allSettled, race and any. When do you use each?',
    level: 'easy', kind: 'concept', round: 'technical',
    companies: ['tcs', 'infosys', 'wipro', 'cognizant', 'accenture', 'adobe', 'razorpay', 'early-startup'],
    mins: 4,
    short: "all waits for every promise and fails fast on the first rejection. allSettled waits for every promise and never rejects. race settles with the first promise to settle, success or failure. any resolves with the first success and rejects only if all fail.",
    answer: [
      { t: 'p', text: "All four take an iterable of promises and return one promise. They differ in **when they settle** and **what they give back**." },
      {
        t: 'table',
        head: ['Method', 'Fulfils when', 'Rejects when', 'Typical use'],
        rows: [
          ['Promise.all', 'All fulfil (array of values)', 'Any one rejects', 'Load several things that are all required'],
          ['Promise.allSettled', 'All settle (array of status objects)', 'Never', 'Batch jobs where partial success is fine'],
          ['Promise.race', 'First to settle fulfils', 'First to settle rejects', 'Timeouts'],
          ['Promise.any', 'First to fulfil', 'All reject (AggregateError)', 'Fastest of several mirrors or servers'],
        ],
      },
      {
        t: 'code', lang: 'js', title: 'allSettled and any',
        code: `const wait = (ms, value, fail) =>
  new Promise((resolve, reject) => setTimeout(() => (fail ? reject(new Error(value)) : resolve(value)), ms));

Promise.allSettled([wait(10, 'ok'), wait(5, 'bad', true)])
  .then((r) => console.log(r.map((x) => x.status)));

Promise.any([wait(40, 'slow'), wait(5, 'x', true), wait(25, 'fast')])
  .then(console.log);`,
        output: "[ 'fulfilled', 'rejected' ]\nfast",
        notes: [
          { line: 4, text: "Every result is an object with `status` and either `value` or `reason`. The order matches the input order." },
          { line: 7, text: "The first rejection is ignored by `any`. It returns 'fast' because it is the first to fulfil." },
        ],
      },
      { t: 'callout', kind: 'tip', title: 'Timeout pattern', text: "`Promise.race([fetch(url), new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 5000))])`. Note this does not cancel the request. For that use AbortController (`AbortSignal.timeout(5000)`)." },
    ],
    followups: ['What does Promise.any reject with when everything fails?', 'How do you cancel a request that lost a race?', 'Is Promise.all parallel or sequential?'],
    tags: ['promises', 'concurrency'],
  },
  {
    id: 'js-debounce',
    topic: 'javascript', lecture: 'closures',
    q: 'Implement a debounce function. Where do you use it?',
    level: 'medium', kind: 'coding', round: 'machine-coding',
    companies: ['flipkart', 'swiggy', 'zomato', 'phonepe', 'cred', 'meesho', 'atlassian', 'adobe', 'growth-startup'],
    mins: 8,
    short: "debounce delays a function until the caller has been quiet for a given time. Keep a timer in a closure. Each call clears the previous timer and starts a new one, so only the last call in a burst actually runs. Typical uses are search-as-you-type, window resize and autosave.",
    answer: [
      { t: 'p', text: "A debounced function says: *wait until the user stops, then act once.* The state you need is a single timer id, which lives in a **closure** shared by all calls." },
      {
        t: 'code', lang: 'js', title: 'debounce with cancel',
        code: `function debounce(fn, delay) {
  let timer;
  function debounced(...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  }
  debounced.cancel = () => clearTimeout(timer);
  return debounced;
}

const search = debounce((q) => console.log('search', q), 100);
search('a');
search('ab');
search('abc');
setTimeout(() => search('abcd'), 300);`,
        output: "search abc\nsearch abcd",
        notes: [
          { line: 2, text: "One `timer` per debounced function, kept alive by the closure." },
          { line: 4, text: "Cancel the pending call. This is what makes it wait for silence." },
          { line: 5, text: "An arrow function keeps `this` from `debounced`, and `apply` forwards it with the latest arguments." },
          { line: 7, text: "Expose `cancel` so you can clean up, for example when a React component unmounts." },
        ],
      },
      {
        t: 'diagram', kind: 'cells', title: 'Keystrokes at 100 ms delay',
        rows: [
          { label: 'calls', cells: ['a', 'ab', 'abc', '(pause)', 'abcd'], highlight: [2, 4] },
          { label: 'runs', cells: ['-', '-', 'abc', '-', 'abcd'], highlight: [2, 4] },
        ],
      },
      { t: 'callout', kind: 'interview', title: 'Extensions to mention', text: "A `leading` option fires on the first call of a burst (good for a submit button), and `maxWait` guarantees a run at least every N ms. Libraries like lodash provide both. In React, keep the debounced function stable with `useMemo` or `useRef`, otherwise a new timer is created on every render." },
    ],
    complexity: { time: 'O(1) per call', space: 'O(1)' },
    followups: ['How is throttle different from debounce?', 'How would you add a leading-edge option?', 'How do you use debounce correctly in a React component?'],
    tags: ['debounce', 'closures', 'performance'],
  },
  {
    id: 'js-throttle',
    topic: 'javascript', lecture: 'closures',
    q: 'Implement throttle. How is it different from debounce, and when do you pick each?',
    level: 'medium', kind: 'coding', round: 'machine-coding',
    companies: ['flipkart', 'swiggy', 'zomato', 'phonepe', 'cred', 'meesho', 'adobe', 'microsoft', 'growth-startup'],
    mins: 8,
    short: "throttle lets a function run at most once per interval, no matter how often it is called. Store the time of the last run in a closure and ignore calls that come too soon. Use throttle for continuous events like scroll and mousemove, and debounce when you only care about the final value.",
    answer: [
      { t: 'p', text: "Debounce waits for **silence**. Throttle enforces a **maximum rate**. If a user scrolls for 5 seconds, a 1 second throttle runs about 5 times; a debounce would run once, after the scroll stops." },
      {
        t: 'code', lang: 'js', title: 'Leading-edge throttle',
        code: `function throttle(fn, interval) {
  let last = 0;
  return function (...args) {
    const now = Date.now();
    if (now - last >= interval) {
      last = now;
      fn.apply(this, args);
    }
  };
}

const onScroll = throttle((n) => console.log('run', n), 100);
for (let i = 1; i <= 5; i++) onScroll(i);
setTimeout(() => onScroll(6), 150);`,
        output: "run 1\nrun 6",
        notes: [
          { line: 2, text: "`last` stores when the function last ran." },
          { line: 5, text: "Only run if at least `interval` ms have passed." },
          { line: 13, text: "Calls 2 to 5 happen within the same millisecond, so they are dropped. The call at 150 ms is allowed again." },
        ],
      },
      {
        t: 'compare',
        left: { title: 'Debounce', tone: 'neutral', items: ['Runs once after calls stop', 'Search box, autosave, resize end', 'Can starve if events never pause'] },
        right: { title: 'Throttle', tone: 'neutral', items: ['Runs at most once per interval', 'Scroll position, drag, mousemove, analytics pings', 'Steady updates during a long burst'] },
      },
      { t: 'callout', kind: 'tip', title: 'Trailing call', text: "This version drops the final call in a burst. A fuller version also schedules a trailing run with a timer so the last value is not lost. For visual updates, prefer `requestAnimationFrame` to cap work at the screen refresh rate." },
    ],
    complexity: { time: 'O(1) per call', space: 'O(1)' },
    followups: ['How would you add a trailing call?', 'When would you choose requestAnimationFrame over throttle?', 'Can you implement throttle using setTimeout only?'],
    tags: ['throttle', 'closures', 'performance'],
  },
  {
    id: 'js-deep-clone',
    topic: 'javascript', lecture: 'objects-prototypes-classes',
    q: 'How do you deep clone an object in JavaScript? Write your own deepClone that handles dates, maps and circular references.',
    level: 'hard', kind: 'coding', round: 'machine-coding',
    companies: ['google', 'amazon', 'microsoft', 'adobe', 'flipkart', 'atlassian', 'razorpay', 'cred'],
    mins: 12,
    short: "In modern runtimes use structuredClone(value). JSON.parse(JSON.stringify(x)) loses dates, undefined, functions, Map, Set and breaks on cycles. A manual deepClone recurses over own keys, handles special types such as Date, Map and Set, and keeps a WeakMap of already-copied objects to survive circular references.",
    answer: [
      { t: 'p', text: "A **shallow copy** (`{...obj}`, `Object.assign`) copies only the top level, so nested objects are still shared. A **deep copy** duplicates every level." },
      {
        t: 'table', title: 'Options compared',
        head: ['Approach', 'Dates', 'Map / Set', 'Cycles', 'Functions / undefined'],
        rows: [
          ['{ ...obj }', 'Shared (shallow)', 'Shared', 'Fine', 'Kept'],
          ['JSON.parse(JSON.stringify(x))', 'Turned into strings', 'Lost', 'Throws', 'Dropped'],
          ['structuredClone(x)', 'Kept', 'Kept', 'Kept', 'Functions throw an error'],
          ['Custom recursion', 'You decide', 'You decide', 'Needs a WeakMap', 'You decide'],
        ],
      },
      {
        t: 'code', lang: 'js', title: 'deepClone with cycle protection',
        code: `function deepClone(value, seen = new WeakMap()) {
  if (value === null || typeof value !== 'object') return value;
  if (seen.has(value)) return seen.get(value);
  if (value instanceof Date) return new Date(value);
  if (value instanceof RegExp) return new RegExp(value.source, value.flags);
  if (value instanceof Map) {
    const copy = new Map();
    seen.set(value, copy);
    value.forEach((v, k) => copy.set(deepClone(k, seen), deepClone(v, seen)));
    return copy;
  }
  if (value instanceof Set) {
    const copy = new Set();
    seen.set(value, copy);
    value.forEach((v) => copy.add(deepClone(v, seen)));
    return copy;
  }
  const copy = Array.isArray(value) ? [] : Object.create(Object.getPrototypeOf(value));
  seen.set(value, copy);
  for (const key of Reflect.ownKeys(value)) copy[key] = deepClone(value[key], seen);
  return copy;
}

const original = { name: 'Asha', tags: ['a', 'b'], when: new Date(0), nested: { n: 1 } };
original.self = original;
const copy = deepClone(original);
copy.nested.n = 2;
copy.tags.push('c');
console.log(original.nested.n, original.tags.length, copy.self === copy, copy.when instanceof Date);
console.log(JSON.stringify({ d: new Date(0), u: undefined, f() {}, n: NaN }));`,
        output: "1 2 true true\n{\"d\":\"1970-01-01T00:00:00.000Z\",\"n\":null}",
        notes: [
          { line: 2, text: "Primitives and functions are returned as they are." },
          { line: 3, text: "If we have already cloned this object, return that clone. This is what stops infinite recursion on cycles." },
          { line: 18, text: "Keep the prototype so class instances stay instances of their class." },
          { line: 19, text: "Register the empty copy BEFORE recursing. Otherwise a cycle reaches the same object before it is recorded." },
          { line: 20, text: "`Reflect.ownKeys` includes symbol keys. Note this copies property values, not getters." },
        ],
      },
      { t: 'callout', kind: 'interview', title: 'What to say', text: "In production use `structuredClone` (Node 17+, all modern browsers). It cannot clone functions, DOM nodes or class prototypes (instances become plain objects). Mention these limits, then offer the manual version if the interviewer asks." },
    ],
    complexity: { time: 'O(n) in the number of nodes', space: 'O(n)' },
    followups: ['Why does the WeakMap entry need to be set before recursing?', 'What does structuredClone do with class instances?', 'How would you avoid stack overflow on very deep objects?'],
    tags: ['deep-copy', 'recursion', 'weakmap'],
  },
  {
    id: 'js-currying',
    topic: 'javascript', lecture: 'closures',
    q: 'What is currying? Implement a curry function so that add(1)(2)(3) and add(1, 2)(3) both work.',
    level: 'medium', kind: 'coding', round: 'technical',
    companies: ['flipkart', 'swiggy', 'phonepe', 'meesho', 'adobe', 'microsoft', 'growth-startup', 'tcs'],
    mins: 8,
    short: "Currying turns a function of several arguments into a chain of functions that each take some arguments. The generic version collects arguments until it has fn.length of them, then calls the original. Function.length gives the number of declared parameters.",
    answer: [
      { t: 'p', text: "`f(a, b, c)` becomes `f(a)(b)(c)`. It is useful for **partial application**: fix the first argument once and reuse the specialised function, for example `const addTax = multiply(1.18)`." },
      {
        t: 'code', lang: 'js', title: 'A generic curry',
        code: `function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) return fn.apply(this, args);
    return (...more) => curried.apply(this, [...args, ...more]);
  };
}

const add3 = (a, b, c) => a + b + c;
const c = curry(add3);
console.log(c(1)(2)(3), c(1, 2)(3), c(1)(2, 3), c(1, 2, 3));

const sum = (a) => (b) => (b === undefined ? a : sum(a + b));
console.log(sum(1)(2)(3)());`,
        output: "6 6 6 6\n6",
        notes: [
          { line: 3, text: "Enough arguments collected? Call the real function. `fn.length` is its declared parameter count." },
          { line: 4, text: "Not enough: return a function that remembers `args` in a closure and adds the next ones." },
          { line: 12, text: "The 'infinite' variant has no fixed arity, so the caller ends the chain by calling with no arguments." },
        ],
      },
      { t: 'callout', kind: 'warn', title: 'fn.length limits', text: "`fn.length` ignores default parameters and rest parameters, so `curry((a, b = 2) => a + b)` has length 1 and runs after one argument. If you need a fixed arity, accept it as a second parameter: `curry(fn, arity = fn.length)`." },
      { t: 'list', items: ['Currying: one argument at a time. Partial application: fix some arguments now, supply the rest later (what `bind` does).', 'Real uses: configurable event handlers, reusable validators, function composition pipelines.'] },
    ],
    complexity: { time: 'O(n) in the number of arguments', space: 'O(n)' },
    followups: ['What is the difference between currying and partial application?', 'How would you support placeholders like curry(fn)(_, 2)(1)?', 'How does currying relate to function composition?'],
    tags: ['currying', 'closures', 'functional'],
  },
  {
    id: 'js-flatten-array',
    topic: 'javascript', lecture: 'arrays-modern-js-modules',
    q: 'Flatten a nested array to a given depth without using flat().',
    level: 'easy', kind: 'coding', round: 'online-test',
    companies: ['tcs', 'infosys', 'wipro', 'cognizant', 'capgemini', 'accenture', 'flipkart', 'amazon', 'growth-startup'],
    mins: 6,
    short: "Loop over the items. If an item is an array and depth is left, recurse with depth minus one and add the results. Otherwise add the item. The built-in is arr.flat(depth), and flat(Infinity) flattens everything.",
    answer: [
      { t: 'p', text: "This is a classic warm-up. Think of it as a tiny tree walk: arrays are branches, other values are leaves, and `depth` limits how many branch levels you open." },
      {
        t: 'code', lang: 'js', title: 'Recursive flatten with depth',
        code: `function flatten(arr, depth = Infinity) {
  const out = [];
  for (const item of arr) {
    if (Array.isArray(item) && depth > 0) out.push(...flatten(item, depth - 1));
    else out.push(item);
  }
  return out;
}

console.log(flatten([1, [2, [3, [4]], 5]]));
console.log(flatten([1, [2, [3, [4]]]], 1));
console.log([1, [2, [3, [4]]]].flat(Infinity));`,
        output: "[ 1, 2, 3, 4, 5 ]\n[ 1, 2, [ 3, [ 4 ] ] ]\n[ 1, 2, 3, 4 ]",
        notes: [
          { line: 4, text: "Recurse only while depth remains. `depth - 1` is what makes depth 1 open exactly one level." },
          { line: 5, text: "A leaf: copy it as it is, including a nested array that is beyond the depth limit." },
          { line: 12, text: "The built-in does the same job. Mention it first, then show you can write it." },
        ],
      },
      {
        t: 'codetabs',
        tabs: [
          {
            label: 'Iterative (stack)', lang: 'js',
            code: `function flattenIter(arr) {
  const stack = [...arr];
  const out = [];
  while (stack.length) {
    const item = stack.pop();
    if (Array.isArray(item)) stack.push(...item);
    else out.push(item);
  }
  return out.reverse();
}
console.log(flattenIter([1, [2, [3, [4]], 5]]));`,
            output: "[ 1, 2, 3, 4, 5 ]",
            notes: [{ line: 5, text: "Popping from the end gives reverse order, so reverse once at the end." }],
          },
          {
            label: 'reduce', lang: 'js',
            code: `const flat = (arr) => arr.reduce((acc, x) => acc.concat(Array.isArray(x) ? flat(x) : x), []);
console.log(flat([1, [2, [3, [4]], 5]]));`,
            output: "[ 1, 2, 3, 4, 5 ]",
          },
        ],
      },
      { t: 'callout', kind: 'interview', title: 'Edge cases', text: "Empty arrays (`[[], 1]` gives `[1]`), sparse arrays (the built-in skips holes) and very deep nesting (recursion can overflow the stack, so mention the iterative version)." },
    ],
    complexity: { time: 'O(n) in total elements', space: 'O(n)' },
    followups: ['How would you flatten an object with nested keys into dot notation?', 'What is the problem with deep recursion here?', 'How does flatMap differ from flat?'],
    tags: ['arrays', 'recursion'],
  },
  {
    id: 'js-memoize',
    topic: 'javascript', lecture: 'closures',
    q: 'Write a memoize function that caches results by arguments. What are its limits?',
    level: 'medium', kind: 'coding', round: 'technical',
    companies: ['flipkart', 'swiggy', 'phonepe', 'meesho', 'adobe', 'amazon', 'growth-startup', 'infosys'],
    mins: 8,
    short: "memoize wraps a function and keeps a cache in a closure. Build a key from the arguments, return the cached value if the key exists, otherwise call the function and store the result. Use a Map and check with has, not truthiness, so falsy results are cached. It only suits pure functions, and the cache can grow without limit.",
    answer: [
      { t: 'p', text: "Memoization trades **memory for speed**. If the same inputs always give the same output (a *pure* function), there is no reason to compute twice." },
      {
        t: 'code', lang: 'js', title: 'memoize with a custom key',
        code: `function memoize(fn, keyFn = (...args) => JSON.stringify(args)) {
  const cache = new Map();
  return function (...args) {
    const key = keyFn(...args);
    if (cache.has(key)) return cache.get(key);
    const result = fn.apply(this, args);
    cache.set(key, result);
    return result;
  };
}

let calls = 0;
const square = (n) => { calls++; return n * n; };
const fast = memoize(square);
console.log(fast(9), fast(9), fast(8), calls);

const fib = memoize((n) => (n < 2 ? n : fib(n - 1) + fib(n - 2)));
console.log(fib(50));`,
        output: "81 81 64 2\n12586269025",
        notes: [
          { line: 1, text: "Default key is the JSON of the arguments. It is simple but slow for big inputs and fails for functions or cyclic objects. Let callers pass a better `keyFn`." },
          { line: 5, text: "`cache.has` rather than `if (cache[key])`, so results like 0, '' or undefined are still cached." },
          { line: 17, text: "Recursion must call the memoized version (`fib`), not the raw function. Otherwise only the top call is cached and the recursion stays exponential." },
        ],
      },
      {
        t: 'compare',
        left: { title: 'Good fit', tone: 'good', items: ['Pure, deterministic functions', 'Expensive computation (parsing, recursion, formatting)', 'Repeated calls with the same inputs'] },
        right: { title: 'Poor fit', tone: 'bad', items: ['Functions with side effects or random results', 'Results that depend on time or external state', 'Huge or unbounded input spaces (memory leak)'] },
      },
      { t: 'callout', kind: 'interview', title: 'Level up', text: "Add a size limit with LRU eviction (a Map keeps insertion order, so delete and re-insert on use), a TTL for stale data, or use a `WeakMap` when the argument is an object so entries disappear with it. In React, `useMemo` and `React.memo` apply the same idea per render." },
    ],
    complexity: { time: 'O(1) cache lookup plus key cost', space: 'O(k) for k distinct inputs' },
    followups: ['How would you add an LRU limit?', 'What is wrong with using JSON.stringify as the key?', 'How would you memoize an async function safely?'],
    tags: ['memoization', 'closures', 'caching'],
  },
  {
    id: 'js-array-method-polyfills',
    topic: 'javascript', lecture: 'arrays-modern-js-modules',
    q: 'Implement Array.prototype.map, filter and reduce from scratch.',
    level: 'easy', kind: 'coding', round: 'online-test',
    companies: ['tcs', 'infosys', 'wipro', 'cognizant', 'capgemini', 'hcltech', 'techmahindra', 'flipkart', 'adobe'],
    mins: 8,
    short: "Add each method to Array.prototype. Loop over this, call the callback with (item, index, array), and build the result: map stores each return value, filter stores items whose callback result is truthy, reduce threads an accumulator and needs special handling when no initial value is given.",
    answer: [
      { t: 'p', text: "The callback signature is `(item, index, array)`, and a good polyfill respects it, plus the optional `thisArg` for `map` and `filter`. Skip holes in sparse arrays with `i in this`, like the real methods do." },
      {
        t: 'code', lang: 'js', title: 'myMap, myFilter, myReduce',
        code: `Array.prototype.myMap = function (cb, thisArg) {
  const out = new Array(this.length);
  for (let i = 0; i < this.length; i++) {
    if (i in this) out[i] = cb.call(thisArg, this[i], i, this);
  }
  return out;
};

Array.prototype.myFilter = function (cb, thisArg) {
  const out = [];
  for (let i = 0; i < this.length; i++) {
    if (i in this && cb.call(thisArg, this[i], i, this)) out.push(this[i]);
  }
  return out;
};

Array.prototype.myReduce = function (cb, ...init) {
  let i = 0;
  let acc;
  if (init.length) acc = init[0];
  else {
    while (i < this.length && !(i in this)) i++;
    if (i >= this.length) throw new TypeError('Reduce of empty array with no initial value');
    acc = this[i++];
  }
  for (; i < this.length; i++) {
    if (i in this) acc = cb(acc, this[i], i, this);
  }
  return acc;
};

console.log([1, 2, 3].myMap((x) => x * 2));
console.log([1, 2, 3, 4].myFilter((x) => x % 2 === 0));
console.log([1, 2, 3].myReduce((sum, x) => sum + x));
console.log([].myReduce((a, b) => a + b, 'start'));
try { [].myReduce((a, b) => a + b); } catch (e) { console.log(e.message); }`,
        output: "[ 2, 4, 6 ]\n[ 2, 4 ]\n6\nstart\nReduce of empty array with no initial value",
        notes: [
          { line: 4, text: "`cb.call(thisArg, ...)` supports the optional second argument. `i in this` skips holes." },
          { line: 17, text: "Rest parameter `...init` lets us tell 'no initial value' apart from an initial value of `undefined`. Checking `init === undefined` would be wrong." },
          { line: 22, text: "Without an initial value, the first present element becomes the accumulator and the loop starts from the next one." },
          { line: 23, text: "Empty array and no initial value is a TypeError in the real method too." },
        ],
      },
      { t: 'callout', kind: 'mistake', title: 'Common slips', text: "Using an arrow function for the polyfill (it has no `this`), forgetting the index and array arguments, or using `if (initial)` which breaks when the initial value is 0 or an empty string." },
      { t: 'callout', kind: 'tip', title: 'Extending built-ins', text: "Polyfills are fine in interviews and for old runtimes. In real code do not add enumerable properties to `Array.prototype`; use `Object.defineProperty` if you must." },
    ],
    complexity: { time: 'O(n)', space: 'O(n) for map and filter, O(1) for reduce' },
    followups: ['How would you implement flatMap or some and every?', 'Why is initialValue === undefined a bad check?', 'How would you implement reduceRight?'],
    tags: ['polyfill', 'arrays', 'higher-order'],
  },
  {
    id: 'js-event-delegation-bubbling',
    topic: 'javascript', lecture: 'event-loop-dom-events',
    q: 'What are event bubbling, capturing and event delegation? Why is delegation useful?',
    level: 'medium', kind: 'concept', round: 'technical',
    companies: ['flipkart', 'swiggy', 'zomato', 'meesho', 'adobe', 'tcs', 'infosys', 'agency', 'early-startup'],
    mins: 5,
    short: "When you click an element the event travels down from window to the target (capturing), runs on the target, then travels back up (bubbling). Delegation attaches one listener to a parent and uses event.target to find which child was clicked. It saves memory and also works for elements added later.",
    answer: [
      { t: 'p', text: "Every DOM event has **three phases**. Most listeners are registered for the bubbling phase, which is the default. Pass `{ capture: true }` to listen while the event travels down." },
      {
        t: 'diagram', kind: 'flow', title: 'A click on a list item',
        steps: [
          { label: 'window / document', sub: 'capture phase starts', tone: 'gray' },
          { label: 'ul', sub: 'capture listeners', tone: 'violet' },
          { label: 'li (target)', sub: 'target phase', tone: 'green' },
          { label: 'ul', sub: 'bubble listeners', tone: 'cyan' },
          { label: 'document / window', sub: 'bubble ends', tone: 'gray' },
        ],
        edges: ['down', 'down', 'up', 'up'],
      },
      {
        t: 'code', lang: 'js', title: 'One listener for a thousand items',
        code: `const list = document.querySelector('#todo-list');

list.addEventListener('click', (event) => {
  const item = event.target.closest('li[data-id]');
  if (!item || !list.contains(item)) return;
  console.log('Clicked todo', item.dataset.id);
});

// Items added later work with no extra code
list.insertAdjacentHTML('beforeend', '<li data-id="99">New task</li>');`,
        notes: [
          { line: 3, text: "One listener on the parent instead of one per child." },
          { line: 4, text: "`event.target` may be a child inside the `li`, such as a span. `closest` walks up to the item you care about." },
          { line: 5, text: "Guard against matches outside this list, in case lists are nested." },
          { line: 10, text: "Dynamically added items are handled automatically because the listener lives on the parent." },
        ],
      },
      {
        t: 'table',
        head: ['Term', 'Meaning'],
        rows: [
          ['event.target', 'The element where the event started (deepest clicked element)'],
          ['event.currentTarget', 'The element the running listener is attached to'],
          ['stopPropagation()', 'Stops the event moving to other elements. Use rarely, it breaks delegation higher up'],
          ['preventDefault()', 'Cancels the default action (link navigation, form submit). Does not stop bubbling'],
        ],
      },
      { t: 'callout', kind: 'warn', title: 'Events that do not bubble', text: "`focus`, `blur`, `mouseenter` and `mouseleave` do not bubble. Use `focusin`, `focusout` and `mouseover` for delegation, or capture them with `{ capture: true }`." },
    ],
    followups: ['What is the difference between event.target and event.currentTarget?', 'What does stopPropagation break?', 'What does the passive option on a listener do?'],
    tags: ['dom', 'events', 'delegation'],
  },
  {
    id: 'js-weakmap-weakset',
    topic: 'javascript', lecture: 'arrays-modern-js-modules',
    q: 'What are WeakMap and WeakSet? How are they different from Map and Set, and when would you use them?',
    level: 'hard', kind: 'concept', round: 'technical',
    companies: ['google', 'meta', 'microsoft', 'adobe', 'atlassian', 'razorpay', 'cred', 'growth-startup'],
    mins: 5,
    short: "A WeakMap holds its keys weakly. Keys must be objects (or non-registered symbols), and if nothing else references a key the entry can be garbage collected. Because of that you cannot iterate or count a WeakMap. Use it to attach private or cached data to objects without causing memory leaks.",
    answer: [
      { t: 'p', text: "A normal `Map` keeps strong references: as long as the map lives, every key stays in memory, even if you no longer use it. A `WeakMap` does not keep its keys alive. That makes it the right tool for **metadata about objects you do not own**." },
      {
        t: 'code', lang: 'js', title: 'Metadata without leaks',
        code: `const meta = new WeakMap();
let node = { id: 1 };
meta.set(node, { clicks: 0 });
meta.get(node).clicks++;
console.log(meta.has(node), meta.get(node).clicks);

try { meta.set('text', 1); } catch (e) { console.log(e.constructor.name); }
console.log(typeof meta.size, typeof meta[Symbol.iterator]);

node = null; // the entry can now be garbage collected`,
        output: "true 1\nTypeError\nundefined undefined",
        notes: [
          { line: 3, text: "The key is the object itself. The value is anything." },
          { line: 7, text: "Primitive keys are not allowed, because they cannot be garbage collected individually." },
          { line: 8, text: "No `size`, no `keys()`, no iteration. The contents change whenever the garbage collector runs, so exposing them would be non-deterministic." },
          { line: 10, text: "After the last reference to the object is gone, the entry disappears by itself." },
        ],
      },
      {
        t: 'table',
        head: ['', 'Map / Set', 'WeakMap / WeakSet'],
        rows: [
          ['Keys', 'Any value', 'Objects and non-registered symbols only'],
          ['References', 'Strong, keeps keys alive', 'Weak, does not stop garbage collection'],
          ['Iterable, has size', 'Yes', 'No'],
          ['Typical use', 'Lookups, counting, ordered caches', 'Private data, per-object caches, "already visited" marks'],
        ],
      },
      { t: 'list', items: ['Private data for an object before `#private` fields existed.', 'Caching a computed result per DOM node or per object (memoize by object).', 'Marking visited objects in a graph walk or deep clone without altering them.', 'Related: `WeakRef` and `FinalizationRegistry` give lower level control, but GC timing is not guaranteed, so avoid relying on them for logic.'] },
    ],
    followups: ['Why can you not iterate a WeakMap?', 'How would you build a private-data pattern with WeakMap?', 'What is a memory leak in a SPA and how does closure or listener retention cause one?'],
    tags: ['weakmap', 'memory', 'es6'],
  },
  {
    id: 'js-generators',
    topic: 'javascript', lecture: 'iterators-generators-errors',
    q: 'What is a generator function in JavaScript? How do yield and next() work, and where are generators useful?',
    level: 'hard', kind: 'concept', round: 'technical',
    companies: ['google', 'microsoft', 'adobe', 'atlassian', 'meta', 'cred', 'growth-startup', 'ai-startup'],
    mins: 6,
    short: "A generator (function*) can pause at yield and be resumed later. Calling it returns an iterator without running any code. Each next() runs until the next yield and returns {value, done}. Whatever you pass to next(x) becomes the result of the paused yield expression. Generators give lazy sequences, custom iterators and the idea behind async/await.",
    answer: [
      { t: 'p', text: "A normal function runs to completion. A generator is a function whose execution can be **suspended and resumed**, keeping its local variables between pauses. That makes it a natural way to write lazy, possibly infinite sequences." },
      {
        t: 'code', lang: 'js', title: 'Two-way communication',
        code: `function* idGen(prefix) {
  let n = 1;
  while (true) {
    const reset = yield prefix + n++;
    if (reset) n = 1;
  }
}
const g = idGen('ORD-');
console.log(g.next().value, g.next().value, g.next(true).value, g.next().value);

function* range(start, end, step = 1) {
  for (let i = start; i < end; i += step) yield i;
}
console.log([...range(0, 10, 3)]);`,
        output: "ORD-1 ORD-2 ORD-1 ORD-2\n[ 0, 3, 6, 9 ]",
        notes: [
          { line: 4, text: "`yield` hands out a value and pauses. When resumed, the yield expression evaluates to the argument given to `next()`." },
          { line: 3, text: "An infinite loop is safe here because the generator only runs when asked." },
          { line: 9, text: "The first `next()` starts the function. A value passed to the very first `next` is ignored." },
          { line: 5, text: "`next(true)` makes the paused `yield` return true, so `n` resets and the third value is ORD-1." },
          { line: 14, text: "Generators are iterable, so spread, for...of and destructuring work." },
        ],
      },
      {
        t: 'diagram', kind: 'seq', title: 'Pausing and resuming',
        actors: ['Caller', 'Generator'],
        messages: [
          { from: 0, to: 1, text: 'next()' },
          { from: 1, to: 0, text: 'yield ORD-1 (paused)', dashed: true },
          { from: 0, to: 1, text: 'next()' },
          { from: 1, to: 0, text: 'yield ORD-2 (paused)', dashed: true },
          { from: 0, to: 1, text: 'next(true)' },
          { from: 1, to: 0, text: 'reset, yield ORD-1', dashed: true },
        ],
      },
      { t: 'list', items: ['Lazy pipelines and pagination: fetch the next page only when the consumer asks for it.', 'Custom iterables: implement `[Symbol.iterator]` as a generator method.', 'Async generators (`async function*` with `for await...of`) for streams of data.', '`yield*` delegates to another iterable. `return()` and `throw()` let a consumer stop or fail the generator.', 'Historic note: async/await is built on the same pause-and-resume idea, and libraries like redux-saga still use generators.'] },
    ],
    followups: ['What does yield* do?', 'How does for...of use the iterator protocol under the hood?', 'What is an async generator and when would you use for await...of?'],
    tags: ['generators', 'iterators', 'es6'],
  },
  {
    id: 'js-modules-esm-commonjs',
    topic: 'javascript', lecture: 'arrays-modern-js-modules',
    q: 'What is the difference between ES modules (import/export) and CommonJS (require/module.exports)?',
    level: 'medium', kind: 'concept', round: 'technical',
    companies: ['tcs', 'infosys', 'cognizant', 'accenture', 'microsoft', 'atlassian', 'razorpay', 'growth-startup'],
    mins: 5,
    short: "ES modules are the language standard. They are static (imports are analysed before running), asynchronous, export live bindings and support tree shaking and top-level await. CommonJS is the older Node.js system: require is a normal function call that runs synchronously and returns a copy of module.exports. New code should use ES modules.",
    answer: [
      { t: 'p', text: "Both split code into files with their own scope. The difference is **when and how** the dependency graph is built." },
      {
        t: 'table',
        head: ['', 'ES modules', 'CommonJS'],
        rows: [
          ['Syntax', 'import x from "./x.js"; export const y', 'const x = require("./x"); module.exports = y'],
          ['Loading', 'Static, parsed first, then loaded (async)', 'Dynamic, runs synchronously when required'],
          ['Exports', 'Live bindings (importers see updates)', 'A value copy at require time'],
          ['Tree shaking', 'Yes, because imports are static', 'Hard, requires can be anywhere'],
          ['Top-level await', 'Yes', 'No'],
          ['Strict mode', 'Always', 'Opt in'],
          ['In browsers', 'Native with type="module"', 'Needs a bundler'],
        ],
      },
      {
        t: 'code', lang: 'js', title: 'Live binding versus copy',
        code: `// counter.mjs  (ES module)
export let count = 0;
export function inc() { count++; }

// main.mjs
import { count, inc } from './counter.mjs';
inc();
console.log(count);   // 1  (live binding, read-only from outside)

// counter.cjs  (CommonJS)
let count2 = 0;
module.exports = { count2, inc: () => count2++ };
// const { count2, inc } = require('./counter.cjs'); inc(); count2 is still 0`,
        notes: [
          { line: 2, text: "An ES module export is a live view of the variable. Importers cannot assign to it but they see changes." },
          { line: 8, text: "Prints 1 because `count` is read from the module at the time of use." },
          { line: 12, text: "`count2` was copied into the exports object when it was created, so later increments are invisible to the importer." },
        ],
      },
      { t: 'callout', kind: 'interview', title: 'Good extras', text: "In Node.js a package uses ESM with `\"type\": \"module\"` in package.json or the .mjs extension. `import()` (dynamic import) works in both worlds and enables code splitting. Newer Node versions can also `require()` an ES module in many cases, but static import remains the standard. Circular imports work in both systems but can see uninitialised values, so avoid cycles." },
    ],
    followups: ['What is tree shaking and why does it need static imports?', 'What is dynamic import() used for?', 'What happens with a circular dependency?'],
    tags: ['modules', 'esm', 'commonjs'],
  },
  {
    id: 'js-immutability',
    topic: 'javascript', lecture: 'arrays-modern-js-modules',
    q: 'What is immutability and why does it matter? How do you update objects and arrays without mutating them?',
    level: 'easy', kind: 'concept', round: 'technical',
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'adobe', 'flipkart', 'meesho', 'early-startup', 'growth-startup'],
    mins: 5,
    short: "An immutable value is never changed after creation. To update it you create a new copy with the change. It makes state changes easy to track and compare by reference, which is how React decides to re-render. Use spread, map, filter, toSorted and structuredClone for copies, and note that Object.freeze is only shallow.",
    answer: [
      { t: 'p', text: "Primitives (numbers, strings) are immutable already. Objects and arrays are **mutable by default**, which causes surprises when two parts of a program share the same reference and one changes it." },
      {
        t: 'code', lang: 'js', title: 'Copy, then change the copy',
        code: `const state = { user: { name: 'Asha', tags: ['a'] }, count: 1 };

const next = {
  ...state,
  count: 2,
  user: { ...state.user, tags: [...state.user.tags, 'b'] },
};
console.log(state.user.tags, next.user.tags, state.user === next.user);

const frozen = Object.freeze({ inner: { x: 1 } });
frozen.inner.x = 2;
frozen.y = 3;
console.log(frozen.inner.x, frozen.y);`,
        output: "[ 'a' ] [ 'a', 'b' ] false\n2 undefined",
        notes: [
          { line: 3, text: "Spread copies the top level only. Every level you change needs its own spread." },
          { line: 6, text: "Create a new array instead of calling `push` on the shared one." },
          { line: 11, text: "`Object.freeze` is shallow: the nested object is still mutable." },
          { line: 12, text: "Adding a property to a frozen object is ignored silently in sloppy mode, and throws a TypeError in strict mode and modules." },
        ],
      },
      {
        t: 'table', title: 'Mutating versus non-mutating',
        head: ['Task', 'Mutates', 'Does not mutate'],
        rows: [
          ['Add item', 'arr.push(x)', '[...arr, x]'],
          ['Remove item', 'arr.splice(i, 1)', 'arr.filter((_, idx) => idx !== i)'],
          ['Update item', 'arr[i] = x', 'arr.with(i, x) or arr.map(...)'],
          ['Sort', 'arr.sort()', 'arr.toSorted()'],
          ['Reverse', 'arr.reverse()', 'arr.toReversed()'],
          ['Set a key', 'obj.k = v', '{ ...obj, k: v }'],
        ],
      },
      { t: 'callout', kind: 'tip', title: 'Why React cares', text: "React compares old and new state by reference. If you mutate the object and set the same reference, it may not re-render. For deeply nested state, libraries like Immer let you write mutating-looking code that produces a new immutable result." },
    ],
    followups: ['What is the difference between Object.freeze and const?', 'What are the performance costs of copying large arrays?', 'What is structural sharing?'],
    tags: ['immutability', 'state', 'es6'],
  },
  {
    id: 'ts-type-vs-interface',
    topic: 'typescript', lecture: 'objects-functions',
    q: 'What is the difference between type and interface in TypeScript? Which one should you use?',
    level: 'easy', kind: 'concept', round: 'screening',
    companies: ['tcs', 'infosys', 'cognizant', 'accenture', 'wipro', 'microsoft', 'atlassian', 'early-startup'],
    mins: 4,
    short: "Both describe the shape of objects and are often interchangeable. Interfaces can be merged by declaring them twice and extend other interfaces with extends. Type aliases can also name unions, tuples, primitives and mapped or conditional types, and combine with &. A common rule is interface for public object shapes and classes, type for everything else, but pick one convention per codebase.",
    answer: [
      { t: 'p', text: "For plain object shapes the two are almost the same, and the compiler treats them as structurally equal. The real differences are at the edges." },
      {
        t: 'code', lang: 'ts', title: 'Where they differ',
        code: `interface User { id: number; name: string }
interface User { email?: string }          // merges with the first declaration

type Id = string | number;                 // only a type alias can name a union
type Pair = [string, number];              // or a tuple
type Admin = User & { role: 'admin' };     // intersection

interface Staff extends User { team: string }   // extends reads well for hierarchies

class Employee implements User {           // classes can implement either
  id = 1;
  name = 'Asha';
}`,
        notes: [
          { line: 2, text: "Declaration merging: the two `User` declarations become one. This is how libraries let you augment their types." },
          { line: 4, text: "Unions, tuples and primitives can only be named with `type`." },
          { line: 8, text: "`interface extends` reports clearer errors than `&` when two members conflict, and it is cached by the compiler, which helps large codebases." },
        ],
      },
      {
        t: 'table',
        head: ['Feature', 'interface', 'type'],
        rows: [
          ['Object shapes', 'Yes', 'Yes'],
          ['Union, tuple, primitive alias', 'No', 'Yes'],
          ['Declaration merging', 'Yes', 'No (duplicate identifier error)'],
          ['extends / intersection', 'extends', '& (intersection)'],
          ['Mapped and conditional types', 'No', 'Yes'],
          ['Class implements', 'Yes', 'Yes (object type only)'],
        ],
      },
      { t: 'callout', kind: 'interview', title: 'Answer in one line', text: "The TypeScript handbook says to prefer interface until you need features only type has. Whatever you choose, stay consistent, and remember both disappear at compile time and have no runtime cost." },
    ],
    followups: ['What is declaration merging used for?', 'Can a class implement a union type?', 'When would you use an intersection type?'],
    tags: ['types', 'interfaces'],
  },
  {
    id: 'ts-any-vs-unknown',
    topic: 'typescript', lecture: 'basic-types',
    q: 'What is the difference between any, unknown and never in TypeScript? When do you use unknown?',
    level: 'easy', kind: 'concept', round: 'technical',
    companies: ['tcs', 'infosys', 'cognizant', 'capgemini', 'microsoft', 'razorpay', 'growth-startup', 'early-startup'],
    mins: 4,
    short: "any turns off type checking for a value, so mistakes slip through. unknown means 'a value of some type I do not know yet': you can assign anything to it but must narrow it before using it. never is the type of a value that cannot exist, such as a function that always throws. Prefer unknown for external data like JSON, API responses and caught errors.",
    answer: [
      { t: 'p', text: "Think of `any` as **opt-out** and `unknown` as **safe opt-in**. Both accept every value, but only `unknown` makes you prove what the value is before you use it." },
      {
        t: 'code', lang: 'ts', title: 'Why unknown is safer',
        code: `function loose(x: any) {
  return x.toUpperCase();        // compiles, may crash at runtime
}

function safe(x: unknown) {
  // x.toUpperCase();            // Error: 'x' is of type 'unknown'
  if (typeof x === 'string') {
    return x.toUpperCase();      // OK: narrowed to string
  }
  return String(x);
}

const data: unknown = JSON.parse('{"age": 30}');
if (typeof data === 'object' && data !== null && 'age' in data) {
  console.log(data.age);         // type is unknown, still must be checked
}`,
        notes: [
          { line: 2, text: "With `any`, the compiler trusts you. `loose(42)` would crash at runtime." },
          { line: 6, text: "With `unknown`, direct use is a compile error. You must narrow first." },
          { line: 14, text: "`'age' in data` narrows an object so you can read the property. For real-world payloads use a runtime validator such as Zod." },
        ],
      },
      {
        t: 'table',
        head: ['Type', 'Assign anything in?', 'Use without checking?', 'Typical use'],
        rows: [
          ['any', 'Yes', 'Yes (unsafe)', 'Quick migration from JavaScript, last resort'],
          ['unknown', 'Yes', 'No, must narrow', 'JSON, API data, catch clause variable, generic input'],
          ['never', 'No value fits', 'n/a', 'Functions that throw or loop forever, exhaustive checks'],
        ],
      },
      { t: 'callout', kind: 'tip', title: 'Catch clauses', text: "With `strict` (via `useUnknownInCatchVariables`), the variable in `catch (e)` is `unknown`. Narrow it with `e instanceof Error` before reading `e.message`. Also note that `JSON.parse` and `response.json()` return `any`, so assigning them to `unknown` is an easy upgrade." },
    ],
    followups: ['How would you narrow an unknown value to a User interface safely?', 'What is a type predicate (x is User)?', 'Where does never appear in exhaustive checks?'],
    tags: ['any', 'unknown', 'type-safety'],
  },
  {
    id: 'ts-union-narrowing',
    topic: 'typescript', lecture: 'narrowing',
    q: 'What are union types and narrowing? How do discriminated unions and exhaustive checks work?',
    level: 'medium', kind: 'concept', round: 'technical',
    companies: ['microsoft', 'atlassian', 'adobe', 'razorpay', 'phonepe', 'cred', 'growth-startup', 'cognizant'],
    mins: 6,
    short: "A union (A | B) says a value is one of several types. TypeScript narrows it inside branches using typeof, instanceof, in, equality and truthiness checks. A discriminated union gives every member a literal tag property such as kind, so switching on the tag narrows to the exact member, and a never check makes the compiler flag any case you forgot.",
    answer: [
      { t: 'p', text: "Narrowing is the compiler following your control flow: after `if (typeof x === 'string')` it knows `x` is a string inside the block. The most robust pattern for modelling state is the **discriminated union**." },
      {
        t: 'code', lang: 'ts', title: 'Discriminated union with exhaustive check',
        code: `type Shape =
  | { kind: 'circle'; radius: number }
  | { kind: 'rect'; width: number; height: number }
  | { kind: 'square'; size: number };

function area(s: Shape): number {
  switch (s.kind) {
    case 'circle': return Math.PI * s.radius ** 2;
    case 'rect': return s.width * s.height;
    case 'square': return s.size ** 2;
    default: {
      const unreachable: never = s;   // error if a case is missing
      return unreachable;
    }
  }
}`,
        notes: [
          { line: 2, text: "`kind` is a literal type, the 'discriminant'. Each member has a different literal." },
          { line: 7, text: "Switching on `s.kind` narrows `s` inside each case, so `s.radius` is allowed only for circles." },
          { line: 12, text: "If you add a new shape and forget a case, `s` is no longer `never` here and the compiler reports an error at this line." },
        ],
      },
      {
        t: 'table', title: 'Ways to narrow',
        head: ['Technique', 'Example', 'Narrows'],
        rows: [
          ['typeof', "typeof x === 'string'", 'Primitives'],
          ['instanceof', 'err instanceof Error', 'Class instances'],
          ['in', "'radius' in shape", 'Object shapes by property'],
          ['Equality / truthiness', 'x !== null, if (x)', 'null, undefined, literals'],
          ['Discriminant', "s.kind === 'rect'", 'Discriminated unions'],
          ['Type predicate', 'function isUser(x): x is User', 'Custom checks'],
        ],
      },
      { t: 'callout', kind: 'interview', title: 'Model state, not flags', text: "Replace `{ loading: boolean; data?: T; error?: Error }` (which allows impossible combinations) with `{ status: 'loading' } | { status: 'ok'; data: T } | { status: 'error'; error: Error }`. Impossible states become unrepresentable." },
    ],
    followups: ['How do you write a custom type guard?', 'What does the satisfies operator do?', 'How would you model API loading state with a union?'],
    tags: ['unions', 'narrowing', 'never'],
  },
  {
    id: 'ts-generics-function',
    topic: 'typescript', lecture: 'generics',
    q: 'Write a generic function that picks a property from every item of an array, with type safety. Explain generics and constraints.',
    level: 'medium', kind: 'coding', round: 'technical',
    companies: ['microsoft', 'atlassian', 'adobe', 'flipkart', 'razorpay', 'phonepe', 'growth-startup', 'infosys'],
    mins: 8,
    short: "Generics are type parameters that let one function or type work with many types while keeping them linked. For pluck, declare T for the item type and K extends keyof T for the key, and return T[K][]. The constraint rejects keys that do not exist and the compiler infers the exact return type.",
    answer: [
      { t: 'p', text: "A generic is a **type-level function argument**. Instead of `any`, you give the type a name (`T`) so the compiler can connect the input type to the output type." },
      {
        t: 'code', lang: 'ts', title: 'Generics with constraints',
        code: `function firstOr<T>(items: readonly T[], fallback: T): T {
  return items.length > 0 ? items[0] : fallback;
}

function pluck<T, K extends keyof T>(items: T[], key: K): T[K][] {
  return items.map((item) => item[key]);
}

const users = [{ id: 1, name: 'Asha' }, { id: 2, name: 'Ravi' }];
const names = pluck(users, 'name');   // string[]
const ids = pluck(users, 'id');       // number[]
// pluck(users, 'age');               // Error: not assignable to 'id' | 'name'

interface ApiResult<T> { data: T | null; error: string | null }

async function getJson<T>(url: string): Promise<ApiResult<T>> {
  try {
    const res = await fetch(url);
    if (!res.ok) return { data: null, error: 'HTTP ' + res.status };
    return { data: (await res.json()) as T, error: null };
  } catch (e) {
    return { data: null, error: String(e) };
  }
}`,
        notes: [
          { line: 1, text: "`T` is inferred from the arguments, so `firstOr([1, 2], 0)` is a number and `firstOr(['a'], 'b')` is a string." },
          { line: 5, text: "`K extends keyof T` is a constraint: `key` must be one of the property names of `T`. `T[K]` is the type of that property." },
          { line: 12, text: "An invalid key is caught at compile time, with autocomplete for valid ones." },
          { line: 14, text: "Generic interfaces and type aliases work too. Callers pick `T` explicitly." },
          { line: 20, text: "`as T` is an assertion, not a check. The compiler cannot verify server data, so validate with Zod or similar when it matters." },
        ],
      },
      { t: 'list', items: ['Constraints: `T extends { id: number }` restricts what T may be, and lets you use `.id` inside.', 'Defaults: `interface Box<T = string>` provides a fallback when the type is not given.', 'Do not add a type parameter that is used only once. `function log<T>(x: T)` is no better than `x: unknown`.', 'Generics exist only at compile time. They are erased in the emitted JavaScript.'] },
    ],
    complexity: { time: 'O(n)', space: 'O(n)' },
    followups: ['What does keyof do?', 'How would you constrain T to objects that have an id property?', 'What is the difference between a generic and a union type?'],
    tags: ['generics', 'keyof', 'constraints'],
  },
  {
    id: 'ts-utility-types',
    topic: 'typescript', lecture: 'utility-mapped-types',
    q: 'Name the commonly used TypeScript utility types (Partial, Pick, Omit, Record, ReturnType...) and show how you would use them.',
    level: 'medium', kind: 'concept', round: 'technical',
    companies: ['tcs', 'infosys', 'cognizant', 'accenture', 'microsoft', 'atlassian', 'razorpay', 'growth-startup'],
    mins: 5,
    short: "Utility types build new types from existing ones. Partial makes every property optional, Required the opposite, Readonly freezes them, Pick and Omit select or drop keys, Record builds an object type from keys and a value type, and ReturnType, Parameters and Awaited extract pieces of function and promise types.",
    answer: [
      { t: 'p', text: "They save you from copying and keeping several near-identical types in sync. Change the source type and every derived type follows." },
      {
        t: 'code', lang: 'ts', title: 'Deriving types from one source',
        code: `interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'user';
}

type UserPreview = Pick<User, 'id' | 'name'>;
type NewUser = Omit<User, 'id'>;
type UserPatch = Partial<NewUser>;
type RoleCount = Record<User['role'], number>;

declare function loadUser(id: number): Promise<User>;
type Loaded = Awaited<ReturnType<typeof loadUser>>;   // User

function updateUser(id: number, patch: UserPatch) { /* ... */ }
updateUser(1, { email: 'new@example.com' });          // OK`,
        notes: [
          { line: 8, text: "`Pick` keeps only the listed keys." },
          { line: 9, text: "`Omit` is the reverse. Ideal for 'create' payloads where the server assigns the id." },
          { line: 10, text: "`Partial` makes all fields optional, which fits PATCH-style updates." },
          { line: 14, text: "`ReturnType` reads a function's return type and `Awaited` unwraps the Promise." },
        ],
      },
      {
        t: 'table',
        head: ['Utility', 'What it does', 'Example'],
        rows: [
          ['Partial<T>', 'All properties optional', 'Partial<User>'],
          ['Required<T>', 'All properties required', 'Required<Config>'],
          ['Readonly<T>', 'All properties readonly', 'Readonly<State>'],
          ['Pick<T, K>', 'Keep only keys K', "Pick<User, 'id'>"],
          ['Omit<T, K>', 'Drop keys K', "Omit<User, 'email'>"],
          ['Record<K, V>', 'Object with keys K and values V', 'Record<string, number>'],
          ['Exclude / Extract<U, X>', 'Remove or keep union members', "Exclude<'a' | 'b', 'a'>"],
          ['NonNullable<T>', 'Remove null and undefined', 'NonNullable<string | null>'],
          ['ReturnType / Parameters<F>', 'Function result or argument tuple', 'ReturnType<typeof fn>'],
          ['Awaited<T>', 'Unwrap a Promise (deeply)', 'Awaited<Promise<number>>'],
        ],
      },
      { t: 'callout', kind: 'tip', title: 'They are just mapped types', text: "`Partial<T>` is defined as `{ [P in keyof T]?: T[P] }`. Knowing this lets you write your own, such as `DeepPartial<T>`. All utility types are erased at compile time and have no runtime cost." },
    ],
    followups: ['How is Partial implemented?', 'What is the difference between Omit and Exclude?', 'How would you make only some properties optional?'],
    tags: ['utility-types', 'partial', 'pick'],
  },
  {
    id: 'ts-enum-vs-union',
    topic: 'typescript', lecture: 'basic-types',
    q: 'What are enums in TypeScript? Why do many teams prefer string literal unions or `as const` objects instead?',
    level: 'easy', kind: 'concept', round: 'technical',
    companies: ['tcs', 'infosys', 'wipro', 'cognizant', 'capgemini', 'microsoft', 'agency', 'growth-startup'],
    mins: 4,
    short: "An enum is a named set of constants. Numeric enums auto-increment from 0 and allow reverse lookup; string enums are safer. Unlike most TypeScript features, an enum emits real JavaScript code. Many teams use a union of string literals or an as const object instead, which gives the same type safety with no extra runtime code and works with Node's type stripping.",
    answer: [
      { t: 'p', text: "Enums are one of the few TypeScript features that are **not just types**. They compile to an object at runtime, which is why people debate them." },
      {
        t: 'code', lang: 'ts', title: 'Three ways to model a fixed set',
        code: `enum Direction { Up, Down }                 // numeric: Up = 0, Down = 1
enum Status { Active = 'ACTIVE', Closed = 'CLOSED' }   // string enum

type StatusUnion = 'ACTIVE' | 'CLOSED';     // literal union: no runtime code

const StatusMap = { Active: 'ACTIVE', Closed: 'CLOSED' } as const;
type StatusValue = (typeof StatusMap)[keyof typeof StatusMap];   // 'ACTIVE' | 'CLOSED'

function setStatus(s: StatusValue) { /* ... */ }
setStatus(StatusMap.Active);                // OK
setStatus('ACTIVE');                        // OK, plain strings still work`,
        notes: [
          { line: 1, text: "Numeric enums allow reverse mapping (`Direction[0]` is 'Up') and accept any number, which weakens safety." },
          { line: 2, text: "String enums are nominal: a plain string 'ACTIVE' is NOT assignable to `Status`." },
          { line: 4, text: "A union is erased completely, and values are plain strings that serialise cleanly in JSON." },
          { line: 7, text: "`as const` freezes the types of the values, and `keyof typeof` derives the union from the object. You also get a runtime object to loop over." },
        ],
      },
      {
        t: 'compare',
        left: { title: 'enum', tone: 'neutral', items: ['Familiar to Java and C# developers', 'Emits runtime code, bigger output', 'Not erasable: unsupported by Node type stripping and by the erasableSyntaxOnly flag', 'String enum values are not interchangeable with literals'] },
        right: { title: 'Union or as const', tone: 'good', items: ['Zero runtime cost for unions', 'Plain strings work everywhere', 'Fully erasable syntax', 'You write the object and the type separately'] },
      },
      { t: 'callout', kind: 'interview', title: 'Balanced answer', text: "Enums are not wrong. String enums are fine in many codebases. Just know the trade-offs: runtime output, the numeric looseness, and tooling that only strips types. `const enum` inlines values but is problematic with isolated transpilers like Babel and esbuild, so most teams avoid it." },
    ],
    followups: ['What is the difference between a const enum and a normal enum?', 'How would you loop over all values of a union?', 'What does the satisfies operator add to as const objects?'],
    tags: ['enums', 'unions', 'as-const'],
  },
  {
    id: 'ts-mapped-conditional-types',
    topic: 'typescript', lecture: 'conditional-template-types',
    q: 'Implement MyPick, MyReadonly and DeepReadonly using mapped and conditional types. What does infer do?',
    level: 'hard', kind: 'coding', round: 'technical',
    companies: ['microsoft', 'google', 'atlassian', 'meta', 'adobe', 'razorpay', 'cred', 'ai-startup'],
    mins: 12,
    short: "A mapped type loops over keys: { [P in keyof T]: T[P] }. Add readonly or ? to change modifiers, or a K parameter to pick keys. A conditional type, T extends U ? X : Y, chooses a type based on a check, and infer lets you capture part of the matched type. DeepReadonly combines both to recurse into nested objects while leaving functions alone.",
    answer: [
      { t: 'p', text: "Mapped types are a **for loop over property keys**. Conditional types are an **if statement over types**. Combined, they let you express most of the built-in utility types." },
      {
        t: 'code', lang: 'ts', title: 'Building blocks',
        code: `type MyPick<T, K extends keyof T> = { [P in K]: T[P] };

type MyReadonly<T> = { readonly [P in keyof T]: T[P] };

type DeepReadonly<T> =
  T extends (...args: any[]) => unknown ? T :
  T extends object ? { readonly [K in keyof T]: DeepReadonly<T[K]> } :
  T;

type ElementOf<T> = T extends readonly (infer U)[] ? U : never;
type Resolved<T> = T extends Promise<infer R> ? R : T;

type Getters<T> = {
  [K in keyof T as \`get\${Capitalize<string & K>}\`]: () => T[K];
};

type Config = { name: string; limits: { max: number } };
type Frozen = DeepReadonly<Config>;
// Frozen['limits']['max'] is readonly

type Names = ElementOf<string[]>;                     // string
type Value = Resolved<Promise<number>>;               // number
type G = Getters<{ name: string; age: number }>;
// { getName: () => string; getAge: () => number }`,
        notes: [
          { line: 1, text: "`P in K` iterates only over the chosen keys and `T[P]` looks up each property type." },
          { line: 3, text: "A modifier in front of the key adds `readonly`. `-readonly` or `-?` would remove modifiers." },
          { line: 6, text: "Leave functions untouched, otherwise they would be mapped as objects." },
          { line: 7, text: "Recursion on each property: this is what makes it 'deep'." },
          { line: 10, text: "`infer U` captures the element type while matching. It is only valid in the `extends` clause." },
          { line: 14, text: "Key remapping with `as` and a template literal type renames the keys." },
        ],
      },
      {
        t: 'compare',
        left: { title: 'Distributive (default)', tone: 'neutral', items: ['T extends U ? X : Y with a naked T', 'Distributes over a union, one member at a time', "Exclude<'a' | 'b', 'a'> gives 'b'"] },
        right: { title: 'Non-distributive', tone: 'neutral', items: ['[T] extends [U] ? X : Y', 'Treats the union as a single type', 'Use it to check the union as a whole, or to detect never'] },
      },
      { t: 'callout', kind: 'interview', title: 'What to mention', text: "Say that these types are computed by the compiler only, so they cost nothing at runtime but deep recursion can slow compilation. Name the built-in versions (Pick, Readonly, ReturnType, Awaited) and say you would use those in real code." },
    ],
    complexity: { time: 'Compile time only', space: 'No runtime cost' },
    followups: ['What does a distributive conditional type do with a union?', 'How does ReturnType use infer?', 'How would you write DeepPartial?'],
    tags: ['mapped-types', 'conditional-types', 'infer'],
  },
  {
    id: 'ts-possibly-undefined-debug',
    topic: 'typescript', lecture: 'errors-and-migration',
    q: "TypeScript reports \"'user' is possibly 'undefined'\". Why does this happen and how do you fix it properly?",
    level: 'medium', kind: 'debug', round: 'technical',
    companies: ['tcs', 'infosys', 'cognizant', 'accenture', 'razorpay', 'growth-startup', 'early-startup', 'agency'],
    mins: 5,
    short: "With strictNullChecks (part of strict), undefined and null are separate types, and calls such as Map.get or Array.find honestly return T | undefined. Narrow the value with an if check, optional chaining or a default with ??, and use the non-null assertion ! only when you can prove it is safe, because it silences the compiler without adding any check.",
    answer: [
      { t: 'p', text: "The compiler is right: `Map.get(id)` returns `undefined` when the key is missing, and reading `.name` on `undefined` would crash at runtime. This error is the type system catching a real bug, not nagging you." },
      {
        t: 'code', lang: 'ts', title: 'The error and three fixes',
        code: `function getUserName(users: Map<number, { name: string }>, id: number): string {
  const user = users.get(id);
  return user.name;                 // error TS18048: 'user' is possibly 'undefined'
}

function fix1(users: Map<number, { name: string }>, id: number): string {
  const user = users.get(id);
  if (!user) throw new Error('User ' + id + ' not found');   // narrow, then use
  return user.name;
}

function fix2(users: Map<number, { name: string }>, id: number): string {
  return users.get(id)?.name ?? 'Unknown';                   // optional chaining plus default
}

function risky(users: Map<number, { name: string }>, id: number): string {
  return users.get(id)!.name;       // compiles, but crashes if the id is missing
}`,
        notes: [
          { line: 3, text: "Older compilers show this as 'Object is possibly undefined' (TS2532). Same problem." },
          { line: 8, text: "Handle the missing case on purpose. Throwing, returning early or showing a fallback are all valid." },
          { line: 13, text: "`?.` stops at undefined and `??` supplies a default. Use `??` rather than `||` so that valid values like 0 or an empty string are kept." },
          { line: 17, text: "The `!` operator only tells the compiler to stop checking. There is no runtime protection." },
        ],
      },
      { t: 'list', items: ['The same idea applies to `array.find()` and to `arr[i]`. Turn on `noUncheckedIndexedAccess` to make index access return `T | undefined` too.', 'Optional properties (`email?: string`) are `string | undefined` and need the same handling.', 'Never turn off `strict` to make errors disappear. Fix them or migrate gradually file by file.'] },
      { t: 'callout', kind: 'interview', title: 'Say this', text: "Strict null checks remove the most common JavaScript crash, 'cannot read properties of undefined'. The cost is a few narrowing lines. That is a good trade." },
    ],
    followups: ['What does noUncheckedIndexedAccess change?', 'What is the difference between ?? and ||?', 'When is the non-null assertion operator acceptable?'],
    tags: ['strict', 'null-safety', 'narrowing'],
  },
  {
    id: 'css-box-model',
    topic: 'html-css', lecture: 'box-model-selectors',
    q: 'Explain the CSS box model. What does box-sizing: border-box change, and what is margin collapsing?',
    level: 'easy', kind: 'concept', round: 'screening',
    companies: ['tcs', 'infosys', 'wipro', 'cognizant', 'capgemini', 'accenture', 'hcltech', 'techmahindra', 'agency'],
    mins: 4,
    short: "Every element is a rectangle made of content, padding, border and margin, from the inside out. With the default content-box, width sets only the content, so padding and border make the element bigger. With border-box, width includes padding and border, which makes layouts predictable. Vertical margins of adjacent blocks can collapse into the larger one.",
    answer: [
      { t: 'p', text: "The browser lays out every element as a box. The box has four layers, and the `box-sizing` property decides which layers `width` and `height` describe." },
      {
        t: 'diagram', kind: 'layers', title: 'From outside to inside',
        layers: [
          { label: 'Margin', sub: 'space outside, transparent, may collapse', tone: 'gray' },
          { label: 'Border', sub: 'the visible edge', tone: 'amber' },
          { label: 'Padding', sub: 'space inside, shows the background', tone: 'cyan' },
          { label: 'Content', sub: 'text, images, children', tone: 'green' },
        ],
      },
      {
        t: 'code', lang: 'css', title: 'Total width with each model',
        code: `.card {
  width: 300px;
  padding: 20px;
  border: 5px solid #444;
}
/* content-box: 300 + 2*20 + 2*5 = 350px wide */

.card--safe {
  box-sizing: border-box;
  width: 300px;      /* total is exactly 300px, content shrinks to 250px */
}

*, *::before, *::after { box-sizing: border-box; }`,
        notes: [
          { line: 6, text: "With the default, padding and border are added on top of the declared width." },
          { line: 9, text: "With `border-box`, the width includes padding and border, so columns add up as you expect." },
          { line: 13, text: "Most projects (and Tailwind's preflight) apply `border-box` to everything." },
        ],
      },
      { t: 'callout', kind: 'warn', title: 'Margin collapsing', text: "When two vertical block margins touch, they merge into one, the larger of the two (20px above and 30px below gives a 30px gap, not 50px). It happens between siblings and between a parent and its first or last child. It does not happen in flex or grid containers, or with horizontal margins. Padding, a border or `display: flow-root` on the parent stops it." },
      { t: 'list', items: ['`margin` can be negative, `padding` cannot.', 'Inline elements ignore vertical margin and width or height. Use `inline-block` or flex when you need them.', 'Outline is drawn outside the border and does not affect layout.'] },
    ],
    followups: ['Why do most resets set box-sizing: border-box?', 'How do you stop margin collapsing between parent and child?', 'What is the difference between margin and padding?'],
    tags: ['box-model', 'box-sizing', 'margin'],
  },
  {
    id: 'css-flexbox-vs-grid',
    topic: 'html-css', lecture: 'css-grid',
    q: 'When would you use Flexbox and when CSS Grid? What is the difference between them?',
    level: 'medium', kind: 'concept', round: 'technical',
    companies: ['flipkart', 'swiggy', 'zomato', 'meesho', 'adobe', 'tcs', 'infosys', 'agency', 'early-startup'],
    mins: 5,
    short: "Flexbox lays out items in one dimension, a row or a column, and is content-driven: great for navbars, toolbars, button groups and centring. Grid lays out in two dimensions, rows and columns together, and is layout-driven: great for page layouts, card galleries and dashboards. They are not rivals, and real pages nest them.",
    answer: [
      { t: 'p', text: "Ask: *am I arranging a line of things, or placing things on a grid?* A line (nav links, a row of buttons) is Flexbox. A grid (page layout, product listing, dashboard) is Grid." },
      {
        t: 'compare',
        left: { title: 'Flexbox', tone: 'neutral', items: ['One axis at a time (main and cross)', 'Content decides the sizes (flex-grow, flex-shrink)', 'Wraps by lines, rows do not align with each other', 'Best for components'] },
        right: { title: 'Grid', tone: 'neutral', items: ['Two axes: rows and columns together', 'Layout decides the sizes (fr, minmax, areas)', 'Items snap to tracks, so rows and columns align', 'Best for page and section layouts'] },
      },
      {
        t: 'code', lang: 'css', title: 'Typical uses',
        code: `/* Flexbox: a navbar with the logo on the left and links on the right */
.nav { display: flex; align-items: center; justify-content: space-between; gap: 16px; }

/* Grid: responsive card gallery, no media queries needed */
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 24px;
}

/* Grid: classic page layout */
.page {
  display: grid;
  grid-template-areas: "header header" "sidebar main" "footer footer";
  grid-template-columns: 240px 1fr;
}`,
        notes: [
          { line: 2, text: "`justify-content` works on the main axis, `align-items` on the cross axis." },
          { line: 7, text: "Create as many 240px-or-wider columns as fit, then share leftover space equally with `1fr`." },
          { line: 13, text: "Named areas make the layout readable. Use `grid-area` on each child." },
        ],
      },
      {
        t: 'table',
        head: ['Task', 'Reach for'],
        rows: [
          ['Centre one item', 'Either: Grid place-items: center, or Flexbox'],
          ['Navbar, toolbar, tags, button row', 'Flexbox'],
          ['Equal-height cards in rows and columns', 'Grid'],
          ['Page with header, sidebar, main, footer', 'Grid'],
          ['Item should push to the end (margin-left: auto)', 'Flexbox'],
          ['Overlapping items on the same cell', 'Grid'],
        ],
      },
      { t: 'callout', kind: 'tip', title: 'Common traps', text: "`flex: 1` means `flex: 1 1 0%` (grow, shrink, zero basis). A flex item will not shrink below its content width unless you set `min-width: 0`. Use `gap` instead of margins between items in both systems. Subgrid now lets nested grids align to the parent tracks." },
    ],
    followups: ['What does flex: 1 expand to?', 'What is the difference between auto-fill and auto-fit?', 'Why does a long word break my flex layout, and what is min-width: 0?'],
    tags: ['flexbox', 'grid', 'layout'],
  },
  {
    id: 'css-specificity-output',
    topic: 'html-css', lecture: 'box-model-selectors',
    q: 'What colour is the paragraph text? Explain CSS specificity and the cascade.',
    level: 'easy', kind: 'output', round: 'online-test',
    companies: ['tcs', 'infosys', 'wipro', 'cognizant', 'accenture', 'hcltech', 'capgemini', 'agency', 'early-startup'],
    mins: 4,
    short: "The id selector wins, so the text is blue. When rules conflict, the cascade checks importance first, then specificity (inline style, then IDs, then classes and attributes, then elements), then source order, where the later rule wins a tie. Avoid !important and deep selectors so styles stay easy to override.",
    answer: [
      { t: 'p', text: "When several rules target the same element and property, the browser needs a tie-breaker. That decision process is the **cascade**." },
      {
        t: 'code', lang: 'css', title: 'Which rule wins?',
        code: `/* HTML: <p id="note" class="alert">Hello</p> */
p        { color: black; }    /* (0,0,1) */
.alert   { color: green; }    /* (0,1,0) */
#note    { color: blue; }     /* (1,0,0) */
p.alert  { color: red; }      /* (0,1,1) */`,
        output: "blue",
        notes: [
          { line: 2, text: "One element selector: lowest weight." },
          { line: 4, text: "An id outweighs any number of classes. `(1,0,0)` beats `(0,1,1)` even though `p.alert` appears last." },
        ],
      },
      {
        t: 'table', title: 'Specificity score (IDs, classes, elements)',
        head: ['Selector', 'Score', 'Notes'],
        rows: [
          ['Inline style="..."', 'Beats all selectors', 'Highest, except !important'],
          ['#nav', '1,0,0', 'IDs'],
          ['.btn, [type="text"], :hover', '0,1,0', 'Classes, attributes, pseudo-classes'],
          ['div, ::before', '0,0,1', 'Elements, pseudo-elements'],
          ['*, >, +, ~', '0,0,0', 'No weight'],
          [':where(.a .b)', '0,0,0', 'Always zero. :is() and :not() take their most specific argument'],
        ],
      },
      {
        t: 'steps', title: 'The cascade order',
        items: [
          { title: 'Origin and importance', text: "!important declarations beat normal ones (and user-agent, user and author origins are ordered)." },
          { title: 'Cascade layers', text: "Rules in a later @layer beat earlier layers, regardless of specificity (for normal declarations)." },
          { title: 'Specificity', text: "Higher score wins." },
          { title: 'Source order', text: "If everything is equal, the last rule wins." },
        ],
      },
      { t: 'callout', kind: 'tip', title: 'Keep specificity low', text: "Use a single class per rule (BEM, utility classes or CSS modules), wrap resets in `:where()` and put third-party CSS in an early `@layer`. Reaching for `!important` usually means the structure needs fixing." },
    ],
    followups: ['How do cascade layers change the order?', 'What is inherited and what is not?', 'What does :where() do to specificity?'],
    tags: ['specificity', 'cascade', 'selectors'],
  },
  {
    id: 'css-positioning-stacking',
    topic: 'html-css', lecture: 'positioning-stacking',
    q: 'Explain CSS position values. Why does my z-index not work? What is a stacking context?',
    level: 'hard', kind: 'concept', round: 'technical',
    companies: ['adobe', 'microsoft', 'atlassian', 'flipkart', 'swiggy', 'zomato', 'meesho', 'agency'],
    mins: 7,
    short: "static is normal flow. relative offsets from its own place and becomes an anchor for children. absolute is removed from flow and placed against the nearest positioned ancestor. fixed sticks to the viewport. sticky switches between relative and fixed as you scroll. z-index only competes inside a stacking context, so a high value in one context can never beat a sibling context.",
    answer: [
      { t: 'p', text: "Positioning answers two questions: **does the element stay in the normal flow?** and **what is it positioned relative to?**" },
      {
        t: 'table',
        head: ['Value', 'In flow?', 'Offsets relative to', 'Typical use'],
        rows: [
          ['static', 'Yes', 'n/a (top, left, z-index ignored)', 'Default'],
          ['relative', 'Yes, keeps its space', 'Its own normal position', 'Nudging, or anchor for absolute children'],
          ['absolute', 'No', 'Nearest positioned ancestor (else the page)', 'Badges, dropdowns, tooltips'],
          ['fixed', 'No', 'The viewport', 'Sticky header, chat button, modal backdrop'],
          ['sticky', 'Yes, until the threshold', 'Nearest scrolling ancestor', 'Table headers, sidebars while scrolling'],
        ],
      },
      {
        t: 'code', lang: 'css', title: 'Common patterns',
        code: `.card { position: relative; }               /* anchor */
.card .badge {
  position: absolute;
  top: 8px;
  right: 8px;                               /* pinned to the card, not the page */
}

.table-head {
  position: sticky;
  top: 0;                                   /* required, or sticky does nothing */
}

.modal { position: fixed; inset: 0; z-index: 1000; }`,
        notes: [
          { line: 1, text: "A positioned parent becomes the reference box for absolute children. Forgetting this is the top cause of misplaced badges." },
          { line: 10, text: "`sticky` needs an offset such as `top`, and it fails if an ancestor has `overflow: hidden` or `auto` and is not the scroller you expect." },
          { line: 13, text: "`inset: 0` is the shorthand for top, right, bottom and left set to 0." },
        ],
      },
      { t: 'h3', text: 'Why z-index does not work' },
      {
        t: 'diagram', kind: 'tree', title: 'Stacking contexts are nested worlds',
        root: {
          label: 'Root stacking context', sub: 'the html element',
          children: [
            { label: 'Header (z-index: 1)', sub: 'creates a context', children: [{ label: 'Menu (z-index: 9999)', sub: 'only beats siblings inside Header' }] },
            { label: 'Content (z-index: 2)', sub: 'creates a context, paints above Header and its Menu' },
          ],
        },
      },
      { t: 'callout', kind: 'mistake', title: 'The z-index trap', text: "`z-index` works only on positioned elements, flex items and grid items. A new stacking context is created by position with a z-index, `opacity` below 1, `transform`, `filter`, `isolation: isolate` and similar. Everything inside is ranked within that context first, so Menu at 9999 cannot rise above Content at 2. Debug by walking up the ancestors and looking for the one that creates the context. Use `isolation: isolate` on purpose to contain z-index values." },
    ],
    followups: ['Why does a sticky header sometimes not stick?', 'Which properties create a new stacking context?', 'How would you position a dropdown so it is not clipped by overflow: hidden?'],
    tags: ['position', 'z-index', 'stacking-context'],
  },
  {
    id: 'css-centering',
    topic: 'html-css', lecture: 'flexbox',
    q: 'How do you centre a div horizontally and vertically? Show more than one way.',
    level: 'easy', kind: 'coding', round: 'screening',
    companies: ['tcs', 'infosys', 'wipro', 'cognizant', 'capgemini', 'accenture', 'flipkart', 'agency', 'early-startup'],
    mins: 4,
    short: "The modern answers are two lines: on the parent use display: grid with place-items: center, or display: flex with justify-content and align-items set to center. The classic fallback is an absolutely positioned child at top 50 percent and left 50 percent with translate(-50%, -50%). For horizontal-only centring of a block with a width, use margin-inline: auto.",
    answer: [
      { t: 'p', text: "Interviewers often ask this to see whether you know **modern layout** rather than old hacks. Start with Grid or Flexbox, then mention the older options." },
      {
        t: 'codetabs',
        tabs: [
          { label: 'Grid', lang: 'css', code: `.parent {\n  display: grid;\n  place-items: center;   /* centres on both axes */\n  min-height: 100vh;     /* parent needs a height */\n}`, notes: [{ line: 3, text: "`place-items` is shorthand for `align-items` and `justify-items`." }, { line: 4, text: "Use `100dvh` on mobile browsers to account for the moving address bar." }] },
          { label: 'Flexbox', lang: 'css', code: `.parent {\n  display: flex;\n  justify-content: center;  /* main axis (horizontal in a row) */\n  align-items: center;      /* cross axis (vertical) */\n  min-height: 100vh;\n}` },
          { label: 'Absolute + transform', lang: 'css', code: `.parent { position: relative; height: 100vh; }\n.child {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);  /* shift back by half its own size */\n}` },
          { label: 'Horizontal only', lang: 'css', code: `.child {\n  width: 600px;\n  max-width: 100%;\n  margin-inline: auto;   /* equal automatic left and right margins */\n}` },
        ],
      },
      {
        t: 'table',
        head: ['Method', 'Needs known size?', 'Notes'],
        rows: [
          ['Grid place-items', 'No', 'Shortest. Works for any content'],
          ['Flexbox', 'No', 'Familiar, widely supported'],
          ['Absolute + translate', 'No', 'Removes the child from flow, parent needs position and height'],
          ['margin: auto', 'Width needed for horizontal', 'Vertical auto margins also work inside flex or grid containers'],
          ['text-align: center', 'No', 'Centres inline content only (text, inline-block)'],
        ],
      },
      { t: 'callout', kind: 'interview', title: 'Common follow-up', text: "'Why does margin: auto not centre vertically?' In normal block flow, auto vertical margins compute to 0. Inside a flex or grid container they absorb free space, so `margin: auto` on a flex child centres it on both axes." },
    ],
    complexity: { time: 'n/a (layout)', space: 'n/a' },
    followups: ['Why does vertical centring need the parent to have a height?', 'How do you centre text inside a button?', 'What is the difference between 100vh, 100svh and 100dvh?'],
    tags: ['centering', 'flexbox', 'grid'],
  },
  {
    id: 'css-semantic-accessibility',
    topic: 'html-css', lecture: 'semantic-html',
    q: 'What is semantic HTML and why does it matter for accessibility and SEO? What are the basic accessibility practices?',
    level: 'easy', kind: 'concept', round: 'screening',
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'capgemini', 'adobe', 'microsoft', 'atlassian', 'agency'],
    mins: 5,
    short: "Semantic HTML uses elements that describe their meaning, such as header, nav, main, article, button and label, instead of generic div and span. Browsers, search engines and screen readers rely on that meaning for navigation, keyboard support and ranking. Core practices are real buttons and links, alt text, labelled form fields, visible focus, sufficient colour contrast and ARIA only when native HTML cannot do the job.",
    answer: [
      { t: 'p', text: "A `div` says nothing. A `<button>` tells the browser it is focusable, activates with Enter and Space, and should be announced as a button. Semantic elements give you **free accessibility** that you would otherwise rebuild by hand." },
      {
        t: 'compare',
        left: { title: 'Div soup', tone: 'bad', items: ['<div class="btn" onclick="...">Buy</div>', 'Not reachable with Tab, no Enter or Space', 'Screen reader announces plain text', '<div class="nav"> has no landmark meaning'] },
        right: { title: 'Semantic', tone: 'good', items: ['<button type="button">Buy</button>', 'Focusable and keyboard operable', 'Announced as a button', '<nav aria-label="Main"> becomes a landmark'] },
      },
      {
        t: 'code', lang: 'html', title: 'A page skeleton',
        code: `<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <header><nav aria-label="Main">...</nav></header>
  <main id="main">
    <article>
      <h1>Page title</h1>
      <img src="team.jpg" alt="Five engineers reviewing a design on a whiteboard">
    </article>
    <form>
      <label for="email">Email</label>
      <input id="email" type="email" autocomplete="email" required>
    </form>
  </main>
  <footer>...</footer>
</body>`,
        notes: [
          { line: 2, text: "A skip link lets keyboard users jump past a long navigation." },
          { line: 4, text: "Exactly one `main` per page. Landmarks (`header`, `nav`, `main`, `footer`) let screen reader users jump around." },
          { line: 7, text: "Alt text describes the purpose of the image. Use `alt=\"\"` for purely decorative images." },
          { line: 10, text: "A `label` linked by `for` and `id` gives the input a name and enlarges the click target." },
        ],
      },
      {
        t: 'list', title: 'Checklist',
        items: [
          'One h1 and a logical heading order (do not skip levels for styling).',
          'Use button for actions and a for navigation.',
          'Never remove focus outlines without a visible replacement (`:focus-visible`).',
          'Text contrast of at least 4.5:1 (3:1 for large text), per WCAG 2.2 level AA.',
          'First rule of ARIA: do not use ARIA if a native element exists. Wrong ARIA is worse than none.',
          'Test with only the keyboard, and with a screen reader such as NVDA or VoiceOver.',
        ],
      },
      { t: 'callout', kind: 'tip', title: 'SEO link', text: "Search engines use headings, landmarks, link text and alt text to understand a page. Good semantics help accessibility and ranking together." },
    ],
    followups: ['When is ARIA appropriate?', 'What is the difference between alt, aria-label and a visible label?', 'How would you make a custom modal accessible?'],
    tags: ['semantic-html', 'accessibility', 'a11y'],
  },
  {
    id: 'css-responsive-design',
    topic: 'html-css', lecture: 'responsive-design',
    q: 'How do you build a responsive layout? Explain mobile-first, media queries, fluid units and container queries.',
    level: 'medium', kind: 'concept', round: 'technical',
    companies: ['flipkart', 'swiggy', 'zomato', 'meesho', 'adobe', 'tcs', 'infosys', 'agency', 'early-startup'],
    mins: 6,
    short: "Start with the viewport meta tag and a mobile-first base layout, then enhance for wider screens with min-width media queries. Prefer fluid techniques over fixed pixels: relative units, flexible grids, max-width images and clamp() for fluid type. Use container queries when a component should respond to the space it is placed in, not to the whole screen.",
    answer: [
      { t: 'p', text: "Responsive design means one codebase that fits every screen. The aim is to **let the layout flow** and use breakpoints only where the content actually breaks." },
      {
        t: 'code', lang: 'css', title: 'A small responsive toolkit',
        code: `/* HTML needs: <meta name="viewport" content="width=device-width, initial-scale=1"> */

img { max-width: 100%; height: auto; }

h1 { font-size: clamp(1.5rem, 1rem + 2vw, 2.5rem); }

.cards { display: grid; gap: 16px; grid-template-columns: 1fr; }
@media (min-width: 768px) {
  .cards { grid-template-columns: repeat(2, 1fr); }
}

.product-card { container-type: inline-size; }
@container (min-width: 400px) {
  .product-card .body { display: flex; gap: 12px; }
}`,
        notes: [
          { line: 3, text: "Images never overflow their container and keep their aspect ratio." },
          { line: 5, text: "`clamp(min, preferred, max)` gives fluid type with hard limits, with no media query." },
          { line: 7, text: "Mobile first: the base is the single-column mobile layout. Larger screens add rules with `min-width`." },
          { line: 13, text: "A container query reacts to the width of the card's container, so the same card works in a sidebar and in a wide grid." },
        ],
      },
      {
        t: 'table',
        head: ['Tool', 'Use it for'],
        rows: [
          ['Viewport meta tag', 'Without it, phones render at about 980px and then zoom out'],
          ['Media query (min-width)', 'Page-level layout changes at breakpoints'],
          ['Container query', 'Component-level changes based on available space'],
          ['rem / em / %', 'Scalable, user-preference friendly sizing (never lock text in px)'],
          ['Grid auto-fit + minmax()', 'Card grids that adapt without breakpoints'],
          ['picture, srcset, sizes', 'Serve the right image size and format to each device'],
          ['dvh, svh, lvh', 'Mobile viewport height that accounts for browser bars'],
        ],
      },
      { t: 'callout', kind: 'interview', title: 'Strong additions', text: "Mention accessibility (do not disable zoom, respect `prefers-reduced-motion` and `prefers-color-scheme`), touch targets of at least 44 by 44 CSS pixels, testing on real devices, and loading `loading=\"lazy\"` images below the fold. Choose breakpoints from the content, not from device names." },
    ],
    followups: ['Why mobile-first rather than desktop-first?', 'How does srcset differ from a media query?', 'When would you pick a container query over a media query?'],
    tags: ['responsive', 'media-queries', 'container-queries'],
  },
  {
    id: 'css-rendering-performance',
    topic: 'html-css', lecture: 'how-browser-renders',
    q: 'How does the browser render a page? What causes reflow and repaint, and how do you make CSS and DOM updates fast?',
    level: 'hard', kind: 'concept', round: 'technical',
    companies: ['google', 'meta', 'amazon', 'microsoft', 'adobe', 'flipkart', 'swiggy', 'cred', 'growth-startup'],
    mins: 8,
    short: "The browser parses HTML into the DOM and CSS into the CSSOM, combines them into a render tree, then runs layout (geometry), paint (pixels) and compositing (layers). Changing geometry triggers layout and everything after it. Changing colours triggers paint. Animating transform or opacity usually only needs compositing, which is why it is the cheapest to animate.",
    answer: [
      { t: 'p', text: "Rendering is a **pipeline**. The earlier the stage that your change touches, the more work the browser repeats." },
      {
        t: 'diagram', kind: 'flow', title: 'The rendering pipeline',
        steps: [
          { label: 'DOM + CSSOM', sub: 'parse HTML and CSS', tone: 'violet' },
          { label: 'Render tree', sub: 'visible nodes with styles', tone: 'cyan' },
          { label: 'Layout', sub: 'size and position (reflow)', tone: 'amber' },
          { label: 'Paint', sub: 'draw pixels into layers', tone: 'pink' },
          { label: 'Composite', sub: 'GPU combines layers', tone: 'green' },
        ],
      },
      {
        t: 'table', title: 'What a change costs',
        head: ['You change', 'Stages repeated', 'Cost'],
        rows: [
          ['width, height, margin, top, font-size, DOM insertion', 'Layout, paint, composite', 'High'],
          ['color, background, box-shadow, visibility', 'Paint, composite', 'Medium'],
          ['transform, opacity (on their own layer)', 'Composite only', 'Low'],
        ],
      },
      {
        t: 'code', lang: 'js', title: 'Layout thrashing and the fix',
        code: `// Slow: reading layout after writing it forces a reflow on every iteration
items.forEach((el) => {
  el.style.width = box.offsetWidth / 2 + 'px';
});

// Fast: read everything first, then write
const half = box.offsetWidth / 2;
items.forEach((el) => {
  el.style.width = half + 'px';
});`,
        notes: [
          { line: 3, text: "`offsetWidth` forces the browser to compute layout immediately. Reads interleaved with writes cause repeated layouts (layout thrashing)." },
          { line: 7, text: "Batch reads together, then batch writes. Libraries and `requestAnimationFrame` help structure this." },
        ],
      },
      {
        t: 'list', title: 'Practical rules',
        items: [
          'Animate `transform` and `opacity`, not `top`, `left` or `width`.',
          'Add `will-change` sparingly, only to elements about to animate. Too many layers waste memory.',
          'CSS is render-blocking and plain scripts are parser-blocking. Inline critical CSS, load the rest async, and use `defer` for scripts.',
          'Give images width and height (or `aspect-ratio`) to avoid layout shifts, which hurt the CLS metric.',
          '`content-visibility: auto` skips rendering of off-screen sections. Virtualise very long lists.',
          'Measure first in the DevTools Performance panel and Lighthouse. Watch LCP, INP and CLS.',
        ],
      },
      { t: 'callout', kind: 'interview', title: 'Tie it to metrics', text: "Core Web Vitals: LCP (loading, aim under 2.5 s), INP (responsiveness, under 200 ms) and CLS (visual stability, under 0.1). Rendering knowledge is how you actually move these numbers." },
    ],
    followups: ['What is the difference between reflow and repaint?', 'Why is transform cheaper than left for animation?', 'What are LCP, INP and CLS?'],
    tags: ['rendering', 'performance', 'reflow'],
  },
];
