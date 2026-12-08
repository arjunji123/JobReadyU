// String.raw keeps Python backslashes such as \n exactly as written.
const py = String.raw;

export default {
  id: 'python', title: 'Python', icon: 'python', color: '#3776ab', desc: 'The favourite language for AI, data and automation.', level: 'Beginner',
  lectures: [
{
  id: 'getting-started', title: 'Your First Program: Setup, Variables, Input & Output', minutes: 23, part: 'Part 1 · Foundations',
  summary: 'Install Python, run your first file, store values in variables and talk to the user.',
  blocks: [
    { t: 'h', text: 'What programming actually is' },
    { t: 'p', text: "A **program** is a list of instructions written in a text file. A computer follows them one by one, exactly as written. **Python** is a language for writing those instructions. It reads close to plain English, which is why it is the usual first language, and also a serious tool for AI, data work, automation and web backends." },
    { t: 'p', text: "The computer does not understand your text directly. A program called the **interpreter** reads your Python code and carries it out. When people say \"install Python\", they mean \"install the interpreter\"." },
    { t: 'diagram', kind: 'flow', title: 'What happens when you run a file', steps: [
      { label: 'hello.py', sub: 'text you wrote', tone: 'violet' },
      { label: 'Compile', sub: 'to bytecode', tone: 'cyan' },
      { label: 'Interpreter', sub: 'runs bytecode', tone: 'amber' },
      { label: 'Result', sub: 'on your screen', tone: 'green' }
    ], caption: 'Bytecode is a compact internal form of your code. Python creates it for you automatically.' },
    { t: 'analogy', title: 'A very literal cook', text: "A program is a recipe and the interpreter is a cook who never guesses. If step 3 says \"add the eggs\" and you never said to buy eggs, the cook stops right there and complains. That complaint is an **error message**, and it is your best friend." },

    { t: 'h', text: 'Installing Python' },
    { t: 'p', text: "Use the newest stable version of **Python 3** (3.15 at the time of writing, and 3.14 is just as good for learning). Python 2 is dead, so ignore any tutorial where `print` has no brackets." },
    { t: 'table', title: 'Install and check, per operating system', head: ['System', 'How to install', 'Command to type'], rows: [
      ['Windows', '"Python install manager" from the Microsoft Store or python.org', '`python` or `py`'],
      ['macOS', 'Installer from python.org', '`python3`'],
      ['Linux', 'Usually preinstalled; otherwise your package manager', '`python3`']
    ] },
    { t: 'p', text: "To check it worked, open a **terminal**: a window where you type commands as text. On Windows search for \"Terminal\" or \"PowerShell\"; on macOS and Linux open \"Terminal\". Then type the command below and press Enter." },
    { t: 'code', lang: 'bash', title: 'Check the installed version', code: py`python3 --version
# Windows: python --version`, output: 'Python 3.15.0' },
    { t: 'callout', kind: 'info', title: 'python or python3?', text: "In these notes we write `python3`. On Windows type `python` instead. Your exact version number may differ, and that is fine." },
    { t: 'p', text: "You also need an **editor** to write code in. **VS Code** (free) with the official Python extension is a safe choice. Do not use Word: it saves hidden formatting that Python cannot read." },

    { t: 'h', text: 'Two ways to run Python' },
    { t: 'p', text: "The first way is the **REPL** (read, evaluate, print, loop). Type `python3` with nothing after it. You get a `>>>` prompt. Each line you type runs immediately. It is perfect for trying small things. Type `exit()` to leave." },
    { t: 'code', lang: 'python', title: 'A REPL session', code: py`>>> 2 + 3
5
>>> "ha" * 3
'hahaha'
>>> exit()`, notes: [
      { line: 1, text: 'The >>> is typed by Python, not by you' },
      { line: 2, text: 'The REPL shows the result without you asking' },
      { line: 3, text: 'Text in quotes can be repeated with *' }
    ] },
    { t: 'p', text: "The second way, the one you will use for real work, is a **script**: a file ending in `.py`. Create a folder, save the code below as `hello.py` inside it, move your terminal into that folder with `cd folder-name` (\"change directory\"), then run it." },
    { t: 'code', lang: 'python', title: 'hello.py', code: py`# My first program
print("Hello, world!")
print("I am learning Python.")`, notes: [
      { line: 1, text: 'A line starting with # is a comment: a note for humans, ignored by Python' },
      { line: 2, text: 'print() shows text on the screen' }
    ], output: 'Hello, world!\nI am learning Python.' },
    { t: 'code', lang: 'bash', title: 'Run the file', code: py`python3 hello.py` },
    { t: 'p', text: "`print` is a **function**: a named action you can ask Python to perform. You **call** it by writing its name followed by brackets, and what you put inside the brackets is the **argument** (the information it works on). You will write your own functions in the *Functions* lecture." },

    { t: 'h', text: 'Variables: names for values' },
    { t: 'p', text: "A **value** is a piece of data, such as `21` or `\"Asha\"`. A **variable** is a name that refers to a value, so you can use it later. You create one with `=`, which means \"make this name point to this value\". It does not mean \"equals\" as in maths." },
    { t: 'code', lang: 'python', title: 'Creating and changing variables', code: py`name = "Asha"
age = 21
print(name, age)

age = age + 1
print(name, age)`, notes: [
      { line: 1, text: 'Name on the left, value on the right' },
      { line: 3, text: 'print accepts several items and puts a space between them' },
      { line: 5, text: 'Right side is worked out first, then the name is re-pointed' }
    ], output: 'Asha 21\nAsha 22' },
    { t: 'diagram', kind: 'cells', title: 'Names point at values', rows: [
      { label: 'names', cells: ['name', 'age'] },
      { label: 'values', cells: ['"Asha"', '22'], highlight: [1] }
    ], caption: 'After `age = age + 1`, the name `age` points to a new value, 22.' },
    { t: 'hand', text: "Read `age = age + 1` from right to left. First Python looks up what `age` is now (21) and adds 1. Only then does it move the name `age` onto the answer. In maths that line is nonsense. In code it is an everyday instruction." },
    { t: 'list', items: [
      'Names may use letters, digits and `_`, but cannot start with a digit.',
      'Names are case-sensitive: `age` and `Age` are different.',
      'Use `snake_case` for readability: `total_price`, not `TotalPrice` or `tp`.',
      'Do not use words Python reserves for itself (called **keywords**), such as `if`, `for` or `class`.',
      'Avoid naming a variable `print`, `list` or `str`: you would hide the built-in tool with that name.'
    ] },

    { t: 'h', text: 'The basic data types' },
    { t: 'p', text: "Every value has a **type**, which decides what you can do with it. You never declare types in Python: it looks at the value and knows. This is called **dynamic typing**. The built-in `type()` function tells you what you have." },
    { t: 'table', title: 'The types you meet first', head: ['Type', 'Meaning', 'Examples'], rows: [
      ['`int`', 'Whole number, as large as memory allows', '`7`, `-3`, `1_000_000`'],
      ['`float`', 'Number with a decimal point', '`3.14`, `2.0`'],
      ['`str`', 'Text (a "string")', '`"hi"`, `\'hi\'`'],
      ['`bool`', 'True or false', '`True`, `False`'],
      ['`NoneType`', '"No value here"', '`None`']
    ] },
    { t: 'code', lang: 'python', title: 'Asking for the type', code: py`print(type(7))
print(type(7.0))
print(type("7"))
print(type(7 > 3))
print(type(None))`, notes: [
      { line: 3, text: 'Quotes make it text, even though it looks like a number' },
      { line: 4, text: 'A comparison produces True or False' }
    ], output: "<class 'int'>\n<class 'float'>\n<class 'str'>\n<class 'bool'>\n<class 'NoneType'>" },
    { t: 'callout', kind: 'warn', title: 'Decimals are approximate', text: "`0.1 + 0.2` gives `0.30000000000000004`. Floats are stored in binary, which cannot hold 0.1 exactly. This happens in most languages. For money, store whole paise as an `int`, or use the `decimal` module (modules are explained later)." },

    { t: 'h', text: 'Input: asking the user' },
    { t: 'p', text: "`input()` shows a message, waits for the user to type and press Enter, and hands back what they typed. The important catch: it **always gives you a string**, even if they typed digits. To do maths, **convert** it with `int()` or `float()`." },
    { t: 'code', lang: 'python', title: 'age.py', code: py`name = input("Your name: ")
age_text = input("Your age: ")
age = int(age_text)

print(f"Hi {name}!")
print(f"Next year you will be {age + 1}.")`, notes: [
      { line: 2, text: 'age_text is a str such as "21"' },
      { line: 3, text: 'int() turns the text into a number' },
      { line: 5, text: 'The f before the quote makes an f-string' },
      { line: 6, text: 'Anything inside { } is calculated and placed into the text' }
    ], output: 'Your name: Ravi\nYour age: 20\nHi Ravi!\nNext year you will be 21.' },
    { t: 'compare', left: { title: 'Without conversion', tone: 'bad', lang: 'python', code: 'age = input("Age: ")  # user types 20\nprint(age + 1)\n# TypeError' }, right: { title: 'With conversion', tone: 'good', lang: 'python', code: 'age = int(input("Age: "))\nprint(age + 1)\n# 21' } },
    { t: 'hand', text: "Imagine everything from `input()` arriving wrapped in quotes. Type 20 and your program receives `\"20\"`: the characters 2 and 0, not the number twenty. `int()` is the unwrapping step." },
    { t: 'table', title: 'Converting between types', head: ['Call', 'Result', 'Note'], rows: [
      ['`int("42")`', '`42`', 'Text to whole number'],
      ['`int(3.9)`', '`3`', 'Cuts off the decimals, no rounding'],
      ['`float("2.5")`', '`2.5`', 'Text to decimal'],
      ['`str(42)`', '`"42"`', 'Number to text'],
      ['`int("abc")`', 'error', '`ValueError`: not a number']
    ] },

    { t: 'h', text: 'Output: making print look good' },
    { t: 'code', lang: 'python', title: 'Formatting output', code: py`price = 1234.5
qty = 3

print("Total:", price * qty)
print(f"Total: {price * qty:.2f}")
print(f"Total: {price * qty:,.2f}")
print("2026", "12", "07", sep="-")
print("Loading", end="... ")
print("done")`, notes: [
      { line: 5, text: ':.2f means show 2 digits after the point' },
      { line: 6, text: 'The comma adds thousands separators' },
      { line: 7, text: 'sep replaces the space between items' },
      { line: 8, text: 'end replaces the line break at the end' }
    ], output: 'Total: 3703.5\nTotal: 3703.50\nTotal: 3,703.50\n2026-12-07\nLoading... done' },

    { t: 'h', text: 'Reading error messages' },
    { t: 'p', text: "You will see errors every day. Do not panic and do not skim. Python prints a **traceback**: where it happened, then the kind of error. **Read the last line first.**" },
    { t: 'code', lang: 'text', title: 'A typical traceback', code: py`Traceback (most recent call last):
  File "age.py", line 4, in <module>
    print(agee + 1)
          ^^^^
NameError: name 'agee' is not defined. Did you mean: 'age'?`, notes: [
      { line: 2, text: 'Which file and which line' },
      { line: 4, text: 'The carets point at the exact spot' },
      { line: 5, text: 'Error type, explanation and often a suggested fix' }
    ] },
    { t: 'table', title: 'Errors beginners meet first', head: ['Error', 'Usual cause'], rows: [
      ['`SyntaxError`', 'Broken grammar: missing quote or bracket'],
      ['`NameError`', 'Misspelled name, or used before it was created'],
      ['`TypeError`', 'Mixing types, such as `"5" + 1`'],
      ['`ValueError`', 'Right type, bad value, such as `int("five")`']
    ] },
    { t: 'hand', text: "Type the examples yourself instead of copying them. Your fingers learn the syntax, and your mistakes teach you more than my correct code ever will." },
    { t: 'h3', text: 'What the interpreter does with three lines' },
    { t: 'steps', items: [
      { title: 'Line 1: age_text = input("Age: ")', text: 'Python prints `Age: ` and stops. You type `20` and press Enter. The name `age_text` now points to the string `"20"`.' },
      { title: 'Line 2: age = int(age_text)', text: 'The right side runs first. `int` reads the characters `2` and `0` and builds the number `20`. The name `age` points to it. `age_text` is still the string.' },
      { title: 'Line 3: print(age + 1)', text: 'Python looks up `age` (20), adds 1 to get 21, then hands 21 to `print`, which shows it. The value 21 is not stored anywhere, so `age` is still 20.' }
    ] },
    { t: 'table', title: 'Which tool when you want to...', head: ['You want to', 'Use', 'Small example'], rows: [
      ['Show something', '`print`', '`print("Total:", total)`'],
      ['Ask for something', '`input`', '`name = input("Name: ")`'],
      ['Check what a value is', '`type`', '`type("5")` is `str`'],
      ['Turn text into a number', '`int` or `float`', '`float("99.5")`'],
      ['Round a number for a calculation', '`round`', '`round(3.14159, 2)` is `3.14`'],
      ['Read the built-in manual', '`help`', '`help(print)` in the REPL']
    ] },
    { t: 'h', text: 'Put it together: a bill splitter' },
    { t: 'p', text: "Here is a complete, useful program built only from what you have seen. Before reading the notes, try to say what each line does. Then type it, run it and change it." },
    { t: 'code', lang: 'python', title: 'split_bill.py', code: py`# Split a restaurant bill between friends
bill = float(input("Bill amount: "))
tip_percent = float(input("Tip percent: "))
people = int(input("How many people: "))

tip = bill * tip_percent / 100
total = bill + tip
share = total / people

print(f"Tip: {tip:.2f}")
print(f"Total: {total:.2f}")
print(f"Each person pays {share:.2f}")`, notes: [
      { line: 2, text: 'Ask and convert in one step: input runs first, then float' },
      { line: 4, text: 'People must be a whole number, so int' },
      { line: 8, text: 'The / operator divides' },
      { line: 12, text: 'Round only when showing, not while calculating' }
    ], output: 'Bill amount: 900\nTip percent: 10\nHow many people: 3\nTip: 90.00\nTotal: 990.00\nEach person pays 330.00' },
    { t: 'diagram', kind: 'flow', title: 'The shape of most programs', steps: [
      { label: 'Input', sub: 'bill, tip, people', tone: 'violet' },
      { label: 'Process', sub: 'the arithmetic', tone: 'amber' },
      { label: 'Output', sub: 'print results', tone: 'green' }
    ], caption: 'When a task feels big, split it into these three parts first.' },
    { t: 'h3', text: 'Comments that help' },
    { t: 'p', text: "Use comments to explain **why** you did something, not to repeat what the code already says. `age = 21  # set age to 21` adds nothing. `limit = 18  # minimum age by company policy` tells the reader something the code cannot. Good variable names remove the need for many comments." },
    { t: 'table', title: 'First-week mistakes and fixes', head: ['You wrote', 'Problem', 'Write instead'], rows: [
      ['`print("hi)`', 'quote never closed', '`print("hi")`'],
      ['`Print("hi")`', 'wrong capital letter', '`print("hi")`'],
      ['`  x = 1` at top level', 'unexpected indentation', '`x = 1`'],
      ['`"Age: " + 21`', 'text plus number', '`f"Age: {21}"`'],
      ['`print(x)` before `x = 5`', 'used before created', 'assign first']
    ] },
    { t: 'callout', kind: 'tip', title: 'Run often', text: "Write two or three lines, save, run. When something breaks, you know it is in the lines you just added. Writing fifty lines before the first run makes finding the mistake much harder." },
    { t: 'h3', text: 'Practise before moving on' },
    { t: 'list', ordered: true, items: [
      'Ask for a name and a city, then print one sentence using both.',
      'Ask for a temperature in Celsius and print it in Fahrenheit: multiply by 9, divide by 5, add 32.',
      'Ask for a number of days and print how many hours and minutes that is.',
      'Break one of your programs on purpose and read the traceback it gives you.'
    ] },
    { t: 'quiz', q: 'A user types 5 when asked. What does `input("n: ") * 3` give?', options: ['15', "'555'", 'A TypeError', "'15'"], answer: 1, why: '`input` returns the string "5". A string multiplied by 3 is the string repeated three times.' },
    { t: 'quiz', q: 'Which variable name is valid and follows Python style?', options: ['`2nd_score`', '`second score`', '`second_score`', '`class`'], answer: 2, why: 'Names cannot start with a digit or contain spaces, and `class` is a keyword.' },
    { t: 'qa', title: 'Interview questions', items: [
      { q: 'Is Python compiled or interpreted?', a: 'Both, in a sense. The standard implementation (CPython) first compiles source to bytecode, then a virtual machine interprets that bytecode. There is no separate build step for you.' },
      { q: 'What does dynamically typed mean? Is Python weakly typed?', a: 'Types belong to values and are checked while the program runs; names can be re-pointed to any type. Python is still **strongly** typed: `"5" + 1` raises `TypeError` instead of guessing.' }
    ] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Write `trip.py` that asks for a distance in km, the km your bike runs per litre, and the petrol price per litre. Print the fuel needed and the cost, both with 2 decimals. A correct run with `150`, `45` and `105` prints `Fuel: 3.33 L` and `Cost: 350.00`. If you get a `TypeError`, you forgot to convert one of the inputs." },
    { t: 'keypoints', items: [
      'The interpreter runs your `.py` file line by line; the REPL runs one line at a time.',
      'A variable is a name pointing at a value; `=` assigns.',
      'Core types: `int`, `float`, `str`, `bool`, `None`.',
      '`input()` always returns a string; convert with `int()` or `float()`.',
      'f-strings (`f"Hi {name}"`) are the clean way to build text.',
      'Read the last line of a traceback first.'
    ] }
  ]
},
{
  id: 'conditions-and-loops', title: 'Operators, Conditions & Loops', minutes: 22, part: 'Part 1 · Foundations',
  summary: 'Make decisions with if, repeat work with for and while, and avoid the classic traps.',
  blocks: [
    { t: 'h', text: 'Operators: doing things with values' },
    { t: 'p', text: "An **operator** is a symbol that combines values, like `+`. Any piece of code that produces a value, such as `price * 2`, is called an **expression**." },
    { t: 'table', title: 'Arithmetic operators', head: ['Operator', 'Meaning', 'Example', 'Result'], rows: [
      ['`+ - *`', 'add, subtract, multiply', '`6 * 7`', '`42`'],
      ['`/`', 'divide (always a float)', '`10 / 2`', '`5.0`'],
      ['`//`', 'floor division (round down)', '`17 // 5`', '`3`'],
      ['`%`', 'remainder ("modulo")', '`17 % 5`', '`2`'],
      ['`**`', 'power', '`2 ** 10`', '`1024`']
    ] },
    { t: 'code', lang: 'python', title: 'Division and remainder in real life', code: py`total_minutes = 135
hours = total_minutes // 60
minutes = total_minutes % 60
print(f"{hours}h {minutes}m")

print(10 % 2 == 0)
print(-7 // 2)

score = 50
score += 10
score *= 2
print(score)`, notes: [
      { line: 2, text: 'How many whole hours fit' },
      { line: 3, text: 'What is left over' },
      { line: 6, text: 'Remainder 0 when divided by 2 means the number is even' },
      { line: 7, text: 'Floor goes DOWN, so -3.5 becomes -4' },
      { line: 10, text: 'Short for score = score + 10' }
    ], output: '2h 15m\nTrue\n-4\n120' },
    { t: 'h3', text: 'Comparison and logical operators' },
    { t: 'p', text: "**Comparisons** (`==`, `!=`, `<`, `>`, `<=`, `>=`) answer a question with `True` or `False`. Remember: `=` stores a value, `==` asks \"are these equal?\". **Logical operators** `and`, `or`, `not` combine those answers." },
    { t: 'table', title: 'and, or, not', head: ['`a`', '`b`', '`a and b`', '`a or b`'], rows: [
      ['True', 'True', 'True', 'True'],
      ['True', 'False', 'False', 'True'],
      ['False', 'True', 'False', 'True'],
      ['False', 'False', 'False', 'False']
    ] },
    { t: 'code', lang: 'python', title: 'Chaining, short-circuit and truthiness', code: py`age = 25
print(18 <= age < 60)

name = ""
print(name or "Guest")

items = 0
print(items != 0 and 100 / items > 5)`, notes: [
      { line: 2, text: 'Python lets you chain comparisons like in maths' },
      { line: 5, text: 'An empty string counts as false, so "Guest" is picked' },
      { line: 8, text: 'The left side is False, so the division is never run' }
    ], output: 'True\nGuest\nFalse' },
    { t: 'p', text: "**Short-circuit** means Python stops as soon as the answer is known. Also, `and`/`or` hand back one of the actual values, not necessarily `True` or `False`." },
    { t: 'callout', kind: 'remember', title: 'Truthy and falsy', text: "Any value can be used as a condition. These count as **false**: `False`, `None`, `0`, `0.0`, `\"\"` (empty text) and empty collections. Everything else counts as **true**." },

    { t: 'h', text: 'Conditions: if, elif, else' },
    { t: 'p', text: "An `if` statement runs a block of code only when a condition is true. A **block** is a group of lines that belong together. Python marks a block by **indentation**: spaces at the start of the line, 4 by convention. The line that opens a block ends with a colon." },
    { t: 'code', lang: 'python', title: 'Grading', code: py`marks = 72

if marks >= 90:
    grade = "A"
elif marks >= 70:
    grade = "B"
elif marks >= 40:
    grade = "C"
else:
    grade = "F"

print(f"Grade: {grade}")`, notes: [
      { line: 3, text: 'Condition, then a colon' },
      { line: 4, text: 'Indented 4 spaces: belongs to the if' },
      { line: 5, text: 'Checked only if the first test was false' },
      { line: 9, text: 'Catches everything else; has no condition' },
      { line: 12, text: 'Not indented: runs in every case' }
    ], output: 'Grade: B' },
    { t: 'diagram', kind: 'flow', direction: 'col', title: 'Only the first true branch runs', steps: [
      { label: 'marks >= 90?', sub: 'no', tone: 'gray' },
      { label: 'marks >= 70?', sub: 'yes: grade = "B"', tone: 'green' },
      { label: 'rest skipped', sub: 'elif and else ignored', tone: 'gray' },
      { label: 'print grade', tone: 'violet' }
    ] },
    { t: 'callout', kind: 'mistake', title: 'Order matters', text: "If you test `marks >= 40` first, a student with 95 gets a C. Put the strictest condition first." },
    { t: 'h3', text: 'Short forms: conditional expression and match' },
    { t: 'code', lang: 'python', title: 'One-line choice and match', code: py`age = 16
status = "adult" if age >= 18 else "minor"
print(status)

command = "stop"
match command:
    case "start":
        print("Engine on")
    case "stop" | "quit":
        print("Engine off")
    case _:
        print("Unknown command")`, notes: [
      { line: 2, text: 'value_if_true if condition else value_if_false' },
      { line: 6, text: 'match compares one value against patterns (Python 3.10+)' },
      { line: 9, text: '| means "either of these"' },
      { line: 11, text: '_ is the catch-all case' }
    ], output: 'minor\nEngine off' },

    { t: 'h', text: 'Loops: doing something again and again' },
    { t: 'p', text: "A **for loop** runs a block once for each item in a sequence. The simplest sequence of numbers comes from `range()`. Each round of a loop is called an **iteration**." },
    { t: 'code', lang: 'python', title: 'for with range', code: py`for i in range(3):
    print("Round", i)

total = 0
for n in range(1, 6):
    total += n
print("Sum:", total)

for n in range(10, 0, -3):
    print(n, end=" ")`, notes: [
      { line: 1, text: 'range(3) gives 0, 1, 2: it starts at 0 and stops BEFORE 3' },
      { line: 5, text: 'range(start, stop): stop is not included' },
      { line: 6, text: 'This pattern of building up a result is called accumulating' },
      { line: 9, text: 'The third number is the step; negative counts down' }
    ], output: 'Round 0\nRound 1\nRound 2\nSum: 15\n10 7 4 1 ' },
    { t: 'p', text: "A `for` loop can also walk through text, or through a **list**: an ordered collection written in square brackets. Lists get a full lecture soon; for now, think \"several values in a row\"." },
    { t: 'code', lang: 'python', title: 'Looping over items', code: py`for letter in "Hi":
    print(letter)

cities = ["Pune", "Delhi", "Kochi"]
for number, city in enumerate(cities, start=1):
    print(f"{number}. {city}")`, notes: [
      { line: 4, text: 'A list of three strings' },
      { line: 5, text: 'enumerate gives a counter AND the item each time' }
    ], output: 'H\ni\n1. Pune\n2. Delhi\n3. Kochi' },
    { t: 'h3', text: 'while: repeat as long as something is true' },
    { t: 'p', text: "Use `for` when you know what you are looping over. Use `while` when you only know the stopping condition, such as \"until the user types a valid number\"." },
    { t: 'code', lang: 'python', title: 'Keep asking until valid', code: py`while True:
    text = input("Enter a number: ")
    if text.isdigit():
        break
    print("Digits only, please.")

print("You entered", int(text))`, notes: [
      { line: 1, text: 'Loops forever until something stops it' },
      { line: 3, text: 'text.isdigit() asks the string "are you all digits?"' },
      { line: 4, text: 'break leaves the loop immediately' }
    ], output: 'Enter a number: ten\nDigits only, please.\nEnter a number: 10\nYou entered 10' },
    { t: 'p', text: "The `something.action()` form, as in `text.isdigit()`, is a **method**: a function that belongs to a value." },
    { t: 'table', title: 'Loop control words', head: ['Keyword', 'What it does'], rows: [
      ['`break`', 'Exit the loop right now'],
      ['`continue`', 'Skip the rest of this round, start the next'],
      ['`else` on a loop', 'Runs only if the loop finished **without** `break`'],
      ['`pass`', 'Do nothing; a placeholder where a block is required']
    ] },
    { t: 'code', lang: 'python', title: 'continue, break and loop else', code: py`for n in range(2, 12):
    if n % 2 == 0:
        continue
    for divisor in range(3, n):
        if n % divisor == 0:
            break
    else:
        print(n, "is prime")`, notes: [
      { line: 3, text: 'Skip even numbers' },
      { line: 4, text: 'A loop inside a loop is called a nested loop' },
      { line: 7, text: 'Lined up with "for": runs when no divisor caused a break' }
    ], output: '3 is prime\n5 is prime\n7 is prime\n11 is prime' },
    { t: 'hand', text: "Read a loop's `else` as \"no break happened\". The inner loop goes hunting for a divisor. If it finds one, it breaks and the `else` is skipped. If it runs out without finding any, the number is prime." },
    { t: 'callout', kind: 'warn', title: 'Infinite loops', text: "A `while` loop whose condition never becomes false runs forever. Make sure something inside the loop changes. If your program hangs, press `Ctrl + C` to stop it." },
    { t: 'h3', text: 'Tracing a loop by hand' },
    { t: 'diagram', kind: 'cells', title: 'total as the loop adds 1 to 5', rows: [
      { label: 'n', cells: [1, 2, 3, 4, 5] },
      { label: 'total', cells: [1, 3, 6, 10, 15], highlight: [4] }
    ], caption: 'When a loop surprises you, write this table on paper, one column per round.' },
    { t: 'analogy', title: 'for vs while', text: "`for` is washing each plate in a stack: you stop when the stack is done. `while` is stirring until the sugar dissolves: you do not know how many stirs, only the condition to check." },
    { t: 'hand', text: "Off-by-one errors are the classic loop bug. When in doubt, print the first and last value your range produces." },
    { t: 'h3', text: 'Walkthrough: one pass at a time' },
    { t: 'p', text: "A loop with a condition inside is where beginners lose track. The cure is a **trace**: a table with one row per pass, showing every variable. Take this code, which adds up only the even prices." },
    { t: 'code', lang: 'python', title: 'Add up the even prices', code: py`total = 0
for price in [15, 20, 7, 40]:
    if price % 2 == 0:
        total += price
print(total)`, output: '60', notes: [
      { line: 1, text: 'Start the running total before the loop, not inside it' },
      { line: 3, text: 'Remainder 0 after dividing by 2 means even' },
      { line: 5, text: 'No indent, so this runs once, after the loop ends' }
    ] },
    { t: 'table', title: 'The trace', head: ['Pass', 'price', 'price % 2 == 0', 'total after the pass'], rows: [
      ['1', '15', 'False', '0'],
      ['2', '20', 'True', '20'],
      ['3', '7', 'False', '20'],
      ['4', '40', 'True', '60']
    ] },
    { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Usual cause', 'Fix'], rows: [
      ['`SyntaxError` on an `if` line', 'Missing `:` or `=` used instead of `==`', 'Add the colon; compare with `==`'],
      ['`IndentationError`', 'A block is not indented, or tabs and spaces are mixed', 'Use 4 spaces everywhere'],
      ['The total is only the last item', '`total = 0` sits inside the loop', 'Move it above the loop'],
      ['The loop never ends', 'Nothing inside changes the `while` condition', 'Update the variable, or `break`'],
      ['The last number is missing', '`range` stops before its end', 'Use `range(1, n + 1)`']
    ] },
    { t: 'h', text: 'Operator order and membership' },
    { t: 'p', text: "When one line has several operators, Python follows a fixed order called **precedence**. You do not need to memorise the full list. Learn the top of it and use brackets whenever a reader might hesitate." },
    { t: 'table', title: 'Precedence, strongest first', head: ['Level', 'Operators'], rows: [
      ['1', '`**`'],
      ['2', '`*`, `/`, `//`, `%`'],
      ['3', '`+`, `-`'],
      ['4', 'comparisons, `in`, `is`'],
      ['5', '`not`, then `and`, then `or`']
    ] },
    { t: 'code', lang: 'python', title: 'Precedence, in and None', code: py`print(2 + 3 * 4)
print((2 + 3) * 4)

role = "editor"
print(role in ["admin", "editor"])
print(role == "admin" or "editor")

winner = None
print(winner is None)`, notes: [
      { line: 1, text: 'Multiplication happens first' },
      { line: 5, text: 'in asks whether the value is one of these' },
      { line: 6, text: 'Classic bug: this is (role == "admin") or "editor"' },
      { line: 9, text: 'Test for None with is' }
    ], output: "14\n20\nTrue\neditor\nTrue" },
    { t: 'hand', text: "That `or \"editor\"` line catches almost everyone. English lets you say \"if the role is admin or editor\". Python reads two separate questions: is the role `\"admin\"`? And is the text `\"editor\"` non-empty? The second is always yes. Write `role in [\"admin\", \"editor\"]`." },
    { t: 'h', text: 'Writing clearer conditions' },
    { t: 'p', text: "You can put an `if` inside another `if` (**nesting**), but each level makes the code harder to follow. Often you can combine conditions with `and`, or handle the bad cases first." },
    { t: 'codetabs', tabs: [
      { label: 'Nested', lang: 'python', code: py`age = 20
has_ticket = True

if age >= 18:
    if has_ticket:
        print("Enter")
    else:
        print("Buy a ticket")
else:
    print("Adults only")` },
      { label: 'Flat', lang: 'python', code: py`age = 20
has_ticket = True

if age < 18:
    print("Adults only")
elif not has_ticket:
    print("Buy a ticket")
else:
    print("Enter")` }
    ] },
    { t: 'h', text: 'Three loop patterns worth memorising' },
    { t: 'p', text: "A large share of beginner problems are one of these: **count** the items that match, **search** for the first match, or find the **best** item." },
    { t: 'code', lang: 'python', title: 'Count, search, best', code: py`marks = [45, 82, 33, 91, 67]

passed = 0
for mark in marks:
    if mark >= 40:
        passed += 1
print("Passed:", passed)

for mark in marks:
    if mark > 80:
        print("First above 80:", mark)
        break

highest = marks[0]
for mark in marks:
    if mark > highest:
        highest = mark
print("Highest:", highest)`, notes: [
      { line: 3, text: 'Start the counter BEFORE the loop, or it resets every round' },
      { line: 12, text: 'Stop as soon as the answer is found' },
      { line: 14, text: 'Start from a real item, not 0: values could all be negative' }
    ], output: 'Passed: 4\nFirst above 80: 82\nHighest: 91' },
    { t: 'p', text: "Python has built-ins that do some of this, such as `max(marks)`. Writing the loop yourself first teaches you what the built-in does, and interviewers often ask for it." },
    { t: 'h3', text: 'Practise' },
    { t: 'list', ordered: true, items: [
      '**FizzBuzz**: print 1 to 30, but print "Fizz" for multiples of 3, "Buzz" for multiples of 5 and "FizzBuzz" for both. Test for both first.',
      'Print the multiplication table of a number the user types.',
      'Make a guessing game: keep asking until the guess matches a secret number, saying "higher" or "lower".'
    ] },
    { t: 'code', lang: 'python', title: 'One solution to FizzBuzz', code: py`for n in range(1, 16):
    if n % 15 == 0:
        print("FizzBuzz", end=" ")
    elif n % 3 == 0:
        print("Fizz", end=" ")
    elif n % 5 == 0:
        print("Buzz", end=" ")
    else:
        print(n, end=" ")`, notes: [
      { line: 2, text: 'Divisible by 15 means by both; it must be tested first' }
    ], output: '1 2 Fizz 4 Buzz Fizz 7 8 Fizz Buzz 11 Fizz 13 14 FizzBuzz ' },
    { t: 'quiz', q: 'How many times does `for i in range(2, 10, 3):` run?', options: ['2', '3', '4', '8'], answer: 1, why: 'It produces 2, 5 and 8. The next value, 11, is past the stop.' },
    { t: 'quiz', q: 'What does `print(0 or "" or "last")` show?', options: ['`True`', '`0`', '`last`', 'An error'], answer: 2, why: '`or` returns the first truthy value, or the final one. 0 and "" are falsy.' },
    { t: 'qa', title: 'Interview questions', items: [
      { q: 'What is the difference between `/` and `//`?', a: '`/` is true division and always returns a float. `//` floors the result toward negative infinity, so `-7 // 2` is `-4`.' },
      { q: 'What is the difference between `==` and `is`?', a: '`==` compares values. `is` checks whether two names refer to the very same object. Use `is` mainly with `None`: `if result is None`.' },
      { q: 'When does the `else` of a loop run?', a: 'When the loop ends normally (items run out or the `while` condition turns false). It is skipped if you leave through `break`.' }
    ] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Write an ATM menu with `while True`: options `1` show balance, `2` withdraw, `3` quit. Start with a balance of 1000. Refuse a withdrawal that is zero or larger than the balance. Correct behaviour: withdraw 300, show balance prints `700`, withdraw 900 prints a refusal and the balance stays `700`, and `3` ends the program." },
    { t: 'keypoints', items: [
      '`//` and `%` give the quotient and remainder.',
      '`==` compares; `=` assigns.',
      'Indentation defines blocks. Use 4 spaces.',
      'Only the first true branch of `if/elif/else` runs.',
      '`for` walks over a sequence; `while` repeats on a condition.',
      '`range(a, b)` stops before `b`.'
    ] }
  ]
},
{
  id: 'strings', title: 'Strings: Working with Text', minutes: 18, part: 'Part 2 · Data',
  summary: 'Indexing, slicing, the methods you use daily, f-string formatting and why text never changes in place.',
  blocks: [
    { t: 'h', text: 'Creating strings' },
    { t: 'p', text: "A **string** (type `str`) is a sequence of **characters**: letters, digits, spaces, symbols. Single and double quotes mean the same thing. Pick the one that avoids clashing with quotes inside the text." },
    { t: 'code', lang: 'python', title: 'Quotes and escapes', code: py`a = "It's fine"
b = 'She said "hi"'
c = "Line one\nLine two"
d = """Triple quotes
keep line breaks."""
path = r"C:\new\test"

print(a)
print(b)
print(c)
print(d)
print(path)`, notes: [
      { line: 3, text: '\\n is an escape sequence meaning "new line"' },
      { line: 4, text: 'Triple quotes let text span several lines' },
      { line: 6, text: 'r means raw: backslashes stay as plain backslashes' }
    ], output: 'It\'s fine\nShe said "hi"\nLine one\nLine two\nTriple quotes\nkeep line breaks.\nC:\\new\\test' },
    { t: 'table', title: 'Common escape sequences', head: ['Written', 'Means'], rows: [
      ['`\\n`', 'new line'],
      ['`\\t`', 'tab'],
      ['`\\\\`', 'one backslash'],
      ['`\\"`', 'a double quote inside a double-quoted string']
    ] },

    { t: 'h', text: 'Indexing and slicing' },
    { t: 'p', text: "Each character has a position number called an **index**. Counting starts at **0**. Negative indexes count from the end, so `-1` is the last character." },
    { t: 'diagram', kind: 'cells', title: 'word = "PYTHON"', rows: [
      { label: 'char', cells: ['P', 'Y', 'T', 'H', 'O', 'N'] },
      { label: 'index', cells: [0, 1, 2, 3, 4, 5] },
      { label: 'negative', cells: [-6, -5, -4, -3, -2, -1] }
    ] },
    { t: 'p', text: "A **slice** takes a part: `text[start:stop:step]`. As with `range`, `stop` is not included. Any part you leave out takes a sensible default." },
    { t: 'code', lang: 'python', title: 'Slicing', code: py`word = "PYTHON"

print(word[0], word[-1])
print(word[0:3])
print(word[3:])
print(word[::2])
print(word[::-1])
print(len(word))
print(word[2:100])`, notes: [
      { line: 4, text: 'Indexes 0, 1, 2. Index 3 is left out' },
      { line: 5, text: 'From 3 to the end' },
      { line: 6, text: 'Every second character' },
      { line: 7, text: 'Step -1 walks backwards: the classic reverse' },
      { line: 8, text: 'len() counts the characters' },
      { line: 9, text: 'Slices forgive out-of-range numbers; single indexes do not' }
    ], output: 'P N\nPYT\nHON\nPTO\nNOHTYP\n6\nTHON' },
    { t: 'hand', text: "Picture the slice numbers sitting on the gaps between letters, not on the letters. `word[0:3]` means \"cut at gap 0 and cut at gap 3\", so you get exactly 3 letters. That is why the stop position is left out." },
    { t: 'callout', kind: 'warn', title: 'IndexError', text: "`word[10]` raises `IndexError: string index out of range`. The last valid index is always `len(word) - 1`." },

    { t: 'h', text: 'Strings are immutable' },
    { t: 'p', text: "**Immutable** means a value cannot be changed after it is created. You cannot edit one character of a string. Every \"change\" builds a **new** string." },
    { t: 'code', lang: 'python', title: 'Methods return new strings', code: py`name = "asha"
name.upper()
print(name)

name = name.upper()
print(name)

new_name = "U" + name[1:]
print(new_name)`, notes: [
      { line: 2, text: 'The new string is created and then thrown away' },
      { line: 5, text: 'Keep the result by assigning it' },
      { line: 8, text: '+ joins strings (concatenation); name[0] = "U" would be an error' }
    ], output: 'asha\nASHA\nUSHA' },
    { t: 'hand', text: "Forgetting to store the result of a string method is the number one string bug. If nothing seems to change, look for a missing equals sign." },

    { t: 'h', text: 'The methods you will use every week' },
    { t: 'table', title: 'String method cheat-sheet', head: ['Method', 'Does', 'Example result'], rows: [
      ['`.strip()`', 'remove spaces at both ends', '`" hi ".strip()` → `"hi"`'],
      ['`.lower()` `.upper()`', 'change case', '`"Hi".lower()` → `"hi"`'],
      ['`.replace(a, b)`', 'swap text', '`"a-b".replace("-", "+")` → `"a+b"`'],
      ['`.split(sep)`', 'cut into a list', '`"a,b".split(",")` → `["a", "b"]`'],
      ['`sep.join(list)`', 'glue a list together', '`"-".join(["a","b"])` → `"a-b"`'],
      ['`.find(sub)`', 'first index, or -1', '`"hello".find("l")` → `2`'],
      ['`.count(sub)`', 'how many times', '`"hello".count("l")` → `2`'],
      ['`.startswith(x)`', 'True or False', '`"report.pdf".startswith("rep")`'],
      ['`.isdigit()`', 'only digits?', '`"42".isdigit()` → `True`']
    ] },
    { t: 'code', lang: 'python', title: 'Cleaning user input', code: py`raw = "  Asha.KUMAR@Example.COM  "

email = raw.strip().lower()
print(email)

user, domain = email.split("@")
print(user)
print(domain)

full_name = " ".join(user.split(".")).title()
print(full_name)

print("example" in email)`, notes: [
      { line: 3, text: 'Method chaining: each method works on the previous result' },
      { line: 6, text: 'split gives two pieces; we unpack them into two names' },
      { line: 10, text: 'Split on dots, join with spaces, capitalise each word' },
      { line: 13, text: 'in checks whether text appears inside other text' }
    ], output: 'asha.kumar@example.com\nasha.kumar\nexample.com\nAsha Kumar\nTrue' },
    { t: 'diagram', kind: 'flow', title: 'The chain, step by step', steps: [
      { label: '" Hi,YOU "', sub: 'raw input' },
      { label: '.strip()', sub: '"Hi,YOU"', tone: 'violet' },
      { label: '.lower()', sub: '"hi,you"', tone: 'cyan' },
      { label: '.split(",")', sub: "['hi', 'you']", tone: 'green' }
    ] },

    { t: 'h3', text: 'Walkthrough: pulling data out of one line' },
    { t: 'p', text: "Real work is often a line of text that holds several facts. Here is a line from a server log. We want the level, the user and the time taken as a number." },
    { t: 'code', lang: 'python', title: 'Parse a log line', code: py`line = "ERROR user=asha ms=1250\n"

parts = line.split()
print(parts)

level = parts[0]
user = parts[1].split("=")[1]
ms = int(parts[2].split("=")[1])
print(level, user, ms / 1000)`, output: "['ERROR', 'user=asha', 'ms=1250']\nERROR asha 1.25", notes: [
      { line: 3, text: 'split() with no argument cuts on any run of spaces and drops the newline' },
      { line: 7, text: '"user=asha" becomes ["user", "asha"]; index 1 is the value' },
      { line: 8, text: 'Text must become int before you can do maths' }
    ] },
    { t: 'table', title: 'split() and split(" ") are not the same', head: ['Input', '`.split()`', '`.split(" ")`'], rows: [
      ['`"a  b"` (two spaces)', "`['a', 'b']`", "`['a', '', 'b']`"],
      ['`" a "`', "`['a']`", "`['', 'a', '']`"],
      ['`""`', '`[]`', "`['']`"]
    ] },
    { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
      ['`TypeError: can only concatenate str (not "int") to str`', 'Joining text and a number with `+`', 'Use an f-string'],
      ['`TypeError: \'str\' object does not support item assignment`', 'Writing `s[0] = "A"`', 'Build a new string: `"A" + s[1:]`'],
      ['Two equal-looking strings are not equal', 'Hidden spaces, newline or different case', '`.strip().casefold()` on both; print with `repr()` to see them'],
      ['`ValueError: not enough values to unpack`', '`split` found no separator', 'Check with `in` first, or use `.partition()`']
    ] },
    { t: 'h', text: 'f-strings in depth' },
    { t: 'p', text: "You met **f-strings** in the first lecture. After the value you can add a `:` and a **format specification** to control width, alignment and decimals." },
    { t: 'code', lang: 'python', title: 'A neat receipt', code: py`items = [("Pen", 10, 3), ("Notebook", 55.5, 2)]

print(f"{'Item':<10}{'Qty':>4}{'Cost':>8}")
for name, price, qty in items:
    print(f"{name:<10}{qty:>4}{price * qty:>8.2f}")

ratio = 0.4567
print(f"{ratio:.1%}")
print(f"{7:03}")
total = 42
print(f"{total=}")`, notes: [
      { line: 1, text: 'Each (name, price, quantity) group is a tuple: next lecture' },
      { line: 3, text: '<10 left-aligns in 10 columns, >4 right-aligns in 4' },
      { line: 4, text: 'Each group is unpacked into three names' },
      { line: 8, text: '% multiplies by 100 and adds the sign' },
      { line: 9, text: '03 pads with zeros to width 3' },
      { line: 11, text: '= prints the expression and its value: great for debugging' }
    ], output: 'Item       Qty    Cost\nPen          3   30.00\nNotebook     2  111.00\n45.7%\n007\ntotal=42' },
    { t: 'p', text: "You may also see older styles: `\"Hi {}\".format(name)` and `\"Hi %s\" % name`. Read them, but write f-strings." },

    { t: 'h', text: 'Characters, codes and Unicode' },
    { t: 'p', text: "Python strings are **Unicode**: a standard that gives every character of every writing system a number, called a **code point**. `ord()` gives the number, `chr()` goes back. To save or send text it is **encoded** into bytes (small numbers from 0 to 255), usually with the **UTF-8** encoding." },
    { t: 'code', lang: 'python', title: 'Code points and bytes', code: py`print(ord("A"), ord("a"))
print(chr(66))

data = "café".encode("utf-8")
print(data)
print(len("café"), len(data))
print(data.decode("utf-8"))
print("apple" < "banana", "Zoo" < "apple")`, notes: [
      { line: 4, text: 'encode turns str into bytes' },
      { line: 6, text: '4 characters, but é needs 2 bytes' },
      { line: 8, text: 'Comparison uses code points: capitals come before small letters' }
    ], output: "65 97\nB\nb'caf\\xc3\\xa9'\n4 5\ncafé\nTrue True" },
    { t: 'hand', text: "A `str` is text as you read it. `bytes` is the same text packed for travel, because files and networks only carry bytes. You encode on the way out and decode on the way in. If an é turns into strange symbols, someone unpacked it with the wrong encoding." },
    { t: 'callout', kind: 'tip', title: 'Comparing without caring about case', text: "Convert both sides first: `a.casefold() == b.casefold()`. `casefold()` is a stronger `lower()` made for comparisons." },
    { t: 'callout', kind: 'tip', title: 'Building long text', text: "Adding to a string inside a big loop may copy it again and again. Collect the pieces in a list and call `\"\".join(pieces)` once at the end." },
    { t: 'analogy', title: 'Printed page', text: "A string is like a printed page. You cannot rub out one letter. You print a new page with the correction, and the old page stays as it was." },
    { t: 'h', text: 'Walking through a string' },
    { t: 'p', text: "Because a string is a sequence, everything you learned about `for` loops applies. Combine a loop with the character tests below to inspect text." },
    { t: 'table', title: 'Character tests', head: ['Method', 'True when'], rows: [
      ['`.isalpha()`', 'only letters'],
      ['`.isdigit()`', 'only digits'],
      ['`.isalnum()`', 'only letters or digits'],
      ['`.isspace()`', 'only spaces, tabs or newlines'],
      ['`.isupper()` / `.islower()`', 'the letters are all capital / small']
    ] },
    { t: 'code', lang: 'python', title: 'A password checker', code: py`password = "Monsoon2026"

has_upper = False
has_digit = False
for ch in password:
    if ch.isupper():
        has_upper = True
    if ch.isdigit():
        has_digit = True

if len(password) >= 8 and has_upper and has_digit:
    print("Strong enough")
else:
    print("Too weak")

vowels = 0
for ch in password.lower():
    if ch in "aeiou":
        vowels += 1
print("Vowels:", vowels)`, notes: [
      { line: 3, text: 'A flag: a True/False variable remembering whether we saw something' },
      { line: 5, text: 'ch takes each character in turn' },
      { line: 11, text: 'All three requirements must hold' },
      { line: 18, text: 'in "aeiou" is a neat way to test for a vowel' }
    ], output: 'Strong enough\nVowels: 3' },
    { t: 'h3', text: 'A few more useful methods' },
    { t: 'code', lang: 'python', title: 'Prefixes, padding and lines', code: py`filename = "report_2026.pdf"
print(filename.removesuffix(".pdf"))
print(filename.endswith((".pdf", ".docx")))

print("7".zfill(3), "hi".center(8, "*"))

block = "first\nsecond\nthird"
print(block.splitlines())

name, _, ext = filename.rpartition(".")
print(name, ext)`, notes: [
      { line: 2, text: 'Removes the ending only if it is there' },
      { line: 3, text: 'A bracketed group means "any of these"' },
      { line: 8, text: 'One list item per line' },
      { line: 10, text: 'Split at the LAST dot; _ is a name for a value we ignore' }
    ], output: "report_2026\nTrue\n007 ***hi***\n['first', 'second', 'third']\nreport_2026 pdf" },
    { t: 'callout', kind: 'mistake', title: 'strip is not "remove this word"', text: "`\"report.pdf\".strip(\".pdf\")` removes any of the characters `.`, `p`, `d`, `f` from both ends, which can eat more than you meant. To remove an exact ending use `removesuffix`." },
    { t: 'h3', text: 'Practise' },
    { t: 'list', ordered: true, items: [
      'Ask for a full name and print the initials, for example "A.K.".',
      'Count how many words are in a sentence.',
      'Check whether a word reads the same backwards.',
      'Hide a phone number so only the last four digits show: `******4321`.'
    ] },
    { t: 'quiz', q: 'What is `"developer"[-3:]`?', options: ['`"per"`', '`"dev"`', '`"ope"`', '`"r"`'], answer: 0, why: 'Start three from the end and go to the end: "per".' },
    { t: 'quiz', q: 'After `s = "hi"` and `s.replace("h", "b")`, what is `s`?', options: ['`"bi"`', '`"hi"`', '`None`', 'An error'], answer: 1, why: 'Strings are immutable. The new string was never stored.' },
    { t: 'qa', title: 'Interview questions', items: [
      { q: 'How do you check whether a string is a palindrome?', a: 'Normalise it, then compare with its reverse: `t = s.casefold()` and `t == t[::-1]`. Remove spaces and punctuation first if the question asks for it.' },
      { q: 'Why are strings immutable?', a: 'It makes them safe to share, lets Python cache their hash so they work as dictionary keys, and allows some memory reuse. The cost is that each change creates a new object.' },
      { q: 'Difference between `str` and `bytes`?', a: '`str` is a sequence of Unicode characters. `bytes` is a sequence of raw numbers 0 to 255. `encode` and `decode` convert between them.' }
    ] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Given `raw = \"  PUNE, mumbai ,Delhi  \"`, produce the string `Delhi | Mumbai | Pune`. You need `split`, `strip`, `title`, `sorted` and `join`. If your result starts with a space, you stripped the whole line but not each piece." },
    { t: 'keypoints', items: [
      'Indexes start at 0; `-1` is the last character.',
      '`s[a:b:c]` slices; `b` is excluded; `s[::-1]` reverses.',
      'Strings are immutable: keep the returned value.',
      '`split` and `join` are opposites.',
      'Format with `f"{value:>10.2f}"`.'
    ] }
  ]
},
{
  id: 'collections', title: 'Lists, Tuples, Sets & Dictionaries', minutes: 22, part: 'Part 2 · Data',
  summary: 'The four containers that hold almost all data in Python, how to choose between them, and the copying trap.',
  blocks: [
    { t: 'h', text: 'Why containers?' },
    { t: 'p', text: "One variable per value does not scale: nobody wants `student1`, `student2`, `student3`. A **collection** (or container) holds many values under one name. Python gives you four you will use constantly." },
    { t: 'table', title: 'The big four', head: ['Type', 'Written', 'Ordered?', 'Can change?'], rows: [
      ['`list`', '`[1, 2, 2]`', 'yes', 'yes'],
      ['`tuple`', '`(1, 2, 2)`', 'yes', 'no'],
      ['`set`', '`{1, 2}`', 'no', 'yes (no duplicates)'],
      ['`dict`', '`{"a": 1}`', 'insertion order', 'yes']
    ] },

    { t: 'h', text: 'Lists: your default choice' },
    { t: 'p', text: "A **list** is an ordered, changeable sequence. Indexing and slicing work exactly as with strings. Unlike strings, you can modify a list in place: it is **mutable**." },
    { t: 'code', lang: 'python', title: 'Changing a list', code: py`tasks = ["read", "code"]
tasks.append("test")
tasks.insert(0, "wake up")
tasks[1] = "read docs"
print(tasks)

last = tasks.pop()
print(last, tasks)

tasks.remove("code")
print(tasks, len(tasks))
print("read docs" in tasks)`, notes: [
      { line: 2, text: 'append adds one item at the end' },
      { line: 3, text: 'insert(position, item) shifts the others right' },
      { line: 4, text: 'Assigning to an index replaces that item' },
      { line: 7, text: 'pop removes and returns the last item' },
      { line: 10, text: 'remove deletes the first matching value' }
    ], output: "['wake up', 'read docs', 'code', 'test']\ntest ['wake up', 'read docs', 'code']\n['wake up', 'read docs'] 2\nTrue" },
    { t: 'code', lang: "python", title: "append adds one item, extend adds many", code: `cart = ["pen"]
cart.extend(["book", "bag"])
print(cart)

cart.append(["ink", "glue"])
print(cart)
print(len(cart))`, notes: [{ line: 2, text: "extend adds each item of the other list separately" }, { line: 5, text: "append adds the whole list as ONE item, so you get a list inside a list" }], output: `['pen', 'book', 'bag']
['pen', 'book', 'bag', ['ink', 'glue']]
4` },
    { t: 'code', lang: 'python', title: 'Sorting and summarising', code: py`scores = [72, 95, 60, 88]

print(sorted(scores))
print(scores)

scores.sort(reverse=True)
print(scores)

print(min(scores), max(scores), sum(scores))
print(scores[:2])
print(scores.sort())`, notes: [
      { line: 3, text: 'sorted() returns a NEW sorted list' },
      { line: 4, text: 'The original is untouched' },
      { line: 6, text: '.sort() rearranges the list itself' },
      { line: 11, text: '.sort() returns None. A very common surprise' }
    ], output: '[60, 72, 88, 95]\n[72, 95, 60, 88]\n[95, 88, 72, 60]\n60 95 315\n[95, 88]\nNone' },

    { t: 'h', text: 'The copying trap' },
    { t: 'p', text: "`b = a` does **not** copy a list. Both names point to the same object, so a change through one name is visible through the other." },
    { t: 'code', lang: 'python', title: 'Alias, shallow copy, deep copy', code: py`import copy

a = [1, 2]
b = a
c = a.copy()
a.append(3)
print(a, b, c)
print(a is b, a is c)

grid = [[0, 0], [0, 0]]
shallow = grid.copy()
deep = copy.deepcopy(grid)
grid[0][0] = 9
print(shallow)
print(deep)`, notes: [
      { line: 1, text: 'import brings in a ready-made toolbox (more in the Modules lecture)' },
      { line: 4, text: 'Second name for the same list' },
      { line: 5, text: 'A new list with the same items' },
      { line: 8, text: 'is asks: the very same object?' },
      { line: 11, text: 'Copies the outer list only; inner lists are still shared' },
      { line: 12, text: 'Copies everything, all the way down' }
    ], output: '[1, 2, 3] [1, 2, 3] [1, 2]\nTrue False\n[[9, 0], [0, 0]]\n[[0, 0], [0, 0]]' },
    { t: 'diagram', kind: 'graph', title: 'After b = a and c = a.copy()', nodes: [
      { id: 'a', label: 'a', x: 15, y: 20, tone: 'violet' },
      { id: 'b', label: 'b', x: 15, y: 55, tone: 'violet' },
      { id: 'c', label: 'c', x: 15, y: 90, tone: 'amber' },
      { id: 'one', label: '[1, 2, 3]', x: 75, y: 35, tone: 'green' },
      { id: 'two', label: '[1, 2]', x: 75, y: 90, tone: 'cyan' }
    ], edges: [
      { from: 'a', to: 'one', directed: true },
      { from: 'b', to: 'one', directed: true },
      { from: 'c', to: 'two', directed: true }
    ] },
    { t: 'hand', text: "A variable is a name tag, not a box. `b = a` ties a second tag onto the same list, and nothing is copied. That is why a change made through `a` shows up in `b`. Want a separate list? Ask for one with `a.copy()`." },
    { t: 'callout', kind: 'mistake', title: 'Building a grid', text: "`[[0] * 3] * 2` repeats the **same** inner list twice, so changing one row changes both. Write `[[0] * 3 for _ in range(2)]` instead (this compact loop form is a *list comprehension*, covered later; it makes a fresh row each time)." },

    { t: 'h', text: 'Tuples: fixed groups' },
    { t: 'p', text: "A **tuple** is like a list that cannot be changed. Use it for a small, fixed group of related values, such as a point `(x, y)`. **Unpacking** assigns each part to its own name." },
    { t: 'code', lang: 'python', title: 'Tuples and unpacking', code: py`point = (3, 4)
x, y = point
print(x, y)

x, y = y, x
print(x, y)

first, *rest = [10, 20, 30, 40]
print(first, rest)

single = (5,)
print(type(single), type((5)))`, notes: [
      { line: 2, text: 'Two names, two values' },
      { line: 5, text: 'Swap without a temporary variable' },
      { line: 8, text: '*rest collects whatever is left into a list' },
      { line: 11, text: 'The comma makes the tuple, not the brackets' }
    ], output: "3 4\n4 3\n10 [20, 30, 40]\n<class 'tuple'> <class 'int'>" },

    { t: 'h', text: 'Sets: unique items and fast lookup' },
    { t: 'p', text: "A **set** stores each value at most once and has no positions. Checking `x in my_set` stays fast even with millions of items, and sets do the operations you know from maths." },
    { t: 'code', lang: 'python', title: 'Set operations', code: py`python_batch = {"asha", "ravi", "meena"}
sql_batch = {"ravi", "john"}

print(sorted(python_batch & sql_batch))
print(sorted(python_batch | sql_batch))
print(sorted(python_batch - sql_batch))

votes = ["a", "b", "a", "a"]
print(sorted(set(votes)))
empty = set()
print(empty, {} == dict())`, notes: [
      { line: 4, text: '& intersection: in both (sorted so the print order is stable)' },
      { line: 5, text: '| union: in either' },
      { line: 6, text: '- difference: in the first only' },
      { line: 9, text: 'set() removes duplicates' },
      { line: 10, text: '{} makes an empty DICT, so an empty set needs set()' }
    ], output: "['ravi']\n['asha', 'john', 'meena', 'ravi']\n['asha', 'meena']\n['a', 'b']\nset() True" },

    { t: 'h', text: 'Dictionaries: look things up by name' },
    { t: 'p', text: "A **dictionary** (`dict`) stores **key: value** pairs. Instead of position 0, 1, 2, you look values up by a key you choose." },
    { t: 'analogy', title: 'Phone contacts', text: "You do not remember that Ravi is entry number 148. You search for the name (the **key**) and get the number (the **value**). Each name appears once." },
    { t: 'code', lang: 'python', title: 'Everyday dict work', code: py`student = {"name": "Asha", "score": 82}

print(student["name"])
student["city"] = "Pune"
student["score"] += 5
print(student)

print(student.get("age"))
print(student.get("age", 18))

for key, value in student.items():
    print(f"{key}: {value}")

del student["city"]
print("city" in student, list(student.keys()))`, notes: [
      { line: 3, text: 'A missing key here would raise KeyError' },
      { line: 4, text: 'Assigning a new key adds the pair' },
      { line: 8, text: 'get returns None instead of failing' },
      { line: 9, text: '...or the fallback you give it' },
      { line: 11, text: 'items() yields (key, value) pairs' },
      { line: 15, text: 'in checks keys, not values' }
    ], output: "Asha\n{'name': 'Asha', 'score': 87, 'city': 'Pune'}\nNone\n18\nname: Asha\nscore: 87\ncity: Pune\nFalse ['name', 'score']" },
    { t: 'code', lang: 'python', title: 'Counting and grouping', code: py`words = ["tea", "chai", "tea", "coffee", "tea"]

counts = {}
for word in words:
    counts[word] = counts.get(word, 0) + 1
print(counts)

by_length = {}
for word in set(words):
    by_length.setdefault(len(word), []).append(word)
print(sorted(by_length[4]), by_length[3])

merged = {"theme": "light", "size": 12} | {"theme": "dark"}
print(merged)`, notes: [
      { line: 5, text: 'The counting pattern you will use forever' },
      { line: 10, text: 'setdefault creates the empty list the first time, then returns it' },
      { line: 13, text: '| merges dicts; the right side wins' }
    ], output: "{'tea': 3, 'chai': 1, 'coffee': 1}\n['chai'] ['tea']\n{'theme': 'dark', 'size': 12}" },

    { t: 'h', text: 'How sets and dicts are so fast' },
    { t: 'p', text: "Both use a **hash table**. A **hash** is a number computed from a value. Python uses it to jump almost straight to the right slot instead of checking items one by one." },
    { t: 'diagram', kind: 'flow', title: 'Looking up a key', steps: [
      { label: 'key', sub: '"ravi"', tone: 'violet' },
      { label: 'hash(key)', sub: 'a big number', tone: 'cyan' },
      { label: 'slot', sub: 'number picks it', tone: 'amber' },
      { label: 'value', sub: 'found', tone: 'green' }
    ] },
    { t: 'hand', text: "Think of a coat check. The ticket number sends the attendant straight to one hook, however many coats there are. A hash is that ticket number, worked out from the key itself. If a key could change, its number would change and nobody would find the coat, so keys must not change." },
    { t: 'p', text: "That is why keys (and set items) must be **hashable**, which in practice means unchangeable: strings, numbers and tuples work, lists and dicts do not." },
    { t: 'table', title: 'Typical speed (n = number of items)', head: ['Operation', 'list', 'set / dict'], rows: [
      ['`x in c`', 'slow: O(n)', 'fast: O(1) average'],
      ['add at the end / insert key', 'O(1)', 'O(1) average'],
      ['insert or remove at the front', 'O(n)', 'not applicable'],
      ['get by index / key', 'O(1)', 'O(1) average']
    ] },
    { t: 'p', text: "**O(1)** means the time stays about the same however big the collection is. **O(n)** means it grows in step with the size. The DSA Essentials topic covers this notation properly." },
    { t: 'hand', text: "If you catch yourself doing `if x in big_list` inside a loop, turn that list into a set first. It is often the difference between seconds and hours." },
    { t: 'h3', text: 'Walkthrough: counting with a dictionary' },
    { t: 'p', text: "The line `counts[word] = counts.get(word, 0) + 1` appears in countless programs and interviews, so trace it once for the words `tea, chai, tea`." },
    { t: 'table', title: 'One pass per word', head: ['word', '`counts.get(word, 0)`', 'counts after the line'], rows: [
      ['`"tea"`', '`0` (not there yet)', "`{'tea': 1}`"],
      ['`"chai"`', '`0` (not there yet)', "`{'tea': 1, 'chai': 1}`"],
      ['`"tea"`', '`1` (found)', "`{'tea': 2, 'chai': 1}`"]
    ] },
    { t: 'code', lang: 'python', title: 'Removing and merging dictionaries', code: py`defaults = {"theme": "light", "size": 12}
chosen = {"size": 16}

settings = defaults | chosen
print(settings)

removed = settings.pop("theme")
print(removed, settings)
print(settings.pop("missing", "nothing there"))`, output: "{'theme': 'light', 'size': 16}\nlight {'size': 16}\nnothing there", notes: [
      { line: 4, text: '| builds a new dict; on a clash the right side wins (3.9+)' },
      { line: 7, text: 'pop removes the key and hands back its value' },
      { line: 9, text: 'A second argument avoids KeyError' }
    ] },
    { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
      ['`KeyError`', 'Reading a key that is not there', '`.get(key)` or check `if key in d`'],
      ['`IndexError: list index out of range`', 'Position beyond the end', 'Loop over items, or check `len`'],
      ['A variable is suddenly `None`', '`x = items.sort()` or `items.append(...)`', 'Those change in place; do not assign them'],
      ['`TypeError: unhashable type: \'list\'`', 'A list used as a key or set item', 'Convert it with `tuple(...)`'],
      ['`{}` does not behave like a set', '`{}` is an empty dict', 'Write `set()`']
    ] },
    { t: 'h', text: 'Combining containers' },
    { t: 'p', text: "Containers can hold other containers. A **list of dictionaries** is the most common shape of data you will meet: it is what a database or web service usually returns. Each dictionary is one record." },
    { t: 'code', lang: 'python', title: 'A small gradebook', code: py`students = [
    {"name": "Asha", "marks": [82, 91]},
    {"name": "Ravi", "marks": [67, 59]},
]

for student in students:
    marks = student["marks"]
    student["average"] = sum(marks) / len(marks)

for student in students:
    print(f"{student['name']}: {student['average']}")

print(students[0]["marks"][1])`, notes: [
      { line: 1, text: 'A list whose items are dicts' },
      { line: 8, text: 'Add a new key to each record' },
      { line: 13, text: 'Read left to right: first student, marks, second mark' }
    ], output: 'Asha: 86.5\nRavi: 63.0\n91' },
    { t: 'diagram', kind: 'tree', title: 'The shape of that data', root: { label: 'students', sub: 'list', children: [
      { label: '[0] dict', children: [{ label: 'name' }, { label: 'marks', sub: 'list' }] },
      { label: '[1] dict', children: [{ label: 'name' }, { label: 'marks', sub: 'list' }] }
    ] } },
    { t: 'h3', text: 'zip and sorting by a rule' },
    { t: 'code', lang: 'python', title: 'Pairing and ordering', code: py`names = ["Ravi", "Asha", "Meenakshi"]
ages = [22, 29, 25]

age_of = dict(zip(names, ages))
print(age_of)

print(sorted(names))
print(sorted(names, key=len))
print(max(age_of, key=age_of.get))`, notes: [
      { line: 4, text: 'zip pairs items by position; dict turns the pairs into keys and values' },
      { line: 8, text: 'key= takes a function; each item is ranked by its result' },
      { line: 9, text: 'The name whose age is largest' }
    ], output: "{'Ravi': 22, 'Asha': 29, 'Meenakshi': 25}\n['Asha', 'Meenakshi', 'Ravi']\n['Ravi', 'Asha', 'Meenakshi']\nAsha" },
    { t: 'h3', text: 'Do not remove while looping' },
    { t: 'p', text: "Deleting items from a list while you loop over it shifts the positions, so items get skipped. Loop over a copy, or build a new list of what you want to keep." },
    { t: 'code', lang: 'python', title: 'The skipping bug', code: py`numbers = [2, 4, 5]
for n in numbers:
    if n % 2 == 0:
        numbers.remove(n)
print(numbers)

numbers = [2, 4, 5]
odd = []
for n in numbers:
    if n % 2 != 0:
        odd.append(n)
print(odd)`, notes: [
      { line: 4, text: 'After removing 2, the loop jumps past 4' },
      { line: 11, text: 'Safe: the original is only read' }
    ], output: '[4, 5]\n[5]' },
    { t: 'table', title: 'Which container?', head: ['You need', 'Use'], rows: [
      ['items in order, changing over time', '`list`'],
      ['a fixed record such as a coordinate', '`tuple`'],
      ['unique items, or "have I seen this?"', '`set`'],
      ['look up by name or id', '`dict`'],
      ['add and remove at both ends', '`collections.deque` (later)']
    ] },
    { t: 'quiz', q: 'After `a = [1]`, `b = a`, `b += [2]`, what is `a`?', options: ['`[1]`', '`[1, 2]`', '`[2]`', 'An error'], answer: 1, why: '`b` is the same list as `a`, and `+=` on a list changes it in place.' },
    { t: 'quiz', q: 'Which can be a dictionary key?', options: ['`[1, 2]`', '`{1, 2}`', '`(1, 2)`', '`{"a": 1}`'], answer: 2, why: 'A tuple of numbers is hashable. Lists, sets and dicts are mutable and are not.' },
    { t: 'qa', title: 'Interview questions', items: [
      { q: 'List vs tuple?', a: 'Both are ordered sequences. A list is mutable; a tuple is not, so it can be a dict key (if its contents are hashable) and signals a fixed record.' },
      { q: 'Are dictionaries ordered?', a: 'Yes. Since Python 3.7 the language guarantees that a dict keeps insertion order. Sets have no guaranteed order.' },
      { q: 'Shallow vs deep copy?', a: 'A shallow copy makes a new outer container that refers to the same inner objects. A deep copy (`copy.deepcopy`) copies the inner objects too.' }
    ] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "From `orders = [(\"asha\", 250), (\"ravi\", 100), (\"asha\", 50)]` build a dictionary of total spend per person, then print the biggest spender. Correct result: `{'asha': 300, 'ravi': 100}` and `asha`." },
    { t: 'keypoints', items: [
      'list: ordered and changeable; tuple: ordered and fixed.',
      'set: unique values with fast membership tests.',
      'dict: key to value; use `.get()` for optional keys.',
      '`b = a` shares the object; `.copy()` is shallow.',
      '`.sort()` returns `None`; `sorted()` returns a new list.'
    ] }
  ]
},
{
  id: 'functions', title: 'Functions & Scope', minutes: 21, part: 'Part 3 · Building Blocks',
  summary: 'Write your own functions, pass arguments every way Python allows, and understand which names are visible where.',
  blocks: [
    { t: 'h', text: 'Why write functions?' },
    { t: 'p', text: "A **function** is a named block of code that you can run whenever you like. You have used `print` and `len`. Writing your own lets you avoid copy-paste, give a step a clear name and test it on its own." },
    { t: 'code', lang: 'python', title: 'Define once, call many times', code: py`def greet(name):
    """Return a friendly greeting."""
    return f"Hello, {name}!"

print(greet("Asha"))
message = greet("Ravi")
print(message.upper())`, notes: [
      { line: 1, text: 'def, the function name, then parameters in brackets' },
      { line: 2, text: 'A docstring: documentation shown by help()' },
      { line: 3, text: 'return sends a value back and ends the function' },
      { line: 5, text: 'Calling it: "Asha" is the argument' }
    ], output: 'Hello, Asha!\nHELLO, RAVI!' },
    { t: 'p', text: "A **parameter** is the name in the definition (`name`). An **argument** is the actual value you pass in (`\"Asha\"`). Defining a function runs nothing; only calling it does." },
    { t: 'diagram', kind: 'seq', title: 'What a call does', actors: ['Your code', 'greet()'], messages: [
      { from: 0, to: 1, text: 'call with "Asha"' },
      { from: 1, to: 1, text: 'name = "Asha"' },
      { from: 1, to: 0, text: 'return "Hello, Asha!"', dashed: true }
    ] },
    { t: 'h3', text: 'return is not print' },
    { t: 'code', lang: 'python', title: 'The classic confusion', code: py`def add_print(a, b):
    print(a + b)

def add_return(a, b):
    return a + b

x = add_print(2, 3)
y = add_return(2, 3)
print(x, y)`, notes: [
      { line: 2, text: 'Shows the number but gives nothing back' },
      { line: 5, text: 'Gives the number back to the caller' },
      { line: 9, text: 'A function without return gives None' }
    ], output: '5\nNone 5' },
    { t: 'analogy', title: 'The shopkeeper', text: "`print` is a shopkeeper telling you the total out loud. `return` is handing you the receipt. Only the receipt can be used later." },

    { t: 'h', text: 'Passing arguments' },
    { t: 'code', lang: 'python', title: 'Positional, keyword and default', code: py`def book(city, nights=1, breakfast=False):
    extra = " with breakfast" if breakfast else ""
    return f"{nights} night(s) in {city}{extra}"

print(book("Goa"))
print(book("Goa", 3))
print(book("Goa", breakfast=True))
print(book(nights=2, city="Ooty"))`, notes: [
      { line: 1, text: 'nights and breakfast have default values, so they are optional' },
      { line: 6, text: 'Positional: matched by order' },
      { line: 7, text: 'Keyword: matched by name, so you can skip nights' },
      { line: 8, text: 'With keywords the order does not matter' }
    ], output: '1 night(s) in Goa\n3 night(s) in Goa\n1 night(s) in Goa with breakfast\n2 night(s) in Ooty' },
    { t: 'p', text: "Sometimes you do not know how many arguments will come. `*args` collects extra positional arguments into a tuple; `**kwargs` collects extra keyword arguments into a dict. The names are a habit; the stars do the work." },
    { t: 'code', lang: 'python', title: '*args and **kwargs', code: py`def report(title, *scores, **details):
    print(title, scores, details)

report("Test", 70, 80, teacher="Mr. Das", room=4)

def area(width, height):
    return width * height

size = [4, 5]
options = {"width": 2, "height": 3}
print(area(*size))
print(area(**options))`, notes: [
      { line: 1, text: 'scores becomes a tuple, details becomes a dict' },
      { line: 11, text: 'In a call, * spreads a list into positional arguments' },
      { line: 12, text: '** spreads a dict into keyword arguments' }
    ], output: "Test (70, 80) {'teacher': 'Mr. Das', 'room': 4}\n20\n6" },
    { t: 'table', title: 'Parameter markers', head: ['In the definition', 'Meaning'], rows: [
      ['`a, b=2`', 'normal and default parameters'],
      ['`*args`', 'any extra positional arguments'],
      ['`**kwargs`', 'any extra keyword arguments'],
      ['`def f(a, /)`', '`a` can only be passed by position'],
      ['`def f(*, a)`', '`a` can only be passed by name']
    ] },
    { t: 'h3', text: 'The mutable default trap' },
    { t: 'p', text: "Default values are created **once**, when the function is defined, not on every call. With a list or dict as the default, all calls share it." },
    { t: 'codetabs', tabs: [
      { label: 'Bug', lang: 'python', code: py`def add_item(item, cart=[]):
    cart.append(item)
    return cart

print(add_item("pen"))   # ['pen']
print(add_item("book"))  # ['pen', 'book']  surprise!` },
      { label: 'Fix', lang: 'python', code: py`def add_item(item, cart=None):
    if cart is None:
        cart = []
    cart.append(item)
    return cart

print(add_item("pen"))   # ['pen']
print(add_item("book"))  # ['book']` }
    ] },

    { t: 'h', text: 'What gets passed: the object itself' },
    { t: 'p', text: "When you pass an argument, the parameter becomes another name for the **same object**. Mutating it is visible outside. Re-assigning the parameter is not." },
    { t: 'code', lang: 'python', title: 'Mutate vs re-assign', code: py`def mutate(items):
    items.append(4)

def reassign(items):
    items = [0]

numbers = [1, 2, 3]
mutate(numbers)
print(numbers)
reassign(numbers)
print(numbers)`, notes: [
      { line: 2, text: 'Changes the shared list' },
      { line: 5, text: 'Only points the local name somewhere else' }
    ], output: '[1, 2, 3, 4]\n[1, 2, 3, 4]' },
    { t: 'hand', text: "Inside the function, `items` is a second name tag on your list. `.append` changes the list itself, so you see the change outside. `items = [0]` only moves the function's own tag to a new list. Your tag never moved." },

    { t: 'h', text: 'Scope: where a name is visible' },
    { t: 'p', text: "**Scope** is the region of code where a name can be used. A variable created inside a function is **local**: it exists only during that call. One created at the top level of a file is **global**." },
    { t: 'diagram', kind: 'layers', title: 'The LEGB search order', layers: [
      { label: 'Local', sub: 'inside the current function', tone: 'green' },
      { label: 'Enclosing', sub: 'functions wrapped around it', tone: 'cyan' },
      { label: 'Global', sub: 'top level of the file', tone: 'violet' },
      { label: 'Built-in', sub: 'print, len, range ...', tone: 'gray' }
    ], caption: 'Python looks from the top layer down and stops at the first match.' },
    { t: 'code', lang: 'python', title: 'Local and global', code: py`count = 0

def show():
    print("sees", count)

def broken():
    count = 100
    return count

def increase():
    global count
    count += 1

show()
broken()
print(count)
increase()
print(count)`, notes: [
      { line: 4, text: 'Reading a global is allowed' },
      { line: 7, text: 'Assigning creates a NEW local name' },
      { line: 11, text: 'global says: change the outer one' }
    ], output: 'sees 0\n0\n1' },
    { t: 'callout', kind: 'tip', title: 'Avoid global', text: "Functions that quietly change global variables are hard to test and debug. Pass values in as arguments and `return` the result." },

    { t: 'h', text: 'Functions are values too' },
    { t: 'p', text: "You can store a function in a variable, pass it to another function, or return it. A **lambda** is a tiny unnamed function limited to one expression, handy as a sorting rule." },
    { t: 'code', lang: 'python', title: 'Passing functions and closures', code: py`people = [("Asha", 29), ("Ravi", 22)]
people.sort(key=lambda person: person[1])
print(people)

def make_counter():
    total = 0
    def count():
        nonlocal total
        total += 1
        return total
    return count

tick = make_counter()
print(tick(), tick(), tick())`, notes: [
      { line: 2, text: 'key is a function that says what to sort by (the age)' },
      { line: 8, text: 'nonlocal: change the variable of the enclosing function' },
      { line: 11, text: 'Return the function itself, without calling it' },
      { line: 14, text: 'total survives between calls: this is a closure' }
    ], output: "[('Ravi', 22), ('Asha', 29)]\n1 2 3" },
    { t: 'p', text: "A **closure** is an inner function that remembers variables from the function around it, even after that outer function has finished." },
    { t: 'hand', text: "A closure is a function that left home with a backpack. `count` was built inside `make_counter`, and it carries `total` away with it. So the number is still there on the next call, and each new counter gets its own backpack." },
    { t: 'h3', text: 'Recursion' },
    { t: 'p', text: "A function may call itself. This is **recursion**. It needs a **base case** that stops, and a step that moves toward it." },
    { t: 'code', lang: 'python', title: 'Factorial', code: py`def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)

print(factorial(5))`, notes: [
      { line: 2, text: 'Base case: no more calls' },
      { line: 4, text: 'Smaller problem each time' }
    ], output: '120' },
    { t: 'p', text: "Python limits how deep recursion can go (about 1000 calls by default) and raises `RecursionError` beyond it. For long chains, use a loop." },
    { t: 'hand', text: "A good function does one thing and its name says what. If you need the word 'and' in the name, it probably wants to be two functions." },
    { t: 'h3', text: 'Walkthrough: what factorial(3) does in memory' },
    { t: 'p', text: "Each call gets its own **frame**: a small private area holding its local names. The frames pile up on the **call stack** and are removed in reverse order." },
    { t: 'table', title: 'The call stack for factorial(3)', head: ['Step', 'What happens', 'Frames on the stack (newest last)'], rows: [
      ['1', '`factorial(3)` starts and needs `factorial(2)`', '`n=3`'],
      ['2', '`factorial(2)` starts and needs `factorial(1)`', '`n=3`, `n=2`'],
      ['3', '`factorial(1)` hits the base case and returns 1', '`n=3`, `n=2`, `n=1`'],
      ['4', '`factorial(2)` computes `2 * 1` and returns 2', '`n=3`, `n=2`'],
      ['5', '`factorial(3)` computes `3 * 2` and returns 6', '`n=3`'],
      ['6', 'The caller receives 6', 'empty']
    ] },
    { t: 'p', text: "A traceback is this same stack printed out. The top lines are the oldest callers and the bottom line is where it failed, which is why you read from the bottom." },
    { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
      ['The result prints as `None`', 'The function prints but does not `return`', 'Return the value, print at the call site'],
      ['`<function greet at 0x...>` on screen', 'Brackets missing, so nothing was called', 'Write `greet("Asha")`'],
      ['`UnboundLocalError`', 'You assign to an outer name inside the function, so Python treats it as local', 'Pass it in and return the new value'],
      ['`TypeError: missing 1 required positional argument`', 'Fewer arguments than parameters', 'Pass it, or give the parameter a default'],
      ['Old items appear in a new call', 'A list or dict used as a default', 'Default to `None` and create inside']
    ] },
    { t: 'h', text: 'Writing functions people enjoy using' },
    { t: 'h3', text: 'Return several values, and return early' },
    { t: 'code', lang: 'python', title: 'Tuples and guard clauses', code: py`def summarise(marks):
    """Return (lowest, highest, average) for a list of marks."""
    if not marks:
        return None
    return min(marks), max(marks), sum(marks) / len(marks)

low, high, average = summarise([60, 80, 100])
print(low, high, average)
print(summarise([]))
print(summarise.__doc__)`, notes: [
      { line: 3, text: 'Guard clause: handle the awkward case first and leave' },
      { line: 5, text: 'Commas make a tuple: several values in one return' },
      { line: 7, text: 'Unpack them into three names' },
      { line: 10, text: 'The docstring is stored on the function' }
    ], output: '60 100 80.0\nNone\nReturn (lowest, highest, average) for a list of marks.' },
    { t: 'h3', text: 'Breaking a program into functions' },
    { t: 'p', text: "A good habit is to give each step its own function and keep a small `main` that reads like a summary. Calculation functions that only use their arguments and return a result, without printing or changing anything outside, are called **pure**. They are the easiest to test and reuse." },
    { t: 'code', lang: 'python', title: 'A tidy program', code: py`def line_total(price, quantity):
    return price * quantity

def cart_total(cart):
    total = 0
    for price, quantity in cart:
        total += line_total(price, quantity)
    return total

def apply_discount(total, percent=0):
    return total - total * percent / 100

def main():
    cart = [(40, 2), (15, 4)]
    total = cart_total(cart)
    print("Total:", total)
    print("To pay:", apply_discount(total, percent=10))

main()`, notes: [
      { line: 1, text: 'Small, pure and easy to check by hand' },
      { line: 7, text: 'Functions call other functions' },
      { line: 13, text: 'main holds the input and output' },
      { line: 19, text: 'Nothing happens until this call' }
    ], output: 'Total: 140\nTo pay: 126.0' },
    { t: 'diagram', kind: 'tree', title: 'Who calls whom', root: { label: 'main', children: [
      { label: 'cart_total', children: [{ label: 'line_total' }] },
      { label: 'apply_discount' }
    ] } },
    { t: 'h3', text: 'map and filter' },
    { t: 'p', text: "A function that takes or returns another function is a **higher-order function**. Two built-ins are common: `map(f, items)` applies `f` to every item, and `filter(f, items)` keeps the items where `f` is true. Both produce results only as they are asked for, so wrap them in `list()` to see everything." },
    { t: 'code', lang: 'python', title: 'map and filter', code: py`prices = ["40", "15", "99"]

numbers = list(map(int, prices))
cheap = list(filter(lambda p: p < 50, numbers))
print(numbers, cheap)`, notes: [
      { line: 3, text: 'Pass int itself, with no brackets' },
      { line: 4, text: 'A lambda as the keep-or-drop test' }
    ], output: '[40, 15, 99] [40, 15]' },
    { t: 'callout', kind: 'tip', title: 'help() is your friend', text: "In the REPL, `help(str.split)` or `help(your_function)` shows the signature and docstring without leaving the terminal. Press `q` to exit the viewer." },
    { t: 'quiz', q: 'What does a function return if it has no `return` statement?', options: ['`0`', '`False`', '`None`', 'The last value computed'], answer: 2, why: 'Python returns `None` implicitly.' },
    { t: 'quiz', q: 'In `def f(a, *b, **c)`, what is `b` after `f(1, 2, 3, x=4)`?', options: ['`[2, 3]`', '`(2, 3)`', '`(1, 2, 3)`', "`{'x': 4}`"], answer: 1, why: '`a` takes 1, the remaining positional values form a tuple, and `x=4` goes into `c`.' },
    { t: 'qa', title: 'Interview questions', items: [
      { q: 'Is Python pass-by-value or pass-by-reference?', a: 'Neither term fits well. It is often called **pass by object reference** (or call by sharing): the parameter is bound to the same object. Mutation is visible to the caller, re-binding is not.' },
      { q: 'Explain the mutable default argument problem.', a: 'Defaults are evaluated once at definition time, so a default list is shared by every call. Use `None` and create the list inside.' },
      { q: 'What is a closure?', a: 'A function together with the variables it captured from its enclosing scope. It keeps them alive and is used in factories and decorators.' }
    ] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Write `grade(score, *, passing=40)` returning `\"pass\"` or `\"fail\"`, and raising `ValueError` for scores outside 0 to 100. Correct behaviour: `grade(55)` is `pass`, `grade(55, passing=60)` is `fail`, `grade(55, 60)` is a `TypeError` because `passing` must be named, and `grade(120)` raises your error." },
    { t: 'keypoints', items: [
      '`def` defines, brackets call, `return` hands back a value.',
      'Arguments can be positional or keyword; defaults make them optional.',
      'Never use a list or dict as a default value.',
      'Names are searched Local, Enclosing, Global, Built-in.',
      'Functions are values: pass them, return them, capture variables in closures.'
    ] }
  ]
},
{
  id: 'modules-packages-venv', title: 'Modules, Packages, venv, pip & uv', minutes: 18, part: 'Part 3 · Building Blocks',
  summary: 'Split code across files, install other people\'s libraries, and keep each project\'s dependencies separate.',
  blocks: [
    { t: 'h', text: 'A module is just a file' },
    { t: 'p', text: "A **module** is a `.py` file whose names you can use from another file with `import`. It keeps programs tidy: related functions live together and are written once." },
    { t: 'code', lang: 'python', title: 'pricing.py', code: py`TAX_RATE = 0.18

def with_tax(amount):
    return round(amount * (1 + TAX_RATE), 2)

if __name__ == "__main__":
    print("Quick check:", with_tax(100))`, notes: [
      { line: 1, text: 'CAPITALS signal a constant that should not change' },
      { line: 4, text: 'round(x, 2) keeps two decimals' },
      { line: 6, text: 'True only when this file is run directly' }
    ] },
    { t: 'code', lang: 'python', title: 'app.py (same folder)', code: py`import pricing
from pricing import with_tax, TAX_RATE

print(pricing.with_tax(200))
print(with_tax(50), TAX_RATE)`, notes: [
      { line: 1, text: 'Import the module; use it with the pricing. prefix' },
      { line: 2, text: 'Or pull specific names in directly' }
    ], output: '236.0\n59.0 0.18' },
    { t: 'table', title: 'Import styles', head: ['Style', 'Use it as', 'Advice'], rows: [
      ['`import math`', '`math.sqrt(9)`', 'clearest origin'],
      ['`from math import sqrt`', '`sqrt(9)`', 'fine for a few names'],
      ['`import numpy as np`', '`np.array(...)`', 'standard short alias'],
      ['`from math import *`', '`sqrt(9)`', 'avoid: hides where names come from']
    ] },
    { t: 'h3', text: 'What __name__ == "__main__" means' },
    { t: 'p', text: "Python sets a special variable `__name__` in every module. In the file you run it is `\"__main__\"`; in an imported file it is the module's name. Importing a module **executes its top-level code**, so this `if` stops test or startup code from running on import." },
    { t: 'diagram', kind: 'flow', title: 'What import pricing does', steps: [
      { label: 'Already loaded?', sub: 'reuse it', tone: 'gray' },
      { label: 'Find file', sub: 'search sys.path', tone: 'violet' },
      { label: 'Run it once', sub: 'top to bottom', tone: 'cyan' },
      { label: 'Bind name', sub: 'pricing', tone: 'green' }
    ], caption: '`sys.path` is the list of folders Python searches: your script folder, the standard library, then installed packages.' },
    { t: 'hand', text: "Importing a file runs it from top to bottom, like pressing play. The `if __name__ == \"__main__\":` line says \"do this part only when someone ran me directly\". So your quick checks stay quiet when another file borrows your functions." },
    { t: 'callout', kind: 'mistake', title: 'Do not shadow the library', text: "Naming your file `random.py`, `json.py` or `email.py` can make `import random` pick up **your** file instead of the real one. The error that follows is very confusing." },

    { t: 'h', text: 'Packages: folders of modules' },
    { t: 'p', text: "A **package** is a folder of modules. By convention it holds a file called `__init__.py` (it can be empty) that marks it as a regular package." },
    { t: 'diagram', kind: 'tree', title: 'A small project', root: { label: 'shop/', children: [
      { label: 'main.py', sub: 'you run this' },
      { label: 'billing/', sub: 'package', children: [
        { label: '__init__.py' },
        { label: 'tax.py' }
      ] }
    ] } },
    { t: 'code', lang: 'python', title: 'main.py using the package', code: py`from billing.tax import with_tax

print(with_tax(10))`, notes: [
      { line: 1, text: 'Dots walk into folders: package.module' }
    ] },
    { t: 'p', text: "Python also ships with a large **standard library** of ready modules (`math`, `random`, `datetime`, `json`) that need no installation. A tour comes in a later lecture." },

    { t: 'h', text: 'Third-party packages and pip' },
    { t: 'p', text: "Other developers publish libraries on **PyPI**, the Python Package Index. **pip** is the standard tool that downloads and installs them. A library your project needs is called a **dependency**." },
    { t: 'h3', text: 'Why you need a virtual environment' },
    { t: 'p', text: "Suppose project A needs version 1 of a library and project B needs version 2. Installing everything globally cannot satisfy both. A **virtual environment** (venv) is a private folder with its own installed packages, one per project." },
    { t: 'analogy', title: 'Separate toolboxes', text: "Each project gets its own toolbox. Upgrading the spanner in one box never breaks the repair you were doing with another." },
    { t: 'steps', items: [
      { title: 'Create', text: 'Inside your project folder run `python3 -m venv .venv`. The `-m` flag runs a module as a program.' },
      { title: 'Activate', text: 'macOS/Linux: `source .venv/bin/activate`. Windows PowerShell: `.venv\\Scripts\\Activate.ps1`. Your prompt now shows `(.venv)`.' },
      { title: 'Install', text: '`python -m pip install requests`. It goes into `.venv` only.' },
      { title: 'Leave', text: 'Type `deactivate` when you are done.' }
    ] },
    { t: 'code', lang: 'bash', title: 'A full session (macOS or Linux)', code: py`python3 -m venv .venv
source .venv/bin/activate
python -m pip install requests
python -m pip list
python -m pip freeze > requirements.txt
python -m pip install -r requirements.txt`, notes: [
      { line: 3, text: 'python -m pip guarantees pip matches this Python' },
      { line: 4, text: 'Shows what is installed here' },
      { line: 5, text: '> saves the exact versions into a file' },
      { line: 6, text: 'A teammate recreates the same setup with this' }
    ] },
    { t: 'hand', text: "A venv is just a folder, `.venv`, with its own installed packages. \"Activating\" only tells this one terminal window to use that folder's Python. Open a new terminal and you have to activate again." },
    { t: 'callout', kind: 'warn', title: 'externally-managed-environment', text: "Many Linux and Homebrew Pythons refuse a global `pip install` with this error. It is protecting your system. The fix is to create and activate a venv, not to force the install." },
    { t: 'callout', kind: 'remember', title: 'Never commit .venv', text: "The `.venv` folder is large and specific to your computer. Add it to `.gitignore` (see the Git & GitHub topic) and commit the list of dependencies instead." },

    { t: 'h', text: 'uv: the faster modern workflow' },
    { t: 'p', text: "**uv** is a fast tool from Astral that handles Python versions, virtual environments and packages in one place. Many new projects use it. Learn `venv` and `pip` first, because they are everywhere; then enjoy uv." },
    { t: 'code', lang: 'bash', title: 'Install uv (pick your system)', code: py`# macOS and Linux
curl -LsSf https://astral.sh/uv/install.sh | sh

# Windows PowerShell
powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"`, notes: [
      { line: 2, text: 'Downloads the official install script and runs it' }
    ] },
    { t: 'code', lang: 'bash', title: 'A uv project', code: py`uv init --no-package notes-app
cd notes-app
uv add requests
uv add --dev pytest
uv run main.py
uv sync`, notes: [
      { line: 1, text: 'Creates the folder with pyproject.toml and main.py' },
      { line: 3, text: 'Installs and records the dependency' },
      { line: 4, text: '--dev: needed only while developing' },
      { line: 5, text: 'Runs inside the project environment, no activate needed' },
      { line: 6, text: 'Recreates the environment from the lock file' }
    ] },
    { t: 'p', text: "`pyproject.toml` is the standard file describing a Python project and its dependencies. uv also writes `uv.lock`, a **lock file** recording the exact version of everything, so every machine gets the same result. Commit both." },
    { t: 'table', title: 'pip and venv vs uv', head: ['Task', 'venv + pip', 'uv'], rows: [
      ['new environment', '`python -m venv .venv`', 'automatic'],
      ['add a library', '`pip install x`', '`uv add x`'],
      ['record versions', '`pip freeze > ...`', 'automatic (`uv.lock`)'],
      ['run a script', 'activate, then `python`', '`uv run file.py`'],
      ['get a Python version', 'installer', '`uv python install`']
    ] },
    { t: 'callout', kind: 'tip', title: 'Check the package name', text: "Anyone can publish to PyPI, and fake packages with look-alike names exist. Copy the exact name from the library's official documentation before installing." },
    { t: 'hand', text: "Strange 'ModuleNotFoundError' although you installed it? Nine times out of ten you installed into one Python and ran another. Check which environment is active." },
    { t: 'h3', text: 'Walkthrough: how Python finds what you import' },
    { t: 'p', text: "When it reaches `import requests`, Python works through a short checklist. Knowing it turns most import errors from a mystery into a two-minute fix." },
    { t: 'steps', items: [
      { title: 'Already imported?', text: 'Python looks in `sys.modules`, its cache. If the module is there, it is reused and its file does not run again.' },
      { title: 'Search the path', text: 'Otherwise it checks built-in modules, then each folder in `sys.path` in order. The folder of the script you ran comes first, then the standard library, then `site-packages`, where pip installs.' },
      { title: 'Run it once', text: 'The first match is executed from top to bottom and stored in the cache.' },
      { title: 'Bind the name', text: 'The name `requests` now refers to that module object in your file. No match at any step means `ModuleNotFoundError`.' }
    ] },
    { t: 'code', lang: 'python', title: 'See it for yourself', code: py`import sys
import json

print("json" in sys.modules)
print(json.__name__)
print(json.__file__.endswith("__init__.py"))`, output: 'True\njson\nTrue', notes: [
      { line: 4, text: 'The import placed json in the cache' },
      { line: 6, text: '__file__ tells you which file was really loaded. Print it when an import behaves oddly' }
    ] },
    { t: 'h', text: 'A project layout that scales' },
    { t: 'p', text: "There is no single required layout, but this one keeps code, tests and settings apart and works well for learning projects." },
    { t: 'diagram', kind: 'tree', title: 'A typical project folder', root: { label: 'expense-app/', children: [
      { label: 'pyproject.toml', sub: 'settings' },
      { label: '.gitignore' },
      { label: 'expenses/', sub: 'your package' },
      { label: 'tests/', sub: 'test files' }
    ] } },
    { t: 'code', lang: 'toml', title: 'pyproject.toml', code: py`[project]
name = "expense-app"
version = "0.1.0"
requires-python = ">=3.12"
dependencies = [
    "requests>=2.32",
    "rich~=14.0",
]`, notes: [
      { line: 3, text: 'Your own project version' },
      { line: 4, text: 'Oldest Python you support' },
      { line: 6, text: 'This version or newer' },
      { line: 7, text: '~=14.0 means 14.x, but not 15' }
    ] },
    { t: 'p', text: "Many packages number releases as **MAJOR.MINOR.PATCH**. A major change may break your code, a minor one adds features and a patch fixes bugs. This convention is called **semantic versioning**; not every project follows it strictly, which is one more reason to use a lock file." },
    { t: 'table', title: 'Version specifiers', head: ['Written', 'Accepts'], rows: [
      ['`==2.31.0`', 'exactly that version'],
      ['`>=2.31`', 'that or newer'],
      ['`>=2,<3`', 'any 2.x'],
      ['`~=2.31`', '2.31 or newer, below 3.0']
    ] },
    { t: 'h', text: 'Passing options to your script' },
    { t: 'p', text: "Words typed after the file name reach your program in `sys.argv`, a list of strings. The first item is the script name itself." },
    { t: 'code', lang: 'python', title: 'greet.py', code: py`import sys

def main():
    name = sys.argv[1] if len(sys.argv) > 1 else "friend"
    print(f"Hello, {name}")

if __name__ == "__main__":
    main()`, notes: [
      { line: 4, text: 'python3 greet.py Asha puts "Asha" at index 1' },
      { line: 7, text: 'The usual way to start a script' }
    ], output: 'Hello, friend' },
    { t: 'h', text: 'Troubleshooting installs' },
    { t: 'table', title: 'Symptom and cure', head: ['Symptom', 'Likely cause', 'Fix'], rows: [
      ['`ModuleNotFoundError`', 'venv not active, or not installed here', 'activate, then `python -m pip install`'],
      ['`pip: command not found`', 'pip not on your path', 'use `python3 -m pip`'],
      ['Activation blocked on Windows', 'script execution policy', '`Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`'],
      ['`ensurepip is not available`', 'Linux split packaging', 'install `python3-venv`']
    ] },
    { t: 'p', text: "To see exactly which Python is running, use `which python` (macOS, Linux) or `where python` (Windows), or print `sys.executable` from inside the program. In VS Code, use \"Python: Select Interpreter\" and choose the one inside `.venv`." },
    { t: 'quiz', q: 'When a file is imported by another file, what is its `__name__`?', options: ['`"__main__"`', 'The module name', '`None`', 'The full file path'], answer: 1, why: 'Only the file you run directly gets `"__main__"`.' },
    { t: 'quiz', q: 'Why use one virtual environment per project?', options: ['It makes Python run faster', 'So projects can hold different library versions', 'It is required to use `import`', 'To hide your source code'], answer: 1, why: 'Isolation prevents one project\'s upgrades from breaking another.' },
    { t: 'qa', title: 'Interview questions', items: [
      { q: 'Module vs package vs library?', a: 'A module is one `.py` file. A package is a folder of modules. "Library" is a loose word for reusable code you install, usually one or more packages.' },
      { q: 'What is a circular import?', a: 'Two modules that import each other, so one is used before it finishes loading. Fix it by moving shared code to a third module, or restructuring.' },
      { q: 'How do you make a build reproducible?', a: 'Use an isolated environment and pin exact versions with a lock file (`uv.lock`) or a frozen requirements file.' }
    ] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Create `shapes.py` with `area(width, height)` and a `__main__` check that prints a test value. Create `app.py` that imports it and prints `area(3, 4)`. Correct result: `python3 shapes.py` prints your test, while `python3 app.py` prints only `12`. If the test also appears, the guard is missing." },
    { t: 'keypoints', items: [
      'A module is a file, a package is a folder of modules.',
      '`if __name__ == "__main__":` guards code that should run only directly.',
      'Create a venv per project and install with `python -m pip`.',
      'uv does the same jobs faster with `uv add` and `uv run`.',
      'Commit the dependency list or lock file, never `.venv`.'
    ] }
  ]
},
{
  id: 'files-exceptions', title: 'Files, JSON & Exceptions', minutes: 20, part: 'Part 3 · Building Blocks',
  summary: 'Save data so it survives after the program ends, and handle failures without crashing or hiding bugs.',
  blocks: [
    { t: 'h', text: 'Why files?' },
    { t: 'p', text: "Variables live in memory and vanish when the program ends. To keep data, write it to a **file** on disk. A **path** says where a file is: `notes.txt` (in the current folder) or `data/notes.txt` (inside `data`)." },
    { t: 'code', lang: 'python', title: 'Write, append, read', code: py`with open("notes.txt", "w", encoding="utf-8") as f:
    f.write("Buy milk\n")
    f.write("Call Ravi\n")

with open("notes.txt", "a", encoding="utf-8") as f:
    f.write("Revise Python\n")

with open("notes.txt", encoding="utf-8") as f:
    for number, line in enumerate(f, start=1):
        print(number, line.strip())`, notes: [
      { line: 1, text: '"w" writes and ERASES any existing content' },
      { line: 2, text: 'write adds no line break, so include \\n' },
      { line: 5, text: '"a" appends to the end' },
      { line: 8, text: 'No mode means "r": read text' },
      { line: 9, text: 'Looping over a file reads one line at a time' },
      { line: 10, text: 'strip removes the trailing newline' }
    ], output: '1 Buy milk\n2 Call Ravi\n3 Revise Python' },
    { t: 'table', title: 'File modes', head: ['Mode', 'Meaning', 'If file is missing'], rows: [
      ['`"r"`', 'read (default)', 'error'],
      ['`"w"`', 'write, erasing old content', 'created'],
      ['`"a"`', 'append at the end', 'created'],
      ['`"x"`', 'create a new file only', 'created (error if it exists)'],
      ['add `"b"`', 'binary: bytes, not text', 'as above']
    ] },
    { t: 'h3', text: 'Why `with`?' },
    { t: 'p', text: "An open file uses a system resource and your writes may sit in a temporary buffer. The `with` block **closes the file automatically** when it ends, even if an error happens inside. An object that works with `with` is called a **context manager**." },
    { t: 'diagram', kind: 'flow', title: 'Life of a with block', steps: [
      { label: 'open', sub: 'file ready', tone: 'violet' },
      { label: 'your block', sub: 'read or write', tone: 'cyan' },
      { label: 'close', sub: 'always runs', tone: 'green' }
    ] },
    { t: 'callout', kind: 'tip', title: 'Always say the encoding', text: "Python 3.15 uses UTF-8 by default, but older versions (still very common) use a system-dependent encoding, especially on Windows. Writing `encoding=\"utf-8\"` behaves the same everywhere." },

    { t: 'h', text: 'Paths with pathlib' },
    { t: 'p', text: "The `pathlib` module treats a path as an object with useful methods. It also handles the difference between Windows and other systems for you." },
    { t: 'code', lang: 'python', title: 'pathlib basics', code: py`from pathlib import Path

folder = Path("reports")
folder.mkdir(exist_ok=True)

file = folder / "june.txt"
file.write_text("sales: 120", encoding="utf-8")

print(file.exists(), file.name, file.suffix)
print(file.read_text(encoding="utf-8"))
print([p.name for p in folder.glob("*.txt")])`, notes: [
      { line: 4, text: 'Make the folder; no error if it is already there' },
      { line: 6, text: '/ joins path parts' },
      { line: 7, text: 'Open, write and close in one call' },
      { line: 11, text: 'glob finds matching files; the [ ... for ] form builds a list' }
    ], output: "True june.txt .txt\nsales: 120\n['june.txt']" },
    { t: 'p', text: "Relative paths start from the folder you **ran the command in**, not the folder holding the script. To anchor to the script, use `Path(__file__).parent / \"data.txt\"`." },
    { t: 'hand', text: "Always ask \"relative to what?\". `open(\"notes.txt\")` looks in the folder your terminal is sitting in, not next to your `.py` file. That is why a script that works from one folder says \"file not found\" from another." },

    { t: 'h', text: 'JSON and CSV' },
    { t: 'p', text: "Plain text is not enough for structured data. **JSON** is a text format that looks like Python dicts and lists and is understood by almost every language and web service. **CSV** is a table as text, one row per line, values separated by commas." },
    { t: 'code', lang: 'python', title: 'Saving and loading JSON', code: py`import json

user = {"name": "Asha", "active": True, "tags": ["new"], "phone": None}

text = json.dumps(user)
print(text)

with open("user.json", "w", encoding="utf-8") as f:
    json.dump(user, f, indent=2)

with open("user.json", encoding="utf-8") as f:
    loaded = json.load(f)
print(loaded == user, loaded["tags"][0])`, notes: [
      { line: 5, text: 'dumps: object to string (s is for string)' },
      { line: 9, text: 'dump: object straight into a file' },
      { line: 12, text: 'load: file back into Python objects' }
    ], output: '{"name": "Asha", "active": true, "tags": ["new"], "phone": null}\nTrue new' },
    { t: 'table', title: 'Python and JSON', head: ['Python', 'JSON'], rows: [
      ['`dict`', 'object `{}`'],
      ['`list`, `tuple`', 'array `[]`'],
      ['`True` / `False`', '`true` / `false`'],
      ['`None`', '`null`']
    ] },
    { t: 'code', lang: 'python', title: 'CSV with the csv module', code: py`import csv

rows = [{"name": "Asha", "score": 91}, {"name": "Ravi", "score": 78}]

with open("scores.csv", "w", newline="", encoding="utf-8") as f:
    writer = csv.DictWriter(f, fieldnames=["name", "score"])
    writer.writeheader()
    writer.writerows(rows)

with open("scores.csv", newline="", encoding="utf-8") as f:
    for row in csv.DictReader(f):
        print(row["name"], int(row["score"]) + 1)`, notes: [
      { line: 5, text: 'newline="" is what the csv module asks for' },
      { line: 11, text: 'Each row arrives as a dict' },
      { line: 12, text: 'CSV values are always strings: convert them' }
    ], output: 'Asha 92\nRavi 79' },

    { t: 'h', text: 'Exceptions: when things go wrong' },
    { t: 'p', text: "An **exception** is Python's signal that something failed: a missing file, bad input, division by zero. If nobody handles it, the program stops with a traceback. `try` / `except` lets you **catch** it and react." },
    { t: 'code', lang: 'python', title: 'The full shape', code: py`def read_number(text):
    try:
        value = int(text)
    except ValueError:
        print(f"{text!r} is not a number")
        return None
    else:
        print("Parsed fine")
        return value
    finally:
        print("Done")

print(read_number("42"))
print(read_number("ten"))`, notes: [
      { line: 2, text: 'try: the code that might fail' },
      { line: 4, text: 'Runs only for this kind of error' },
      { line: 5, text: '!r shows the value with quotes' },
      { line: 7, text: 'Runs only if nothing failed' },
      { line: 10, text: 'Runs in every case: use it for clean-up' }
    ], output: "Parsed fine\nDone\n42\n'ten' is not a number\nDone\nNone" },
    { t: 'hand', text: "Read it as four questions. `try`: can you do this? `except`: it failed that way, now what? `else`: it worked, what next? `finally`: either way, what must be tidied up? Even a `return` in the other parts does not skip `finally`." },
    { t: 'diagram', kind: 'flow', direction: 'col', title: 'How an exception travels', steps: [
      { label: 'load_user() raises', sub: 'no handler here', tone: 'red' },
      { label: 'goes to caller', sub: 'start_app(): no handler', tone: 'amber' },
      { label: 'goes to top level', sub: 'except found, or crash', tone: 'violet' }
    ], caption: 'An exception climbs up the chain of calls until some `except` matches.' },
    { t: 'table', title: 'Exceptions you will meet', head: ['Exception', 'Raised when'], rows: [
      ['`FileNotFoundError`', 'opening a file that is not there'],
      ['`KeyError`', 'dict key is missing'],
      ['`IndexError`', 'list index is out of range'],
      ['`ValueError`', 'value is unusable, e.g. `int("x")`'],
      ['`TypeError`', 'wrong type for the operation'],
      ['`ZeroDivisionError`', 'dividing by zero']
    ] },
    { t: 'compare', left: { title: 'Hides every problem', tone: 'bad', lang: 'python', code: 'try:\n    save(order)\nexcept:\n    pass' }, right: { title: 'Handles what you expect', tone: 'good', lang: 'python', code: 'try:\n    save(order)\nexcept OSError as error:\n    print("Save failed:", error)\n    raise' } },
    { t: 'p', text: "Catch the **narrowest** type you can handle. A bare `except:` even swallows your `Ctrl + C`. A lone `raise` re-throws the same exception after you have logged it." },

    { t: 'h', text: 'Raising your own' },
    { t: 'code', lang: 'python', title: 'Custom exceptions and chaining', code: py`class ConfigError(Exception):
    pass

def load_port(settings):
    try:
        port = int(settings["port"])
    except (KeyError, ValueError) as error:
        raise ConfigError("bad port setting") from error
    if not 0 < port < 65536:
        raise ValueError(f"port out of range: {port}")
    return port

try:
    load_port({})
except ConfigError as error:
    print(error, "| cause:", type(error.__cause__).__name__)`, notes: [
      { line: 1, text: 'A new exception type (classes are the next lecture)' },
      { line: 7, text: 'One handler for two types' },
      { line: 8, text: 'from keeps the original error attached' },
      { line: 10, text: 'raise signals a problem yourself' }
    ], output: 'bad port setting | cause: KeyError' },
    { t: 'callout', kind: 'info', title: 'Easier to ask forgiveness', text: "Python style often tries the action and handles failure, instead of checking first. For example, open the file and catch `FileNotFoundError`: the file could disappear between a check and the open." },
    { t: 'analogy', title: 'Safety net', text: "A trapeze net is placed where a fall is expected and survivable. Stretching a net over the whole circus, so that nobody ever notices a broken rope, helps no one." },
    { t: 'hand', text: "A silent `except: pass` has cost teams entire weekends. If you truly mean to ignore an error, write a comment saying why." },
    { t: 'h', text: 'The exception family tree' },
    { t: 'p', text: "Exceptions are organised in a hierarchy. Catching a parent also catches its children, so `except OSError` handles a missing file and a permission problem alike. Put specific handlers **before** general ones, because the first match wins." },
    { t: 'diagram', kind: 'tree', title: 'Part of the hierarchy', root: { label: 'BaseException', children: [
      { label: 'KeyboardInterrupt' },
      { label: 'Exception', children: [
        { label: 'OSError', sub: 'FileNotFoundError' },
        { label: 'LookupError', sub: 'KeyError' },
        { label: 'ValueError' }
      ] }
    ] } },
    { t: 'h3', text: 'Walkthrough: following one failure upwards' },
    { t: 'code', lang: 'python', title: 'Where is the exception caught?', code: py`def read_age(record):
    return int(record["age"])

def load(records):
    ages = []
    for record in records:
        try:
            ages.append(read_age(record))
        except (KeyError, ValueError) as error:
            print("skipped:", type(error).__name__, error)
    return ages

print(load([{"age": "31"}, {"age": "old"}, {}]))`, output: "skipped: ValueError invalid literal for int() with base 10: 'old'\nskipped: KeyError 'age'\n[31]", notes: [
      { line: 2, text: 'No try here: this function cannot decide what to do with bad data' },
      { line: 7, text: 'The try is inside the loop, so one bad record does not stop the rest' },
      { line: 9, text: 'Only the two failures we expect' }
    ] },
    { t: 'p', text: "For the second record, `int(\"old\")` raises inside `read_age`. That function has no handler, so Python leaves it and looks in the caller, `load`. The `try` there matches `ValueError`, runs the `except` block and continues with the next record." },
    { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
      ['`FileNotFoundError` although the file is next to the script', 'The terminal is in another folder', 'Build the path from `Path(__file__).parent`'],
      ['The file is empty after reading', 'Opened with `"w"`, which erases first', 'Use `"r"` to read'],
      ['Second `f.read()` returns `""`', 'The read position is at the end', 'Keep the first result, or `f.seek(0)`'],
      ['`UnicodeDecodeError`', 'File is not the encoding you stated', 'Find the real encoding, often `utf-8-sig` or `cp1252`'],
      ['`TypeError: Object of type datetime is not JSON serializable`', 'JSON has no date type', 'Store `value.isoformat()`']
    ] },
    { t: 'h', text: 'Mini project: a to-do list that remembers' },
    { t: 'p', text: "This program joins files, JSON and exception handling. It loads existing tasks, adds one and saves them again, and it behaves well on the very first run or if the file is damaged." },
    { t: 'code', lang: 'python', title: 'todo.py', code: py`import json
from pathlib import Path

DATA = Path("todo.json")

def load():
    try:
        return json.loads(DATA.read_text(encoding="utf-8"))
    except FileNotFoundError:
        return []
    except json.JSONDecodeError:
        print("Warning: todo.json is damaged, starting empty")
        return []

def save(tasks):
    DATA.write_text(json.dumps(tasks, indent=2), encoding="utf-8")

def add(title):
    tasks = load()
    tasks.append({"title": title, "done": False})
    save(tasks)

add("Practise exceptions")
add("Build the API")
for number, task in enumerate(load(), start=1):
    print(number, task["title"], task["done"])`, notes: [
      { line: 8, text: 'Read the text, then parse the JSON' },
      { line: 9, text: 'First run: no file yet, which is normal' },
      { line: 11, text: 'The file exists but is not valid JSON' },
      { line: 16, text: 'indent=2 keeps the file readable' }
    ], output: '1 Practise exceptions False\n2 Build the API False' },
    { t: 'callout', kind: 'warn', title: 'Do not silently destroy data', text: "In a real application, back up a damaged file before saving over it. Returning an empty list here means the next `save` would replace the old content." },
    { t: 'h3', text: 'Write your own context manager' },
    { t: 'p', text: "Whenever something must be undone or closed, a context manager is a neat fit. The `contextlib` module builds one from a function. The `yield` line marks where your `with` block runs (`yield` is explained fully in the generators lecture; read it here as \"pause and let the block run\")." },
    { t: 'code', lang: 'python', title: 'A timing context manager', code: py`from contextlib import contextmanager

@contextmanager
def section(title):
    print(f"--- {title}")
    try:
        yield
    finally:
        print(f"--- end of {title}")

with section("report"):
    print("working")`, notes: [
      { line: 3, text: 'A decorator that turns the function into a context manager' },
      { line: 7, text: 'The body of the with block runs here' },
      { line: 8, text: 'finally makes the closing line run even after an error' }
    ], output: '--- report\nworking\n--- end of report' },
    { t: 'h3', text: 'Record errors properly' },
    { t: 'p', text: "In long-running programs, use the `logging` module instead of `print`. Inside an `except` block, `logging.exception(\"payment failed\")` records your message together with the full traceback, which is what you will need when something breaks at night." },
    { t: 'quiz', q: 'What happens to an existing file opened with mode `"w"`?', options: ['Text is added at the end', 'Its content is erased', 'An error is raised', 'Nothing until you read it'], answer: 1, why: '`"w"` truncates the file as soon as it is opened. Use `"a"` to add.' },
    { t: 'quiz', q: 'When does a `finally` block run?', options: ['Only after an error', 'Only when there is no error', 'Whether or not there was an error', 'Only if you call it'], answer: 2, why: 'It is meant for clean-up that must always happen.' },
    { t: 'qa', title: 'Interview questions', items: [
      { q: 'What does `with` do internally?', a: 'It calls the object\'s `__enter__` method on the way in and `__exit__` on the way out, even when an exception occurs. That guarantees clean-up.' },
      { q: '`except Exception` vs bare `except`?', a: 'A bare `except` also catches `KeyboardInterrupt` and `SystemExit`. `except Exception` leaves those alone, but still should be used sparingly.' },
      { q: 'How do you read a very large file?', a: 'Loop over the file object line by line (or read in chunks) so the whole file is never loaded into memory.' }
    ] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Write a script that counts the lines, words and characters of a text file whose name you type, like the Unix `wc` command. Correct behaviour: a file containing `hi there` and a newline gives 1 line, 2 words, 9 characters, and a wrong file name prints a friendly message instead of a traceback." },
    { t: 'keypoints', items: [
      'Use `with open(...)` and state `encoding="utf-8"`.',
      '`"w"` erases, `"a"` appends.',
      '`pathlib.Path` makes path handling clean.',
      '`json.dump/load` for files, `dumps/loads` for strings.',
      'Catch specific exceptions; never silence everything.',
      '`raise ... from error` preserves the cause.'
    ] }
  ]
},
{
  id: 'oop', title: 'Object-Oriented Programming', minutes: 23, part: 'Part 4 · Intermediate',
  summary: 'Classes, objects, inheritance, dunder methods and when composition is the better answer.',
  blocks: [
    { t: 'h', text: 'Classes and objects' },
    { t: 'p', text: "So far data (a dict) and behaviour (functions) lived apart. **Object-oriented programming** bundles them. A **class** is a blueprint. An **object** (or **instance**) is one thing built from it. Data stored on an object is an **attribute**; a function defined in a class is a **method**." },
    { t: 'analogy', title: 'Blueprint and house', text: "One architect's plan can produce many houses. Each house has its own paint colour and residents, but all follow the same layout. The plan is the class; each house is an object." },
    { t: 'code', lang: 'python', title: 'A first class', code: py`class Account:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance

    def deposit(self, amount):
        if amount <= 0:
            raise ValueError("amount must be positive")
        self.balance += amount

asha = Account("Asha")
ravi = Account("Ravi", 500)
asha.deposit(100)
print(asha.owner, asha.balance)
print(ravi.owner, ravi.balance)`, notes: [
      { line: 1, text: 'Class names use CapitalisedWords' },
      { line: 2, text: '__init__ runs automatically for every new object' },
      { line: 3, text: 'self is the object being set up' },
      { line: 6, text: 'Every normal method receives the object as self' },
      { line: 11, text: 'Calling the class creates an instance' },
      { line: 13, text: 'Python turns this into Account.deposit(asha, 100)' }
    ], output: 'Asha 100\nRavi 500' },
    { t: 'hand', text: "`self` simply means \"the object we are talking about right now\". When you write `asha.deposit(100)`, Python quietly passes `asha` in as `self`. So `self.balance` is Asha's balance and nobody else's." },
    { t: 'diagram', kind: 'tree', title: 'One class, two objects', root: { label: 'Account', sub: 'methods: deposit', children: [
      { label: 'asha', sub: 'balance = 100' },
      { label: 'ravi', sub: 'balance = 500' }
    ] }, caption: 'Methods are stored once on the class. Attribute values are stored on each object.' },

    { t: 'h', text: 'Class attributes vs instance attributes' },
    { t: 'code', lang: 'python', title: 'Shared and personal data', code: py`class Student:
    school = "JRU"
    skills = []

    def __init__(self, name):
        self.name = name
        self.badges = []

a = Student("Asha")
b = Student("Ravi")
a.skills.append("python")
a.badges.append("star")
a.school = "Other"

print(b.skills, b.badges)
print(a.school, b.school, Student.school)`, notes: [
      { line: 2, text: 'Class attribute: shared by all instances' },
      { line: 3, text: 'A shared mutable list: almost always a bug' },
      { line: 7, text: 'A fresh list for each object' },
      { line: 13, text: 'Assigning creates an instance attribute that hides the class one' }
    ], output: "['python'] []\nOther JRU JRU" },
    { t: 'hand', text: "A class attribute is the classroom notice board: one board that everyone reads. An instance attribute is your own notebook. `a.school = \"Other\"` does not repaint the board. It writes a line in Asha's notebook, which she reads first." },

    { t: 'h', text: 'Encapsulation and properties' },
    { t: 'p', text: "**Encapsulation** means an object looks after its own data. Python has no truly private attributes. A leading underscore, `_balance`, is a polite sign saying \"internal, do not touch\". A **property** lets you add checks while callers still write plain attribute access." },
    { t: 'code', lang: 'python', title: 'A validated property', code: py`class Product:
    def __init__(self, name, price):
        self.name = name
        self.price = price

    @property
    def price(self):
        return self._price

    @price.setter
    def price(self, value):
        if value < 0:
            raise ValueError("price cannot be negative")
        self._price = value

item = Product("Pen", 10)
item.price = 12
print(item.price)
try:
    item.price = -5
except ValueError as error:
    print(error)`, notes: [
      { line: 4, text: 'Even __init__ goes through the setter below' },
      { line: 6, text: '@ lines are decorators: they change how the next function behaves' },
      { line: 10, text: 'Runs when someone assigns item.price' },
      { line: 14, text: 'The real value is kept under _price' }
    ], output: '12\nprice cannot be negative' },
    { t: 'p', text: "Decorators are explained fully two lectures from now. A name with two leading underscores, `__secret`, is renamed internally to `_ClassName__secret` (**name mangling**) to avoid clashes in subclasses; it is not security." },

    { t: 'h', text: 'Inheritance' },
    { t: 'p', text: "**Inheritance** lets a class reuse another. The **child** (subclass) gets everything from the **parent** (superclass) and can add or **override** (replace) methods." },
    { t: 'code', lang: 'python', title: 'Overriding and super()', code: py`class Employee:
    def __init__(self, name, salary):
        self.name = name
        self.salary = salary

    def pay(self):
        return self.salary

    def describe(self):
        return f"{self.name} earns {self.pay()}"

class Manager(Employee):
    def __init__(self, name, salary, bonus):
        super().__init__(name, salary)
        self.bonus = bonus

    def pay(self):
        return super().pay() + self.bonus

for person in [Employee("Ravi", 50), Manager("Meena", 80, 20)]:
    print(person.describe())

print(isinstance(Manager("x", 1, 1), Employee))`, notes: [
      { line: 12, text: 'Manager inherits from Employee' },
      { line: 14, text: 'Let the parent set up its own attributes' },
      { line: 18, text: 'Reuse the parent result, then extend it' },
      { line: 20, text: 'Same call, different behaviour: polymorphism' },
      { line: 23, text: 'A Manager is also an Employee' }
    ], output: 'Ravi earns 50\nMeena earns 100\nTrue' },
    { t: 'p', text: "**Polymorphism** means different objects answer the same message in their own way. Python also practises **duck typing**: if an object has the method you need, its class does not matter." },
    { t: 'h3', text: 'Multiple inheritance and the MRO' },
    { t: 'code', lang: 'python', title: 'Method resolution order', code: py`class Base:
    def hello(self):
        return "Base"

class Left(Base):
    def hello(self):
        return "Left>" + super().hello()

class Right(Base):
    def hello(self):
        return "Right>" + super().hello()

class Child(Left, Right):
    pass

print(Child().hello())
print([c.__name__ for c in Child.__mro__])`, notes: [
      { line: 7, text: 'super() means "next in the MRO", not simply "my parent"' },
      { line: 13, text: 'Two parents; the order written matters' }
    ], output: "Left>Right>Base\n['Child', 'Left', 'Right', 'Base', 'object']" },
    { t: 'diagram', kind: 'flow', title: 'Search order for Child', steps: [
      { label: 'Child', tone: 'violet' },
      { label: 'Left', tone: 'cyan' },
      { label: 'Right', tone: 'cyan' },
      { label: 'Base', tone: 'amber' },
      { label: 'object', tone: 'gray' }
    ], caption: 'The MRO (method resolution order) is the list Python walks to find a method. Every class finally inherits from `object`.' },

    { t: 'h', text: 'Dunder methods' },
    { t: 'p', text: "Methods named with double underscores (**dunder** methods) are hooks Python calls for you. They make your objects work with `print`, `==`, `len` and `+`." },
    { t: 'code', lang: 'python', title: 'Making objects feel built in', code: py`class Playlist:
    def __init__(self, songs):
        self.songs = list(songs)

    def __repr__(self):
        return f"Playlist({self.songs})"

    def __len__(self):
        return len(self.songs)

    def __eq__(self, other):
        if not isinstance(other, Playlist):
            return NotImplemented
        return self.songs == other.songs

    def __add__(self, other):
        return Playlist(self.songs + other.songs)

mix = Playlist(["a"]) + Playlist(["b"])
print(mix)
print(len(mix), mix == Playlist(["a", "b"]))`, notes: [
      { line: 5, text: 'Developer-friendly text; also used by print if no __str__' },
      { line: 8, text: 'Called by len(mix)' },
      { line: 13, text: 'Lets Python try the other side instead of lying' },
      { line: 16, text: 'Called by the + operator' }
    ], output: "Playlist(['a', 'b'])\n2 True" },
    { t: 'table', title: 'Common dunder methods', head: ['Method', 'Triggered by'], rows: [
      ['`__init__`', 'creating an object'],
      ['`__str__` / `__repr__`', '`print(x)` / REPL and debugging'],
      ['`__eq__`, `__lt__`', '`==`, `<` (and sorting)'],
      ['`__hash__`', 'using it in a set or as a dict key'],
      ['`__len__`, `__getitem__`', '`len(x)`, `x[0]`'],
      ['`__enter__`, `__exit__`', '`with` blocks']
    ] },
    { t: 'callout', kind: 'info', title: 'Equality and hashing', text: "Without `__eq__`, two objects are equal only if they are the same object. If you define `__eq__`, Python removes the default hash, so add `__hash__` if the object must live in a set." },

    { t: 'h', text: 'Class methods, static methods, abstract classes' },
    { t: 'code', lang: 'python', title: 'Alternative constructors and contracts', code: py`from abc import ABC, abstractmethod

class Shape(ABC):
    @abstractmethod
    def area(self):
        ...

class Square(Shape):
    def __init__(self, side):
        self.side = side

    def area(self):
        return self.side ** 2

    @classmethod
    def from_text(cls, text):
        return cls(int(text))

    @staticmethod
    def is_valid(side):
        return side > 0

print(Square.from_text("4").area(), Square.is_valid(-1))
try:
    Shape()
except TypeError:
    print("Shape cannot be created directly")`, notes: [
      { line: 3, text: 'ABC: abstract base class' },
      { line: 4, text: 'Every concrete subclass must provide this' },
      { line: 6, text: '... is a placeholder body' },
      { line: 15, text: 'Receives the class (cls), often used to build objects' },
      { line: 19, text: 'Receives neither: a plain function grouped here' }
    ], output: '16 False\nShape cannot be created directly' },

    { t: 'h3', text: 'Walkthrough: how Python finds asha.deposit' },
    { t: 'p', text: "An object stores its **data** itself, but its **methods** live once, on the class. So what happens when you write `asha.deposit(100)`?" },
    { t: 'diagram', kind: 'flow', title: 'Attribute lookup', steps: [
      { label: 'asha.__dict__', sub: 'owner, balance', tone: 'violet' },
      { label: 'Account', sub: 'deposit found here', tone: 'green' },
      { label: 'parents in MRO', sub: 'checked if not found', tone: 'cyan' },
      { label: 'AttributeError', sub: 'nothing matched', tone: 'red' }
    ], caption: 'The search stops at the first match. Properties are a special case: a property on the class is consulted before the instance dictionary.' },
    { t: 'code', lang: 'python', title: 'The same call written the long way', code: py`class Account:
    def __init__(self, owner):
        self.owner = owner
        self.balance = 0

    def deposit(self, amount):
        self.balance += amount

asha = Account("Asha")
print(asha.__dict__)
asha.deposit(100)
Account.deposit(asha, 50)
print(asha.balance)
print("deposit" in asha.__dict__, "deposit" in Account.__dict__)`, output: "{'owner': 'Asha', 'balance': 0}\n150\nFalse True", notes: [
      { line: 10, text: '__dict__ shows what this object itself stores' },
      { line: 11, text: 'Python turns this into the form on the next line' },
      { line: 12, text: 'Same function, with the object passed by hand as self' }
    ] },
    { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
      ['`takes 1 positional argument but 2 were given`', 'Method defined without `self`', 'Add `self` as the first parameter'],
      ['`AttributeError: object has no attribute`', 'Child `__init__` never called `super().__init__()`', 'Call it first'],
      ['One object changes and all of them change', 'A mutable class attribute', 'Create the list in `__init__`'],
      ['`RecursionError` in a property', 'The setter assigns to `self.price`, calling itself', 'Store in `self._price`']
    ] },
    { t: 'h', text: 'Composition over inheritance' },
    { t: 'compare', left: { title: 'Inheritance: "is a"', tone: 'neutral', items: ['A Manager is an Employee', 'Child is tightly tied to parent internals', 'Deep chains become hard to follow'] }, right: { title: 'Composition: "has a"', tone: 'good', items: ['A Car has an Engine', 'Swap the part without changing the whole', 'Easy to test with a fake part'] } },
    { t: 'p', text: "**Composition** means an object holds other objects and delegates work to them. Prefer it unless there is a genuine \"is a\" relationship. And do not force a class where a function and a dict are enough." },
    { t: 'table', title: 'The four OOP ideas', head: ['Idea', 'In one line'], rows: [
      ['Encapsulation', 'object guards its own data'],
      ['Abstraction', 'show what it does, hide how'],
      ['Inheritance', 'reuse and specialise a class'],
      ['Polymorphism', 'same call, type-specific behaviour']
    ] },
    { t: 'hand', text: "Forgetting `self` is a rite of passage. If Python says a method 'takes 1 positional argument but 2 were given', check the first parameter." },
    { t: 'h', text: 'Putting it together: a tiny library' },
    { t: 'p', text: "Design questions in interviews often sound like \"model a library\" or \"model a parking lot\". Start by listing the nouns (they become classes) and the verbs (they become methods)." },
    { t: 'code', lang: 'python', title: 'library.py', code: py`class Book:
    def __init__(self, title):
        self.title = title
        self.borrower = None

    @property
    def available(self):
        return self.borrower is None

class Library:
    def __init__(self):
        self._books = {}

    def add(self, book):
        self._books[book.title] = book

    def lend(self, title, member):
        book = self._books[title]
        if not book.available:
            raise ValueError(f"{title} is already borrowed")
        book.borrower = member

    def available_titles(self):
        return [b.title for b in self._books.values() if b.available]

library = Library()
library.add(Book("Dune"))
library.add(Book("Emma"))
library.lend("Dune", "Asha")
print(library.available_titles())
try:
    library.lend("Dune", "Ravi")
except ValueError as error:
    print(error)`, notes: [
      { line: 7, text: 'A computed attribute: it can never disagree with borrower' },
      { line: 10, text: 'Library HAS books: composition' },
      { line: 12, text: 'A dict gives quick lookup by title' },
      { line: 20, text: 'The object enforces its own rule' }
    ], output: "['Emma']\nDune is already borrowed" },
    { t: 'diagram', kind: 'tree', title: 'The objects at run time', root: { label: 'library', sub: 'Library', children: [
      { label: 'Book Dune', sub: 'borrower: Asha' },
      { label: 'Book Emma', sub: 'borrower: None' }
    ] } },
    { t: 'h3', text: 'Sorting your own objects' },
    { t: 'code', lang: 'python', title: 'Comparison methods', code: py`from functools import total_ordering

@total_ordering
class Version:
    def __init__(self, major, minor):
        self.key = (major, minor)

    def __eq__(self, other):
        return self.key == other.key

    def __lt__(self, other):
        return self.key < other.key

    def __str__(self):
        return f"{self.key[0]}.{self.key[1]}"

releases = [Version(3, 15), Version(3, 9), Version(3, 12)]
print(*sorted(releases))
print(Version(3, 15) > Version(3, 9))`, notes: [
      { line: 3, text: 'Fills in >, <= and >= from == and <' },
      { line: 11, text: 'sorted() relies on <' },
      { line: 14, text: 'Used by print' }
    ], output: '3.9 3.12 3.15\nTrue' },
    { t: 'callout', kind: 'tip', title: 'Mixins', text: "A **mixin** is a small class that only adds one ability, such as turning an object into JSON, and is combined with a main parent through multiple inheritance. Keep mixins free of their own state and they stay easy to reason about." },
    { t: 'quiz', q: 'What is `self`?', options: ['A keyword for the class', 'The instance the method was called on', 'The parent class', 'A global variable'], answer: 1, why: 'It is an ordinary parameter name (by strong convention) that receives the instance.' },
    { t: 'quiz', q: 'Which dunder method does `len(obj)` call?', options: ['`__size__`', '`__count__`', '`__len__`', '`__init__`'], answer: 2, why: '`len` delegates to `__len__`.' },
    { t: 'qa', title: 'Interview questions', items: [
      { q: '`__str__` vs `__repr__`?', a: '`__str__` is a readable form for users. `__repr__` is an unambiguous form for developers and is the fallback when `__str__` is missing.' },
      { q: '`@classmethod` vs `@staticmethod`?', a: 'A class method receives the class and works with it, for example as an alternative constructor. A static method receives nothing automatically.' },
      { q: 'What is the MRO?', a: 'The order Python searches classes for an attribute, computed by the C3 linearisation algorithm and visible as `Class.__mro__`.' },
      { q: '`__new__` vs `__init__`?', a: '`__new__` creates and returns the object; `__init__` then initialises it. You rarely override `__new__`.' }
    ] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Model a `Stack` class with `push`, `pop`, `peek` and `__len__`, keeping a list inside (composition, not `class Stack(list)`). Correct behaviour: after `push(1)` and `push(2)`, `len(s)` is 2, `s.pop()` is 2, `s.peek()` is 1, and popping an empty stack raises an error with a message you wrote." },
    { t: 'keypoints', items: [
      'A class is a blueprint; instances hold their own attributes.',
      'Put mutable data in `__init__`, not on the class.',
      'Use `@property` to validate without changing the caller code.',
      '`super()` follows the MRO.',
      'Dunder methods connect your objects to Python syntax.',
      'Prefer composition unless it is truly "is a".'
    ] }
  ]
},
{
  id: 'comprehensions-generators-decorators', title: 'Comprehensions, Iterators, Generators & Decorators', minutes: 22, part: 'Part 4 · Intermediate',
  summary: 'The four ideas that make code feel "Pythonic", built up one step at a time.',
  blocks: [
    { t: 'h', text: 'Comprehensions: build a collection in one line' },
    { t: 'p', text: "A very common loop creates an empty list and appends to it. A **comprehension** says the same thing in one readable line: `[expression for item in source if condition]`." },
    { t: 'codetabs', tabs: [
      { label: 'Loop', lang: 'python', code: py`squares = []
for n in range(6):
    if n % 2 == 0:
        squares.append(n * n)
print(squares)  # [0, 4, 16]` },
      { label: 'Comprehension', lang: 'python', code: py`squares = [n * n for n in range(6) if n % 2 == 0]
print(squares)  # [0, 4, 16]` }
    ] },
    { t: 'code', lang: 'python', title: 'List, dict, set and nested forms', code: py`names = ["asha", "ravi", "meena", "ravi"]

print([n.title() for n in names])
print({n: len(n) for n in names})
print(sorted({n[0] for n in names}))
print(["even" if n % 2 == 0 else "odd" for n in range(3)])

grid = [[1, 2], [3, 4]]
print([value for row in grid for value in row])`, notes: [
      { line: 4, text: 'Braces with key: value make a dict' },
      { line: 5, text: 'Braces with one value make a set' },
      { line: 6, text: 'if/else BEFORE for chooses the value; if AFTER filters' },
      { line: 9, text: 'Read the for parts left to right, like nested loops' }
    ], output: "['Asha', 'Ravi', 'Meena', 'Ravi']\n{'asha': 4, 'ravi': 4, 'meena': 5}\n['a', 'm', 'r']\n['even', 'odd', 'even']\n[1, 2, 3, 4]" },
    { t: 'callout', kind: 'tip', title: 'Readability wins', text: "If a comprehension needs two conditions and two loops, write a normal loop. Also do not use a comprehension only for its side effects, such as printing." },

    { t: 'h', text: 'Iterables and iterators' },
    { t: 'p', text: "Anything you can loop over is an **iterable**: lists, strings, dicts, files. When a `for` loop starts, it asks the iterable for an **iterator**, an object that remembers its position and hands out one item each time you call `next()`." },
    { t: 'code', lang: 'python', title: 'A for loop, by hand', code: py`colours = ["red", "blue"]
it = iter(colours)

print(next(it))
print(next(it))
try:
    next(it)
except StopIteration:
    print("no more items")`, notes: [
      { line: 2, text: 'iter() gets an iterator from the iterable' },
      { line: 4, text: 'next() gives one item and advances' },
      { line: 8, text: 'StopIteration is how the end is signalled; for handles it silently' }
    ], output: 'red\nblue\nno more items' },
    { t: 'diagram', kind: 'seq', title: 'What a for loop does', actors: ['for loop', 'list', 'iterator'], messages: [
      { from: 0, to: 1, text: 'iter()' },
      { from: 1, to: 0, text: 'iterator', dashed: true },
      { from: 0, to: 2, text: 'next()' },
      { from: 2, to: 0, text: '"red"', dashed: true },
      { from: 0, to: 2, text: 'next() again ...' },
      { from: 2, to: 0, text: 'StopIteration', dashed: true }
    ] },

    { t: 'h', text: 'Generators: values on demand' },
    { t: 'p', text: "A **generator** is the easy way to write an iterator. Use `yield` instead of `return`. Each `yield` hands out one value and **pauses** the function; the next request resumes right after it, with all local variables intact." },
    { t: 'code', lang: 'python', title: 'Watch it pause', code: py`def countdown(n):
    print("start")
    while n > 0:
        yield n
        n -= 1
    print("finished")

gen = countdown(2)
print("created")
print(next(gen))
print(next(gen))
for value in gen:
    print(value)`, notes: [
      { line: 4, text: 'Give out n and freeze here' },
      { line: 8, text: 'Calling it runs NOTHING yet' },
      { line: 10, text: 'Runs until the first yield' },
      { line: 12, text: 'Resumes, finds no more yields, and the loop ends' }
    ], output: 'created\nstart\n2\n1\nfinished' },
    { t: 'hand', text: "`return` is leaving the building. `yield` is stepping out for a break with a bookmark in your page: you hand over one value, and next time you carry on from that exact line, with all your variables as you left them." },
    { t: 'analogy', title: 'Cooking to order', text: "A list is a buffet: everything is cooked up front and takes up space. A generator is a dosa counter: the next one is made only when you ask." },
    { t: 'code', lang: 'python', title: 'Memory and generator expressions', code: py`import sys

as_list = [n * n for n in range(1_000_000)]
as_gen = (n * n for n in range(1_000_000))

print(sys.getsizeof(as_list) > 1_000_000)
print(sys.getsizeof(as_gen) < 1000)

print(sum(as_gen))
print(sum(as_gen))`, notes: [
      { line: 4, text: 'Round brackets: a generator expression, nothing computed yet' },
      { line: 6, text: 'getsizeof reports the size in bytes' },
      { line: 9, text: 'Consumes the generator' },
      { line: 10, text: 'It is now empty: a generator can be used only once' }
    ], output: 'True\nTrue\n333332833333500000\n0' },
    { t: 'code', lang: 'python', title: 'A small pipeline', code: py`def read_lines():
    yield "INFO start"
    yield "ERROR disk full"
    yield "ERROR network"

def only_errors(lines):
    for line in lines:
        if line.startswith("ERROR"):
            yield line

def messages(lines):
    yield from (line.removeprefix("ERROR ") for line in lines)

for message in messages(only_errors(read_lines())):
    print(message)`, notes: [
      { line: 1, text: 'Imagine this reading a huge log file' },
      { line: 12, text: 'yield from passes on every item of another iterable' },
      { line: 14, text: 'One line at a time flows through all three stages' }
    ], output: 'disk full\nnetwork' },

    { t: 'h', text: 'Decorators: wrapping a function' },
    { t: 'p', text: "Recall two facts from *Functions*: functions are values, and an inner function can remember variables (a closure). A **decorator** uses both. It takes a function and returns a new one that does something extra around it." },
    { t: 'code', lang: 'python', title: 'Step 1: without the @ symbol', code: py`def shout(func):
    def wrapper(name):
        return func(name).upper() + "!"
    return wrapper

def greet(name):
    return f"hello {name}"

greet = shout(greet)
print(greet("asha"))`, notes: [
      { line: 1, text: 'Receives the original function' },
      { line: 3, text: 'Calls it, then changes the result' },
      { line: 9, text: 'Replace the name with the wrapped version' }
    ], output: 'HELLO ASHA!' },
    { t: 'p', text: "Writing `@shout` above `def greet` is exactly the same as `greet = shout(greet)`. That is the whole secret." },
    { t: 'code', lang: 'python', title: 'Step 2: a proper, reusable decorator', code: py`import functools
import time

def timed(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        result = func(*args, **kwargs)
        wrapper.last_seconds = time.perf_counter() - start
        print(f"{func.__name__} finished")
        return result
    return wrapper

@timed
def add(a, b):
    """Add two numbers."""
    return a + b

print(add(2, 3))
print(add.__name__, "-", add.__doc__)`, notes: [
      { line: 5, text: 'Keeps the original name and docstring' },
      { line: 6, text: 'Accept any arguments so it works on any function' },
      { line: 8, text: 'Call the real function and keep its result' },
      { line: 11, text: 'Forgetting this return makes everything give None' },
      { line: 14, text: 'Same as add = timed(add)' }
    ], output: 'add finished\n5\nadd - Add two numbers.' },
    { t: 'code', lang: 'python', title: 'Step 3: a decorator with settings', code: py`import functools

def retry(times):
    def decorate(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            for attempt in range(1, times + 1):
                try:
                    return func(*args, **kwargs)
                except ConnectionError:
                    print(f"attempt {attempt} failed")
                    if attempt == times:
                        raise
        return wrapper
    return decorate

calls = {"count": 0}

@retry(times=3)
def fetch():
    calls["count"] += 1
    if calls["count"] < 3:
        raise ConnectionError
    return "data"

print(fetch())`, notes: [
      { line: 3, text: 'Outer layer receives the settings' },
      { line: 4, text: 'Middle layer receives the function' },
      { line: 6, text: 'Inner layer runs on every call' },
      { line: 19, text: 'retry(times=3) runs first and returns decorate' }
    ], output: 'attempt 1 failed\nattempt 2 failed\ndata' },
    { t: 'hand', text: "Three layers look scary, so give each one a job. `retry(times=3)` takes your settings. `decorate` takes your function. `wrapper` is what actually runs every time you call `fetch()`. Each inner layer remembers what the outer one received." },
    { t: 'diagram', kind: 'layers', title: 'Calling a decorated function', layers: [
      { label: 'your call: fetch()', tone: 'violet' },
      { label: 'wrapper', sub: 'extra work before and after', tone: 'cyan' },
      { label: 'original fetch', sub: 'the real work', tone: 'green' }
    ] },
    { t: 'table', title: 'Decorators you will see', head: ['Decorator', 'Purpose'], rows: [
      ['`@property`, `@classmethod`, `@staticmethod`', 'method behaviour (OOP lecture)'],
      ['`@functools.cache`', 'remember results for the same arguments'],
      ['`@dataclasses.dataclass`', 'generate class boilerplate (next lecture)'],
      ['`@app.get("/")`', 'register a web route (FastAPI lecture)']
    ] },
    { t: 'code', lang: 'python', title: 'cache turns slow recursion fast', code: py`from functools import cache

@cache
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)

print(fib(80))`, notes: [
      { line: 3, text: 'Each value of n is computed only once' }
    ], output: '23416728348467685' },
    { t: 'hand', text: "If a decorator confuses you, delete the @ line in your head and write the `name = decorator(name)` version. It becomes ordinary code again." },
    { t: 'h3', text: 'Walkthrough: a lazy pipeline pulls one item at a time' },
    { t: 'code', lang: 'python', title: 'Print at every stage to see the order', code: py`def numbers():
    for n in [1, 2, 3]:
        print("produce", n)
        yield n

def doubled(source):
    for n in source:
        print("double", n)
        yield n * 2

for value in doubled(numbers()):
    print("use", value)`, output: 'produce 1\ndouble 1\nuse 2\nproduce 2\ndouble 2\nuse 4\nproduce 3\ndouble 3\nuse 6', notes: [
      { line: 11, text: 'Building the pipeline runs nothing; the for loop starts pulling' },
      { line: 7, text: 'Asks the stage before for exactly one item' }
    ] },
    { t: 'p', text: "Notice that item 1 travels all the way through before item 2 is even produced. With lists you would see all three `produce` lines first. That is why a generator pipeline can process a file larger than your memory." },
    { t: 'table', title: 'List, generator expression or generator function', head: ['', 'List comprehension', 'Generator expression', 'Generator function'], rows: [
      ['Written', '`[x for x in a]`', '`(x for x in a)`', '`def` with `yield`'],
      ['Values are built', 'All at once', 'When asked', 'When asked'],
      ['Loop twice?', 'Yes', 'No', 'No (call it again)'],
      ['`len` and indexing', 'Yes', 'No', 'No'],
      ['Best for', 'Small results you reuse', 'Feeding `sum`, `any`, `join`', 'Logic with several steps']
    ] },
    { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
      ['Second loop over a generator does nothing', 'It is used up', 'Make a list, or create a new generator'],
      ['Decorated function returns `None`', 'The wrapper forgot `return func(...)`', 'Return the result'],
      ['`TypeError: wrapper() takes 0 positional arguments`', 'Wrapper does not accept the arguments', 'Use `*args, **kwargs`'],
      ['`help()` shows `wrapper`', 'No `functools.wraps`', 'Add `@functools.wraps(func)`']
    ] },
    { t: 'h', text: 'Going one level deeper' },
    { t: 'h3', text: 'An iterator written as a class' },
    { t: 'p', text: "To see what a generator saves you from, here is the same idea built by hand with the two methods of the **iterator protocol**: `__iter__` returns the iterator and `__next__` returns the next item." },
    { t: 'codetabs', tabs: [
      { label: 'Class', lang: 'python', code: py`class Countdown:
    def __init__(self, n):
        self.n = n

    def __iter__(self):
        return self

    def __next__(self):
        if self.n <= 0:
            raise StopIteration
        self.n -= 1
        return self.n + 1

print(list(Countdown(3)))  # [3, 2, 1]` },
      { label: 'Generator', lang: 'python', code: py`def countdown(n):
    while n > 0:
        yield n
        n -= 1

print(list(countdown(3)))  # [3, 2, 1]` }
    ] },
    { t: 'h3', text: 'any, all and endless sequences' },
    { t: 'code', lang: 'python', title: 'Lazy tools', code: py`from itertools import count, islice

marks = [72, 38, 90]
print(any(m < 40 for m in marks))
print(all(m >= 35 for m in marks))

def evens():
    for n in count(start=0, step=2):
        yield n

print(list(islice(evens(), 5)))`, notes: [
      { line: 4, text: 'True if at least one is true; stops at the first hit' },
      { line: 5, text: 'True only if every one is true' },
      { line: 8, text: 'count never ends on its own' },
      { line: 11, text: 'islice takes just the first 5' }
    ], output: 'True\nTrue\n[0, 2, 4, 6, 8]' },
    { t: 'h3', text: 'Stacking decorators' },
    { t: 'p', text: "You can place several decorators on one function. They are applied from the **bottom up**, so the top one ends up as the outermost layer." },
    { t: 'code', lang: 'python', title: 'Order matters', code: py`def tag(name):
    def decorate(func):
        def wrapper():
            return f"<{name}>{func()}</{name}>"
        return wrapper
    return decorate

@tag("div")
@tag("b")
def title():
    return "Hi"

print(title())`, notes: [
      { line: 8, text: 'Applied second: the outer layer' },
      { line: 9, text: 'Applied first: closest to the function' }
    ], output: '<div><b>Hi</b></div>' },
    { t: 'callout', kind: 'info', title: 'New in 3.15', text: "Comprehensions can now unpack with a star: `[*row for row in grid]` flattens one level. On older versions use the two-`for` form shown at the start of this lecture, which works everywhere." },
    { t: 'quiz', q: 'What does calling a generator function return?', options: ['The first yielded value', 'A list of all values', 'A generator object, with no code run yet', '`None`'], answer: 2, why: 'The body starts only when you ask for the first value.' },
    { t: 'quiz', q: '`@log` above `def save()` is equivalent to:', options: ['`log = save(log)`', '`save = log(save)`', '`save = log()`', '`log(save())`'], answer: 1, why: 'The function is passed to the decorator and the name is re-bound to the result.' },
    { t: 'qa', title: 'Interview questions', items: [
      { q: 'Iterable vs iterator?', a: 'An iterable can produce an iterator (`__iter__`). An iterator produces items one at a time (`__next__`) and raises `StopIteration` when done.' },
      { q: 'Why use a generator?', a: 'It computes lazily, so memory stays small even for huge or endless sequences, and results start arriving immediately.' },
      { q: 'Why `functools.wraps`?', a: 'Without it the decorated function reports the wrapper\'s name and docstring, which hurts debugging and tools that inspect functions.' }
    ] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Write a decorator `count_calls` that stores the number of calls in `wrapper.calls`. Decorate `add(a, b)` and call it three times. Correct result: `add.calls` is `3`, `add(2, 3)` still returns `5`, and `add.__name__` is still `add`." },
    { t: 'keypoints', items: [
      'Comprehensions build lists, dicts and sets concisely.',
      '`for` uses `iter()` and `next()` under the hood.',
      '`yield` pauses a function and produces values lazily.',
      'A generator can be consumed only once.',
      'A decorator is `name = decorator(name)` with nicer syntax.'
    ] }
  ]
},
{
  id: 'type-hints-testing', title: 'Type Hints, Dataclasses & Testing', minutes: 20, part: 'Part 5 · Professional Python',
  summary: 'Describe what your code expects, catch mistakes before running it, and prove it works with tests.',
  blocks: [
    { t: 'h', text: 'Type hints: labels for humans and tools' },
    { t: 'p', text: "A **type hint** (or annotation) states which type a parameter, return value or variable should have. Your editor uses it for autocomplete, and a **type checker** uses it to find mistakes before the program runs." },
    { t: 'code', lang: 'python', title: 'Annotating a function', code: py`def total_price(price: float, quantity: int = 1) -> float:
    return price * quantity

print(total_price(9.5, 2))
print(total_price("ha", 3))`, notes: [
      { line: 1, text: 'name: type for parameters, -> type for the result' },
      { line: 5, text: 'Wrong type, yet Python runs it: hints are NOT enforced' }
    ], output: '19.0\nhahaha' },
    { t: 'callout', kind: 'remember', title: 'Hints do not check anything at runtime', text: "Python itself ignores them while running. To get checking, run a type checker such as **mypy** or **pyright** (the engine behind VS Code's Pylance), or use a library like Pydantic that validates data using the hints." },
    { t: 'code', lang: 'bash', title: 'Running a type checker', code: py`python -m pip install mypy
mypy pricing.py`, notes: [
      { line: 2, text: 'Reads the code without running it and reports mismatches' }
    ] },
    { t: 'table', title: 'Hint cheat-sheet (Python 3.10+)', head: ['Hint', 'Means'], rows: [
      ['`list[str]`', 'list of strings'],
      ['`dict[str, int]`', 'string keys, int values'],
      ['`tuple[int, int]`', 'exactly two ints'],
      ['`str | None`', 'a string or None'],
      ['`-> None`', 'returns nothing useful'],
      ['`Callable[[int], str]`', 'a function taking int, returning str'],
      ['`Any`', 'turns checking off for that value']
    ] },
    { t: 'code', lang: 'python', title: 'Richer hints', code: py`from collections.abc import Callable, Iterable
from typing import Literal, TypedDict

class User(TypedDict):
    id: int
    name: str

Status = Literal["open", "closed"]

def find_user(users: list[User], user_id: int) -> User | None:
    for user in users:
        if user["id"] == user_id:
            return user
    return None

def apply(values: Iterable[int], func: Callable[[int], int]) -> list[int]:
    return [func(v) for v in values]

found = find_user([{"id": 1, "name": "Asha"}], 2)
print(found, apply(range(4), lambda n: n * 10))`, notes: [
      { line: 4, text: 'TypedDict describes the shape of a dict' },
      { line: 8, text: 'Literal allows only these exact values' },
      { line: 10, text: 'The checker forces you to handle the None case' },
      { line: 16, text: 'Iterable accepts lists, ranges, generators and more' }
    ], output: 'None [0, 10, 20, 30]' },
    { t: 'p', text: "Since Python 3.12 you can also write **generics** (code that works for any type while keeping track of which) as `def first[T](items: list[T]) -> T:`. `T` is a placeholder filled in by the checker at each call." },

    { t: 'h', text: 'Dataclasses' },
    { t: 'p', text: "Many classes only hold data, and writing `__init__`, `__repr__` and `__eq__` by hand is dull. The `@dataclass` decorator generates them from your annotated attributes." },
    { t: 'code', lang: 'python', title: 'Less boilerplate', code: py`from dataclasses import dataclass, field

@dataclass
class Order:
    id: int
    customer: str
    items: list[str] = field(default_factory=list)
    paid: bool = False

a = Order(1, "Asha")
a.items.append("pen")
print(a)
print(Order(2, "Ravi") == Order(2, "Ravi"))`, notes: [
      { line: 5, text: 'Annotations here define the fields' },
      { line: 7, text: 'A fresh list per object; a plain [] default is rejected' },
      { line: 12, text: 'A readable repr for free' },
      { line: 13, text: 'Compared field by field' }
    ], output: "Order(id=1, customer='Asha', items=['pen'], paid=False)\nTrue" },
    { t: 'hand', text: "Why `field(default_factory=list)` and not `[]`? A plain `[]` would be one list shared by every order. `default_factory` gives the dataclass a recipe, `list`, which it runs again for each new object." },
    { t: 'p', text: "Use `@dataclass(frozen=True)` for objects that must not change after creation." },

    { t: 'h', text: 'Why test?' },
    { t: 'p', text: "Running the program and clicking around does not scale. A **test** is code that calls your code and checks the answer. Once written, you can re-check everything in seconds after any change." },
    { t: 'h3', text: 'assert: the basic idea' },
    { t: 'p', text: "`assert condition` does nothing when the condition is true and raises `AssertionError` when it is false. Test tools are built on this. Do not use `assert` to validate user input: running Python with `-O` removes asserts." },
    { t: 'h3', text: 'pytest' },
    { t: 'p', text: "**pytest** is the most popular testing tool. It finds files named `test_*.py` and runs functions whose names start with `test_`." },
    { t: 'code', lang: 'python', title: 'cart.py', code: py`def cart_total(prices: list[float], discount: float = 0) -> float:
    if not 0 <= discount <= 1:
        raise ValueError("discount must be between 0 and 1")
    return round(sum(prices) * (1 - discount), 2)`, notes: [
      { line: 2, text: 'Reject impossible input early' }
    ] },
    { t: 'code', lang: 'python', title: 'test_cart.py', code: py`import pytest
from cart import cart_total

def test_adds_prices():
    assert cart_total([10, 20.5]) == 30.5

def test_empty_cart_is_zero():
    assert cart_total([]) == 0

@pytest.mark.parametrize("discount, expected", [(0.1, 90), (1, 0)])
def test_discount(discount, expected):
    assert cart_total([100], discount) == expected

def test_rejects_bad_discount():
    with pytest.raises(ValueError):
        cart_total([100], 2)`, notes: [
      { line: 4, text: 'The name says what behaviour is being checked' },
      { line: 5, text: 'Plain assert; pytest shows both values on failure' },
      { line: 10, text: 'Run the same test with several inputs' },
      { line: 15, text: 'Passes only if the error is raised' }
    ] },
    { t: 'code', lang: 'bash', title: 'Run the tests', code: py`python -m pip install pytest
python -m pytest -q`, notes: [
      { line: 2, text: 'With uv: uv add --dev pytest, then uv run pytest' }
    ], output: '.....                                                      [100%]\n5 passed in 0.01s' },
    { t: 'p', text: "Each dot is a passing test; `F` marks a failure with a detailed explanation. The parametrised test counts once per input, hence five." },
    { t: 'h3', text: 'Fixtures and fakes' },
    { t: 'code', lang: 'python', title: 'test_report.py', code: py`import pytest

def save_report(path, lines):
    path.write_text("\n".join(lines), encoding="utf-8")

def welcome(user_id, fetch_name):
    return f"Welcome, {fetch_name(user_id)}"

@pytest.fixture
def lines():
    return ["a", "b"]

def test_save(tmp_path, lines):
    target = tmp_path / "r.txt"
    save_report(target, lines)
    assert target.read_text(encoding="utf-8") == "a\nb"

def test_welcome_without_network():
    assert welcome(7, lambda _: "Asha") == "Welcome, Asha"`, notes: [
      { line: 9, text: 'A fixture prepares data a test needs' },
      { line: 13, text: 'Naming it as a parameter injects it; tmp_path is built in' },
      { line: 19, text: 'Pass a fake instead of calling a real service' }
    ] },
    { t: 'hand', text: "You never call a fixture yourself. pytest reads the parameter names of your test, finds the fixture with the same name, runs it and passes in the result. The name is the whole wiring." },
    { t: 'p', text: "Replacing something slow or external with a stand-in is called **faking** or **mocking**. The standard library offers `unittest.mock` for harder cases. `unittest` is also the built-in test framework; you will meet it in older code." },
    { t: 'diagram', kind: 'layers', title: 'The test pyramid', layers: [
      { label: 'End-to-end', sub: 'few: slow, whole system', tone: 'red' },
      { label: 'Integration', sub: 'some: parts together', tone: 'amber' },
      { label: 'Unit', sub: 'many: one function, fast', tone: 'green' }
    ] },
    { t: 'h3', text: 'Linting, formatting and debugging' },
    { t: 'table', title: 'Quality tools', head: ['Tool', 'Job'], rows: [
      ['**Ruff**', 'finds likely bugs (linting) and formats code'],
      ['**mypy** / **pyright**', 'checks type hints'],
      ['**pytest**', 'runs tests'],
      ['`breakpoint()`', 'pauses the program so you can inspect values']
    ] },
    { t: 'p', text: "The style guide most Python code follows is called **PEP 8**. A **PEP** is a design document for Python. A formatter applies most of PEP 8 for you." },
    { t: 'analogy', title: 'Seat belts', text: "Type hints and tests do not make you a worse driver for needing them. They are there for the day you swerve, usually during a late change you were sure was harmless." },
    { t: 'hand', text: "Found a bug? Write a failing test for it first, then fix it. That bug can never sneak back unnoticed." },
    { t: 'h3', text: 'Walkthrough: what pytest does when you run it' },
    { t: 'diagram', kind: 'flow', title: 'One test run', steps: [
      { label: 'Collect', sub: 'test_*.py, test_*', tone: 'violet' },
      { label: 'Set up', sub: 'build fixtures', tone: 'cyan' },
      { label: 'Call', sub: 'run the test body', tone: 'amber' },
      { label: 'Judge', sub: 'assert or exception', tone: 'pink' },
      { label: 'Report', sub: '. F or E', tone: 'green' }
    ], caption: '`F` means your test ran and failed. `E` usually means the error happened around it, for example in a fixture.' },
    { t: 'steps', items: [
      { title: 'Arrange', text: 'Build the inputs: `prices = [10, 20.5]`.' },
      { title: 'Act', text: 'Call the code once: `total = cart_total(prices, 0.1)`.' },
      { title: 'Assert', text: 'Compare with a value you worked out by hand: `assert total == 27.45`. Never compute the expected value with the same formula as the code, or the test repeats the bug.' }
    ] },
    { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
      ['`collected 0 items`', 'File or function name does not start with `test_`', 'Rename it'],
      ['`ModuleNotFoundError` for your own code', 'Run from the wrong folder', 'Run `python -m pytest` from the project root'],
      ['`fixture not found`', 'Parameter name does not match any fixture', 'Check spelling, or move it to `conftest.py`'],
      ['Float comparison fails: `0.30000000000000004 == 0.3`', 'Binary rounding', '`assert x == pytest.approx(0.3)`'],
      ['Tests pass alone and fail together', 'Shared state between tests', 'Create fresh data in a fixture']
    ] },
    { t: 'h', text: 'Enums: a fixed set of choices' },
    { t: 'p', text: "Status values written as plain strings invite typos such as `\"payed\"`. An **enum** (enumeration) lists the allowed values once, so a misspelling fails loudly and your editor can autocomplete them." },
    { t: 'code', lang: 'python', title: 'An enum', code: py`from enum import Enum

class Status(Enum):
    NEW = "new"
    PAID = "paid"

order_status = Status("paid")
print(order_status is Status.PAID)
print(order_status.name, order_status.value)
print([s.value for s in Status])`, notes: [
      { line: 3, text: 'Inheriting from Enum makes each line a member' },
      { line: 7, text: 'Look a member up by its value; unknown values raise ValueError' },
      { line: 10, text: 'You can loop over all members' }
    ], output: "True\nPAID paid\n['new', 'paid']" },
    { t: 'h', text: 'Protocols and mocks' },
    { t: 'p', text: "Earlier you met duck typing: any object with the right method will do. A **Protocol** lets the type checker verify that idea. It lists the methods required, and a class matches it without inheriting from it." },
    { t: 'code', lang: 'python', title: 'A protocol and a mock', code: py`from typing import Protocol
from unittest.mock import Mock

class Notifier(Protocol):
    def send(self, message: str) -> None: ...

def place_order(item: str, notifier: Notifier) -> bool:
    notifier.send(f"Order placed: {item}")
    return True

fake = Mock()
print(place_order("pen", fake))
fake.send.assert_called_once_with("Order placed: pen")
print(fake.send.call_count)`, notes: [
      { line: 4, text: 'Describes what a notifier must be able to do' },
      { line: 11, text: 'A Mock accepts any method call and records it' },
      { line: 13, text: 'Fails the test if the call was different' }
    ], output: 'True\n1' },
    { t: 'p', text: "Because `place_order` receives the notifier as an argument, a test can pass a fake and no real email is sent. Supplying dependencies from outside like this is called **dependency injection**, and it is the single habit that makes code testable." },
    { t: 'h', text: 'Reading a failing test' },
    { t: 'code', lang: 'text', title: 'pytest output for a bug', code: py`    def test_adds_prices():
>       assert cart_total([10, 20.5]) == 30.5
E       assert 30 == 30.5
E        +  where 30 = cart_total([10, 20.5])

test_cart.py:5: AssertionError`, notes: [
      { line: 2, text: '> marks the line that failed' },
      { line: 3, text: 'E lines show actual left, expected right' },
      { line: 4, text: 'It even shows which call produced 30' },
      { line: 6, text: 'File and line number to open' }
    ] },
    { t: 'table', title: 'What to test', head: ['Case', 'Example for a cart'], rows: [
      ['Normal', 'two items'],
      ['Empty', 'no items'],
      ['Boundary', 'discount exactly 0 and exactly 1'],
      ['Invalid', 'discount of 2 raises an error']
    ] },
    { t: 'h3', text: 'Everyday commands' },
    { t: 'code', lang: 'bash', title: 'Quality checks before you commit', code: py`uv add --dev ruff mypy pytest
uv run ruff format .
uv run ruff check .
uv run mypy .
uv run pytest -x`, notes: [
      { line: 2, text: 'Rewrites files into a consistent style' },
      { line: 3, text: 'Reports unused imports and likely bugs' },
      { line: 5, text: '-x stops at the first failure' }
    ] },
    { t: 'p', text: "Teams usually run these same commands automatically on every push, so problems are caught before anyone reviews the code. That automation is called **continuous integration**." },
    { t: 'quiz', q: 'What happens when you pass a `str` to a parameter hinted `int`?', options: ['Python raises TypeError immediately', 'The value is converted to int', 'Nothing special at call time; a type checker would flag it', 'The file will not compile'], answer: 2, why: 'Hints are not enforced by the interpreter.' },
    { t: 'quiz', q: 'Which function name will pytest collect as a test by default?', options: ['`check_total`', '`total_test`', '`test_total`', '`TestTotal()`'], answer: 2, why: 'Test functions must start with `test`.' },
    { t: 'qa', title: 'Interview questions', items: [
      { q: 'Why use type hints in a dynamic language?', a: 'They document intent, power editor tooling and let static checkers catch errors early, while keeping runtime behaviour unchanged.' },
      { q: 'Unit test vs integration test?', a: 'A unit test checks one small piece in isolation. An integration test checks that pieces, such as code and a database, work together.' },
      { q: 'What is a pytest fixture?', a: 'A function that provides setup (and optionally teardown with `yield`) to tests that request it by parameter name.' }
    ] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Write `slugify(title: str) -> str` that turns `\"  Hello Big World \"` into `hello-big-world`, then three tests: a normal title, extra spaces, and an empty string. Correct result: `3 passed`. Now change the code to use `split(\" \")` and watch the spaces test fail: that proves the test is worth keeping." },
    { t: 'keypoints', items: [
      'Hints look like `def f(a: int) -> str` and are not enforced at runtime.',
      'Check them with mypy or pyright.',
      '`@dataclass` writes the boilerplate for data classes.',
      'pytest: `test_` files and functions, plain `assert`.',
      'Test normal cases, edge cases and expected errors.'
    ] }
  ]
},
{
  id: 'stdlib-async', title: 'Standard Library Highlights & Async Basics', minutes: 21, part: 'Part 5 · Professional Python',
  summary: 'Tools that ship with Python, the GIL, and how async handles thousands of waiting tasks.',
  blocks: [
    { t: 'h', text: 'Batteries included' },
    { t: 'p', text: "Before installing a package, check the **standard library**: modules that come with Python. These are the ones that save you the most time." },
    { t: 'table', title: 'Where to look', head: ['Module', 'Use it for'], rows: [
      ['`pathlib`, `shutil`', 'paths, copying and deleting folders'],
      ['`datetime`, `zoneinfo`', 'dates, times, time zones'],
      ['`collections`', '`Counter`, `defaultdict`, `deque`'],
      ['`itertools`, `functools`', 'looping and function tools'],
      ['`random`, `secrets`', 'randomness; secure tokens'],
      ['`re`', 'text patterns (regular expressions)'],
      ['`logging`', 'recording what your program does'],
      ['`argparse`', 'command-line options'],
      ['`sqlite3`', 'a small database in a file']
    ] },
    { t: 'code', lang: 'python', title: 'collections and itertools', code: py`from collections import Counter, defaultdict, deque
from itertools import batched, chain, combinations

print(Counter("banana").most_common(2))

groups = defaultdict(list)
for city, name in [("Pune", "Asha"), ("Goa", "Ravi"), ("Pune", "Om")]:
    groups[city].append(name)
print(dict(groups))

queue = deque(["a", "b"])
queue.append("c")
print(queue.popleft(), list(queue))

print(list(chain([1, 2], [3])))
print(list(combinations("ABC", 2)))
print(list(batched(range(5), 2)))`, notes: [
      { line: 4, text: 'Counts items and ranks them' },
      { line: 6, text: 'A missing key starts as an empty list' },
      { line: 13, text: 'deque removes from the front quickly; a list does not' },
      { line: 17, text: 'batched splits into chunks (Python 3.12+)' }
    ], output: "[('a', 3), ('n', 2)]\n{'Pune': ['Asha', 'Om'], 'Goa': ['Ravi']}\na ['b', 'c']\n[1, 2, 3]\n[('A', 'B'), ('A', 'C'), ('B', 'C')]\n[(0, 1), (2, 3), (4,)]" },
    { t: 'code', lang: 'python', title: 'Dates and times', code: py`from datetime import UTC, date, datetime, timedelta

start = date(2026, 1, 28)
print(start + timedelta(days=5))
print(start.strftime("%d %b %Y"))

parsed = datetime.strptime("2026-03-01 09:30", "%Y-%m-%d %H:%M")
print(parsed.hour, (parsed.date() - start).days)

now = datetime.now(UTC)
print(now.tzinfo)`, notes: [
      { line: 4, text: 'timedelta is a length of time' },
      { line: 5, text: 'strftime formats a date as text' },
      { line: 7, text: 'strptime parses text into a datetime' },
      { line: 10, text: 'Store times in UTC, convert only for display' }
    ], output: '2026-02-02\n28 Jan 2026\n9 32\nUTC' },
    { t: 'p', text: "A **regular expression** is a small pattern language for finding text. `\\d` means a digit, `+` means \"one or more\", and brackets capture a part. Write patterns as raw strings." },
    { t: 'code', lang: 'python', title: 'Patterns and logging', code: py`import logging
import re
import sys

text = "Orders: INV-104 and INV-221"
print(re.findall(r"INV-(\d+)", text))
print(re.sub(r"\d", "#", "pin 4821"))

logging.basicConfig(level=logging.INFO,
                    format="%(levelname)s %(message)s",
                    stream=sys.stdout)
log = logging.getLogger(__name__)
log.debug("hidden")
log.info("server started on port %s", 8000)`, notes: [
      { line: 6, text: 'Returns only the captured digits' },
      { line: 7, text: 'Replace every match' },
      { line: 9, text: 'Configure once, at program start' },
      { line: 13, text: 'Below the chosen level, so not shown' }
    ], output: "['104', '221']\npin ####\nINFO server started on port 8000" },
    { t: 'callout', kind: 'warn', title: 'random is not for secrets', text: "`random` is predictable by design. For passwords, reset links and tokens use the `secrets` module, for example `secrets.token_urlsafe()`." },

    { t: 'h', text: 'Doing more than one thing' },
    { t: 'p', text: "Programs often wait: for a web response, a database, a file. Waiting is called being **I/O-bound** (I/O means input/output). Heavy calculation is **CPU-bound**. The right tool depends on which you have." },
    { t: 'table', title: 'Three kinds of concurrency', head: ['Tool', 'Best for', 'How'], rows: [
      ['`asyncio`', 'many network waits', 'one thread, tasks take turns'],
      ['threads', 'some I/O with normal libraries', 'the system switches between them'],
      ['processes', 'CPU-heavy work', 'separate Pythons on separate cores']
    ] },
    { t: 'p', text: "A **thread** is a line of execution inside a program; a **process** is a whole running program with its own memory. The standard CPython has a **GIL** (global interpreter lock): only one thread executes Python code at a time. Threads still help with waiting, because the lock is released during I/O. Since 3.14 there is an officially supported **free-threaded** build without the GIL, installed separately and not the default." },

    { t: 'h', text: 'async and await' },
    { t: 'analogy', title: 'One chef, many pots', text: "A single chef does not stand watching water boil. They start the rice, chop vegetables while it cooks, and return when it is ready. One worker, no idle waiting." },
    { t: 'p', text: "`async def` creates a **coroutine** function. Calling it only creates a coroutine object. `await` runs it, and while it waits, lets other tasks proceed. The **event loop** is the scheduler that decides who runs next. `asyncio.run` starts it." },
    { t: 'code', lang: 'python', title: 'Sequential vs concurrent', code: py`import asyncio
import time

async def fetch(name, seconds):
    await asyncio.sleep(seconds)
    return f"{name} ready"

async def main():
    start = time.perf_counter()
    a = await fetch("users", 1)
    b = await fetch("orders", 1)
    print(a, b, f"{time.perf_counter() - start:.0f}s", sep=" | ")

    start = time.perf_counter()
    results = await asyncio.gather(fetch("users", 1), fetch("orders", 1))
    print(results, f"{time.perf_counter() - start:.0f}s")

asyncio.run(main())`, notes: [
      { line: 5, text: 'Pretends to be a slow network call without blocking' },
      { line: 10, text: 'Waits for the first before starting the second' },
      { line: 15, text: 'gather runs them together and keeps the order' },
      { line: 18, text: 'Starts the event loop and runs main()' }
    ], output: "users ready | orders ready | 2s\n['users ready', 'orders ready'] 1s" },
    { t: 'hand', text: "`await` means \"this will take a while, so let someone else work\". But two awaits written one after the other still queue up: the second job has not even started while you wait for the first. To overlap the waiting, start both together with `gather` or a `TaskGroup`." },
    { t: 'diagram', kind: 'seq', title: 'Two tasks, one thread', actors: ['users', 'loop', 'orders'], messages: [
      { from: 1, to: 0, text: 'run' },
      { from: 0, to: 1, text: 'await: waiting', dashed: true },
      { from: 1, to: 2, text: 'run' },
      { from: 2, to: 1, text: 'await: waiting', dashed: true },
      { from: 1, to: 0, text: 'timer done, resume' },
      { from: 1, to: 2, text: 'timer done, resume' }
    ] },
    { t: 'h3', text: 'TaskGroup, timeouts and limits' },
    { t: 'code', lang: 'python', title: 'Structured concurrency (3.11+)', code: py`import asyncio

async def job(n, limit):
    async with limit:
        await asyncio.sleep(0.1)
        return n * 10

async def main():
    limit = asyncio.Semaphore(2)
    async with asyncio.TaskGroup() as group:
        tasks = [group.create_task(job(n, limit)) for n in range(4)]
    print([t.result() for t in tasks])

    try:
        async with asyncio.timeout(0.1):
            await asyncio.sleep(5)
    except TimeoutError:
        print("gave up")

asyncio.run(main())`, notes: [
      { line: 4, text: 'At most 2 jobs are inside at once' },
      { line: 10, text: 'Waits for all tasks; if one fails the rest are cancelled' },
      { line: 15, text: 'Cancel anything that takes too long' }
    ], output: '[0, 10, 20, 30]\ngave up' },
    { t: 'callout', kind: 'mistake', title: 'Blocking the event loop', text: "`time.sleep(1)` or a normal (non-async) network library inside `async def` freezes **every** task. Use async libraries (such as `httpx`'s async client), or move blocking work out with `await asyncio.to_thread(func)`." },
    { t: 'code', lang: 'python', title: 'Threads and to_thread', code: py`import asyncio
import time
from concurrent.futures import ThreadPoolExecutor

def slow_double(n):
    time.sleep(0.2)
    return n * 2

with ThreadPoolExecutor(max_workers=3) as pool:
    print(list(pool.map(slow_double, [1, 2, 3])))

async def main():
    print(await asyncio.to_thread(slow_double, 21))

asyncio.run(main())`, notes: [
      { line: 9, text: 'A pool of 3 worker threads' },
      { line: 10, text: 'Results come back in input order' },
      { line: 13, text: 'Run blocking code in a thread and await it' }
    ], output: '[2, 4, 6]\n42' },
    { t: 'p', text: "For CPU-heavy work use `ProcessPoolExecutor` with the same interface. Put the code that starts it under `if __name__ == \"__main__\":`, because new processes may import your file again." },
    { t: 'hand', text: "Async is not a speed button. It only helps when your program spends its time waiting. For one slow calculation it changes nothing." },
    { t: 'h3', text: 'Walkthrough: the event loop, second by second' },
    { t: 'p', text: "The **event loop** is the scheduler inside `asyncio`. It keeps a list of tasks and always runs one that is ready. A task gives up control only at an `await` that has to wait." },
    { t: 'code', lang: 'python', title: 'Who runs when', code: py`import asyncio

async def cook(dish, seconds):
    print("start", dish)
    await asyncio.sleep(seconds)
    print("done", dish)

async def main():
    await asyncio.gather(cook("rice", 0.2), cook("dal", 0.1))

asyncio.run(main())`, output: 'start rice\nstart dal\ndone dal\ndone rice', notes: [
      { line: 5, text: 'Here the task steps aside and the loop runs another one' },
      { line: 9, text: 'gather starts both and waits for both' },
      { line: 11, text: 'Creates the loop, runs main, closes the loop' }
    ] },
    { t: 'table', title: 'Timeline of those two tasks', head: ['Time', 'rice task', 'dal task'], rows: [
      ['0.0 s', 'prints start, then waits', 'not started yet'],
      ['0.0 s', 'waiting', 'prints start, then waits'],
      ['0.1 s', 'waiting', 'wakes, prints done'],
      ['0.2 s', 'wakes, prints done', 'finished']
    ] },
    { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
      ['`RuntimeWarning: coroutine ... was never awaited`', 'Called an `async def` without `await`', 'Await it or wrap it in a task'],
      ['Async code is as slow as sequential', 'Awaiting one call after another', 'Use `gather` or `TaskGroup`'],
      ['Everything freezes for a moment', 'A blocking call inside the loop', '`await asyncio.to_thread(func)`'],
      ['`asyncio.run() cannot be called from a running event loop`', 'Notebooks and web servers already run a loop', 'Just `await main()`'],
      ['A counter is lower than expected', 'Threads updating without a lock', 'Guard the update with `Lock`']
    ] },
    { t: 'h', text: 'Two more tools you will reach for' },
    { t: 'h3', text: 'A real command-line tool with argparse' },
    { t: 'code', lang: 'python', title: 'tip.py', code: py`import argparse

parser = argparse.ArgumentParser(description="Add a tip to a bill")
parser.add_argument("amount", type=float)
parser.add_argument("--percent", type=float, default=10)

args = parser.parse_args(["500", "--percent", "12"])
print(f"{args.amount * (1 + args.percent / 100):.2f}")`, notes: [
      { line: 4, text: 'A required value, converted to float for you' },
      { line: 5, text: 'An optional flag with a default' },
      { line: 7, text: 'Normally parse_args() with nothing reads the command line' }
    ], output: '560.00' },
    { t: 'h3', text: 'A database with sqlite3' },
    { t: 'p', text: "A **database** stores data in tables and lets you ask questions about it using a language called **SQL** (see the PostgreSQL topic). SQLite keeps a whole database in one file, or in memory." },
    { t: 'code', lang: 'python', title: 'sqlite3 safely', code: py`import sqlite3

db = sqlite3.connect(":memory:")
with db:
    db.execute("CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT)")
    name = "O'Brien"
    db.execute("INSERT INTO users (name) VALUES (?)", (name,))

for row in db.execute("SELECT id, name FROM users"):
    print(row)
db.close()`, notes: [
      { line: 3, text: 'Use a file name to keep the data' },
      { line: 4, text: 'Saves (commits) on success, undoes on error; does not close' },
      { line: 7, text: '? is a placeholder: never build SQL with f-strings' }
    ], output: '(1, "O\'Brien")' },
    { t: 'callout', kind: 'warn', title: 'SQL injection', text: "If you paste user input into an SQL string, an attacker can type SQL of their own and read or destroy data. Placeholders send the value separately, so it is always treated as data." },
    { t: 'h', text: 'Shared data and locks' },
    { t: 'p', text: "When two threads change the same variable, their steps can interleave and an update gets lost. This is a **race condition**. A **lock** lets only one thread at a time run the protected block." },
    { t: 'code', lang: 'python', title: 'A safe counter', code: py`from threading import Lock, Thread

total = 0
lock = Lock()

def work():
    global total
    for _ in range(10_000):
        with lock:
            total += 1

threads = [Thread(target=work) for _ in range(4)]
for thread in threads:
    thread.start()
for thread in threads:
    thread.join()
print(total)`, notes: [
      { line: 9, text: 'Only one thread may be inside at a time' },
      { line: 14, text: 'Begin running the thread' },
      { line: 16, text: 'join waits until it has finished' }
    ], output: '40000' },
    { t: 'diagram', kind: 'seq', title: 'A lost update without a lock', actors: ['Thread A', 'total', 'Thread B'], messages: [
      { from: 0, to: 1, text: 'read 5' },
      { from: 2, to: 1, text: 'read 5' },
      { from: 0, to: 1, text: 'write 6' },
      { from: 2, to: 1, text: 'write 6 (not 7)' }
    ] },
    { t: 'hand', text: "`total += 1` looks like one step but is really three: read, add, write. If another thread slips in between your read and your write, one of the two additions disappears. A lock says: finish all three before anyone else starts." },
    { t: 'quiz', q: 'You must download 500 web pages. Which fits best?', options: ['A plain loop', '`asyncio` with a limit on concurrency', '500 processes', 'Recursion'], answer: 1, why: 'The work is almost all waiting; async handles many waits cheaply, and a semaphore keeps you polite to the server.' },
    { t: 'quiz', q: 'What does calling `fetch("a", 1)` without `await` do?', options: ['Runs it in the background', 'Creates a coroutine object that has not run', 'Blocks for 1 second', 'Raises SyntaxError'], answer: 1, why: 'Nothing runs until it is awaited or wrapped in a task. Python warns if it is never awaited.' },
    { t: 'qa', title: 'Interview questions', items: [
      { q: 'What is the GIL?', a: 'A lock in standard CPython that lets only one thread execute Python bytecode at a time. It limits CPU parallelism with threads, not I/O concurrency. Free-threaded builds remove it.' },
      { q: 'Concurrency vs parallelism?', a: 'Concurrency is making progress on several tasks by switching between them. Parallelism is running them at the same instant on several cores.' },
      { q: 'Does having a GIL make code thread-safe?', a: 'No. A thread can be switched out between reading and writing a shared value. Protect shared data with `threading.Lock`.' }
    ] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Write three fake downloads with `asyncio.sleep(1)`, run them one after another and then with `gather`, timing both with `time.perf_counter()`. Correct result: about 3 seconds, then about 1 second. Replace one sleep with `time.sleep(1)` and explain why the total grows." },
    { t: 'keypoints', items: [
      'Check the standard library before installing.',
      'I/O-bound: async or threads. CPU-bound: processes.',
      '`await` yields control; `gather` or `TaskGroup` run tasks together.',
      'Never block inside `async def`.',
      'Use `secrets` for anything security related.'
    ] }
  ]
},
{
  id: 'fastapi-first-api', title: 'Your First Web API with FastAPI', minutes: 22, part: 'Part 6 · Build & Interview',
  summary: 'HTTP in plain words, then a small notes API with validation, errors, automatic docs and tests.',
  blocks: [
    { t: 'h', text: 'What is a web API?' },
    { t: 'p', text: "When an app on your phone shows your orders, it asks a program on another computer for them. The program that asks is the **client**; the one that answers is the **server**. A **web API** is the set of requests a server agrees to answer, with data as the reply, usually in JSON." },
    { t: 'p', text: "They talk using **HTTP**, the protocol of the web. A **request** has a **method** (what you want to do), a **path** (which thing), and sometimes a **body** (data you send). The **response** has a **status code** and a body." },
    { t: 'diagram', kind: 'seq', title: 'One request, one response', actors: ['Client', 'Your API'], messages: [
      { from: 0, to: 1, text: 'GET /notes/1' },
      { from: 1, to: 1, text: 'run your function' },
      { from: 1, to: 0, text: '200 + JSON', dashed: true }
    ] },
    { t: 'table', title: 'Methods and status codes', head: ['Method or code', 'Meaning'], rows: [
      ['`GET`', 'read data'],
      ['`POST`', 'create something'],
      ['`PUT` / `PATCH`', 'replace / partly update'],
      ['`DELETE`', 'remove'],
      ['`200`, `201`, `204`', 'OK, created, done with no body'],
      ['`404`', 'not found'],
      ['`422`', 'data sent was invalid'],
      ['`500`', 'the server crashed']
    ] },
    { t: 'analogy', title: 'Restaurant', text: "You (client) give the waiter an order from the menu (API). The kitchen (server) cooks and the waiter returns the dish or says it is unavailable (status code). You never walk into the kitchen." },
    { t: 'p', text: "**FastAPI** is a popular **framework** (a ready structure you plug your code into) for building APIs. It uses the type hints you learned to check incoming data and to write documentation for you." },

    { t: 'h', text: 'Set up the project' },
    { t: 'codetabs', tabs: [
      { label: 'uv', lang: 'bash', code: py`uv init --no-package notes-api
cd notes-api
uv add "fastapi[standard]"` },
      { label: 'venv + pip', lang: 'bash', code: py`mkdir notes-api
cd notes-api
python3 -m venv .venv
source .venv/bin/activate
python -m pip install "fastapi[standard]"` }
    ] },
    { t: 'p', text: "The `[standard]` part asks for useful extras, including the **Uvicorn** server (the program that listens for requests and passes them to your code) and the `fastapi` command. Keep the quotes so your terminal does not misread the brackets." },
    { t: 'code', lang: 'python', title: 'main.py: hello API', code: py`from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def home():
    return {"message": "Hello from my API"}`, notes: [
      { line: 3, text: 'The application object' },
      { line: 5, text: 'Decorator: run home() for GET requests to /' },
      { line: 7, text: 'A dict is sent back as JSON automatically' }
    ] },
    { t: 'hand', text: "The `@app.get(\"/\")` line is a signpost. It does not call `home()`. It tells FastAPI \"when someone asks for this address, run this function\". FastAPI does the calling later, once for every request." },
    { t: 'code', lang: 'bash', title: 'Start it', code: py`fastapi dev main.py
# with uv: uv run fastapi dev main.py`, notes: [
      { line: 1, text: 'Development mode: restarts when you save a file' }
    ] },
    { t: 'p', text: "Open `http://127.0.0.1:8000` in a browser. `127.0.0.1` means \"this computer\" and `8000` is the **port**, a numbered door the server listens on. Then open `http://127.0.0.1:8000/docs`: an interactive page listing your endpoints, where you can send requests by clicking. An **endpoint** is one method and path pair." },

    { t: 'h', text: 'Path and query parameters' },
    { t: 'code', lang: 'python', title: 'main.py: reading values from the URL', code: py`from fastapi import FastAPI

app = FastAPI()
BOOKS = {1: "Dune", 2: "Emma", 3: "Dracula"}

@app.get("/books/{book_id}")
def get_book(book_id: int):
    return {"id": book_id, "title": BOOKS.get(book_id)}

@app.get("/books")
def search(q: str = "", limit: int = 10):
    found = [t for t in BOOKS.values() if q.lower() in t.lower()]
    return found[:limit]`, notes: [
      { line: 6, text: '{book_id} is a path parameter' },
      { line: 7, text: 'The int hint converts "2" to 2 and rejects "abc" with 422' },
      { line: 11, text: 'Not in the path, so these come from ?q=d&limit=1' }
    ] },
    { t: 'table', title: 'What you get back', head: ['Request', 'Status', 'Body'], rows: [
      ['`/books/2`', '200', '`{"id":2,"title":"Emma"}`'],
      ['`/books/abc`', '422', 'explains `book_id` must be an integer'],
      ['`/books?q=d&limit=1`', '200', '`["Dune"]`']
    ] },

    { t: 'h', text: 'Request bodies, validation and errors' },
    { t: 'p', text: "To receive data, describe its shape with a **Pydantic model**: a class whose annotated fields are checked automatically. Pydantic is installed along with FastAPI." },
    { t: 'code', lang: 'python', title: 'main.py: a notes API', code: py`from fastapi import FastAPI, HTTPException, status
from pydantic import BaseModel, Field

app = FastAPI()

class NoteIn(BaseModel):
    title: str = Field(min_length=1, max_length=80)
    body: str = ""

class Note(NoteIn):
    id: int

notes: dict[int, Note] = {}

@app.post("/notes", response_model=Note,
          status_code=status.HTTP_201_CREATED)
def create_note(data: NoteIn):
    note_id = max(notes, default=0) + 1
    notes[note_id] = Note(id=note_id, **data.model_dump())
    return notes[note_id]

@app.get("/notes", response_model=list[Note])
def list_notes():
    return list(notes.values())

@app.get("/notes/{note_id}", response_model=Note)
def get_note(note_id: int):
    if note_id not in notes:
        raise HTTPException(404, "Note not found")
    return notes[note_id]

@app.delete("/notes/{note_id}", status_code=204)
def delete_note(note_id: int):
    if notes.pop(note_id, None) is None:
        raise HTTPException(404, "Note not found")`, notes: [
      { line: 6, text: 'What the client is allowed to send' },
      { line: 7, text: 'Rules checked before your function runs' },
      { line: 10, text: 'What we send back: the same fields plus an id' },
      { line: 13, text: 'Memory storage: cleared on every restart' },
      { line: 17, text: 'A model parameter is read from the JSON body' },
      { line: 19, text: 'model_dump() turns the model into a dict; ** spreads it' },
      { line: 29, text: 'Stop and reply with this status and message' }
    ] },
    { t: 'code', lang: 'bash', title: 'Call it from a second terminal', code: py`curl -X POST http://127.0.0.1:8000/notes \
  -H "Content-Type: application/json" \
  -d '{"title": "Buy milk"}'

curl http://127.0.0.1:8000/notes/99`, notes: [
      { line: 1, text: 'curl sends HTTP requests from the terminal' },
      { line: 2, text: 'A header telling the server the body is JSON' }
    ], output: '{"title":"Buy milk","body":"","id":1}\n{"detail":"Note not found"}' },
    { t: 'callout', kind: 'info', title: 'On Windows', text: "PowerShell handles quotes differently, so the easiest way to try POST requests there is the `/docs` page." },
    { t: 'diagram', kind: 'flow', direction: 'col', title: 'Inside a POST request', steps: [
      { label: 'Uvicorn', sub: 'receives HTTP', tone: 'gray' },
      { label: 'Route match', sub: 'POST /notes', tone: 'violet' },
      { label: 'Validation', sub: 'bad data: 422', tone: 'amber' },
      { label: 'create_note', sub: 'your code', tone: 'cyan' },
      { label: 'response_model', sub: 'filter, to JSON', tone: 'green' }
    ] },
    { t: 'callout', kind: 'tip', title: 'Separate input and output models', text: "Clients should not choose their own `id`. And an output model keeps secrets, such as a password hash, from leaking into responses: only its declared fields are returned." },

    { t: 'h', text: 'def or async def?' },
    { t: 'table', title: 'Choosing', head: ['Your code', 'Write'], rows: [
      ['calls libraries you can `await`', '`async def`'],
      ['calls blocking libraries', '`def` (FastAPI runs it in a thread)'],
      ['not sure', '`def`']
    ] },
    { t: 'p', text: "The mistake to avoid is a blocking call inside `async def`, which stalls every other request, as you saw in the previous lecture." },

    { t: 'h', text: 'Test the API' },
    { t: 'p', text: "FastAPI includes a `TestClient` that sends requests to your app without starting a server. Add pytest (`uv add --dev pytest` or `pip install pytest`)." },
    { t: 'code', lang: 'python', title: 'test_main.py', code: py`from fastapi.testclient import TestClient
from main import app

client = TestClient(app)

def test_create_and_read():
    created = client.post("/notes", json={"title": "Test"})
    assert created.status_code == 201
    note_id = created.json()["id"]
    assert client.get(f"/notes/{note_id}").json()["title"] == "Test"

def test_empty_title_is_rejected():
    assert client.post("/notes", json={"title": ""}).status_code == 422

def test_missing_note():
    assert client.get("/notes/9999").status_code == 404`, notes: [
      { line: 4, text: 'A fake client wired straight to your app' },
      { line: 7, text: 'json= sends a JSON body' },
      { line: 13, text: 'The min_length rule rejects it for you' }
    ] },
    { t: 'h3', text: 'Walkthrough: one bad request and one good one' },
    { t: 'p', text: "Follow `POST /notes` through the notes API twice. The point to see is that your function only ever runs with data that already passed every rule." },
    { t: 'table', title: 'Two requests, step by step', head: ['Step', 'Body `{"title": "Buy milk"}`', 'Body `{"title": ""}`'], rows: [
      ['Uvicorn reads the bytes', 'A request object is built', 'Same'],
      ['FastAPI matches method and path', '`POST /notes` found', 'Same'],
      ['Pydantic checks `NoteIn`', 'Passes; `body` gets its default `""`', 'Fails `min_length=1`'],
      ['Your function', 'Runs and creates the note', '**Never runs**'],
      ['Response', '`201` with the note as JSON', '`422` with the field and reason']
    ] },
    { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
      ['`404 Not Found` for a route you wrote', 'Path or prefix differs, or the server runs another file', 'Compare with the list at `/docs`'],
      ['`405 Method Not Allowed`', 'Right path, wrong method', 'A browser address bar only sends `GET`'],
      ['`422` on every POST', 'Body is not JSON or a field name differs', 'Read `detail[0].loc` in the reply'],
      ['`Address already in use`', 'Another server holds port 8000', 'Stop it, or add `--port 8001`'],
      ['Data disappears after saving a file', 'Auto-reload restarted the process', 'Expected with in-memory data; use a database']
    ] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Add `DELETE /notes/{note_id}` that returns status `204` and raises `404` for an unknown id. Correct behaviour in `/docs`: create a note, delete it (204, empty body), delete it again (404)." },
    { t: 'h', text: 'Before real users' },
    { t: 'list', items: [
      '**Database**: replace the dict. Data in memory vanishes, and several server processes would not share it. See the PostgreSQL topic.',
      '**Configuration**: read secrets from environment variables (`os.environ["API_KEY"]`: settings given to a program from outside the code). Never commit them.',
      '**Authentication**: check who is calling. The API & Auth topic explains the ideas.',
      '**Running in production**: use `fastapi run main.py` (no auto-reload) behind HTTPS.'
    ] },
    { t: 'p', text: "The other big Python web options: **Django** is a full kit with database layer, admin panel and logins built in; **Flask** is a small, minimal framework." },
    { t: 'hand', text: "Build this, then add one feature yourself, say a PUT endpoint to edit a note. That single exercise is worth more than reading the lecture twice." },
    { t: 'h', text: 'Updating data and sharing logic' },
    { t: 'p', text: "Two things appear in almost every real API: partial updates with `PATCH`, and a piece of logic that several routes need. FastAPI handles the second with **dependencies**: a function you name in the route's parameters, which FastAPI runs for you." },
    { t: 'code', lang: 'python', title: 'main.py: PATCH and Depends', code: py`from typing import Annotated

from fastapi import Depends, FastAPI, HTTPException
from pydantic import BaseModel

app = FastAPI()
tasks = {1: {"title": "Learn FastAPI", "done": False}}

class TaskPatch(BaseModel):
    title: str | None = None
    done: bool | None = None

def find_task(task_id: int) -> dict:
    if task_id not in tasks:
        raise HTTPException(404, "Task not found")
    return tasks[task_id]

Task = Annotated[dict, Depends(find_task)]

@app.get("/tasks/{task_id}")
def read_task(task: Task):
    return task

@app.patch("/tasks/{task_id}")
def update_task(changes: TaskPatch, task: Task):
    task.update(changes.model_dump(exclude_unset=True))
    return task`, notes: [
      { line: 10, text: 'Every field is optional in a partial update' },
      { line: 13, text: 'The dependency: it can read path parameters too' },
      { line: 18, text: 'Annotated attaches extra information to a type' },
      { line: 26, text: 'Only fields the client actually sent are changed' }
    ] },
    { t: 'hand', text: "`Depends(find_task)` means \"before you run my route, run this and give me the answer\". If `find_task` raises a 404, your route never starts. So inside the route you can trust that the task exists." },
    { t: 'diagram', kind: 'flow', direction: 'col', title: 'PATCH /tasks/1 with a dependency', steps: [
      { label: 'validate body', sub: 'TaskPatch', tone: 'amber' },
      { label: 'find_task(1)', sub: 'or stop with 404', tone: 'violet' },
      { label: 'update_task', sub: 'gets both', tone: 'green' }
    ] },
    { t: 'table', title: 'Where does a parameter come from?', head: ['Declared as', 'Read from'], rows: [
      ['name appears in the path', 'the path'],
      ['simple type, not in the path', 'the query string'],
      ['a Pydantic model', 'the JSON body'],
      ['`Annotated[str, Header()]`', 'a request header'],
      ['`Annotated[x, Depends(f)]`', 'the result of `f`']
    ] },
    { t: 'h3', text: 'Settings from the environment' },
    { t: 'p', text: "Code goes into version control; passwords must not. Set them outside the program and read them at start-up." },
    { t: 'code', lang: 'python', title: 'Reading an environment variable', code: py`import os

database_url = os.environ.get("DATABASE_URL", "sqlite:///dev.db")
print(database_url.split(":")[0])`, notes: [
      { line: 3, text: 'The second value is a safe default for development only' }
    ] },
    { t: 'quiz', q: 'A client sends `{"title": ""}` to `POST /notes`. What happens?', options: ['201, empty note saved', '404', '422, your function never runs', '500'], answer: 2, why: 'Validation of `min_length=1` fails before the function is called.' },
    { t: 'quiz', q: 'For `@app.get("/users/{user_id}")` with `def f(user_id: int, full: bool = False)`, where does `full` come from?', options: ['The path', 'The query string', 'The request body', 'A header'], answer: 1, why: 'A simple parameter that is not in the path is a query parameter: `?full=true`.' },
    { t: 'qa', title: 'Interview questions', items: [
      { q: 'Why is FastAPI popular?', a: 'Validation and serialisation from type hints, automatic OpenAPI docs, async support and little boilerplate.' },
      { q: 'What is the difference between WSGI and ASGI?', a: 'They are the standard interfaces between Python web servers and apps. WSGI is synchronous; ASGI supports async and long-lived connections such as WebSockets. FastAPI is ASGI.' },
      { q: 'What is dependency injection in FastAPI?', a: 'You declare what a route needs with `Depends(...)` (a database session, the current user) and FastAPI supplies it. It keeps routes small and easy to override in tests.' }
    ] },
    { t: 'keypoints', items: [
      'An API answers HTTP requests, usually with JSON.',
      'Decorators map method and path to a function.',
      'Type hints and Pydantic models validate input.',
      '`HTTPException` returns error status codes.',
      '`/docs` is generated for you; `TestClient` tests without a server.'
    ] }
  ]
},
{
  id: 'pandas-load-inspect', title: 'pandas: Load, Inspect & Filter Data', minutes: 22, part: 'Part 6 · Build & Interview',
  summary: 'Read CSV, Excel and JSON into tables, look before you trust them, and pull out exactly the rows you need.',
  blocks: [
    { t: 'h', text: 'Why pandas?' },
    { t: 'p', text: "A customer sends you an export: stray spaces, numbers with commas, blank cells, the same row twice. You could fix it with the `csv` module and loops. **pandas** is a third-party library that does the same work on whole columns, in a few lines. Forward Deployed Engineers and AI developers meet this job constantly, because data has to be cleaned before an application or a model can use it." },
    { t: 'analogy', title: 'A spreadsheet you drive with code', text: "Picture a spreadsheet with named columns and numbered rows. Instead of clicking and dragging, you write each step down. Next week, when a new file arrives, you run the same steps again." },
    { t: 'h', text: 'Install it in a virtual environment' },
    { t: 'code', lang: 'bash', title: 'A fresh project (macOS or Linux)', code: py`mkdir sales-cleanup
cd sales-cleanup
python3 -m venv .venv
source .venv/bin/activate
python -m pip install pandas openpyxl
python -c "import pandas as pd; print(pd.__version__)"`, notes: [
      { line: 3, text: 'One private environment for this project' },
      { line: 4, text: 'Windows PowerShell: .venv\\Scripts\\Activate.ps1' },
      { line: 5, text: 'openpyxl is what pandas uses to read and write .xlsx' },
      { line: 6, text: 'Check which version you really got' }
    ] },
    { t: 'p', text: "With uv, the same step is `uv add pandas openpyxl`. These two lectures use **pandas 3**, which needs Python 3.11 or newer. Everyone imports it as `pd`." },
    { t: 'callout', kind: 'warn', title: 'Old answers online', text: "Much of what you find by searching was written for pandas 1 or 2. In pandas 3, text columns have the type `str` (not `object`), and changing a filtered copy no longer changes the original table. Both points are shown below." },

    { t: 'h', text: 'Series and DataFrame' },
    { t: 'p', text: "pandas has two main objects. A **Series** is one column of values, each with a label. A **DataFrame** is a table: several Series side by side that share the same row labels. Those row labels are called the **index**." },
    { t: 'diagram', kind: 'cells', title: 'A DataFrame is columns that share one index', rows: [
      { label: 'index', cells: [0, 1, 2] },
      { label: 'item', cells: ['pen', 'pad', 'bag'] },
      { label: 'price', cells: [120, 80, 200], highlight: [0, 1, 2] },
      { label: 'qty', cells: [10, 0, 4] }
    ], caption: 'Each line here is one column of the table, drawn sideways. The highlighted `price` column on its own is a Series.' },
    { t: 'code', lang: 'python', title: 'Building both by hand', code: py`import pandas as pd

prices = pd.Series([120, 80, 200], index=["pen", "pad", "bag"])
print(prices["pad"], prices.sum())
print(prices * 2)

stock = pd.DataFrame({
    "item": ["pen", "pad", "bag"],
    "price": [120, 80, 200],
    "qty": [10, 0, 4],
})
stock["value"] = stock["price"] * stock["qty"]
print(stock)`, notes: [
      { line: 3, text: 'index gives each value a label, a bit like dict keys' },
      { line: 5, text: 'Maths applies to every value: no loop needed' },
      { line: 7, text: 'A dict of lists: each key becomes a column' },
      { line: 12, text: 'A new column, calculated row by row for you' }
    ], output: '80 400\npen    240\npad    160\nbag    400\ndtype: int64\n  item  price  qty  value\n0  pen    120   10   1200\n1  pad     80    0      0\n2  bag    200    4    800' },
    { t: 'hand', text: "Think in columns, not rows. If you catch yourself writing `for` over a DataFrame, stop and look for a column operation. It is usually shorter and much faster." },

    { t: 'h', text: 'Reading files' },
    { t: 'p', text: "Run this script once to create a deliberately messy file. This lecture and the next one both use it." },
    { t: 'code', lang: 'python', title: 'make_data.py', code: py`from pathlib import Path

Path("orders.csv").write_text("""order_id,customer_id,city,amount,order_date,status
1001,007, pune ,"1,200",2026-03-01,paid
1002,012,Mumbai,450,2026-03-02,PAID
1003,007,PUNE,N/A,2026-03-05,refunded
1004,031,Delhi,980,not known,Paid
1004,031,Delhi,980,not known,Paid
1005,044,,300,2026-03-09,paid
""", encoding="utf-8")`, notes: [
      { line: 4, text: 'Extra spaces, and a comma inside a number' },
      { line: 6, text: 'N/A: pandas treats this as missing' },
      { line: 7, text: 'A date that is not a date' },
      { line: 8, text: 'The same order again' },
      { line: 9, text: 'No city at all' }
    ] },
    { t: 'h3', text: 'CSV' },
    { t: 'code', lang: 'python', title: 'read_csv', code: py`import pandas as pd

orders = pd.read_csv("orders.csv", dtype={"customer_id": "str"})
print(orders)`, notes: [
      { line: 3, text: 'Keep IDs as text, or 007 silently becomes 7' }
    ], output: '   order_id customer_id    city amount  order_date    status\n0      1001         007   pune   1,200  2026-03-01      paid\n1      1002         012  Mumbai    450  2026-03-02      PAID\n2      1003         007    PUNE    NaN  2026-03-05  refunded\n3      1004         031   Delhi    980   not known      Paid\n4      1004         031   Delhi    980   not known      Paid\n5      1005         044     NaN    300  2026-03-09      paid' },
    { t: 'p', text: "`NaN` (\"not a number\") is how pandas usually shows a missing value, even in a text column. Real files often need one or two of these options." },
    { t: 'table', title: 'read_csv options you will actually need', head: ['Problem with the file', 'Option'], rows: [
      ['Separated by `;` or tabs', '`sep=";"` or `sep="\\t"`'],
      ['`UnicodeDecodeError` (often a file saved on Windows)', '`encoding="cp1252"`, after confirming where it came from'],
      ['IDs or phone numbers lose leading zeros', '`dtype={"phone": "str"}`'],
      ['Custom "missing" words such as `-` or `TBD`', '`na_values=["-", "TBD"]`'],
      ['Numbers written as `1,200`', '`thousands=","`'],
      ['Title lines above the real header', '`skiprows=2`'],
      ['You need only a few columns', '`usecols=["order_id", "amount"]`'],
      ['A first quick look at a huge file', '`nrows=1000`']
    ] },
    { t: 'h3', text: 'Excel' },
    { t: 'p', text: "This one assumes a workbook of your own called `targets.xlsx`, with a sheet named `Q1` that has two title rows above the header." },
    { t: 'code', lang: 'python', title: 'read_excel', code: py`import pandas as pd

q1 = pd.read_excel(
    "targets.xlsx",
    sheet_name="Q1",
    skiprows=2,
    dtype={"store_code": "str"},
    engine="openpyxl",
)

sheets = pd.read_excel("targets.xlsx", sheet_name=None, engine="openpyxl")
for name, table in sheets.items():
    print(name, table.shape)`, notes: [
      { line: 5, text: 'Without this you get only the first sheet' },
      { line: 6, text: 'Jump over the title rows' },
      { line: 8, text: 'Name the engine: pandas 3.1 warns that its default may change' },
      { line: 11, text: 'None means every sheet, as a dict of name to DataFrame' }
    ] },
    { t: 'h3', text: 'JSON' },
    { t: 'p', text: "`pd.read_json` is for files that are already table-shaped, such as a list of flat objects. API replies are often nested, and `pd.json_normalize` flattens them." },
    { t: 'code', lang: 'python', title: 'Flat and nested JSON', code: py`from io import StringIO
import pandas as pd

flat = '[{"id": 1, "plan": "pro"}, {"id": 2, "plan": "free"}]'
print(pd.read_json(StringIO(flat)))

reply = {"data": [
    {"id": 1, "user": {"name": "Asha", "city": "Pune"}},
    {"id": 2, "user": {"name": "Ravi"}},
]}
print(pd.json_normalize(reply["data"]))`, notes: [
      { line: 5, text: 'pandas 3 wants a path or file-like object, so wrap a string in StringIO' },
      { line: 7, text: 'Imagine this came from json.load or an API call' },
      { line: 11, text: 'Nested keys become columns like user.name' }
    ], output: '   id  plan\n0   1   pro\n1   2  free\n   id user.name user.city\n0   1      Asha      Pune\n1   2      Ravi       NaN' },
    { t: 'callout', kind: 'tip', title: 'JSON Lines', text: "Logs and AI training data often come as `.jsonl`: one JSON object per line. Read it with `pd.read_json(\"events.jsonl\", lines=True)`." },

    { t: 'h', text: 'Look before you touch' },
    { t: 'code', lang: 'python', title: 'The first six questions', code: py`import pandas as pd

orders = pd.read_csv("orders.csv", dtype={"customer_id": "str"})

print(orders.shape)
print(orders.head(3))
print(orders.dtypes)
print(orders.isna().sum())
print(orders["status"].value_counts())
print(orders.duplicated().sum())`, notes: [
      { line: 5, text: '(rows, columns). No brackets: it is not a method' },
      { line: 7, text: 'amount is str, so you cannot add it up yet' },
      { line: 8, text: 'Missing values per column' },
      { line: 9, text: 'Reveals paid, Paid and PAID as three different values' },
      { line: 10, text: 'Rows that exactly repeat an earlier row' }
    ], output: '(6, 6)\n   order_id customer_id    city amount  order_date    status\n0      1001         007   pune   1,200  2026-03-01      paid\n1      1002         012  Mumbai    450  2026-03-02      PAID\n2      1003         007    PUNE    NaN  2026-03-05  refunded\norder_id       int64\ncustomer_id      str\ncity             str\namount           str\norder_date       str\nstatus           str\ndtype: object\norder_id       0\ncustomer_id    0\ncity           1\namount         1\norder_date     0\nstatus         0\ndtype: int64\nstatus\npaid        2\nPaid        2\nPAID        1\nrefunded    1\nName: count, dtype: int64\n1' },
    { t: 'p', text: "Two more help on bigger tables: `orders.info()` shows types, non-missing counts and memory use, and `orders.describe()` summarises the numeric columns (smallest, largest, average and so on)." },
    { t: 'hand', text: "Notice that `order_date` shows zero missing values, yet two rows say \"not known\". pandas only counts what it recognises as missing. Always read some actual values with your own eyes." },

    { t: 'h3', text: 'Walkthrough: from the file to one answer' },
    { t: 'p', text: "Question: how much is each paid order worth, even though the amounts arrived as text such as `\"1,200\"`? Watch one column change type." },
    { t: 'code', lang: 'python', title: 'Text first, number second', code: py`from io import StringIO
import pandas as pd

csv = StringIO('id,amount\n1,"1,200"\n2,450\n3,N/A\n')
raw = pd.read_csv(csv)
print(raw["amount"].tolist())

csv.seek(0)
fixed = pd.read_csv(csv, thousands=",")
print(fixed["amount"].tolist())
print(fixed["amount"].sum(), fixed["amount"].count(), len(fixed))`, output: "['1,200', '450', nan]\n[1200.0, 450.0, nan]\n1650.0 2 3", notes: [
      { line: 6, text: 'One comma made the whole column text; N/A was recognised as missing' },
      { line: 9, text: 'thousands tells the reader what the comma means' },
      { line: 11, text: 'sum and count skip missing values; len counts every row' }
    ] },
    { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
      ['`KeyError: \'amount\'`', 'The header has spaces or another spelling', 'Print `df.columns.tolist()`; strip with `df.columns.str.strip()`'],
      ['`sum()` glues text together', 'The column is `str`, not numeric', 'Convert with `pd.to_numeric`'],
      ['`The truth value of a Series is ambiguous`', 'Used `and` / `or` between masks', 'Use `&` / `|` with brackets'],
      ['`FileNotFoundError`', 'Script run from another folder', 'Run from the project folder or build the path']
    ] },
    { t: 'h', text: 'Selecting columns and rows' },
    { t: 'p', text: "Square brackets with a name pick a column. For rows and columns together use `.loc` (by **label**) or `.iloc` (by **position**, counting from 0). Both take rows first, then columns." },
    { t: 'code', lang: 'python', title: 'Brackets, loc and iloc', code: py`import pandas as pd

stock = pd.DataFrame(
    {"price": [120, 80, 200], "qty": [10, 0, 4]},
    index=["pen", "pad", "bag"],
)

print(stock["price"].tolist())
print(stock[["qty", "price"]])
print(stock.loc["pad", "price"])
print(stock.iloc[0, 1])
print(stock.loc["pen":"pad"])
print(stock.iloc[0:1])`, notes: [
      { line: 8, text: 'One name gives a Series' },
      { line: 9, text: 'A list of names (double brackets) gives a DataFrame' },
      { line: 10, text: 'Row label pad, column label price' },
      { line: 11, text: 'First row, second column' },
      { line: 12, text: 'A loc slice INCLUDES the end label' },
      { line: 13, text: 'An iloc slice excludes the end, like a list' }
    ], output: '[120, 80, 200]\n     qty  price\npen   10    120\npad    0     80\nbag    4    200\n80\n10\n     price  qty\npen    120   10\npad     80    0\n     price  qty\npen    120   10' },

    { t: 'h', text: 'Filtering rows' },
    { t: 'p', text: "A comparison on a column gives a Series of `True` and `False`, called a **mask**. Put the mask in brackets and you keep only the `True` rows." },
    { t: 'diagram', kind: 'flow', title: 'How stock[stock["qty"] > 0] works', steps: [
      { label: 'qty column', sub: '10, 0, 4, 0', tone: 'violet' },
      { label: 'compare > 0', sub: 'True, False, True, False', tone: 'amber' },
      { label: 'keep True rows', sub: 'pen and bag', tone: 'green' }
    ] },
    { t: 'code', lang: 'python', title: 'Filter, then update safely', code: py`import pandas as pd

stock = pd.DataFrame({
    "item": ["pen", "pad", "bag", "ink"],
    "price": [120, 80, 200, 60],
    "qty": [10, 0, 4, 0],
})

in_stock = stock["qty"] > 0
print(in_stock.tolist())
print(stock[in_stock & (stock["price"] > 100)])
print(stock[stock["item"].isin(["pad", "ink"])])
print(stock.loc[~in_stock, ["item", "price"]])

stock.loc[stock["qty"] == 0, "price"] = 0
print(stock.sort_values("price", ascending=False).head(2))`, notes: [
      { line: 11, text: '& means and. Each comparison needs its own brackets' },
      { line: 12, text: 'isin matches any value in a list' },
      { line: 13, text: '~ means not; loc also picks the columns' },
      { line: 15, text: 'Update in ONE step: rows and column inside the same loc' },
      { line: 16, text: 'Sorting returns a new table; stock is unchanged' }
    ], output: '[True, False, True, False]\n  item  price  qty\n0  pen    120   10\n2  bag    200    4\n  item  price  qty\n1  pad     80    0\n3  ink     60    0\n  item  price\n1  pad     80\n3  ink     60\n  item  price  qty\n2  bag    200    4\n0  pen    120   10' },
    { t: 'table', title: 'Python logic vs column logic', head: ['You mean', 'Plain Python', 'pandas columns'], rows: [
      ['both are true', '`and`', '`&`'],
      ['either is true', '`or`', '`|`'],
      ['not', '`not`', '`~`'],
      ['one of several values', '`x in [..]`', '`col.isin([..])`']
    ] },
    { t: 'codetabs', tabs: [
      { label: 'Does nothing', lang: 'python', code: py`import pandas as pd

stock = pd.DataFrame({"item": ["pen", "pad"], "qty": [10, 0]})
stock[stock["qty"] == 0]["qty"] = 5
print(stock["qty"].tolist())  # [10, 0]`, notes: [
        { line: 4, text: 'Two bracket steps: you edit a temporary copy, and pandas warns you' }
      ] },
      { label: 'Works', lang: 'python', code: py`import pandas as pd

stock = pd.DataFrame({"item": ["pen", "pad"], "qty": [10, 0]})
stock.loc[stock["qty"] == 0, "qty"] = 5
print(stock["qty"].tolist())  # [10, 5]`, notes: [
        { line: 4, text: 'One step on the original table' }
      ] }
    ] },
    { t: 'hand', text: "This is called **chained assignment**. The rule for pandas 3 is simple: anything you get by selecting behaves like a copy. To change a table, assign to that table directly." },
    { t: 'quiz', q: 'A DataFrame `df` has numeric columns `age` and `score`. Which line keeps rows where age is over 18 and score is over 50?', options: ['`df[df["age"] > 18 and df["score"] > 50]`', '`df[df["age"] > 18 & df["score"] > 50]`', '`df[(df["age"] > 18) & (df["score"] > 50)]`', '`df.iloc[age > 18, score > 50]`'], answer: 2, why: '`and` cannot combine whole columns, and `&` binds tighter than `>`, so each comparison needs brackets.' },
    { t: 'quiz', q: 'A CSV column `pincode` holds values such as `004512`. How do you keep the zeros?', options: ['Pass `dtype={"pincode": "str"}` to `read_csv`', 'Call `.astype("str")` after reading', 'Pass `thousands=","`', 'Nothing: pandas keeps them by default'], answer: 0, why: 'By default the column is read as a number and the zeros are gone. Converting to text afterwards cannot bring them back.' },
    { t: 'qa', title: 'Interview questions', items: [
      { q: 'Series vs DataFrame?', a: 'A Series is a single labelled column. A DataFrame is a table of columns that share one index. Selecting one column from a DataFrame gives a Series.' },
      { q: '`loc` vs `iloc`?', a: '`loc` selects by label and includes the end of a slice. `iloc` selects by integer position and excludes the end.' },
      { q: 'What is Copy-on-Write in pandas 3?', a: 'Any selection or method result behaves as a separate copy, so changing it never changes the original. pandas delays the real copying until a write happens. Chained assignment therefore no longer works.' },
      { q: 'You receive an unknown file. What do you check first?', a: 'Shape, a sample of rows, column types, missing values per column, distinct values in category columns and duplicates, before changing anything.' }
    ] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Using `orders.csv`, load it with `customer_id` as text, then print only the rows whose status is `paid` in any letter case, showing just `order_id` and `city`. Hint: `.str.strip().str.lower()`. A correct result includes orders 1001 and 1002, and no refunded order." },
    { t: 'keypoints', items: [
      'Install in a venv: `python -m pip install pandas openpyxl`.',
      'A Series is a column; a DataFrame is a table with a shared index.',
      '`read_csv`, `read_excel`, `read_json` and `json_normalize` get data in. Keep IDs as `str`.',
      'Inspect with `head`, `dtypes`, `isna().sum()`, `value_counts()` and `duplicated()`.',
      'Filter with masks using `&`, `|`, `~` and brackets.',
      'Update with a single `df.loc[rows, column] = value`.'
    ] }
  ]
},
{
  id: 'pandas-clean-combine', title: 'pandas: Clean, Combine & Export', minutes: 20, part: 'Part 6 · Build & Interview',
  summary: 'Fix text, types, duplicates and gaps, then group, merge and export, and know when SQL is the better tool.',
  blocks: [
    { t: 'h', text: 'A cleaning order that works' },
    { t: 'p', text: "Order matters. `Pune` and ` pune ` are different values until you tidy the text, so rows that should be duplicates can slip through. A number stored as text cannot be added. This is a dependable sequence." },
    { t: 'diagram', kind: 'flow', direction: 'col', title: 'From raw file to report', steps: [
      { label: 'Load raw', sub: 'never edit the source file', tone: 'gray' },
      { label: 'Tidy text', sub: 'spaces and letter case', tone: 'violet' },
      { label: 'Fix types', sub: 'numbers and dates', tone: 'cyan' },
      { label: 'Remove duplicates', sub: 'now they match', tone: 'pink' },
      { label: 'Decide on gaps', sub: 'fill, drop or keep', tone: 'amber' },
      { label: 'Group, merge, export', sub: 'check row counts', tone: 'green' }
    ] },
    { t: 'p', text: "The examples build **one script** from top to bottom, so keep adding to the same file. It reads the `orders.csv` made by `make_data.py` in the previous lecture." },

    { t: 'h', text: 'Text cleanup with .str' },
    { t: 'p', text: "The string methods you know work on a whole column through `.str`. Missing values stay missing instead of raising an error." },
    { t: 'code', lang: 'python', title: 'clean.py, part 1', code: py`import pandas as pd

raw = pd.read_csv("orders.csv", dtype={"customer_id": "str"})
orders = raw.copy()

orders["city"] = orders["city"].str.strip().str.title()
orders["status"] = orders["status"].str.strip().str.lower()

print(orders["city"].tolist())
print(orders["status"].unique().tolist())`, notes: [
      { line: 4, text: 'orders = raw would be the same table under two names' },
      { line: 6, text: 'Each .str step works on the whole column' },
      { line: 7, text: 'Assign the result back, or nothing changes' }
    ], output: "['Pune', 'Mumbai', 'Pune', 'Delhi', 'Delhi', nan]\n['paid', 'refunded']" },
    { t: 'table', title: 'Text tools', head: ['Job', 'Method'], rows: [
      ['Trim outer spaces', '`.str.strip()`'],
      ['Same letter case', '`.str.lower()`, `.str.title()`'],
      ['Replace plain text', '`.str.replace("Rs.", "", regex=False)`'],
      ['Collapse repeated spaces', '`.str.replace(r"\\s+", " ", regex=True)`'],
      ['Find rows containing text', '`.str.contains("refund", case=False)`'],
      ['Split into columns', '`.str.split("@", expand=True)`'],
      ['Map known spellings to one value', '`.replace({"Bombay": "Mumbai"})` (no `.str`)']
    ] },

    { t: 'h', text: 'Fixing types' },
    { t: 'p', text: "The type of a column is its **dtype**. `astype` converts it, but fails on the first bad value. For messy input use `to_numeric` and `to_datetime` with `errors=\"coerce\"`, which turns anything unreadable into a missing value." },
    { t: 'code', lang: 'python', title: 'clean.py, part 2', code: py`text = orders["amount"].str.replace(",", "", regex=False)
orders["amount"] = pd.to_numeric(text, errors="coerce")
orders["order_date"] = pd.to_datetime(
    orders["order_date"], format="%Y-%m-%d", errors="coerce"
)
print(orders[["amount", "order_date"]])
print(orders[["amount", "order_date"]].dtypes)`, notes: [
      { line: 1, text: 'Remove the thousands comma first' },
      { line: 2, text: 'coerce: unreadable text becomes NaN' },
      { line: 4, text: 'State the format, so 03-04 is never guessed wrongly' }
    ], output: '   amount order_date\n0  1200.0 2026-03-01\n1   450.0 2026-03-02\n2     NaN 2026-03-05\n3   980.0        NaT\n4   980.0        NaT\n5   300.0 2026-03-09\namount               float64\norder_date    datetime64[us]\ndtype: object' },
    { t: 'p', text: "`NaT` is the missing value for dates. Once a column is a real date, `.dt` gives you parts of it, such as `orders[\"order_date\"].dt.month`." },
    { t: 'callout', kind: 'mistake', title: 'coerce can hide a disaster', text: "If every amount were written as `Rs 450`, coerce would quietly empty the whole column. Count missing values **before and after** converting, and look at the rows that changed." },
    { t: 'table', title: 'dtypes you will meet', head: ['dtype', 'Holds', 'Watch out'], rows: [
      ['`int64`', 'whole numbers', 'cannot hold a gap'],
      ['`float64`', 'decimals, or numbers with gaps', 'IDs turn into `7.0`'],
      ['`Int64` (capital I)', 'whole numbers with gaps', 'you ask for it: `.astype("Int64")`'],
      ['`str`', 'text', 'was `object` before pandas 3'],
      ['`bool`', '`True` / `False`', '`astype(bool)` makes the text `"False"` true'],
      ['`datetime64`', 'dates and times', 'parse with `to_datetime`'],
      ['`category`', 'a few values repeated many times', 'saves memory']
    ] },

    { t: 'h', text: 'Duplicates' },
    { t: 'code', lang: 'python', title: 'clean.py, part 3', code: py`print(len(orders))
orders = orders.drop_duplicates()
print(len(orders))
print(orders["order_id"].duplicated().sum())`, notes: [
      { line: 2, text: 'Removes rows identical in every column' },
      { line: 4, text: 'Also check the column that should be unique' }
    ], output: '6\n5\n0' },
    { t: 'p', text: "If two rows share an ID but differ elsewhere, decide which one wins. For example, sort by an update time and then use `drop_duplicates(subset=[\"order_id\"], keep=\"last\")`." },

    { t: 'h', text: 'Missing values' },
    { t: 'p', text: "There is no automatic right answer. A missing city can be labelled `Unknown`. A missing amount is different: filling it with 0 would invent a sale of nothing and drag your average down." },
    { t: 'code', lang: 'python', title: 'clean.py, part 4', code: py`print(orders.isna().sum())

orders["city"] = orders["city"].fillna("Unknown")
usable = orders.dropna(subset=["amount"])
print(len(orders), len(usable))
print(usable[["order_id", "city", "amount"]])`, notes: [
      { line: 3, text: 'Fill one column, and assign it back' },
      { line: 4, text: 'Drop only rows missing what you need' }
    ], output: 'order_id       0\ncustomer_id    0\ncity           1\namount         1\norder_date     1\nstatus         0\ndtype: int64\n5 4\n   order_id     city  amount\n0      1001     Pune  1200.0\n1      1002   Mumbai   450.0\n3      1004    Delhi   980.0\n5      1005  Unknown   300.0' },
    { t: 'callout', kind: 'warn', title: 'Two traps', text: "`x == None` never finds missing values in a column; use `.isna()` or `.notna()`. And `df[\"city\"].fillna(\"Unknown\", inplace=True)` does not update `df` in pandas 3. Write `df[\"city\"] = df[\"city\"].fillna(\"Unknown\")`." },
    { t: 'hand', text: "Before you drop rows for a customer, tell them how many and why. \"I removed 40 orders with no amount\" is a finding. Silently losing them is a bug." },

    { t: 'h', text: 'groupby: summaries per group' },
    { t: 'p', text: "\"Revenue per city\" means: split the rows by city, calculate inside each group, and combine the answers into a new table." },
    { t: 'diagram', kind: 'tree', title: 'Split, apply, combine', root: { label: 'sales rows', sub: 'Pune 100, Goa 40, Pune 60', children: [
      { label: 'Pune group', sub: '100 and 60: sum 160' },
      { label: 'Goa group', sub: '40: sum 40' }
    ] }, caption: 'The two sums are stacked into one result with a row per city.' },
    { t: 'code', lang: 'python', title: 'clean.py, part 5', code: py`paid = usable[usable["status"] == "paid"]

summary = (
    paid.groupby("city", as_index=False)
    .agg(orders=("order_id", "count"), revenue=("amount", "sum"))
    .sort_values("revenue", ascending=False)
)
print(summary)`, notes: [
      { line: 4, text: 'as_index=False keeps city as a normal column' },
      { line: 5, text: 'new_name=(column, function)' },
      { line: 6, text: 'Biggest first' }
    ], output: '      city  orders  revenue\n2     Pune       1   1200.0\n0    Delhi       1    980.0\n1   Mumbai       1    450.0\n3  Unknown       1    300.0' },
    { t: 'callout', kind: 'warn', title: 'Missing keys disappear', text: "`groupby` leaves out rows whose group key is missing. Fill the key first, as above, or pass `dropna=False`. Otherwise your totals will not match the source." },

    { t: 'h', text: 'merge: joining two tables' },
    { t: 'p', text: "Orders hold a `customer_id`; names live in another table. `merge` matches rows using that shared **key** column." },
    { t: 'analogy', title: 'A guest list and a seating plan', text: "One sheet says who ordered what, using a ticket number. Another says whose ticket number is whose. You run a finger down both and match the numbers. `merge` is that finger." },
    { t: 'code', lang: 'python', title: 'clean.py, part 6', code: py`customers = pd.DataFrame({
    "customer_id": ["007", "012", "031"],
    "name": ["Asha", "Ravi", "Meera"],
})

joined = paid.merge(
    customers,
    on="customer_id",
    how="left",
    validate="many_to_one",
    indicator=True,
)
print(joined[["order_id", "customer_id", "name", "_merge"]])`, notes: [
      { line: 8, text: 'Both sides need the same dtype here' },
      { line: 9, text: 'Keep every order, even with no matching customer' },
      { line: 10, text: 'Raise an error if a customer ID appears twice on the right' },
      { line: 11, text: 'Adds _merge to show where each row came from' }
    ], output: '   order_id customer_id   name     _merge\n0      1001         007   Asha       both\n1      1002         012   Ravi       both\n2      1004         031  Meera       both\n3      1005         044    NaN  left_only' },
    { t: 'table', title: 'The how argument', head: ['how', 'Rows you keep'], rows: [
      ['`"inner"` (default)', 'only keys found in both tables'],
      ['`"left"`', 'all left rows; gaps where the right has no match'],
      ['`"right"`', 'all right rows'],
      ['`"outer"`', 'everything from both']
    ] },
    { t: 'hand', text: "Print `len()` before and after every merge. A repeated key on the right multiplies your rows, and revenue doubles without any error. Also drop rows with a missing key first: pandas matches a missing key with a missing key, which SQL does not." },
    { t: 'p', text: "To stack tables with the same columns, such as one file per month, use `pd.concat([jan, feb], ignore_index=True)` instead." },

    { t: 'h', text: 'Exporting' },
    { t: 'code', lang: 'python', title: 'clean.py, part 7', code: py`summary.to_csv("city_summary.csv", index=False)
summary.to_json("city_summary.json", orient="records", indent=2)

with open("city_summary.csv", encoding="utf-8") as f:
    print(f.read())`, notes: [
      { line: 1, text: 'index=False: do not write the row labels as a column' },
      { line: 2, text: 'records gives a list of objects, which APIs expect' }
    ], output: 'city,orders,revenue\nPune,1,1200.0\nDelhi,1,980.0\nMumbai,1,450.0\nUnknown,1,300.0\n' },
    { t: 'code', lang: 'python', title: 'clean.py, part 8: an Excel report (needs openpyxl)', code: py`with pd.ExcelWriter("report.xlsx", engine="openpyxl") as writer:
    summary.to_excel(writer, sheet_name="By city", index=False)
    joined.to_excel(writer, sheet_name="Orders", index=False)`, notes: [
      { line: 1, text: 'with saves and closes the workbook for you' },
      { line: 3, text: 'A second sheet in the same file' }
    ] },
    { t: 'callout', kind: 'tip', title: 'Garbled characters in Excel', text: "If a customer opens your CSV in Excel and names with accents or non-Latin letters look broken, export with `encoding=\"utf-8-sig\"`. It adds a small marker that tells Excel the file is UTF-8." },

    { t: 'h3', text: 'Walkthrough: a merge that doubles your money' },
    { t: 'p', text: "This is the most expensive pandas mistake, so see it once on tiny data. The customer table accidentally holds the same ID twice." },
    { t: 'code', lang: 'python', title: 'Rows multiply on a repeated key', code: py`import pandas as pd

orders = pd.DataFrame({"order": [1, 2], "cust": ["007", "012"], "amount": [100, 200]})
customers = pd.DataFrame({"cust": ["007", "007", "012"], "name": ["Asha", "Asha K", "Ravi"]})

joined = orders.merge(customers, on="cust", how="left")
print(len(orders), len(joined))
print(orders["amount"].sum(), joined["amount"].sum())

try:
    orders.merge(customers, on="cust", how="left", validate="many_to_one")
except pd.errors.MergeError as error:
    print("MergeError")`, output: '2 3\n300 400\nMergeError', notes: [
      { line: 6, text: 'Order 1 matches two customer rows, so it appears twice' },
      { line: 11, text: 'validate states your assumption and stops when it is false' }
    ] },
    { t: 'diagram', kind: 'graph', title: 'One order, two matches', nodes: [
      { id: 'o1', label: 'order 1 (007)', x: 18, y: 25, tone: 'violet' },
      { id: 'o2', label: 'order 2 (012)', x: 18, y: 75, tone: 'violet' },
      { id: 'a', label: '007 Asha', x: 80, y: 12, tone: 'red' },
      { id: 'b', label: '007 Asha K', x: 80, y: 42, tone: 'red' },
      { id: 'c', label: '012 Ravi', x: 80, y: 75, tone: 'green' }
    ], edges: [
      { from: 'o1', to: 'a', directed: true },
      { from: 'o1', to: 'b', directed: true },
      { from: 'o2', to: 'c', directed: true }
    ], caption: 'Every arrow becomes one output row: three rows from two orders.' },
    { t: 'h', text: 'pandas or SQL?' },
    { t: 'p', text: "pandas normally holds the whole table **in memory**. A database keeps data on disk, uses indexes, and lets many users and programs work safely at once. If the data already lives in a database, filter and summarise there, then bring only the result into pandas." },
    { t: 'table', title: 'Choosing the tool', head: ['Situation', 'Reach for'], rows: [
      ['A customer emailed a few spreadsheets', 'pandas'],
      ['Exploring or repairing messy values', 'pandas'],
      ['Data already in PostgreSQL or another database', 'SQL first'],
      ['Far more data than fits in memory', 'SQL (or read in chunks)'],
      ['An app that creates and updates records', 'a database, not DataFrames'],
      ['Rules such as "this ID must be unique"', 'database constraints']
    ] },
    { t: 'code', lang: 'python', title: 'Let SQL do the heavy part', code: py`import sqlite3
import pandas as pd

db = sqlite3.connect(":memory:")
sales = pd.DataFrame({"city": ["Pune", "Goa", "Pune"], "amount": [900, 40, 600]})
sales.to_sql("sales", db, index=False)

query = """
    SELECT city, SUM(amount) AS revenue
    FROM sales
    WHERE amount >= ?
    GROUP BY city
"""
print(pd.read_sql(query, db, params=(100,)))
db.close()`, notes: [
      { line: 6, text: 'Writes a DataFrame into a database table' },
      { line: 11, text: '? is a placeholder: never paste values into SQL' },
      { line: 14, text: 'The result comes back as a DataFrame' }
    ], output: '   city  revenue\n0  Pune     1500' },
    { t: 'p', text: "sqlite3 works directly. For other databases, pandas expects a connection from a library such as SQLAlchemy or an ADBC driver, and the placeholder symbol depends on the driver." },
    { t: 'p', text: "A CSV too big for memory can be read in pieces. `read_csv(\"big.csv\", chunksize=100_000)` hands you one DataFrame at a time, so you keep only running totals. Remember that duplicates in different chunks will not see each other." },
    { t: 'quiz', q: 'A table has 100 orders. You left-merge it with a customers table and get 108 rows. What is the likely cause?', options: ['Some orders have no matching customer', 'A left merge always adds a few rows', 'The key columns have different names', 'Some customer IDs appear more than once in the customers table'], answer: 3, why: 'Each extra match repeats the order. Unmatched orders stay as one row each. `validate="many_to_one"` would have raised an error.' },
    { t: 'quiz', q: 'What does `pd.to_numeric(column, errors="coerce")` do with the value `"abc"`?', options: ['Raises an error', 'Turns it into a missing value', 'Turns it into 0', 'Leaves the text as it is'], answer: 1, why: 'Coerce replaces anything unreadable with `NaN`, so count the gaps afterwards.' },
    { t: 'qa', title: 'Interview questions', items: [
      { q: 'How do you handle missing values?', a: 'Find out why they are missing, then choose per column: keep them, fill with a value that is honest for that column, or drop the rows. Record how many were affected.' },
      { q: '`merge` vs `concat`?', a: '`merge` joins tables side by side by matching key values, like a SQL join. `concat` stacks tables, usually rows under rows with the same columns.' },
      { q: '`groupby` `agg` vs `transform`?', a: '`agg` returns one row per group. `transform` returns one value per original row, which is handy for adding a "city total" column next to each order.' },
      { q: 'Why is looping with `iterrows` usually a bad idea?', a: 'It handles one row at a time in Python, which is slow on large tables, and a row mixing types can lose the column dtypes. Prefer column operations.' }
    ] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Extend `clean.py` to produce revenue per month from the paid orders (hint: `dt.to_period(\"M\")` on the date, then `groupby`). A correct result has one row per month, and its total equals `paid[\"amount\"].sum()` minus any paid rows whose date is missing. Explain any gap." },
    { t: 'keypoints', items: [
      'Tidy text, fix types, remove duplicates, then decide on missing values.',
      '`errors="coerce"` is useful, but count what it removed.',
      '`groupby(...).agg(...)` summarises; watch for missing keys.',
      'For `merge`, choose `how`, set `validate` and check row counts.',
      'Export with `index=False`.',
      'Data in a database? Filter and aggregate in SQL first.'
    ] }
  ]
},
{
  id: 'python-interview', title: 'Python Interview Questions & Coding Round', minutes: 20, part: 'Part 6 · Build & Interview',
  summary: 'The questions freshers are asked most, output puzzles, and the coding patterns to have ready.',
  blocks: [
    { t: 'h', text: 'How to answer' },
    { t: 'p', text: "Interviewers want to hear that you understand, not that you memorised. Use three beats: **say what it is**, **give a tiny example**, **mention one trade-off or trap**." },
    { t: 'steps', items: [
      { title: 'Clarify', text: 'For coding questions, ask about empty input, duplicates, size and expected output.' },
      { title: 'Plan aloud', text: 'Describe the simple solution first, then improve it.' },
      { title: 'Code', text: 'Use clear names and built-ins you can explain.' },
      { title: 'Check', text: 'Walk through one normal case and one edge case. State time and space cost.' }
    ] },
    { t: 'analogy', title: 'A driving test', text: "The examiner is not only watching whether you arrive. They watch whether you check the mirrors. Saying your checks out loud is the coding version of that." },

    { t: 'h', text: 'Language fundamentals' },
    { t: 'qa', title: 'Basics', items: [
      { q: 'What are Python\'s key features?', a: 'Readable syntax, dynamic and strong typing, automatic memory management, several styles (procedural, object-oriented, functional), a large standard library and package ecosystem.' },
      { q: 'Which built-in types are mutable?', a: 'Mutable: `list`, `dict`, `set`, `bytearray`. Immutable: `int`, `float`, `bool`, `str`, `tuple`, `frozenset`, `bytes`.' },
      { q: '`is` vs `==`?', a: '`==` compares values through `__eq__`. `is` compares identity. Use `is` for `None`.' },
      { q: 'What is PEP 8?', a: 'The official style guide: 4-space indents, `snake_case` for functions and variables, `CapWords` for classes.' },
      { q: 'What are `*args` and `**kwargs`?', a: 'They collect extra positional arguments into a tuple and extra keyword arguments into a dict.' },
      { q: 'What does `pass` do?', a: 'Nothing. It fills a place where the grammar needs a statement.' }
    ] },
    { t: 'h', text: 'Internals and memory' },
    { t: 'qa', title: 'Under the hood', items: [
      { q: 'How does Python manage memory?', a: 'CPython keeps a **reference count** on each object and frees it when the count reaches zero. A **garbage collector** additionally finds groups of objects that only refer to each other (cycles).' },
      { q: 'What is the GIL?', a: 'A lock in the standard CPython build allowing one thread at a time to run Python bytecode. Use processes for CPU-bound work. A free-threaded build without it is officially supported from 3.14.' },
      { q: 'Why can `x = 256; y = 256; x is y` be True while larger numbers behave differently?', a: 'CPython caches small integers (and may reuse other constants). It is an implementation detail: never use `is` to compare numbers.' },
      { q: 'How is a dict implemented?', a: 'As a hash table. Lookup, insert and delete are O(1) on average and O(n) in the worst case with many collisions.' }
    ] },
    { t: 'diagram', kind: 'graph', title: 'Reference counting', nodes: [
      { id: 'a', label: 'a', x: 15, y: 25, tone: 'violet' },
      { id: 'b', label: 'b', x: 15, y: 75, tone: 'violet' },
      { id: 'o', label: 'list: 2 refs', x: 75, y: 50, tone: 'green' }
    ], edges: [
      { from: 'a', to: 'o', directed: true },
      { from: 'b', to: 'o', directed: true }
    ], caption: '`del a` removes one name. The object is freed only when no references remain.' },

    { t: 'h', text: 'Output puzzles' },
    { t: 'p', text: "Predict each result before reading the explanation. These come up again and again." },
    { t: 'code', lang: 'python', title: 'Puzzle 1: shared rows', code: py`grid = [[0] * 2] * 2
grid[0][0] = 1
print(grid)`, notes: [
      { line: 1, text: 'The outer * repeats a reference to ONE inner list' }
    ], output: '[[1, 0], [1, 0]]' },
    { t: 'code', lang: 'python', title: 'Puzzle 2: late binding', code: py`funcs = [lambda: i for i in range(3)]
print([f() for f in funcs])

fixed = [lambda i=i: i for i in range(3)]
print([f() for f in fixed])`, notes: [
      { line: 1, text: 'Each lambda looks up i when CALLED, after the loop ended' },
      { line: 4, text: 'A default value captures i at creation time' }
    ], output: '[2, 2, 2]\n[0, 1, 2]' },
    { t: 'hand', text: "The first lambdas do not take a photo of `i`. They only remember where to look it up. By the time you call them the loop is over and `i` is 2, so all three say 2. Writing `i=i` takes the photo at the moment each lambda is made." },
    { t: 'code', lang: 'python', title: 'Puzzle 3: finally and defaults', code: py`def test():
    try:
        return "try"
    finally:
        print("finally")

print(test())

def add(x, seen=set()):
    seen.add(x)
    return len(seen)

print(add(1), add(2))`, notes: [
      { line: 5, text: 'Runs before the return actually leaves' },
      { line: 9, text: 'The same set is reused across calls' }
    ], output: 'finally\ntry\n1 2' },

    { t: 'h3', text: 'Walkthrough: tracing two sum aloud' },
    { t: 'p', text: "Interviewers love a candidate who can run code in their head. Trace `two_sum([2, 11, 7, 15], 9)` from the function below like this." },
    { t: 'table', title: 'two_sum, one pass per number', head: ['index', 'number', 'need = 9 - number', 'seen before the check', 'Result'], rows: [
      ['0', '2', '7', '`{}`', 'not found, store `2: 0`'],
      ['1', '11', '-2', '`{2: 0}`', 'not found, store `11: 1`'],
      ['2', '7', '2', '`{2: 0, 11: 1}`', 'found: return `(0, 2)`']
    ] },
    { t: 'diagram', kind: 'flow', title: 'The shape of a coding answer', steps: [
      { label: 'Restate', sub: 'inputs, outputs', tone: 'violet' },
      { label: 'Example', sub: 'plus an edge case', tone: 'cyan' },
      { label: 'Simple way', sub: 'say its cost', tone: 'amber' },
      { label: 'Better way', sub: 'dict or set', tone: 'pink' },
      { label: 'Test', sub: 'trace by hand', tone: 'green' }
    ] },
    { t: 'table', title: 'Mistakes that cost offers', head: ['What goes wrong', 'Why it hurts', 'Do instead'], rows: [
      ['Typing in silence', 'The interviewer cannot give credit for thinking', 'Narrate your plan'],
      ['Skipping the empty input', 'The commonest bug in real code', 'Say what happens for `[]` and `""`'],
      ['Claiming O(n) while using `in` on a list inside a loop', 'It is O(n squared)', 'Use a set or dict'],
      ['Changing a list while looping over it', 'Items get skipped', 'Build a new list']
    ] },
    { t: 'h', text: 'Coding patterns to have ready' },
    { t: 'code', lang: 'python', title: 'Reverse words, anagram, palindrome', code: py`from collections import Counter

def reverse_words(text):
    return " ".join(reversed(text.split()))

def is_anagram(a, b):
    return Counter(a.lower()) == Counter(b.lower())

def is_palindrome(text):
    clean = [c for c in text.lower() if c.isalnum()]
    return clean == clean[::-1]

print(reverse_words("python is fun"))
print(is_anagram("Listen", "Silent"))
print(is_palindrome("A man, a plan, a canal: Panama"))`, notes: [
      { line: 4, text: 'split, reverse, join' },
      { line: 7, text: 'Same letters with same counts' },
      { line: 10, text: 'isalnum keeps only letters and digits' }
    ], output: 'fun is python\nTrue\nTrue' },
    { t: 'code', lang: 'python', title: 'Two sum and first unique character', code: py`def two_sum(numbers, target):
    seen = {}
    for index, number in enumerate(numbers):
        need = target - number
        if need in seen:
            return seen[need], index
        seen[number] = index
    return None

def first_unique(text):
    counts = {}
    for ch in text:
        counts[ch] = counts.get(ch, 0) + 1
    return next((ch for ch in text if counts[ch] == 1), None)

print(two_sum([2, 7, 11, 15], 9))
print(first_unique("swiss"))`, notes: [
      { line: 2, text: 'Remember value -> index' },
      { line: 5, text: 'One pass: O(n) instead of checking every pair' },
      { line: 14, text: 'First match from a generator, or None' }
    ], output: '(0, 1)\nw' },
    { t: 'hand', text: "The two sum trick: instead of testing every pair, let each number ask \"have I already met my partner?\". The dict is your memory of the numbers seen so far, so one pass is enough." },
    { t: 'code', lang: 'python', title: 'Flatten, remove duplicates, top words', code: py`from collections import Counter

def flatten(items):
    for item in items:
        if isinstance(item, list):
            yield from flatten(item)
        else:
            yield item

print(list(flatten([1, [2, [3, 4]], 5])))
print(list(dict.fromkeys([3, 1, 3, 2, 1])))

words = "to be or not to be".split()
print(Counter(words).most_common(2))`, notes: [
      { line: 6, text: 'Recursion plus yield from handles any depth' },
      { line: 11, text: 'Dict keys are unique and keep order' }
    ], output: "[1, 2, 3, 4, 5]\n[3, 1, 2]\n[('to', 2), ('be', 2)]" },
    { t: 'table', title: 'Cost of common operations', head: ['Operation', 'Time'], rows: [
      ['list index, append, pop from end', 'O(1) (append amortised)'],
      ['list `insert(0, x)`, `pop(0)`, `in`', 'O(n)'],
      ['dict and set lookup', 'O(1) average'],
      ['`sorted` / `.sort`', 'O(n log n)'],
      ['`deque` append and popleft', 'O(1)']
    ] },
    { t: 'callout', kind: 'interview', title: 'Built-ins are allowed, until they are not', text: "Using `Counter` or `sorted` shows fluency. Also be ready to write the same logic by hand if the interviewer asks." },

    { t: 'h', text: 'Intermediate topics' },
    { t: 'qa', title: 'OOP, functions and tooling', items: [
      { q: 'What is a decorator? Give a use.', a: 'A callable that takes a function and returns a replacement. Used for logging, caching, authentication checks and route registration.' },
      { q: 'Generator vs list?', a: 'A generator produces values lazily and can be used once. A list holds all values in memory and can be indexed and reused.' },
      { q: 'Method overloading in Python?', a: 'Defining the same name twice just replaces the first. Use default arguments, `*args`, or `functools.singledispatch`.' },
      { q: 'Shallow vs deep copy?', a: 'Shallow copies the outer container only; `copy.deepcopy` copies nested objects as well.' },
      { q: 'What is a context manager?', a: 'An object with `__enter__` and `__exit__` used by `with` to guarantee clean-up. `contextlib.contextmanager` builds one from a generator.' },
      { q: 'Duck typing and protocols?', a: 'Code cares about behaviour, not class. `typing.Protocol` lets a type checker verify that an object has the required methods without inheritance.' },
      { q: 'What is monkey patching?', a: 'Replacing an attribute or method at runtime. Useful in tests, risky elsewhere.' },
      { q: 'List comprehension vs `map` / `filter`?', a: 'Same ability; comprehensions are usually more readable. `map` and `filter` return lazy iterators.' }
    ] },
    { t: 'h', text: 'Recent versions, briefly' },
    { t: 'table', title: 'Features worth naming', head: ['Version', 'Feature'], rows: [
      ['3.8', 'walrus operator `:=` (assign inside an expression)'],
      ['3.10', '`match`, `X | Y` types'],
      ['3.11', 'faster interpreter, `TaskGroup`, exception groups'],
      ['3.12', 'generic syntax `def f[T]`, freer f-strings'],
      ['3.14', 'template strings `t"..."`, free-threaded build supported'],
      ['3.15', '`lazy import`, `frozendict`, UTF-8 default']
    ] },
    { t: 'code', lang: 'python', title: 'The walrus operator', code: py`data = "a long piece of text"

if (length := len(data)) > 10:
    print(f"Too long: {length} characters")`, notes: [
      { line: 3, text: 'Assigns length and compares it in one step' }
    ], output: 'Too long: 20 characters' },
    { t: 'h', text: 'Your preparation plan' },
    { t: 'list', ordered: true, items: [
      'Rewrite the coding patterns above from memory.',
      'Solve a few array, string and dictionary problems daily (see the DSA Essentials topic for the ideas).',
      'Build one small project: the notes API with a database and tests is ideal.',
      'Put it on GitHub with a README, and practise explaining it in two minutes.'
    ] },
    { t: 'hand', text: "'I am not sure, but here is how I would find out' is a good answer. A confident guess that is wrong is not." },
    { t: 'h', text: 'Three more favourites' },
    { t: 'code', lang: 'python', title: 'Brackets, binary search, grouping', code: py`from collections import defaultdict

def balanced(text):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in text:
        if ch in pairs.values():
            stack.append(ch)
        elif ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
    return not stack

def binary_search(items, target):
    low, high = 0, len(items) - 1
    while low <= high:
        mid = (low + high) // 2
        if items[mid] == target:
            return mid
        if items[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1

def group_anagrams(words):
    groups = defaultdict(list)
    for word in words:
        groups["".join(sorted(word))].append(word)
    return list(groups.values())

print(balanced("{[()]}"), balanced("(]"))
print(binary_search([2, 5, 8, 13, 21], 13))
print(group_anagrams(["eat", "tea", "tan", "ate", "nat"]))`, notes: [
      { line: 5, text: 'A list used as a stack: last in, first out' },
      { line: 10, text: 'The closer must match the most recent opener' },
      { line: 16, text: 'Only works on SORTED data' },
      { line: 17, text: 'Look in the middle, discard half' },
      { line: 29, text: 'Sorted letters make the same key for anagrams' }
    ], output: "True False\n3\n[['eat', 'tea', 'ate'], ['tan', 'nat']]" },
    { t: 'table', title: 'Spot the pattern', head: ['The question says', 'Think of'], rows: [
      ['"count", "frequency"', '`Counter` or a dict'],
      ['"find a pair"', 'dict of values already seen'],
      ['"matching", "nested", "undo"', 'a stack (list)'],
      ['"sorted array"', 'binary search or two pointers'],
      ['"first come, first served"', 'a queue (`deque`)']
    ] },
    { t: 'qa', title: 'Scenario questions', items: [
      { q: 'Your script is slow. What do you do?', a: 'Measure before changing anything, with `python -m cProfile script.py`. Then fix the biggest cost: often a list used for lookups, repeated work that could be cached, or I/O done one item at a time.' },
      { q: 'How would you process a 10 GB log file?', a: 'Stream it line by line with a generator, keep only the running totals you need, and avoid reading the whole file into memory.' },
      { q: 'A teammate gets different results on their machine. Why?', a: 'Most likely different Python or library versions, or different configuration. Use a lock file, state the Python version in `pyproject.toml` and read settings from the environment.' },
      { q: 'How do you debug an error you do not understand?', a: 'Read the last line of the traceback, find the deepest line in your own code, reproduce it with the smallest input, and inspect values with `breakpoint()`.' }
    ] },
    { t: 'quiz', q: 'What does `print(type([]) is list, [] == [], [] is [])` show?', options: ['`True True True`', '`True True False`', '`False True False`', '`True False False`'], answer: 1, why: 'The two empty lists are equal in value but are separate objects.' },
    { t: 'quiz', q: 'Which is the best structure for removing items from the front often?', options: ['`list`', '`tuple`', '`collections.deque`', '`str`'], answer: 2, why: '`popleft` on a deque is O(1); `pop(0)` on a list is O(n).' },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Set a 15 minute timer and write `group_anagrams(words)` without looking anything up, explaining aloud. For `[\"eat\", \"tea\", \"tan\", \"ate\", \"nat\"]` a correct result is `[[\"eat\", \"tea\", \"ate\"], [\"tan\", \"nat\"]]`. Then state the time cost: sorting each word of length k makes it O(n k log k)." },
    { t: 'keypoints', items: [
      'Explain: definition, example, trade-off.',
      'Know mutability, references, default arguments and late binding.',
      'Reach for `dict`, `set` and `Counter` to get O(n) solutions.',
      'State complexity and test edge cases aloud.',
      'A small finished project beats a long list of buzzwords.'
    ] }
  ]
},
  ]
};
