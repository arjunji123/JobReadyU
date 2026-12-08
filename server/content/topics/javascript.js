export default {
  id: 'javascript', title: 'JavaScript', icon: 'javascript', color: '#facc15', desc: 'Closures, async, the event loop and modern ES6+.', level: 'Beginner to Advanced',
  lectures: [
{
  id: 'getting-started', title: 'Your First Programs', minutes: 21, part: 'Part 1 · Programming Basics',
  summary: 'What a program is, where to run JavaScript, printing output, variables, basic values and reading your first error.',
  blocks: [
    { t: 'h', text: 'What is programming?' },
    { t: 'p', text: "A **program** is a list of instructions that a computer follows, one by one, exactly as written. It does not guess what you meant. **JavaScript** (often shortened to JS) is one language for writing those instructions. It is the language that makes web pages *do* things: HTML puts a button on the page, JavaScript decides what happens when you click it." },
    { t: 'analogy', title: 'A recipe', text: "A program is a recipe followed by a very obedient cook. Steps happen in order. If you write 'add salt' before 'get a bowl', the cook will not fix it for you. Most of programming is learning to write steps that are clear and in the right order." },
    { t: 'table', title: 'The three languages of a web page', head: ['Language', 'Job', 'Example'], rows: [
      ['HTML', 'content and structure', 'a heading, a button'],
      ['CSS', 'looks', 'blue button, big font'],
      ['JavaScript', 'behaviour', 'count the clicks']
    ] },

    { t: 'h', text: 'Where to run JavaScript' },
    { t: 'steps', items: [
      { title: 'The browser console (fastest)', text: "Open any page, press `F12` (on a Mac: `Cmd + Option + J` in Chrome) and choose the **Console** tab. Type a line, press Enter, see the result." },
      { title: 'Inside a web page', text: "Put your code in a file such as `app.js` and load it from HTML with a `<script>` tag." },
      { title: 'With Node.js', text: "**Node.js** is a program that runs JavaScript outside the browser. Install it, save a file `app.js`, then type `node app.js` in a terminal (a window where you type commands)." }
    ] },
    { t: 'code', lang: 'html', title: 'index.html: connecting a script', code: `<!DOCTYPE html>
<html>
  <body>
    <h1>My first page</h1>
    <script src="app.js"></script>
  </body>
</html>`, notes: [
      { line: 5, text: 'Loads app.js and runs it. Placing it at the end of body means the elements above already exist' }
    ] },

    { t: 'h3', text: 'What happens when you press Enter' },
    { t: 'diagram', kind: 'flow', title: 'From your text to a result', steps: [{ label: 'You write', sub: 'console.log(2 + 3)', tone: 'gray' }, { label: 'The engine reads it', sub: 'checks the grammar', tone: 'violet' }, { label: 'It runs it', sub: 'calculates 5', tone: 'cyan' }, { label: 'It prints', sub: '5 in the console', tone: 'green' }], caption: 'The engine is the part of the browser or of Node that runs JavaScript. Chrome and Node use one called V8.' },
    { t: 'p', text: 'The grammar check happens for the **whole file** before the first line runs. That explains something you will see soon: one missing bracket on line 40 means not even line 1 prints. A mistake such as a misspelt name is different. It is found only when the program reaches that line, so everything above it has already run.' },
    { t: 'code', lang: 'js', title: 'Stops at the broken line', code: `console.log('one');
console.log('two');
consol.log('three');
console.log('four');`, notes: [{ line: 3, text: 'consol is not a name JavaScript knows. The program stops here, and line 4 never runs.' }], output: `one
two
ReferenceError: consol is not defined` },
    { t: 'h', text: 'Your first lines' },
    { t: 'code', lang: 'js', title: 'app.js: printing things', code: `console.log('Hello, world!');
console.log(2 + 3);
console.log('I am', 20, 'years old');

// This is a comment. JavaScript ignores it.
/* A comment can also
   cover several lines. */`, notes: [
      { line: 1, text: 'console.log(...) prints whatever is inside the brackets' },
      { line: 2, text: 'No quotes: JS calculates first, then prints 5' },
      { line: 3, text: 'Commas print several things with spaces between them' },
      { line: 5, text: 'Comments are notes for humans. Explain why, not the obvious' }
    ], output: 'Hello, world!\n5\nI am 20 years old' },
    { t: 'p', text: "Each instruction is a **statement**, and it usually ends with a semicolon `;`. Lines run from top to bottom. JavaScript is **case-sensitive**: `console.log` works, `Console.Log` does not." },

    { t: 'h', text: 'Variables: giving values a name' },
    { t: 'p', text: "A **variable** is a name attached to a value, so you can use the value again later. You create (**declare**) one with `let` or `const`. The `=` sign does not mean 'is equal to'. It means **put the value on the right into the name on the left**." },
    { t: 'code', lang: 'js', title: 'let and const', code: `let score = 10;
console.log(score);

score = 25;               // change it later
console.log(score);

score = score + 5;        // read the old value, store the new one
console.log(score);

const playerName = 'Asha';
console.log(playerName);`, notes: [
      { line: 1, text: 'let: a variable whose value you may change' },
      { line: 4, text: 'No let this time. The variable already exists' },
      { line: 7, text: 'Right side runs first (25 + 5), then the result is stored' },
      { line: 10, text: 'const: this name can never be pointed at another value' }
    ], output: '10\n25\n30\nAsha' },
    { t: 'diagram', kind: 'flow', title: 'score = score + 5', steps: [
      { label: 'read score', sub: '25', tone: 'cyan' },
      { label: 'calculate', sub: '25 + 5', tone: 'amber' },
      { label: 'store in score', sub: '30', tone: 'green' }
    ] },
    { t: 'hand', text: 'Do not read `=` as "equals". Read it as "gets": score **gets** score plus 5. The right side is worked out first using the old value, and then the answer is put under the name. That is why a line that would be nonsense in maths is perfectly normal here.' },
    { t: 'list', items: [
      'Names can use letters, digits, `_` and `$`, but cannot start with a digit.',
      'Words the language already uses (`let`, `if`, `return`) cannot be names.',
      'Use **camelCase** and say what it holds: `totalPrice`, not `tp` or `x`.',
      'Start with `const`. Switch to `let` only when the value has to change. You may see `var` in old code; the Values lecture explains why we avoid it.'
    ] },

    { t: 'h3', text: 'Walkthrough: following the values' },
    { t: 'code', lang: 'js', title: 'A small bill', code: `const price = 120;
let quantity = 2;
let total = price * quantity;
quantity = 5;
console.log(total);
total = price * quantity;
console.log(total);`, notes: [{ line: 3, text: 'The sum is done now, with quantity = 2. total stores the number 240, not the formula.' }, { line: 4, text: 'Changing quantity does not touch total.' }, { line: 6, text: 'To update total you must calculate it again.' }], output: `240
600` },
    { t: 'diagram', kind: 'cells', title: 'The values after each line', rows: [{ label: 'line', cells: ['1', '2', '3', '4', '6'] }, { label: 'price', cells: ['120', '120', '120', '120', '120'] }, { label: 'quantity', cells: ['-', '2', '2', '5', '5'], highlight: [3] }, { label: 'total', cells: ['-', '-', '240', '240', '600'], highlight: [4] }], caption: 'A variable holds a value, not a live formula. This is the first big difference from a spreadsheet.' },
    { t: 'h', text: 'Kinds of values' },
    { t: 'p', text: "Every value has a **type**, which decides what you can do with it. These are the ones you need on day one." },
    { t: 'table', title: 'Beginner types', head: ['Type', 'What it is', 'Examples'], rows: [
      ['number', 'any number, whole or decimal', '`7`, `-3`, `9.5`'],
      ['string', 'text, written inside quotes', "`'hi'`, `\"Pune\"`"],
      ['boolean', 'yes or no', '`true`, `false`'],
      ['undefined', 'no value given yet', '`let x;`'],
      ['null', 'deliberately empty', '`null`']
    ] },
    { t: 'code', lang: 'js', title: 'Strings, template literals and typeof', code: `const city = 'Pune';
const temp = 31;
let nickname;

console.log('City: ' + city);
console.log(\`It is \${temp} degrees in \${city}\`);
console.log(city.length);
console.log(city.toUpperCase());

console.log(typeof city, typeof temp, typeof true);
console.log(nickname);`, notes: [
      { line: 5, text: '+ between strings glues them together (concatenation)' },
      { line: 6, text: 'Backticks make a template literal: anything inside ${ } is calculated and inserted' },
      { line: 7, text: '.length is the number of characters' },
      { line: 8, text: 'A method is an action that belongs to a value; call it with ()' },
      { line: 10, text: 'typeof tells you the type of a value, as a string' }
    ], output: 'City: Pune\nIt is 31 degrees in Pune\n4\nPUNE\nstring number boolean\nundefined' },
    { t: 'hand', text: 'Quotes decide what something is. `5` is a number you can do sums with. `\'5\'` is a piece of text that happens to look like a number, like the digits painted on a door. Joining two door numbers with `+` glues them side by side.' },
    { t: 'quiz', q: "What does `console.log('5' + '3')` print?", options: ['8', "53", 'an error'], answer: 1, why: "Both are strings (note the quotes), so + joins the text: '53'. With numbers, 5 + 3 would give 8." },

    { t: 'h3', text: 'Turning text into numbers' },
    { t: 'p', text: 'Anything a person types arrives as a **string**, even when it looks like a number. Convert it before doing sums. `Number(text)` does that. When the text is not a number you get `NaN`, short for "not a number".' },
    { t: 'code', lang: 'js', title: 'Text in, number out', code: `const typed = '25';
console.log(typed + 5);
console.log(Number(typed) + 5);
console.log(Number('25 rupees'));

const total = 99.5678;
console.log(total.toFixed(2));
console.log(Math.round(total), Math.floor(total), Math.ceil(total));`, notes: [{ line: 2, text: 'A string plus a number joins them as text.' }, { line: 3, text: 'Converted first, so this is real addition.' }, { line: 4, text: 'The whole text must be a number.' }, { line: 7, text: 'toFixed(2) gives a string with two decimals, handy for prices.' }, { line: 8, text: 'Nearest, down, up.' }], output: `255
30
NaN
99.57
100 99 100` },
    { t: 'h', text: 'Errors are messages, not disasters' },
    { t: 'p', text: "When JavaScript cannot follow an instruction it stops and prints an **error** with a name, a message and a line number. Read it from the top. It usually tells you exactly what went wrong." },
    { t: 'table', title: 'The errors you will meet first', head: ['Error', 'Meaning', 'Typical cause'], rows: [
      ['`SyntaxError`', 'the code is not valid JS', 'missing quote or bracket'],
      ['`ReferenceError`', 'no such name', 'typo: `scroe`'],
      ['`TypeError`', 'wrong kind of value for this action', 'changing a `const`']
    ] },
    { t: 'hand', text: "Type the examples yourself instead of copy-pasting. Then break them on purpose: delete a quote, misspell a name, and read what the console says. That is the fastest way to stop fearing red text." },
    { t: 'quiz', q: 'Which line causes an error?\n\n`const pin = 1234;\npin = 5678;`', options: ['Line 1', 'Line 2', 'Neither'], answer: 1, why: "A `const` cannot be assigned a new value, so line 2 throws `TypeError: Assignment to constant variable.`" },
    { t: 'table', title: 'Symptom, cause, fix', head: ['What you see', 'Likely cause', 'Fix'], rows: [['Nothing in the console', 'the file is not loaded, or not saved', 'check the `src` spelling and the Console tab for a 404'], ['`Uncaught SyntaxError: Invalid or unexpected token`', 'a quote opened and never closed', 'match your quotes'], ['`ReferenceError: x is not defined`', 'typo or wrong capital letter', 'copy the declared name exactly'], ['`TypeError: Assignment to constant variable.`', 'you reassigned a `const`', 'use `let` if it must change'], ['Prints the name instead of the value', 'quotes around a variable: `\'city\'`', 'remove the quotes'], ['Prints `${temp}` literally', 'normal quotes used', 'use backticks']] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'In `app.js`, store your name, birth year and the current year in variables, calculate your age, and print `Meera is about 21 years old` with a template literal. Run it with `node app.js` or load it in a page. It is correct when the sentence has your values and no `${}` in it. Then misspell one variable name and find the line number in the error.' },
    { t: 'qa', title: 'Check yourself', items: [
      { q: 'What is a variable?', a: 'A name that refers to a value, so you can use or change that value later.' },
      { q: 'When do you use `let` and when `const`?', a: '`const` by default. `let` when you need to assign a new value later, such as a counter.' },
      { q: 'What is the difference between `5` and `\'5\'`?', a: 'The first is a number you can calculate with. The second is a string, a piece of text that happens to contain a digit.' }
    ] },
    { t: 'keypoints', items: [
      'A program is a list of instructions that run top to bottom.',
      'Run JS in the browser console, through a `<script>` tag, or with `node app.js`.',
      '`console.log` prints; comments are ignored by the computer.',
      '`const` and `let` create variables; `=` means assign.',
      'Basic types: number, string, boolean, undefined, null.',
      'Read error messages: name, message, line number.'
    ] }
  ]
},
{
  id: 'operators-conditions', title: 'Operators & Conditions', minutes: 20, part: 'Part 1 · Programming Basics',
  summary: 'Do maths, compare values, combine yes/no answers, and let your program choose with if, else and switch.',
  blocks: [
    { t: 'h', text: 'Arithmetic operators' },
    { t: 'p', text: "An **operator** is a symbol that does something with values. A piece of code that produces a value, such as `price * qty`, is called an **expression**." },
    { t: 'table', title: 'Arithmetic', head: ['Operator', 'Meaning', 'Example', 'Result'], rows: [
      ['`+` `-`', 'add, subtract', '`7 - 2`', '`5`'],
      ['`*` `/`', 'multiply, divide', '`7 / 2`', '`3.5`'],
      ['`%`', 'remainder', '`7 % 2`', '`1`'],
      ['`**`', 'power', '`2 ** 3`', '`8`']
    ] },
    { t: 'code', lang: 'js', title: 'Maths and shortcuts', code: `const price = 250;
const qty = 3;
console.log(price * qty);
console.log(2 + 3 * 4);
console.log((2 + 3) * 4);
console.log(10 % 2, 11 % 2);

let total = 100;
total += 50;      // same as total = total + 50
total -= 20;
total++;          // add 1
console.log(total);`, notes: [
      { line: 4, text: 'Multiplication happens before addition, as in school maths' },
      { line: 5, text: 'Brackets run first' },
      { line: 6, text: '% 2 gives 0 for even numbers and 1 for positive odd numbers' },
      { line: 9, text: '+= -= *= /= update a variable in place' },
      { line: 11, text: 'x++ adds one, x-- subtracts one' }
    ], output: '750\n14\n20\n0 1\n131' },

    { t: 'h', text: 'Comparisons give true or false' },
    { t: 'table', title: 'Comparison operators', head: ['Operator', 'Question', 'Example', 'Result'], rows: [
      ['`===`', 'same value and type?', '`5 === 5`', '`true`'],
      ['`!==`', 'different?', '`5 !== 3`', '`true`'],
      ['`>` `<`', 'bigger? smaller?', '`3 > 8`', '`false`'],
      ['`>=` `<=`', 'or equal?', '`18 >= 18`', '`true`']
    ] },
    { t: 'callout', kind: 'mistake', title: '=, == and ===', text: "`=` **assigns**. `===` **compares**. There is also `==`, which converts types before comparing and gives surprises. Use `===` and `!==`. The next part of the course explains why in detail." },
    { t: 'code', lang: 'js', title: 'Combining answers: && || !', code: `const age = 20;
const hasId = false;

console.log(age >= 18 && hasId);   // AND: both must be true
console.log(age >= 18 || hasId);   // OR: one is enough
console.log(!hasId);               // NOT: flips the answer`, notes: [
      { line: 4, text: '&& is true only when the left and the right are both true' },
      { line: 5, text: '|| is true when at least one side is true' },
      { line: 6, text: '! turns true into false and false into true' }
    ], output: 'false\ntrue\ntrue' },
    { t: 'table', title: 'Truth table', head: ['a', 'b', '`a && b`', '`a || b`'], rows: [
      ['true', 'true', 'true', 'true'],
      ['true', 'false', 'false', 'true'],
      ['false', 'true', 'false', 'true'],
      ['false', 'false', 'false', 'false']
    ] },
    { t: 'hand', text: '`&&` is a strict gatekeeper: ticket **and** ID, or you stay out. `||` is an easy one: cash **or** card will do. The everyday "or" often means "one but not both", but `||` is also happy when both are true.' },

    { t: 'h3', text: 'How an expression is worked out' },
    { t: 'p', text: 'JavaScript reduces an expression one operation at a time until a single value remains. Maths goes first, then comparisons, then `&&`, then `||`. Brackets override everything, and they cost nothing, so add them whenever a reader might hesitate.' },
    { t: 'steps', items: [{ title: 'Start', text: '`age >= 18 && marks + 5 > 60` with `age = 20`, `marks = 57`.' }, { title: 'Maths', text: '`age >= 18 && 62 > 60`' }, { title: 'Comparisons', text: '`true && true`' }, { title: 'Logic', text: '`true`' }] },
    { t: 'callout', kind: 'info', title: 'Short-circuiting', text: '`&&` stops as soon as the left side is false, and `||` stops as soon as the left side is true. The right side is then never run. That is why `user && user.name` is safe when there is no user.' },
    { t: 'h3', text: 'Comparing text and numbers' },
    { t: 'p', text: 'Strings are compared character by character, like words in a dictionary, using the character codes. That has two surprises: every capital letter comes before every small one, and digits inside strings are not compared as numbers.' },
    { t: 'code', lang: 'js', title: 'comparisons.js', code: `console.log('apple' < 'banana');
console.log('Zebra' < 'apple');
console.log('10' < '9');
console.log(Number('10') < Number('9'));
console.log('Asha'.toLowerCase() === 'ASHA'.toLowerCase());`, notes: [{ line: 2, text: 'Capital Z has a smaller code than small a.' }, { line: 3, text: 'The first characters decide: "1" comes before "9".' }, { line: 4, text: 'As numbers, 10 is not less than 9.' }, { line: 5, text: 'Lower both sides before comparing what a person typed.' }], output: `true
true
true
false
true` },
    { t: 'h', text: 'if, else if, else' },
    { t: 'p', text: "So far every line ran. A **condition** lets the program choose. The code between curly braces `{ }` is a **block**, and it runs only if the question in the brackets is true." },
    { t: 'code', lang: 'js', title: 'Grading marks', code: `const marks = 72;

if (marks >= 90) {
  console.log('Grade A');
} else if (marks >= 60) {
  console.log('Grade B');
} else {
  console.log('Keep practising');
}`, notes: [
      { line: 3, text: 'Checked first. 72 >= 90 is false, so this block is skipped' },
      { line: 5, text: 'Checked only because the first one failed. True here' },
      { line: 7, text: 'else is the fallback when nothing above matched' }
    ], output: 'Grade B' },
    { t: 'diagram', kind: 'flow', title: 'The first true condition wins', direction: 'col', steps: [
      { label: 'marks >= 90 ?', sub: 'yes: Grade A', tone: 'violet' },
      { label: 'marks >= 60 ?', sub: 'yes: Grade B', tone: 'cyan' },
      { label: 'else', sub: 'Keep practising', tone: 'amber' }
    ], edges: ['no', 'no'] },
    { t: 'hand', text: 'An `if / else if` chain is a queue of questions that stops at the first "yes". So order matters. If you ask "60 or more?" before "90 or more?", a score of 95 is caught by the first and never reaches Grade A.' },
    { t: 'callout', kind: 'tip', title: 'Truthy and falsy, in one line', text: "A condition does not have to be a boolean. `0`, `''`, `null`, `undefined` and `NaN` (the 'not a number' result of broken maths) count as false. Most other values count as true. The Values lecture gives the full list." },
    { t: 'quiz', q: 'With `marks = 95`, how many of the three messages above are printed?', options: ['One', 'Two', 'Three'], answer: 0, why: "Only the first matching branch of an if / else if / else chain runs. The rest are skipped, even though 95 is also >= 60." },

    { t: 'h3', text: 'A realistic decision' },
    { t: 'code', lang: 'js', title: 'delivery.js', code: `const cartTotal = 450;
const isMember = false;
const city = 'Pune';

let fee;
if (city !== 'Pune') {
  fee = 120;
} else if (isMember || cartTotal >= 500) {
  fee = 0;
} else {
  fee = 40;
}

console.log('Delivery fee:', fee);
console.log('To pay:', cartTotal + fee);`, notes: [{ line: 5, text: 'Declared outside the blocks so it can be used after them.' }, { line: 6, text: 'The strictest rule first: outside Pune always pays.' }, { line: 8, text: 'Either reason is enough for free delivery.' }], output: `Delivery fee: 40
To pay: 490` },
    { t: 'table', title: 'Tracing it with other inputs', head: ['city', 'isMember', 'cartTotal', 'Branch taken', 'fee'], rows: [['Pune', 'false', '450', 'else', '40'], ['Pune', 'false', '500', 'else if (total)', '0'], ['Pune', 'true', '90', 'else if (member)', '0'], ['Surat', 'true', '900', 'first if', '120']] },
    { t: 'h3', text: 'A default when a value is missing' },
    { t: 'p', text: '`??` means "use the right side only if the left side is `null` or `undefined`". It is the safe way to supply a default. `||` also supplies one, but it replaces **every** falsy value, including a perfectly good `0`.' },
    { t: 'code', lang: 'js', title: 'Two kinds of default', code: `const itemsInCart = 0;
let coupon;

console.log(itemsInCart || 'no data');
console.log(itemsInCart ?? 'no data');
console.log(coupon ?? 'none');`, notes: [{ line: 4, text: '0 is falsy, so || throws it away.' }, { line: 5, text: '0 is a real value, so ?? keeps it.' }, { line: 6, text: 'coupon is undefined, so the default is used.' }], output: `no data
0
none` },
    { t: 'diagram', kind: 'cells', title: 'Which values of marks reach which branch', rows: [{ label: 'marks', cells: ['0', '59', '60', '89', '90', '100'] }, { label: 'grade', cells: ['practise', 'practise', 'B', 'B', 'A', 'A'], highlight: [2, 4] }], caption: 'The highlighted cells are the boundaries, 60 and 90. Test exactly there.' },
    { t: 'h', text: 'Ternary and switch' },
    { t: 'p', text: "Two more ways to choose. The **ternary** `condition ? a : b` picks one of two values. A **switch** compares one value against a list of cases." },
    { t: 'code', lang: 'js', title: 'Two other shapes of choice', code: `const age = 16;
const ticket = age >= 18 ? 'adult' : 'child';
console.log(ticket);

const day = 'sun';
switch (day) {
  case 'sat':
  case 'sun':
    console.log('Weekend');
    break;
  case 'mon':
    console.log('Back to work');
    break;
  default:
    console.log('Weekday');
}`, notes: [
      { line: 2, text: 'Read as: is age >= 18? If yes "adult", otherwise "child"' },
      { line: 7, text: 'Two cases stacked together share the same code' },
      { line: 10, text: 'break leaves the switch. Without it, the next case also runs (fall-through)' },
      { line: 14, text: 'default runs when no case matches' }
    ], output: 'child\nWeekend' },
    { t: 'analogy', title: 'A road junction', text: "`if` is a junction with a signboard: one question, you take one road. `switch` is a lift panel: you press one floor number and go straight there." },
    { t: 'hand', text: "Test your conditions at the edges. If the rule is 'adults are 18 and above', try 17, 18 and 19. Most bugs live exactly on the boundary." },
    { t: 'quiz', q: 'What is `10 % 3`?', options: ['3', '1', '3.33'], answer: 1, why: "3 goes into 10 three times (9), leaving a remainder of 1." },
    { t: 'table', title: 'Symptom, cause, fix', head: ['What you see', 'Likely cause', 'Fix'], rows: [['The `if` block always runs', '`if (x = 5)` assigns instead of compares', 'use `===`'], ['`day === "sat" || "sun"` is always true', '`"sun"` on its own is truthy', '`day === "sat" || day === "sun"`'], ['`18 <= age <= 30` is true for 50', 'it compares `true <= 30`', '`age >= 18 && age <= 30`'], ['The block after `if` runs even when false', 'a semicolon right after the brackets', 'delete it'], ['Two switch cases run', 'missing `break`', 'add it']] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Write a program that takes `units` of electricity and prints the bill: first 100 units at 5 each, the rest at 8 each, and a 10% discount if the bill is under 300. Test 50, 100 and 150. It is correct when you get 225, 500 and 900.' },
    { t: 'qa', title: 'Check yourself', items: [
      { q: 'How do you test whether a number `n` is even?', a: '`n % 2 === 0`' },
      { q: 'What is the difference between `&&` and `||`?', a: '`&&` needs both sides true. `||` needs at least one.' },
      { q: 'Why does a `switch` case need `break`?', a: 'Without it, execution continues into the next case even if that case does not match.' }
    ] },
    { t: 'keypoints', items: [
      'Arithmetic: `+ - * / % **`; brackets first, then `**`, then `* / %`, then `+ -`.',
      'Compare with `===` and `!==`; they give booleans.',
      'Combine with `&&`, `||`, `!`.',
      '`if / else if / else` runs only the first matching block.',
      'Ternary picks a value; `switch` matches one value against cases.'
    ] }
  ]
},
{
  id: 'loops', title: 'Loops: Repeating Work', minutes: 19, part: 'Part 1 · Programming Basics',
  summary: 'for, while and for...of, traced step by step, with break, continue and the classic mistakes.',
  blocks: [
    { t: 'h', text: 'Why loops?' },
    { t: 'p', text: "Printing numbers 1 to 100 with 100 `console.log` lines would be silly. A **loop** repeats a block of code. Each single run of the block is called an **iteration**." },
    { t: 'analogy', title: 'Laps on a track', text: "You decide where to start (lap 1), when to keep going (while lap is 5 or less) and what changes after each lap (lap number goes up by one). Those three decisions are exactly what a `for` loop asks you for." },

    { t: 'h', text: 'The for loop' },
    { t: 'code', lang: 'js', title: 'Counting to three', code: `for (let i = 1; i <= 3; i++) {
  console.log('Lap', i);
}
console.log('Done');`, notes: [
      { line: 1, text: 'Three parts, split by semicolons: start; keep-going condition; step' },
      { line: 2, text: 'The body runs once per iteration' },
      { line: 4, text: 'Runs after the loop has finished' }
    ], output: 'Lap 1\nLap 2\nLap 3\nDone' },
    { t: 'diagram', kind: 'flow', title: 'Order of execution', direction: 'col', steps: [
      { label: 'start', sub: 'let i = 1 (once)', tone: 'violet' },
      { label: 'condition', sub: 'i <= 3 ? if false, stop', tone: 'amber' },
      { label: 'body', sub: 'console.log', tone: 'cyan' },
      { label: 'step', sub: 'i++, then check again', tone: 'green' }
    ] },
    { t: 'hand', text: 'The three parts of a `for` header do not run together. The start runs **once**. Then it goes round: check, body, step, check, body, step. The check happens **before** every lap, including the first, so a loop can run zero times.' },
    { t: 'table', title: 'Tracing the loop by hand', head: ['Iteration', 'i', 'i <= 3', 'Printed'], rows: [
      ['1', '1', 'true', 'Lap 1'],
      ['2', '2', 'true', 'Lap 2'],
      ['3', '3', 'true', 'Lap 3'],
      ['end', '4', 'false', 'loop stops']
    ] },
    { t: 'code', lang: 'js', title: 'The accumulator pattern', code: `let sum = 0;
for (let n = 1; n <= 5; n++) {
  sum += n;
}
console.log(sum);

for (let n = 10; n > 0; n -= 3) {
  console.log(n);
}`, notes: [
      { line: 1, text: 'Create the result BEFORE the loop, or it resets every iteration' },
      { line: 3, text: 'Add the current number to the running total' },
      { line: 7, text: 'Loops can count down, and in steps other than 1' }
    ], output: '15\n10\n7\n4\n1' },
    { t: 'quiz', q: 'How many times does `for (let i = 0; i < 5; i++)` run its body?', options: ['4', '5', '6'], answer: 1, why: "i takes the values 0, 1, 2, 3, 4: five values. When i is 5 the condition is false." },

    { t: 'h', text: 'while and do...while' },
    { t: 'p', text: "Use `while` when you do not know the number of rounds in advance, only the condition for continuing. `do...while` is the same, except the body runs once before the first check." },
    { t: 'code', lang: 'js', title: 'Repeat until something happens', code: `let balance = 1000;
let years = 0;
while (balance < 2000) {
  balance = balance * 1.5;
  years++;
}
console.log(years, balance);

let tries = 0;
do {
  tries++;
} while (tries < 0);
console.log(tries);`, notes: [
      { line: 3, text: 'Condition is checked before every iteration' },
      { line: 4, text: 'Something in the body must move us towards stopping' },
      { line: 12, text: 'Condition is false, yet the body already ran once' }
    ], output: '2 2250\n1' },
    { t: 'callout', kind: 'mistake', title: 'The infinite loop', text: "If the condition never becomes false (you forgot `i++`, or the step goes the wrong way) the loop never ends and the tab freezes. In a terminal, `Ctrl + C` stops it. In a browser, close the tab." },

    { t: 'h3', text: 'Walkthrough: a while loop over a queue' },
    { t: 'code', lang: 'js', title: 'Serve until the queue is empty', code: `const queue = ['Asha', 'Ravi', 'Meera'];
let served = 0;

while (queue.length > 0) {
  const person = queue.shift();
  served++;
  console.log(served + '. ' + person);
}
console.log('Left in queue:', queue.length);`, notes: [{ line: 1, text: 'A list of values in square brackets is an array. The next lecture but one covers it.' }, { line: 4, text: 'No counter needed: repeat while anyone is waiting.' }, { line: 5, text: 'shift() removes the first item and gives it to you. This is what moves us towards stopping.' }], output: `1. Asha
2. Ravi
3. Meera
Left in queue: 0` },
    { t: 'table', title: 'The state at each check', head: ['Check', 'queue.length', 'Condition', 'Printed'], rows: [['1', '3', 'true', '1. Asha'], ['2', '2', 'true', '2. Ravi'], ['3', '1', 'true', '3. Meera'], ['4', '0', 'false', 'loop ends']] },
    { t: 'h', text: 'break and continue' },
    { t: 'code', lang: 'js', title: 'Leaving early or skipping', code: `for (let i = 1; i <= 10; i++) {
  if (i === 2) continue;
  if (i === 5) break;
  console.log(i);
}`, notes: [
      { line: 2, text: 'continue: skip the rest of THIS iteration, go to the next' },
      { line: 3, text: 'break: leave the whole loop right now' }
    ], output: '1\n3\n4' },
    { t: 'hand', text: 'Picture a queue of people at a counter. `continue` means "skip this person, next please". `break` means "the counter is closed, everyone go". In a nested loop, `break` closes only the counter you are standing at, the inner one.' },

    { t: 'h3', text: 'Patterns built from a loop' },
    { t: 'table', title: 'Four jobs you will do again and again', head: ['Job', 'Start with', 'In each iteration'], rows: [['Add up', '`let sum = 0`', '`sum += value`'], ['Count matches', '`let count = 0`', '`if (...) count++`'], ['Find the biggest', '`let best = firstValue`', '`if (value > best) best = value`'], ['Search', '`let found = false`', '`if (...) { found = true; break; }`']] },
    { t: 'code', lang: 'js', title: 'Count and search together', code: `const word = 'banana';
let countA = 0;
let firstN = -1;

for (let i = 0; i < word.length; i++) {
  if (word[i] === 'a') countA++;
  if (word[i] === 'n' && firstN === -1) firstN = i;
}

console.log(countA, firstN);`, notes: [{ line: 3, text: '-1 is the usual signal for "not found yet".' }, { line: 5, text: 'Positions start at 0, so the condition is < length, not <=.' }, { line: 6, text: 'word[i] is the character at position i.' }], output: '3 2' },
    { t: 'diagram', kind: 'cells', title: 'banana, one position at a time', rows: [{ label: 'i', cells: ['0', '1', '2', '3', '4', '5'] }, { label: 'word[i]', cells: ['b', 'a', 'n', 'a', 'n', 'a'], highlight: [1, 3, 5] }, { label: 'countA', cells: ['0', '1', '1', '2', '2', '3'] }] },
    { t: 'h', text: 'for...of and nested loops' },
    { t: 'p', text: "`for...of` walks through the items of a collection one by one, with no counter to manage. A string is a collection of characters. You can also put a loop inside a loop: the inner one runs completely for every single round of the outer one." },
    { t: 'code', lang: 'js', title: 'Characters and a small grid', code: `for (const letter of 'JS!') {
  console.log(letter);
}

for (let row = 1; row <= 3; row++) {
  let line = '';
  for (let col = 1; col <= row; col++) {
    line += '*';
  }
  console.log(line);
}`, notes: [
      { line: 1, text: 'letter is a new const in each iteration' },
      { line: 6, text: 'A fresh empty string for every row' },
      { line: 7, text: 'Inner loop: its limit depends on the current row' }
    ], output: 'J\nS\n!\n*\n**\n***' },
    { t: 'table', title: 'Which loop?', head: ['Loop', 'Reach for it when'], rows: [
      ['`for`', 'you need a counter or know the number of rounds'],
      ['`for...of`', 'you want each item of a collection'],
      ['`while`', 'you repeat until a condition changes'],
      ['`do...while`', 'the body must run at least once']
    ] },
    { t: 'hand', text: "Off-by-one errors (`<` vs `<=`) are the most common loop bug. When in doubt, trace the first and last iteration on paper." },
    { t: 'quiz', q: 'What does `continue` do inside a loop?', options: ['Ends the loop', 'Skips to the next iteration', 'Restarts the loop from the beginning'], answer: 1, why: "`continue` abandons the current iteration only. `break` is the one that ends the loop." },
    { t: 'table', title: 'Symptom, cause, fix', head: ['What you see', 'Likely cause', 'Fix'], rows: [['Tab or terminal hangs', 'condition never becomes false', 'check the step moves towards the limit'], ['One item too many, prints `undefined`', '`<= length`', 'use `< length`'], ['Total is only the last value', '`let sum = 0` inside the loop', 'move it above'], ['Loop body never runs', 'condition false at the start, e.g. `i > 10` with `i = 0`', 'check the first test'], ['Loop runs once only', '`return` or `break` placed outside the `if`', 'move it inside']] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Print the multiplication table of 7 from 1 to 10, then print the sum of all even numbers from 1 to 100. It is correct when the last table line is `7 x 10 = 70` and the sum is 2550.' },
    { t: 'callout', kind: 'info', title: 'for...in is not for...of', text: '`for...of` gives you the **values** of a list or string. `for...in` gives the **names** (keys) of an object, as strings. Using `for...in` on an array gives `"0"`, `"1"`, `"2"`, which surprises many beginners. For lists, use `for...of`.' },
    { t: 'h3', text: 'Walkthrough: a loop inside a loop' },
    { t: 'code', lang: 'js', title: 'pairs.js', code: `for (let shirt of ['red', 'blue']) {
  for (let size of ['S', 'M', 'L']) {
    console.log(shirt, size);
  }
}`, notes: [{ line: 1, text: 'The outer loop picks one shirt.' }, { line: 2, text: 'The inner loop runs completely for that shirt before the outer one moves on.' }], output: `red S
red M
red L
blue S
blue M
blue L` },
    { t: 'diagram', kind: 'cells', title: 'The order of the six runs', rows: [{ label: 'run', cells: ['1', '2', '3', '4', '5', '6'] }, { label: 'outer', cells: ['red', 'red', 'red', 'blue', 'blue', 'blue'] }, { label: 'inner', cells: ['S', 'M', 'L', 'S', 'M', 'L'], highlight: [0, 3] }], caption: '2 outer times 3 inner = 6 runs. With 1000 and 1000 it is a million, which is why nested loops can be slow.' },
    { t: 'qa', title: 'Check yourself', items: [
      { q: 'What are the three parts of a `for` loop header?', a: 'Initialisation (runs once), condition (checked before each iteration), and step (runs after each iteration).' },
      { q: 'What causes an infinite loop?', a: 'A condition that never becomes false, usually because nothing in the loop changes the variable it tests.' },
      { q: '`while` vs `do...while`?', a: '`while` may run zero times. `do...while` always runs at least once.' }
    ] },
    { t: 'keypoints', items: [
      'A loop repeats a block; each round is an iteration.',
      '`for (start; condition; step)` for counting.',
      '`while` for repeating until something changes.',
      '`break` exits, `continue` skips one round.',
      '`for...of` gives each item of a collection.',
      'Trace by hand when the output surprises you.'
    ] }
  ]
},
{
  id: 'functions-basics', title: 'Functions: First Steps', minutes: 23, part: 'Part 1 · Programming Basics',
  summary: 'Name a block of code, pass values in, get a result out, and meet scope, arrow functions, callbacks and try/catch.',
  blocks: [
    { t: 'h', text: 'What is a function?' },
    { t: 'p', text: "A **function** is a named block of code that you can run whenever you like. You write it once (**declare** it) and run it many times (**call** it). `console.log` is a function somebody already wrote for you." },
    { t: 'analogy', title: 'A juicer', text: "You put fruit in (input), the machine does its fixed job, and juice comes out (output). You can use it again with different fruit without rebuilding the machine." },
    { t: 'code', lang: 'js', title: 'Declare once, call many times', code: `function greet(name) {
  console.log('Hello, ' + name);
}

greet('Meera');
greet('Sam');`, notes: [
      { line: 1, text: 'name is a parameter: a variable waiting to receive a value' },
      { line: 5, text: "'Meera' is the argument: the actual value passed in" }
    ], output: 'Hello, Meera\nHello, Sam' },

    { t: 'h', text: 'return: handing a result back' },
    { t: 'code', lang: 'js', title: 'return vs console.log', code: `function add(a, b) {
  return a + b;
}
function show(a, b) {
  console.log(a + b);
}

const x = add(2, 3);
console.log(x * 10);

const y = show(2, 3);
console.log(y);`, notes: [
      { line: 2, text: 'return sends the value back to the caller and ends the function' },
      { line: 8, text: 'The call add(2, 3) is replaced by its result, 5' },
      { line: 11, text: 'show prints 5 but returns nothing' },
      { line: 12, text: 'A function with no return gives back undefined' }
    ], output: '50\n5\nundefined' },
    { t: 'diagram', kind: 'seq', title: 'const x = add(2, 3)', actors: ['your code', 'add'], messages: [
      { from: 0, to: 1, text: 'a = 2, b = 3' },
      { from: 1, to: 0, text: 'return 5', dashed: true }
    ] },
    { t: 'hand', text: 'Writing `function add...` only saves the recipe. Nothing is cooked until you **call** it with brackets. And a call is replaced by what it returns: in `const x = add(2, 3)`, think of `add(2, 3)` turning into `5` right there on the line.' },
    { t: 'callout', kind: 'remember', title: 'Printing is not returning', text: "`console.log` shows a value to a human. `return` gives a value to your program so it can keep using it. Beginners mix these up more than anything else." },
    { t: 'quiz', q: 'What does a function without a `return` statement give back?', options: ['0', 'undefined', 'null', 'an error'], answer: 1, why: "JavaScript returns `undefined` automatically." },

    { t: 'h', text: 'Defaults and local variables' },
    { t: 'code', lang: 'js', title: 'Default values and scope', code: `const shop = 'Book Corner';

function bill(price, qty = 1) {
  const total = price * qty;
  return shop + ': ' + total;
}

console.log(bill(200));
console.log(bill(200, 3));
console.log(typeof total);`, notes: [
      { line: 3, text: 'qty = 1 is used only when no value is passed' },
      { line: 4, text: 'total exists only inside this function' },
      { line: 5, text: 'A function can read variables declared outside it' },
      { line: 10, text: 'Outside the function there is no total' }
    ], output: 'Book Corner: 200\nBook Corner: 600\nundefined' },
    { t: 'p', text: "Where a variable can be seen is called its **scope**. Inside can look out, outside cannot look in. A variable declared inside any `{ }` with `let` or `const` stays inside those braces." },

    { t: 'h', text: 'The call stack' },
    { t: 'p', text: "Functions can call other functions. JavaScript keeps track with the **call stack**: a pile where each call is placed on top, and removed when it returns. The top one is the one running." },
    { t: 'code', lang: 'js', title: 'One function calling another', code: `function square(n) {
  return n * n;
}
function sumOfSquares(a, b) {
  return square(a) + square(b);
}
console.log(sumOfSquares(3, 4));`, notes: [
      { line: 5, text: 'sumOfSquares waits here while square runs' }
    ], output: '25' },
    { t: 'diagram', kind: 'layers', title: 'The stack while square(3) is running', layers: [
      { label: 'square(3)', sub: 'running now', tone: 'pink' },
      { label: 'sumOfSquares(3, 4)', sub: 'waiting for square', tone: 'violet' },
      { label: 'main script', sub: 'waiting for sumOfSquares', tone: 'gray' }
    ] },

    { t: 'h3', text: 'Walkthrough: following one call' },
    { t: 'code', lang: 'js', title: 'Small functions, one job each', code: `function discount(price) {
  if (price >= 1000) return price * 0.1;
  return 0;
}

function finalPrice(price, tax = 0.18) {
  const afterDiscount = price - discount(price);
  return afterDiscount + afterDiscount * tax;
}

console.log(finalPrice(2000));
console.log(finalPrice(500, 0.05));`, notes: [{ line: 2, text: 'An early return: the function ends here and the next line is skipped.' }, { line: 7, text: 'The call to discount is worked out first, then subtracted.' }, { line: 12, text: 'The second argument replaces the default tax.' }], output: `2124
525` },
    { t: 'diagram', kind: 'seq', title: 'finalPrice(2000)', actors: ['main script', 'finalPrice', 'discount'], messages: [{ from: 0, to: 1, text: 'price = 2000, tax = 0.18' }, { from: 1, to: 2, text: 'price = 2000' }, { from: 2, to: 1, text: 'return 200', dashed: true }, { from: 1, to: 1, text: '1800 + 1800 * 0.18' }, { from: 1, to: 0, text: 'return 2124', dashed: true }] },
    { t: 'h3', text: 'Three ways to write the same function' },
    { t: 'code', lang: 'js', title: 'Pick one style per job', code: `function addA(a, b) {
  return a + b;
}

const addB = function (a, b) {
  return a + b;
};

const addC = (a, b) => a + b;

console.log(addA(1, 2), addB(1, 2), addC(1, 2));`, notes: [{ line: 1, text: 'Declaration. It can be called even from lines above it.' }, { line: 5, text: 'Expression: a function stored in a variable. Usable only after this line.' }, { line: 9, text: 'Arrow: the shortest, common for callbacks.' }], output: '3 3 3' },
    { t: 'h3', text: 'Passing information in, not reaching out' },
    { t: 'code', lang: 'js', title: 'Predictable and surprising', code: `let total = 0;
function addToTotal(price) {
  total = total + price;
}

function add(sum, price) {
  return sum + price;
}

addToTotal(10);
addToTotal(10);
console.log(total, add(0, 10), add(0, 10));`, notes: [{ line: 3, text: 'This changes a variable outside the function. Calling it twice has a different effect each time.' }, { line: 7, text: 'The same inputs always give the same answer. Easier to test and to trust.' }], output: '20 10 10' },
    { t: 'h', text: 'Arrow functions and callbacks' },
    { t: 'p', text: "A function is also a **value**: you can store it in a variable or pass it to another function. The **arrow** syntax is a short way to write one. A function you hand to someone else to call is a **callback**." },
    { t: 'code', lang: 'js', title: 'Short syntax, and passing functions around', code: `const double = (n) => n * 2;
const shout = (word) => {
  const loud = word.toUpperCase();
  return loud + '!';
};

function applyTwice(action, value) {
  return action(action(value));
}

console.log(double(4), shout('hi'));
console.log(applyTwice(double, 5));

setTimeout(() => console.log('one second later'), 1000);
console.log('this prints first');`, notes: [
      { line: 1, text: 'One expression, no braces: its value is returned automatically' },
      { line: 2, text: 'With braces you must write return yourself' },
      { line: 12, text: 'double is passed WITHOUT (): we hand over the function, not its result' },
      { line: 14, text: 'setTimeout calls your function after a delay in milliseconds (1000 = 1 second)' },
      { line: 15, text: 'JavaScript does not stop and wait for the timer' }
    ], output: '8 HI!\n20\nthis prints first\none second later' },
    { t: 'hand', text: '`double` and `double()` are very different. Without brackets you hand over the function itself, like giving someone your phone number. With brackets you make the call right now. A **callback** is a number you hand over so the other side can ring you later.' },

    { t: 'h3', text: 'A function that calls itself' },
    { t: 'p', text: 'A function may call itself. This is **recursion**. It needs a **base case**, a situation where it returns without calling again, or the calls pile up until the stack is full.' },
    { t: 'code', lang: 'js', title: 'countdown.js', code: `function countdown(n) {
  if (n === 0) {
    console.log('Go');
    return;
  }
  console.log(n);
  countdown(n - 1);
}

countdown(3);`, notes: [{ line: 2, text: 'The base case. Without it the function never stops.' }, { line: 7, text: 'Each call gets a smaller number, so it moves towards the base case.' }], output: `3
2
1
Go` },
    { t: 'diagram', kind: 'layers', title: 'The call stack when n reaches 0', layers: [{ label: 'countdown(0)', sub: 'prints Go and returns', tone: 'pink' }, { label: 'countdown(1)', sub: 'waiting', tone: 'violet' }, { label: 'countdown(2)', sub: 'waiting', tone: 'violet' }, { label: 'countdown(3)', sub: 'waiting', tone: 'violet' }, { label: 'main script', sub: 'gray' }] },
    { t: 'h', text: 'When something goes wrong: throw and try/catch' },
    { t: 'p', text: "An error normally stops the program. You can raise one yourself with `throw`, and handle it with `try / catch`: if anything inside `try` fails, JavaScript jumps to `catch`." },
    { t: 'code', lang: 'js', title: 'Failing on purpose, recovering calmly', code: `function divide(a, b) {
  if (b === 0) {
    throw new Error('Cannot divide by zero');
  }
  return a / b;
}

try {
  console.log(divide(10, 2));
  console.log(divide(1, 0));
  console.log('never reached');
} catch (error) {
  console.log('Problem:', error.message);
}`, notes: [
      { line: 3, text: 'new Error(...) creates an error object; throw raises it' },
      { line: 8, text: 'Code that might fail goes inside try' },
      { line: 12, text: 'error holds what was thrown; .message is its text' }
    ], output: '5\nProblem: Cannot divide by zero' },
    { t: 'table', title: 'Words to keep straight', head: ['Word', 'Meaning'], rows: [
      ['parameter', 'name in the function definition'],
      ['argument', 'value passed in the call'],
      ['return value', 'what the call gives back'],
      ['callback', 'function passed to another function']
    ] },
    { t: 'hand', text: "A good function does one job and has a name that says which: `getDiscount`, `isAdult`, `formatDate`. If you need 'and' in the name, consider two functions." },
    { t: 'quiz', q: 'Given `const sq = n => { n * n };`, what is `sq(3)`?', options: ['9', 'undefined', '3'], answer: 1, why: "With curly braces you need `return`. Without it the arrow function returns undefined." },
    { t: 'table', title: 'Symptom, cause, fix', head: ['What you see', 'Likely cause', 'Fix'], rows: [['Result is `undefined`', 'no `return`', 'return the value'], ['Result is `NaN`', 'an argument was not passed', 'pass it, or give a default'], ['The function body prints in the console as text', 'you wrote `console.log(add)`', 'call it: `add(2, 3)`'], ['`x is not a function`', 'the name holds a value, not a function', 'check what is stored in it'], ['Code after `return` never runs', '`return` ends the function', 'move the code above it'], ['`return` on its own line gives `undefined`', 'JavaScript inserts `;` after it', 'start the value on the same line']] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Write `isEven(n)`, `max(a, b)` and `countVowels(text)`. Each must **return**, not print. It is correct when `console.log(isEven(10), max(3, 9), countVowels("banana"))` prints `true 9 3`.' },
    { t: 'qa', title: 'Check yourself', items: [
      { q: 'What is the difference between a parameter and an argument?', a: 'The parameter is the variable name in the definition. The argument is the value you pass when calling.' },
      { q: 'Why use functions?', a: 'To avoid repeating code, to give a piece of logic a name, and to test it on its own.' },
      { q: 'What is a callback?', a: 'A function passed into another function so that it can be called later, such as the one given to `setTimeout`.' }
    ] },
    { t: 'keypoints', items: [
      'Declare once, call many times.',
      'Parameters receive arguments; `return` sends back a result.',
      'Variables inside a function are not visible outside.',
      'The call stack tracks which function is running.',
      'Arrow functions are a shorter syntax; functions can be passed as callbacks.',
      '`throw` raises an error, `try / catch` handles it.'
    ] }
  ]
},
{
  id: 'arrays-objects-basics', title: 'Arrays & Objects: First Steps', minutes: 25, part: 'Part 1 · Programming Basics',
  summary: 'Lists and records: indexes, properties, looping, map and filter, copying by reference, destructuring, spread and JSON.',
  blocks: [
    { t: 'h', text: 'Arrays: an ordered list' },
    { t: 'p', text: "An **array** holds many values in order, inside square brackets. Each item has a position called an **index**, and counting starts at **0**." },
    { t: 'diagram', kind: 'cells', title: "const fruits = ['apple', 'mango', 'kiwi']", rows: [
      { label: 'item', cells: ['apple', 'mango', 'kiwi'] },
      { label: 'index', cells: [0, 1, 2] }
    ], caption: 'length is 3, but the last index is 2 (length - 1).' },
    { t: 'hand', text: 'Read the index as "how many steps from the start". The first item is zero steps away, so it is `[0]`. That is also why the last item of a 3-item list is `[2]`, always `length - 1`.' },
    { t: 'code', lang: 'js', title: 'Read, change, add, remove', code: `const fruits = ['apple', 'mango', 'kiwi'];

console.log(fruits[0], fruits.length);
console.log(fruits[fruits.length - 1]);
console.log(fruits[10]);

fruits[1] = 'banana';
fruits.push('grapes');            // add at the end
const last = fruits.pop();        // remove from the end
console.log(fruits, last);
console.log(fruits.includes('kiwi'), fruits.indexOf('kiwi'));

for (const fruit of fruits) {
  console.log(fruit);
}`, notes: [
      { line: 3, text: 'Square brackets with an index read one item' },
      { line: 5, text: 'No item there: you get undefined, not an error' },
      { line: 8, text: 'push and pop are methods: functions that belong to the array' },
      { line: 11, text: 'includes answers yes/no; indexOf gives the position, or -1' },
      { line: 13, text: 'for...of visits every item in order' }
    ], output: "apple 3\nkiwi\nundefined\n[ 'apple', 'banana', 'kiwi' ] grapes\ntrue 2\napple\nbanana\nkiwi" },

    { t: 'analogy', title: 'In real life', text: 'An array is a row of numbered lockers: you ask for locker 2. An object is a form with labelled fields: you ask for "name" or "city". Real data is often a drawer full of such forms, which is an array of objects.' },
    { t: 'h', text: 'Objects: named values' },
    { t: 'p', text: "An **object** groups related values under names. Each name is a **key**, and a key with its value is a **property**. Use an array for 'many of the same thing' and an object for 'facts about one thing'." },
    { t: 'code', lang: 'js', title: 'Properties and methods', code: `const student = {
  name: 'Ravi',
  marks: 81,
  hello() {
    return 'I am ' + this.name;
  }
};

console.log(student.name, student['marks']);
student.marks = 90;
student.city = 'Surat';
console.log(student.marks, student.city, student.age);
console.log(student.hello());
console.log(Object.keys(student));`, notes: [
      { line: 4, text: 'A function stored in an object is called a method' },
      { line: 5, text: 'this means "the object the method was called on", here student' },
      { line: 9, text: 'Dot for known names; brackets when the name is in a string or variable' },
      { line: 11, text: 'Assigning to a new key adds a property' },
      { line: 14, text: 'Object.keys gives all the key names as an array' }
    ], output: "Ravi 81\n90 Surat undefined\nI am Ravi\n[ 'name', 'marks', 'hello', 'city' ]" },
    { t: 'quiz', q: "For `const a = ['x', 'y', 'z'];` what is `a[3]`?", options: ["'z'", 'undefined', 'an error'], answer: 1, why: "Indexes are 0, 1, 2. There is nothing at index 3, so you get undefined." },

    { t: 'h', text: 'Lists of objects: forEach, map, filter, find' },
    { t: 'p', text: "Real data is usually an array of objects. Arrays have methods that take a callback and run it once per item, so you can describe *what* you want instead of managing a counter." },
    { t: 'code', lang: 'js', title: 'Working through a cart', code: `const cart = [
  { item: 'Pen', price: 10 },
  { item: 'Bag', price: 500 },
  { item: 'Book', price: 200 }
];

cart.forEach((p) => console.log(p.item));

const names = cart.map((p) => p.item);
const costly = cart.filter((p) => p.price > 100);
const bag = cart.find((p) => p.item === 'Bag');
const total = cart.reduce((sum, p) => sum + p.price, 0);

console.log(names);
console.log(costly.length, bag.price, total);`, notes: [
      { line: 7, text: 'forEach: do something with each item' },
      { line: 9, text: 'map: build a new array, one result per item' },
      { line: 10, text: 'filter: keep the items where the callback says true' },
      { line: 11, text: 'find: the first matching item' },
      { line: 12, text: 'reduce: carry a running result (sum starts at 0)' }
    ], output: "Pen\nBag\nBook\n[ 'Pen', 'Bag', 'Book' ]\n2 500 710" },

    { t: 'h3', text: 'Walkthrough: what filter then map do' },
    { t: 'code', lang: 'js', title: 'Two steps, two new arrays', code: `const students = [
  { name: 'Ira', marks: 82 },
  { name: 'Dev', marks: 35 },
  { name: 'Sam', marks: 64 },
];

const passed = students.filter((s) => s.marks >= 40);
const names = passed.map((s) => s.name);

console.log(names.join(', '));
console.log(students.length, passed.length);`, notes: [{ line: 7, text: 'The callback runs once per student. true keeps it, false drops it.' }, { line: 8, text: 'map turns each object into just its name.' }, { line: 11, text: 'The original array is untouched.' }], output: `Ira, Sam
3 2` },
    { t: 'diagram', kind: 'flow', title: 'The data at each step', steps: [{ label: 'students', sub: 'Ira, Dev, Sam', tone: 'gray' }, { label: 'filter', sub: 'Ira, Sam', tone: 'violet' }, { label: 'map', sub: '"Ira", "Sam"', tone: 'cyan' }, { label: 'join', sub: '"Ira, Sam"', tone: 'green' }] },
    { t: 'h3', text: 'More methods you will meet' },
    { t: 'code', lang: 'js', title: 'slice, splice, sort and friends', code: `const nums = [40, 5, 100, 12];

console.log(nums.slice(1, 3));
console.log(nums.some((n) => n > 50), nums.every((n) => n > 50));
console.log([...nums].sort((a, b) => a - b));
console.log(nums);

nums.splice(1, 2);
console.log(nums);`, notes: [{ line: 3, text: 'A copy from index 1 up to, but not including, 3.' }, { line: 4, text: 'some: is at least one? every: are all?' }, { line: 5, text: 'sort changes the array it is called on, so copy first. The callback puts smaller numbers first.' }, { line: 8, text: 'splice removes 2 items starting at index 1, from the original.' }], output: `[ 5, 100 ]
true false
[ 5, 12, 40, 100 ]
[ 40, 5, 100, 12 ]
[ 40, 12 ]` },
    { t: 'h3', text: 'Looping over an object' },
    { t: 'code', lang: 'js', title: 'Keys and values together', code: `const stock = { pen: 12, bag: 0, book: 4 };

for (const [item, count] of Object.entries(stock)) {
  console.log(item, count > 0 ? count : 'sold out');
}`, notes: [{ line: 3, text: 'Object.entries turns the object into [key, value] pairs, unpacked into two names.' }], output: `pen 12
bag sold out
book 4` },
    { t: 'h', text: 'Copying: values and references' },
    { t: 'p', text: "Numbers, strings and booleans are copied when you assign them. Arrays and objects are not: the variable holds a **reference**, a pointer to the one object in memory." },
    { t: 'code', lang: 'js', title: 'Two names, one object', code: `let a = 5;
let b = a;
b = 10;
console.log(a, b);

const first = { likes: 1 };
const second = first;
second.likes = 99;
console.log(first.likes);

const copy = { ...first };
copy.likes = 0;
console.log(first.likes, copy.likes);
console.log({ x: 1 } === { x: 1 });`, notes: [
      { line: 2, text: 'b gets its own copy of the number' },
      { line: 7, text: 'second points at the SAME object as first' },
      { line: 11, text: '{ ...first } makes a new object with the same properties' },
      { line: 14, text: 'Two separate objects are never ===, even if they look alike' }
    ], output: '5 10\n99\n99 0\nfalse' },
    { t: 'diagram', kind: 'graph', title: 'After second = first, and copy = { ...first }', nodes: [
      { id: 'f', label: 'first', x: 12, y: 20, tone: 'violet' },
      { id: 's', label: 'second', x: 12, y: 50, tone: 'violet' },
      { id: 'c', label: 'copy', x: 12, y: 85, tone: 'violet' },
      { id: 'o1', label: '{ likes: 99 }', x: 80, y: 35, tone: 'green' },
      { id: 'o2', label: '{ likes: 0 }', x: 80, y: 85, tone: 'cyan' }
    ], edges: [
      { from: 'f', to: 'o1', directed: true },
      { from: 's', to: 'o1', directed: true },
      { from: 'c', to: 'o2', directed: true }
    ] },
    { t: 'hand', text: 'The variable does not hold the object. It holds the **address** of it. `second = first` copies the address, so you now have two slips of paper pointing to one house. Paint the house and both slips lead to the new colour. `{ ...first }` builds a second house, though anything nested inside is still shared.' },

    { t: 'h', text: 'Destructuring and spread' },
    { t: 'code', lang: 'js', title: 'Unpacking and combining', code: `const user = { name: 'Tara', age: 22, city: 'Agra' };
const { name, age } = user;

const point = [4, 7];
const [px, py] = point;

const more = [...point, 9];
const older = { ...user, age: 23 };
console.log(name, age, px, py);
console.log(more, older.age, user.age);`, notes: [
      { line: 2, text: 'Destructuring: pull properties into variables with the same names' },
      { line: 5, text: 'For arrays, position decides which variable gets what' },
      { line: 7, text: 'Spread (...) pours the items of one array into another' },
      { line: 8, text: 'Copy the object, then override one property' }
    ], output: 'Tara 22 4 7\n[ 4, 7, 9 ] 23 22' },

    { t: 'h3', text: 'Reaching into nested data' },
    { t: 'p', text: 'Data from a server is usually arrays and objects inside one another. Read it one step at a time. `?.` means "continue only if there is something here", so a missing part gives `undefined` instead of an error.' },
    { t: 'code', lang: 'js', title: 'nested.js', code: `const order = {
  customer: { name: 'Ira', address: null },
  lines: [{ item: 'Pen', qty: 3 }],
};

console.log(order.lines[0].item);
console.log(order.customer.address?.city);
console.log(order.lines[1]?.item ?? 'no second item');`, notes: [{ line: 6, text: 'Object, then array position 0, then its property.' }, { line: 7, text: 'address is null, so reading stops there safely.' }, { line: 8, text: '?? supplies a fallback for the missing value.' }], output: `Pen
undefined
no second item` },
    { t: 'diagram', kind: 'tree', title: 'The shape of order', root: { label: 'order', children: [{ label: 'customer', children: [{ label: 'name' }, { label: 'address: null' }] }, { label: 'lines [ ]', children: [{ label: '[0]', children: [{ label: 'item' }, { label: 'qty' }] }] }] } },
    { t: 'h', text: 'JSON: objects as text' },
    { t: 'p', text: "To send data over the internet or save it, you turn it into text. **JSON** is a text format that looks like JavaScript objects, with double quotes around keys. `JSON.stringify` makes the text; `JSON.parse` turns it back." },
    { t: 'code', lang: 'js', title: 'To text and back', code: `const order = { id: 7, items: ['tea'], paid: true };
const text = JSON.stringify(order);
console.log(text);
console.log(typeof text);

const back = JSON.parse(text);
console.log(back.items[0]);`, notes: [
      { line: 2, text: 'Object to string' },
      { line: 6, text: 'String to object. Invalid text throws a SyntaxError' }
    ], output: '{"id":7,"items":["tea"],"paid":true}\nstring\ntea' },
    { t: 'table', title: 'Array or object?', head: ['', 'Array', 'Object'], rows: [
      ['Written as', '`[ ]`', '`{ }`'],
      ['Reach items by', 'index: `a[0]`', 'key: `o.name`'],
      ['Good for', 'lists in order', 'one record'],
      ['Count', '`a.length`', '`Object.keys(o).length`']
    ] },
    { t: 'hand', text: "`const` on an array or object only stops you from pointing the name somewhere else. You can still push items and change properties." },
    { t: 'quiz', q: 'Which method returns a new array of the same length?', options: ['filter', 'map', 'find', 'forEach'], answer: 1, why: "map produces exactly one result per item. filter may return fewer, find returns one item, forEach returns undefined." },
    { t: 'table', title: 'Array methods from this lecture', head: ['Method', 'Gives back', 'Changes the original?'], rows: [['`push(x)`', 'the new length', 'yes'], ['`pop()`', 'the removed item', 'yes'], ['`includes(x)`', 'true or false', 'no'], ['`indexOf(x)`', 'position or -1', 'no'], ['`map(fn)`', 'new array, same length', 'no'], ['`filter(fn)`', 'new array, maybe shorter', 'no'], ['`find(fn)`', 'first match or `undefined`', 'no'], ['`join(text)`', 'one string', 'no']] },
    { t: 'table', title: 'Symptom, cause, fix', head: ['What you see', 'Likely cause', 'Fix'], rows: [['`Cannot read properties of undefined`', 'reading past the end, or `find` found nothing', 'check before using'], ['`map` gives `[undefined, ...]`', 'braces in the arrow without `return`', 'add `return` or drop the braces'], ['The original changed unexpectedly', 'two names for one object', 'copy with `[...a]` or `{ ...o }`'], ['`[object Object]` on screen', 'an object glued into a string', 'use a property, or `JSON.stringify`']] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Make an array of three products with `name`, `price` and `inStock`. Print the names of those in stock, the total price of all, and the first product over 100. It is correct when your hand calculation matches and `products.length` is still 3.' },
    { t: 'qa', title: 'Check yourself', items: [
      { q: 'What is the index of the first array item?', a: '0.' },
      { q: 'Why did changing `second.likes` change `first.likes`?', a: 'Both variables hold a reference to the same object. Assignment copies the reference, not the object.' },
      { q: 'What is JSON used for?', a: 'Representing data as text so that it can be stored or sent between programs, for example between a browser and a server.' }
    ] },
    { t: 'keypoints', items: [
      'Arrays are ordered lists indexed from 0; objects are named properties.',
      '`push`, `pop`, `includes`, `length`; loop with `for...of`.',
      '`map`, `filter`, `find`, `reduce` take a callback.',
      'Objects and arrays are shared by reference; spread makes a one-level copy.',
      'Destructuring unpacks; spread combines.',
      '`JSON.stringify` and `JSON.parse` convert between objects and text.'
    ] }
  ]
},
{
  id: 'values-types-coercion', title: 'Values, Types & Coercion', minutes: 23, part: 'Part 2 · Core Language',
  summary: 'var/let/const, the 8 types, why 0.1 + 0.2 is weird, and how == and + really decide what to do.',
  blocks: [
    { t: 'h', text: 'Declaring things: var, let, const' },
    { t: 'p', text: "Part 1 taught you to use `let` and `const`. Now we look under the hood. There is a third, older keyword, `var`, that you must still be able to *read* because old code and interviewers love it. The difference is not style. It is **scope**, **re-assignment** and **when you are allowed to touch the variable**." },
    { t: 'table', title: 'var vs let vs const', head: ['', '`var`', '`let`', '`const`'], rows: [
      ['Scope', 'function', 'block `{ }`', 'block `{ }`'],
      ['Re-assign', 'yes', 'yes', '**no**'],
      ['Re-declare in same scope', 'yes (silently!)', 'SyntaxError', 'SyntaxError'],
      ['Hoisted', 'yes, initialised to `undefined`', 'yes, but in the TDZ', 'yes, but in the TDZ'],
      ['Becomes `window` property', 'yes (top-level, scripts)', 'no', 'no'],
      ['Use today?', 'avoid', 'when value changes', '**default choice**']
    ] },
    { t: 'table', title: 'Words used in that table', head: ['Word', 'Plain meaning'], rows: [
      ['block', 'the code between `{ }`, for example the body of an `if` or a loop'],
      ['re-declare', 'write `let x` again for a name that already exists'],
      ['hoisted', 'JS knows about the name before reaching its line (next lecture)'],
      ['TDZ', '"temporal dead zone": the name is known but using it is still an error'],
      ['`window`', 'the global object of a browser page, shared by all scripts'],
      ['strict mode', "a safer mode (`'use strict'`, and automatic in modules and classes) that turns silent mistakes into errors"],
      ['mutate', 'change an object in place instead of making a new one']
    ] },
    { t: 'code', lang: 'js', title: 'const is not frozen', code: `const course = { title: 'JS Deep Dive', lessons: 10 };
course.lessons = 11;          // allowed: we mutate the object
console.log(course.lessons);

// course = { title: 'New' }; // TypeError: Assignment to constant variable

const frozen = Object.freeze({ a: 1 });
frozen.a = 99;                // silently ignored (TypeError in strict mode)
console.log(frozen.a);`, notes: [
      { line: 2, text: 'const locks the BINDING (the name), not the value inside the object' },
      { line: 5, text: 'Pointing the name at a new object is what const forbids' },
      { line: 7, text: 'Object.freeze makes the object itself read-only (shallow only)' }
    ], output: '11\n1' },
    { t: 'hand', text: "Rule of thumb: start with const. Change to let only when the compiler (you) complains. Never write var in new code. And the interview question 'does const make an object immutable?' has exactly one answer: NO." },

    { t: 'h', text: 'The 8 types' },
    { t: 'p', text: "JavaScript values are either **primitives** (single, simple values) or **objects** (containers). There are seven primitive types and one object type. Primitives are **immutable** (the value itself can never be altered) and are compared by value. Objects are compared by reference (are they the *same* object in memory?)." },
    { t: 'table', title: 'Type cheat-sheet', head: ['Type', 'Example', '`typeof`', 'Notes'], rows: [
      ['string', "`'hi'`, `\"hi\"`", "`'string'`", 'text, immutable (stored as UTF-16 units)'],
      ['number', '`42`, `3.14`, `NaN`, `Infinity`', "`'number'`", '64-bit float for ints AND decimals'],
      ['bigint', '`9007199254740993n`', "`'bigint'`", 'Arbitrary-size integers, cannot mix with number'],
      ['boolean', '`true`, `false`', "`'boolean'`", ''],
      ['undefined', '`undefined`', "`'undefined'`", 'Variable declared but no value yet'],
      ['null', '`null`', "`'object'` (!)", 'Intentional "no value". typeof bug since 1995'],
      ['symbol', '`Symbol("id")`', "`'symbol'`", 'A one-of-a-kind value, used as a special property name'],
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
const winner = null;
console.log(winner === null);         // true  (check null explicitly)`, notes: [
      { line: 4, text: 'null is a primitive, but typeof says object. Check with === null' },
      { line: 7, text: 'NaN means "Not a Number" yet its type is number' },
      { line: 9, text: 'typeof cannot tell arrays from objects, use Array.isArray' }
    ] },
    { t: 'callout', kind: 'interview', title: 'null vs undefined', text: "`undefined` = JS itself says 'nothing assigned yet' (missing arg, missing property, no return). `null` = *you* say 'intentionally empty'. `null == undefined` is true, `null === undefined` is false." },

    { t: 'h', text: 'Numbers: why 0.1 + 0.2 is not 0.3' },
    { t: 'p', text: "Every JS number is stored in 64 bits as a binary fraction (the standard is called IEEE-754, and the format a *double* or *floating-point* number). Some decimals, like 0.1, cannot be stored exactly in binary, the same way 1/3 cannot be written exactly in decimal. Python, Java and C++ show the same thing. It is not a JS bug." },
    { t: 'hand', text: 'You already know this problem from ordinary maths: one third written as 0.333... never ends, so you cut it off and lose a tiny bit. In binary, 0.1 and 0.2 are the never-ending ones. The stored values are very slightly off, and the sum shows it. For money, count in the smallest unit as whole numbers.' },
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
    { t: 'quiz', q: 'What does `typeof null` return?', options: ["'null'", "'object'", "'undefined'", "'number'"], answer: 1, why: "It is a bug from the very first version of JavaScript that can never be fixed without breaking existing websites. Check null with `=== null`." },

    { t: 'h3', text: 'Where values live' },
    { t: 'diagram', kind: 'cells', title: 'let a = 5; let b = a; b = 6;  and then the same with an object', rows: [{ label: 'a', cells: ['5'] }, { label: 'b', cells: ['6'], highlight: [0] }, { label: 'x', cells: ['points to object #1'] }, { label: 'y = x', cells: ['points to object #1'], highlight: [0] }], caption: 'A primitive is copied. For an object, only the reference (the arrow to it) is copied, so a change through y is visible through x.' },
    { t: 'h', text: 'Truthy, falsy and the logical operators' },
    { t: 'p', text: "In an `if`, `&&`, `||`, `!` or ternary, JS converts the value to a boolean. Only a short list converts to `false`. Memorise it, everything else is truthy." },
    { t: 'cards', items: [
      { title: 'The 8 falsy values', text: '`false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, `NaN`' },
      { title: 'Surprising truthy', text: '`"0"`, `"false"`, `[]`, `{}`, `function(){}`, `new Boolean(false)` are all truthy' }
    ] },
    { t: 'p', text: "One thing surprises everyone: `&&` and `||` do not have to give `true` or `false`. They give back **one of the two values**. `a || b` returns `a` if it is truthy, otherwise `b`. `a && b` returns `a` if it is falsy, otherwise `b`. The right side is not even evaluated when the left already decides (**short-circuiting**). Two newer operators help with missing values: `??` (use the right side only if the left is `null` or `undefined`) and `?.` (read a property only if there is something to read it from)." },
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
      { title: 'Objects become primitives first', text: "JS asks the object for a simple value using its built-in `valueOf()` and `toString()` methods. `[1,2]` becomes `'1,2'`, `{}` becomes `'[object Object]'`." },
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
    { t: 'analogy', title: 'In real life', text: 'Types are like the units on a measurement. "5" on a door, 5 kilograms and a "yes" are different kinds of thing. Coercion is a helpful assistant who silently converts units before adding. Sometimes that helps, sometimes it mails you 52 kilograms instead of 7.' },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Predict, then run in the console: `"3" * "4"`, `"3" + 4 + 5`, `3 + 4 + "5"`, `Boolean("false")`, `0 ?? 9`, `0 || 9`. Correct answers are `12`, `"345"`, `"75"`, `true`, `0`, `9`. For each one you missed, name the rule from this lecture that explains it.' },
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
  id: 'functions-scope-hoisting', title: 'Functions, Scope & Hoisting', minutes: 23, part: 'Part 2 · Core Language',
  summary: 'Declarations vs expressions vs arrows, the scope chain, hoisting and the temporal dead zone explained properly.',
  blocks: [
    { t: 'h', text: 'Functions are values' },
    { t: 'p', text: "You can already declare and call functions. The deeper truth: in JavaScript a function is just an object that happens to be callable. You can store it in a variable, pass it as an argument, return it from another function and attach properties to it. This is what people mean by **first-class functions**, and it is the foundation for callbacks, closures, `map/filter` and every framework you will ever use." },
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

    { t: 'callout', kind: 'info', title: 'Words from later lectures', text: "`this` and `new` get their own lecture (*this, call, apply & bind*), and `prototype` is explained in *Objects, Prototypes & Classes*. For now just remember that arrows and regular functions differ there. `arguments` is an old built-in, list-like object holding everything passed to a function." },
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
    { t: 'p', text: "**Scope** decides which parts of the code can access a variable. JS uses **lexical (static) scoping**: scope is fixed by where you *write* the code, not by where you call it from. There are four levels: **global** (visible everywhere), **module** (one file that uses `import` / `export`, covered with arrays and modules), **function** and **block**." },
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
    { t: 'hand', text: 'Scope is one-way glass in nested rooms. From an inner room you can see out into every room around you. From outside you cannot see in. And what you can see depends on where the function was **written**, not on who calls it.' },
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
    { t: 'hand', text: "Variable shadowing: if you declare a variable with the same name in an inner scope, it 'shadows' the outer one. Legal, but confusing. Linters warn about it." },

    { t: 'h', text: 'Hoisting, demystified' },
    { t: 'p', text: "Before running any code, the engine does a creation pass: it scans the scope and registers every declaration. People describe this as 'code moves to the top', but nothing moves. The names are simply **known before execution starts**. What differs is what value they hold at that moment." },
    { t: 'hand', text: 'Nothing in your file physically moves up. The engine reads the scope once to note down the names, then runs it. So it knows the name exists early. The question is only what it holds at that moment: a whole function, `undefined` (for `var`), or "do not touch yet" (for `let` and `const`).' },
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
    { t: 'analogy', title: "TDZ = reserved table", text: "A restaurant reserves a table in your name (the declaration is hoisted), but you haven't arrived yet. Until you walk in (the line `let price = 99` runs), nobody can sit at that table. Trying to sit down early = ReferenceError. With `var`, an empty plate (`undefined`) is already placed on the table, so no error appears, just confusion." },
    { t: 'callout', kind: 'info', title: 'Temporal Dead Zone', text: "The **TDZ** is the time between entering a scope and the line where a `let`/`const`/`class` is initialised. Even `typeof x` throws inside the TDZ. Function declarations have no TDZ, which is why you can call a helper function that is written at the bottom of a file." },
    { t: 'quiz', q: "What does this print?\n\n`var x = 1; function f() { console.log(x); var x = 2; } f();`", options: ['1', '2', 'undefined', 'ReferenceError'], answer: 2, why: "Inside f, `var x` is hoisted to the top of f and starts as undefined. It shadows the outer x, so console.log sees undefined before the assignment `x = 2` runs." },

    { t: 'h3', text: 'Two passes over your file' },
    { t: 'diagram', kind: 'flow', title: 'What the engine does with one scope', direction: 'col', steps: [{ label: 'Creation pass', sub: 'register every declared name', tone: 'amber' }, { label: 'Functions', sub: 'ready to call', tone: 'green' }, { label: 'var', sub: 'holds undefined', tone: 'cyan' }, { label: 'let, const, class', sub: 'locked until their line', tone: 'red' }, { label: 'Execution pass', sub: 'run line by line', tone: 'violet' }], caption: 'The creation pass happens again for each function every time it is called.' },
    { t: 'h', text: 'More function features worth knowing' },
    { t: 'list', items: [
      '**IIFE**: `(function () { ... })();` runs immediately, used to create a private scope before modules existed.',
      '**Callbacks**: a function passed to another function to be called later (`arr.map(fn)`, `setTimeout(fn)`).',
      '**Higher-order function**: takes a function and/or returns a function.',
      '**Pure function**: same input, same output, no **side effects** (it changes nothing outside itself). Easy to test, a core idea in React and Redux.',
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
    { t: 'quiz', q: 'Which call works even though it is written ABOVE the definition?', options: ['A function stored with `const greet = () => {}`', 'A function stored with `var greet = function () {}`', 'A function declared with `function greet() {}`', 'A class used with `new`'], answer: 2, why: 'Only a function declaration is fully ready before its line. The const version is in the temporal dead zone, the var version is still undefined, and a class cannot be used early.' },
    { t: 'table', title: 'Symptom, cause, fix', head: ['Error or behaviour', 'Cause', 'Fix'], rows: [['`Cannot access \'x\' before initialization`', 'TDZ, often an inner `let` hiding an outer one', 'declare before use, or rename'], ['`x is not a function`', 'a function expression called before its line', 'move the call down, or use a declaration'], ['A variable is unexpectedly `undefined`', '`var` hoisting', 'use `const` or `let`'], ['`x is not defined`', 'declared inside a block or another function', 'declare it in the shared outer scope'], ['`Maximum call stack size exceeded`', 'recursion with no base case', 'add the stopping condition']] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Write `makeGreeter(greeting)` that returns a function taking a name, so `makeGreeter("Hi")("Tara")` gives `Hi, Tara`. Then predict the output of `console.log(a); var a = 1; console.log(b); let b = 2;`. It is correct if you said `undefined`, followed by a ReferenceError for `b`.' },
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
  id: 'closures', title: 'Closures (and Real Patterns)', minutes: 21, part: 'Part 3 · Functions in Depth',
  summary: 'What a closure really is, the loop trap, private state, memoize, once, debounce and throttle.',
  blocks: [
    { t: 'h', text: 'What is a closure?' },
    { t: 'p', text: "A **closure** is a function bundled together with the variables from the place where it was *created*. Because JS scope is lexical, an inner function always keeps access to its outer scope, **even after the outer function has finished running**. That is the whole idea." },
    { t: 'analogy', title: "Tiffin box", text: "Your mom packs a lunch box (the outer function binds the variables). You reach the office, home is far away, yet you can still open the box and eat that food (the variable). The function carries a little bit of 'home cooking' with it. That is a closure." },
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
    { t: 'hand', text: 'Normally, local variables are thrown away when a function finishes. Here the returned function still needs `count`, so JavaScript keeps it, like a backpack the function carries wherever it goes. Each call to `makeCounter()` packs a **new** backpack.' },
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
    { t: 'hand', text: "A closure does not copy the value. It holds on to the VARIABLE itself (a live reference). If count changes later, the closure sees the new value." },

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

    { t: 'quiz', q: 'After `const a = makeCounter(); a(); const b = makeCounter();`, what does `b()` return?', options: ['1', '2', '3'], answer: 0, why: "Every call to `makeCounter` creates a new scope with its own `count`, so `b` starts from zero." },
    { t: 'h3', text: 'Walkthrough: debounce, millisecond by millisecond' },
    { t: 'table', title: '`debounce(search, 400)` while someone types "tea"', head: ['Time', 'Event', 'What the closure does', 'timer holds'], rows: [['0 ms', 'types "t"', 'schedules search at 400', 'timer A'], ['150 ms', 'types "e"', 'cancels A, schedules at 550', 'timer B'], ['300 ms', 'types "a"', 'cancels B, schedules at 700', 'timer C'], ['700 ms', 'silence', 'C fires: `search("tea")`', '(finished)']] },
    { t: 'h', text: 'The famous loop trap' },
    { t: 'p', text: "This is asked in almost every JavaScript interview. Remember that `setTimeout(fn, ms)` runs `fn` *later*, only after the current code (including the whole loop) has finished. Read the code and predict the output before looking." },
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
    { t: 'hand', text: 'With `var` there is one single `i` for the whole loop, and all three timers read that one box after the loop has finished. With `let`, each lap gets its own fresh box, so each timer keeps the value from its lap.' },
    { t: 'quiz', q: 'Why does the `var` version print 3 3 3?', options: ['setTimeout is broken', 'All callbacks close over the same single `i`, which is 3 when they run', 'The loop runs 3 times extra', 'var makes functions async'], answer: 1, why: "Closures capture the variable, not its value at that moment. With `var` there is one `i`; with `let` each iteration gets its own." },

    { t: 'h', text: 'Use 2: function factories and memoize' },
    { t: 'p', text: "Two classic tools. `once(fn)` makes a version of `fn` that really runs only the first time. `memoize(fn)` remembers (caches) answers so the same input is not computed twice. They use two things you will study soon: a `Map`, which is a key-value store with `has`, `get` and `set`, and `fn.apply(this, args)` / `fn.call(this, n)`, which simply mean \"run `fn` with these arguments and the same `this`\" (next lecture)." },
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
    { t: 'callout', kind: 'info', title: 'Events in one minute', text: "An **event** is something that happens in the page: a key press, a click, a scroll. `element.addEventListener('input', fn)` asks the browser to call `fn` every time it happens. `document.querySelector('#search')` finds the element with id `search`. The last lecture before interview prep covers all of this properly." },
    { t: 'table', title: 'Debounce vs Throttle', head: ['', 'Debounce', 'Throttle'], rows: [
      ['Idea', 'Wait until the user **stops** for N ms, then run once', 'Run **at most once every** N ms'],
      ['Timeline', 'Keeps resetting the timer on each event', 'Ignores events inside the cooldown window'],
      ['Analogy', 'Lift door: closes only after nobody enters for 5 sec', 'Machine gun with fixed fire rate'],
      ['Use for', 'Search-as-you-type, auto-save, validate on typing, resize end', 'Scroll position, mousemove, drag, infinite scroll check'],
      ['Result', 'Last call wins', 'First (or periodic) call wins']
    ] },
    { t: 'diagram', kind: 'cells', title: 'Same burst of events, two behaviours (each cell = 100ms, E = event, run = function fires)', rows: [
      { label: 'events', cells: ['E', 'E', 'E', 'E', '', '', '', 'E', '', '', ''] },
      { label: 'debounce 300ms', cells: ['', '', '', '', '', '', 'run', '', '', '', 'run'], highlight: [6, 10] },
      { label: 'throttle 300ms', cells: ['run', '', '', 'run', '', '', '', 'run', '', '', ''], highlight: [0, 3, 7] }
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

const input = document.querySelector('#search');
const searchApi = debounce(q => console.log('Searching', q), 400);
input.addEventListener('input', e => searchApi(e.target.value));

window.addEventListener('scroll', throttle(() => console.log('scrolled'), 200));`, notes: [
      { line: 2, text: 'timer is the closed-over variable that remembers the pending call' },
      { line: 4, text: 'Every new event cancels the old timer: only the final quiet moment fires' },
      { line: 10, text: 'lastRun persists between calls thanks to the closure' },
      { line: 13, text: 'Allowed only when enough time has passed since the last execution' },
      { line: 21, text: 'Wrap ONCE, outside the listener. Creating debounce inside the handler gives every call its own timer and does nothing' }
    ] },
    { t: 'callout', kind: 'interview', title: 'Write debounce on the whiteboard', text: "Very common in frontend and full-stack rounds. Remember the 3 lines: `clearTimeout(timer)`, `timer = setTimeout(...)`, and `fn.apply(this, args)`. Mention `leading`/`trailing` options and `cancel()` to impress." },

    { t: 'h', text: 'Closures and memory' },
    { t: 'p', text: "A closure keeps the **variables it uses** alive for as long as the function itself can still be reached. Usually harmless, but a long-lived closure (an event listener, a global cache) holding a huge array is a classic memory leak." },
    { t: 'compare', left: { title: 'Leaky', tone: 'bad', items: ['Listener closes over `hugeData`', 'Never removed, so hugeData lives forever'], lang: 'js', code: `function setup() {
  const hugeData = new Array(1e6).fill('x');
  button.addEventListener('click', () => {
    console.log(hugeData.length);
  });
}` }, right: { title: 'Safer', tone: 'good', items: ['Keep only what you need', 'Remove listeners when done: `removeEventListener`, or an `AbortController` (an off switch you can plug listeners into)'], lang: 'js', code: `function setup() {
  const size = 1e6;            // tiny number
  const ctrl = new AbortController();
  button.addEventListener('click', () => {
    console.log(size);
  }, { signal: ctrl.signal });
  return () => ctrl.abort();   // cleanup
}` } },
    { t: 'table', title: 'Symptom, cause, fix', head: ['What you see', 'Likely cause', 'Fix'], rows: [['Debounce never delays anything', 'a new debounced function is created on every event', 'create it once, outside the handler'], ['A callback shows an old value', 'it captured a copy made earlier: `const n = count`', 'read the variable inside the callback'], ['All buttons report the last index', '`var` in the loop', 'use `let`'], ['Counters share one value', 'the variable is outside the factory', 'declare it inside'], ['Memory keeps growing', 'an unbounded memo cache or listeners never removed', 'limit the cache, remove listeners']] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Write `makeLimiter(n)` that returns a function which answers `true` for the first `n` calls and `false` afterwards. It is correct when `const a = makeLimiter(2)` gives `true true false`, and a second limiter starts fresh.' },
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
      'Great for private state, `once`, `memoize`, partial application (pre-filling some arguments) and factories.',
      'Debounce = wait for quiet; throttle = limit the rate. Both are closures around a timer/timestamp.',
      'Long-lived closures keep their captured data alive: clean up listeners and timers.'
    ] }
  ]
},
{
  id: 'this-call-apply-bind', title: '`this`, call, apply & bind', minutes: 20, part: 'Part 3 · Functions in Depth',
  summary: 'The four rules that decide what `this` is, why it gets "lost", and how arrow functions and bind fix it.',
  blocks: [
    { t: 'h', text: 'The one sentence to remember' },
    { t: 'callout', kind: 'remember', title: 'this is decided at CALL time', text: "For a regular function, `this` is not about where the function is *written*. It is about **how it is called**. Look at the left of the dot at the call site. (Arrow functions are the exception: they use the `this` of the code around them.)" },
    { t: 'p', text: "Most `this` bugs come from forgetting this. A method is just a function, and the moment you pull it off its object, it forgets who it belonged to." },
    { t: 'hand', text: 'A handy test: look at what is **left of the dot** at the moment of the call. In `student.hi()` it is `student`, so that is `this`. In a bare `fn()` there is nothing left of the dot, so there is no owner, even if `fn` once came from an object.' },

    { t: 'table', title: 'Words you need for this lecture', head: ['Word', 'Plain meaning'], rows: [
      ['method', 'a function stored on an object: `user.greet()`'],
      ['call site', 'the exact place in the code where the function is called'],
      ['`new Foo()`', 'creates a fresh object and runs `Foo` to fill it in'],
      ['`class`', 'a template for making similar objects with `new`; its `constructor` runs on creation (full story next lecture)'],
      ['`globalThis`', 'the global object: `window` in a browser, `global` in Node']
    ] },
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
      { line: 15, text: 'call() lets you choose this yourself' },
      { line: 19, text: 'new creates a fresh object and binds this to it' }
    ], output: 'Kabir\nno this\nZoya\nClosures' },
    { t: 'hand', text: "Code inside modules and classes runs in strict mode automatically. So a lost `this` there doesn't quietly fall back to window. You get a TypeError right away: Cannot read properties of undefined." },

    { t: 'h', text: 'Losing this: the number one bug' },
    { t: 'code', lang: 'js', title: 'Three ways a method loses its owner', code: `class Timer {
  constructor() { this.seconds = 0; }
  tick() { this.seconds++; console.log(this.seconds); }
}
const t = new Timer();

setTimeout(t.tick, 1000);              // 1. passed as a callback
const { tick } = t;                    // 2. destructured
tick();                                // TypeError: this is undefined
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

    { t: 'h3', text: 'Walkthrough: one function, four values of this' },
    { t: 'diagram', kind: 'seq', title: 'Why setTimeout(t.tick, 1000) fails', actors: ['Your code', 'Timer system', 'tick'], messages: [{ from: 0, to: 1, text: 'hand over the function t.tick (not t)' }, { from: 1, to: 1, text: 'wait 1000 ms' }, { from: 1, to: 2, text: 'call it on its own' }, { from: 2, to: 2, text: 'this is not t' }], caption: 'Only the function travels. The object to the left of the dot stays behind. (In a browser, a timer calls it with this = window.)' },
    { t: 'h', text: 'call, apply, bind' },
    { t: 'p', text: "All three exist to set `this` manually. `call` and `apply` invoke the function **immediately**. `bind` returns a **new function** to be called later." },
    { t: 'table', title: 'call vs apply vs bind', head: ['Method', 'Runs now?', 'Arguments', 'Returns'], rows: [
      ['`fn.call(thisArg, a, b)`', 'yes', 'one by one', 'result of fn'],
      ['`fn.apply(thisArg, [a, b])`', 'yes', 'as an array', 'result of fn'],
      ['`fn.bind(thisArg, a)`', '**no**', 'can pre-fill some (partial application)', 'a new bound function']
    ] },
    { t: 'hand', text: '`call` and `apply` mean "run it now, and pretend this is the owner". `bind` means "do not run it yet, give me a copy that remembers the owner for later". That is why `bind` is the one you use for buttons and timers.' },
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
      // this is NOT team: TypeError in strict mode
    });
  }
};
team.list();` }, right: { title: 'Arrow callback: this inherited', tone: 'good', lang: 'js', code: `const team = {
  name: 'Alpha',
  members: ['Ann', 'Raj'],
  list() {
    this.members.forEach((m) => {
      console.log(this.name + ': ' + m);
    });
  }
};
team.list();` } },
    { t: 'analogy', title: "Arrow = no personality of its own", text: "A regular function is a person who decides who their 'boss' (this) is each time by looking at the call. An arrow function is an intern with no boss of their own. They always follow the manager of the cabin (scope) they were born in. Even call/bind cannot change that boss." },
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
    { t: 'p', text: "One more look at `new`. A function meant to be used with it is called a **constructor** and is capitalised by convention. The `prototype` mentioned below is a shared object that instances can borrow methods from; the next lecture explains it fully." },
    { t: 'code', lang: 'js', title: 'new: what really happens', code: `function Student(name) {
  // 1. this = a new object linked to Student.prototype
  this.name = name;
  // 3. return this   (unless you return another object)
}
const s = new Student('Ira');

// A function that forgets "new" in sloppy mode pollutes globals:
// Student('Ira');   // this.name sets window.name`, notes: [
      { line: 2, text: 'new makes an empty object linked to Student.prototype' },
      { line: 3, text: 'The constructor body runs with this = that new object' },
      { line: 4, text: 'The object is returned automatically' }
    ] },
    { t: 'quiz', q: 'What does `bind` give you back?', options: ['The result of running the function once', 'The original object', 'Nothing, it changes the original function', 'A new function with `this` fixed, which has not run yet'], answer: 3, why: 'bind only prepares. You call the returned function later. The original function is left as it was.' },
    { t: 'table', title: 'Symptom, cause, fix', head: ['What you see', 'Likely cause', 'Fix'], rows: [['`Cannot read properties of undefined (reading \'name\')`', 'method detached from its object', 'wrap in an arrow, or `bind`'], ['`this.name` is `undefined` in an object method', 'method written as an arrow', 'use `name() {}` syntax'], ['`NaN` from a counter inside a timer', '`this` is `window`, which has no counter', 'arrow callback'], ['`removeEventListener` does nothing', 'each `bind` creates a new function', 'store the bound one and remove that']] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Create `const cart = { items: [10, 20], total() { ... } }`. Call it as `cart.total()`, then as `const t = cart.total; t()`, then fix the second with `bind`. It is correct when you get 30, then a TypeError (in a module or with `"use strict"`), then 30 again.' },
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
  id: 'objects-prototypes-classes', title: 'Objects, Prototypes & Classes', minutes: 25, part: 'Part 4 · Objects & Data',
  summary: 'Object basics, property descriptors, the prototype chain, how class really works, and inheritance.',
  blocks: [
    { t: 'h', text: 'Objects: the everything-container' },
    { t: 'p', text: "You have used objects as simple records. Now the whole picture. An object is a collection of **key-value pairs**. Keys are strings or symbols; values can be anything, including functions (then we call them methods). Almost everything non-primitive in JS is an object underneath: arrays, functions, dates, regular expressions (text patterns), even class **instances** (objects made with `new`)." },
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
    { t: 'callout', kind: 'tip', title: 'JSON trick: know its limits', text: "`JSON.parse(JSON.stringify(obj))` also deep-copies, but it drops `undefined`, functions and symbols, turns Dates into strings, and throws on circular references (an object that contains itself, directly or indirectly). Prefer `structuredClone`." },
    { t: 'quiz', q: 'After `const copy = { ...original }`, `copy.address.city = "Goa"` also changes `original.address.city`. Why?', options: ['Spread is a deep copy', 'Spread copies only the top level, nested objects are shared references', 'const makes objects shared', 'It does not change'], answer: 1, why: "Spread is shallow: `address` is an object, so only the reference is copied. Use `structuredClone` or copy the nested part too." },

    { t: 'analogy', title: 'In real life', text: 'A prototype is a shared office handbook. Each employee carries their own name badge (own properties), but nobody carries a private copy of the handbook. When someone needs a procedure they do not know, they look it up in the shared copy, and fixing a page fixes it for everyone.' },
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
    ], output: "LP-42 [ 'name' ]\n{\n  value: 'Laptop',\n  writable: true,\n  enumerable: true,\n  configurable: true\n}" },

    { t: 'h', text: 'The prototype chain' },
    { t: 'p', text: "Every object has a hidden link to another object called its **prototype**. When you read `obj.x` and `obj` does not have `x`, JS follows the link and tries the prototype, then its prototype, and so on until it finds the property or reaches `null`. This is **prototypal inheritance** and it is how arrays get `.map` without each array owning a copy." },
    { t: 'diagram', kind: 'flow', title: 'Prototype chain of a Dog instance', steps: [
      { label: 'rex', sub: 'own: name, breed', tone: 'violet' },
      { label: 'Dog.prototype', sub: 'bark(), constructor', tone: 'cyan' },
      { label: 'Animal.prototype', sub: 'eat(), sleep()', tone: 'pink' },
      { label: 'Object.prototype', sub: 'toString, hasOwnProperty', tone: 'amber' },
      { label: 'null', sub: 'end of chain', tone: 'gray' }
    ], edges: ['[[Prototype]]', '[[Prototype]]', '[[Prototype]]', '[[Prototype]]'], caption: 'rex.eat(): not on rex, not on Dog.prototype, found on Animal.prototype. rex.fly(): reaches null, result undefined.' },
    { t: 'hand', text: 'Think of asking a family for a recipe. You check your own notebook first. If it is not there you ask your parent, then your grandparent, until someone has it or there is nobody left (`undefined`). The methods are not copied into each object. They are **looked up** when needed.' },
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
    { t: 'hand', text: "Remember: prototype = 'the blueprint the children will be built from', __proto__ = 'my own link to my parent'. The whole job of `new Dog()` is to connect that link: instance.__proto__ = Dog.prototype." },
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
    { t: 'h3', text: 'Walkthrough: looking up rex.eat()' },
    { t: 'diagram', kind: 'cells', title: 'Where JavaScript searches, in order', rows: [{ label: 'step', cells: ['1', '2', '3'] }, { label: 'object', cells: ['rex', 'Dog.prototype', 'Animal.prototype'] }, { label: 'has eat?', cells: ['no', 'no', 'yes'], highlight: [2] }], caption: 'The function found at step 3 is then called with this = rex, because rex is left of the dot.' },
    { t: 'table', title: 'Symptom, cause, fix', head: ['What you see', 'Likely cause', 'Fix'], rows: [['`Class constructor X cannot be invoked without \'new\'`', 'forgot `new`', 'add it'], ['`Must call super constructor`', 'used `this` before `super()`', 'call `super()` first'], ['All instances share one array', 'array placed on the prototype', 'create it in the constructor or as a class field'], ['Changing a copy changes the original', 'shallow copy', '`structuredClone`'], ['`rex.eat is not a function`', 'prototype link set after the instance was created', 'link before `new`, or use `class`']] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Write `class Shape { area() { return 0 } describe() { return `area ${this.area()}` } }` and a `Square` that extends it. It is correct when `new Square(3).describe()` prints `area 9` although `describe` is written only in `Shape`.' },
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
  id: 'arrays-modern-js-modules', title: 'Arrays, Modern Syntax & Modules', minutes: 30, part: 'Part 4 · Objects & Data',
  summary: 'map/filter/reduce, destructuring, spread, Map/Set, immutable updates, and ES modules vs CommonJS.',
  blocks: [
    { t: 'h', text: 'Arrays under the hood' },
    { t: 'p', text: "A JS array is an object with numeric keys and a magic `length`. An **engine** is the program that runs your JavaScript; engines like V8 (in Chrome and Node) store dense arrays of the same type in fast contiguous memory, so it behaves like the array you know from C or Java as long as you do not leave holes or mix wildly different types." },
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
    { t: 'hand', text: 'Three questions pick the method. Same number of items but changed? `map`. Fewer items, unchanged? `filter`. One single answer from the whole list? `reduce`, where the first argument of the callback is the running total you carry from item to item.' },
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

    { t: 'h3', text: 'Walkthrough: the revenue pipeline' },
    { t: 'diagram', kind: 'flow', title: 'Four orders going through filter, map, reduce', steps: [{ label: 'orders', sub: 'ids 1, 2, 3, 4', tone: 'gray' }, { label: 'filter paid', sub: 'ids 1, 3, 4', tone: 'violet' }, { label: 'map to totals', sub: '3000, 9000, 600', tone: 'cyan' }, { label: 'reduce', sub: '0, 3000, 12000, 12600', tone: 'green' }] },
    { t: 'h', text: 'Destructuring and spread/rest' },
    { t: 'p', text: "Destructuring unpacks arrays and objects into variables in one line. Spread (`...`) expands an **iterable** (anything `for...of` can loop over, such as an array or string); rest (`...`) gathers the leftovers. Same three dots, opposite directions." },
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
    { t: 'hand', text: "The difference between mutating methods (push, pop, splice, sort, reverse) and non-mutating ones (map, filter, slice, toSorted) matters a lot in React. Mutate the state and the UI won't update." },
    { t: 'quiz', q: 'Which line leaves the original array `nums` unchanged?', options: ['`[...nums].sort((a, b) => a - b)`', '`nums.sort()`', '`nums.push(4)`', '`nums.splice(0, 1)`'], answer: 0, why: 'Spreading makes a copy first, so sort reorders the copy. The other three change nums itself.' },

    { t: 'h', text: 'Map, Set and friends' },
    { t: 'cards', items: [
      { title: 'Map', text: 'Key-value store with ANY key type and insertion order. Use instead of `{}` for dynamic keys. `.get/.set/.has/.size`.' },
      { title: 'Set', text: 'Unique values only. `new Set(arr)` de-duplicates in one line. `.has` is O(1) on average.' },
      { title: 'WeakMap / WeakSet', text: 'Keys must be objects and are held weakly, so they can be garbage-collected. Ideal for metadata caches.' },
      { title: 'Symbol', text: 'Unique, collision-proof property keys. Used for protocols like `Symbol.iterator`.' }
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
      ['`Object.groupBy`, `Promise.withResolvers`', 'grouping, deferred promises', 'ES2024'],
      ['Iterator helpers, `Set` methods, `Promise.try`', '`a.union(b)`', 'ES2025']
    ] },

    { t: 'h', text: 'Regular expressions' },
    { t: 'p', text: "A **regular expression** (regex) is a pattern that describes text. You use it to check input, pull pieces out and replace them. It is written between slashes, with flags after: `/pattern/flags`." },
    { t: 'table', title: 'The pieces you need most', head: ['Pattern', 'Matches'], rows: [
      ['`\\d` `\\w` `\\s`', 'a digit, a letter/digit/underscore, a space'],
      ['`.`', 'any character except a line break'],
      ['`[abc]` `[^abc]`', 'one of these, any except these'],
      ['`+` `*` `?`', 'one or more, zero or more, optional'],
      ['`{3}` `{2,4}`', 'exactly 3, between 2 and 4'],
      ['`^` `$`', 'start and end of the text'],
      ['`(?<name>...)`', 'a named group you can read back'],
      ['`g` `i` `m`', 'all matches, ignore case, line by line'],
    ] },
    { t: 'code', lang: 'js', title: 'test, match, replace', code: `const isPin = /^\\d{6}$/;
console.log(isPin.test('560001'), isPin.test('560001a'));

const order = 'Order A1042 shipped on 2026-03-09';
const { groups } = order.match(/(?<year>\\d{4})-(?<month>\\d{2})-(?<day>\\d{2})/);
console.log(groups.day + '/' + groups.month + '/' + groups.year);

console.log('  too   many   spaces '.trim().replace(/\\s+/g, ' '));

const ids = [...'A12, B7, A99'.matchAll(/A(\\d+)/g)].map((m) => m[1]);
console.log(ids);`, output: `true false
09/03/2026
too many spaces
[ '12', '99' ]`, notes: [
      { line: 1, text: '^ and $ force the whole string to match. Without them, a longer string would pass' },
      { line: 5, text: 'match returns null when nothing is found, so check it for real input' },
      { line: 8, text: 'The g flag replaces every run of spaces, not only the first' },
      { line: 10, text: 'matchAll gives every match with its groups' },
    ] },
    { t: 'callout', kind: 'warn', title: 'Two traps', text: "A regex with the `g` flag remembers where it stopped, so calling `test` twice on the same string can give `true` then `false`. And patterns with nested repetition such as `(a+)+$` can take enormous time on hostile input. Keep patterns simple and limit input length." },
    { t: 'h', text: 'Modules: splitting code into files' },
    { t: 'p', text: "Before modules, everything shared one global scope and files collided. **ES Modules (ESM)** give each file its own scope. You explicitly `export` what is public and `import` what you need. **Bundlers** (tools that combine your files for the browser) can then drop code nobody imports, which is called **tree-shaking**." },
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
        { line: 7, text: 'import() returns a promise (a result that arrives later, see the async lecture): load code on demand' }
      ] },
      { label: 'In HTML', lang: 'html', code: `<script type="module" src="app.js"></script>

<!-- modules: strict mode, deferred by default,
     own scope, loaded once, CORS rules apply -->`, notes: [{ line: 1, text: 'type="module" is required for import/export in the browser' }] }
    ] },
    { t: 'hand', text: 'A module is a room with the door shut. Everything inside is private unless you `export` it, and another file gets nothing unless it `import`s it. Named exports are asked for by exact name in braces. A default export is "the main thing", and the importer picks the name.' },
    { t: 'table', title: 'ESM vs CommonJS', head: ['', 'ES Modules', 'CommonJS (Node classic)'], rows: [
      ['Syntax', '`import` / `export`', '`require()` / `module.exports`'],
      ['Loading', 'static, analysed before running (tree-shakable)', 'dynamic, runs at call time'],
      ['Imports are', '**live bindings**: you see later changes', 'the exports object; destructured values are copies'],
      ['Async?', 'yes, supports top-level `await`', 'no'],
      ['Node setup', '`"type": "module"` or `.mjs`', '`.cjs`, or `.js` with `"type": "commonjs"`'],
      ['Where', 'browsers, modern Node, bundlers', 'older Node packages']
    ] },
    { t: 'callout', kind: 'tip', title: 'Real-world habits', text: "Prefer named exports (better auto-import and refactoring). Always include the file extension in Node ESM (`'./math.js'`). Avoid circular imports: file A imports B which imports A leads to half-initialised bindings. Recent Node versions (20.19+, 22.12+) can also `require()` an ES module, as long as it has no top-level `await`." },
    { t: 'analogy', title: 'In real life', text: 'map, filter and reduce are stations on an assembly line. One station paints every item, one rejects the faulty ones, and the last packs everything into a single crate. No station changes the original pile in the warehouse.' },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Given `["pear", "apple", "pear", "fig"]`, produce: the unique fruits sorted alphabetically, and a count per fruit. It is correct when you get `["apple", "fig", "pear"]` and `pear` counted twice, with your starting array unchanged.' },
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
  id: 'iterators-generators-errors', title: 'Iterators, Generators & Error Handling', minutes: 21, part: 'Part 5 · Advanced Language',
  summary: 'How for...of really works, pausable generator functions, and writing error handling that does not hide bugs.',
  blocks: [
    { t: 'h', text: 'The iteration protocol' },
    { t: 'p', text: "Arrays, strings, Maps, Sets and `arguments` all work with `for...of`, spread and destructuring. That is not magic. They all follow one tiny contract: an object is **iterable** if it has a method under the special key `[Symbol.iterator]` (a symbol is a unique value, used here so the name cannot clash with yours) that returns an **iterator**, an object with a `next()` method returning `{ value, done }`." },
    { t: 'diagram', kind: 'seq', title: 'What for (const x of iterable) does', actors: ['for...of loop', 'iterable', 'iterator'], messages: [
      { from: 0, to: 1, text: '[Symbol.iterator]()' },
      { from: 1, to: 2, text: 'creates iterator', dashed: true },
      { from: 0, to: 2, text: 'next()' },
      { from: 2, to: 0, text: '{ value: 10, done: false }', dashed: true },
      { from: 0, to: 2, text: 'next()' },
      { from: 2, to: 0, text: '{ value: undefined, done: true }', dashed: true }
    ], caption: 'The loop stops as soon as done is true. If you break out early, it also calls iterator.return() so resources can clean up.' },
    { t: 'hand', text: 'An **iterable** is a book. An **iterator** is a bookmark in it. `for...of` asks the book for a fresh bookmark, then keeps saying "next page" until the bookmark replies `done: true`. That is the entire protocol.' },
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
    { t: 'analogy', title: "Pause button", text: "A normal function is a whole video that plays in one go. A generator is a video with a pause button: it pauses at `yield` and plays again on `next()`. And at every pause, all the video's state (the variables) stays exactly where it was." },
    { t: 'callout', kind: 'info', title: 'Where generators matter in real life', text: "Lazy sequences, walking through large or endless data one piece at a time, and custom iterables. There is also an async version, shown at the end of the next lecture once you know `async` and `await`." },
    { t: 'quiz', q: 'What runs when you call a generator function, before any `next()`?', options: ['The whole body', 'Up to the first yield', 'None of the body'], answer: 2, why: "Calling it only creates the generator object. The body starts on the first `next()`." },

    { t: 'h3', text: 'Walkthrough: pausing and resuming' },
    { t: 'diagram', kind: 'seq', title: 'Two calls to next() on idGenerator', actors: ['Caller', 'Generator'], messages: [{ from: 0, to: 1, text: 'next()' }, { from: 1, to: 1, text: 'run until first yield (n becomes 2)' }, { from: 1, to: 0, text: '{ value: "ORD-1", done: false }', dashed: true }, { from: 0, to: 1, text: 'next()' }, { from: 1, to: 1, text: 'resume after yield, loop once' }, { from: 1, to: 0, text: '{ value: "ORD-2", done: false }', dashed: true }] },
    { t: 'h', text: 'Error handling' },
    { t: 'p', text: "You met `throw` and `try / catch` in Part 1. Here is the full picture. Errors will happen: bad input, network drops, `undefined.name`. Good error handling means failing **loudly in development**, **gracefully for users**, and never swallowing a problem silently." },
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
      { line: 4, text: 'throw can throw anything, but always throw Error objects: they carry a stack trace (the list of function calls that led there)' },
      { line: 7, text: 'Handle only errors you understand' },
      { line: 8, text: '{ cause } (ES2022) chains the original error for debugging' },
      { line: 10, text: 'Re-throw the rest so it surfaces somewhere' },
      { line: 12, text: 'finally always runs: cleanup of timers, file handles, spinners' }
    ], output: 'parse attempt finished\nConfig is not valid JSON <- SyntaxError' },
    { t: 'hand', text: 'An error does not return, it **escapes**: it leaves the current function, then its caller, and so on up the stack until some `catch` stops it. Lines after the throw are skipped. `finally` runs on the way out either way, so cleanup belongs there.' },
    { t: 'code', lang: 'js', title: 'Custom errors', code: `class ValidationError extends Error {
  constructor(field, message) {
    super(message);
    this.name = 'ValidationError';
    this.field = field;
  }
}

function validateAge(age) {
  if (!Number.isInteger(age) || age < 0) {
    throw new ValidationError('age', 'Age must be 0 or more');
  }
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
      { line: 19, text: 'instanceof lets callers react to specific failure types' }
    ], output: 'Fix field: age' },
    { t: 'table', title: 'Built-in error types', head: ['Type', 'Typical cause'], rows: [
      ['`TypeError`', "`undefined.x`, calling a non-function, assigning to const"],
      ['`ReferenceError`', 'variable does not exist / TDZ'],
      ['`SyntaxError`', 'bad code or bad `JSON.parse` input'],
      ['`RangeError`', 'invalid array length, infinite recursion (stack overflow)'],
      ['`URIError`, `EvalError`', 'rare']
    ] },
    { t: 'callout', kind: 'mistake', title: 'The empty catch', text: "`catch (e) {}` hides bugs for months. At minimum log it. Also remember: `try/catch` only catches errors thrown **synchronously** (while the code inside it is still running). A rejected promise or a `setTimeout` callback error escapes it. Async errors are handled with `.catch()` or `try/await/catch`, covered next." },
    { t: 'hand', text: "The global safety net in the browser: `window.addEventListener('error', ...)` and `'unhandledrejection'`. In production, a tool like Sentry reports errors from here. In Node, use `process.on('uncaughtException')`." },
    { t: 'diagram', kind: 'flow', title: 'Where a thrown error goes', direction: 'col', steps: [{ label: 'throw', sub: 'inside the deepest function', tone: 'red' }, { label: 'Is there a catch here?', sub: 'no: leave this function', tone: 'amber' }, { label: 'Check the caller', sub: 'repeat upwards', tone: 'cyan' }, { label: 'catch found', sub: 'handle it', tone: 'green' }, { label: 'none found', sub: 'uncaught error', tone: 'gray' }], caption: 'finally blocks on the way run before the function is left.' },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Write a generator `fibonacci()` that yields 0, 1, 1, 2, 3, 5 and so on forever, and take the first 8 values. It is correct when you get `[0, 1, 1, 2, 3, 5, 8, 13]` and your program ends. Then wrap `JSON.parse` in a `safeParse(text, fallback)` that returns the fallback for bad input.' },
    { t: 'callout', kind: 'remember', title: 'Two messages for two readers', text: 'When you catch an error in a real app, tell the **user** what they can do ("Could not save. Try again.") and give the **developer** the details (`console.error` or a logging service, with the original error). Never show a stack trace to a visitor: it confuses them and can reveal how your system is built.' },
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
      'Throw `Error` objects (custom subclasses + `cause`), catch only what you can handle, re-throw the rest.',
      '`try/catch` handles synchronous errors only; `finally` always runs.'
    ] }
  ]
},
{
  id: 'async-promises-await', title: 'Async JavaScript: Callbacks to async/await', minutes: 25, part: 'Part 6 · Async & the Browser',
  summary: 'Why async exists, callback hell, promises and their combinators, async/await patterns, and error handling that actually works.',
  blocks: [
    { t: 'h', text: 'Why async at all?' },
    { t: 'p', text: "JavaScript runs your code on **one thread**. If you waited synchronously for a 2-second network call, the whole page (clicks, scrolling, animations) would freeze for 2 seconds. So slow things (network, timers, files, databases) are started and the result is delivered **later**, while the thread keeps working. How that 'later' is delivered has evolved three times." },
    { t: 'analogy', title: "Restaurant", text: "The waiter (the single thread) takes an order, hands it to the kitchen, and goes off to take table 2's order. He doesn't stand in front of the kitchen waiting. When the food is ready, a bell rings (callback / promise resolve) and he serves it. One waiter, many tables: that is async." },
    { t: 'table', title: 'Words you need first', head: ['Word', 'Plain meaning'], rows: [
      ['synchronous', 'each line finishes before the next one starts'],
      ['asynchronous', 'start something now, handle its result later'],
      ['thread', 'one worker that executes code, one thing at a time'],
      ['server', 'another computer that answers your requests'],
      ['`fetch(url)`', 'built-in function that sends a request over HTTP, the web protocol'],
      ['status code', "number in the reply: `200` ok, `404` not found, `500` server error"]
    ] },
    { t: 'p', text: "Here is the same job (load a user, then their orders, then an invoice) written three ways. `getUser`, `getOrders`, `getInvoice` and `handle` are made-up functions, so read these for shape." },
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

    { t: 'h3', text: 'Walkthrough: what runs while we wait' },
    { t: 'code', lang: 'js', title: 'order.js', code: `const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function makeTea() {
  console.log('2. water on');
  await wait(100);
  console.log('4. tea ready');
}

console.log('1. start');
makeTea();
console.log('3. doing other things');`, notes: [{ line: 4, text: 'An async function runs normally until its first await.' }, { line: 5, text: 'Here it pauses and returns to the caller.' }, { line: 10, text: 'Not awaited, so line 11 runs straight away.' }], output: `1. start
2. water on
3. doing other things
4. tea ready` },
    { t: 'diagram', kind: 'seq', title: 'The same program', actors: ['Main code', 'makeTea', 'Timer'], messages: [{ from: 0, to: 1, text: 'call' }, { from: 1, to: 2, text: 'start 100 ms timer' }, { from: 1, to: 0, text: 'return a pending promise', dashed: true }, { from: 0, to: 0, text: 'print 3' }, { from: 2, to: 1, text: 'time is up: resume', dashed: true }, { from: 1, to: 1, text: 'print 4' }] },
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
    ], caption: 'Settled = fulfilled or rejected. Handlers attached later still fire. They wait in the microtask queue (next lecture).' },
    { t: 'hand', text: 'A promise is the token you get at a food counter. It is not the food. It is **pending** while you wait, then either fulfilled (food) or rejected ("sold out"), and it never changes after that. `.then` is you saying what to do when your number is called.' },
    { t: 'p', text: "You create one with `new Promise((resolve, reject) => { ... })`. Call `resolve(value)` when the work succeeds, or `reject(error)` when it fails. Then `.then(fn)` runs `fn` on success, `.catch(fn)` on failure, and `.finally(fn)` in both cases. Each of them returns a new promise, which is why you can chain them." },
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
    { t: 'hand', text: "Common mistake: forgetting the `return` in `.then(user => { getOrders(user.id); })`. Without a return, the chain doesn't wait for the next step and the following then receives undefined." },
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
    { t: 'hand', text: '`await` pauses this function, not the whole program. And the work starts when you **call** the function, not when you await it. So start both first, then await both: that is putting two things on the stove together instead of cooking one, then the other.' },
    { t: 'callout', kind: 'info', title: 'await at the top level', text: "Writing `await` outside any function, as in the last two lines, works only in ES modules (`type=\"module\"` or a `.mjs` file)." },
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
    { t: 'h3', text: 'Async generators' },
    { t: 'p', text: "Combine the generators from the previous lecture with `await`: an `async function*` can wait for data and then `yield` it. You consume it with `for await...of`. This is handy for APIs that send results one page at a time." },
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
    { t: 'quiz', q: 'What does an `async` function return when it does `return 5`?', options: ['5', 'A promise that fulfils with 5', 'undefined', 'A promise that is pending forever'], answer: 1, why: "`async` always wraps the result in a promise. A thrown error becomes a rejected promise." },
    { t: 'quiz', q: 'In `Promise.all([a, b, c])` where b rejects after 100ms and a, c take 5 seconds, when does the all-promise reject?', options: ['After 5 seconds', 'After 100ms', 'Never', 'After a and c finish'], answer: 1, why: "Promise.all rejects immediately on the first rejection. The others keep running, but their results are ignored. Use `allSettled` to wait for all." },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Write `loadAll(ids)` that uses a fake `fetchUser(id)` (resolve after 200 ms, reject for id 0) and returns the successful users only. It is correct when `loadAll([1, 0, 2])` gives two users in about 200 ms, not 600, and nothing is reported as unhandled. `Promise.allSettled` is the tool.' },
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
  id: 'event-loop-dom-events', title: 'The Event Loop, DOM & Events', minutes: 30, part: 'Part 6 · Async & the Browser',
  summary: 'Call stack, Web APIs, microtasks vs macrotasks drawn step by step, then DOM manipulation, bubbling, delegation and rendering.',
  blocks: [
    { t: 'h', text: 'The pieces of the runtime' },
    { t: 'p', text: "You know the **call stack** from Part 1. Objects live in a separate memory area called the **heap**. The JavaScript *language* gives you little more than those two. Everything async (timers, fetch, DOM events) comes from the **host environment** (the program running your code: the browser or Node). In the browser these extra features are called **Web APIs**. The **event loop** is the coordinator that moves finished async work back onto the stack when the stack is empty." },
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
      { title: 'Run one task', text: "A **task** (also called a macrotask) is one queued piece of work. Take the oldest one (the initial script, a timer callback, a click handler) and run it until the call stack is empty." },
      { title: 'Drain ALL microtasks', text: "Run every queued microtask (promise `.then`, `await` continuation, `queueMicrotask`), including new ones queued while draining. Only when the microtask queue is empty do we move on." },
      { title: 'Maybe render', text: "If it is time (about every 16ms for 60Hz), the browser runs `requestAnimationFrame` callbacks, then style, layout and paint." },
      { title: 'Repeat', text: "Pick the next macrotask. If the queue is empty, wait." }
    ] },
    { t: 'hand', text: 'Picture one clerk with two trays. Microtasks are the urgent tray, tasks are the normal tray. The clerk finishes the job in hand, empties the **whole** urgent tray, including notes added while emptying it, and only then takes **one** item from the normal tray.' },
    { t: 'table', title: 'Microtasks vs macrotasks', head: ['', 'Microtask', 'Macrotask (task)'], rows: [
      ['Examples', '`promise.then/catch/finally`, `await` continuation, `queueMicrotask`, `MutationObserver`', '`setTimeout`, `setInterval`, DOM events, I/O (input/output: network, files), `MessageChannel`, `setImmediate` (Node)'],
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
    { t: 'hand', text: "Node.js is a bit different: `process.nextTick` runs first (even before promises), then promise microtasks, and timers/`setImmediate` run in the event loop's phases. The Node.js topic covers that in detail. For browser interviews, the model above is enough." },

    { t: 'h', text: 'The DOM in 5 minutes' },
    { t: 'p', text: "The **DOM** (Document Object Model) is the browser's live tree of objects built from your HTML. JavaScript reads and edits that tree and the browser redraws the page. You find elements with **CSS selectors**: `'#todos'` means id `todos`, `'.done'` means class `done`, `'li'` means every `<li>`." },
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

    { t: 'callout', kind: 'warn', title: 'What is XSS?', text: "**Cross-site scripting**: an attacker types HTML or script into a form, your page inserts it with `innerHTML`, and it runs in other visitors' browsers with their login. Use `textContent` for anything a user typed." },
    { t: 'h', text: 'Events: capture, target, bubble' },
    { t: 'p', text: "When you click a button, the event does not only fire on the button. It travels from the window **down** to the target (capturing), fires on the target, then travels back **up** through every ancestor (bubbling). Most listeners run in the bubbling phase." },
    { t: 'diagram', kind: 'layers', title: 'Click on the <button> inside <li> inside <ul>', layers: [
      { label: 'window / document', sub: '1. capture starts here (top)', tone: 'gray' },
      { label: '<ul id="todos">', sub: '2. capture listeners...   6. bubble listeners (delegation lives here)', tone: 'violet' },
      { label: '<li>', sub: '3. capture   5. bubble', tone: 'cyan' },
      { label: '<button>  (event.target)', sub: '4. TARGET phase: the actual click', tone: 'pink' }
    ], caption: 'Down = capturing, bottom = target, up = bubbling. addEventListener(type, fn) listens on the bubble way; pass { capture: true } for the way down.' },
    { t: 'hand', text: 'The click is like dropping a pebble: the event goes down to the exact element, then ripples back up through every parent. Because it reaches the parent anyway, one listener on the list can serve all items. `event.target` is who was clicked, `currentTarget` is who is listening.' },
    { t: 'p', text: "An **event listener** is a function you attach with `element.addEventListener(type, fn)`. The browser passes it an `event` object describing what happened. Because events bubble, one listener on a parent can handle all its children. This is called **delegation**." },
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

    { t: 'h', text: 'Storing data in the browser' },
    { t: 'p', text: "Variables vanish when the page reloads. The browser offers several places to keep data, and choosing between them is a very common interview question." },
    { t: 'table', title: 'Where can the browser keep things?', head: ['Store', 'Lasts', 'Size (roughly)', 'Sent to server?', 'Use for'], rows: [
      ['`localStorage`', 'Until cleared', '5 MB', 'No', 'Theme, draft text'],
      ['`sessionStorage`', 'Until the tab closes', '5 MB', 'No', 'One tab\'s multi-step form'],
      ['Cookie', 'Until its expiry', '4 KB each', 'Yes, automatically', 'Login session'],
      ['**IndexedDB**', 'Until cleared', 'Much larger', 'No', 'Offline data, files'],
    ] },
    { t: 'code', lang: 'js', title: 'localStorage holds strings only', code: `const cart = [{ id: 'm1', qty: 2 }];

localStorage.setItem('cart', JSON.stringify(cart));

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem('cart')) ?? [];
  } catch {
    return [];
  }
}

console.log(loadCart());
localStorage.removeItem('cart');`, notes: [
      { line: 3, text: 'Without stringify, an object is saved as the text [object Object]' },
      { line: 7, text: 'A missing key gives null, which parses to null, so fall back to []' },
      { line: 8, text: 'Old or hand-edited data must not break your page' },
    ] },
    { t: 'callout', kind: 'warn', title: 'Not for secrets', text: "Any script on your page can read `localStorage`, including injected script. Keep login tokens in an `httpOnly` cookie set by the server, which JavaScript cannot read." },
    { t: 'h', text: 'Rendering cost and layout thrashing' },
    { t: 'p', text: "**Layout** (also called reflow) is the browser working out the size and position of everything. Reading layout values (`offsetHeight`, `getBoundingClientRect`) right after writing styles forces the browser to recalculate layout **synchronously**. Doing that in a loop is called layout thrashing." },
    { t: 'compare', left: { title: 'Thrashing', tone: 'bad', lang: 'js', code: `for (const box of boxes) {
  box.style.width = box.offsetWidth + 10 + 'px';
  // read, write, read, write...
}` }, right: { title: 'Batch reads, then writes', tone: 'good', lang: 'js', code: `const widths = boxes.map(b => b.offsetWidth);   // boxes: an array
boxes.forEach((b, i) => {
  b.style.width = widths[i] + 10 + 'px';
});

requestAnimationFrame(() => {
  // visual updates here, once per frame
});` } },
    { t: 'cards', items: [
      { title: 'requestAnimationFrame', text: 'Runs just before the next paint. Use it for animation, not setTimeout.' },
      { title: 'IntersectionObserver', text: 'Tells you when an element enters the viewport: lazy images, infinite scroll, no scroll listener needed.' },
      { title: 'DocumentFragment', text: 'Build many nodes off-screen, insert once: one reflow instead of hundreds.' },
      { title: 'Web Workers', text: 'Real second thread for CPU-heavy work. Communicates by postMessage, no DOM access.' }
    ] },
    { t: 'analogy', title: 'In real life', text: 'A single chef with one pair of hands. Ovens and timers (Web APIs) cook on their own. When one beeps, a ticket joins a queue, and the chef picks it up only after finishing the dish in hand.' },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Make an HTML page with an input, an Add button and an empty list. Add items with `textContent`, remove them with **one** delegated listener, and save the list in `localStorage`. It is correct when the items survive a reload, and typing `<b>hi</b>` shows those characters instead of bold text.' },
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
  id: 'interview-questions-puzzles', title: 'Interview Questions & Output Puzzles', minutes: 26, part: 'Part 7 · Interview Prep',
  summary: 'The questions that actually get asked, a method for output prediction, 12 puzzles with explanations, and polyfills you should be able to write.',
  blocks: [
    { t: 'h', text: 'How JS interviews are structured' },
    { t: 'p', text: "Service and product companies test JavaScript in three layers. **Concept questions** (closure, `this`, event loop), **output prediction** (what does this print?), and **small coding tasks** (debounce, flatten, curry, polyfills). A **polyfill** is your own version of a built-in feature; **currying** turns `f(a, b, c)` into `f(a)(b)(c)`. If you finished the earlier lectures, you already own the raw material. This lecture is practice and pattern recognition." },
    { t: 'cards', items: [
      { title: 'Concepts', text: 'Define, explain with a tiny example, name a real use. 60-90 seconds.' },
      { title: 'Output puzzles', text: 'Trace sync first, then microtasks, then timers. Say your reasoning aloud.' },
      { title: 'Mini coding', text: 'Debounce, curry, deep clone, flatten, Promise.all, bind. Write clean, then handle edge cases.' },
      { title: 'Practical', text: 'Fetch + render a list, handle errors, avoid race conditions (an older, slower response overwriting a newer one). Often live in a browser/CodeSandbox.' }
    ] },
    { t: 'steps', title: 'A checklist for any "what is the output?" question', items: [
      { title: 'Scan declarations', text: "Which are `var`, `let/const`, function declarations? Hoisting and TDZ first. Note values that start as `undefined`." },
      { title: 'Mark the scope', text: "Is anything shadowed? Is a closure capturing a loop variable? `var` or `let`?" },
      { title: 'Find `this`', text: "For each function call: how is it called? Method, plain call, `new`, arrow, `bind`?" },
      { title: 'Split sync vs async', text: "Run all synchronous code first, top to bottom. Park timers in the task queue and promise callbacks in the microtask queue." },
      { title: 'Drain in order', text: "After the script: all microtasks (in queue order, including newly added ones), then timers by delay and order. Repeat." },
      { title: 'Check coercion', text: "Anywhere `==`, `+` with mixed types, or `typeof null` appears, apply the conversion rules." }
    ] },
    { t: 'diagram', kind: 'flow', title: 'The order JavaScript runs any output puzzle', direction: 'col', steps: [{ label: 'Creation pass', sub: 'names registered: functions ready, var is undefined, let and const untouchable', tone: 'amber' }, { label: 'All synchronous lines', sub: 'top to bottom, including a Promise executor', tone: 'violet' }, { label: 'All microtasks', sub: 'then callbacks and code after await', tone: 'cyan' }, { label: 'One task', sub: 'a timer or event, then back to microtasks', tone: 'green' }], caption: 'Walk every async puzzle through these four stops and write the output as you go.' },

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
    { t: 'hand', text: 'For comparisons chained like `3 > 2 > 1`, JavaScript has no "between". It does one comparison, gets `true` or `false`, then compares **that** with the next number, turning `true` into 1. Solve it in two small steps, never in one glance.' },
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
    { t: 'hand', text: "The trick in Puzzle 8: 'timeout 2' comes last because it was queued INSIDE micro 1, when timeout 1 and timeout 3 were already waiting in line. The queue is FIFO." },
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

    { t: 'diagram', kind: 'tree', title: 'Which topic a puzzle is testing', root: { label: 'What does this print?', children: [{ label: 'Declarations early', children: [{ label: 'hoisting, TDZ' }] }, { label: 'A function inside a loop', children: [{ label: 'closures, var or let' }] }, { label: 'this in a function', children: [{ label: 'how is it called' }] }, { label: 'then, await, setTimeout', children: [{ label: 'microtasks, then tasks' }] }, { label: '== or + on mixed types', children: [{ label: 'coercion' }] }] }, caption: 'Name the topic aloud before you answer. It shows the interviewer your method.' },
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
    { t: 'callout', kind: 'info', title: 'Say the limits out loud', text: "This `myBind` ignores use with `new`, and the `deepClone` below handles plain objects, arrays and dates only (not `Map`, `Set` or class instances). Naming such gaps earns points. In real code use `bind` and `structuredClone`." },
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

    { t: 'table', title: 'Coding tasks: the idea behind each and the edge case to mention', head: ['Task', 'Core idea', 'Edge case'], rows: [['`debounce`', 'clear and restart a timer', 'keep `this` and arguments'], ['`curry`', 'collect arguments until `fn.length`', 'defaults and rest change `length`'], ['`flatten`', 'recurse into arrays', 'depth limit'], ['`deepClone`', 'recurse into objects', 'cycles, `Map`, `Set`'], ['`promiseAll`', 'store by index, count down', 'empty input, first rejection']] },
    { t: 'h', text: 'Concept questions, rapid-fire' },
    { t: 'analogy', title: 'In real life', text: 'An output puzzle is like tracing a train timetable. You do not guess where the train ends up: you move it one station at a time and write down each stop.' },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Close this page and write `debounce`, `once` and `promiseAll` from memory in a file, then test them with Node. You are done when `promiseAll([1, Promise.resolve(2)])` gives `[1, 2]`, `promiseAll([])` resolves immediately, and a function wrapped in `once` logs only one time.' },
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
    { t: 'callout', kind: 'remember', title: 'Your next steps', text: "Re-write each puzzle without looking, predict, then run in the console or Node. Build a small project (todo with fetch, debounce search, localStorage) to feel it. Then move on to **TypeScript** and **React**: they assume everything in this topic." },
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
