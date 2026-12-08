// Small helpers keep the lecture text below easy to read and edit.
const h = (text) => ({ t: 'h', text });
const h3 = (text) => ({ t: 'h3', text });
const p = (text) => ({ t: 'p', text });
const list = (...items) => ({ t: 'list', items });
const hand = (text) => ({ t: 'hand', text });
const note = (kind, title, text) => ({ t: 'callout', kind, title, text });
const tryit = (text) => note('tip', 'Try it yourself', text);
const analogy = (title, text) => ({ t: 'analogy', title, text });
// A note is [part of the line it points at, explanation]. The line number is worked out here.
const code = (title, source, notes = [], output, lang = 'cpp') => ({
  t: 'code', lang, title, code: source,
  notes: notes.map(([find, text]) => {
    const line = source.split('\n').findIndex((l) => l.includes(find)) + 1;
    if (!line) throw new Error(`${title}: no line contains ${find}`);
    return { line, text };
  }),
  ...(output ? { output } : {}),
});
const shell = (title, source, notes = [], output) => code(title, source, notes, output, 'bash');
const table = (title, head, rows) => ({ t: 'table', title, head, rows });
const flow = (title, steps, caption) => ({ t: 'diagram', kind: 'flow', title, caption, steps: steps.map(([label, sub]) => ({ label, sub })) });
const layers = (title, rows, caption) => ({ t: 'diagram', kind: 'layers', title, caption, layers: rows.map(([label, sub]) => ({ label, sub })) });
const tree = (title, root, caption) => ({ t: 'diagram', kind: 'tree', title, caption, root });
const node = (label, sub, ...children) => ({ label, ...(sub ? { sub } : {}), ...(children.length ? { children } : {}) });
const cells = (title, rows, caption) => ({ t: 'diagram', kind: 'cells', title, caption, rows });
const seq = (title, actors, messages, caption) => ({ t: 'diagram', kind: 'seq', title, caption, actors, messages: messages.map(([from, to, text, dashed]) => ({ from, to, text, ...(dashed ? { dashed } : {}) })) });
const graph = (title, nodes, edges, caption) => ({ t: 'diagram', kind: 'graph', title, caption, nodes: nodes.map(([id, label, x, y]) => ({ id, label, x, y })), edges: edges.map(([from, to, label]) => ({ from, to, label, directed: true })) });
const compare = (left, right) => ({ t: 'compare', left, right });
const steps = (...items) => ({ t: 'steps', items: items.map(([title, text]) => ({ title, text })) });
const quiz = (q, options, answer, why) => ({ t: 'quiz', q, options, answer, why });
const qa = (...items) => ({ t: 'qa', title: 'Interview questions', items: items.map(([q, a]) => ({ q, a })) });
const keys = (...items) => ({ t: 'keypoints', items });

export default {
  id: 'cpp',
  title: 'C++',
  icon: 'cplusplus',
  color: '#65a30d',
  desc: 'Speed, memory control and competitive programming.',
  level: 'Beginner to Advanced',
  lectures: [
    {
      id: 'setup-first-program', title: 'Setup and Your First C++ Program', minutes: 14, part: 'Part 1 · Starting out',
      summary: 'What C++ is, how your text becomes a running program, and how to compile your first one.',
      blocks: [
        h('What C++ is and why people still learn it'),
        p("A computer's processor only understands **machine code**: long runs of numbers that each mean one tiny action, such as adding two values or copying one. People write **source code** instead, which is readable text, and a tool translates it."),
        flow('Two kinds of text', [['Source code', 'you can read it'], ['Compiler', 'translates'], ['Machine code', 'the processor runs it']]),
        p("**C++** is a language for writing that source code. It grew out of the C language, starting around 1979 with Bjarne Stroustrup at Bell Labs. It lets you write high level code, while still giving you direct control over memory and speed."),
        p("That mix is the reason it is everywhere speed matters: game engines, web browsers, database engines, trading systems, video editing tools, the software inside cars, and the libraries underneath many AI tools. It is also the most common language in competitive programming."),
        table('When C++ is a good choice', ['Situation', 'Good fit?', 'Why'], [
          ['A game engine or a physics simulation', 'Yes', 'Every millisecond per frame counts'],
          ['Competitive programming and DSA practice', 'Yes', 'Fast, with a rich set of ready containers and algorithms'],
          ['Firmware for a small device', 'Yes', 'Little memory, direct hardware access'],
          ['A simple company website', 'No', 'JavaScript or Python get there much faster'],
          ['A quick script to rename files', 'No', 'Python or a shell script is far shorter'],
        ]),
        analogy('A manual gearbox', "An automatic car changes gears for you. A manual one makes you do it, and in skilled hands you get more control. C++ is the manual gearbox: you decide how memory is used, and you are responsible when you get it wrong."),
        h('How your text becomes a program'),
        p("C++ is a **compiled** language. A program called a **compiler** translates all your source code into machine code before anything runs. The result is an **executable** file that your operating system can start directly."),
        flow('From main.cpp to a running program', [['main.cpp', 'text you write'], ['Preprocessor', 'pastes in headers'], ['Compiler', 'checks and translates'], ['Linker', 'joins the pieces'], ['Executable', 'you run it']]),
        steps(
          ['Preprocessing', "Lines that start with `#` are handled first. `#include <iostream>` means: paste the contents of that **header** here. A header is a file that announces what is available, such as the printing tools."],
          ['Compiling', "The compiler checks the grammar and the types, then produces an **object file**: machine code for this one source file, with gaps where it calls code that lives elsewhere."],
          ['Linking', "The **linker** fills those gaps by joining your object files with the libraries, and writes the executable."],
          ['Running', "You start the executable. The compiler is no longer involved."],
        ),
        table('Which stage reported the error?', ['You see', 'Stage', 'Typical cause'], [
          ['`fatal error: \'iostrem\' file not found`', 'Preprocessor', 'Misspelled header name'],
          ['`error: expected \';\' after expression`', 'Compiler', 'Grammar mistake'],
          ['`undefined reference to` or `Undefined symbols`', 'Linker', 'A function was announced but never written, or a file was left out of the command'],
          ['`Segmentation fault`', 'Running', 'The program touched memory it should not'],
        ]),
        h('Install a compiler'),
        p("You need a compiler and an editor. Three compilers cover almost everyone: **GCC** (command `g++`), **Clang** (command `clang++`) and **MSVC** from Microsoft. Pick the line for your system."),
        table('Getting a compiler', ['System', 'How to install', 'Command you get'], [
          ['Ubuntu or Debian Linux', '`sudo apt install build-essential`', '`g++`'],
          ['macOS', '`xcode-select --install`', '`clang++` (`g++` is an alias for it)'],
          ['Windows', 'Visual Studio Community with the C++ workload, or WSL and then the Linux line', '`cl`, or `g++` inside WSL'],
          ['Nothing to install', 'An online compiler such as Compiler Explorer (godbolt.org)', 'Runs in the browser'],
        ]),
        shell('Check that it works', "g++ --version\n# or\nclang++ --version", [['g++', 'Any reply with a version number means the compiler is ready.']]),
        p("The language is revised every three years, and each version is named after its year: C++11, C++14, C++17, C++20, C++23. **C++11** changed the style of the language so much that people call everything from it onwards **modern C++**. This course teaches C++20 and C++23."),
        h('Your first program'),
        p("Create a file called `hello.cpp` and type this. Typing it yourself matters: your fingers learn where the semicolons go."),
        code('hello.cpp', String.raw`#include <iostream>

int main() {
    std::cout << "Hello, C++\n";
    return 0;
}`, [['#include', 'Bring in the input and output tools.'], ['int main', 'Every program starts at `main`. `int` means it hands back a whole number.'], ['std::cout', '`std::cout` is the screen. `<<` sends the text to it. `\\n` ends the line.'], ['return 0', 'Zero tells the operating system that all went well.']], 'Hello, C++'),
        shell('Compile, then run', "g++ -std=c++23 -Wall -Wextra hello.cpp -o hello\n./hello", [['-std=c++23', 'Use the C++23 rules. `-Wall -Wextra` turn on warnings. `-o hello` names the output file.'], ['./hello', 'Run the executable. On Windows with MSVC you run `hello.exe`.']], 'Hello, C++'),
        table('The flags you will use', ['Flag', 'What it does'], [
          ['`-std=c++23`', 'Chooses the language version. Without it you may get an older one'],
          ['`-Wall -Wextra`', 'Shows warnings about suspicious code'],
          ['`-o name`', 'Names the executable. The default is `a.out`'],
          ['`-g`', 'Keeps information a debugger needs'],
          ['`-O2`', 'Optimises for speed. Use it when timing a program'],
        ]),
        h('Read it piece by piece'),
        tree('How the program nests', node('hello.cpp', 'one source file', node('#include <iostream>', 'preprocessor line'), node('int main()', 'a function', node('std::cout << ...;', 'statement 1'), node('return 0;', 'statement 2'))), 'Statements live inside a function. The braces mark where the function begins and ends.'),
        list(
          "A **function** is a named block of steps. `main` is the special one where execution begins.",
          "`{` and `}` open and close a block.",
          "A **statement** is one instruction. It ends with `;`.",
          "`std` is a **namespace**: a family name that groups the standard library, so that its `cout` cannot clash with something you call `cout`. `std::cout` reads as: the `cout` that belongs to `std`.",
        ),
        note('mistake', 'using namespace std', "Many tutorials write `using namespace std;` at the top so they can type `cout` alone. It is common in competitive programming. In real projects it pulls hundreds of names into your code and causes confusing clashes, especially inside a header. Write `std::` and you will never debug that."),
        h('A second program that does a little work'),
        code('bill.cpp: values, a calculation and printing', String.raw`#include <iostream>

int main() {
    // A line starting with // is a comment for people
    int cups = 3;
    int pricePerCup = 20;
    int total = cups * pricePerCup;

    std::cout << "Cups: " << cups << "\n";
    std::cout << "Total: " << total << " rupees\n";
}`, [['// A line', 'The compiler ignores comments.'], ['int cups', 'A named value that holds a whole number.'], ['cups * pricePerCup', '`*` multiplies.'], ['<< cups <<', 'Chain `<<` to print text and values one after another.']], 'Cups: 3\nTotal: 60 rupees'),
        p("Notice there is no `return 0;` this time. `main` is the one function that is allowed to leave it out, and the compiler adds it for you."),
        h3('Walkthrough: what happens when you run it'),
        table('The values, line by line', ['Step', '`cups`', '`pricePerCup`', '`total`', 'Screen'], [
          ['`int cups = 3;`', '3', 'not created', 'not created', 'empty'],
          ['`int pricePerCup = 20;`', '3', '20', 'not created', 'empty'],
          ['`int total = ...`', '3', '20', '60', 'empty'],
          ['first `std::cout`', '3', '20', '60', '`Cups: 3`'],
          ['second `std::cout`', '3', '20', '60', 'adds `Total: 60 rupees`'],
        ]),
        h('The C++23 way to print'),
        p("C++23 added `std::println`, which uses `{}` as a placeholder for each value. It is shorter and easier to read. You still need `std::cout`, because almost all existing code and many online judges use it."),
        code('print.cpp', String.raw`#include <print>

int main() {
    int total = 60;
    std::println("Total: {} rupees", total);
}`, [['#include <print>', 'A newer header. It needs a recent compiler: GCC 14, Clang 18 or MSVC 2022.'], ['std::println', '`{}` is replaced by the value, and a new line is added.']], 'Total: 60 rupees'),
        note('warn', 'If <print> is not found', "Your compiler is older, or you forgot `-std=c++23`. Use `std::cout` instead. Nothing else in your program needs to change."),
        h('Reading your first compile error'),
        code('broken.cpp', String.raw`#include <iostream>

int main() {
    std::cout << "Hi\n"
}`, [['std::cout', 'The semicolon at the end of this line is missing.']]),
        shell('What the compiler says (Clang)', "clang++ -std=c++23 broken.cpp", [], "broken.cpp:4:24: error: expected ';' after expression"),
        p("Read it from the left: file, line 4, column 24, then what is wrong. C++ error messages can be very long, especially around templates. The habit that saves you: ==fix the first error only, then compile again.=="),
        hand("A warning is the compiler tapping you on the shoulder. Treat every warning as a bug you have not met yet."),
        tryit("Write `me.cpp` that prints your name on one line and your city on the next. Compile it with `-std=c++23 -Wall -Wextra`. Then delete one semicolon and read the message. A correct result is two lines of output with no warnings, and an error that names the right line."),
        quiz('Which tool joins your compiled files with the libraries to make the executable?', ['The preprocessor', 'The linker', 'The editor', 'The operating system'], 1, 'The compiler produces object files. The linker connects them with each other and with the libraries.'),
        quiz('What does `return 0;` in `main` tell the system?', ['The program printed nothing', 'The program finished successfully', 'The program should restart', 'Memory is empty'], 1, 'The value returned by `main` is the exit status. Zero means success, any other number signals a problem.'),
        qa(
          ['What is the difference between a compiler and an interpreter?', 'A compiler translates the whole program into machine code before it runs. An interpreter reads and carries out the code while the program runs. C++ is normally compiled, which is one reason it is fast and why many mistakes are found early.'],
          ['What are the stages of building a C++ program?', 'Preprocessing (handles `#include` and `#define`), compilation (turns each source file into an object file) and linking (joins object files and libraries into an executable).'],
          ['What is the difference between `#include <file>` and `#include "file"`?', 'Angle brackets search the system and library include folders. Quotes search near the current file first, then the system folders. Use quotes for your own headers.'],
        ),
        keys('C++ is compiled: preprocessor, compiler, linker, then you run the executable', 'Every program starts at `main`, and statements end with `;`', 'Compile with `-std=c++23 -Wall -Wextra`', '`std::cout <<` prints, and C++23 adds `std::println`', 'Fix the first error first'),
      ],
    },
    {
      id: 'variables-and-types', title: 'Variables, Types and Conversions', minutes: 15, part: 'Part 1 · Starting out',
      summary: 'Store values safely, pick the right type, and avoid the number traps that cause real bugs.',
      blocks: [
        h('A variable is a named piece of memory'),
        p("A **variable** is a name for a spot in the computer's memory that holds a value. In C++ you state its **type** when you create it. The type decides how many bytes it uses, what values fit and what you can do with it."),
        analogy('Labelled containers', "A kitchen has a spice tin, a milk bottle and a rice drum. Each has a label and a size, and you would not pour milk into the spice tin. The label is the variable name and the shape of the container is the type."),
        code('The everyday types', String.raw`#include <iostream>
#include <string>

int main() {
    int age = 21;
    double price = 499.5;
    bool enrolled = true;
    char grade = 'A';
    std::string name = "Asha";

    age = 22;
    std::cout << name << ' ' << age << ' ' << price << ' '
              << enrolled << ' ' << grade << '\n';
}`, [['int age', 'Whole numbers.'], ['double price', 'Numbers with a decimal point.'], ['bool enrolled', 'Only `true` or `false`.'], ['char grade', 'One character, in single quotes.'], ['std::string name', 'Text, in double quotes. It needs `<string>`.'], ['age = 22', 'Assignment replaces the value. The type stays `int`.']], 'Asha 22 499.5 1 A'),
        p("Look at the output: `true` printed as `1`. That is the default for `std::cout`. A `bool` is stored as true or false, and printed as 1 or 0 unless you ask otherwise."),
        cells('Variables in memory (simplified)', [{ label: 'name', cells: ['age', 'price', 'enrolled', 'grade'] }, { label: 'value', cells: ['22', '499.5', 'true', "'A'"] }, { label: 'bytes', cells: ['4', '8', '1', '1'] }], 'Each variable gets a fixed number of bytes decided by its type.'),
        h('Sizes and ranges'),
        p("A **bit** is a single 0 or 1. A **byte** is 8 bits. With more bytes a type can hold more different values. The standard only promises minimum sizes. The table shows what you get on common 64 bit systems."),
        table('Built-in types you will meet', ['Type', 'Usual size', 'Holds', 'Use for'], [
          ['`bool`', '1 byte', '`true`, `false`', 'Yes or no flags'],
          ['`char`', '1 byte', 'One character', 'Letters, raw bytes'],
          ['`int`', '4 bytes', 'About -2.1 billion to 2.1 billion', 'The default whole number'],
          ['`long long`', '8 bytes', 'About -9.2e18 to 9.2e18', 'Large sums and products'],
          ['`unsigned int`', '4 bytes', '0 to about 4.2 billion', 'Bit patterns. Not for ordinary counting'],
          ['`std::size_t`', '8 bytes', '0 upwards', 'Sizes of containers'],
          ['`float`', '4 bytes', 'About 7 correct digits', 'Graphics, when memory matters'],
          ['`double`', '8 bytes', 'About 15 correct digits', 'The default decimal number'],
        ]),
        note('info', 'Exact sizes', "`long` is 8 bytes on 64 bit Linux and macOS but 4 bytes on Windows. When the size matters, include `<cstdint>` and use `std::int32_t` or `std::int64_t`, which are the same everywhere."),
        h('Declare, initialise, and why it matters'),
        p("**Declaring** creates the variable. **Initialising** gives it its first value. In C++ a local `int` you did not initialise holds **garbage**: whatever bytes happened to be there. Reading it is **undefined behaviour**."),
        note('warn', 'Undefined behaviour', "This phrase means the language makes no promise at all about what happens next. The program may crash, print nonsense, or appear to work today and fail after the next compile. You will see the term often. Avoiding it is a large part of writing good C++."),
        { t: 'codetabs', tabs: [
          { label: 'Bug', lang: 'cpp', code: String.raw`int total;            // garbage value
for (int i = 1; i <= 3; ++i) {
    total = total + i; // reads garbage
}` },
          { label: 'Fixed', lang: 'cpp', code: String.raw`int total = 0;        // known starting value
for (int i = 1; i <= 3; ++i) {
    total = total + i; // 1, 3, 6
}` },
        ] },
        h('const, constexpr and auto'),
        p("`const` means: once set, this value cannot change. `constexpr` is stronger: the value is worked out while compiling. `auto` asks the compiler to deduce the type from the value."),
        code('Constants and type deduction', String.raw`#include <iostream>

int main() {
    const int maxAttempts = 3;
    constexpr int secondsPerDay = 24 * 60 * 60;
    auto marks = 91;
    auto average = 88.5;
    auto big = 5'000'000'000LL;

    std::cout << maxAttempts << ' ' << secondsPerDay << '\n';
    std::cout << marks / 2 << ' ' << average / 2 << '\n';
    std::cout << big << '\n';
}`, [['const int', 'Trying to assign to it later is a compile error.'], ['constexpr', 'Computed by the compiler, so it costs nothing at run time.'], ['auto marks', 'The type is `int`, fixed for good.'], ["5'000'000'000LL", 'Digit separators help you read. `LL` makes it a `long long`.']], '3 86400\n45 44.25\n5000000000'),
        compare(
          { title: 'const', tone: 'neutral', items: ['Value cannot change after it is set', 'The value may be known only at run time, for example from input', 'Use for anything you do not intend to modify'] },
          { title: 'constexpr', tone: 'neutral', items: ['Value must be known at compile time', 'Can be used as an array size or template argument', 'Use for true constants of your program'] },
        ),
        hand("Reach for `const` by default and remove it only when you really need to change the value. Your future self will know what can move and what cannot."),
        h('Arithmetic and its traps'),
        code('Division, remainder and a decimal', String.raw`#include <iostream>

int main() {
    int total = 17;
    int people = 5;

    std::cout << total / people << '\n';
    std::cout << total % people << '\n';
    std::cout << static_cast<double>(total) / people << '\n';
    std::cout << 0.1 + 0.2 << ' ' << (0.1 + 0.2 == 0.3) << '\n';
}`, [['total / people', 'Both are `int`, so the fraction is thrown away.'], ['total % people', 'The remainder after division.'], ['static_cast<double>', 'Convert one side first, then the division keeps the fraction.'], ['0.1 + 0.2', 'Prints 0.3 because only a few digits are shown, yet it is not exactly equal to 0.3.']], '3\n2\n3.4\n0.3 0'),
        p("Decimal types store numbers in binary, and 0.1 has no exact binary form. So never compare two decimals with `==`. Check that the difference is tiny, such as `std::abs(a - b) < 1e-9`. For money, store whole paise in an integer."),
        h('Overflow'),
        p("Every type has a limit. Going past the limit of a **signed** integer is undefined behaviour. Going past the limit of an **unsigned** one wraps round to zero, which is defined but usually still a bug."),
        code('Overflow and the fix', String.raw`#include <iostream>
#include <limits>

int main() {
    std::cout << std::numeric_limits<int>::max() << '\n';

    int price = 100000;
    int quantity = 100000;
    long long total = static_cast<long long>(price) * quantity;
    std::cout << total << '\n';

    unsigned int stock = 0;
    stock = stock - 1;
    std::cout << stock << '\n';
}`, [['numeric_limits', 'Ask the library for the largest `int`.'], ['static_cast<long long>', 'Widen **before** multiplying. Writing `long long total = price * quantity;` multiplies as `int` first and overflows.'], ['stock - 1', 'Unsigned values cannot be negative, so this wraps to the maximum.']], '2147483647\n10000000000\n4294967295'),
        flow('Where the overflow happens', [['price * quantity', 'both int'], ['computed as int', 'too big: undefined'], ['stored in long long', 'too late to help']], 'The type of a calculation comes from its operands, not from where you store the answer.'),
        h('Converting between types'),
        p("Some conversions happen silently. Assigning a `double` to an `int` cuts off the fraction. Braces `{}` refuse conversions that lose information, which is why many teams prefer them."),
        table('Ways to initialise', ['Written as', 'What happens with `3.9`', 'Comment'], [
          ['`int a = 3.9;`', '`a` is 3', 'Allowed by the language. Some compilers warn, others stay silent'],
          ['`int b(3.9);`', '`b` is 3', 'Same silent loss'],
          ['`int c{3.9};`', 'Compile error', 'Braces forbid narrowing'],
          ['`int d = static_cast<int>(3.9);`', '`d` is 3', 'Says clearly that you meant it'],
        ]),
        p("`static_cast<Type>(value)` is the standard, visible way to convert. You may also see `(int)value`, the old C style. It can do far more dangerous things than you expect, so avoid it."),
        h('Names and scope'),
        p("A name may use letters, digits and underscores, cannot start with a digit and is case sensitive. A variable exists from its declaration to the closing brace of the block that holds it. That region is its **scope**."),
        code('Scope and shadowing', String.raw`#include <iostream>

int main() {
    int count = 10;
    {
        int count = 99;
        int bonus = 5;
        std::cout << count + bonus << '\n';
    }
    std::cout << count << '\n';
}`, [['int count = 99', 'A new variable that hides the outer one. This is called shadowing, and it causes confusion.'], ['std::cout << count << ', '`bonus` no longer exists here, and `count` is the outer one again.']], '104\n10'),
        table('Common mistakes', ['Symptom', 'Cause', 'Fix'], [
          ['A strange large number', 'Variable never initialised', 'Initialise where you declare'],
          ['An average like 3 instead of 3.4', 'Integer division', 'Cast one side to `double`'],
          ['A negative total from positive numbers', 'Signed overflow', 'Use `long long` before multiplying'],
          ['A loop condition that is never false', 'Unsigned value went below zero', 'Use a signed type for counting down'],
        ]),
        tryit("Store a bill of 1000 rupees split among 3 friends. Print each share as a whole number, the remainder, and the share with decimals. A correct result is `333`, `1` and `333.333`."),
        quiz('What is the value of `7 / 2` when both are `int`?', ['3.5', '3', '4', 'It does not compile'], 1, 'Integer division discards the fraction.'),
        quiz('Which line is rejected by the compiler?', ['`int a = 2.5;`', '`int b{2.5};`', '`double c = 2;`', '`auto d = 2.5;`'], 1, 'Brace initialisation does not allow a conversion that loses information.'),
        qa(
          ['What is the difference between `const` and `constexpr`?', 'Both forbid later change. `constexpr` additionally requires the value to be computable at compile time, so it can be used where the compiler needs a constant, such as an array size.'],
          ['What is undefined behaviour? Give two examples.', 'Code for which the standard promises nothing. Examples: reading an uninitialised local variable, signed integer overflow, reading past the end of an array, using a pointer after the memory was freed.'],
          ['Why should you not compare floating point numbers with `==`?', 'Most decimal fractions cannot be stored exactly in binary, so tiny rounding errors appear. Compare the absolute difference with a small tolerance.'],
        ),
        keys('Every variable has a fixed type, and the type fixes its size and range', 'Always initialise: reading garbage is undefined behaviour', 'Integer division drops the fraction, and calculations use the operand types', 'Prefer `const`, use `{}` to block silent narrowing, convert with `static_cast`'),
      ],
    },
    {
      id: 'input-and-output', title: 'Input and Output', minutes: 14, part: 'Part 1 · Starting out',
      summary: 'Read what the user types, handle bad input, and print tidy, formatted results.',
      blocks: [
        h('Streams: pipes of characters'),
        p("A program talks to the outside world through **streams**. A stream is a flow of characters. `std::cin` brings characters in, usually from the keyboard. `std::cout` carries them out, usually to the screen."),
        flow('Where the characters travel', [['Keyboard', 'you press Enter'], ['Input buffer', 'a waiting line of characters'], ['std::cin >> x', 'takes one value'], ['Your variables', 'now usable']], 'Nothing reaches your program until Enter is pressed. What your program has not taken stays in the buffer.'),
        analogy('A queue at a counter', "Everything typed joins a queue. Each `>>` serves the next item and leaves the rest waiting. If you forget who is still in the queue, the wrong person gets served."),
        table('The four standard streams', ['Stream', 'Direction', 'Used for'], [
          ['`std::cin`', 'In', 'Reading input'],
          ['`std::cout`', 'Out', 'Normal results'],
          ['`std::cerr`', 'Out', 'Error messages, shown immediately'],
          ['`std::clog`', 'Out', 'Log messages, buffered'],
        ]),
        h('Reading values with >>'),
        p("`>>` is called the **extraction operator**. It skips spaces and new lines, then reads characters for as long as they fit the type of the variable."),
        code('age.cpp', String.raw`#include <iostream>
#include <string>

int main() {
    std::string name;
    int age = 0;

    std::cout << "Name and age: ";
    std::cin >> name >> age;

    std::cout << "\n" << name << " will be " << age + 1 << " next year\n";
}`, [['std::cin >> name >> age', 'Reads one word, then one whole number. They may be on one line or two.'], ['age + 1', 'Because `age` is an `int`, this is real addition.']], 'Name and age: \nAsha will be 22 next year'),
        p("The output above is what you see when the input is `Asha 21`. (What you type is not repeated in the output block.)"),
        cells('What is left in the buffer', [{ label: 'typed', cells: ['A', 's', 'h', 'a', ' ', '2', '1', '\\n'], pointers: [{ index: 0, label: 'start' }] }, { label: 'after >> name', cells: [' ', '2', '1', '\\n'], pointers: [{ index: 0, label: 'next' }] }, { label: 'after >> age', cells: ['\\n'], pointers: [{ index: 0, label: 'left over' }] }], 'The new line from pressing Enter is still waiting. Remember it for the next section.'),
        h('Reading a whole line with getline'),
        p("`>>` stops at the first space, so a full name like `Asha Verma` gives only `Asha`. `std::getline` reads everything up to the end of the line."),
        p("Here is the trap that catches nearly every beginner. After `std::cin >> age`, the Enter key's new line is still in the buffer. A following `getline` reads that empty remainder and returns at once."),
        code('fullname.cpp', String.raw`#include <iostream>
#include <string>

int main() {
    int age = 0;
    std::string fullName;

    std::cin >> age;
    std::getline(std::cin >> std::ws, fullName);

    std::cout << fullName << ", " << age << '\n';
}`, [['std::cin >> age', 'Leaves a new line behind.'], ['std::ws', 'Throws away leading whitespace, including that new line, before the line is read.']], 'Asha Verma, 21'),
        p("That output comes from typing `21` and then `Asha Verma` on the next line. Without `std::ws`, the name would be empty."),
        compare(
          { title: 'cin >> word', tone: 'neutral', items: ['Skips leading whitespace', 'Stops at the next space or new line', 'Converts to the variable type'] },
          { title: 'getline(cin, line)', tone: 'neutral', items: ['Keeps spaces', 'Stops at the new line and removes it', 'Always gives text'] },
        ),
        h('When the input is wrong'),
        p("If you ask for a number and the user types `abc`, the read **fails**. The stream remembers the failure and ignores every later read until you clear it. The condition `if (std::cin >> x)` is true only when the read worked."),
        code('safe-input.cpp: ask again until valid', String.raw`#include <iostream>
#include <limits>

int main() {
    int quantity = 0;

    while (true) {
        std::cout << "Quantity: ";
        if (std::cin >> quantity && quantity > 0) {
            break;
        }
        if (std::cin.eof()) {
            return 1;
        }
        std::cout << "Please type a positive number.\n";
        std::cin.clear();
        std::cin.ignore(std::numeric_limits<std::streamsize>::max(), '\n');
    }
    std::cout << "Ordered " << quantity << '\n';
}`, [['if (std::cin >> quantity', 'Read and check in one step.'], ['std::cin.eof()', 'No more input at all. Stop instead of looping for ever.'], ['std::cin.clear()', 'Reset the failure flag.'], ['std::cin.ignore', 'Throw away the rest of the bad line.']], 'Quantity: Please type a positive number.\nQuantity: Ordered 4'),
        seq('Recovering from bad input (the user types abc, then 4)', ['User', 'cin', 'Program'], [
          [0, 1, 'types abc'], [2, 1, '>> quantity'], [1, 2, 'failed, flag set', true], [2, 1, 'clear()'], [2, 1, 'ignore the line'], [0, 1, 'types 4'], [2, 1, '>> quantity'], [1, 2, 'ok, value 4', true],
        ]),
        h('Reading until there is nothing left'),
        p("Many programs and coding problems do not say how many values are coming. Put the read in the loop condition: the loop ends when a read fails. In a terminal you signal the end of input with Ctrl+D (Linux, macOS) or Ctrl+Z then Enter (Windows)."),
        code('sum.cpp', String.raw`#include <iostream>

int main() {
    long long sum = 0;
    int count = 0;
    int value = 0;

    while (std::cin >> value) {
        sum += value;
        ++count;
    }
    std::cout << count << " values, total " << sum << '\n';
}`, [['while (std::cin >> value)', 'Runs once for each number successfully read.'], ['sum += value', 'Short for `sum = sum + value`.']], '4 values, total 100'),
        h3('Walkthrough: input 10 20 30 40'),
        table('The loop, one read at a time', ['Read', '`value`', '`sum`', '`count`'], [
          ['1', '10', '10', '1'], ['2', '20', '30', '2'], ['3', '30', '60', '3'], ['4', '40', '100', '4'], ['5', 'nothing left: read fails', '100', '4'],
        ]),
        h('Splitting one line with a string stream'),
        p("Sometimes each line holds a different number of values, such as the marks of one student per line. Read the whole line with `getline`, then treat that line as a small stream of its own with `std::istringstream`."),
        code('per-line.cpp', String.raw`#include <iostream>
#include <sstream>
#include <string>

int main() {
    std::string line;
    while (std::getline(std::cin, line)) {
        std::istringstream row(line);
        std::string name;
        row >> name;

        int mark = 0;
        int total = 0;
        while (row >> mark) {
            total += mark;
        }
        std::cout << name << ": " << total << '\n';
    }
}`, [['std::getline(std::cin, line)', 'The outer loop handles one line at a time.'], ['std::istringstream row', 'A stream that reads from the string instead of the keyboard.'], ['while (row >> mark)', 'Stops at the end of this line only.']], 'asha: 171\nravi: 190'),
        p("The input for that output was `asha 80 91` on one line and `ravi 60 70 60` on the next. A plain `while (std::cin >> mark)` could not do this, because `>>` treats a new line like any other space."),
        table('Three ways to read', ['Input shape', 'Tool'], [
          ['A known number of values', '`std::cin >> a >> b`'],
          ['Values until the end, line breaks do not matter', '`while (std::cin >> x)`'],
          ['Line structure matters', '`getline` plus `istringstream`'],
        ]),
        h('Formatting output'),
        p("Raw output of a price might look like `1234.5`, while a bill should say `1234.50`. The classic tools are **manipulators** from `<iomanip>`. The modern tool is `std::format` (C++20) and `std::print` (C++23), with the format written inside the braces."),
        code('Classic manipulators', String.raw`#include <iomanip>
#include <iostream>

int main() {
    double price = 1234.5;
    std::cout << std::fixed << std::setprecision(2) << price << '\n';
    std::cout << std::left << std::setw(8) << "Tea" << std::right << std::setw(8) << 20.0 << '\n';
}`, [['std::fixed', 'Fixed point with the given number of decimals. It stays on until changed.'], ['std::setw(8)', 'Pad the next item to 8 characters. It applies to one item only.']], '1234.50\nTea        20.00'),
        code('The same with std::println', String.raw`#include <print>
#include <string>

int main() {
    double price = 1234.5;
    std::println("{:.2f}", price);
    std::println("{:<8}{:>8.2f}", "Tea", 20.0);
    std::println("[{:^9}] {:05} {:x}", "mid", 42, 255);
}`, [['{:.2f}', 'Two decimals.'], ['{:<8}', 'Left align in 8 characters. `>` right aligns, `^` centres.'], ['{:05}', 'Pad with zeros to width 5. `x` prints in hexadecimal.']], '1234.50\nTea        20.00\n[   mid   ] 00042 ff'),
        table('Format cheat sheet', ['Spec', 'Meaning', 'Result for the example'], [
          ['`{:.2f}`', '2 decimals', '`3.14` for 3.14159'],
          ['`{:6}`', 'Width 6, numbers go right', '`    42`'],
          ['`{:<6}`', 'Left aligned', '`42    `'],
          ['`{:06}`', 'Zero padded', '`000042`'],
          ['`{:+}`', 'Always show the sign', '`+42`'],
          ['`{:b}`', 'Binary', '`101010`'],
        ]),
        note('tip', 'endl or newline', "`std::endl` writes a new line **and flushes**, which means it forces the buffered output out right now. In a loop that prints many lines this is very slow. Use `'\\n'`."),
        hand("When a competitive programming solution is too slow and the logic is right, check for `endl` first."),
        h('Common mistakes'),
        table('Input and output problems', ['Symptom', 'Cause', 'Fix'], [
          ['`getline` gives an empty string', 'A new line left behind by `>>`', '`std::getline(std::cin >> std::ws, line)`'],
          ['The program loops for ever on a prompt', 'The failed stream was never cleared', '`clear()` then `ignore(...)`'],
          ['Only the first name is stored', '`>>` stops at spaces', 'Use `getline`'],
          ['Price prints as `1.23457e+06`', 'Default format for large doubles', '`std::fixed` or `{:.2f}`'],
        ]),
        h('A realistic example: a tiny receipt'),
        code('receipt.cpp', String.raw`#include <print>
#include <iostream>
#include <string>

int main() {
    std::string item;
    int quantity = 0;
    double price = 0;
    double total = 0;

    while (std::cin >> item >> quantity >> price) {
        double line = quantity * price;
        total += line;
        std::println("{:<8}{:>3} x {:>6.2f} = {:>7.2f}", item, quantity, price, line);
    }
    std::println("{:<8}{:>21.2f}", "TOTAL", total);
}`, [['while (std::cin >> item', 'Reads three values per line, until the input ends.'], ['{:<8}{:>3}', 'Fixed widths keep the columns straight.']], 'Tea       2 x  20.00 =   40.00\nSamosa    3 x  15.00 =   45.00\nTOTAL                   85.00'),
        tryit("Write a program that reads a person's full name on one line and then three marks, and prints the name and the average with one decimal. For `Ravi Kumar` and `70 80 95` a correct result is `Ravi Kumar 81.7`."),
        quiz('The input is `New Delhi`. What does `std::cin >> city;` store?', ['`New Delhi`', '`New`', '`Delhi`', 'Nothing'], 1, '`>>` stops at whitespace. `Delhi` stays in the buffer.'),
        quiz('What does `std::cin.clear()` do?', ['Empties the screen', 'Deletes the waiting characters', 'Resets the error state of the stream', 'Sets all variables to zero'], 2, 'It only resets the failure flags. Removing the bad characters is the job of `ignore`.'),
        qa(
          ['What is the difference between `std::endl` and `\\n`?', 'Both end the line. `std::endl` also flushes the buffer, which costs time. Use `\\n` unless you need the output to appear immediately.'],
          ['Why can `getline` after `cin >> n` appear to be skipped?', '`>>` leaves the new line in the buffer, and `getline` stops at the first new line it sees, so it returns an empty string. Consume the whitespace with `std::ws` or `ignore`.'],
          ['How do you detect invalid input?', 'Test the stream after reading: `if (!(std::cin >> x))`. Then call `clear()` and `ignore()` before trying again.'],
        ),
        keys('`>>` reads one whitespace separated value, `getline` reads a line', 'A failed read must be cleared before the stream works again', '`while (std::cin >> x)` reads until the input ends', 'Format with `std::println` or `<iomanip>`, and prefer `\\n` over `endl`'),
      ],
    },
    {
      id: 'control-flow', title: 'Control Flow: Decisions and Loops', minutes: 14, part: 'Part 1 · Starting out',
      summary: 'Make choices with if and switch, repeat work with loops, and avoid off by one errors.',
      blocks: [
        h('Programs that choose and repeat'),
        p("So far statements ran once each, from top to bottom. **Control flow** changes that: it lets a program skip statements, pick between them, or run them many times."),
        analogy('A cooking recipe', "\"If the dough is sticky, add flour. Stir until smooth. Do this for each of the six rotis.\" Those are a condition, a while loop and a for loop."),
        h('Comparisons and logic'),
        p("A **condition** is an expression that is `true` or `false`."),
        table('Operators used in conditions', ['Operator', 'Meaning', 'Example'], [
          ['`==` `!=`', 'Equal, not equal', '`age != 18`'],
          ['`<` `<=` `>` `>=`', 'Ordering', '`marks >= 40`'],
          ['`&&`', 'And: both true', '`age >= 18 && hasId`'],
          ['`||`', 'Or: at least one true', '`isAdmin || isOwner`'],
          ['`!`', 'Not', '`!isBlocked`'],
        ]),
        p("`&&` and `||` are **short circuit**: they stop as soon as the answer is known. In `count != 0 && total / count > 50`, the division happens only when `count` is not zero."),
        h('if, else if, else'),
        code('grade.cpp', String.raw`#include <iostream>

int main() {
    int marks = 72;

    if (marks >= 90) {
        std::cout << "A\n";
    } else if (marks >= 70) {
        std::cout << "B\n";
    } else if (marks >= 40) {
        std::cout << "C\n";
    } else {
        std::cout << "Fail\n";
    }

    std::cout << (marks >= 40 ? "Passed" : "Failed") << '\n';
}`, [['marks >= 90', 'Conditions are tested from the top. The first true one wins.'], ['marks >= 70', 'Reached only if marks is below 90, so you need no upper bound.'], ['? "Passed"', 'The conditional operator picks one of two values: `condition ? ifTrue : ifFalse`.']], 'B\nPassed'),
        flow('The path for marks = 72', [['>= 90 ?', 'no'], ['>= 70 ?', 'yes'], ['print B', 'rest skipped']]),
        note('mistake', 'One equals sign', "`if (x = 5)` **assigns** 5 to `x` and then treats it as true. You meant `x == 5`. With `-Wall` the compiler warns you about this."),
        p("An `if` may declare a variable that lives only inside it: `if (int left = stock - sold; left < 5) { ... }`. It keeps temporary names from leaking into the rest of the function."),
        h('switch'),
        p("`switch` jumps to the `case` that matches a whole number, a character or an `enum` value. It cannot switch on a `std::string`. Without `break`, execution **falls through** into the next case."),
        code('menu.cpp', String.raw`#include <iostream>

enum class Command { Add, Remove, List, Quit };

int main() {
    Command command = Command::Remove;

    switch (command) {
        case Command::Add:
            std::cout << "adding\n";
            break;
        case Command::Remove:
            std::cout << "removing\n";
            break;
        case Command::List:
        case Command::Quit:
            std::cout << "no change to data\n";
            break;
    }
}`, [['enum class', 'A type with a fixed set of named values.'], ['break;', 'Leave the switch. Forget it and the next case runs too.'], ['case Command::List:', 'Two labels with nothing between them share one body.']], 'removing'),
        compare(
          { title: 'if / else', tone: 'neutral', items: ['Any condition', 'Ranges such as `marks >= 70`', 'Works with any type'] },
          { title: 'switch', tone: 'neutral', items: ['One value against fixed constants', 'Integers, characters, enums', 'The compiler can warn about a missing enum case'] },
        ),
        h('Loops'),
        p("A **loop** repeats a block. There are four forms, and choosing the right one makes the code easier to read."),
        table('Pick a loop', ['Loop', 'Use when', 'Runs at least once?'], [
          ['`for (init; test; step)`', 'You count, or need an index', 'No'],
          ['`for (auto x : items)`', 'You visit every element', 'No'],
          ['`while (test)`', 'You do not know how many times', 'No'],
          ['`do { } while (test);`', 'The body must run before the test, such as a menu', 'Yes'],
        ]),
        code('loops.cpp', String.raw`#include <iostream>
#include <vector>

int main() {
    for (int i = 1; i <= 3; ++i) {
        std::cout << i << ' ';
    }
    std::cout << '\n';

    std::vector<int> prices{40, 15, 25};
    for (int price : prices) {
        std::cout << price << ' ';
    }
    std::cout << '\n';

    int n = 1234;
    int digitSum = 0;
    while (n > 0) {
        digitSum += n % 10;
        n /= 10;
    }
    std::cout << digitSum << '\n';

    int tries = 0;
    do {
        ++tries;
    } while (tries < 3);
    std::cout << tries << '\n';
}`, [['int i = 1; i <= 3; ++i', 'Start, condition, step. `++i` adds one.'], ['std::vector<int>', 'A growable list of numbers. It has its own lecture later.'], ['n % 10', 'The last digit.'], ['n /= 10', 'Drop the last digit.'], ['do {', 'Body first, test after.']], '1 2 3 \n40 15 25 \n10\n3'),
        flow('Order of work in a for loop', [['init', 'once'], ['test', 'false: leave'], ['body', 'your code'], ['step', 'then test again']]),
        h3('Walkthrough: the digit sum of 1234'),
        table('The while loop', ['Pass', '`n` before', '`n % 10`', '`digitSum`', '`n` after'], [
          ['1', '1234', '4', '4', '123'], ['2', '123', '3', '7', '12'], ['3', '12', '2', '9', '1'], ['4', '1', '1', '10', '0'],
        ]),
        h('break, continue and nested loops'),
        p("`break` leaves the loop at once. `continue` skips the rest of this pass and goes to the next one. In nested loops, both affect only the innermost loop."),
        code('first-prime.cpp: nested loops', String.raw`#include <iostream>

int main() {
    for (int number = 2; number <= 20; ++number) {
        bool isPrime = true;
        for (int d = 2; d * d <= number; ++d) {
            if (number % d == 0) {
                isPrime = false;
                break;
            }
        }
        if (!isPrime) {
            continue;
        }
        std::cout << number << ' ';
    }
    std::cout << '\n';
}`, [['d * d <= number', 'A divisor larger than the square root would pair with a smaller one we already tried.'], ['break;', 'One divisor is enough, stop checking.'], ['continue;', 'Not prime: move on to the next number.']], '2 3 5 7 11 13 17 19 '),
        h('Keeping code flat with early exits'),
        p("Three levels of nested `if` are hard to read, because you must remember every condition above you. Handle the bad cases first and leave. The main work then sits at the left margin. These early checks are called **guard clauses**."),
        { t: 'codetabs', tabs: [
          { label: 'Nested', lang: 'cpp', code: String.raw`void ship(const Order& order) {
    if (order.paid) {
        if (order.items > 0) {
            if (!order.cancelled) {
                dispatch(order);
            }
        }
    }
}` },
          { label: 'Guard clauses', lang: 'cpp', code: String.raw`void ship(const Order& order) {
    if (!order.paid) return;
    if (order.items <= 0) return;
    if (order.cancelled) return;

    dispatch(order);
}` },
        ] },
        h('Putting it together: a menu program'),
        p("Real programs combine these pieces: a loop that keeps running, a `switch` that picks an action, and a check that stops bad data."),
        code('counter-menu.cpp', String.raw`#include <iostream>

int main() {
    int items = 0;
    char choice = ' ';

    while (std::cin >> choice && choice != 'q') {
        switch (choice) {
            case '+':
                ++items;
                break;
            case '-':
                if (items > 0) --items;
                break;
            case 'p':
                std::cout << "items: " << items << '\n';
                break;
            default:
                std::cout << "unknown: " << choice << '\n';
        }
    }
    std::cout << "final: " << items << '\n';
}`, [["choice != 'q'", 'Stop on `q`, or when there is no more input.'], ["case '+':", 'A `char` can be switched on.'], ['if (items > 0)', 'Guard against a negative count.'], ['default:', 'Catches everything else.']], 'items: 2\nunknown: x\nfinal: 1'),
        flow('The input + + - + p x - q', [['+ +', 'items 2'], ['-', 'items 1'], ['+', 'items 2'], ['p', 'prints 2'], ['x', 'unknown'], ['- q', 'items 1, stop']]),
        h('Useful loop shapes'),
        table('Patterns worth memorising', ['Goal', 'Loop header'], [
          ['Every index', '`for (int i = 0; i < n; ++i)`'],
          ['Backwards', '`for (int i = n - 1; i >= 0; --i)`'],
          ['Every second item', '`for (int i = 0; i < n; i += 2)`'],
          ['Each pair once', '`for (int j = i + 1; j < n; ++j)` inside the `i` loop'],
          ['From both ends', '`for (int l = 0, r = n - 1; l < r; ++l, --r)`'],
        ]),
        hand("Off by one errors live at the edges. Before you trust a loop, say out loud what the first value and the last value of the index are."),
        table('Common mistakes', ['Symptom', 'Cause', 'Fix'], [
          ['One element missed or one too many', '`<` and `<=` mixed up', 'For n items from index 0, use `i < n`'],
          ['Loop never ends', 'The condition variable never changes', 'Check the step'],
          ['Loop body runs only once or never', 'A stray `;` after `for (...)`', 'Remove it'],
          ['Next case runs too', 'Missing `break`', 'Add it, or write `[[fallthrough]];` if intended'],
          ['Countdown never ends', 'Index is unsigned, so `i >= 0` is always true', 'Use `int`'],
        ]),
        tryit("Print the numbers 1 to 15. For multiples of 3 print `Fizz`, of 5 `Buzz`, and of both `FizzBuzz`. A correct result ends with `... 13 14 FizzBuzz`. Hint: test the both case first."),
        quiz('How many times does `for (int i = 0; i < 5; i += 2)` run its body?', ['2', '3', '4', '5'], 1, '`i` takes 0, 2 and 4. At 6 the test fails.'),
        quiz('What happens when a matching `case` has no `break`?', ['Compile error', 'The switch ends', 'Execution continues into the next case', 'The case runs twice'], 2, 'This is fall through. It is legal, so a forgotten `break` is silent unless warnings are on.'),
        qa(
          ['What is short circuit evaluation?', '`&&` skips its right side when the left is false, and `||` skips it when the left is true. It is used to guard unsafe operations, such as checking a pointer before using it.'],
          ['What is the difference between `++i` and `i++`?', 'Both add one. `++i` gives the new value, `i++` gives the old value. As a lone statement they behave the same. For complex iterators `++i` avoids making a copy, so it is the usual habit.'],
          ['`while` versus `do while`?', '`while` tests before the body, so it may run zero times. `do while` tests after, so it runs at least once.'],
        ),
        keys('`if` chains stop at the first true condition', '`switch` works on integers, characters and enums, and needs `break`', 'Use a range for loop to visit every element', '`break` leaves the innermost loop, `continue` starts its next pass'),
      ],
    },
    {
      id: 'functions-and-references', title: 'Functions and References', minutes: 16, part: 'Part 2 · Building blocks',
      summary: 'Split a program into named pieces, and understand copy, reference and const reference.',
      blocks: [
        h('Why functions'),
        p("A **function** is a named block of code that does one job. You write it once and **call** it whenever you need that job. Without functions, a program becomes one long scroll where the same lines are copied and later fixed in only some of the places."),
        analogy('A tea stall order', "You say \"one masala tea\" and get a cup. You pass in the order, the stall does its steps, and you get a result back. You do not need to know how the water is boiled."),
        code('A first function', String.raw`#include <iostream>

int rectangleArea(int width, int height) {
    return width * height;
}

int main() {
    int small = rectangleArea(2, 3);
    std::cout << small << ' ' << rectangleArea(10, 4) << '\n';
}`, [['int rectangleArea', 'Return type, name, then the **parameters** in brackets.'], ['return width * height', '`return` hands the result back and leaves the function.'], ['rectangleArea(2, 3)', 'A call. 2 and 3 are the **arguments**.']], '6 40'),
        seq('What a call does', ['main', 'rectangleArea'], [[0, 1, 'call with 2, 3'], [1, 1, 'width=2, height=3'], [1, 0, 'return 6', true], [0, 0, 'small = 6']]),
        table('Words to use correctly', ['Word', 'Meaning'], [
          ['Parameter', 'The variable named in the function definition'],
          ['Argument', 'The value you pass when calling'],
          ['Return type', 'The type of the value handed back. `void` means nothing'],
          ['Signature', 'The name plus the parameter types'],
        ]),
        h('Declare before use'),
        p("The compiler reads a file from top to bottom, so it must have heard of a function before you call it. A **declaration** (also called a prototype) announces the name and types. The **definition** supplies the body, and may come later or live in another file."),
        code('Declaration first, definition later', String.raw`#include <iostream>

double withTax(double amount);

int main() {
    std::cout << withTax(100) << '\n';
}

double withTax(double amount) {
    return amount * 1.18;
}`, [['double withTax(double amount);', 'A declaration ends with a semicolon and has no body.'], ['return amount * 1.18', 'The definition.']], '118'),
        p("In larger projects, declarations go in a **header** file (`billing.h`) and definitions go in a source file (`billing.cpp`). Other files include the header. A header starts with `#pragma once` so it is not pasted twice into the same file."),
        graph('A program split into files', [['h', 'billing.h', 50, 12], ['m', 'main.cpp', 18, 55], ['b', 'billing.cpp', 82, 55], ['e', 'executable', 50, 90]], [['m', 'h', 'includes'], ['b', 'h', 'includes'], ['m', 'e', 'compile, link'], ['b', 'e', 'compile, link']]),
        h3('The three files'),
        { t: 'codetabs', tabs: [
          { label: 'billing.h', lang: 'cpp', code: String.raw`#pragma once

double withTax(double amount);   // announce` },
          { label: 'billing.cpp', lang: 'cpp', code: String.raw`#include "billing.h"

double withTax(double amount) {  // supply the body
    return amount * 1.18;
}` },
          { label: 'main.cpp', lang: 'cpp', code: String.raw`#include <iostream>
#include "billing.h"

int main() {
    std::cout << withTax(100) << '\n';
}` },
        ] },
        shell('Build both source files together', "g++ -std=c++23 -Wall main.cpp billing.cpp -o shop\n./shop", [['main.cpp billing.cpp', 'List every `.cpp` file. Headers are not listed, they arrive through `#include`. Leave one source file out and the linker reports an undefined reference.']], '118'),
        h('Pass by value: the function gets a copy'),
        p("By default C++ copies each argument into the parameter. Changing the parameter changes the copy only."),
        h('Pass by reference: the function gets the original'),
        p("A **reference** is another name for an existing variable. Write `&` after the type. A reference parameter does not copy anything: it refers to the caller's variable."),
        code('value-vs-reference.cpp', String.raw`#include <iostream>

void addBonusCopy(int salary) {
    salary += 500;
}

void addBonus(int& salary) {
    salary += 500;
}

int main() {
    int salary = 30000;

    addBonusCopy(salary);
    std::cout << salary << '\n';

    addBonus(salary);
    std::cout << salary << '\n';
}`, [['void addBonusCopy(int salary)', '`salary` here is a new variable holding a copy. The compiler even warns that changing it has no use.'], ['void addBonus(int& salary)', 'The `&` makes `salary` an alias for the caller\'s variable.'], ['addBonus(salary)', 'The call looks the same. Check the signature to know whether it may change your variable.']], '30000\n30500'),
        cells('Memory during each call', [{ label: 'by value', cells: ['main: salary 30000', 'copy: salary 30500'] }, { label: 'by reference', cells: ['main: salary 30500'], pointers: [{ index: 0, label: 'also named salary inside addBonus' }] }], 'A copy is a second box. A reference is a second label on the same box.'),
        h('const reference: read without copying'),
        p("Copying an `int` is cheap. Copying a string of a million characters is not. `const std::string&` gives the function the original without a copy, and `const` promises it will not be changed."),
        code('Choosing the parameter type', String.raw`#include <iostream>
#include <string>

std::size_t countSpaces(const std::string& text) {
    std::size_t count = 0;
    for (char c : text) {
        if (c == ' ') {
            ++count;
        }
    }
    return count;
}

int main() {
    std::string title = "the art of reading code";
    std::cout << countSpaces(title) << '\n';
    std::cout << countSpaces("a b") << '\n';
}`, [['const std::string& text', 'No copy, and no accidental change.'], ['countSpaces("a b")', 'A `const` reference can also bind to a temporary value. A plain `std::string&` could not.']], '4\n1'),
        table('Which parameter type?', ['You want to', 'Write', 'Example'], [
          ['Read a small value', '`T`', '`int age`, `char c`'],
          ['Read a big value', '`const T&`', '`const std::vector<int>& marks`'],
          ['Change the caller\'s variable', '`T&`', '`int& balance`'],
          ['Keep your own copy', '`T`, then move it', 'Covered with move semantics'],
          ['Accept "no object" as an option', '`T*`', 'Covered in the pointers lecture'],
        ]),
        note('warn', 'Never return a reference to a local', "A local variable is destroyed when the function returns. A reference to it points at memory that is no longer yours. This is a **dangling reference** and using it is undefined behaviour."),
        { t: 'codetabs', tabs: [
          { label: 'Bug', lang: 'cpp', code: String.raw`std::string& greeting() {
    std::string text = "hello";
    return text;   // text dies here
}` },
          { label: 'Fixed', lang: 'cpp', code: String.raw`std::string greeting() {
    std::string text = "hello";
    return text;   // the value is handed to the caller
}` },
        ] },
        p("Returning by value is the normal choice and it is cheap in modern C++: the compiler usually builds the result directly in the caller's variable."),
        h('Overloading and default arguments'),
        p("Several functions may share a name when their parameter lists differ. This is **overloading**, and the compiler picks one by looking at the arguments. A **default argument** is used when the caller leaves it out."),
        code('overload.cpp', String.raw`#include <iostream>
#include <string>

void show(int value) { std::cout << "number " << value << '\n'; }
void show(const std::string& value) { std::cout << "text " << value << '\n'; }

int total(int price, int quantity = 1) {
    return price * quantity;
}

int main() {
    show(7);
    show(std::string{"seven"});
    std::cout << total(50) << ' ' << total(50, 3) << '\n';
}`, [['void show(int value)', 'First overload.'], ['void show(const std::string&', 'Second overload. The return type alone cannot tell two overloads apart.'], ['quantity = 1', 'Defaults go at the end of the parameter list.']], 'number 7\ntext seven\n50 150'),
        h('Returning more than one thing'),
        p("Group the results in a small **struct** (a bundle of named values), then unpack it with **structured bindings**."),
        code('minmax.cpp', String.raw`#include <iostream>
#include <vector>

struct Range {
    int low;
    int high;
};

Range findRange(const std::vector<int>& values) {
    Range range{values.at(0), values.at(0)};
    for (int v : values) {
        if (v < range.low) range.low = v;
        if (v > range.high) range.high = v;
    }
    return range;
}

int main() {
    auto [low, high] = findRange({42, 7, 99, 15});
    std::cout << low << ' ' << high << '\n';
}`, [['struct Range', 'A new type with two named fields.'], ['values.at(0)', 'The first element. `at` throws an error if the list is empty.'], ['auto [low, high]', 'Unpacks the struct into two variables.']], '7 99'),
        h('Recursion'),
        p("A function may call itself. This is **recursion**. It needs a **base case** that stops, and a step that moves towards the base case. Each call waits for the one below it."),
        code('factorial.cpp', String.raw`#include <iostream>

long long factorial(int n) {
    if (n <= 1) {
        return 1;
    }
    return n * factorial(n - 1);
}

int main() {
    std::cout << factorial(4) << '\n';
}`, [['if (n <= 1)', 'Base case. Without it the calls never stop and the program crashes with a stack overflow.'], ['n * factorial(n - 1)', 'This multiplication waits until the inner call returns.']], '24'),
        layers('The calls piled up at the deepest point', [['factorial(1)', 'returns 1'], ['factorial(2)', 'waiting: 2 * ?'], ['factorial(3)', 'waiting: 3 * ?'], ['factorial(4)', 'waiting: 4 * ?'], ['main', 'waiting for 24']], 'Results travel back down: 1, 2, 6, 24.'),
        h('Lambdas: small functions without a name'),
        p("A **lambda** is a function written right where you need it. The square brackets list which outside variables it may use, called the **capture**."),
        code('lambda.cpp', String.raw`#include <iostream>

int main() {
    int rate = 10;
    auto addTax = [rate](int amount) { return amount + amount * rate / 100; };

    rate = 50;
    std::cout << addTax(200) << '\n';

    int calls = 0;
    auto count = [&calls] { ++calls; };
    count();
    count();
    std::cout << calls << '\n';
}`, [['[rate]', 'Captures a **copy** taken now. The later change to 50 does not affect it.'], ['[&calls]', 'Captures by **reference**, so the lambda can change the original.']], '220\n2'),
        tryit("Write `void swapValues(int& a, int& b)` and test it. A correct result: with `a = 1, b = 2`, printing after the call shows `2 1`. Then remove both `&` and explain why it now prints `1 2`."),
        quiz('A function takes `int& x` and sets `x = 0`. What happens to the caller\'s variable?', ['Nothing', 'It becomes 0', 'It is deleted', 'Compile error'], 1, 'A reference parameter is the caller\'s variable under another name.'),
        quiz('Which parameter is best for reading a large string?', ['`std::string`', '`std::string&`', '`const std::string&`', '`char`'], 2, 'No copy is made, and the function cannot modify it. It also accepts temporaries.'),
        qa(
          ['What is the difference between pass by value and pass by reference?', 'By value copies the argument, so changes stay inside the function. By reference gives access to the original, so changes are visible to the caller and no copy is made.'],
          ['Can functions be overloaded by return type only?', 'No. Overloads must differ in their parameters, because a call does not have to use the return value.'],
          ['What causes a stack overflow?', 'Too many nested calls, usually recursion with a missing or unreachable base case, or very large local arrays.'],
        ),
        keys('A function has a return type, a name and parameters', 'By value copies, by reference shares, by const reference shares read only', 'Never return a reference or pointer to a local variable', 'Recursion needs a base case', 'A lambda captures by copy `[x]` or by reference `[&x]`'),
      ],
    },
    {
      id: 'arrays-and-strings', title: 'Arrays, Vectors and Strings', minutes: 15, part: 'Part 2 · Building blocks',
      summary: 'Hold many values together, index them safely, and work with text.',
      blocks: [
        h('Many values under one name'),
        p("Storing marks for 100 students in 100 separate variables is hopeless. An **array** holds many values of the same type, side by side in memory, and you reach each one by its **index**. Indexes start at **0**."),
        analogy('Numbered lockers', "A row of lockers shares one name, \"the lockers by the gate\". Each has a number. Counting starts at zero here, so the first locker is number 0 and the fifth is number 4."),
        cells('An array of five marks', [{ label: 'index', cells: [0, 1, 2, 3, 4] }, { label: 'marks', cells: [72, 88, 95, 60, 81], highlight: [2], pointers: [{ index: 2, label: 'marks[2]' }] }], 'Neighbours in the array are neighbours in memory. That is why jumping to any index is instant.'),
        h('Three kinds of array'),
        p("C++ gives you the old built-in array, `std::array` (fixed size) and `std::vector` (can grow). Use the last two. They know their size and behave like normal values."),
        code('three.cpp', String.raw`#include <array>
#include <iostream>
#include <vector>

int main() {
    int raw[3] = {10, 20, 30};
    std::array<int, 3> fixed{10, 20, 30};
    std::vector<int> grow{10, 20, 30};

    grow.push_back(40);

    std::cout << raw[0] << ' ' << fixed.size() << ' ' << grow.size() << '\n';
    std::cout << grow.front() << ' ' << grow.back() << '\n';
}`, [['int raw[3]', 'Built-in array. It does not know its own size once passed to a function.'], ['std::array<int, 3>', 'Size is part of the type.'], ['std::vector<int>', 'Size can change while running.'], ['push_back(40)', 'Add one element at the end.']], '10 3 4\n10 40'),
        table('Which array to use', ['', 'Built-in `int a[n]`', '`std::array<int, n>`', '`std::vector<int>`'], [
          ['Size fixed at compile time', 'Yes', 'Yes', 'No'],
          ['Knows its size', 'Only where declared', '`size()`', '`size()`'],
          ['Can grow', 'No', 'No', '`push_back`'],
          ['Copy with `=`', 'No', 'Yes', 'Yes'],
          ['Use it', 'Reading old code', 'Small fixed collections', 'Almost everything else'],
        ]),
        h('Walking through the elements'),
        code('marks.cpp', String.raw`#include <iostream>
#include <vector>

int main() {
    std::vector<int> marks{72, 88, 95, 60, 81};

    for (int& m : marks) {
        m += 2;
    }

    int best = marks[0];
    std::size_t bestAt = 0;
    for (std::size_t i = 1; i < marks.size(); ++i) {
        if (marks[i] > best) {
            best = marks[i];
            bestAt = i;
        }
    }
    std::cout << "best " << best << " at index " << bestAt << '\n';
}`, [['int& m', 'A reference, so the element itself is changed. Without `&` you would change a copy.'], ['int best = marks[0]', 'Start with the first element, not with 0, so negative values work too.'], ['std::size_t i = 1', '`size()` returns `std::size_t`, so the index has the same type.']], 'best 97 at index 2'),
        h3('Walkthrough: finding the best'),
        table('After adding 2 the marks are 74 90 97 62 83', ['`i`', '`marks[i]`', 'Bigger than `best`?', '`best`', '`bestAt`'], [
          ['start', '74', 'first value', '74', '0'], ['1', '90', 'yes', '90', '1'], ['2', '97', 'yes', '97', '2'], ['3', '62', 'no', '97', '2'], ['4', '83', 'no', '97', '2'],
        ]),
        h('Out of bounds'),
        p("`marks[10]` on a five element vector is **not checked**. It reads whatever lies after the array: undefined behaviour. It may crash, or silently give a wrong number, which is worse. `marks.at(10)` checks the index and throws an error you can see."),
        code('bounds.cpp', String.raw`#include <iostream>
#include <stdexcept>
#include <vector>

int main() {
    std::vector<int> stock{5, 8};

    try {
        std::cout << stock.at(2) << '\n';
    } catch (const std::out_of_range&) {
        std::cout << "no item at index 2\n";
    }
}`, [['stock.at(2)', 'Valid indexes are 0 and 1, so this throws.'], ['catch', 'Handles the error. Exceptions are explained in their own lecture.']], 'no item at index 2'),
        hand("The last valid index is `size() - 1`. If you write `i <= v.size()` you have written a bug."),
        h('Passing collections to functions'),
        p("Pass a vector by `const` reference to read it, and by plain reference to change it. If a function should work with any block of values, whatever holds them, take a `std::span`."),
        code('span.cpp', String.raw`#include <array>
#include <iostream>
#include <span>
#include <vector>

int sum(std::span<const int> values) {
    int total = 0;
    for (int v : values) total += v;
    return total;
}

int main() {
    int raw[]{1, 2, 3};
    std::array<int, 2> fixed{10, 20};
    std::vector<int> grow{100, 200, 300};

    std::cout << sum(raw) << ' ' << sum(fixed) << ' ' << sum(grow) << '\n';
    std::cout << sum(std::span{grow}.subspan(1)) << '\n';
}`, [['std::span<const int>', 'A borrowed view: address plus length. `const` means read only.'], ['sum(raw)', 'All three kinds of array fit.'], ['subspan(1)', 'Everything from index 1, without copying.']], '6 30 600\n500'),
        h('Grids: two dimensions'),
        p("A table of rows and columns is a vector of vectors. `grid[row][column]` reads row first."),
        code('grid.cpp', String.raw`#include <iostream>
#include <vector>

int main() {
    int rows = 2;
    int cols = 3;
    std::vector<std::vector<int>> grid(rows, std::vector<int>(cols, 0));

    grid[1][2] = 7;

    for (const auto& row : grid) {
        for (int value : row) {
            std::cout << value << ' ';
        }
        std::cout << '\n';
    }
}`, [['grid(rows,', '`rows` copies of a vector with `cols` zeros.'], ['grid[1][2] = 7', 'Second row, third column.'], ['const auto& row', 'Reference to avoid copying each row.']], '0 0 0 \n0 0 7 '),
        h('Strings'),
        p("`std::string` is a growable array of characters with extra text tools. You can join strings with `+`, compare them with `==` and `<`, and index them like arrays."),
        code('strings.cpp', String.raw`#include <iostream>
#include <string>

int main() {
    std::string email = "asha@example.com";

    std::size_t at = email.find('@');
    std::string user = email.substr(0, at);
    std::string domain = email.substr(at + 1);

    std::cout << user << " | " << domain << '\n';
    std::cout << email.size() << ' ' << email[0] << '\n';
    std::cout << std::boolalpha << email.ends_with(".com") << ' '
              << email.contains("example") << '\n';
    std::cout << (email.find('#') == std::string::npos) << '\n';
}`, [['email.find', 'The position of the first match.'], ['substr(0, at)', 'Start position and **length**, not end position.'], ['substr(at + 1)', 'From there to the end.'], ['ends_with', '`starts_with` and `ends_with` are C++20, `contains` is C++23.'], ['std::string::npos', 'The special value that means: not found.']], 'asha | example.com\n16 a\ntrue true\ntrue'),
        table('String toolbox', ['Task', 'Code'], [
          ['Length', '`s.size()`'],
          ['Join', '`a + b`, `a += b`'],
          ['Find', '`s.find("x")`, compare with `std::string::npos`'],
          ['Slice', '`s.substr(start, length)`'],
          ['Text to number', '`std::stoi("42")`, `std::stod("2.5")`'],
          ['Number to text', '`std::to_string(42)`'],
          ['One character to digit', '`c - \'0\'`'],
        ]),
        p("A `char` is a small number: the code of the character. The functions in `<cctype>` test and change characters."),
        code('chars.cpp', String.raw`#include <cctype>
#include <iostream>
#include <string>

int main() {
    std::string word = "Room 42";
    int digitSum = 0;

    for (char& c : word) {
        if (std::isdigit(static_cast<unsigned char>(c))) {
            digitSum += c - '0';
        } else {
            c = static_cast<char>(std::toupper(static_cast<unsigned char>(c)));
        }
    }
    std::cout << word << ' ' << digitSum << '\n';
}`, [['std::isdigit', 'These C functions need an `unsigned char`, hence the cast.'], ["c - '0'", "The codes of '0' to '9' are consecutive, so this gives 0 to 9."]], 'ROOM 42 6'),
        h('string_view: look without copying'),
        p("`std::string_view` (C++17) is a pointer to some characters plus a length. It owns nothing. It is a great read only parameter type, because a string and a quoted literal both fit without a copy."),
        flow('A view borrows', [['std::string name', 'owns the characters'], ['std::string_view v', 'points into them'], ['name destroyed', 'v now dangles']], 'A view must not outlive the text it looks at. Use it for parameters, be careful about storing it.'),
        note('info', 'std::span', "`std::span<int>` is the same idea for arrays: one parameter type that accepts a built-in array, a `std::array` or a `std::vector`, and carries the size with it."),
        h3('What a vector copy costs'),
        p("`std::vector<int> backup = marks;` copies every element. That is what you want for a backup, and a waste when a function only reads. The same is true of strings. Check each parameter and loop variable: a missing `&` is a silent copy."),
        table('Copy or not?', ['Code', 'Elements copied', 'Changes reach the original?'], [
          ['`auto b = v;`', 'All of them', 'No'],
          ['`auto& b = v;`', 'None', 'Yes'],
          ['`const auto& b = v;`', 'None', 'Not allowed to change'],
          ['`for (auto x : v)`', 'One per pass', 'No'],
          ['`for (auto& x : v)`', 'None', 'Yes'],
        ]),
        table('Common mistakes', ['Symptom', 'Cause', 'Fix'], [
          ['Random values or a crash', 'Index outside the array', 'Check against `size()`, or use `at`'],
          ['Changes disappear after the loop', 'Loop variable is a copy', '`for (auto& x : v)`'],
          ['`"a" + "b"` does not compile', 'Both are raw literals, not strings', '`std::string{"a"} + "b"`'],
          ['`v[0]` crashes', 'The vector is empty', 'Test `v.empty()` first'],
        ]),
        tryit("Read a word and print it reversed, then say whether it is a palindrome (same both ways). For `level` a correct result is `level` and `yes`. For `code` it is `edoc` and `no`."),
        quiz('For `std::vector<int> v(5);`, which is the last valid index?', ['5', '4', '1', '0'], 1, 'Five elements have indexes 0 to 4.'),
        quiz('What does `std::string{"program"}.substr(3, 2)` give?', ['`gr`', '`og`', '`gra`', '`ro`'], 0, 'Position 3 is `g`, and the second argument is the length 2.'),
        qa(
          ['What is the difference between `std::array` and `std::vector`?', '`std::array` has a size fixed at compile time and stores its elements inside the object itself. `std::vector` can grow, and keeps its elements in separately allocated memory.'],
          ['What is the difference between `v[i]` and `v.at(i)`?', '`v[i]` does no check, so a bad index is undefined behaviour. `v.at(i)` checks and throws `std::out_of_range`.'],
          ['When would you use `std::string_view`?', 'For read only text parameters, to avoid creating a `std::string`. It does not own the data, so do not keep it after the source is gone.'],
        ),
        keys('Indexes start at 0 and end at `size() - 1`', 'Prefer `std::vector` and `std::array` to built-in arrays', '`[]` is unchecked, `at` is checked', '`std::string` gives `find`, `substr`, `starts_with` and `contains`', 'Views and spans borrow and never own'),
      ],
    },
    {
      id: 'pointers', title: 'Pointers', minutes: 15, part: 'Part 2 · Building blocks',
      summary: 'Addresses, dereferencing, pointer arithmetic and the mistakes that crash programs.',
      blocks: [
        h('Every variable has an address'),
        p("Memory is a very long row of numbered bytes. The number of a byte is its **address**. When you create a variable, it sits somewhere in that row. A **pointer** is a variable whose value is an address."),
        analogy('A house and its address', "The house is the value. The written address is the pointer. You can copy the address onto many papers without building more houses. If the house is demolished, the papers still exist and now lead nowhere."),
        table('The symbols, which change meaning by position', ['Written', 'Where', 'Meaning'], [
          ['`int* p`', 'In a declaration', '`p` is a pointer to an `int`'],
          ['`&x`', 'In an expression', 'The address of `x`'],
          ['`*p`', 'In an expression', 'The value at the address in `p` (**dereference**)'],
          ['`int& r`', 'In a declaration', '`r` is a reference'],
          ['`p->name`', 'In an expression', 'Short for `(*p).name`'],
        ]),
        code('first-pointer.cpp', String.raw`#include <iostream>

int main() {
    int score = 50;
    int* p = &score;

    std::cout << *p << '\n';
    *p = 75;
    std::cout << score << '\n';

    int other = 10;
    p = &other;
    std::cout << *p << ' ' << score << '\n';
}`, [['int* p = &score', 'Store the address of `score` in `p`.'], ['std::cout << *p', 'Follow the address and read.'], ['*p = 75', 'Follow the address and write. This changes `score`.'], ['p = &other', 'A pointer can be re-aimed at something else.']], '50\n75\n10 75'),
        graph('What p holds', [['p', 'p (holds an address)', 18, 50], ['s', 'score: 75', 78, 25], ['o', 'other: 10', 78, 78]], [['p', 's', 'first'], ['p', 'o', 'after p = &other']]),
        h3('Walkthrough with made up addresses'),
        table('Say score lives at 1000 and other at 1004', ['Statement', '`score` (at 1000)', '`other` (at 1004)', '`p`'], [
          ['`int* p = &score;`', '50', 'not created', '1000'], ['`*p = 75;`', '75', 'not created', '1000'], ['`int other = 10;`', '75', '10', '1000'], ['`p = &other;`', '75', '10', '1004'],
        ]),
        h('nullptr: pointing at nothing'),
        p("A pointer that does not point at anything should hold `nullptr`. Dereferencing `nullptr` is undefined behaviour, and in practice usually a crash with `Segmentation fault`. Check before you follow."),
        code('A pointer as an optional answer', String.raw`#include <iostream>
#include <string>
#include <vector>

struct Student {
    std::string name;
    int marks;
};

Student* findByName(std::vector<Student>& students, const std::string& name) {
    for (Student& s : students) {
        if (s.name == name) {
            return &s;
        }
    }
    return nullptr;
}

int main() {
    std::vector<Student> students{{"Asha", 91}, {"Ravi", 78}};

    if (Student* found = findByName(students, "Ravi")) {
        found->marks += 5;
        std::cout << found->name << ' ' << found->marks << '\n';
    }
    if (findByName(students, "Meena") == nullptr) {
        std::cout << "not found\n";
    }
}`, [['return &s', 'The address of an element that lives in the caller\'s vector, so it stays valid.'], ['return nullptr', 'The honest way to say: nothing found.'], ['if (Student* found', 'A null pointer counts as false.'], ['found->marks', '`->` reaches a member through a pointer.']], 'Ravi 83\nnot found'),
        h('Pointers and arrays'),
        p("In most expressions the name of a built-in array turns into a pointer to its first element. This is called **decay**. Adding 1 to a pointer moves it forward by one **element**, not one byte."),
        code('arithmetic.cpp', String.raw`#include <iostream>

int main() {
    int prices[4] = {10, 20, 30, 40};
    int* first = prices;

    std::cout << *first << ' ' << *(first + 2) << ' ' << first[3] << '\n';

    for (int* p = prices; p != prices + 4; ++p) {
        std::cout << *p << ' ';
    }
    std::cout << '\n';
    std::cout << (prices + 4) - first << '\n';
}`, [['int* first = prices', 'Decay: same as `&prices[0]`.'], ['*(first + 2)', 'Exactly what `first[2]` means.'], ['p != prices + 4', 'One past the end is a legal address to compare with, never to read.'], ['(prices + 4) - first', 'Subtracting pointers counts the elements between them.']], '10 30 40\n10 20 30 40 \n4'),
        cells('Pointers walking an array', [{ label: 'prices', cells: [10, 20, 30, 40, 'end'], highlight: [4], pointers: [{ index: 0, label: 'first' }, { index: 2, label: 'first + 2' }, { index: 4, label: 'first + 4' }] }]),
        p("This begin and one past the end pair is the exact idea behind **iterators**, which you meet with the standard library."),
        h('Linking objects together'),
        p("A pointer inside a struct can point to another struct of the same kind. Chain them and you have a **linked list**, a favourite interview structure. The last node holds `nullptr`, which tells a loop where to stop."),
        code('linked.cpp', String.raw`#include <iostream>

struct Node {
    int value;
    Node* next;
};

int main() {
    Node third{30, nullptr};
    Node second{20, &third};
    Node first{10, &second};

    for (Node* p = &first; p != nullptr; p = p->next) {
        std::cout << p->value << ' ';
    }
    std::cout << '\n';

    Node* previous = nullptr;
    Node* current = &first;
    while (current != nullptr) {
        Node* following = current->next;
        current->next = previous;
        previous = current;
        current = following;
    }
    for (Node* p = previous; p != nullptr; p = p->next) {
        std::cout << p->value << ' ';
    }
    std::cout << '\n';
}`, [['Node* next', 'Where the following node lives.'], ['p = p->next', 'Step to the next node.'], ['Node* following', 'Save the rest of the list **before** overwriting the link.'], ['current->next = previous', 'Turn the arrow round.']], '10 20 30 \n30 20 10 '),
        cells('Reversing: the three pointers after the first pass', [{ label: 'nodes', cells: [10, 20, 30], pointers: [{ index: 0, label: 'previous' }, { index: 1, label: 'current' }] }], 'Node 10 now points to nullptr, and the walk continues from 20.'),
        p("A pointer can also point to a pointer (`int**`), which you meet when a function must change where the caller's pointer aims. A pointer can even hold the address of a **function**: `int (*op)(int, int) = add;`. Lambdas and templates usually replace that today."),
        h('const and pointers'),
        p("Read a pointer type from right to left. The position of `const` decides what is locked."),
        table('Four combinations', ['Type', 'Change the value through it?', 'Re-aim it?'], [
          ['`int* p`', 'Yes', 'Yes'],
          ['`const int* p`', 'No', 'Yes'],
          ['`int* const p`', 'Yes', 'No'],
          ['`const int* const p`', 'No', 'No'],
        ]),
        h('Pointer or reference?'),
        compare(
          { title: 'Reference', tone: 'neutral', items: ['Must be bound when created', 'Cannot be re-bound', 'Cannot be null in a correct program', 'Used like the variable itself'] },
          { title: 'Pointer', tone: 'neutral', items: ['May start as `nullptr`', 'Can be re-aimed', 'May be null, so check', 'Needs `*` or `->`'] },
        ),
        p("The guideline: use a reference when there is always an object, and a pointer when there may be none or the target changes."),
        h('The three classic pointer bugs'),
        { t: 'codetabs', tabs: [
          { label: 'Null', lang: 'cpp', code: String.raw`int* p = nullptr;
*p = 5;              // crash: nothing there

// fix: check first
if (p != nullptr) { *p = 5; }` },
          { label: 'Dangling', lang: 'cpp', code: String.raw`int* p = nullptr;
{
    int temp = 9;
    p = &temp;
}                    // temp is gone
// *p now is undefined behaviour

// fix: do not keep an address longer
// than the object lives` },
          { label: 'Wild', lang: 'cpp', code: String.raw`int* p;              // never set: random address
*p = 5;              // writes somewhere random

// fix: always initialise
int value = 0;
int* q = &value;` },
        ] },
        table('Debugging a pointer crash', ['Symptom', 'Likely cause', 'Fix'], [
          ['`Segmentation fault` at once', 'Null pointer followed', 'Check for `nullptr`'],
          ['Value changes by itself', 'Dangling or wild pointer wrote there', 'Check lifetimes, initialise'],
          ['Works, then fails after unrelated edits', 'Undefined behaviour exposed', 'Build with `-g -fsanitize=address` (Linux)'],
        ]),
        note('tip', 'Let a tool find it', "On Linux, compile with `g++ -g -fsanitize=address,undefined`. The **sanitizers** stop the program at the first bad memory access and tell you the line."),
        h3('Reading a declaration'),
        p("`int* a, b;` declares one pointer (`a`) and one plain `int` (`b`), because the `*` belongs to the name that follows it. Declare one pointer per line and the surprise never happens."),
        flow('Questions to ask before writing *p', [['Was p set?', 'not wild'], ['Is it nullptr?', 'then stop'], ['Is the object alive?', 'not dangling'], ['Inside the array?', 'not past the end'], ['Now follow it', '*p is safe']]),
        hand("Draw boxes and arrows on paper. Nearly every pointer confusion disappears once you can see who points where."),
        h('Why pointers matter in real work'),
        list('Linked structures such as lists and trees: each node holds pointers to other nodes', 'Optional results, as in `findByName` above', 'Calling C libraries and operating system functions', 'Reaching objects through a base class, which the inheritance lecture uses'),
        tryit("Write `void swapByPointer(int* a, int* b)` and call it with `swapByPointer(&x, &y)`. With `x = 3` and `y = 8`, a correct result prints `8 3`."),
        quiz('Given `int x = 4; int* p = &x; *p = 9;`, what is `x`?', ['4', '9', 'The address of p', 'Undefined'], 1, '`*p` is another way to name `x`.'),
        quiz('What does `const int* p` forbid?', ['Pointing `p` elsewhere', 'Changing the `int` through `p`', 'Reading through `p`', 'Setting `p` to `nullptr`'], 1, 'The `int` is read only through this pointer. The pointer itself can move.'),
        qa(
          ['What is a dangling pointer?', 'A pointer to an object that no longer exists, because it went out of scope or was freed. Using it is undefined behaviour.'],
          ['Difference between a pointer and a reference?', 'A reference is an alias that must be bound at creation and cannot be rebound or null. A pointer is a variable holding an address: it can be null and can be changed.'],
          ['What is array decay?', 'In most expressions an array name converts to a pointer to its first element, so the size information is lost. This is why `std::array`, `std::vector` or `std::span` are better parameter types.'],
        ),
        keys('A pointer stores an address, `&` takes it and `*` follows it', 'Use `nullptr` for no target, and check before dereferencing', 'Pointer arithmetic counts elements', 'Dangling, null and wild pointers are the main dangers'),
      ],
    },
    {
      id: 'memory-stack-heap', title: 'Memory: Stack, Heap, new and delete', minutes: 14, part: 'Part 2 · Building blocks',
      summary: 'Where your variables live, how long they last, and who must free them.',
      blocks: [
        h('Two places to keep things'),
        p("While a program runs, the operating system gives it memory. For your variables, two areas matter. The **stack** holds local variables and is managed automatically. The **heap** (also called the free store) is a large pool that you ask for pieces of while the program runs."),
        analogy('Desk and storage unit', "Your desk is the stack: things are at hand, it is small, and you clear it when the task is done. A rented storage unit is the heap: huge, you ask for space, and you keep paying until you hand back the key. Lose the key and you pay for ever."),
        layers('A program in memory (simplified)', [['Stack', 'local variables, one frame per active call'], ['Free space', 'the stack and heap grow into it'], ['Heap', 'objects you allocate'], ['Static data', 'global and static variables'], ['Code', 'your compiled instructions']]),
        h('The stack: automatic and fast'),
        p("Each function call gets a **stack frame** holding its parameters and local variables. When the function returns, the frame is thrown away. Nothing needs to be freed by you, and creating a frame costs almost nothing."),
        code('lifetime.cpp: watch objects being born and dying', String.raw`#include <iostream>
#include <string>

struct Tracer {
    std::string name;
    Tracer(std::string n) : name(n) { std::cout << "create " << name << '\n'; }
    ~Tracer() { std::cout << "destroy " << name << '\n'; }
};

void work() {
    Tracer inside{"inside work"};
}

int main() {
    Tracer outer{"outer"};
    work();
    std::cout << "back in main\n";
}`, [['struct Tracer', 'A helper that announces its own life. The two special functions are explained in the constructors lecture.'], ['~Tracer()', 'Runs automatically when the object dies.'], ['Tracer inside', 'Lives only until `work` ends.'], ['Tracer outer', 'Lives until `main` ends.']], 'create outer\ncreate inside work\ndestroy inside work\nback in main\ndestroy outer'),
        seq('The order of events', ['main frame', 'work frame'], [[0, 0, 'create outer'], [0, 1, 'call work()'], [1, 1, 'create inside'], [1, 1, 'destroy inside'], [1, 0, 'return, frame removed', true], [0, 0, 'destroy outer']]),
        p("This is **automatic storage duration**: an object lives exactly as long as its block. Remember this rule, because the most important idea in C++ is built on it."),
        p("The stack is small, often about 8 MB for the main thread. `int grid[10'000'000];` inside a function needs 40 MB and crashes. Very deep recursion does the same. This is a **stack overflow**."),
        h('The heap: you choose the lifetime'),
        p("Sometimes an object must outlive the function that made it, or its size is large or known only at run time. `new` creates an object on the heap and returns a pointer to it. It stays until someone calls `delete`."),
        code('new-delete.cpp', String.raw`#include <iostream>

int main() {
    int* ticket = new int{42};
    std::cout << *ticket << '\n';
    delete ticket;
    ticket = nullptr;

    std::size_t n = 4;
    int* squares = new int[n];
    for (std::size_t i = 0; i < n; ++i) {
        squares[i] = static_cast<int>(i * i);
    }
    std::cout << squares[n - 1] << '\n';
    delete[] squares;
}`, [['new int{42}', 'Allocate one `int` on the heap and set it to 42.'], ['delete ticket', 'Give the memory back. The pointer still holds the old address.'], ['ticket = nullptr', 'So that nobody follows the old address by accident.'], ['new int[n]', 'An array whose size is decided at run time.'], ['delete[] squares', 'Arrays from `new[]` must be freed with `delete[]`.']], '42\n9'),
        graph('A pointer on the stack, its object on the heap', [['s', 'stack: ticket', 20, 50], ['h', 'heap: int 42', 80, 50]], [['s', 'h', 'points to']], 'The pointer dies with its block. The heap object does not.'),
        table('Stack and heap side by side', ['', 'Stack', 'Heap'], [
          ['Who frees it', 'Automatic at end of block', 'You (or an owner object)'],
          ['Speed to get memory', 'Very fast', 'Slower'],
          ['Size', 'Small, a few MB', 'Large, limited by the machine'],
          ['Size known when', 'Usually at compile time', 'Any time while running'],
          ['Typical bug', 'Overflow, dangling address of a local', 'Leak, double delete, use after free'],
        ]),
        h('The four heap bugs'),
        { t: 'codetabs', tabs: [
          { label: 'Leak', lang: 'cpp', code: String.raw`void report() {
    int* data = new int[1000];
    // ... use data ...
}   // no delete[]: lost until the program ends` },
          { label: 'Use after free', lang: 'cpp', code: String.raw`int* p = new int{5};
delete p;
int x = *p;   // undefined behaviour` },
          { label: 'Double delete', lang: 'cpp', code: String.raw`int* a = new int{5};
int* b = a;   // same object, not a copy
delete a;
delete b;     // undefined behaviour` },
          { label: 'Wrong delete', lang: 'cpp', code: String.raw`int* arr = new int[10];
delete arr;   // wrong form, use delete[]` },
        ] },
        table('Symptom, cause, fix', ['Symptom', 'Cause', 'Fix'], [
          ['Memory use grows for hours', 'Leak', 'Let an object own the memory'],
          ['Crash inside `delete`', 'Double delete or a corrupted heap', 'One owner for each allocation'],
          ['Old data appears, or changes mysteriously', 'Use after free', 'Do not keep pointers after the owner dies'],
        ]),
        h('Why a careful delete is not enough'),
        p("You might think: just remember to write `delete`. But a function can leave early through a `return`, or because an error was thrown. Every one of those paths needs the `delete` too."),
        flow('The leak you do not see', [['new', 'memory taken'], ['do work', 'something fails'], ['leave early', 'return or throw'], ['delete skipped', 'leak']]),
        code('leak-on-early-return.cpp', String.raw`#include <iostream>
#include <vector>

int live = 0;

bool processManually(int size) {
    int* buffer = new int[size];
    ++live;
    if (size > 100) {
        return false;
    }
    delete[] buffer;
    --live;
    return true;
}

bool processSafely(int size) {
    std::vector<int> buffer(size);
    return size <= 100;
}

int main() {
    processManually(500);
    std::cout << "unfreed blocks: " << live << '\n';
    std::cout << processSafely(500) << '\n';
}`, [['return false;', 'Leaves before `delete[]`, so the block is never freed.'], ['std::vector<int> buffer', 'The vector is a stack object that owns heap memory. Its memory is freed on **every** way out.']], 'unfreed blocks: 1\n0'),
        p("Look at `std::vector`. The vector object itself sits on the stack. Its elements sit on the heap. When the vector dies, it frees them. You got heap flexibility with stack safety, and you wrote no `delete`."),
        cells('What a vector looks like', [{ label: 'stack: vector', cells: ['pointer', 'size 3', 'capacity 4'] }, { label: 'heap: elements', cells: [10, 20, 30, 'spare'], highlight: [3] }]),
        note('remember', 'The modern rule', "In everyday C++ you should almost never write `new` or `delete`. Use `std::vector`, `std::string` and smart pointers (`std::unique_ptr`, `std::shared_ptr`). Learn `new` and `delete` because interviews ask, old code uses them, and you need them to understand what those tools do for you."),
        h('How much space things take'),
        p("`sizeof` reports the number of bytes of a type or object. It shows an important fact about containers: the object on the stack stays the same size however many elements it holds."),
        code('sizes.cpp', String.raw`#include <iostream>
#include <vector>

int main() {
    int raw[100]{};
    std::vector<int> small(1);
    std::vector<int> large(1'000'000);

    std::cout << sizeof(int) << ' ' << sizeof(raw) << '\n';
    std::cout << (sizeof(small) == sizeof(large)) << '\n';
    std::cout << large.size() * sizeof(int) << '\n';
}`, [['sizeof(raw)', '100 times 4 bytes: the elements are the array.'], ['sizeof(small) == sizeof(large)', 'Both objects hold only the bookkeeping.'], ['large.size() * sizeof(int)', 'About 4 MB, on the heap.']], '4 400\n1\n4000000'),
        p("If the heap cannot supply a request, `new` throws an exception called `std::bad_alloc`. To find leaks and bad accesses, run your program under **AddressSanitizer** (`-fsanitize=address`) or, on Linux, **Valgrind** (`valgrind --leak-check=full ./app`)."),
        h('static: one copy that stays'),
        code('static.cpp', String.raw`#include <iostream>

int nextId() {
    static int id = 0;
    return ++id;
}

int main() {
    std::cout << nextId() << ' ';
    std::cout << nextId() << ' ';
    std::cout << nextId() << '\n';
}`, [['static int id = 0', 'Created once, keeps its value between calls, lives until the program ends.']], '1 2 3'),
        table('Storage durations', ['Kind', 'Created', 'Destroyed'], [
          ['Automatic (local)', 'When execution reaches it', 'End of the block'],
          ['Dynamic (`new`)', 'At `new`', 'At `delete`'],
          ['Static (global or `static`)', 'Once, for a local on first use', 'When the program ends'],
        ]),
        h3('Walkthrough: one call that uses both areas'),
        p("Follow `makeScores()`, a function that does `std::vector<int> s{90, 80}; return s;`."),
        table('Stack and heap step by step', ['Step', 'Stack', 'Heap'], [
          ['`main` calls `makeScores`', 'frames: main, makeScores', 'empty'],
          ['`s` is created', '`s` holds pointer, size 2, capacity 2', 'block with 90, 80'],
          ['`return s`', 'the result is built in `main` (moved or elided)', 'same block, not copied'],
          ['`makeScores` frame removed', 'only main, which owns the vector', 'block still alive'],
          ['`main` ends', 'vector destroyed', 'block freed'],
        ]),
        hand("Ask of every object: who owns this, and when does it die? If you cannot answer, that is where the bug will be."),
        tryit("Write a function that creates `new int{7}`, prints it and returns early when a flag is true. Find the leak by reading, then replace the raw pointer with a local `int`. A correct result prints `7` and has no `new` left."),
        quiz('Where does the object created by `new int{1}` live?', ['On the stack', 'On the heap', 'In the code section', 'In a CPU register only'], 1, '`new` allocates from the free store, the heap. The pointer variable that holds its address is usually on the stack.'),
        quiz('Memory from `new int[50]` must be released with:', ['`delete p;`', '`delete[] p;`', '`free(p);`', 'Nothing'], 1, 'The array form of `new` pairs with the array form of `delete`.'),
        qa(
          ['What is a memory leak?', 'Heap memory that is no longer reachable by the program but was never freed. A long running service slowly uses up the machine.'],
          ['Difference between `new` and `malloc`?', '`new` allocates and then runs the constructor, returns a typed pointer and throws `std::bad_alloc` on failure. `malloc` only gives raw bytes and returns null on failure. Pair `new` with `delete`, and `malloc` with `free`.'],
          ['Why is stack allocation faster than heap allocation?', 'The stack just moves one pointer. The heap allocator must search for a suitable block and keep records, possibly with locking between threads.'],
        ),
        keys('Stack objects die automatically at the end of their block', 'Heap objects live until deleted', 'Pair `new` with `delete` and `new[]` with `delete[]`', 'Prefer containers and smart pointers over raw `new`'),
      ],
    },
    {
      id: 'classes-and-objects', title: 'Classes and Objects', minutes: 15, part: 'Part 3 · Object oriented C++',
      summary: 'Bundle data with the functions that protect it, and design your own types.',
      blocks: [
        h('From loose variables to your own type'),
        p("A bank account has a holder, a balance and rules such as \"the balance cannot go below zero\". If these are loose variables and free functions, any line of code can set the balance to -5000. A **class** puts the data and the allowed operations together."),
        p("A class is a **blueprint**. An **object** is one thing built from it. The data inside are **data members**, and the functions inside are **member functions** (methods)."),
        analogy('An ATM', "You cannot reach into the machine and change the numbers. You press buttons: deposit, withdraw, show balance. The buttons are the public interface. The money and the records inside are private."),
        tree('One class, many objects', node('class Account', 'the blueprint', node('asha', 'balance 500'), node('ravi', 'balance 90'), node('meena', 'balance 1200')), 'Each object has its own copy of the data. The code of the member functions is shared.'),
        code('account.cpp', String.raw`#include <iostream>
#include <string>

class Account {
public:
    Account(std::string holder, int opening)
        : holder_(holder), balance_(opening) {}

    void deposit(int amount) {
        if (amount > 0) {
            balance_ += amount;
        }
    }

    bool withdraw(int amount) {
        if (amount <= 0 || amount > balance_) {
            return false;
        }
        balance_ -= amount;
        return true;
    }

    int balance() const { return balance_; }
    const std::string& holder() const { return holder_; }

private:
    std::string holder_;
    int balance_;
};

int main() {
    Account asha{"Asha", 500};
    asha.deposit(200);
    bool ok = asha.withdraw(1000);

    std::cout << asha.holder() << ' ' << asha.balance() << ' ' << ok << '\n';
}`, [['public:', 'Anyone may use what follows.'], ['Account(std::string', 'The **constructor**: it runs when an object is created.'], ['amount > balance_', 'The rule lives next to the data, so nobody can skip it.'], ['int balance() const', '`const` after the brackets promises that this function does not change the object.'], ['private:', 'Only the class\'s own functions may touch what follows.'], ['asha.deposit(200)', 'The dot calls a member function on one object.']], 'Asha 700 0'),
        table('Access levels', ['Level', 'Own class', 'Derived class', 'Outside code'], [
          ['`public`', 'Yes', 'Yes', 'Yes'],
          ['`protected`', 'Yes', 'Yes', 'No'],
          ['`private`', 'Yes', 'No', 'No'],
        ]),
        p("This hiding is called **encapsulation**. The benefit is practical: if the balance is ever wrong, you only have to search the few functions inside the class. A trailing underscore, as in `balance_`, is a common way to mark data members."),
        h3('Walkthrough'),
        table('The life of asha', ['Call', 'Check', '`balance_` after', 'Result'], [
          ['`Account asha{"Asha", 500}`', 'none', '500', 'object created'],
          ['`deposit(200)`', '200 > 0', '700', 'nothing'],
          ['`withdraw(1000)`', '1000 > 700', '700', '`false`, printed as 0'],
        ]),
        h('class versus struct'),
        p("In C++ they are almost the same thing. The difference is the default: members of a `struct` are public, members of a `class` are private. By habit, use `struct` for plain bundles of data and `class` when there are rules to protect."),
        h('The this pointer and const objects'),
        p("Inside a member function, `this` is a pointer to the object the call was made on. That is how `deposit` knows whose balance to change. Writing `balance_` really means `this->balance_`."),
        seq('asha.deposit(200)', ['Caller', 'deposit', 'asha object'], [[0, 1, 'this = &asha, amount = 200'], [1, 2, 'this->balance_ += 200'], [1, 0, 'return', true]]),
        code('Chaining with *this, and const', String.raw`#include <iostream>

class Counter {
public:
    Counter& add(int step) {
        value_ += step;
        return *this;
    }
    int value() const { return value_; }

private:
    int value_ = 0;
};

void print(const Counter& c) {
    std::cout << c.value() << '\n';
}

int main() {
    Counter counter;
    counter.add(1).add(2).add(3);
    print(counter);
}`, [['return *this', 'Returns the object itself, so calls can be chained.'], ['int value_ = 0', 'A default value given in the class.'], ['const Counter& c', 'Through a `const` reference you may call only `const` member functions.']], '6'),
        note('mistake', 'Forgetting const on a getter', "If `value()` is not marked `const`, then `print` will not compile, with an error such as `this argument has type 'const Counter', but function is not marked const`. Mark every function that only reads."),
        h('static members: shared by the whole class'),
        code('static-member.cpp', String.raw`#include <iostream>

class Ticket {
public:
    Ticket() : number_(++issued_) {}
    int number() const { return number_; }
    static int issued() { return issued_; }

private:
    int number_;
    static inline int issued_ = 0;
};

int main() {
    Ticket a;
    Ticket b;
    std::cout << a.number() << ' ' << b.number() << ' ' << Ticket::issued() << '\n';
}`, [['static int issued()', 'Called on the class, has no `this`.'], ['static inline int issued_', 'One variable shared by all tickets.']], '1 2 2'),
        cells('Per object and per class data', [{ label: 'object a', cells: ['number_ = 1'] }, { label: 'object b', cells: ['number_ = 2'] }, { label: 'class Ticket', cells: ['issued_ = 2'] }]),
        h('Operator overloading'),
        p("You can say what `+`, `==` or `<<` mean for your type. Do it only when the meaning is obvious. C++20 can write all the comparisons for you with one line."),
        code('money.cpp', String.raw`#include <compare>
#include <iostream>

struct Money {
    int rupees = 0;
    int paise = 0;

    auto operator<=>(const Money&) const = default;
};

Money operator+(Money a, Money b) {
    int total = (a.rupees + b.rupees) * 100 + a.paise + b.paise;
    return {total / 100, total % 100};
}

std::ostream& operator<<(std::ostream& out, const Money& m) {
    return out << m.rupees << '.' << (m.paise < 10 ? "0" : "") << m.paise;
}

int main() {
    Money tea{10, 75};
    Money snack{20, 30};
    std::cout << tea + snack << '\n';
    std::cout << (tea < snack) << (tea == snack) << '\n';
}`, [['operator<=>', 'The **spaceship** operator. `= default` compares the members in order and also gives `==`.'], ['Money operator+', 'Defines `tea + snack`.'], ['std::ostream& operator<<', 'Teaches `std::cout` to print your type. It returns the stream so that `<<` can chain.']], '31.05\n10'),
        h('Splitting a class and building from parts'),
        p("Bigger classes declare their functions inside the class and define them outside, using `ClassName::` to say who they belong to. The declaration goes in a header, the definitions in a source file. A class may also contain objects of other classes: that is **composition**."),
        code('composition.cpp', String.raw`#include <iostream>
#include <string>
#include <vector>

struct Line {
    std::string item;
    int price;
};

class Order {
public:
    void add(const std::string& item, int price);
    int total() const;
    friend std::ostream& operator<<(std::ostream& out, const Order& order);

private:
    std::vector<Line> lines_;
};

void Order::add(const std::string& item, int price) {
    lines_.push_back({item, price});
}

int Order::total() const {
    int sum = 0;
    for (const Line& line : lines_) sum += line.price;
    return sum;
}

std::ostream& operator<<(std::ostream& out, const Order& order) {
    return out << order.lines_.size() << " lines, total " << order.total();
}

int main() {
    Order order;
    order.add("tea", 20);
    order.add("samosa", 15);
    std::cout << order << '\n';
}`, [['void add(const', 'Declared only.'], ['friend std::ostream&', 'A **friend** is an outside function that is allowed to read private members.'], ['void Order::add', '`Order::` ties this definition to the class.'], ['int Order::total() const', '`const` must appear here too.']], '2 lines, total 35'),
        tree('An order is made of parts', node('Order', 'has a', node('vector<Line>', 'has many', node('Line', 'item, price'), node('Line', 'item, price')))),
        h('Designing a class'),
        table('Common mistakes', ['Mistake', 'Why it hurts', 'Better'], [
          ['All data public', 'Rules can be bypassed anywhere', 'Private data, small public interface'],
          ['A getter and setter for everything', 'Same as public data with more typing', 'Offer actions such as `withdraw`'],
          ['Missing `;` after the class', 'Confusing errors on the next line', 'End the class with `};`'],
          ['`Account a();`', 'Declares a function, not an object', 'Write `Account a;` or `Account a{};`'],
        ]),
        steps(['Name the thing', 'A noun: `Account`, `Order`, `Matrix`.'], ['List what must always be true', 'For example: the balance is never negative.'], ['Make the data private', 'So that only your functions can change it.'], ['Offer actions', 'Each one keeps the rules true.']),
        h3('Where classes show up at work'),
        p("Interview design questions such as a parking lot, a library or a cart are class exercises. Name the nouns (`Car`, `Slot`, `Ticket`), give each one the data it must guard, and then give each action to the class that owns that data. `Slot::park(car)` can refuse when the slot is taken, so no other code needs to remember that rule."),
        graph('A parking lot as classes', [['l', 'ParkingLot', 15, 50], ['s', 'Slot', 50, 50], ['c', 'Car', 85, 25], ['t', 'Ticket', 85, 75]], [['l', 's', 'has many'], ['s', 'c', 'holds 0 or 1'], ['s', 't', 'issues']]),
        hand("The list of things that must always be true has a name: the class invariant. Interviewers like hearing it."),
        tryit("Write a `class Stock` with private `quantity_`, and `add(int)`, `sell(int)` returning `bool`, and `quantity() const`. Starting empty, `add(5)`, `sell(7)`, `sell(2)` should give `false`, `true` and a final quantity of 3."),
        quiz('What is the default access of members in a `class`?', ['public', 'private', 'protected', 'static'], 1, 'A `class` is private by default, a `struct` public.'),
        quiz('What does `const` after a member function mean?', ['It returns a constant', 'It does not modify the object it is called on', 'It cannot be overridden', 'It can be called only once'], 1, 'It makes `this` point to a const object inside the function, so such functions work on const objects.'),
        qa(
          ['What is the difference between a class and an object?', 'A class is the type definition. An object is an instance of it with its own data in memory.'],
          ['What is encapsulation and why use it?', 'Keeping data private and exposing operations that keep it valid. It protects invariants and lets the inside change without breaking callers.'],
          ['What is the `this` pointer?', 'A hidden pointer available in non static member functions, pointing at the object the function was called on.'],
        ),
        keys('A class groups data and the functions that keep it valid', 'Keep data private and expose actions', 'Mark read only member functions `const`', '`static` members belong to the class, not to one object'),
      ],
    },
    {
      id: 'constructors-destructors-raii', title: 'Constructors, Destructors and RAII', minutes: 15, part: 'Part 3 · Object oriented C++',
      summary: 'Control how objects are born and die, and let that handle your resources.',
      blocks: [
        h('The life of an object'),
        p("Every object has a beginning and an end. A **constructor** runs at the beginning and puts the object into a valid state. A **destructor** runs at the end and cleans up. You rarely call either by name: C++ calls them for you at the right moment."),
        flow('One object, from start to finish', [['Memory reserved', 'stack or heap'], ['Constructor', 'object becomes valid'], ['In use', 'member calls'], ['Destructor', 'clean up'], ['Memory released', 'gone']]),
        analogy('A hotel room', "At check in the room is prepared and you get a key. At check out the key is taken back and the room is cleaned. It happens however you leave: on time, early, or because of an emergency."),
        h('Kinds of constructor'),
        code('constructors.cpp', String.raw`#include <iostream>
#include <string>

class Product {
public:
    Product() : Product("unnamed", 0) {}

    Product(std::string name, int price)
        : name_(name), price_(price) {}

    explicit Product(std::string name) : Product(name, 100) {}

    void print() const { std::cout << name_ << ' ' << price_ << '\n'; }

private:
    std::string name_;
    int price_;
};

int main() {
    Product blank;
    Product pen{"pen", 10};
    Product book{"book"};

    blank.print();
    pen.print();
    book.print();
}`, [['Product() :', 'The **default constructor** takes no arguments. Here it delegates to another one.'], [': name_(name), price_(price)', 'The **member initialiser list**: members are created directly with these values.'], ['explicit', 'Stops C++ from silently turning a string into a `Product`.']], 'unnamed 0\npen 10\nbook 100'),
        table('Constructors at a glance', ['Kind', 'Signature', 'Called when'], [
          ['Default', '`T()`', '`T x;`'],
          ['Parameterised', '`T(int, int)`', '`T x{1, 2};`'],
          ['Copy', '`T(const T&)`', '`T b = a;`, passing by value'],
          ['Move', '`T(T&&)`', 'Taking over a temporary (see the move semantics lecture)'],
          ['Converting', '`T(int)` without `explicit`', 'An `int` used where a `T` is expected'],
        ]),
        h3('Why the initialiser list matters'),
        p("Members are built **before** the constructor body runs. Assigning inside the body means: build an empty value, then replace it. `const` members and references cannot be assigned at all, so the list is the only way."),
        note('warn', 'Order is by declaration', "Members are initialised in the order they are **declared in the class**, not the order you write in the list. Keep both orders the same, and heed the `-Wreorder` warning."),
        h('The destructor'),
        p("The destructor is named `~ClassName`, takes no arguments and returns nothing. It runs when a local object leaves its scope, when `delete` is used, or when the containing object dies. Objects are destroyed in the **reverse** order of construction."),
        code('order.cpp', String.raw`#include <iostream>

struct Part {
    char id;
    Part(char c) : id(c) { std::cout << '+' << id << ' '; }
    ~Part() { std::cout << '-' << id << ' '; }
};

struct Machine {
    Part a{'a'};
    Part b{'b'};
    Machine() { std::cout << "+M "; }
    ~Machine() { std::cout << "-M "; }
};

int main() {
    {
        Machine m;
        std::cout << "| ";
    }
    std::cout << '\n';
}`, [["Part a{'a'}", 'Members are built first, in declaration order.'], ['Machine() {', 'The body runs after the members exist.'], ['~Machine()', 'The body runs first, then the members are destroyed in reverse.']], '+a +b +M | -M -b -a '),
        layers('Built bottom up, destroyed top down', [['Machine body', 'built last, destroyed first'], ['member b', 'built second'], ['member a', 'built first, destroyed last']]),
        h('RAII: the central idea of C++'),
        p("**RAII** stands for Resource Acquisition Is Initialisation. In plain words: ==get a resource in a constructor and release it in the destructor==. A **resource** is anything that must be given back: memory, an open file, a lock, a network connection."),
        p("Because destructors run on every exit path, including early returns and errors, the resource cannot be forgotten."),
        code('raii.cpp: a guard that always closes', String.raw`#include <iostream>
#include <stdexcept>
#include <string>

class Connection {
public:
    explicit Connection(std::string name) : name_(name) {
        std::cout << "open " << name_ << '\n';
    }
    ~Connection() { std::cout << "close " << name_ << '\n'; }

    Connection(const Connection&) = delete;
    Connection& operator=(const Connection&) = delete;

private:
    std::string name_;
};

void runQuery() {
    Connection db{"orders-db"};
    throw std::runtime_error("query failed");
}

int main() {
    try {
        runQuery();
    } catch (const std::exception& e) {
        std::cout << "error: " << e.what() << '\n';
    }
}`, [['Connection(const Connection&) = delete', 'Forbid copies: two objects must not both close the same connection.'], ['throw std::runtime_error', 'The function is left abruptly...'], ['~Connection()', '...and the destructor still runs, before the error is handled.']], 'open orders-db\nclose orders-db\nerror: query failed'),
        seq('An error cannot skip the cleanup', ['main', 'runQuery', 'db object'], [[0, 1, 'call'], [1, 2, 'construct: open'], [1, 1, 'throw'], [1, 2, 'destruct: close'], [1, 0, 'error arrives', true]]),
        table('RAII types in the standard library', ['Type', 'Owns', 'Releases in its destructor'], [
          ['`std::vector`, `std::string`', 'Heap memory', 'Frees it'],
          ['`std::ifstream`, `std::ofstream`', 'An open file', 'Closes it'],
          ['`std::unique_ptr`', 'One heap object', 'Deletes it'],
          ['`std::lock_guard`', 'A locked mutex', 'Unlocks it'],
        ]),
        h('Copying, and the shallow copy trap'),
        p("If you do not write one, C++ generates a copy constructor that copies each member. For a raw pointer member, only the **address** is copied. Two objects then own the same memory, and both destructors delete it: a double delete."),
        cells('Shallow copy and deep copy', [{ label: 'shallow', cells: ['a.data', 'b.data', 'one shared array'], highlight: [2] }, { label: 'deep', cells: ['a.data and its array', 'b.data and its own array'] }]),
        code('deep-copy.cpp', String.raw`#include <algorithm>
#include <iostream>

class Buffer {
public:
    explicit Buffer(std::size_t size) : size_(size), data_(new int[size]{}) {}

    Buffer(const Buffer& other) : size_(other.size_), data_(new int[other.size_]) {
        std::copy(other.data_, other.data_ + size_, data_);
    }

    Buffer& operator=(const Buffer& other) {
        if (this != &other) {
            int* fresh = new int[other.size_];
            std::copy(other.data_, other.data_ + other.size_, fresh);
            delete[] data_;
            data_ = fresh;
            size_ = other.size_;
        }
        return *this;
    }

    ~Buffer() { delete[] data_; }

    int& at(std::size_t i) { return data_[i]; }

private:
    std::size_t size_;
    int* data_;
};

int main() {
    Buffer a{3};
    a.at(0) = 5;
    Buffer b = a;
    b.at(0) = 9;
    std::cout << a.at(0) << ' ' << b.at(0) << '\n';
}`, [['new int[other.size_]', 'A new array of its own.'], ['this != &other', 'Protects against `a = a`.'], ['int* fresh', 'Build the new copy before destroying the old one, so a failure leaves the object intact.'], ['Buffer b = a', 'Calls the copy constructor.']], '5 9'),
        h3('Which function runs when?'),
        code('which.cpp', String.raw`#include <iostream>

struct Probe {
    Probe() { std::cout << "default\n"; }
    Probe(const Probe&) { std::cout << "copy\n"; }
    Probe& operator=(const Probe&) {
        std::cout << "assign\n";
        return *this;
    }
};

void take(Probe) {}
void look(const Probe&) {}

int main() {
    Probe a;
    Probe b = a;
    b = a;
    take(a);
    look(a);
}`, [['Probe b = a', 'A new object is being born, so this is the **copy constructor**, despite the `=`.'], ['b = a;', 'Both already exist, so this is **copy assignment**.'], ['take(a)', 'Passing by value copies.'], ['look(a)', 'Passing by reference calls nothing.']], 'default\ncopy\nassign\ncopy'),
        table('Asking for or refusing the generated versions', ['Written', 'Effect'], [
          ['`T() = default;`', 'Keep the compiler generated default constructor'],
          ['`T(const T&) = delete;`', 'Copying is a compile error'],
          ['Nothing at all', 'The compiler generates what the members allow'],
        ]),
        h3('Rule of zero, three and five'),
        table('Which special functions to write', ['Rule', 'Statement'], [
          ['Rule of zero', 'Use members that manage themselves (`vector`, `string`, smart pointers) and write **none** of them. Aim for this'],
          ['Rule of three', 'If you write a destructor, copy constructor or copy assignment, you almost certainly need all three'],
          ['Rule of five', 'Since C++11, also consider the move constructor and move assignment'],
        ]),
        h3('Walkthrough: a copy without the deep copy'),
        p("Imagine `Buffer` without its two copy functions, and run `Buffer b = a;` inside `main`."),
        table('How a shallow copy turns into a crash', ['Step', '`a.data_`', '`b.data_`', 'Array'], [
          ['`Buffer a{3};`', 'address 5000', 'not created', 'alive'],
          ['`Buffer b = a;`', '5000', '5000 (address copied)', 'one array, two owners'],
          ['`b` destroyed', '5000', 'deletes 5000', 'freed'],
          ['`a` destroyed', 'deletes 5000 again', 'gone', 'double delete'],
        ]),
        table('Common mistakes', ['Mistake', 'Result', 'Fix'], [
          ['Creating a guard without a name, as in `Connection{"orders-db"};`', 'The temporary dies at the end of that line, so it guards nothing', 'Give the guard a name'],
          ['Cleanup written as a `close()` the caller must remember', 'Forgotten on error paths', 'Put it in the destructor'],
          ['Members listed in a different order from their declaration', 'A member is read before it exists', 'Match the declaration order'],
        ]),
        hand("The best `Buffer` class is the one you delete. Replace those 25 lines with one `std::vector<int>` member."),
        tryit("Write a `class Timer` whose constructor prints `start` and whose destructor prints `stop`. Create one inside a function that returns early from an `if`. A correct result prints both lines on both paths."),
        quiz('In what order are local objects destroyed?', ['Order of creation', 'Reverse order of creation', 'Alphabetical', 'Unspecified'], 1, 'Later objects may depend on earlier ones, so they are destroyed first.'),
        quiz('What does the compiler generated copy do with a raw pointer member?', ['Copies the data pointed to', 'Copies only the address', 'Sets it to null', 'Refuses to compile'], 1, 'It is a member by member copy, so both objects point at the same memory.'),
        qa(
          ['Explain RAII.', 'Tie a resource to the lifetime of an object: acquire in the constructor, release in the destructor. Cleanup then happens automatically on every exit path, which gives leak free and exception safe code.'],
          ['What is the rule of three (or five)?', 'A class that manages a resource and needs a custom destructor, copy constructor or copy assignment usually needs all three, and also move operations in modern C++.'],
          ['Why use `explicit` on a one argument constructor?', 'To prevent unintended implicit conversions that compile but do something surprising.'],
        ),
        keys('Constructors make objects valid, destructors clean up', 'Use the member initialiser list', 'RAII: resource in the constructor, release in the destructor', 'Raw owning pointers need the rule of three or five, so prefer the rule of zero'),
      ],
    },
    {
      id: 'inheritance-polymorphism', title: 'Inheritance and Polymorphism', minutes: 15, part: 'Part 3 · Object oriented C++',
      summary: 'Share an interface between types and let each one behave in its own way.',
      blocks: [
        h('One request, different behaviour'),
        p("A shop accepts payment by card, by UPI and in cash. The checkout code wants to say only \"pay 500\", and let each method do its own thing. C++ does this with **inheritance** and **virtual functions**."),
        analogy('A power socket', "The wall offers one shape of socket. A lamp, a charger and a mixer all fit it, and each does something different with the electricity. The socket is the base class interface, the appliances are the derived classes."),
        h('Inheritance'),
        p("A **derived class** is built on top of a **base class**. It receives the base's members and adds its own. Write it as `class Card : public Payment`. Read it as: a Card **is a** Payment."),
        tree('The family used in this lecture', node('Payment', 'base: pay, name', node('Card', 'adds last four digits'), node('Upi', 'adds an id'), node('Cash', 'nothing extra'))),
        code('inherit.cpp', String.raw`#include <iostream>
#include <string>

class Employee {
public:
    explicit Employee(std::string name) : name_(name) {}
    const std::string& name() const { return name_; }

private:
    std::string name_;
};

class Manager : public Employee {
public:
    Manager(std::string name, int reports) : Employee(name), reports_(reports) {}
    int reports() const { return reports_; }

private:
    int reports_;
};

int main() {
    Manager lead{"Meena", 4};
    std::cout << lead.name() << " leads " << lead.reports() << '\n';
}`, [['class Manager : public Employee', '`public` inheritance keeps the base interface public.'], ['Employee(name)', 'The derived constructor must build the base part first.'], ['lead.name()', 'Inherited. `Manager` did not write it. It cannot touch `name_` directly, because that is private.']], 'Meena leads 4'),
        cells('Layout of a Manager object', [{ label: 'lead', cells: ['Employee part: name_', 'Manager part: reports_'] }], 'The base part is built first and destroyed last.'),
        h('virtual: choose the function at run time'),
        p("Now the interesting part. If you call a function through a **base reference or pointer**, which version runs? Without `virtual`, the type of the **reference** decides. With `virtual`, the type of the **actual object** decides. That is **runtime polymorphism**."),
        code('virtual.cpp', String.raw`#include <iostream>
#include <memory>
#include <string>
#include <vector>

class Payment {
public:
    virtual ~Payment() = default;
    virtual std::string method() const = 0;
    virtual int fee(int /*amount*/) const { return 0; }

    void receipt(int amount) const {
        std::cout << method() << ": " << amount + fee(amount) << '\n';
    }
};

class Card : public Payment {
public:
    std::string method() const override { return "card"; }
    int fee(int amount) const override { return amount * 2 / 100; }
};

class Cash : public Payment {
public:
    std::string method() const override { return "cash"; }
};

int main() {
    std::vector<std::unique_ptr<Payment>> payments;
    payments.push_back(std::make_unique<Card>());
    payments.push_back(std::make_unique<Cash>());

    for (const auto& payment : payments) {
        payment->receipt(500);
    }
}`, [['virtual ~Payment()', 'Needed so that deleting through a base pointer destroys the whole object.'], ['= 0', 'A **pure virtual** function: no body here, derived classes must supply one.'], ['virtual int fee', 'Virtual with a default that derived classes may replace. The parameter name is commented out because this version does not use it.'], ['override', 'Asks the compiler to check that you really are overriding something.'], ['std::unique_ptr<Payment>', 'An owning pointer that deletes the object for you. It has its own lecture.'], ['payment->receipt(500)', 'The same line runs different code for each object.']], 'card: 510\ncash: 500'),
        p("A class with at least one pure virtual function is **abstract**: you cannot create an object of it. A class with only pure virtual functions acts as an **interface**."),
        h('How it works inside'),
        p("For each class with virtual functions, the compiler builds a table of function addresses, the **vtable**. Each object carries a hidden pointer to its class's table. A virtual call follows the pointer, looks up the slot and jumps there."),
        graph('A virtual call on a Card object', [['o', 'object: hidden vptr', 15, 50], ['t', 'Card vtable', 52, 50], ['m', 'Card::method', 86, 25], ['f', 'Card::fee', 86, 75]], [['o', 't', '1. follow'], ['t', 'm', 'slot'], ['t', 'f', 'slot']]),
        table('Static and dynamic binding', ['', 'Non virtual', 'Virtual'], [
          ['Decided', 'At compile time', 'At run time'],
          ['Based on', 'Type of the pointer or reference', 'Type of the real object'],
          ['Cost', 'Direct call', 'One extra lookup, harder to inline'],
          ['Object size', 'No change', 'One hidden pointer more'],
        ]),
        h('The two traps'),
        h3('Trap 1: slicing'),
        p("Copying a derived object into a base **value** keeps only the base part. The derived data and behaviour are cut off. Pass polymorphic objects by reference or pointer."),
        code('slicing.cpp', String.raw`#include <iostream>

struct Shape {
    virtual ~Shape() = default;
    virtual const char* kind() const { return "shape"; }
};

struct Circle : Shape {
    const char* kind() const override { return "circle"; }
};

void byValue(Shape s) { std::cout << s.kind() << '\n'; }
void byReference(const Shape& s) { std::cout << s.kind() << '\n'; }

int main() {
    Circle c;
    byValue(c);
    byReference(c);
}`, [['void byValue(Shape s)', 'A new `Shape` is built from the circle. The circle part is gone.'], ['const Shape& s', 'The real object is used.']], 'shape\ncircle'),
        h3('Trap 2: no virtual destructor'),
        p("If you `delete` a derived object through a base pointer and the base destructor is not virtual, the behaviour is undefined. In practice the derived destructor usually never runs, so its resources leak."),
        h('override and final'),
        { t: 'codetabs', tabs: [
          { label: 'Silent bug', lang: 'cpp', code: String.raw`struct Base {
    virtual void save() const;
};
struct Derived : Base {
    void save();        // missing const: a NEW function
};` },
          { label: 'Caught', lang: 'cpp', code: String.raw`struct Base {
    virtual void save() const;
};
struct Derived : Base {
    void save() override;  // compile error: nothing matches
};` },
        ] },
        p("`final` on a function stops further overriding, and `final` on a class stops anyone deriving from it."),
        h('Asking for the real type, and several bases'),
        p("Sometimes you hold a base pointer and need something only one derived class has. `dynamic_cast` checks at run time and gives `nullptr` if the object is not of that type. Needing it often is a sign that a virtual function is missing."),
        p("A class may also have several bases. This is most useful when the bases are small interfaces."),
        code('interfaces.cpp', String.raw`#include <iostream>

struct Printable {
    virtual ~Printable() = default;
    virtual void print() const = 0;
};

struct Savable {
    virtual ~Savable() = default;
    virtual void save() const = 0;
};

struct Invoice : Printable, Savable {
    void print() const override { std::cout << "printing invoice\n"; }
    void save() const override { std::cout << "saving invoice\n"; }
};

struct Photo : Printable {
    void print() const override { std::cout << "printing photo\n"; }
};

void process(const Printable& doc) {
    doc.print();
    if (const auto* s = dynamic_cast<const Savable*>(&doc)) {
        s->save();
    }
}

int main() {
    process(Invoice{});
    process(Photo{});
}`, [['struct Invoice : Printable, Savable', 'Two interfaces. With `struct`, inheritance is public by default.'], ['dynamic_cast<const Savable*>', 'Is this object also savable?']], 'printing invoice\nsaving invoice\nprinting photo'),
        h3('The diamond'),
        tree('One grandparent reached by two paths', node('Device', 'shared top', node('Scanner', ': virtual Device', node('Copier', 'inherits both')), node('Printer', ': virtual Device', node('Copier', 'the same object'))), 'Without `virtual` on the two middle classes, Copier would contain two separate Device parts and calls to Device members would be ambiguous.'),
        h('Composition: often the better choice'),
        compare(
          { title: 'Inheritance: is a', tone: 'neutral', items: ['A `Circle` is a `Shape`', 'Tightly tied to the base', 'Use for a shared interface'] },
          { title: 'Composition: has a', tone: 'good', items: ['A `Car` has an `Engine` member', 'Parts can be swapped', 'Use for reusing code'] },
        ),
        p("If you inherit only to borrow code, you will regret it when the base changes. Ask: can the derived object stand in everywhere the base is expected? If not, make it a member instead. This substitution test is the **Liskov substitution principle**."),
        h3('Walkthrough: one pass of the payment loop'),
        table('payment->receipt(500)', ['Step', 'First object (Card)', 'Second object (Cash)'], [
          ['`receipt` runs', 'base code, shared', 'base code, shared'],
          ['`fee(500)`', '`Card::fee` returns 10', '`Payment::fee` returns 0'],
          ['`method()`', '`card`', '`cash`'],
          ['Prints', '`card: 510`', '`cash: 500`'],
        ]),
        p("Notice that `receipt` was written once, before `Card` existed in anyone's mind. Adding a `Upi` class later needs no change to `receipt` or to the loop. That is the payoff: new behaviour by adding code, not by editing a growing `if` chain."),
        table('Common mistakes', ['Symptom', 'Cause', 'Fix'], [
          ['Base version runs instead of yours', 'Function not virtual, or signature differs', 'Add `virtual` in the base and `override` below'],
          ['Cannot create an object', 'A pure virtual function is not implemented', 'Override all of them'],
          ['Derived behaviour lost', 'Slicing', 'Use reference or pointer'],
          ['Leak when deleting', 'Base destructor not virtual', '`virtual ~Base() = default;`'],
        ]),
        hand("Calling a virtual function from a constructor does not reach the derived version: that part does not exist yet."),
        tryit("Make an abstract `Shape` with `area()`, and `Square` and `Circle`. Put one of each (side 2, radius 1) in a vector of `unique_ptr<Shape>` and print each area. A correct result is `4` and about `3.14159`."),
        quiz('A base function is not virtual. You call it through a base pointer to a derived object. Which runs?', ['The derived version', 'The base version', 'Both', 'Compile error'], 1, 'Without `virtual` the call is bound using the pointer type.'),
        quiz('What makes a class abstract?', ['It has no members', 'It has at least one pure virtual function', 'It is declared with `struct`', 'It has a virtual destructor'], 1, 'A pure virtual function (`= 0`) means the class is incomplete and cannot be instantiated.'),
        qa(
          ['How is runtime polymorphism implemented?', 'Typically with a vtable per class and a hidden vtable pointer per object. A virtual call looks up the function address at run time. The standard does not require this method, but compilers use it.'],
          ['Why should a base class destructor be virtual?', 'So that deleting a derived object through a base pointer runs the derived destructor too. Without it the behaviour is undefined.'],
          ['Difference between overloading and overriding?', 'Overloading: same name, different parameters, chosen at compile time. Overriding: a derived class replaces a virtual function with the same signature, chosen at run time.'],
          ['What is the diamond problem?', 'With multiple inheritance, a class can receive two copies of a common grandparent. `virtual` inheritance keeps a single shared copy.'],
        ),
        keys('Inheritance means is a, composition means has a', 'Virtual functions pick the code by the real object type', 'Mark overrides with `override`, give bases a virtual destructor', 'Pass polymorphic objects by reference or pointer to avoid slicing'),
      ],
    },
    {
      id: 'templates', title: 'Templates and Generic Code', minutes: 15, part: 'Part 3 · Object oriented C++',
      summary: 'Write one function or class that works for many types, checked at compile time.',
      blocks: [
        h('The same code for different types'),
        p("You write `maxOf` for two `int` values. Then you need it for `double`, then for `std::string`. The bodies are identical, only the type differs. A **template** is a pattern with a blank for the type. The compiler fills the blank and generates the real function."),
        analogy('A cookie cutter', "The cutter is not a cookie. Press it into chocolate dough and you get a chocolate star, into plain dough a plain star. The template is the cutter and each type is a different dough."),
        { t: 'codetabs', tabs: [
          { label: 'Without templates', lang: 'cpp', code: String.raw`int maxOf(int a, int b) { return a > b ? a : b; }
double maxOf(double a, double b) { return a > b ? a : b; }
std::string maxOf(std::string a, std::string b) { return a > b ? a : b; }` },
          { label: 'With a template', lang: 'cpp', code: String.raw`template <typename T>
T maxOf(T a, T b) { return a > b ? a : b; }` },
        ] },
        code('function-template.cpp', String.raw`#include <iostream>
#include <string>

template <typename T>
T maxOf(T a, T b) {
    return a > b ? a : b;
}

int main() {
    std::cout << maxOf(3, 9) << '\n';
    std::cout << maxOf(2.5, 1.5) << '\n';
    std::cout << maxOf(std::string{"pear"}, std::string{"apple"}) << '\n';
    std::cout << maxOf<double>(3, 2.5) << '\n';
}`, [['template <typename T>', '`T` is a placeholder for a type.'], ['maxOf(3, 9)', '`T` is deduced as `int`.'], ['maxOf<double>(3, 2.5)', 'Mixed types cannot be deduced, so you name `T`.']], '9\n2.5\npear\n3'),
        h('What the compiler does'),
        flow('Instantiation', [['Template', 'a pattern'], ['Call with int', 'T = int'], ['Generate', 'a real maxOf for int'], ['Compile it', 'type checked']], 'This happens while compiling, so there is no cost while the program runs.'),
        tree('One template, several real functions', node('template maxOf', 'written once', node('maxOf<int>', 'generated'), node('maxOf<double>', 'generated'), node('maxOf<std::string>', 'generated'))),
        p("Because the compiler needs the whole pattern to generate code, template definitions normally live in **header** files, not in a separate `.cpp`."),
        h('Class templates'),
        p("A class can be a template too. `std::vector<int>` is exactly that. Here is a small stack of your own."),
        code('stack.cpp', String.raw`#include <iostream>
#include <stdexcept>
#include <string>
#include <vector>

template <typename T>
class Stack {
public:
    void push(const T& item) { items_.push_back(item); }

    T pop() {
        if (items_.empty()) {
            throw std::out_of_range("stack is empty");
        }
        T top = items_.back();
        items_.pop_back();
        return top;
    }

    bool empty() const { return items_.empty(); }

private:
    std::vector<T> items_;
};

int main() {
    Stack<std::string> history;
    history.push("home");
    history.push("cart");

    while (!history.empty()) {
        std::cout << history.pop() << ' ';
    }
    std::cout << '\n';
}`, [['template <typename T>', 'Applies to the whole class.'], ['std::vector<T> items_', 'The element type is whatever the user chose.'], ['Stack<std::string>', 'You name the type when creating the object.']], 'cart home '),
        h3('Walkthrough'),
        cells('The stack contents over time', [{ label: 'push home', cells: ['home'] }, { label: 'push cart', cells: ['home', 'cart'], highlight: [1] }, { label: 'pop gives cart', cells: ['home'] }, { label: 'pop gives home', cells: ['empty'] }], 'Last in, first out.'),
        h('Values as template arguments'),
        code('non-type.cpp', String.raw`#include <array>
#include <iostream>

template <typename T, std::size_t N>
T sum(const std::array<T, N>& values) {
    T total{};
    for (const T& v : values) {
        total += v;
    }
    return total;
}

int main() {
    std::array<int, 3> a{1, 2, 3};
    std::array<double, 2> b{0.5, 0.25};
    std::cout << sum(a) << ' ' << sum(b) << '\n';
}`, [['std::size_t N', 'A number as a template parameter. `std::array<int, 3>` works this way.'], ['T total{}', 'Zero for numbers, empty for strings.']], '6 0.75'),
        h('if constexpr: different code for different types'),
        p("Inside a template, `if constexpr` chooses a branch while compiling. The branch not taken is not generated, so it may contain code that would not compile for this type."),
        code('describe.cpp', String.raw`#include <concepts>
#include <iostream>
#include <string>

template <typename T>
std::string describe(const T& value) {
    if constexpr (std::integral<T>) {
        return "whole number " + std::to_string(value);
    } else if constexpr (std::floating_point<T>) {
        return "decimal number";
    } else {
        return "text " + std::string{value};
    }
}

int main() {
    std::cout << describe(7) << '\n';
    std::cout << describe(2.5) << '\n';
    std::cout << describe("hi") << '\n';
}`, [['if constexpr', 'Decided by the compiler for each `T`.'], ['std::integral<T>', 'A concept can be used as a true or false test.']], 'whole number 7\ndecimal number\ntext hi'),
        h('Any number of arguments'),
        p("A **variadic template** accepts any count of arguments. The `...` stands for the whole pack, and a **fold expression** applies an operator across it."),
        code('variadic.cpp', String.raw`#include <iostream>

template <typename... Args>
auto total(Args... args) {
    return (args + ... + 0);
}

template <typename... Args>
void printAll(const Args&... args) {
    ((std::cout << args << ' '), ...);
    std::cout << '\n';
}

int main() {
    std::cout << total(1, 2, 3, 4) << ' ' << total() << '\n';
    printAll("order", 42, 'A', 9.5);
}`, [['typename... Args', 'A pack of types.'], ['(args + ... + 0)', 'Expands to `1 + (2 + (3 + (4 + 0)))`.'], ['((std::cout << args', 'Runs the print once for each argument, left to right.']], '10 0\norder 42 A 9.5 '),
        h('Specialisation: an exception to the pattern'),
        code('specialise.cpp', String.raw`#include <iostream>
#include <string>

template <typename T>
struct Printer {
    static void print(const T& v) { std::cout << v << '\n'; }
};

template <>
struct Printer<bool> {
    static void print(bool v) { std::cout << (v ? "yes" : "no") << '\n'; }
};

int main() {
    Printer<int>::print(5);
    Printer<bool>::print(true);
}`, [['template <>', 'A full specialisation: used instead of the general pattern for `bool`.']], '5\nyes'),
        flow('How the compiler picks', [['Printer<bool>', 'requested'], ['Special version?', 'yes: use it'], ['Otherwise', 'general pattern']]),
        h('Concepts: say what T must be able to do'),
        p("If you call `maxOf` on a type that has no `>`, the error appears deep inside the template and can be pages long. C++20 **concepts** let you state the requirement up front."),
        code('concepts.cpp', String.raw`#include <concepts>
#include <iostream>
#include <string>

template <std::integral T>
bool isEven(T value) {
    return value % 2 == 0;
}

template <typename T>
concept HasSize = requires(T x) {
    { x.size() } -> std::convertible_to<std::size_t>;
};

void describe(const HasSize auto& thing) {
    std::cout << "has size " << thing.size() << '\n';
}

int main() {
    std::cout << isEven(10) << isEven(7L) << '\n';
    describe(std::string{"hello"});
}`, [['std::integral T', 'Only whole number types are accepted. `isEven(2.5)` gives a short, clear error.'], ['concept HasSize', 'Your own requirement: the type must have `size()`.'], ['const HasSize auto&', 'Short form: any type that satisfies the concept.']], '10\nhas size 5'),
        table('Useful standard concepts', ['Concept', 'Accepts'], [
          ['`std::integral`', '`int`, `long`, `char`, `bool`'],
          ['`std::floating_point`', '`float`, `double`'],
          ['`std::same_as<T, U>`', 'Exactly the same type'],
          ['`std::convertible_to<T, U>`', 'Converts from one to the other'],
          ['`std::ranges::range`', 'Anything you can loop over'],
        ]),
        note('info', 'auto parameters', "`void show(const auto& value)` is a template too, written briefly. Each argument type produces its own version."),
        h('Templates and virtual functions'),
        compare(
          { title: 'Templates (compile time)', tone: 'neutral', items: ['Type known while compiling', 'No run time cost, can inline', 'Bigger executable, slower builds', 'Cannot mix types in one container'] },
          { title: 'Virtual functions (run time)', tone: 'neutral', items: ['Type known while running', 'A small cost per call', 'One copy of the code', 'One container holds many derived types'] },
        ),
        h3('Templates that take behaviour'),
        p("A template parameter can also be a function or lambda. This is how `sort` accepts your comparator: the compiler sees the exact lambda type and can inline it."),
        code('count-matching.cpp', String.raw`#include <iostream>
#include <string>
#include <vector>

template <typename T, typename Test>
int countMatching(const std::vector<T>& items, Test test) {
    int count = 0;
    for (const T& item : items) {
        if (test(item)) ++count;
    }
    return count;
}

int main() {
    std::vector<int> ages{12, 25, 40};
    std::vector<std::string> codes{"A1", "B2", "A7"};

    std::cout << countMatching(ages, [](int a) { return a >= 18; }) << ' ';
    std::cout << countMatching(codes, [](const std::string& c) { return c.starts_with('A'); }) << '\n';
}`, [['typename Test', 'Whatever type the caller passes that can be called.'], ['if (test(item))', 'The rule is supplied from outside.']], '2 2'),
        table('Common mistakes', ['Symptom', 'Cause', 'Fix'], [
          ['`deduced conflicting types`', 'Arguments of different types', 'Cast one, or name `<T>`'],
          ['Linker error for a template', 'Definition placed in a `.cpp` file', 'Move it to the header'],
          ['Enormous error message', 'Type lacks a needed operation', 'Read the first error, add a concept'],
        ]),
        hand("You will use templates every day long before you write one. Every `vector<...>` you type is a template being filled in."),
        tryit("Write `template <typename T> T minOfThree(T a, T b, T c)`. A correct result: `minOfThree(5, 2, 8)` gives `2` and `minOfThree('z', 'm', 'q')` gives `m`."),
        quiz('When is the code for `maxOf<int>` generated?', ['While the program runs', 'While compiling', 'When installing', 'Never, the template runs directly'], 1, 'Instantiation happens at compile time.'),
        quiz('What does a concept do?', ['Speeds up the program', 'Limits which types a template accepts and states the requirement', 'Replaces classes', 'Allocates memory'], 1, 'A concept is a named compile time requirement on types.'),
        qa(
          ['What is template instantiation?', 'The compiler creating a concrete function or class from a template for specific arguments.'],
          ['Why are templates defined in headers?', 'Each translation unit that instantiates a template needs the full definition at compile time.'],
          ['What is template specialisation?', 'Providing a different implementation for a particular type, written as `template <> ...`, when the general pattern is wrong or slow for that type.'],
        ),
        keys('A template is a pattern, filled in at compile time', 'Types are usually deduced from the arguments', 'Class templates power the standard containers', 'Concepts give clear requirements and clear errors'),
      ],
    },
    {
      id: 'stl-containers', title: 'STL Containers', minutes: 15, part: 'Part 4 · The standard library',
      summary: 'vector, map, unordered_map, set, stack, queue and priority_queue, and when to pick each.',
      blocks: [
        h('Do not build what already exists'),
        p("The **standard library** ships tested, fast collections. Their common name is the **STL**, the Standard Template Library. A **container** is an object that holds other objects. Choosing the right one often decides whether a program takes a millisecond or a minute."),
        analogy('Kitchen storage', "A stack of plates, a queue at the counter, a labelled spice rack and a phone book are all storage, and each is quick at a different thing."),
        tree('The containers you need', node('Containers', '', node('Sequence', 'order of insertion', node('vector'), node('deque'), node('list')), node('Associative', 'sorted by key', node('set'), node('map')), node('Unordered', 'hashed', node('unordered_set'), node('unordered_map')), node('Adapters', 'restricted use', node('stack'), node('queue'), node('priority_queue')))),
        h('A word on speed: Big O'),
        p("**Big O** says how work grows as the data grows. `O(1)`: the same work however much data. `O(log n)`: grows very slowly, about 20 steps for a million items. `O(n)`: proportional to the number of items."),
        h('vector: your default'),
        p("A `vector` keeps elements next to each other. Reading by index is `O(1)`. Adding at the end is amortised `O(1)`, meaning cheap on average. Inserting at the front is `O(n)`, because everything must shift."),
        code('vector-growth.cpp', String.raw`#include <iostream>
#include <vector>

int main() {
    std::vector<int> v;
    v.reserve(4);
    for (int i = 1; i <= 4; ++i) {
        v.push_back(i * 10);
    }
    v.insert(v.begin() + 1, 15);
    v.erase(v.begin());
    v.pop_back();

    for (int x : v) std::cout << x << ' ';
    std::cout << "| size " << v.size() << '\n';
}`, [['v.reserve(4)', 'Set aside room in advance. The size is still 0.'], ['v.insert(v.begin() + 1, 15)', 'Insert before index 1.'], ['v.erase(v.begin())', 'Remove the first element.'], ['v.pop_back()', 'Remove the last element.']], '15 20 30 | size 3'),
        h3('Walkthrough'),
        cells('The vector after each change', [{ label: 'after pushes', cells: [10, 20, 30, 40] }, { label: 'insert 15', cells: [10, 15, 20, 30, 40], highlight: [1] }, { label: 'erase first', cells: [15, 20, 30, 40] }, { label: 'pop_back', cells: [15, 20, 30] }]),
        p("**size** is the number of elements. **capacity** is the room allocated. When a push finds no room, the vector allocates a bigger block, moves everything over and frees the old one. Any pointer, reference or iterator into the old block is then **invalid**."),
        note('warn', 'Invalidation', "`int& first = v[0]; v.push_back(1); first = 5;` may write into freed memory. After changing the size of a vector, get your references again."),
        h('map and unordered_map: look up by key'),
        p("A **map** stores pairs of key and value, with each key once. `std::map` keeps keys sorted, usually in a balanced tree. `std::unordered_map` uses a **hash table**: a function turns the key into a bucket number, so lookup is `O(1)` on average, with no order."),
        code('word-count.cpp', String.raw`#include <iostream>
#include <map>
#include <string>
#include <vector>

int main() {
    std::vector<std::string> words{"tea", "milk", "tea", "sugar", "tea"};
    std::map<std::string, int> counts;

    for (const auto& word : words) {
        ++counts[word];
    }
    for (const auto& [word, n] : counts) {
        std::cout << word << ':' << n << ' ';
    }
    std::cout << '\n';

    if (auto it = counts.find("coffee"); it == counts.end()) {
        std::cout << "no coffee\n";
    }
    std::cout << counts.contains("tea") << ' ' << counts.size() << '\n';
}`, [['++counts[word]', '`[]` creates the key with value 0 if it is missing, then you add 1.'], ['const auto& [word, n]', 'Each element is a pair, unpacked into two names.'], ['counts.find', 'Looks up without creating. `end()` means not found.'], ['counts.contains', 'C++20 yes or no test.']], 'milk:1 sugar:1 tea:3 \nno coffee\n1 3'),
        note('mistake', '[] inserts', "`if (counts[\"coffee\"] > 0)` silently adds `coffee` with value 0. To only look, use `find`, `contains` or `at`."),
        cells('Inside a hash table (simplified)', [{ label: 'bucket', cells: [0, 1, 2, 3] }, { label: 'holds', cells: ['milk', '', 'tea, sugar', ''], highlight: [2] }], 'Two keys in one bucket is a collision. Many collisions make lookups slow, up to O(n) in the worst case.'),
        h('set: unique values'),
        code('set.cpp', String.raw`#include <iostream>
#include <set>

int main() {
    std::set<int> ids{42, 7, 42, 19};
    auto [position, added] = ids.insert(7);

    for (int id : ids) std::cout << id << ' ';
    std::cout << "| added " << added << '\n';
    std::cout << *ids.lower_bound(10) << '\n';
}`, [['{42, 7, 42, 19}', 'The duplicate 42 is dropped.'], ['ids.insert(7)', 'Reports whether anything was added.'], ['lower_bound(10)', 'The first element that is not less than 10. Only ordered containers offer this.']], '7 19 42 | added 0\n19'),
        h('Pairs, tuples and your own types as elements'),
        p("`std::pair` holds two values (`first`, `second`) and `std::tuple` holds several. Both compare element by element, which makes them handy keys. To put your **own** type in a `set` or `map` it must support `<`, and the one line spaceship operator provides it. An `unordered_set` instead needs a hash function and `==`."),
        code('custom-keys.cpp', String.raw`#include <compare>
#include <functional>
#include <iostream>
#include <set>
#include <string>
#include <unordered_set>
#include <utility>

struct Seat {
    char row;
    int number;
    auto operator<=>(const Seat&) const = default;
};

struct SeatHash {
    std::size_t operator()(const Seat& s) const {
        return std::hash<int>{}(s.row * 1000 + s.number);
    }
};

int main() {
    std::set<Seat> sorted{{'B', 2}, {'A', 9}, {'A', 3}};
    for (const auto& [row, number] : sorted) std::cout << row << number << ' ';
    std::cout << '\n';

    std::unordered_set<Seat, SeatHash> booked{{'A', 3}};
    std::cout << booked.contains({'A', 3}) << booked.contains({'A', 4}) << '\n';

    std::set<std::pair<int, std::string>> ranking{{90, "ravi"}, {95, "asha"}};
    std::cout << ranking.rbegin()->second << '\n';
}`, [['operator<=>', 'Orders by `row`, then `number`, and also provides `==`.'], ['struct SeatHash', 'Turns a seat into a number for the hash table.'], ['std::unordered_set<Seat, SeatHash>', 'Pass the hash type as the second argument.'], ['ranking.rbegin()', 'The last element in sorted order: the highest score.']], 'A3 A9 B2 \n10\nasha'),
        h3('deque'),
        p("A **deque** (double ended queue, said like deck) adds and removes at both ends in `O(1)` and still allows `d[i]`. It stores its elements in several blocks, so it is a little slower to walk than a vector."),
        cells('push_front and push_back', [{ label: 'start', cells: [20, 30] }, { label: 'push_front(10)', cells: [10, 20, 30], highlight: [0] }, { label: 'push_back(40)', cells: [10, 20, 30, 40], highlight: [3] }]),
        h('stack, queue and priority_queue'),
        code('adapters.cpp', String.raw`#include <functional>
#include <iostream>
#include <queue>
#include <stack>
#include <vector>

int main() {
    std::stack<int> undo;
    std::queue<int> line;
    std::priority_queue<int> biggest;
    std::priority_queue<int, std::vector<int>, std::greater<int>> smallest;

    for (int x : {3, 9, 5}) {
        undo.push(x);
        line.push(x);
        biggest.push(x);
        smallest.push(x);
    }
    std::cout << undo.top() << ' ' << line.front() << ' '
              << biggest.top() << ' ' << smallest.top() << '\n';
}`, [['std::stack', 'Last in, first out.'], ['std::queue', 'First in, first out.'], ['std::priority_queue<int> biggest', 'Always gives the largest next.'], ['std::greater<int>', 'Flips it to give the smallest next.']], '5 3 9 3'),
        p("`pop()` on these removes an element but returns nothing. Read with `top()` or `front()` first, and never call them on an empty container."),
        table('Operation cost', ['Container', 'Index', 'Find', 'Insert', 'Ordered?'], [
          ['`vector`', '`O(1)`', '`O(n)`', 'End `O(1)`, middle `O(n)`', 'Your order'],
          ['`deque`', '`O(1)`', '`O(n)`', 'Both ends `O(1)`', 'Your order'],
          ['`list`', 'No', '`O(n)`', '`O(1)` at a known position', 'Your order'],
          ['`set`, `map`', 'No', '`O(log n)`', '`O(log n)`', 'Sorted'],
          ['`unordered_set`, `unordered_map`', 'No', '`O(1)` average', '`O(1)` average', 'No'],
          ['`priority_queue`', 'Top only', 'No', '`O(log n)`', 'Largest first'],
        ]),
        table('Which one do I need?', ['Need', 'Pick'], [
          ['A list of things', '`vector`'], ['Fast lookup by key', '`unordered_map`'], ['Keys in sorted order, or nearest key', '`map`'], ['Have I seen this before?', '`unordered_set`'], ['Add and remove at both ends', '`deque`'], ['Always process the most urgent', '`priority_queue`'],
        ]),
        h('Common mistakes'),
        table('Symptom, cause, fix', ['Symptom', 'Cause', 'Fix'], [
          ['Crash on `top()` or `front()`', 'The container is empty', 'Check `empty()` first'],
          ['A map grows although you only read', '`m[key]` inserted it', '`find` or `contains`'],
          ['Old reference shows rubbish', 'The vector reallocated', 'Keep an index instead'],
          ['`size() - 1` is a huge number', 'Size is unsigned and the container is empty', 'Test `empty()` first'],
          ['Output order differs between machines', 'Looping over an unordered container', 'Use `map`, or sort before printing'],
        ]),
        h3('Combining containers'),
        p("Real data is usually nested. `std::unordered_map<std::string, std::vector<int>> marksByStudent;` gives each name its own list: `marksByStudent[\"asha\"].push_back(91);` creates the empty list on first use, then adds to it. Here the inserting behaviour of `[]` is exactly what you want."),
        tree('marksByStudent', node('unordered_map', 'name to list', node('asha', 'vector', node('91'), node('84')), node('ravi', 'vector', node('78')))),
        hand("`std::list` looks clever on paper. In practice `vector` usually beats it, because memory that sits together is much faster to read."),
        tryit("Read the numbers `4 1 4 2 1 4` into a program and print how many are distinct and which appears most. A correct result is `3` distinct and `4` appearing 3 times."),
        quiz('Which container keeps keys in sorted order?', ['`unordered_map`', '`map`', '`vector`', '`queue`'], 1, '`std::map` is ordered by key. The unordered version has no order.'),
        quiz('What does `m["x"]` do when `"x"` is not in the map?', ['Throws an error', 'Returns null', 'Inserts `"x"` with a default value', 'Does not compile'], 2, '`operator[]` inserts a value initialised element.'),
        qa(
          ['Difference between `map` and `unordered_map`?', '`map` is a sorted tree with `O(log n)` operations and range queries. `unordered_map` is a hash table with average `O(1)` and worst case `O(n)`, and has no order.'],
          ['How does a vector grow?', 'When size would exceed capacity it allocates a larger block (often 1.5 or 2 times), moves the elements and frees the old block. That keeps `push_back` amortised `O(1)` and invalidates iterators and references.'],
          ['What is the difference between `reserve` and `resize`?', '`reserve` changes capacity only. `resize` changes the number of elements, creating or destroying them.'],
        ),
        keys('Start with `vector`', '`unordered_map` for fast lookup, `map` for order', '`[]` on a map inserts missing keys', 'Growing a vector invalidates references and iterators into it'),
      ],
    },
    {
      id: 'algorithms-and-iterators', title: 'Algorithms and Iterators', minutes: 14, part: 'Part 4 · The standard library',
      summary: 'Sort, search, count and transform with the standard algorithms, ranges and lambdas.',
      blocks: [
        h('Loops that are already written'),
        p("Finding, counting, sorting and summing appear in every program. The standard library has them in `<algorithm>` and `<numeric>`. A call such as `std::ranges::sort(marks)` says **what** you want, is tested, and is usually faster than a hand written loop."),
        analogy('A food processor', "You can chop an onion by hand every time. Or you fit the right blade and press the button. The algorithm is the machine, your lambda is the blade that says how."),
        h('Iterators: the glue'),
        p("A container stores data. An algorithm processes data. They meet through **iterators**: small objects that point at a position in a container. They behave like the pointers you walked over an array: `*it` reads, `++it` moves on."),
        cells('begin and end', [{ label: 'vector', cells: [30, 10, 20, 'end'], highlight: [3], pointers: [{ index: 0, label: 'begin()' }, { index: 3, label: 'end()' }] }], '`end()` is one past the last element. It marks where to stop and must never be read.'),
        code('iterators.cpp', String.raw`#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> v{30, 10, 20};

    for (auto it = v.begin(); it != v.end(); ++it) {
        std::cout << *it << ' ';
    }
    std::cout << '\n';

    auto found = std::find(v.begin(), v.end(), 10);
    if (found != v.end()) {
        std::cout << "index " << found - v.begin() << '\n';
    }
}`, [['v.begin()', 'A range for loop does exactly this behind the scenes.'], ['std::find', 'Returns an iterator to the first match, or `end()`.'], ['found - v.begin()', 'The distance is the index.']], '30 10 20 \nindex 1'),
        table('Kinds of iterator', ['Kind', 'Can do', 'Example container'], [
          ['Forward', 'Move forward', '`forward_list`, `unordered_map`'],
          ['Bidirectional', 'Forward and back', '`list`, `set`, `map`'],
          ['Random access', 'Jump any distance in `O(1)`', '`deque`'],
          ['Contiguous', 'Random access over one block of memory', '`vector`, `array`, `string`'],
        ]),
        p("This explains a classic error: `std::sort` needs random access, so it will not accept a `std::list`. A list has its own `sort()` member."),
        h('Sorting'),
        code('sort.cpp', String.raw`#include <algorithm>
#include <functional>
#include <iostream>
#include <string>
#include <vector>

struct Student {
    std::string name;
    int marks;
};

int main() {
    std::vector<Student> students{{"Ravi", 78}, {"Asha", 91}, {"Meena", 91}};

    std::ranges::sort(students, [](const Student& a, const Student& b) {
        if (a.marks != b.marks) return a.marks > b.marks;
        return a.name < b.name;
    });
    for (const auto& s : students) std::cout << s.name << ' ';
    std::cout << '\n';

    std::ranges::sort(students, std::less{}, &Student::name);
    for (const auto& s : students) std::cout << s.name << ' ';
    std::cout << '\n';
}`, [['std::ranges::sort', 'The C++20 form takes the whole container.'], ['return a.marks > b.marks', 'The comparator answers: should `a` come before `b`?'], ['return a.name < b.name', 'Tie break.'], ['&Student::name', 'A **projection**: sort by this member.']], 'Asha Meena Ravi \nAsha Meena Ravi '),
        note('warn', 'The comparator rule', "It must return `false` when the two are equal. Using `>=` or `<=` breaks the rule called **strict weak ordering** and can crash the sort."),
        h('Searching sorted data'),
        p("On sorted data, **binary search** halves the range each step: `O(log n)` instead of `O(n)`."),
        code('search.cpp', String.raw`#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> ids{3, 8, 8, 8, 12, 20};

    std::cout << std::ranges::binary_search(ids, 12) << '\n';
    auto low = std::ranges::lower_bound(ids, 8);
    auto high = std::ranges::upper_bound(ids, 8);
    std::cout << low - ids.begin() << ' ' << high - low << '\n';
}`, [['binary_search', 'Only answers yes or no.'], ['lower_bound', 'First element not less than 8.'], ['upper_bound', 'First element greater than 8.'], ['high - low', 'So this is the number of 8s.']], '1\n1 3'),
        cells('Where the bounds land', [{ label: 'index', cells: [0, 1, 2, 3, 4, 5] }, { label: 'ids', cells: [3, 8, 8, 8, 12, 20], highlight: [1, 2, 3], pointers: [{ index: 1, label: 'lower' }, { index: 4, label: 'upper' }] }]),
        h('Counting, summing and testing'),
        code('stats.cpp', String.raw`#include <algorithm>
#include <iostream>
#include <numeric>
#include <vector>

int main() {
    std::vector<int> marks{72, 35, 95, 60};
    int passMark = 40;

    auto passed = std::ranges::count_if(marks, [passMark](int m) { return m >= passMark; });
    long long total = std::accumulate(marks.begin(), marks.end(), 0LL);
    auto [low, high] = std::ranges::minmax(marks);
    bool anyTop = std::ranges::any_of(marks, [](int m) { return m > 90; });

    std::cout << passed << ' ' << total << ' ' << low << ' ' << high << ' ' << anyTop << '\n';
}`, [['count_if', 'Counts elements for which the lambda is true.'], ['0LL', 'The starting value decides the type of the sum. With `0` a large total would overflow an `int`.'], ['minmax', 'Both extremes at once. The range must not be empty.'], ['any_of', 'Also `all_of` and `none_of`.']], '3 262 35 95 1'),
        h('Making and reshaping data'),
        code('reshape.cpp', String.raw`#include <algorithm>
#include <iostream>
#include <iterator>
#include <numeric>
#include <string>
#include <vector>

void show(const std::vector<int>& v) {
    for (int x : v) std::cout << x << ' ';
    std::cout << '\n';
}

int main() {
    std::vector<int> days(5);
    std::iota(days.begin(), days.end(), 1);
    show(days);

    std::vector<int> squares;
    std::ranges::transform(days, std::back_inserter(squares), [](int d) { return d * d; });
    show(squares);

    std::vector<int> running(days.size());
    std::partial_sum(days.begin(), days.end(), running.begin());
    show(running);

    std::string letters = "abc";
    do {
        std::cout << letters << ' ';
    } while (std::ranges::next_permutation(letters).found);
    std::cout << '\n';
}`, [['std::iota', 'Fill with 1, 2, 3 and so on.'], ['std::back_inserter', 'An iterator that calls `push_back`. Writing to `squares.begin()` of an empty vector would be undefined behaviour.'], ['std::partial_sum', 'Running totals, also called prefix sums.'], ['next_permutation', 'The next ordering. Start sorted to get all of them.']], '1 2 3 4 5 \n1 4 9 16 25 \n1 3 6 10 15 \nabc acb bac bca cab cba '),
        cells('Prefix sums answer range questions at once', [{ label: 'days', cells: [1, 2, 3, 4, 5], highlight: [2, 3, 4] }, { label: 'running', cells: [1, 3, 6, 10, 15], highlight: [1, 4] }], 'The sum of indexes 2 to 4 is running[4] - running[1] = 15 - 3 = 12.'),
        h('Ranges and views: a pipeline'),
        p("C++20 **views** describe a transformation without building a new container. Chain them with `|`. Nothing happens until you loop over the result. This is called **lazy** evaluation."),
        code('views.cpp', String.raw`#include <iostream>
#include <ranges>
#include <vector>

int main() {
    std::vector<int> prices{120, 40, 300, 80, 500};

    auto offers = prices
        | std::views::filter([](int p) { return p >= 100; })
        | std::views::transform([](int p) { return p * 90 / 100; })
        | std::views::take(2);

    for (int offer : offers) std::cout << offer << ' ';
    std::cout << '\n';
}`, [['views::filter', 'Keep the items that pass the test.'], ['views::transform', 'Change each one.'], ['views::take(2)', 'Stop after two. The 500 is never even examined.']], '108 270 '),
        flow('One element at a time through the pipeline', [['prices', '120 40 300 80 500'], ['filter >= 100', '40 and 80 dropped'], ['transform', '10 percent off'], ['take 2', '108 270']]),
        p("In C++23 you can collect a view into a container with `std::ranges::to<std::vector>()`, if your compiler is recent enough."),
        h('Removing elements'),
        p("Erasing inside a loop over a vector is easy to get wrong, because erasing invalidates the iterator. C++20 does it in one line: `std::erase_if(v, predicate)`."),
        code('erase.cpp', String.raw`#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> v{5, -2, 5, -7, 1};

    std::erase_if(v, [](int x) { return x < 0; });
    std::ranges::sort(v);
    auto extras = std::ranges::unique(v);
    v.erase(extras.begin(), extras.end());

    for (int x : v) std::cout << x << ' ';
    std::cout << '\n';
}`, [['std::erase_if', 'Remove all negatives.'], ['ranges::unique', 'Only moves repeated neighbours to the back. It does not shrink the vector.'], ['v.erase', 'Cut off the leftovers.']], '1 5 '),
        h3('Walkthrough: unique then erase'),
        p("The two step removal surprises people, so follow the data in `erase.cpp`."),
        table('The vector at each step', ['Step', 'Contents', 'Size'], [
          ['start', '5 -2 5 -7 1', '5'],
          ['`erase_if` negatives', '5 5 1', '3'],
          ['`sort`', '1 5 5', '3'],
          ['`unique`', '1 5 then a leftover slot', '3'],
          ['`erase` the leftover', '1 5', '2'],
        ]),
        p("An algorithm only sees iterators. It can reorder and overwrite elements, but it has no way to shrink the container, which is why `unique` needs the container's own `erase` afterwards."),
        table('Algorithm cheat sheet', ['Task', 'Use', 'Cost'], [
          ['Sort', '`ranges::sort`', '`O(n log n)`'],
          ['Keep equal items in original order', '`ranges::stable_sort`', '`O(n log n)`'],
          ['First match', '`ranges::find`, `find_if`', '`O(n)`'],
          ['Search sorted data', '`lower_bound`, `binary_search`', '`O(log n)`'],
          ['The k-th smallest', '`ranges::nth_element`', '`O(n)` average'],
          ['Reverse', '`ranges::reverse`', '`O(n)`'],
          ['Largest', '`ranges::max_element`', '`O(n)`'],
        ]),
        table('Common mistakes', ['Symptom', 'Cause', 'Fix'], [
          ['Wrong search results', 'Binary search on unsorted data', 'Sort first, with the same comparator'],
          ['Crash after `find`', 'Used the result when it was `end()`', 'Compare with `end()`'],
          ['Crash while erasing in a loop', 'Invalidated iterator', '`std::erase_if`'],
        ]),
        tryit("From `{4, 9, 2, 9, 5}` print the numbers sorted from large to small without duplicates, and their sum. A correct result is `9 5 4 2` and `20`."),
        quiz('What does `std::find` return when the value is absent?', ['`nullptr`', '`-1`', 'The end iterator', 'It throws'], 2, 'It returns the `last` iterator it was given.'),
        quiz('Which is needed before `std::ranges::binary_search`?', ['The data is sorted', 'The data is unique', 'The container is a `set`', 'The size is even'], 0, 'Binary search assumes the range is ordered.'),
        qa(
          ['What is an iterator?', 'An object that identifies a position in a sequence and can move through it. It lets one algorithm work with many containers.'],
          ['What is a lambda capture?', 'The list in square brackets naming outer variables the lambda uses, by copy or by reference.'],
          ['Which algorithm does `std::sort` use?', 'The standard only requires `O(n log n)`. Common libraries use introsort, a mix of quicksort, heapsort and insertion sort, or a variant of it.'],
        ),
        keys('Iterators connect containers to algorithms, and `end()` is one past the last', 'Pass lambdas to say how to compare or select', 'Binary search needs sorted data', 'Views are lazy pipelines, and `std::erase_if` removes safely'),
      ],
    },
    {
      id: 'smart-pointers-move', title: 'Smart Pointers and Move Semantics', minutes: 15, part: 'Part 4 · The standard library',
      summary: 'Express ownership with unique_ptr and shared_ptr, and hand resources over without copying.',
      blocks: [
        h('The question is ownership'),
        p("The memory lecture showed that a raw `new` is easy to leak or delete twice. The root problem: a raw pointer does not say **who owns** the object, meaning who must destroy it. A **smart pointer** is an RAII object that holds a pointer and answers that question in its type."),
        analogy('Library books and a shared flat', "A `unique_ptr` is a house key with one copy: you can hand it over, not duplicate it. A `shared_ptr` is a shared flat where the last person to leave switches off the lights. A `weak_ptr` is someone who knows the address and checks whether anyone still lives there."),
        h('unique_ptr: one owner'),
        code('unique.cpp', String.raw`#include <iostream>
#include <memory>
#include <string>

struct Report {
    std::string title;
    Report(std::string t) : title(t) {}
    ~Report() { std::cout << "destroy " << title << '\n'; }
};

std::unique_ptr<Report> makeReport() {
    return std::make_unique<Report>("sales");
}

int main() {
    std::unique_ptr<Report> mine = makeReport();
    std::cout << mine->title << '\n';

    std::unique_ptr<Report> yours = std::move(mine);
    std::cout << (mine == nullptr) << ' ' << yours->title << '\n';
}`, [['std::make_unique', 'Creates the object and its owner in one step. No `new` in sight.'], ['mine->title', 'Used like a normal pointer.'], ['std::move(mine)', 'Hands ownership over. Copying a `unique_ptr` does not compile.'], ['mine == nullptr', 'The old owner is now empty.']], 'sales\n1 sales\ndestroy sales'),
        graph('Before and after the move', [['a', 'mine', 15, 25], ['b', 'yours', 15, 75], ['o', 'Report sales', 78, 50]], [['a', 'o', 'before'], ['b', 'o', 'after']], 'The object does not move or get copied. Only the owner changes.'),
        p("A `unique_ptr` costs the same as a raw pointer. Make it your default whenever you need a heap object. To let a function merely **use** the object, pass `*ptr` as a reference. Pass the `unique_ptr` itself only to transfer ownership."),
        h('shared_ptr: several owners'),
        p("A `shared_ptr` keeps a **reference count**: how many owners exist. Copying adds one, destroying removes one. When it reaches zero, the object is deleted."),
        code('shared.cpp', String.raw`#include <iostream>
#include <memory>

int main() {
    auto config = std::make_shared<int>(5);
    std::cout << config.use_count() << '\n';
    {
        auto copy = config;
        std::cout << config.use_count() << ' ' << *copy << '\n';
    }
    std::cout << config.use_count() << '\n';

    std::weak_ptr<int> watcher = config;
    if (auto locked = watcher.lock()) {
        std::cout << "alive " << *locked << '\n';
    }
    config.reset();
    std::cout << watcher.expired() << '\n';
}`, [['make_shared', 'One allocation for both the object and the count.'], ['auto copy = config', 'The count becomes 2.'], ['std::weak_ptr', 'Observes without owning, so it does not raise the count.'], ['watcher.lock()', 'Gives a `shared_ptr` if the object still exists, otherwise an empty one.'], ['config.reset()', 'Give up ownership. The count reaches 0 and the `int` is deleted.']], '1\n2 5\n1\nalive 5\n1'),
        table('Follow the count', ['Line', 'Owners', 'Count'], [
          ['`make_shared`', 'config', '1'], ['`auto copy = config`', 'config, copy', '2'], ['end of inner block', 'config', '1'], ['`weak_ptr` created', 'config', '1'], ['`config.reset()`', 'none', '0, object deleted'],
        ]),
        h3('The cycle trap'),
        p("If two objects hold a `shared_ptr` to each other, each keeps the other's count at 1 for ever. Neither is destroyed. Make one direction, usually child to parent, a `weak_ptr`."),
        graph('A reference cycle', [['p', 'Parent', 20, 50], ['c', 'Child', 80, 50]], [['p', 'c', 'shared_ptr'], ['c', 'p', 'make this weak_ptr']]),
        table('Choosing a pointer', ['Type', 'Meaning', 'Use when'], [
          ['`unique_ptr<T>`', 'Sole owner', 'The default'],
          ['`shared_ptr<T>`', 'Shared ownership', 'Lifetime truly has several holders'],
          ['`weak_ptr<T>`', 'Observer of a shared object', 'Caches, back links, breaking cycles'],
          ['`T*` or `T&`', 'Borrow only, never delete', 'Function parameters'],
        ]),
        h('Smart pointers in function signatures'),
        code('ownership.cpp', String.raw`#include <iostream>
#include <memory>
#include <string>
#include <utility>
#include <vector>

struct Task {
    std::string title;
};

void print(const Task& task) { std::cout << task.title << '\n'; }

class Board {
public:
    void adopt(std::unique_ptr<Task> task) { tasks_.push_back(std::move(task)); }
    std::size_t size() const { return tasks_.size(); }
    const Task& first() const { return *tasks_.front(); }

private:
    std::vector<std::unique_ptr<Task>> tasks_;
};

int main() {
    auto task = std::make_unique<Task>("write tests");
    print(*task);

    Board board;
    board.adopt(std::move(task));
    std::cout << board.size() << ' ' << (task == nullptr) << '\n';
    print(board.first());
}`, [['void print(const Task& task)', 'Only looks, so it takes the object and does not care who owns it.'], ['void adopt(std::unique_ptr<Task>', 'Taking the pointer by value says: I am the owner now.'], ['std::move(task)', 'The caller has to give it up visibly.']], 'write tests\n1 1\nwrite tests'),
        table('What a parameter promises', ['Parameter', 'Message to the caller'], [
          ['`const T&`', 'I only read it'],
          ['`T&`', 'I may change it'],
          ['`std::unique_ptr<T>`', 'I take ownership'],
          ['`std::shared_ptr<T>`', 'I keep a share of it'],
        ]),
        note('info', 'Resources that are not from new', "A `unique_ptr` can call any cleanup function, called a **custom deleter**. For a C style file handle: `auto closer = [](FILE* f) { std::fclose(f); };` and then `std::unique_ptr<FILE, decltype(closer)> file(std::fopen(\"a.txt\", \"r\"), closer);`. Check that it is not null before using it."),
        h('Move semantics: steal instead of copy'),
        p("Copying a vector of a million items means allocating and copying a million items. If the original is about to be thrown away, that is waste. A **move** takes over the internal pointer and leaves the source empty."),
        code('move.cpp', String.raw`#include <iostream>
#include <string>
#include <utility>
#include <vector>

int main() {
    std::vector<int> source(1'000'000, 7);

    std::vector<int> copy = source;
    std::vector<int> taken = std::move(source);

    std::cout << copy.size() << ' ' << taken.size() << ' ' << source.size() << '\n';

    std::string name = "a long enough customer name here";
    std::vector<std::string> names;
    names.push_back(std::move(name));
    std::cout << names[0] << '\n';
}`, [['copy = source', 'Copies every element.'], ['taken = std::move(source)', 'Takes the memory block. No element is copied.'], ['push_back(std::move(name))', 'The string moves into the vector.']], '1000000 1000000 0\na long enough customer name here'),
        cells('What a move does to the vector headers', [{ label: 'before', cells: ['source: pointer, size 1000000', 'taken: not created'] }, { label: 'after', cells: ['source: null, size 0', 'taken: same pointer, size 1000000'], highlight: [1] }]),
        note('warn', 'After a move', "A moved from object is still valid and can be destroyed or assigned to, but do not rely on its value. (`unique_ptr` is a special case: it is guaranteed to be null.)"),
        p("`std::move` moves nothing by itself. It is a cast that says: you may take from this. The actual work is done by the **move constructor** or move assignment that receives it."),
        h('lvalues, rvalues and your own move constructor'),
        p("An **lvalue** has a name and stays around (`x`). An **rvalue** is a temporary (`x + 1`, a function result). The parameter type `T&&` binds to rvalues, so a class can offer a cheaper version for them."),
        code('own-move.cpp', String.raw`#include <iostream>
#include <utility>

class Buffer {
public:
    explicit Buffer(std::size_t n) : size_(n), data_(new int[n]{}) {}
    ~Buffer() { delete[] data_; }

    Buffer(const Buffer&) = delete;
    Buffer& operator=(const Buffer&) = delete;

    Buffer(Buffer&& other) noexcept
        : size_(std::exchange(other.size_, 0)),
          data_(std::exchange(other.data_, nullptr)) {}

    Buffer& operator=(Buffer&& other) noexcept {
        if (this != &other) {
            delete[] data_;
            size_ = std::exchange(other.size_, 0);
            data_ = std::exchange(other.data_, nullptr);
        }
        return *this;
    }

    std::size_t size() const { return size_; }

private:
    std::size_t size_;
    int* data_;
};

int main() {
    Buffer a{100};
    Buffer b = std::move(a);
    std::cout << a.size() << ' ' << b.size() << '\n';
}`, [['Buffer(Buffer&& other) noexcept', 'The move constructor.'], ['std::exchange', 'Take the old value and put a new one in its place, in one step.'], ['data_(std::exchange', 'The source must be left safe to destroy: `delete[] nullptr` does nothing.']], '0 100'),
        p("`noexcept` promises that no error is thrown. It matters: when a vector grows, it moves your objects only if the move is `noexcept`, otherwise it copies them to stay safe."),
        h3('push_back and emplace_back'),
        p("`push_back` takes a finished object and copies or moves it in. `emplace_back` takes the **constructor arguments** and builds the object directly inside the vector. For templates that must pass arguments on unchanged, C++ has `T&&` with `std::forward`, called **perfect forwarding**. That is what `emplace_back` and `make_unique` use inside."),
        table('Common mistakes', ['Mistake', 'Result', 'Fix'], [
          ['`std::shared_ptr<T> a(raw); std::shared_ptr<T> b(raw);`', 'Two counts, double delete', 'Create once with `make_shared`, then copy'],
          ['`return std::move(local);`', 'Can prevent the compiler eliding the copy', '`return local;`'],
          ['`std::move` on a `const` object', 'It silently copies', 'Do not make it `const` if you will move it'],
          ['`shared_ptr` everywhere', 'Unclear lifetimes, extra cost', 'Start with `unique_ptr`'],
        ]),
        h3('Where this shows up at work'),
        p("A scene in a game owns its objects through `unique_ptr`. A cache and a running request may both need the same loaded image, so it is a `shared_ptr`. A list of listeners holds `weak_ptr`, so that registering for events does not keep a closed window alive. In code review, a bare `new` or `delete` is now something people ask about."),
        tryit("Make a `std::vector<std::unique_ptr<std::string>>`, create a string pointer and move it in. A correct result: the original pointer is null and the vector's element still prints the text."),
        quiz('Which line compiles for `std::unique_ptr<int> a;`?', ['`auto b = a;`', '`auto b = std::move(a);`', '`std::unique_ptr<int> b(a);`', '`a = a;`'], 1, '`unique_ptr` cannot be copied, only moved.'),
        quiz('What does `std::move(x)` do by itself?', ['Moves the bytes', 'Deletes x', 'Casts x so that it may be moved from', 'Copies x'], 2, 'It is only a cast to an rvalue reference.'),
        qa(
          ['`unique_ptr` versus `shared_ptr`?', '`unique_ptr` has one owner, is movable but not copyable, and has no extra cost. `shared_ptr` counts owners with an atomic counter and deletes when the count reaches zero.'],
          ['What problem does `weak_ptr` solve?', 'It observes a shared object without owning it, which breaks reference cycles and lets you check whether the object still exists.'],
          ['What are move semantics?', 'Transferring the resources of an object that no longer needs them, instead of duplicating them, using rvalue references, move constructors and move assignment.'],
        ),
        keys('A smart pointer states ownership and frees automatically', 'Default to `unique_ptr`, use `shared_ptr` only for real sharing', 'Break cycles with `weak_ptr`', 'A move hands resources over, and `std::move` only permits it'),
      ],
    },
    {
      id: 'exceptions-and-files', title: 'Exceptions and Files', minutes: 15, part: 'Part 4 · The standard library',
      summary: 'Report and handle failures cleanly, and read and write data on disk.',
      blocks: [
        h('Things go wrong'),
        p("A file is missing, the text is not a number, the network drops. A program needs a way to say \"I could not do that\" from deep inside, to a place that knows what to do. In C++ the main tool is the **exception**."),
        analogy('A fire alarm', "The person who sees smoke does not decide what the whole building does. They raise the alarm. It travels up until it reaches someone whose job is to respond."),
        h('throw, try and catch'),
        code('exceptions.cpp', String.raw`#include <iostream>
#include <stdexcept>
#include <string>

int parseQuantity(const std::string& text) {
    int value = std::stoi(text);
    if (value <= 0) {
        throw std::invalid_argument("quantity must be positive");
    }
    return value;
}

int main() {
    for (std::string text : {"4", "-1", "many"}) {
        try {
            int quantity = parseQuantity(text);
            std::cout << "ok " << quantity << '\n';
        } catch (const std::invalid_argument& e) {
            std::cout << "bad input: " << text << '\n';
        } catch (const std::exception& e) {
            std::cout << "other: " << e.what() << '\n';
        }
    }
}`, [['std::stoi', 'Converts text to `int`. It throws `std::invalid_argument` when there is no number.'], ['throw std::invalid_argument', 'Leave the function at once with a description of the problem.'], ['catch (const std::invalid_argument&', 'Catch by **const reference**. The most specific handler comes first.'], ['catch (const std::exception&', 'The base of the standard exceptions: a fallback.']], 'ok 4\nbad input: -1\nbad input: many'),
        note('info', 'Why the extra variable', "Writing `std::cout << \"ok \" << parseQuantity(text)` would print `ok ` first and only then call the function, because `<<` works from left to right. A throw would leave a stray `ok ` on the screen."),
        h3('Stack unwinding'),
        p("When something is thrown, C++ leaves functions one after another until it finds a matching `catch`. On the way, every local object is destroyed. This is **stack unwinding**, and it is why RAII works."),
        flow('From throw to catch', [['throw', 'in parseQuantity'], ['destroy locals', 'that function'], ['go up', 'to the caller'], ['matching catch', 'handle it'], ['none found', 'program ends']]),
        tree('Part of the standard exception family', node('std::exception', 'what()', node('std::logic_error', 'a bug in the program', node('invalid_argument'), node('out_of_range')), node('std::runtime_error', 'problems found while running', node('overflow_error'), node('system_error')), node('std::bad_alloc', 'out of memory'))),
        h('Your own exception type'),
        code('custom.cpp', String.raw`#include <iostream>
#include <stdexcept>
#include <string>

class InsufficientFunds : public std::runtime_error {
public:
    explicit InsufficientFunds(int shortBy)
        : std::runtime_error("short by " + std::to_string(shortBy)), shortBy_(shortBy) {}
    int shortBy() const { return shortBy_; }

private:
    int shortBy_;
};

void pay(int balance, int price) {
    if (price > balance) {
        throw InsufficientFunds(price - balance);
    }
}

int main() {
    try {
        pay(100, 150);
    } catch (const InsufficientFunds& e) {
        std::cout << e.what() << " | add " << e.shortBy() << '\n';
    }
}`, [['public std::runtime_error', 'Derive from a standard type so that general handlers also catch it.'], ['int shortBy()', 'Carry data the handler can act on.']], 'short by 50 | add 50'),
        table('Rules of good error handling', ['Do', 'Do not'], [
          ['Throw objects derived from `std::exception`', 'Throw an `int` or a string literal'],
          ['Catch by `const` reference', 'Catch by value, which can slice'],
          ['Catch where you can do something about it', 'Wrap every line in `try`'],
          ['Let destructors clean up', 'Let an exception escape a destructor'],
        ]),
        p("`noexcept` on a function promises that no exception leaves it. If one tries to, the program is terminated. Rethrow the current exception inside a `catch` with a plain `throw;`."),
        h('Exception safety: all or nothing'),
        p("If an operation fails halfway, what state is left behind? A common technique for the **strong guarantee** is: do the risky work on a copy, then swap it in with an operation that cannot fail."),
        code('all-or-nothing.cpp', String.raw`#include <iostream>
#include <stdexcept>
#include <vector>

void addAll(std::vector<int>& stock, const std::vector<int>& delivery) {
    std::vector<int> updated = stock;
    for (int qty : delivery) {
        if (qty < 0) {
            throw std::invalid_argument("negative quantity");
        }
        updated.push_back(qty);
    }
    stock.swap(updated);
}

int main() {
    std::vector<int> stock{5};
    try {
        addAll(stock, {3, -1, 4});
    } catch (const std::exception& e) {
        std::cout << e.what() << '\n';
    }
    std::cout << "size is still " << stock.size() << '\n';
}`, [['updated = stock', 'Work on a copy.'], ['throw std::invalid_argument', 'Fails after the 3 was already added to the copy.'], ['stock.swap(updated)', 'Reached only on success, and cannot throw.']], 'negative quantity\nsize is still 1'),
        compare(
          { title: 'Change in place', tone: 'bad', items: ['Push straight into `stock`', 'A failure leaves half the delivery recorded'] },
          { title: 'Copy then swap', tone: 'good', items: ['Build the result aside', 'A failure leaves `stock` exactly as before'] },
        ),
        h('When failure is normal: optional and expected'),
        p("A search that finds nothing is not exceptional. `std::optional<T>` (C++17) holds a value or nothing. `std::expected<T, E>` (C++23) holds a value or an error."),
        code('expected.cpp', String.raw`#include <expected>
#include <iostream>
#include <string>

std::expected<int, std::string> divide(int a, int b) {
    if (b == 0) {
        return std::unexpected("division by zero");
    }
    return a / b;
}

int main() {
    for (int b : {4, 0}) {
        auto result = divide(20, b);
        if (result) {
            std::cout << *result << '\n';
        } else {
            std::cout << result.error() << '\n';
        }
    }
}`, [['std::expected<int, std::string>', 'The return type says that this can fail, and how.'], ['std::unexpected', 'Builds the error case.'], ['if (result)', 'True when it holds a value.']], '5\ndivision by zero'),
        table('Which tool?', ['Situation', 'Use'], [
          ['Rare failure that the caller usually cannot fix on the spot', 'Exception'],
          ['Absence is a normal answer', '`std::optional`'],
          ['Failure is common and the reason matters', '`std::expected`'],
          ['A programmer mistake that must never happen', '`assert`'],
        ]),
        h('Writing and reading files'),
        p("A file is another stream. `std::ofstream` writes, `std::ifstream` reads, and `<<`, `>>` and `getline` work just as they did with the keyboard. The file closes by itself when the object is destroyed."),
        code('files.cpp', String.raw`#include <fstream>
#include <iostream>
#include <string>

int main() {
    {
        std::ofstream out("stock.txt");
        if (!out) {
            std::cerr << "cannot write\n";
            return 1;
        }
        out << "pen 10\nbook 4\n";
    }

    std::ofstream("stock.txt", std::ios::app) << "bag 2\n";

    std::ifstream in("stock.txt");
    std::string item;
    int count = 0;
    int total = 0;
    while (in >> item >> count) {
        std::cout << item << '=' << count << ' ';
        total += count;
    }
    std::cout << "| total " << total << '\n';
}`, [['std::ofstream out', 'Creates the file, or **erases** it if it exists.'], ['if (!out)', 'Always check that opening worked.'], ['std::ios::app', 'Append mode: add to the end.'], ['while (in >> item >> count)', 'Read until the end or the first bad record.']], 'pen=10 book=4 bag=2 | total 16'),
        seq('A file from start to end', ['Program', 'Stream object', 'Disk'], [[0, 1, 'construct with name'], [1, 2, 'open'], [0, 1, '<< data'], [1, 2, 'write buffered data'], [0, 1, 'leaves scope'], [1, 2, 'flush and close']]),
        table('Open modes', ['Mode', 'Effect'], [
          ['`std::ios::in`', 'Read'], ['`std::ios::out`', 'Write, truncating by default'], ['`std::ios::app`', 'Always write at the end'], ['`std::ios::binary`', 'No newline translation, for raw bytes'],
        ]),
        h('A realistic loader: line by line'),
        code('csv.cpp: skip bad lines', String.raw`#include <iostream>
#include <sstream>
#include <string>

int main() {
    std::istringstream file("pen,10\nbook,x\nbag,2\n");
    std::string line;
    int lineNo = 0;
    int total = 0;

    while (std::getline(file, line)) {
        ++lineNo;
        std::istringstream row(line);
        std::string name, qtyText;
        std::getline(row, name, ',');
        std::getline(row, qtyText);
        try {
            total += std::stoi(qtyText);
        } catch (const std::exception&) {
            std::cerr << "line " << lineNo << " ignored\n";
            std::cout << "skipped " << name << '\n';
        }
    }
    std::cout << "total " << total << '\n';
}`, [['std::istringstream file', 'A stream over a string. It stands in for a real file, so the example runs anywhere.'], ["std::getline(row, name, ',')", 'Read up to the comma.'], ['std::cerr', 'Diagnostics go to the error stream.']], 'skipped book\ntotal 12'),
        p("The `std::filesystem` library (C++17) covers the rest: `exists(path)`, `create_directories`, `file_size`, and looping over a folder with `directory_iterator`."),
        h3('Walkthrough: the loader above'),
        table('Line by line', ['Line', '`name`', '`qtyText`', 'What happens', '`total`'], [
          ['1', '`pen`', '`10`', 'converted', '10'],
          ['2', '`book`', '`x`', '`stoi` throws, line skipped', '10'],
          ['3', '`bag`', '`2`', 'converted', '12'],
        ]),
        p("The `try` sits **inside** the loop, so one bad line costs only that line. Had it wrapped the whole loop, the first bad line would have ended the loading. Where you put the handler decides how much work a failure throws away."),
        table('Common problems', ['Symptom', 'Cause', 'Fix'], [
          ['File reads as empty', 'Wrong working folder or name', 'Check `if (!in)` and print the path'],
          ['Old content disappeared', 'Opened with the default write mode', 'Use `std::ios::app`'],
          ['Last line handled twice', '`while (!in.eof())`', 'Put the read in the condition'],
          ['Program ends with `terminate called`', 'An exception nobody caught', 'Add a handler in `main`'],
        ]),
        hand("An empty `catch` block is the worst line in a code base. The error happened, and you chose never to hear about it."),
        tryit("Write the numbers 1 to 5 to a file, one per line, then read them back and print the sum. A correct result is `15`. Then change the file name in the reading part and make sure your program says that it cannot open it."),
        quiz('What happens to local objects while an exception travels up?', ['They leak', 'Their destructors run', 'They are copied', 'Nothing happens until the program ends'], 1, 'Stack unwinding destroys them, provided a matching handler exists.'),
        quiz('Why catch by `const` reference?', ['It is faster to type', 'It avoids copying and slicing', 'It is required by the compiler', 'It rethrows automatically'], 1, 'Catching a base class by value would cut off the derived part.'),
        qa(
          ['What is exception safety?', 'The guarantee a function gives when it fails. Basic: no leaks and objects stay valid. Strong: the operation has no effect. Nothrow: it never fails. RAII is the main tool.'],
          ['Why should destructors not throw?', 'If a destructor throws during unwinding there would be two active exceptions, and the program is terminated. Destructors are `noexcept` by default.'],
          ['How are files closed in C++?', 'File streams are RAII objects, so their destructors close the file. You may call `close()` to do it earlier or to check for a failure.'],
        ),
        keys('Throw standard derived types and catch by `const` reference', 'Unwinding runs destructors, so RAII keeps you safe', 'Use `optional` or `expected` for ordinary failures', 'Check that a file opened, and read inside the loop condition'),
      ],
    },
    {
      id: 'competitive-programming-dsa', title: 'Competitive Programming and DSA in C++', minutes: 16, part: 'Part 5 · Interview ready',
      summary: 'Read limits, pick the right structure, and write the core patterns quickly and correctly.',
      blocks: [
        h('What a coding round looks like'),
        p("You get a problem statement, the format of the input, the format of the output and the **limits**, such as `n` up to 200,000. A judge runs your program on hidden tests and compares the output exactly. It must be correct, and it must finish in time, often 1 or 2 seconds."),
        p("**DSA** means data structures and algorithms: ways of arranging data and the step by step methods that work on it. C++ is popular here because it is fast and the STL provides most structures ready made."),
        analogy('Choosing a vehicle', "For 200 metres you walk, for 2,000 kilometres you fly. The limits tell you the distance, and the distance tells you which method will arrive in time."),
        flow('A calm routine for any problem', [['Read limits', 'how big is n?'], ['Brute force', 'say it first'], ['Find waste', 'repeated work'], ['Better idea', 'structure or pattern'], ['Test edges', 'empty, one, huge']]),
        h('Let the limits choose the algorithm'),
        p("A rough guide: a computer does about 100 million simple steps per second. Put `n` into the complexity and see if it fits."),
        table('Limits to complexity', ['Largest n', 'Complexity that fits', 'Typical technique'], [
          ['about 10 or 12', '`O(n!)`', 'Try all orders'],
          ['about 20 to 25', '`O(2^n)`', 'Try all subsets'],
          ['about 500', '`O(n^3)`', 'Three nested loops, some DP'],
          ['about 5,000', '`O(n^2)`', 'All pairs'],
          ['about 200,000 to 1,000,000', '`O(n log n)`', 'Sorting, heaps, binary search'],
          ['10 million and more', '`O(n)` or `O(log n)`', 'One pass, or maths'],
        ]),
        h('The template and fast input'),
        code('template.cpp', String.raw`#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);

    int n = 0;
    std::cin >> n;
    std::vector<long long> a(n);
    for (auto& x : a) std::cin >> x;

    std::ranges::sort(a);
    for (auto x : a) std::cout << x << ' ';
    std::cout << '\n';
}`, [['sync_with_stdio(false)', 'Stops C++ streams coordinating with C output. Much faster. Do not mix with `printf` afterwards.'], ['std::cin.tie(nullptr)', 'Do not flush the output before every read.'], ['std::vector<long long> a(n)', 'Size it from the input.']], '1 3 5 8 9 '),
        p("The output above is for the input `5` followed by `8 3 9 1 5`. You will see `#include <bits/stdc++.h>` in many solutions: a GCC header that includes everything. It is handy in contests, is not standard C++, and has no place in a project or most interviews."),
        h('Pattern 1: hash map lookup'),
        p("Two sum: find two positions whose values add up to a target. Brute force tries every pair, `O(n^2)`. Better: while walking once, remember each value, and ask whether the missing partner was already seen."),
        code('two-sum.cpp', String.raw`#include <iostream>
#include <unordered_map>
#include <utility>
#include <vector>

std::pair<int, int> twoSum(const std::vector<int>& a, int target) {
    std::unordered_map<int, int> seenAt;
    for (int i = 0; i < static_cast<int>(a.size()); ++i) {
        if (auto it = seenAt.find(target - a[i]); it != seenAt.end()) {
            return {it->second, i};
        }
        seenAt[a[i]] = i;
    }
    return {-1, -1};
}

int main() {
    auto [i, j] = twoSum({2, 11, 7, 15}, 9);
    std::cout << i << ' ' << j << '\n';
}`, [['target - a[i]', 'The partner we need.'], ['it->second', 'The index where it was seen.'], ['seenAt[a[i]] = i', 'Store after checking, so an element does not pair with itself.']], '0 2'),
        table('Trace for target 9', ['`i`', '`a[i]`', 'Need', 'Seen before?', 'Map after'], [
          ['0', '2', '7', 'no', '{2:0}'], ['1', '11', '-2', 'no', '{2:0, 11:1}'], ['2', '7', '2', 'yes, at 0', 'return (0, 2)'],
        ]),
        h('Pattern 2: sliding window'),
        p("Longest run of characters with no repeat. Keep a window `[left, right]`. Grow it on the right, and when a character repeats, jump `left` past its earlier position."),
        code('window.cpp', String.raw`#include <algorithm>
#include <array>
#include <iostream>
#include <string>

int longestUnique(const std::string& s) {
    std::array<int, 256> last;
    last.fill(-1);
    int left = 0;
    int best = 0;
    for (int right = 0; right < static_cast<int>(s.size()); ++right) {
        auto c = static_cast<unsigned char>(s[right]);
        left = std::max(left, last[c] + 1);
        last[c] = right;
        best = std::max(best, right - left + 1);
    }
    return best;
}

int main() {
    std::cout << longestUnique("abcabcbb") << ' ' << longestUnique("pwwkew") << '\n';
}`, [['last.fill(-1)', 'Where each character was last seen.'], ['left = std::max', '`left` only moves forward.'], ['right - left + 1', 'Current window length.']], '3 3'),
        cells('Window on abcabc', [{ label: 'right = 2', cells: ['a', 'b', 'c', 'a', 'b', 'c'], highlight: [0, 1, 2], pointers: [{ index: 0, label: 'left' }, { index: 2, label: 'right' }] }, { label: 'right = 3', cells: ['a', 'b', 'c', 'a', 'b', 'c'], highlight: [1, 2, 3], pointers: [{ index: 1, label: 'left' }, { index: 3, label: 'right' }] }]),
        h('Pattern 3: binary search on the answer'),
        p("When you can test \"is `x` enough?\" and every bigger `x` is also enough, search over `x` itself. Example: the smallest daily capacity that ships all parcels, in order, within `d` days."),
        code('capacity.cpp', String.raw`#include <algorithm>
#include <iostream>
#include <numeric>
#include <vector>

bool fits(const std::vector<int>& w, int capacity, int days) {
    int used = 1;
    int load = 0;
    for (int x : w) {
        if (load + x > capacity) {
            ++used;
            load = 0;
        }
        load += x;
    }
    return used <= days;
}

int main() {
    std::vector<int> w{3, 2, 2, 4, 1, 4};
    int low = std::ranges::max(w);
    int high = std::accumulate(w.begin(), w.end(), 0);

    while (low < high) {
        int mid = low + (high - low) / 2;
        if (fits(w, mid, 3)) {
            high = mid;
        } else {
            low = mid + 1;
        }
    }
    std::cout << low << '\n';
}`, [['std::ranges::max(w)', 'Anything smaller cannot carry the heaviest parcel.'], ['low + (high - low) / 2', 'Avoids overflow of `low + high`.'], ['high = mid', '`mid` works, so keep it as a candidate.']], '6'),
        h('Pattern 4: graphs and BFS'),
        p("A **graph** is a set of points (nodes) joined by lines (edges). Store it as an **adjacency list**: for each node, the list of its neighbours. **Breadth first search** visits nodes level by level using a queue, and so finds the fewest edges from the start."),
        graph('The graph in the code', [['0', '0', 10, 50], ['1', '1', 38, 20], ['2', '2', 38, 80], ['3', '3', 66, 50], ['4', '4', 92, 50]], [['0', '1'], ['0', '2'], ['1', '3'], ['2', '3'], ['3', '4']], 'The edges work both ways in the code.'),
        code('bfs.cpp', String.raw`#include <iostream>
#include <queue>
#include <utility>
#include <vector>

int main() {
    int n = 5;
    std::vector<std::vector<int>> adj(n);
    for (auto [u, v] : {std::pair{0, 1}, {0, 2}, {1, 3}, {2, 3}, {3, 4}}) {
        adj[u].push_back(v);
        adj[v].push_back(u);
    }

    std::vector<int> dist(n, -1);
    std::queue<int> q;
    dist[0] = 0;
    q.push(0);

    while (!q.empty()) {
        int node = q.front();
        q.pop();
        for (int next : adj[node]) {
            if (dist[next] == -1) {
                dist[next] = dist[node] + 1;
                q.push(next);
            }
        }
    }
    for (int d : dist) std::cout << d << ' ';
    std::cout << '\n';
}`, [['adj(n)', 'One neighbour list per node.'], ['dist(n, -1)', '-1 means not visited.'], ['dist[next] = dist[node] + 1', 'Mark when pushing, so each node enters the queue once.']], '0 1 1 2 3 '),
        h('Pattern 5: dynamic programming'),
        p("**Dynamic programming** (DP) solves a problem from the answers to smaller versions of it, and stores them so that nothing is computed twice. Example: the fewest coins that make an amount."),
        code('coins.cpp', String.raw`#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> coins{1, 3, 4};
    int amount = 6;
    std::vector<int> best(amount + 1, amount + 1);
    best[0] = 0;

    for (int a = 1; a <= amount; ++a) {
        for (int c : coins) {
            if (c <= a) {
                best[a] = std::min(best[a], best[a - c] + 1);
            }
        }
    }
    std::cout << (best[amount] > amount ? -1 : best[amount]) << '\n';
}`, [['amount + 1, amount + 1', 'A value that means: not possible yet.'], ['best[a - c] + 1', 'Use one coin `c`, plus the best way to make the rest.']], '2'),
        cells('The table being filled', [{ label: 'amount', cells: [0, 1, 2, 3, 4, 5, 6] }, { label: 'coins', cells: [0, 1, 2, 1, 1, 2, 2], highlight: [6] }], 'A greedy choice of 4 first would use 3 coins. DP finds 3 + 3.'),
        table('Structure for each need', ['The problem says', 'Reach for'], [
          ['Seen before, pair, frequency', '`unordered_map`, `unordered_set`'],
          ['Contiguous subarray or substring', 'Sliding window, prefix sums'],
          ['Sorted, or smallest value that works', 'Binary search'],
          ['Top k, repeatedly the smallest', '`priority_queue`'],
          ['Matching brackets, next greater', '`stack`'],
          ['Shortest path with equal steps', 'BFS with `queue`'],
          ['Count the ways, minimum cost with choices', 'DP'],
        ]),
        table('Why the answer is rejected', ['Verdict', 'Likely cause', 'Fix'], [
          ['Wrong answer', 'Overflow, or an edge case', '`long long`, test n = 1'],
          ['Time limit exceeded', 'Complexity too high, `endl`, copies in parameters', 'Check the table of limits, pass by reference'],
          ['Runtime error', 'Index out of range, empty `top()`, very deep recursion', 'Check bounds, use your own stack'],
          ['Memory limit exceeded', 'Huge 2D table', 'Keep only the last row'],
        ]),
        hand("In an interview, say the brute force and its cost before anything clever. It shows you understand the problem, and gives you something to improve."),
        tryit("Given a string of brackets, print `yes` if every one is closed in the right order, using a `std::stack<char>`. `([]{})` gives `yes`, `(]` gives `no`, and `((` gives `no`."),
        quiz('n is up to 200,000. Which approach is realistic in 1 second?', ['`O(n^2)`', '`O(n log n)`', '`O(2^n)`', '`O(n^3)`'], 1, '`n^2` is 40 billion steps. `n log n` is about 3.6 million.'),
        quiz('Which structure does breadth first search use?', ['Stack', 'Queue', 'Set only', 'Priority queue'], 1, 'First in, first out visits nodes level by level.'),
        qa(
          ['Why can `unordered_map` be slow in contests?', 'Many keys can land in one bucket, giving `O(n)` per operation, and some tests are designed to cause it. `std::map` guarantees `O(log n)`.'],
          ['How do you avoid overflow in `a * b % m`?', 'Use `long long` for the multiplication, reducing each factor modulo `m` first. For factors near 64 bits a wider type is needed.'],
          ['BFS or DFS?', 'BFS finds shortest paths when all edges cost the same. DFS is natural for exploring everything, cycles and backtracking.'],
        ),
        keys('Limits tell you the complexity you can afford', 'Turn off stream syncing for large input', 'Learn the patterns: hashing, window, binary search, BFS, DP', 'Watch overflow, bounds and empty containers'),
      ],
    },
    {
      id: 'interview-round', title: 'The C++ Interview Round', minutes: 15, part: 'Part 5 · Interview ready',
      summary: 'Predict output, spot bugs, and answer the questions C++ interviewers ask most.',
      blocks: [
        h('What is usually tested'),
        p("A C++ interview commonly mixes four things: a coding problem, language questions, \"what does this print\" or \"find the bug\", and a small class design. Rounds differ between companies, so read the job description."),
        table('Topics and the lecture to revise', ['Area', 'Typical question', 'Revise'], [
          ['References and pointers', 'Differences, dangling', 'Functions, Pointers'],
          ['Memory', 'Stack and heap, leaks', 'Memory'],
          ['Object lifetime', 'RAII, rule of three or five', 'Constructors and RAII'],
          ['Polymorphism', 'vtable, virtual destructor, slicing', 'Inheritance'],
          ['STL', 'map and unordered_map, invalidation', 'Containers'],
          ['Modern C++', 'Smart pointers, move', 'Smart pointers'],
        ]),
        analogy('A driving test', "The examiner does not want a speech about engines. They want to see you check the mirror before turning. Show habits: check for empty input, pass by `const` reference, say who owns the memory."),
        h('How to answer a question'),
        flow('A good answer shape', [['One line', 'the definition'], ['Why', 'the problem it solves'], ['Example', 'a few lines'], ['Trade off', 'when not to use it']]),
        compare(
          { title: 'Weak: what is a virtual function?', tone: 'bad', items: ['"It is a function with the virtual keyword."'] },
          { title: 'Strong', tone: 'good', items: ['"It lets a call through a base pointer run the derived version, chosen at run time. For example `Shape::area`. It costs an indirect call, and the base needs a virtual destructor."'] },
        ),
        h('Predict the output'),
        p("Cover the output, work it out on paper, then check."),
        code('puzzle-copy.cpp', String.raw`#include <iostream>
#include <vector>

int main() {
    std::vector<int> a{1, 2};
    auto b = a;
    auto& c = a;
    b[0] = 10;
    c[1] = 20;

    for (auto x : a) x += 100;

    std::cout << a[0] << ' ' << a[1] << ' ' << b[0] << ' ' << b[1] << '\n';
}`, [['auto b = a', '`auto` alone makes a copy.'], ['auto& c = a', 'An alias.'], ['for (auto x : a)', 'Each `x` is a copy, so nothing changes.']], '1 20 10 2'),
        code('puzzle-order.cpp', String.raw`#include <iostream>

struct Base {
    Base() { std::cout << "B "; }
    virtual ~Base() { std::cout << "~B "; }
    virtual void who() const { std::cout << "base "; }
};

struct Derived : Base {
    Derived() { std::cout << "D "; }
    ~Derived() override { std::cout << "~D "; }
    void who() const override { std::cout << "derived "; }
};

int main() {
    Base* p = new Derived;
    p->who();
    delete p;
    std::cout << '\n';
}`, [['new Derived', 'Base is constructed first, then Derived.'], ['p->who()', 'Virtual, so the real type decides.'], ['delete p', 'Virtual destructor: Derived first, then Base.']], 'B D derived ~D ~B '),
        seq('The order in puzzle two', ['main', 'Base part', 'Derived part'], [[0, 1, 'construct: B'], [0, 2, 'construct: D'], [0, 2, 'who(): derived'], [0, 2, 'destroy: ~D'], [0, 1, 'destroy: ~B']]),
        h('Find the bug'),
        p("Each snippet compiles, or nearly does, and each has a classic fault."),
        { t: 'codetabs', tabs: [
          { label: 'Bug 1', lang: 'cpp', code: String.raw`const std::string& label(int id) {
    return "item " + std::to_string(id);
}   // returns a reference to a temporary` },
          { label: 'Bug 2', lang: 'cpp', code: String.raw`for (std::size_t i = v.size() - 1; i >= 0; --i) {
    std::cout << v[i];
}   // i is unsigned: i >= 0 is always true` },
          { label: 'Bug 3', lang: 'cpp', code: String.raw`for (auto it = v.begin(); it != v.end(); ++it) {
    if (*it == 0) v.erase(it);
}   // erase invalidates it` },
          { label: 'Bug 4', lang: 'cpp', code: String.raw`class Holder {
    int* data_ = new int[10];
public:
    ~Holder() { delete[] data_; }
};  // copying it deletes the array twice` },
        ] },
        table('The fixes', ['Bug', 'Fix'], [
          ['1', 'Return `std::string` by value'],
          ['2', 'Loop with `for (std::size_t i = v.size(); i-- > 0;)`, or use `std::views::reverse`'],
          ['3', '`std::erase(v, 0);`'],
          ['4', 'Use `std::vector<int>`, or write or delete the copy operations'],
        ]),
        h('The follow-up: threads'),
        p("Many C++ roles ask about concurrency. A **thread** is a separate line of execution inside your program, and all threads share its memory. When two threads touch the same variable and at least one writes, without coordination, that is a **data race**: undefined behaviour."),
        seq('Why two increments can give 1', ['Thread A', 'counter', 'Thread B'], [[0, 1, 'read 0'], [2, 1, 'read 0'], [0, 1, 'write 1'], [2, 1, 'write 1']], 'Both added one, yet the counter rose only once.'),
        code('threads.cpp', String.raw`#include <atomic>
#include <iostream>
#include <mutex>
#include <thread>

int main() {
    int total = 0;
    std::mutex guard;
    std::atomic<int> hits{0};

    auto work = [&] {
        for (int i = 0; i < 10000; ++i) {
            std::lock_guard<std::mutex> lock(guard);
            ++total;
            ++hits;
        }
    };

    std::thread a(work);
    std::thread b(work);
    a.join();
    b.join();

    std::cout << total << ' ' << hits << '\n';
}`, [['std::mutex guard', 'A lock that only one thread can hold at a time.'], ['std::atomic<int>', 'A number whose single operations are safe without a lock. It needs no mutex, it sits inside here only for the demo.'], ['std::lock_guard', 'RAII again: locks now, unlocks at the end of the block.'], ['a.join()', 'Wait for the thread. Destroying a thread that was not joined ends the program.']], '20000 20000'),
        shell('Build with threads', "g++ -std=c++23 -pthread threads.cpp -o threads", [['-pthread', 'Needed by GCC on many Linux systems.']]),
        table('Words they will use', ['Term', 'Meaning', 'Remedy or note'], [
          ['Data race', 'Unsynchronised access with a write', 'Mutex or atomic'],
          ['Deadlock', 'Two threads each wait for the lock the other holds', 'Lock in one order, or use `std::scoped_lock` for both'],
          ['`std::jthread`', 'C++20 thread that joins itself', 'Check that your library has it'],
          ['`std::async`', 'Run a task and get its result later through a future', 'Call `get()` for the value'],
        ]),
        h('Design a small class: an LRU cache'),
        p("A favourite task. An **LRU** (least recently used) cache holds a fixed number of entries, and when full it drops the one not touched for the longest time. `get` and `put` must both be `O(1)`."),
        p("A list keeps entries in order of use, newest first. A hash map points from each key to its place in the list. `splice` moves a list node to the front without copying it."),
        graph('The two structures together', [['m', 'unordered_map: key', 15, 50], ['a', 'newest', 45, 50], ['b', 'older', 68, 50], ['c', 'oldest: evicted', 92, 50]], [['a', 'b'], ['b', 'c'], ['m', 'a', 'finds nodes']]),
        code('lru.cpp', String.raw`#include <iostream>
#include <list>
#include <optional>
#include <unordered_map>
#include <utility>

class LruCache {
public:
    explicit LruCache(std::size_t capacity) : capacity_(capacity) {}

    std::optional<int> get(int key) {
        auto it = index_.find(key);
        if (it == index_.end()) return std::nullopt;
        order_.splice(order_.begin(), order_, it->second);
        return it->second->second;
    }

    void put(int key, int value) {
        if (get(key)) {
            order_.front().second = value;
            return;
        }
        if (capacity_ == 0) return;
        if (order_.size() == capacity_) {
            index_.erase(order_.back().first);
            order_.pop_back();
        }
        order_.emplace_front(key, value);
        index_[key] = order_.begin();
    }

private:
    std::size_t capacity_;
    std::list<std::pair<int, int>> order_;
    std::unordered_map<int, std::list<std::pair<int, int>>::iterator> index_;
};

int main() {
    LruCache cache{2};
    cache.put(1, 10);
    cache.put(2, 20);
    cache.get(1);
    cache.put(3, 30);

    std::cout << cache.get(1).value_or(-1) << ' '
              << cache.get(2).value_or(-1) << ' '
              << cache.get(3).value_or(-1) << '\n';
}`, [['order_.splice', 'Move the node to the front. Iterators stored in the map stay valid.'], ['std::nullopt', 'Not found.'], ['index_.erase(order_.back().first)', 'Remove the oldest from both structures. This is why the list stores the key.'], ['std::list<std::pair', 'One of the few jobs where `list` is the right choice.']], '10 -1 30'),
        table('Trace with capacity 2', ['Call', 'List, newest first', 'Note'], [
          ['`put(1,10)`', '1', ''], ['`put(2,20)`', '2, 1', ''], ['`get(1)`', '1, 2', '1 becomes newest'], ['`put(3,30)`', '3, 1', '2 evicted'],
        ]),
        h('A one week plan'),
        steps(['Days 1 and 2', 'Types, references, pointers, memory. Draw each on paper.'], ['Days 3 and 4', 'Classes, RAII, virtual, smart pointers, move. Write the `Buffer` class from memory.'], ['Days 5 and 6', 'Containers and algorithms. Solve problems for each pattern, aloud.'], ['Day 7', 'Mock interview with a friend. Explain one project you built.']),
        table('Mistakes in the room', ['Mistake', 'Instead'], [
          ['Silent coding', 'Say your plan, then code'],
          ['Jumping in without asking', 'Ask about empty input, duplicates, limits'],
          ['Bluffing', '"I am not sure, here is how I would check"'],
          ['Stopping at "it works"', 'Trace one example and state the complexity'],
        ]),
        hand("Interviewers rarely remember a perfect answer. They remember someone who tested their own code and found the bug before being told."),
        tryit("Without looking, write `lru.cpp` again. A correct result prints `10 -1 30`. Then explain in two sentences why a `vector` instead of a `list` would make it slower."),
        quiz('`auto x = v[0];` then `x = 5;`. What happens to `v[0]`?', ['It becomes 5', 'It is unchanged', 'Compile error', 'Undefined'], 1, '`auto` drops the reference, so `x` is a copy.'),
        quiz('Which gives `O(1)` removal of the oldest entry and `O(1)` reordering in an LRU cache?', ['`std::vector`', '`std::list` plus a hash map', '`std::set` alone', '`std::stack`'], 1, 'The map finds the node, the list moves or removes it in constant time.'),
        qa(
          ['What happens if you `delete` a derived object through a base pointer without a virtual destructor?', 'Undefined behaviour. Usually the derived destructor is skipped and its resources leak.'],
          ['`struct` versus `class`?', 'Only the default access: public for `struct`, private for `class`, for both members and inheritance.'],
          ['What does `static` mean in its different places?', 'On a local variable: one instance that persists between calls. On a class member: shared by all objects. On a function or variable at file level: visible only in that source file.'],
          ['What is the difference between `new` / `delete` and smart pointers?', 'The former need manual pairing on every path. Smart pointers tie deletion to an object lifetime, so it happens automatically.'],
          ['What is `nullptr` and why not `NULL`?', '`nullptr` has its own pointer type. `NULL` is an integer like constant and can select the wrong overload.'],
          ['What is the difference between a shallow and a deep copy?', 'Shallow copies the pointer, so both objects share data. Deep copies the data itself.'],
          ['What does `inline` mean today?', 'Mainly that a function or variable may be defined in a header included by many files without a linker error. It is only a weak hint about inlining.'],
          ['What is new in C++20 and C++23 that you use?', 'For example concepts, ranges and views, `std::format` and `std::print`, the spaceship operator, `std::span`, `contains`, `std::expected`. Name only what you can explain.'],
        ),
        keys('Answer with definition, reason, example and trade off', 'Practise predicting output and spotting dangling, invalidation and copy bugs', 'Know the LRU cache as a design exercise', 'Talk while you code and test your own work'),
      ],
    },
  ],
};
