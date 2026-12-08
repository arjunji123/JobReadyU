// Small helpers keep the lecture text below easy to read and edit.
const h = (text) => ({ t: 'h', text });
const p = (text) => ({ t: 'p', text });
const list = (...items) => ({ t: 'list', items });
const hand = (text) => ({ t: 'hand', text });
const note = (kind, title, text) => ({ t: 'callout', kind, title, text });
const analogy = (title, text) => ({ t: 'analogy', title, text });
const code = (title, source, notes = [], output) => ({ t: 'code', lang: 'java', title, code: source, notes: notes.map(([line, text]) => ({ line, text })), ...(output ? { output } : {}) });
const shell = (title, source, notes = [], output) => ({ ...code(title, source, notes, output), lang: 'bash' });
const table = (title, head, rows) => ({ t: 'table', title, head, rows });
const flow = (title, steps, caption) => ({ t: 'diagram', kind: 'flow', title, caption, steps: steps.map(([label, sub]) => ({ label, sub })) });
const layers = (title, rows, caption) => ({ t: 'diagram', kind: 'layers', title, caption, layers: rows.map(([label, sub]) => ({ label, sub })) });
const tree = (title, root, caption) => ({ t: 'diagram', kind: 'tree', title, caption, root });
const cells = (title, rows, caption) => ({ t: 'diagram', kind: 'cells', title, caption, rows });
// Moves the right option to a different position in each quiz, so the answer cannot be guessed by place.
let quizCount = 0;
const quiz = (q, options, answer, why) => {
  const at = quizCount++ % options.length;
  const shuffled = options.filter((_, i) => i !== answer);
  shuffled.splice(at, 0, options[answer]);
  return { t: 'quiz', q, options: shuffled, answer: at, why };
};
const qa = (...items) => ({ t: 'qa', title: 'Interview questions', items: items.map(([q, a]) => ({ q, a })) });
const keys = (...items) => ({ t: 'keypoints', items });
const h3 = (text) => ({ t: 'h3', text });
const steps = (...items) => ({ t: 'steps', items: items.map(([title, text]) => ({ title, text })) });
const seq = (title, actors, messages, caption) => ({ t: 'diagram', kind: 'seq', title, caption, actors, messages: messages.map(([from, to, text, dashed]) => ({ from, to, text, ...(dashed ? { dashed: true } : {}) })) });
const graph = (title, nodes, edges, caption) => ({ t: 'diagram', kind: 'graph', title, caption, nodes: nodes.map(([id, label, x, y, tone]) => ({ id, label, x, y, tone })), edges: edges.map(([from, to, label]) => ({ from, to, label, directed: true })) });
// Like code(), but each note names a piece of text and points at the first line containing it.
const ex = (title, source, notes = [], output) => {
  const lines = source.split('\n');
  return code(title, source, notes.map(([find, text]) => {
    const at = lines.findIndex((l) => l.includes(find));
    if (at < 0) throw new Error(`Note target "${find}" not found in "${title}"`);
    return [at + 1, text];
  }), output);
};

export default {
  id: 'java',
  title: 'Java',
  icon: 'openjdk',
  color: '#f59e0b',
  desc: 'Strongly typed OOP for enterprise and placements.',
  level: 'Beginner to Advanced',
  lectures: [
    {
      id: 'how-java-runs', title: 'How Java Runs and Your First Program', minutes: 25, part: 'Part 1 · Starting out',
      summary: 'What the compiler and the JVM do, how to install a JDK, and your first running program.',
      blocks: [
        h('What a program is'),
        p("A computer only follows very small instructions written as numbers. You write something people can read, called **source code**, and a tool turns it into something the machine can run."),
        p("**Java** is one such language. It is strict: every value has a type, and many mistakes are reported before the program ever runs. That strictness is why large banks, shopping sites and Android teams have relied on it for years."),
        note('info', 'Computers do not guess', "Think of a program as a very exact recipe. The computer does the steps in order, from the top, and it never guesses what you meant. If you ask it to print a word and you misspell the command, it does not try to help. It stops and tells you."),
        h('Compile once, run anywhere'),
        p("A **compiler** is a program that translates source code into another form. The Java compiler, `javac`, turns your `.java` file into **bytecode**, stored in a `.class` file. Bytecode is not tied to Windows, macOS or Linux."),
        p("The **JVM** (Java Virtual Machine) reads that bytecode and runs it on your actual computer. Each operating system has its own JVM, and they all understand the same bytecode."),
        flow('From your file to a running program', [['Hello.java', 'text you write'], ['javac', 'compiles'], ['Hello.class', 'bytecode'], ['JVM', 'runs it'], ['Screen', 'your output']]),
        hand("Two translators, not one. `javac` translates your text into bytecode once, on your desk. The JVM translates that bytecode for the real machine every time the program runs."),
        { t: 'compare', left: { title: 'Compile time', tone: 'neutral', items: ['Happens when you run `javac`', 'Checks spelling, types and missing semicolons', 'A mistake means no `.class` file is made'] }, right: { title: 'Run time', tone: 'neutral', items: ['Happens when you run `java`', 'The program actually does its work', 'A mistake here, such as dividing a whole number by zero, stops the running program'] } },
        analogy('Sheet music', "The composer writes the music once. A pianist in Delhi and a pianist in Berlin can both play it. The sheet is the bytecode, and each pianist is a JVM."),
        table('Three names you will keep hearing', ['Name', 'What it contains', 'You need it to'], [
          ['JVM', 'The engine that runs bytecode', 'Run programs'],
          ['JRE', 'JVM plus the standard libraries', 'Run programs (no longer shipped separately by most vendors)'],
          ['JDK', 'Everything above plus `javac` and other tools', 'Write and run programs'],
        ]),
        layers('What sits on what', [['Your program', 'Hello.class'], ['Standard library', 'ready-made code such as System and String'], ['JVM', 'reads bytecode, manages memory'], ['Operating system', 'Windows, macOS or Linux'], ['Hardware', 'processor and memory']], 'Only the lower layers differ between machines. That is why your class file does not care.'),
        h('Inside the JVM: what happens when you type java Hello'),
        p("Typing `java Hello` starts a new JVM, and that JVM does several jobs before your first line runs. You do not control these steps yet, but knowing them explains many error messages you will meet."),
        steps(
          ['Load', "A **class loader** finds `Hello.class` and reads its bytes into memory. If it cannot find the file, you see `Could not find or load main class`."],
          ['Verify', "The JVM checks that the bytecode is well formed and cannot, for example, jump into the middle of nowhere. This protects you from damaged or hostile class files."],
          ['Find main', "It looks for the `main` method, the agreed starting point."],
          ['Interpret', "It runs the bytecode instructions one by one."],
          ['Compile the hot parts', "A method that runs thousands of times is translated into real machine code by the **JIT** (Just In Time) compiler, and from then on that fast version is used."],
          ['Exit', "When `main` finishes and no other work is still running, the JVM stops and gives the memory back to the operating system."],
        ),
        flow('From class file to fast code', [['Load', 'read Hello.class'], ['Verify', 'is it safe?'], ['Interpret', 'slow but immediate'], ['JIT compile', 'only busy code'], ['Native code', 'fast']], 'Starting quickly and becoming fast later is the reason a Java server is often slower in its first minute than after an hour.'),
        p("You can look at bytecode yourself. The JDK includes a tool called `javap` that prints it in readable form."),
        shell('Peek at the bytecode', String.raw`javac Hello.java
javap -c Hello`, [[2, 'The -c option prints the instructions inside each method.']], String.raw`public static void main(java.lang.String[]);
  Code:
     0: getstatic     #7    // Field java/lang/System.out
     3: ldc           #13   // String Hello, Java
     5: invokevirtual #15   // Method java/io/PrintStream.println
     8: return`),
        table('Reading those four instructions', ['Instruction', 'In plain words'], [
          ['`getstatic`', 'Fetch the object called `System.out`'],
          ['`ldc`', 'Load the text `Hello, Java`'],
          ['`invokevirtual`', 'Call `println` on that object with that text'],
          ['`return`', 'Leave `main`'],
        ]),
        p("The listing above is shortened, and the `#` numbers can differ on your machine. Nobody writes bytecode by hand. The point is that one line of Java became a few small, simple steps that any JVM on any system understands."),
        h('Install a JDK'),
        p("Install a **JDK**. Pick the current long-term support (LTS) release, which is **Java 25** at the time of writing. LTS releases get fixes for years. A free build such as Eclipse Temurin from adoptium.net works on every system."),
        shell('Check the installation in a terminal', "javac -version\njava -version", [[1, 'The compiler. If this fails, you installed only a runtime or the PATH is not set.'], [2, 'The launcher that starts the JVM.']]),
        h('Your first program'),
        p("Create a file named `Hello.java`. The file name must match the class name, including the capital letter. For now, treat the first two lines as the standard wrapper every program needs. Classes and `static` get their own lectures."),
        code('Hello.java', String.raw`public class Hello {
    public static void main(String[] args) {
        System.out.println("Hello, Java");
    }
}`, [[1, 'A class is a named container for code. The name must match the file name.'], [2, '`main` is where the program starts. The JVM looks for exactly this.'], [3, '`println` prints a line of text. Text goes in double quotes, and the statement ends with a semicolon.']], 'Hello, Java'),
        shell('Compile and run', "javac Hello.java\njava Hello", [[1, 'Creates Hello.class.'], [2, 'Give the class name, without .class.']], 'Hello, Java'),
        p("For a single file you can also run `java Hello.java` directly. It compiles in memory and runs, which is handy while you learn."),
        note('info', 'A shorter form in Java 25', "Java 25 also allows a small file that contains only `void main() { IO.println(\"Hi\"); }`. It is great for practice. Existing projects and interviews still use the full form, so learn that one well."),
        h('Reading the program line by line'),
        { t: 'steps', items: [
          { title: '`public class Hello`', text: "Declares a class called `Hello`. All Java code lives inside classes. `public` means other code is allowed to see it." },
          { title: 'The curly braces', text: "`{` opens a block and `}` closes it. Everything between them belongs to the thing named just before. Every opening brace needs a closing one." },
          { title: '`public static void main(String[] args)`', text: "The starting point. `void` means it gives nothing back. `args` holds any words typed after the program name. You will understand each word within a few lectures." },
          { title: '`System.out.println(...)`', text: "`System.out` is the screen output. `println` means print a line. The text inside the quotes appears exactly as written." },
          { title: 'The semicolon', text: "It ends a statement, like a full stop ends a sentence." },
        ] },
        tree('How the pieces nest', { label: 'file Hello.java', children: [{ label: 'class Hello', sub: 'outer braces', children: [{ label: 'method main', sub: 'inner braces', children: [{ label: 'System.out.println(...);', sub: 'one statement' }] }] }] }, 'A statement lives in a method, and a method lives in a class.'),
        hand("Do not try to understand `public static void main(String[] args)` yet. Read it as one fixed phrase that means \"start here\". Each word gets explained later, and then it will make sense."),
        h('Make it your own'),
        code('Printing more, joining text and numbers', String.raw`public class Welcome {
    public static void main(String[] args) {
        // A line starting with two slashes is a comment
        System.out.print("Java ");
        System.out.println("is running");
        System.out.println("2 + 3 = " + (2 + 3));
        System.out.println("2 + 3 = " + 2 + 3);
    }
}`, [[3, 'Comments are notes for people. The compiler ignores them.'], [4, '`print` stays on the same line.'], [6, 'The brackets add the numbers first.'], [7, 'Without brackets, the text joins 2 and then 3 as characters.']], 'Java is running\n2 + 3 = 5\n2 + 3 = 23'),
        p("Look closely at the last two lines of that output. `+` has two jobs. Between two numbers it adds. As soon as one side is text, it **joins**. Java works from left to right, so the first thing it meets decides what happens next."),
        { t: 'steps', items: [
  { title: 'Start', text: "`\"2 + 3 = \" + 2 + 3` has two plus signs. Java does the left one first." },
  { title: 'Text meets a number', text: "`\"2 + 3 = \" + 2` joins them and gives the text `2 + 3 = 2`." },
  { title: 'Text meets a number again', text: "That text plus `3` gives `2 + 3 = 23`. No sum ever happened." },
] },
        h('Giving the program input from the command line'),
        p("The `String[] args` part of `main` finally does something here. Any words you type after the class name are handed to your program. `String[]` means a row of text values, numbered from 0, so `args[0]` is the first word."),
        ex('Greet.java', String.raw`public class Greet {
    public static void main(String[] args) {
        if (args.length == 0) {
            System.out.println("Usage: java Greet <name>");
            return;
        }
        System.out.println("Hello, " + args[0]);
        System.out.println("You typed " + args.length + " word(s)");
    }
}`, [['args.length == 0', 'How many words arrived. Always check before reading one.'], ['return;', 'Leave `main` early. The program ends here.'], ['args[0]', 'The first word. Counting starts at 0.']], String.raw`Hello, Asha
You typed 2 word(s)`),
        table('What args holds for different commands', ['Command', '`args.length`', '`args[0]`'], [
          ['`java Greet`', '0', 'Does not exist. Reading it throws an error'],
          ['`java Greet Asha Pune`', '2', '`Asha`'],
          ['`java Greet "Asha Rao"`', '1', '`Asha Rao`, because quotes keep it as one word'],
        ]),
        p("The output above is from `java Greet Asha Pune`. This is how real tools take settings: a file name, a port number or the word `prod`."),
        code('One mistake, one message', String.raw`public class Broken {
    public static void main(String[] args) {
        System.out.println("Hi")
    }
}`, [[3, 'The semicolon is missing at the end of this line.']], "Broken.java:3: error: ';' expected\n        System.out.println(\"Hi\")\n                                ^\n1 error"),
        p("An error message has three useful parts: the file and line number, what the compiler expected, and a `^` mark under the exact spot."),
        table('Errors every beginner meets', ['Message', 'Usual cause', 'Fix'], [
          ["`';' expected`", 'Missing semicolon', 'Add it at the end of the line above'],
          ['`cannot find symbol`', 'Typo, or wrong capital letter', 'Java is case sensitive: `System`, not `system`'],
          ['`class Hello is public, should be declared in a file named Hello.java`', 'File and class names differ', 'Rename one to match'],
          ['`reached end of file while parsing`', 'A closing brace is missing', 'Count your `{` and `}`'],
        ]),
        h('Three kinds of mistake'),
        p("Not every mistake is caught by the compiler. Knowing which kind you have tells you where to look."),
        table('Where each mistake shows up', ['Kind', 'When you notice', 'Example', 'How to find it'], [
          ['Compile error', 'At `javac`, nothing runs', 'Missing semicolon', 'Read the file name, line number and `^`'],
          ['Run time error', 'While running, the program stops', '`10 / 0` with whole numbers', 'Read the stack trace, starting at the first line'],
          ['Logic error', 'Never reported', '`+` joined text when you wanted a sum', 'Compare the output with what you expected'],
        ]),
        ex('Compiles fine, then fails while running', String.raw`public class Split {
    public static void main(String[] args) {
        System.out.println("Before");
        System.out.println(10 / 0);
        System.out.println("After");
    }
}`, [['10 / 0', 'The compiler accepts this. The JVM throws when it gets here.'], ['"After"', 'Never reached.']], String.raw`Before
Exception in thread "main" java.lang.ArithmeticException: / by zero
    at Split.main(Split.java:4)`),
        p("Read that last block from the top: the kind of failure (`ArithmeticException`), a short reason, then the place: class `Split`, method `main`, line 4. This is called a **stack trace**, and you will read thousands of them."),
        note('tip', 'Pick an editor', "IntelliJ IDEA Community Edition is free and the most common choice for Java. VS Code with the Java extension pack also works. Type your first programs by hand and do not paste them."),
        table('Setup problems on day one', ['Symptom', 'Cause', 'Fix'], [
          ['`javac: command not found`', 'No JDK, or its `bin` folder is not on the PATH (the list of folders your terminal searches)', 'Install a JDK, then open a new terminal'],
          ['`Could not find or load main class Hello.class`', 'You added `.class` to the run command', 'Run `java Hello`'],
          ['`UnsupportedClassVersionError`', 'Compiled with a newer Java than the one running it', 'Make `javac -version` and `java -version` match'],
          ['Old output keeps appearing', 'You edited the file but ran the old class', 'Compile again before running'],
        ]),
        note('info', 'Try it yourself', "1. Print your name and city on two lines. 2. Remove a semicolon, compile and read the error. 3. Print the result of `17 * 24` using one `println`."),
        hand("When a program fails to compile, read only the first error. Fixing it often removes the next five."),
        quiz('What does the Java compiler `javac` produce?', ['Machine code for your processor', 'Bytecode in a .class file', 'An HTML page', 'Another .java file'], 1, 'The compiler produces bytecode. The JVM then runs that bytecode on your machine.'),
        quiz('Which one do you install to write new Java programs?', ['Only the JVM', 'Only the JRE', 'The JDK', 'A web browser'], 2, 'The JDK includes the compiler and tools, plus everything needed to run programs.'),
        qa(['Why is Java called platform independent?', 'The compiler produces bytecode instead of code for one processor. Any machine with a suitable JVM can run the same `.class` file. The JVM itself is platform dependent.'],
          ['What is JIT compilation?', 'The JVM first interprets bytecode. Code that runs often is compiled into native machine code while the program runs, by the **Just In Time** compiler. This is why long running Java services become fast after warming up.']),
        keys('`javac` compiles source into bytecode, and the JVM runs it', 'Install a JDK, ideally the current LTS release', 'A public class must live in a file with the same name', 'Execution starts at `main`'),
      ],
    },
    {
      id: 'variables-and-types', title: 'Variables, Types and Casting', minutes: 22, part: 'Part 1 · Starting out',
      summary: 'Store values, pick the right type, and avoid the classic number traps.',
      blocks: [
        h('A variable is a named box'),
        p("A **variable** is a name for a value kept in memory. In Java you state its **type** first, which decides what it can hold. This is called static typing."),
        p("Think of a variable as a labelled box. The label is the name, the thing inside is the value, and the shape of the box is the type. A box shaped for whole numbers cannot hold a sentence."),
        note('remember', 'Declare and assign', "Two words get used all the time. To **declare** a variable is to create the box: `int age;`. To **assign** is to put a value in it: `age = 21;`. You can do both on one line. The single `=` means \"put the right side into the left side\", not \"is equal to\"."),
        code('Declaring variables', String.raw`int age = 21;
double price = 499.50;
boolean enrolled = true;
char grade = 'A';
String name = "Asha";

age = 22;
var city = "Jaipur";`, [[1, 'Type, name, then value. `int` holds whole numbers.'], [4, 'A single character uses single quotes.'], [5, '`String` holds text and uses double quotes.'], [7, 'Reassigning keeps the same type. Assigning text to `age` will not compile.'], [8, '`var` (Java 10) lets the compiler infer the type. It is still a fixed `String`.']]),
        cells('The same box over time', [{ label: 'int age = 21;', cells: ['21'] }, { label: 'age = 22;', cells: ['22'], highlight: [0] }, { label: 'age = age + 1;', cells: ['23'], highlight: [0] }], 'The right side is worked out first, then stored. The old value is gone.'),
        h('The eight primitive types'),
        p("Java has eight **primitive** types that hold the value itself. Everything else, including `String`, is a **reference type**: the variable holds a pointer to an object."),
        h3('Why the sizes matter'),
        p("A **bit** is a single 0 or 1. With 8 bits you can make 256 different patterns, so a `byte` can name 256 numbers: -128 to 127. Each extra bit doubles the count. An `int` has 32 bits, which gives about 4.3 billion patterns, half of them negative."),
        cells('How a byte stores the number 5', [{ label: 'bit value', cells: ['-128', '64', '32', '16', '8', '4', '2', '1'] }, { label: 'stored bits', cells: [0, 0, 0, 0, 0, 1, 0, 1], highlight: [5, 7] }], 'Add the bit values where a 1 is stored: 4 + 1 = 5. The leftmost bit counts as negative, which is why the range is lopsided.'),
        table('Primitives', ['Type', 'Size', 'Holds', 'Example'], [
          ['`byte`', '8 bits', '-128 to 127', '`byte b = 100;`'],
          ['`short`', '16 bits', '-32,768 to 32,767', '`short s = 3000;`'],
          ['`int`', '32 bits', 'about -2.1 to 2.1 billion', '`int n = 50_000;`'],
          ['`long`', '64 bits', 'very large whole numbers', '`long id = 9_000_000_000L;`'],
          ['`float`', '32 bits', 'decimals, less precise', '`float f = 3.5f;`'],
          ['`double`', '64 bits', 'decimals, the usual choice', '`double d = 3.5;`'],
          ['`char`', '16 bits', 'one UTF-16 code unit', "`char c = 'x';`"],
          ['`boolean`', 'not specified', '`true` or `false`', '`boolean ok = false;`'],
        ]),
        hand("Primitive or reference? Ask what is really inside the box. `int x = 5` puts the 5 itself in the box. `String s = \"hi\"` puts only an address in the box, like a slip of paper saying where the text is kept."),
        h('Converting between types'),
        p("Moving a small type into a bigger one is automatic and is called **widening**. Going the other way can lose information, so you must write a **cast**."),
        p("`Integer.parseInt` below is a **method**: a ready-made piece of code you call by name, giving it a value in brackets and getting a result back. You will write your own two lectures from now."),
        code('Widening and narrowing', String.raw`int marks = 87;
double exact = marks;

double total = 9.99;
int rupees = (int) total;

int a = 7, b = 2;
System.out.println(a / b);
System.out.println((double) a / b);

String text = "42";
int parsed = Integer.parseInt(text);`, [[2, 'Automatic: every int fits in a double.'], [5, 'A cast cuts off the decimals. It does not round.'], [8, 'int divided by int stays an int.'], [9, 'Cast one side first to keep the decimals.'], [12, 'Text to number needs a method, not a cast.']], '3\n3.5'),
        hand("`a / b` with two ints throws the remainder away before you ever see it. Even `double r = 7 / 2;` gives `3.0`, because the division finished as whole numbers and only then was stored."),
        table('Conversions at a glance', ['From and to', 'How', 'Can you lose data?'], [
          ['`int` to `long` or `double`', 'Automatic', 'No'],
          ['`long` to `float` or `double`', 'Automatic', 'Yes, very large values lose their last digits'],
          ['`double` to `int`', '`(int) value`', 'Yes, the decimals are dropped'],
          ['`long` to `int`', '`(int) value` or `Math.toIntExact(value)`', 'The cast silently wraps, `toIntExact` throws instead'],
          ['Number to text', '`String.valueOf(n)`', 'No'],
          ['Text to number', '`Integer.parseInt`, `Double.parseDouble`', 'Throws `NumberFormatException` for bad text'],
        ]),
        ex('Rounding is not the same as casting', String.raw`double rating = 4.7;

System.out.println((int) rating);
System.out.println(Math.round(rating));
System.out.println((int) -4.7);
System.out.println(String.format("%.2f", 10.0 / 3));`, [['(int) rating', 'Cuts the decimals off.'], ['Math.round', 'Goes to the nearest whole number.'], ['(int) -4.7', 'Cutting moves towards zero, so you get -4.'], ['String.format', 'Builds text with exactly two decimals, for showing to people.']], String.raw`4
5
-4
3.33`),
        h3('Mixed arithmetic: what type is the answer?'),
        p("Before Java calculates, it converts both sides to a common type. If either side is `double`, the answer is `double`. Otherwise, if either is `long`, it is `long`. Otherwise it is `int`, even when both sides are `byte` or `short`. That is why `byte c = a + b;` does not compile for two byte variables."),
        h('Two number traps'),
        code('Overflow and rounding', String.raw`int max = Integer.MAX_VALUE;
System.out.println(max + 1);

System.out.println(0.1 + 0.2);`, [[2, 'It silently wraps around to the smallest int. Use `long` or `Math.addExact`.'], [4, 'Binary floating point cannot store 0.1 exactly.']], '-2147483648\n0.30000000000000004'),
        flow('What happens for double avg = (a + b) / 2.0;', [['Read a and b', 'two ints, 5 and 6'], ['a + b', 'int result 11'], ['/ 2.0', '11 widens to 11.0'], ['5.5', 'a double'], ['Store in avg', 'box shaped for double']], 'The right side is worked out completely, step by step, before anything is stored.'),
        note('warn', 'Money', "Never store money in `double`. Use `BigDecimal` created from a string, such as `new BigDecimal(\"19.99\")`, or count the smallest unit (paise) in a `long`."),
        cells('A primitive and a reference in memory', [{ label: 'age', cells: ['21'] }, { label: 'name', cells: ['address', 'points to', '"Asha"'], highlight: [0] }]),
        code('Money done properly', String.raw`import java.math.BigDecimal;

public class Prices {
    public static void main(String[] args) {
        BigDecimal a = new BigDecimal("0.1");
        BigDecimal b = new BigDecimal("0.2");
        System.out.println(a.add(b));
    }
}`, [[1, 'An import line says where a ready-made class lives.'], [5, '`new` builds an object. Pass text, not a `double`, or the error comes along with it.'], [7, 'Objects use methods such as `add`, not the `+` sign.']], '0.3'),
        h('Naming rules'),
        list('Names may use letters, digits, `_` and `$`, and cannot start with a digit', 'Names are case sensitive: `total` and `Total` are different', 'Reserved words such as `int`, `class` and `for` cannot be names', 'Use `camelCase` for variables, `PascalCase` for classes and `UPPER_CASE` for constants'),
        h('Declare first, use later'),
        code('Scope and default values', String.raw`public class Scope {
    static int counter;

    public static void main(String[] args) {
        int local = 5;
        if (local > 0) {
            String inside = "only here";
            System.out.println(inside);
        }
        System.out.println(counter);
        System.out.println(local);
    }
}`, [[2, 'A field. It gets a default value (0) automatically.'], [5, 'A local variable. You must assign it before reading it.'], [7, 'This name exists only until the closing brace of the `if`.']], 'only here\n0\n5'),
        table('Default values of fields and array slots', ['Type', 'Default'], [
          ['`int`, `long`, `short`, `byte`', '0'],
          ['`double`, `float`', '0.0'],
          ['`boolean`', '`false`'],
          ['Any reference, including `String`', '`null`'],
        ]),
        table('Local variables and fields', ['', 'Local variable', 'Field'], [
          ['Declared', 'Inside a method or block', 'Inside a class, outside methods'],
          ['Starting value', 'None. You must assign before reading', 'A default such as 0 or `null`'],
          ['Lives until', 'Its block ends', 'The object (or, for static, the program) ends'],
          ['Typical error', '`variable total might not have been initialized`', 'Forgetting it is still `null`'],
        ]),
        h('Wrapper classes'),
        p("Each primitive has an object version: `int` has `Integer`, `double` has `Double`, `char` has `Character`. You need these in collections, and they carry useful helpers such as `Integer.MAX_VALUE` and `Double.parseDouble`."),
        code('Characters are numbers underneath', String.raw`char letter = 'A';
int value = letter;
char next = (char) (letter + 1);

System.out.println(value);
System.out.println(next);
System.out.println('7' - '0');`, [[2, 'A char widens to its code number.'], [3, 'Adding produces an int, so cast it back to char.'], [7, 'A common trick to turn a digit character into its number.']], '65\nB\n7'),
        h3('Boxing and unboxing'),
        p("Java converts between `int` and `Integer` for you. Wrapping a value into an object is **autoboxing**, and taking it out is **unboxing**. It is convenient, and it hides one trap: a wrapper can be `null`, while an `int` cannot."),
        ex('The null that only fails later', String.raw`Integer score = null;

System.out.println("score is " + score);
int total = score + 10;`, [['Integer score = null', 'Allowed: an Integer variable may point to nothing.'], ['"score is "', 'Joining with text is fine and prints the word null.'], ['score + 10', 'Java must unbox first, and there is nothing to unbox.']], String.raw`score is null
Exception in thread "main" java.lang.NullPointerException`),
        h('Wrapper objects and the == surprise'),
        p("A wrapper such as `Integer` is an object, so `==` between two of them asks \"are these the **same object**?\" and not \"is the number the same?\". To save memory, Java keeps ready-made `Integer` objects for -128 to 127 and hands out the same one each time."),
        code('The wrapper cache', String.raw`Integer a = 100, b = 100;
Integer c = 1000, d = 1000;

System.out.println(a == b);
System.out.println(c == d);
System.out.println(c.equals(d));
System.out.println(c.intValue() == d.intValue());`, [[1, 'Both names get the one cached object for 100.'], [5, 'Outside the cache you normally get two separate objects.'], [6, '`equals` compares the numbers. Use it for wrappers.']], 'true\nfalse\ntrue\ntrue'),
        cells('Why one comparison is true and the other false', [{ label: 'a, b', cells: ['same object', '100'] }, { label: 'c', cells: ['object 1', '1000'] }, { label: 'd', cells: ['object 2', '1000'], highlight: [0] }]),
        h('Reading what the user types'),
        code('Scanner', String.raw`import java.util.Scanner;

public class AskAge {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        System.out.print("Name: ");
        String name = in.nextLine();
        System.out.print("Age: ");
        int age = Integer.parseInt(in.nextLine());
        System.out.println(name + " will be " + (age + 1) + " next year");
    }
}`, [[5, '`System.in` is the keyboard. `Scanner` reads from it.'], [7, 'Waits until the user presses Enter and returns the whole line.'], [9, 'Everything typed arrives as text, so convert it.']], 'Name: Asha\nAge: 21\nAsha will be 22 next year'),
        h('Trace it: following values line by line'),
        table('Work out each variable by hand', ['Line', '`price`', '`qty`', '`total`', '`rounded`'], [
          ['`double price = 99.5;`', '99.5', '-', '-', '-'],
          ['`int qty = 3;`', '99.5', '3', '-', '-'],
          ['`double total = price * qty;`', '99.5', '3', '298.5', '-'],
          ['`int rounded = (int) total;`', '99.5', '3', '298.5', '298'],
          ['`qty = qty + 1;`', '99.5', '4', '298.5 (unchanged)', '298'],
        ]),
        p("The last row matters most. `total` does not update when `qty` changes. A variable stores the result of a calculation, not the formula, and nothing recalculates it unless you write the line again."),
        table('Common mistakes', ['Mistake', 'What happens', 'Fix'], [
          ['`int avg = (a + b) / 2;` for marks 5 and 6', 'You get 5, not 5.5', '`double avg = (a + b) / 2.0;`'],
          ['`long ms = 1000 * 60 * 60 * 24 * 30;`', 'Overflows as `int` before it is stored', 'Start with `1000L`'],
          ['`float f = 2.5;`', 'Does not compile', 'Write `2.5f`, or use `double`'],
          ['Comparing `double` values with `==`', '`0.1 + 0.2 == 0.3` is false', 'Check `Math.abs(a - b) < 0.000001`, or use `BigDecimal`'],
          ['`char c = "A";`', 'Does not compile', "Single quotes for a character: `'A'`"],
        ]),
        analogy('Measuring cups', "A small cup pours into a large jug without a drop lost: that is widening. Pouring the jug into the cup may spill, so Java makes you write the cast to show you accept the spill."),
        note('mistake', 'nextInt then nextLine', "`in.nextInt()` reads the number but leaves the Enter key behind. The next `nextLine()` then returns an empty string. Reading whole lines and converting them, as above, avoids this."),
        note('info', 'Try it yourself', "Store a price and a quantity, print the total, then print the total as whole rupees using a cast. Next, add 1 to `Integer.MAX_VALUE` stored in a `long` and see the difference."),
        hand("`final int LIMIT = 10;` means the variable cannot be reassigned. Use it for values that should never change."),
        quiz('What is the value of `7 / 2` when both are `int`?', ['3.5', '4', '3', 'It does not compile'], 2, 'Integer division drops the fraction, giving 3.'),
        quiz('Which line compiles?', ['`long big = 3_000_000_000L;`', '`int x = 3.5;`', '`float f = 2.5;`', '`char c = "A";`'], 0, 'The `L` suffix makes a long literal. `3.5` and `2.5` are doubles, and double quotes make a String.'),
        qa(['What is the difference between a primitive and a reference type?', 'A primitive variable holds the value itself. A reference variable holds the address of an object. A reference can be `null`, a primitive cannot.'],
          ['What is autoboxing?', 'The automatic conversion between a primitive and its wrapper class, such as `int` and `Integer`. Unboxing a `null` wrapper throws `NullPointerException`.']),
        keys('Every variable has a fixed type', '`int`, `double`, `boolean` and `String` cover most beginner code', 'Casting to `int` cuts decimals off', 'Watch for overflow, and never use `double` for money'),
      ],
    },
    {
      id: 'control-flow', title: 'Operators, Conditions and Loops', minutes: 20, part: 'Part 1 · Starting out',
      summary: 'Make decisions and repeat work with if, switch, for and while.',
      blocks: [
        h('Operators'),
        p("An **operator** combines values. A **condition** is an expression that is either `true` or `false`."),
        table('Operators you will use daily', ['Group', 'Operators', 'Note'], [
          ['Arithmetic', '`+ - * / %`', '`%` is the remainder: `7 % 3` is 1'],
          ['Compare', '`== != < <= > >=`', 'For objects, `==` compares references'],
          ['Logic', '`&& || !`', '`&&` and `||` stop early (short circuit)'],
          ['Assign', '`= += -= *= /=`', '`x += 5` means `x = x + 5`'],
          ['Step', '`++ --`', '`i++` gives the old value, `++i` the new one'],
          ['Ternary', '`cond ? a : b`', 'A one-line if that produces a value'],
        ]),
        h3('Arithmetic traps'),
        ex('Division, remainder and precedence', String.raw`System.out.println(2 + 3 * 4);
System.out.println((2 + 3) * 4);
System.out.println(17 / 5);
System.out.println(17 % 5);
System.out.println(-17 % 5);
System.out.println(5.0 / 0);`, [['2 + 3 * 4', 'Multiplication happens before addition, as in school.'], ['(2 + 3)', 'Brackets override the order. Use them whenever in doubt.'], ['-17 % 5', 'The remainder takes the sign of the left side.'], ['5.0 / 0', 'Decimal division by zero does not throw. Whole number division by zero does.']], String.raw`14
20
3
2
-2
Infinity`),
        table('Order of evaluation, strongest first', ['Level', 'Operators'], [
          ['1', '`!`, `++`, `--`, casts'],
          ['2', '`*`, `/`, `%`'],
          ['3', '`+`, `-`'],
          ['4', '`<`, `<=`, `>`, `>=`'],
          ['5', '`==`, `!=`'],
          ['6', '`&&`'],
          ['7', '`||`'],
          ['8', '`? :`, then `=`, `+=` and friends'],
        ]),
        p("Read a comparison as a yes or no question. `score >= 50` asks \"is the score 50 or more?\" and the answer is a `boolean`. You can store that answer in a variable like any other value."),
        code('Conditions are values', String.raw`int n = 17;

boolean odd = n % 2 != 0;
boolean teen = n >= 13 && n <= 19;

System.out.println(odd + " " + teen);
System.out.println(!teen);`, [[3, 'A remainder that is not 0 after dividing by 2 means odd.'], [4, '`&&` needs both sides true. You cannot write `13 <= n <= 19`.'], [7, '`!` flips true to false.']], 'true true\nfalse'),
        table('Combining two conditions', ['a', 'b', '`a && b` (and)', '`a || b` (or)'], [
  ['true', 'true', 'true', 'true'],
  ['true', 'false', 'false', 'true'],
  ['false', 'true', 'false', 'true'],
  ['false', 'false', 'false', 'false'],
]),
        hand("Short circuit means Java stops reading as soon as the answer is certain. With `and`, one false settles it. With `or`, one true settles it. That is why you can safely write `x != null && x.length() > 0`, where `null` means \"this variable points to no object\"."),
        h('Making decisions'),
        code('if, else if, else', String.raw`int score = 72;

if (score >= 80) {
    System.out.println("Excellent");
} else if (score >= 50) {
    System.out.println("Pass");
} else {
    System.out.println("Try again");
}

String label = score % 2 == 0 ? "even" : "odd";`, [[3, 'Conditions are checked from the top. Only the first true branch runs.'], [5, '72 is not 80 or more, but it is 50 or more.'], [11, 'The ternary operator picks one of two values.']], 'Pass'),
        flow('How the if chain above decides for score 72', [['score >= 80 ?', 'no, skip that block'], ['score >= 50 ?', 'yes'], ['print Pass', 'run this block only'], ['jump past else', 'continue below']], 'Order matters. If you test `score >= 50` first, a score of 90 prints Pass and the Excellent branch can never run.'),
        table('Mistakes in conditions', ['You wrote', 'Problem', 'Write'], [
          ['`if (passed = true)`', 'A single `=` assigns, so the condition is always true', '`if (passed)`'],
          ['`if (age > 18);`', 'The stray semicolon ends the `if`, and the block always runs', 'Remove the semicolon'],
          ['`if (name == "Asha")`', 'Compares which object, not the text', '`if (name.equals("Asha"))`'],
          ['Two lines after `if` without braces', 'Only the first line belongs to the `if`', 'Always use braces'],
        ]),
        p("When you compare **one value** against a list of fixed choices, a long `else if` chain gets noisy. `switch` says the same thing as a small lookup list."),
        code('switch expression (Java 14)', String.raw`String day = "SAT";

int hours = switch (day) {
    case "SAT", "SUN" -> 0;
    case "FRI" -> 6;
    default -> 8;
};

System.out.println(hours);`, [[3, 'The switch produces a value, which is assigned to `hours`.'], [4, 'The arrow form never falls through to the next case.'], [6, '`default` covers everything else.']], '0'),
        code('When a case needs several lines: yield', String.raw`int marks = 82;

String grade = switch (marks / 10) {
    case 10, 9 -> "A";
    case 8 -> {
        String base = "B";
        yield marks % 10 >= 5 ? base + "+" : base;
    }
    default -> "C";
};
System.out.println(grade);`, [[3, '82 / 10 is 8, thanks to whole number division.'], [7, '`yield` is how a block inside a switch expression hands back its value.']], 'B'),
        note('mistake', 'The old switch falls through', "With the older `case X:` form, execution continues into the next case unless you write `break`. Prefer the arrow form."),
        h('Repeating work'),
        code('Three kinds of loop', String.raw`for (int i = 1; i <= 3; i++) {
    System.out.print(i + " ");
}

int n = 100;
while (n > 1) {
    n = n / 2;
}

int attempts = 0;
do {
    attempts++;
} while (attempts < 3);

System.out.println(n + " " + attempts);`, [[1, 'Start, condition, step. Use it when you know the count.'], [6, 'Checks before each round, so it may run zero times.'], [11, 'Runs the body first, so it always runs at least once.']], '1 2 3 1 3'),
        hand("A `for` header has three parts read at three different times. The first runs once. The second is asked before every round. The third runs after every round. They sit on one line but they do not happen together."),
        flow('How a for loop runs', [['Start', 'i = 1'], ['Check', 'i <= 3 ?'], ['Body', 'print i'], ['Step', 'i++'], ['Check', 'again']]),
        table('The same loop, round by round', ['Moment', 'i', '`i <= 3`', 'Printed so far'], [
  ['First check', '1', 'true', '1'],
  ['After `i++`', '2', 'true', '1 2'],
  ['After `i++`', '3', 'true', '1 2 3'],
  ['After `i++`', '4', 'false, loop ends', '1 2 3'],
]),
        table('Which loop to reach for', ['Loop', 'Condition checked', 'Use it when'], [
  ['`for`', 'Before each round', 'You know how many rounds you want'],
  ['`while`', 'Before each round', 'You repeat until something changes'],
  ['`do while`', 'After each round', 'The body must run at least once, such as showing a menu'],
]),
        p("`break` leaves the loop at once. `continue` skips to the next round."),
        analogy('A security gate', "An `if` is a guard checking one ticket. A loop is the same guard working through the whole queue."),
        h('Loops inside loops'),
        p("A loop can sit inside another. For each single round of the outer loop, the inner loop runs completely."),
        code('A small pattern', String.raw`for (int row = 1; row <= 3; row++) {
    for (int col = 1; col <= row; col++) {
        System.out.print("*");
    }
    System.out.println();
}`, [[1, 'The outer loop chooses the row.'], [2, 'The inner loop runs as many times as the row number.'], [5, 'Move to the next line after each row.']], '*\n**\n***'),
        h('break and continue'),
        code('Skipping and stopping', String.raw`for (int n = 1; n <= 10; n++) {
    if (n % 2 == 0) continue;
    if (n > 7) break;
    System.out.print(n + " ");
}`, [[2, 'Even numbers skip the rest of this round.'], [3, 'The first odd number above 7 ends the loop.']], '1 3 5 7'),
        cells('Inner loop rounds in the star pattern', [{ label: 'row 1', cells: ['col 1'] }, { label: 'row 2', cells: ['col 1', 'col 2'] }, { label: 'row 3', cells: ['col 1', 'col 2', 'col 3'] }], 'Each row restarts col from 1.'),
        code('Working through the digits of a number', String.raw`int number = 4725;
int sum = 0;

while (number > 0) {
    sum += number % 10;
    number /= 10;
}
System.out.println(sum);`, [[5, '`% 10` picks the last digit.'], [6, '`/ 10` removes the last digit, because whole number division drops the fraction.']], '18'),
        code('i++ and ++i', String.raw`int i = 5;
int a = i++;
int b = ++i;
System.out.println(a + " " + b + " " + i);`, [[2, 'Hands over the old value 5, then raises i to 6.'], [3, 'Raises i to 7 first, then hands over 7.']], '5 7 7'),
        h3('Looping over a group of values'),
        p("There is a fourth loop form, the **for-each** loop. It visits every value in an array or collection without a counter, so there is no index to get wrong."),
        ex('for-each and a labelled break', String.raw`int[] prices = { 250, 90, 700 };
int total = 0;
for (int price : prices) {
    total += price;
}
System.out.println(total);

search:
for (int a = 1; a <= 9; a++) {
    for (int b = a; b <= 9; b++) {
        if (a * b == 12) {
            System.out.println(a + " x " + b);
            break search;
        }
    }
}`, [['int price : prices', 'Read it as "for each price in prices".'], ['search:', 'A label names the outer loop.'], ['break search', 'Leaves both loops. A plain break would leave only the inner one.']], String.raw`1040
2 x 6`),
        h('Tracing a loop on paper'),
        table('sum = sum + i for i from 1 to 4', ['Round', 'i', 'sum before', 'sum after'], [
          ['1', '1', '0', '1'],
          ['2', '2', '1', '3'],
          ['3', '3', '3', '6'],
          ['4', '4', '6', '10'],
        ]),
        p("Writing a table like this is the fastest way to find a bug in a loop. Interviewers like to watch you do it."),
        analogy('Following a recipe', "\"If the dough is sticky, add flour\" is a condition. \"Knead until smooth\" is a while loop. \"Roll out twelve rotis\" is a for loop, because you know the count before you start."),
        h('Putting it together: FizzBuzz explained'),
        p("This small puzzle uses everything above and is asked in real interviews. The one idea to find is the order of the tests: a number such as 15 is a multiple of 3, of 5 and of both, so the most specific test must come first."),
        ex('FizzBuzz for 1 to 15', String.raw`for (int i = 1; i <= 15; i++) {
    if (i % 15 == 0) {
        System.out.print("FizzBuzz ");
    } else if (i % 3 == 0) {
        System.out.print("Fizz ");
    } else if (i % 5 == 0) {
        System.out.print("Buzz ");
    } else {
        System.out.print(i + " ");
    }
}`, [['i % 15 == 0', 'Divisible by both 3 and 5. Test this first.'], ['i % 3 == 0', 'Reached only when the number is not a multiple of 15.']], '1 2 Fizz 4 Buzz Fizz 7 8 Fizz Buzz 11 Fizz 13 14 FizzBuzz'),
        table('Following three rounds through the chain', ['i', '`% 15`', '`% 3`', '`% 5`', 'Printed'], [
          ['5', 'no', 'no', 'yes', 'Buzz'],
          ['9', 'no', 'yes', 'not checked', 'Fizz'],
          ['15', 'yes', 'not checked', 'not checked', 'FizzBuzz'],
        ]),
        note('mistake', 'Off by one', "An array is a row of values numbered from 0 (two lectures from now), and `array.length` is how many it holds. `i <= array.length` runs one round too many. For arrays, the condition is almost always `i < array.length`."),
        note('info', 'Try it yourself', "Print the multiplication table of 7. Then print the numbers 1 to 30, replacing multiples of 3 with `Fizz`, multiples of 5 with `Buzz` and multiples of both with `FizzBuzz`."),
        hand("If a loop never ends, check whether the thing in the condition actually changes inside the body."),
        quiz('How many times does the body run in `for (int i = 0; i < 5; i += 2)`?', ['2', '3', '5', '4'], 1, 'i takes the values 0, 2 and 4. When i becomes 6 the condition is false.'),
        quiz('What happens with `if (x != null && x.length() > 0)` when `x` is null?', ['NullPointerException', 'The condition is true', 'Compile error', 'The condition is false and `length()` is not called'], 3, '`&&` stops as soon as the left side is false.'),
        qa(['What is the difference between `&` and `&&` on booleans?', '`&&` short circuits: the right side is skipped when the left is false. `&` always evaluates both sides.'],
          ['What does `int x = 5; x = x++;` leave in x?', '5. `x++` returns the old value, increments x to 6, and then the assignment writes the old value 5 back.']),
        keys('`if` chains run the first true branch only', 'Use switch expressions with arrows', '`for` for counted loops, `while` for condition driven ones', '`&&` and `||` stop early'),
      ],
    },
    {
      id: 'methods', title: 'Methods', minutes: 20, part: 'Part 1 · Starting out',
      summary: 'Package logic into reusable pieces and understand how arguments are passed.',
      blocks: [
        h('Why methods'),
        p("A **method** is a named block of code. You write it once and **call** it whenever you need it. It can accept **parameters** and give back a **return value**."),
        p("Picture a method as a small machine with an input slot and an output slot. You put values in, it does its job, and one result comes out. The person using it does not need to see inside."),
        table('Words that get mixed up', ['Word', 'Meaning', 'In `withTax(1000, 0.18)`'], [
  ['Parameter', 'The name in the method declaration', '`amount`, `rate`'],
  ['Argument', 'The actual value you pass', '`1000`, `0.18`'],
  ['Return type', 'The type of the answer', '`double`'],
  ['Return value', 'The actual answer', '`1180.0`'],
]),
        code('Declaring and calling', String.raw`public class Billing {
    static double withTax(double amount, double rate) {
        return amount + amount * rate;
    }

    public static void main(String[] args) {
        double total = withTax(1000, 0.18);
        System.out.println(total);
    }
}`, [[2, 'Return type `double`, name, then the parameters. `static` lets `main` call it without creating an object.'], [3, '`return` ends the method and sends the value back.'], [7, 'The values 1000 and 0.18 are the arguments.']], '1180.0'),
        hand("`return` is not the same as printing. Printing shows a value to a human and the program forgets it. Returning hands the value back to your code, so you can store it, add to it or test it."),
        p("A method that returns nothing uses `void`."),
        h3('Designing a signature first'),
        p("The first line of a method, its return type, name and parameter list, is a promise to the caller. Write it before the body and ask three questions: what does the method need, what does it give back, and what name says both?"),
        table('From a sentence to a signature', ['You want', 'Signature'], [
          ['Is this number even?', '`static boolean isEven(int n)`'],
          ['The average of three marks', '`static double average(int a, int b, int c)`'],
          ['Greet a person on screen', '`static void greet(String name)`'],
          ['The first letter of a word', '`static char firstLetter(String word)`'],
        ]),
        ex('Methods calling methods', String.raw`public class Report {
    static double average(int a, int b, int c) {
        return (a + b + c) / 3.0;
    }

    static String grade(double avg) {
        if (avg >= 75) return "A";
        if (avg >= 50) return "B";
        return "C";
    }

    public static void main(String[] args) {
        double avg = average(80, 70, 90);
        System.out.println(avg + " " + grade(avg));
        System.out.println(grade(average(40, 35, 45)));
    }
}`, [['/ 3.0', 'The `.0` keeps the decimals.'], ['return "A"', 'A method may have several returns. The first one reached ends it.'], ['grade(average(40', 'The inner call runs first and its result becomes the argument.']], String.raw`80.0 A
C`),
        flow('What happens for grade(average(40, 35, 45))', [['average(40,35,45)', 'runs first'], ['returns 40.0', 'value comes back'], ['grade(40.0)', 'now called'], ['returns "C"', 'printed']]),
        h('Overloading'),
        code('Same name, different parameters', String.raw`static int area(int side) {
    return side * side;
}

static int area(int width, int height) {
    return width * height;
}

static int sum(int... numbers) {
    int total = 0;
    for (int n : numbers) total += n;
    return total;
}`, [[1, 'The compiler picks a version by the arguments you pass.'], [5, 'The return type alone is not enough to tell two methods apart.'], [9, '`int...` accepts any number of ints. Inside it is an array.'], [11, 'The for-each loop visits every element.']]),
        h('Java passes by value'),
        p("Java always copies the argument. For a primitive the copy is the value. For an object the copy is the **reference**, so both point to the same object."),
        p("The next example uses an **array**, which is a row of numbered slots. `int[] data = { 10 };` makes a row with one slot, and `data[0]` is that first slot. Arrays get a full lecture next. All you need now is that an array is an object, so the variable holds a reference to it."),
        code('What a method can and cannot change', String.raw`static void reset(int count) {
    count = 0;
}

static void fill(int[] data) {
    data[0] = 99;
    data = new int[] { 1, 2 };
}

public static void main(String[] args) {
    int count = 5;
    int[] data = { 10 };
    reset(count);
    fill(data);
    System.out.println(count + " " + data[0]);
}`, [[2, 'Changes only the local copy.'], [6, 'Changes the shared array, so the caller sees it.'], [7, 'Points the local copy somewhere else. The caller is not affected.']], '5 99'),
        cells('Two references, one array', [{ label: 'caller data', cells: ['ref'] }, { label: 'method data', cells: ['same ref'] }, { label: 'array', cells: [99], highlight: [0] }]),
        hand("Imagine giving a friend a photocopy of your house address. If they scribble on the copy, your house is fine. If they walk to the address and paint the door, you will see it. Changing `data[0]` paints the door. Writing `data = ...` only scribbles on the copy."),
        table('What a method can change for the caller', ['Inside the method you write', 'Caller sees a change?', 'Why'], [
          ['`number = 5;` where `number` is an `int` parameter', 'No', 'Only the copy changed'],
          ['`text = "new";` where `text` is a `String`', 'No', 'The copied reference was repointed'],
          ['`array[0] = 5;`', 'Yes', 'Both references reach the same array'],
          ['`array = new int[3];`', 'No', 'Only the copy of the reference moved'],
        ]),
        p("So how does a method give back a changed number? It returns it, and the caller stores the result: `count = increase(count);`. This is clearer than changing things behind the caller's back."),
        h('Recursion and the call stack'),
        p("A method may call itself. This is **recursion**. Each call gets its own frame on the **call stack**, so you need a case that stops."),
        code('Factorial', String.raw`static long factorial(int n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}`, [[2, 'The base case. Without it you get StackOverflowError.'], [3, 'Each call waits for the smaller one to finish.']]),
        layers('Call stack for factorial(3)', [['factorial(1)', 'returns 1'], ['factorial(2)', 'waiting'], ['factorial(3)', 'waiting'], ['main', 'waiting']]),
        { t: 'steps', items: [
  { title: '`factorial(3)` starts', text: "3 is more than 1, so it needs `3 * factorial(2)`. It pauses and waits." },
  { title: '`factorial(2)` starts', text: "It needs `2 * factorial(1)`. It pauses too." },
  { title: '`factorial(1)` returns 1', text: "This is the base case. No further calls." },
  { title: 'The stack unwinds', text: "`factorial(2)` becomes `2 * 1 = 2`, then `factorial(3)` becomes `3 * 2 = 6`." },
] },
        tree('Calls inside calls: fib(4)', { label: 'fib(4)', sub: '3', children: [{ label: 'fib(3)', sub: '2', children: [{ label: 'fib(2)', sub: '1' }, { label: 'fib(1)', sub: '1' }] }, { label: 'fib(2)', sub: '1' }] }, 'With `fib(n) = fib(n-1) + fib(n-2)` and `fib(1) = fib(2) = 1`, the same work is repeated. Here `fib(2)` is computed twice, and it gets much worse as n grows.'),
        table('Recursion or a loop', ['', 'Recursion', 'Loop'], [
  ['Reads well for', 'Trees, nested folders, divide and conquer', 'Counting and walking a list'],
  ['Memory', 'One stack frame per pending call', 'A few variables'],
  ['Very deep input', 'Can overflow the stack', 'Safe'],
]),
        h3('Calling the varargs method'),
        ex('Any number of arguments', String.raw`System.out.println(sum());
System.out.println(sum(4));
System.out.println(sum(4, 5, 6));
System.out.println(sum(new int[] { 1, 2 }));`, [['sum());', 'No arguments gives an empty array, not null.'], ['new int[]', 'You may also pass a ready-made array.']], String.raw`0
4
15
3`),
        p("A method can have only one varargs parameter, and it must be last: `log(String level, Object... values)`. You have been calling such a method already if you ever used `String.format`."),
        table('Which overload is chosen', ['Call', 'Versions available', 'Chosen', 'Why'], [
          ['`f(5)`', '`f(long)`, `f(Integer)`', '`f(long)`', 'Widening is preferred over boxing'],
          ['`f(5)`', '`f(Integer)`, `f(int...)`', '`f(Integer)`', 'Boxing is preferred over varargs'],
          ["`f('a')`", '`f(int)`, `f(String)`', '`f(int)`', 'A char widens to int'],
        ]),
        h('Anatomy of a call'),
        { t: 'steps', items: [
          { title: 'Arguments are evaluated', text: "Java works out each value in brackets, from left to right." },
          { title: 'A new frame is created', text: "The parameters receive copies of those values." },
          { title: 'The body runs', text: "Local variables live inside this frame and are invisible outside." },
          { title: 'Return', text: "The result goes back to the caller and the frame is thrown away." },
        ] },
        h('Early return keeps code flat'),
        code('Guard clauses', String.raw`static String ticketPrice(int age) {
    if (age < 0) return "invalid";
    if (age < 5) return "free";
    if (age < 60) return "200";
    return "100";
}

static boolean isPrime(int n) {
    if (n < 2) return false;
    for (int d = 2; d * d <= n; d++) {
        if (n % d == 0) return false;
    }
    return true;
}`, [[2, 'Handle the odd cases first and leave.'], [5, 'Reaching this line means every earlier check failed.'], [10, 'Checking up to the square root is enough.'], [11, 'Found a divisor, so stop immediately.']]),
        h('static for now, instance later'),
        p("Every method so far is marked `static`, which means it belongs to the class and you can call it without building anything. Once you meet objects, most methods will drop `static` and work on one particular object's data. You have already used both kinds: `Math.max(3, 9)` is static, while `name.length()` asks one particular string."),
        code('Helpers you do not need to write', String.raw`System.out.println(Math.max(3, 9));
System.out.println(Math.abs(-4));
System.out.println(Math.pow(2, 10));
System.out.println(Math.round(2.6));
System.out.println(Math.sqrt(81));`, [[3, '`pow` and `sqrt` always return a `double`.'], [4, '`round` gives the nearest whole number. A cast would give 2.']], '9\n4\n1024.0\n3\n9.0'),
        h('What makes a good method'),
        table('Habits that reviewers notice', ['Habit', 'Why'], [
          ['It does one thing', 'Easy to name, test and reuse'],
          ['Short parameter list', 'Hard to pass values in the wrong order'],
          ['Returns a result instead of printing it', 'The caller decides what to do with it'],
          ['No hidden changes to shared data', 'Fewer surprises'],
        ]),
        table('Method errors you will meet', ['Message or symptom', 'Cause', 'Fix'], [
          ['`missing return statement`', 'One path through the method returns nothing', 'Add a return for every path'],
          ['`non-static method ... cannot be referenced from a static context`', '`main` calls a method that is not `static`', 'Mark it `static` for now, or call it on an object'],
          ['`method area in class X cannot be applied to given types`', 'Wrong number or type of arguments', 'Compare the call with the signature'],
          ['The result seems to disappear', 'You called the method but did not store the return value', '`double t = withTax(100, 0.18);`'],
          ['`StackOverflowError`', 'Recursion never reaches its base case', 'Make each call move towards the base case'],
        ]),
        analogy('A vending machine', "You press a code and insert money (arguments), the machine does its work out of sight (body), and one item drops out (return value). You can use it a hundred times without knowing how the spring turns."),
        note('info', 'Try it yourself', "Write `max(int a, int b, int c)`. Then write a recursive method that adds the numbers from 1 to n, and trace the stack for n = 3."),
        hand("Name methods after what they do, with a verb: `findUser`, `calculateTotal`."),
        quiz('Which pair is a valid overload?', ['`int f(int a)` and `long f(int a)`', '`void f(int a)` and `void f(int b)`', '`void f(int a)` and `void f(String a)`', '`void f()` and `int f()`'], 2, 'Overloads must differ in the parameter list, not only in names or return type.'),
        quiz('A method receives an array and sets element 0 to 7. What does the caller see?', ['The old value', '7', 'A compile error', 'A copy of the array with 7'], 1, 'The reference was copied, but both refer to the same array.'),
        qa(['Is Java pass by reference?', 'No. Java is always pass by value. For objects, the value being copied is the reference, which is why mutations are visible but reassignment is not.'],
          ['What causes StackOverflowError?', 'Too many nested calls, usually recursion without a reachable base case. Each call uses stack memory until it runs out.']),
        keys('A method has a return type, a name and parameters', 'Overloads differ by parameters', 'Arguments are copied, including references', 'Recursion needs a base case'),
      ],
    },
    {
      id: 'arrays-and-strings', title: 'Arrays and Strings', minutes: 19, part: 'Part 1 · Starting out',
      summary: 'Fixed-size lists, immutable text, the string pool and StringBuilder.',
      blocks: [
        h('Arrays'),
        p("An **array** holds a fixed number of values of one type. Each position has an **index** that starts at 0."),
        cells('int[] marks = {72, 85, 90, 66}', [{ label: 'index', cells: [0, 1, 2, 3] }, { label: 'value', cells: [72, 85, 90, 66], highlight: [0] }]),
        p("An array is like a row of lockers. They are numbered, they sit side by side, and the row cannot be made longer after it is built. Because they sit side by side, Java can jump straight to locker number 500 without walking past the first 499."),
        code('Working with arrays', String.raw`int[] marks = { 72, 85, 90, 66 };
int[] empty = new int[3];

System.out.println(marks.length);
System.out.println(marks[0]);

int best = marks[0];
for (int m : marks) {
    if (m > best) best = m;
}
System.out.println(best);

java.util.Arrays.sort(marks);
System.out.println(java.util.Arrays.toString(marks));`, [[2, 'Creates three slots, each 0 by default.'], [4, '`length` is a field here, with no parentheses.'], [8, 'for-each reads every value in order.'], [13, 'Sorts the same array in place.'], [14, 'Printing an array directly shows a type and hash, so use `Arrays.toString`.']], '4\n72\n90\n[66, 72, 85, 90]'),
        note('warn', 'Out of bounds', "Reading `marks[4]` in an array of length 4 throws `ArrayIndexOutOfBoundsException`. The last index is `length - 1`."),
        table('Array facts to keep straight', ['You want', 'Write', 'Note'], [
  ['Number of slots', '`marks.length`', 'No brackets'],
  ['First value', '`marks[0]`', 'Indexes start at 0'],
  ['Last value', '`marks[marks.length - 1]`', 'Not `marks[marks.length]`'],
  ['A real copy', '`marks.clone()`', '`other = marks` copies only the reference'],
  ['A bigger array', '`Arrays.copyOf(marks, 10)`', 'Makes a new array, the old one is unchanged'],
]),
        h3('Why an index starts at 0'),
        p("The array variable holds the address of the first slot. The index says **how many slots to step forward** from there. The first element needs zero steps. Because all slots have the same size, the address of slot `i` is one multiplication and one addition, whether `i` is 3 or 3 million."),
        flow('Reading marks[2]', [['marks', 'address of the array'], ['check index', 'is 0 <= 2 < 4 ?'], ['step 2 slots', '2 x size of an int'], ['read', '90']], 'Java checks the index on every access. That check is what turns a silent memory bug into a clear exception.'),
        ex('The array jobs you will be asked to write', String.raw`int[] marks = { 72, 85, 90, 66 };

int sum = 0;
for (int m : marks) sum += m;
double average = (double) sum / marks.length;
System.out.println(sum + " " + average);

int target = 90;
int foundAt = -1;
for (int i = 0; i < marks.length; i++) {
    if (marks[i] == target) {
        foundAt = i;
        break;
    }
}
System.out.println("found at " + foundAt);

int[] copy = marks;
int[] realCopy = marks.clone();
marks[0] = 0;
System.out.println(copy[0] + " " + realCopy[0]);`, [['(double) sum', 'Without the cast the average would lose its decimals.'], ['foundAt = -1', 'A value that is never a real index, meaning "not found".'], ['break', 'No need to look further.'], ['int[] copy = marks', 'Not a copy. A second name for the same array.'], ['clone()', 'A new array with the same values.']], String.raw`313 78.25
found at 2
0 72`),
        graph('Two names, one array and one real copy', [['m', 'marks', 12, 20, 'cyan'], ['c', 'copy', 12, 55, 'cyan'], ['r', 'realCopy', 12, 90, 'cyan'], ['a', '[0, 85, 90, 66]', 72, 35, 'amber'], ['b', '[72, 85, 90, 66]', 72, 90, 'green']], [['m', 'a'], ['c', 'a'], ['r', 'b']]),
        h('Strings are immutable'),
        p("A `String` can never change after it is created. Methods such as `toUpperCase` return a **new** string."),
        code('Common string methods', String.raw`String role = "  Java Developer ";

String clean = role.strip();
System.out.println(clean.length());
System.out.println(clean.charAt(0));
System.out.println(clean.substring(0, 4));
System.out.println(clean.toUpperCase());
System.out.println(clean.contains("Dev"));
System.out.println(clean);`, [[3, 'Returns a new string without the outer spaces.'], [4, '`length()` is a method for strings.'], [6, 'From index 0 up to, but not including, 4.'], [9, 'Still the same: none of the calls changed it.']], '14\nJ\nJava\nJAVA DEVELOPER\ntrue\nJava Developer'),
        hand("\"Immutable\" sounds odd when you can write `name = name + \"!\"`. You did not change the old text. Java built a new string and moved the name onto it. The old one stays as it was until nothing uses it."),
        cells('Reassigning moves the name, not the letters', [{ label: 'before', cells: ['name', '"Asha"'] }, { label: 'after', cells: ['name', '"Asha!"'], highlight: [1] }, { label: 'left behind', cells: ['no name', '"Asha"'] }]),
        h('== and the string pool'),
        p("`==` asks whether two variables point to the **same object**. `equals` asks whether the text is the same. Literals are stored once in a shared area called the **string pool**."),
        code('The classic interview question', String.raw`String a = "hello";
String b = "hello";
String c = new String("hello");

System.out.println(a == b);
System.out.println(a == c);
System.out.println(a.equals(c));
System.out.println(a == c.intern());`, [[2, 'Same literal, so the same pooled object.'], [3, '`new` forces a separate object outside the pool.'], [8, '`intern` returns the pooled copy.']], 'true\nfalse\ntrue\ntrue'),
        { t: 'diagram', kind: 'graph', title: 'Where the three strings point', nodes: [{ id: 'a', label: 'a', x: 12, y: 15 }, { id: 'b', label: 'b', x: 12, y: 50 }, { id: 'c', label: 'c', x: 12, y: 85 }, { id: 'pool', label: 'pool "hello"', x: 70, y: 30 }, { id: 'heap', label: 'new "hello"', x: 70, y: 85 }], edges: [{ from: 'a', to: 'pool', directed: true }, { from: 'b', to: 'pool', directed: true }, { from: 'c', to: 'heap', directed: true }] },
        hand("`==` asks \"is this the very same object?\" and `equals` asks \"does it say the same thing?\". Two printed copies of one book are equal, but they are not the same copy."),
        table('String methods worth knowing by heart', ['Method', 'Gives', 'Example with `"banana"`'], [
          ['`length()`', 'Number of characters', '6'],
          ['`charAt(i)`', 'Character at index i', '`charAt(0)` is `b`'],
          ['`indexOf(s)`', 'First position, or -1', '`indexOf("an")` is 1'],
          ['`lastIndexOf(s)`', 'Last position, or -1', '`lastIndexOf("an")` is 3'],
          ['`substring(a, b)`', 'From a up to, not including, b', '`substring(1, 4)` is `ana`'],
          ['`replace(x, y)`', 'A new string with every x replaced', "`replace('a', 'o')` is `bonono`"],
          ['`isBlank()`', 'True if empty or only spaces', 'false'],
          ['`startsWith(s)` / `endsWith(s)`', 'True or false', '`startsWith("ba")` is true'],
        ]),
        ex('Counting characters, a very common question', String.raw`String word = "banana";
int[] count = new int[26];

for (char c : word.toCharArray()) {
    count[c - 'a']++;
}

for (int i = 0; i < 26; i++) {
    if (count[i] > 0) {
        System.out.println((char) ('a' + i) + "=" + count[i]);
    }
}`, [['new int[26]', 'One counter for each lowercase English letter.'], ["c - 'a'", "Turns 'a' into 0, 'b' into 1 and so on."], ["(char) ('a' + i)", 'Turns the position back into a letter.']], String.raw`a=3
b=1
n=2`),
        cells('The counters after reading "banana"', [{ label: 'letter', cells: ['a', 'b', 'c', '...', 'n'] }, { label: 'count', cells: [3, 1, 0, '...', 2], highlight: [0, 4] }], 'This works only for the letters a to z. For any character, use a map, which a later lecture covers.'),
        h('Building strings in a loop'),
        p("Why does a plain `+=` in a loop hurt? Each round must make a new string and copy **all the old characters** into it. The longer the text gets, the more copying each round does. A `StringBuilder` keeps one roomy array of characters and writes new ones at the end."),
        table('Appending one letter at a time, 5 times', ['Round', '`s += "x"` copies', '`builder.append("x")` writes'], [
  ['1', '1 character', '1'],
  ['2', '2 characters', '1'],
  ['3', '3 characters', '1'],
  ['4', '4 characters', '1'],
  ['5', '5 characters', '1'],
  ['Total', '15', '5'],
], ),
        p("For 5 letters nobody cares. For 100,000 letters the first column adds up to about 5 billion character copies, while the builder does around 100,000 writes plus an occasional resize. In short: O(n squared) against O(n), meaning the first grows with the square of the length and the second in step with it."),
        code('StringBuilder', String.raw`StringBuilder out = new StringBuilder();
for (int i = 1; i <= 3; i++) {
    out.append("item").append(i).append(';');
}
System.out.println(out.toString());
System.out.println(out.reverse());`, [[1, 'A text buffer that can change.'], [3, '`append` adds to the same buffer instead of creating new strings.']], 'item1;item2;item3;\n;3meti;2meti;1meti'),
        table('String, StringBuilder, StringBuffer', ['Class', 'Can change', 'Thread safe', 'Use it for'], [
          ['`String`', 'No', 'Yes, because immutable', 'Almost all text'],
          ['`StringBuilder`', 'Yes', 'No', 'Building text in one thread'],
          ['`StringBuffer`', 'Yes', 'Yes, with locking', 'Rare legacy cases'],
        ]),
        code('Useful builder methods', String.raw`StringBuilder line = new StringBuilder("Java");
line.insert(0, "Learn ");
line.setCharAt(0, 'l');
line.deleteCharAt(line.length() - 1);
System.out.println(line);
System.out.println(line.indexOf("Jav"));`, [[2, 'Insert at a position. Everything after it shifts.'], [3, 'Change one character in place, which a String cannot do.'], [4, 'Remove the last character.']], 'learn Jav\n6'),
        h('Two dimensional arrays'),
        code('A grid is an array of arrays', String.raw`int[][] grid = {
    { 1, 2, 3 },
    { 4, 5, 6 }
};

System.out.println(grid[1][2]);

int total = 0;
for (int[] row : grid) {
    for (int value : row) {
        total += value;
    }
}
System.out.println(total);`, [[6, 'Row 1, column 2. Both start at 0.'], [9, 'Each row is itself an int array.']], '6\n21'),
        cells('int[][] grid is a row of rows', [{ label: 'grid', cells: ['ref to row 0', 'ref to row 1'] }, { label: 'row 0', cells: [1, 2, 3] }, { label: 'row 1', cells: [4, 5, 6], highlight: [2] }], '`grid[1][2]` means: take row 1, then slot 2 inside it. Rows may even have different lengths.'),
        h('Reversing an array: the two pointer idea'),
        cells('Swap from both ends and walk inward', [{ label: 'start', cells: [1, 2, 3, 4, 5], highlight: [0, 4] }, { label: 'swap 1', cells: [5, 2, 3, 4, 1], highlight: [1, 3] }, { label: 'swap 2', cells: [5, 4, 3, 2, 1] }]),
        code('In place reverse', String.raw`static void reverse(int[] a) {
    int left = 0, right = a.length - 1;
    while (left < right) {
        int temp = a[left];
        a[left] = a[right];
        a[right] = temp;
        left++;
        right--;
    }
}`, [[3, 'Stop when the pointers meet.'], [4, 'Keep one value safe before overwriting it.']]),
        h3('Searching a sorted array'),
        p("Once an array is sorted you can find a value by checking the middle and throwing away half each time. This is **binary search**. A million items need at most about 20 checks."),
        cells('Searching for 23', [{ label: 'check 1', cells: [3, 8, 11, 15, 23, 42, 57], highlight: [3] }, { label: 'check 2', cells: ['-', '-', '-', '-', 23, 42, 57], highlight: [5] }, { label: 'check 3', cells: ['-', '-', '-', '-', 23, '-', '-'], highlight: [4] }], '15 is too small, so go right. 42 is too big, so go left. Then 23 is found.'),
        ex('The Arrays helper class', String.raw`int[] a = { 42, 3, 23, 15 };
java.util.Arrays.sort(a);

System.out.println(java.util.Arrays.toString(a));
System.out.println(java.util.Arrays.binarySearch(a, 23));

int[] filled = new int[4];
java.util.Arrays.fill(filled, 7);
System.out.println(java.util.Arrays.toString(filled));`, [['Arrays.sort', 'Binary search is only correct on sorted data.'], ['binarySearch', 'Returns the index. A negative result means not found.'], ['Arrays.fill', 'Puts the same value in every slot.']], String.raw`[3, 15, 23, 42]
2
[7, 7, 7, 7]`),
        h('Splitting and joining text'),
        code('From a line of text to parts and back', String.raw`String line = "java,sql,git";
String[] skills = line.split(",");

System.out.println(skills.length);
System.out.println(String.join(" | ", skills));
System.out.println("abc".compareTo("abd"));
System.out.println("Java".equalsIgnoreCase("java"));`, [[2, 'Breaks the text at each comma.'], [6, 'Negative means the first string comes earlier in dictionary order.']], '3\njava | sql | git\n-1\ntrue'),
        table('Common mistakes', ['Symptom', 'Cause', 'Fix'], [
          ['`ArrayIndexOutOfBoundsException`', 'Loop used `<=` with `length`', 'Use `<`'],
          ['`StringIndexOutOfBoundsException`', '`charAt` or `substring` past the end, often on an empty string', 'Check `length()` first'],
          ['Printing an array shows `[I@1b6d3586`', 'Arrays have no friendly `toString`', '`Arrays.toString(a)`, or `Arrays.deepToString` for 2D'],
          ['`s.toUpperCase()` seems to do nothing', 'The result was thrown away', '`s = s.toUpperCase();`'],
          ['Two equal arrays are not `equals`', '`equals` on arrays compares references', '`Arrays.equals(a, b)`'],
          ['`split(".")` returns nothing', 'The argument is a regular expression, and `.` means any character', '`split("\\\\.")`'],
        ]),
        analogy('A printed ticket', "A string is like a printed train ticket. You cannot change the seat number on it. If the seat changes, you get a new ticket, and the old one stays as it was printed."),
        note('info', 'Try it yourself', "Check whether a word reads the same backwards. Count the vowels in a sentence. Find the second largest number in an array without sorting it."),
        hand("Compare strings with `equals`, always. `\"yes\".equals(input)` also survives a null `input`."),
        quiz('What does `"java".toUpperCase()` do to the original string?', ['Changes it to JAVA', 'Nothing, it returns a new string', 'Deletes it', 'Throws an exception'], 1, 'Strings are immutable.'),
        quiz('Given `int[] a = new int[5];`, what is `a[4]`?', ['An error', 'null', '4', '0'], 3, 'Valid indexes are 0 to 4, and int elements default to 0.'),
        qa(['Why is String immutable?', 'It allows pooling, makes strings safe to share between threads, keeps hash codes stable for map keys and protects values such as file paths and URLs from being changed after checks.'],
          ['When should you use StringBuilder?', 'When you build a string piece by piece, especially in a loop. Using `+=` there creates a new string each round.']),
        keys('Arrays have a fixed length and start at index 0', 'Strings never change', '`==` compares references, `equals` compares content', 'Use StringBuilder to build text in loops'),
      ],
    },
    {
      id: 'classes-and-objects', title: 'Classes, Objects and Constructors', minutes: 21, part: 'Part 2 · Object oriented Java',
      summary: 'Model real things as objects with state and behaviour.',
      blocks: [
        h('Class versus object'),
        p("A **class** is a blueprint. An **object** is one thing built from it. A class describes **fields** (data the object remembers) and **methods** (what it can do)."),
        p("So far your data and your code have lived apart: some variables here, some methods there. With ten students you would need ten name variables and ten mark variables. A class bundles the data that belongs together with the actions that use it, and gives the bundle a name of its own."),
        analogy('House plan', "One architect's drawing can produce many houses. Painting one house red does not change the others or the drawing."),
        code('A class and two objects', String.raw`class Account {
    String owner;
    double balance;

    Account(String owner, double opening) {
        this.owner = owner;
        this.balance = opening;
    }

    void deposit(double amount) {
        balance += amount;
    }
}

public class Bank {
    public static void main(String[] args) {
        Account a = new Account("Asha", 500);
        Account b = new Account("Ravi", 100);
        a.deposit(250);
        System.out.println(a.balance + " " + b.balance);
    }
}`, [[2, 'Fields: each object gets its own copy.'], [5, 'The constructor has the class name and no return type. It runs on `new`.'], [6, '`this.owner` is the field. `owner` alone is the parameter.'], [17, '`new` creates the object and returns a reference.'], [19, 'Calls the method on that one object.']], '750.0 100.0'),
        tree('One class, many objects', { label: 'Account (class)', sub: 'blueprint', children: [{ label: 'a', sub: 'Asha, 750' }, { label: 'b', sub: 'Ravi, 100' }] }),
        cells('What the two objects hold after the deposit', [{ label: 'a', cells: ['owner: Asha', 'balance: 750.0'], highlight: [1] }, { label: 'b', cells: ['owner: Ravi', 'balance: 100.0'] }], 'Same shape, separate values.'),
        h3('What new does, step by step'),
        steps(
          ['Reserve memory', "Java makes room for a new object with one slot per field."],
          ['Set defaults', "Every field gets its default: 0, `false` or `null`."],
          ['Run the constructor', "Your code runs with `this` pointing at the new object and overwrites the defaults."],
          ['Hand back the reference', "The address of the finished object is stored in your variable."],
        ),
        table('One account while new Account("Asha", 500) runs', ['Moment', '`owner`', '`balance`'], [
          ['Memory reserved, defaults set', '`null`', '0.0'],
          ['After `this.owner = owner`', '`"Asha"`', '0.0'],
          ['After `this.balance = opening`', '`"Asha"`', '500.0'],
          ['After `a.deposit(250)`', '`"Asha"`', '750.0'],
        ]),
        graph('Variables hold references, objects hold values', [['a', 'variable a', 10, 25, 'cyan'], ['b', 'variable b', 10, 75, 'cyan'], ['o1', 'Account: Asha, 750', 65, 25, 'green'], ['o2', 'Account: Ravi, 100', 65, 75, 'violet']], [['a', 'o1'], ['b', 'o2']], 'The variables live in the running method. The objects live in a shared area of memory called the heap.'),
        h3('Fields, locals and parameters'),
        table('Three kinds of variable in a class', ['Kind', 'Declared', 'Lives as long as', 'Has a default?'], [
          ['Field', 'In the class body', 'The object', 'Yes'],
          ['Parameter', 'In the method brackets', 'The method call', 'No, the caller supplies it'],
          ['Local variable', 'Inside the method body', 'Its block', 'No'],
        ]),
        h('this: the object in hand'),
        p("Inside a method or constructor, `this` means **the object the code is working on right now**. When you call `a.deposit(250)`, `this` is `a`. When you call `b.deposit(10)`, the same code runs and `this` is `b`."),
        hand("In `this.owner = owner` the two words look identical but are different boxes. `this.owner` belongs to the object and lasts as long as it does. Plain `owner` is the value someone just passed in and vanishes when the constructor ends."),
        code('Three uses of this', String.raw`class Counter {
    private int count;

    Counter add(int count) {
        this.count += count;
        return this;
    }

    int total() {
        return count;
    }
}

Counter c = new Counter().add(2).add(5);
System.out.println(c.total());`, [[2, '`private` means only code inside this class can touch the field.'], [5, 'Left: the field. Right: the parameter.'], [6, 'Returning the object lets calls be chained.'], [10, 'No clash here, so `count` already means `this.count`.']], '7'),
        note('mistake', 'Forgetting this', "`Account(String owner) { owner = owner; }` compiles, but it only assigns the parameter to itself. The field stays `null`."),
        h('Constructors in detail'),
        p("If you write no constructor, Java supplies an empty **default constructor**. As soon as you write any constructor, that free one disappears."),
        p("Two things in the next example come from later lectures. `final` on a field means it can be set once and never changed. `throw new IllegalArgumentException(...)` stops the constructor and reports that the caller passed a bad value."),
        code('Overloading and chaining', String.raw`class Course {
    private final String title;
    private final int hours;

    Course(String title) {
        this(title, 10);
    }

    Course(String title, int hours) {
        if (hours <= 0) throw new IllegalArgumentException("hours must be positive");
        this.title = title;
        this.hours = hours;
    }
}`, [[2, '`final` fields must be set exactly once, in the constructor.'], [6, '`this(...)` calls another constructor of the same class.'], [10, 'Reject bad data at the door, so no invalid object can exist.']]),
        hand("A constructor is the form you must fill in to get a new object. If the form rejects bad answers, then every object that exists is a good one, and the rest of your code never has to check again."),
        h('null and object lifetime'),
        p("A reference that points to nothing is `null`. Calling a method on it throws `NullPointerException`. Objects that nothing refers to are later removed by the **garbage collector**, so you never free memory by hand."),
        code('References', String.raw`Account first = new Account("Meera", 50);
Account second = first;
second.deposit(25);
System.out.println(first.balance);

first = null;
System.out.println(second.balance);`, [[2, 'No new object. Both names refer to one account.'], [6, 'Only removes one name. The object lives on through `second`.']], '75.0\n75.0'),
        note('remember', 'Four ideas of OOP', "**Encapsulation** hides data behind methods. **Inheritance** reuses another class. **Polymorphism** lets one call behave differently per object. **Abstraction** shows what something does and hides how."),
        h('Designing a class step by step'),
        { t: 'steps', items: [
          { title: 'Find the nouns', text: "In \"a library lends books to members\", the likely classes are `Library`, `Book` and `Member`." },
          { title: 'Give each its data', text: "A book has a title, an author and whether it is available." },
          { title: 'Give each its actions', text: "A book can be lent and returned. Those become methods." },
          { title: 'Protect the rules', text: "A book that is already lent cannot be lent again. The method checks this." },
        ] },
        code('The Book class', String.raw`class Book {
    private final String title;
    private boolean available = true;

    Book(String title) {
        this.title = title;
    }

    boolean lend() {
        if (!available) return false;
        available = false;
        return true;
    }

    void giveBack() {
        available = true;
    }

    String title() {
        return title;
    }
}

Book book = new Book("Clean Code");
System.out.println(book.lend());
System.out.println(book.lend());
book.giveBack();
System.out.println(book.lend());`, [[3, 'A field can have a starting value.'], [10, 'The rule is enforced inside the object.'], [26, 'The second attempt is refused.']], 'true\nfalse\ntrue'),
        h('toString and equals'),
        p("Every class silently starts with a few methods from a built-in class called `Object`. Two of them you will almost always want to replace. `toString` decides how the object prints. `equals` decides when two objects count as the same value. Until you replace it, `equals` behaves like `==`: only the very same object is equal."),
        code('Replacing both', String.raw`class Seat {
    private final String row;
    private final int number;

    Seat(String row, int number) {
        this.row = row;
        this.number = number;
    }

    @Override
    public boolean equals(Object other) {
        return other instanceof Seat s
                && row.equals(s.row)
                && number == s.number;
    }

    @Override
    public int hashCode() {
        return java.util.Objects.hash(row, number);
    }

    @Override
    public String toString() {
        return row + number;
    }
}

Seat a = new Seat("B", 7);
Seat b = new Seat("B", 7);
System.out.println(a == b);
System.out.println(a.equals(b));
System.out.println(a);`, [[10, '`@Override` asks the compiler to check that you really replace an existing method.'], [12, '"Is the other thing a Seat? If so, call it `s`."'], [18, 'Whenever you write `equals`, write `hashCode` from the same fields. It is a number that map and set collections use to find the object.'], [23, 'Printing an object calls this.']], 'false\ntrue\nB7'),
        h3('Copying an object'),
        p("`Account second = first;` copies the reference, so there is still one account. When you need an independent one, say how to build it. A **copy constructor** is the clearest way."),
        ex('A real copy', String.raw`class Point {
    int x, y;

    Point(int x, int y) {
        this.x = x;
        this.y = y;
    }

    Point(Point other) {
        this(other.x, other.y);
    }
}

Point home = new Point(1, 2);
Point alias = home;
Point copy = new Point(home);

home.x = 99;
System.out.println(alias.x + " " + copy.x);`, [['Point(Point other)', 'Builds a new object from the values of an existing one.'], ['Point alias = home', 'A second name, not a second object.']], '99 1'),
        cells('After home.x = 99', [{ label: 'home and alias', cells: ['x: 99', 'y: 2'], highlight: [0] }, { label: 'copy', cells: ['x: 1', 'y: 2'] }]),
        p("If a field is itself an object, such as a list, copying the reference still shares that list. Copying only the top level is a **shallow copy**. Copying the things inside as well is a **deep copy**."),
        h('Printing an object'),
        p("Printing an object shows something like `Book@1b6d3586` unless the class overrides `toString`. Add `@Override public String toString()` that returns the useful fields."),
        h('Objects working together'),
        p("A program is rarely one class. Objects hold references to other objects and ask them to do things. Here a `Member` borrows the `Book` class from above, so the lending rule stays in one place."),
        ex('A member borrows a book', String.raw`class Member {
    private final String name;
    private Book borrowed;

    Member(String name) {
        this.name = name;
    }

    String borrow(Book book) {
        if (borrowed != null) return name + " already has a book";
        if (!book.lend()) return book.title() + " is not available";
        borrowed = book;
        return name + " took " + book.title();
    }
}

Book book = new Book("Clean Code");
Member asha = new Member("Asha");
Member ravi = new Member("Ravi");

System.out.println(asha.borrow(book));
System.out.println(ravi.borrow(book));
System.out.println(asha.borrow(book));`, [['private Book borrowed', 'A field can refer to another object. It starts as null.'], ['borrowed != null', 'This member rule.'], ['!book.lend()', 'The book decides whether it can be lent.']], String.raw`Asha took Clean Code
Clean Code is not available
Asha already has a book`),
        seq('The first two calls', ['main', 'Member asha', 'Member ravi', 'Book'], [[0, 1, 'borrow(book)'], [1, 3, 'lend()'], [3, 1, 'true', true], [0, 2, 'borrow(book)'], [2, 3, 'lend()'], [3, 2, 'false', true]], 'Both members hold a reference to the same book, so the second one sees that it is already out.'),
        table('Common mistakes', ['Symptom', 'Cause', 'Fix'], [
          ['`NullPointerException` on a field', 'The field was never assigned, or `this.` was forgotten', 'Assign it in the constructor'],
          ['Constructor never runs', 'It has a return type, such as `void Account(...)`, so it is an ordinary method', 'Remove the return type'],
          ['All objects show the same value', 'The field was declared `static`', 'Remove `static` for per-object data'],
          ['`Cannot find symbol` on `new Account()`', 'You wrote a constructor with parameters, so the default one is gone', 'Pass the arguments, or add a second constructor'],
        ]),
        note('info', 'Try it yourself', "Create a `Rectangle` class with `area()` and `perimeter()`, reject negative sides in the constructor, and keep an array of three rectangles. Print the largest area."),
        hand("Ask of every field: should the outside world be able to change this directly? Usually the answer is no."),
        quiz('When does a constructor run?', ['When the class file is compiled', 'When `new` creates an object', 'When the program ends', 'Only when called like a normal method'], 1, 'A constructor initialises each new object.'),
        quiz('A class declares only `Book(String title)`. What does `new Book()` do?', ['Creates a book with a null title', 'Uses the default constructor', 'Fails to compile', 'Throws at run time'], 2, 'The default constructor is added only when you declare none.'),
        qa(['What is the difference between a class and an object?', 'A class is the definition. An object is an instance of it living in memory with its own field values.'],
          ['What is `this`?', 'A reference to the current object. It is used to reach fields that a parameter hides, to chain constructors and to pass the object elsewhere.']),
        keys('A class is a blueprint and `new` builds objects', 'Constructors initialise objects and can chain with `this(...)`', 'Several references can point to one object', 'The garbage collector removes unreachable objects'),
      ],
    },
    {
      id: 'static-final-access', title: 'Access Modifiers, static and final', minutes: 18, part: 'Part 2 · Object oriented Java',
      summary: 'Protect your data and understand what belongs to the class itself.',
      blocks: [
        h('Who can see what'),
        p("An **access modifier** controls which code may use a class member. Java also groups classes into **packages**, which are folders with a name such as `com.jobready.billing`."),
        table('Access levels', ['Modifier', 'Same class', 'Same package', 'Subclass elsewhere', 'Everywhere'], [
          ['`private`', 'Yes', 'No', 'No', 'No'],
          ['(none)', 'Yes', 'Yes', 'No', 'No'],
          ['`protected`', 'Yes', 'Yes', 'Yes', 'No'],
          ['`public`', 'Yes', 'Yes', 'Yes', 'Yes'],
        ]),
        h('Encapsulation'),
        p("**Encapsulation** simply means keeping the data inside and letting outsiders use it only through methods you wrote. The benefit is practical: if a balance is ever wrong, only the few methods inside that one class could have done it."),
        code('Private data, public behaviour', String.raw`public class Wallet {
    private long paise;

    public void add(long amount) {
        if (amount <= 0) throw new IllegalArgumentException("amount must be positive");
        paise += amount;
    }

    public long balance() {
        return paise;
    }
}`, [[2, 'No outside code can write to this field.'], [5, 'The rule lives in one place and cannot be skipped.'], [9, 'Read access only. There is no setter.']]),
        analogy('An ATM', "You can deposit and check the balance through the buttons. You cannot reach inside and rearrange the cash."),
        graph('Where the walls are', [['same', 'same class', 15, 50, 'green'], ['pkg', 'same package', 45, 20, 'cyan'], ['sub', 'subclass in another package', 45, 80, 'violet'], ['all', 'any other class', 85, 50, 'gray']], [['pkg', 'same', 'package, protected, public'], ['sub', 'same', 'protected, public'], ['all', 'same', 'public only']], 'Each arrow lists which members that code may use.'),
        ex('What the compiler says when you cross a wall', String.raw`Wallet wallet = new Wallet();
wallet.add(500);
System.out.println(wallet.balance());
// wallet.paise = 1_000_000;`, [['wallet.add(500)', 'Allowed: `add` is public.'], ['wallet.paise', 'Remove the slashes and javac reports: paise has private access in Wallet.']], '500'),
        p("This example uses the `Wallet` class shown just below. Access control is checked while compiling. It is a tool for organising code and preventing accidents, not a security lock against attackers."),
        table('Choosing a modifier', ['The member is', 'Use'], [
          ['A field', '`private`, nearly always'],
          ['A helper method only this class calls', '`private`'],
          ['Something classes in the same feature share', 'No modifier (package-private)'],
          ['A hook that subclasses are meant to use', '`protected`'],
          ['What the class promises to the rest of the program', '`public`'],
        ]),
        h('static: belongs to the class'),
        p("A `static` field has **one copy** shared by all objects. A `static` method runs without any object, so it cannot use instance fields or `this`."),
        p("So far every field belonged to an object. Some facts belong to the whole class instead: how many tickets have been issued is not a property of any single ticket."),
        code('Counting objects', String.raw`class Ticket {
    private static int issued = 0;
    private final int number;

    Ticket() {
        issued++;
        number = issued;
    }

    static int issued() {
        return issued;
    }

    int number() {
        return number;
    }
}

public class Desk {
    public static void main(String[] args) {
        Ticket first = new Ticket();
        Ticket second = new Ticket();
        System.out.println(first.number() + " " + second.number());
        System.out.println(Ticket.issued());
    }
}`, [[2, 'Shared by every Ticket.'], [3, 'Each ticket keeps its own number.'], [10, 'A static method: call it on the class.'], [24, 'No object is needed.']], '1 2\n2'),
        hand("Picture a classroom. Each student has their own notebook (instance field). There is one whiteboard on the wall (static field). If anyone writes on the whiteboard, everyone sees it."),
        cells('Memory after two tickets', [{ label: 'Ticket class', cells: ['issued = 2'], highlight: [0] }, { label: 'first', cells: ['number = 1'] }, { label: 'second', cells: ['number = 2'] }]),
        h('final'),
        table('What final means in each place', ['On', 'Effect'], [
          ['Variable', 'Cannot be reassigned'],
          ['Field', 'Assigned once, in the declaration or constructor'],
          ['Method', 'Subclasses cannot override it'],
          ['Class', 'Cannot be extended (`String` is final)'],
        ]),
        table('Static and instance members', ['', 'Instance', 'Static'], [
          ['How many copies', 'One per object', 'One per class'],
          ['Call it as', '`ticket.number()`', '`Ticket.issued()`'],
          ['Can use `this`', 'Yes', 'No'],
          ['Typical use', 'Data and behaviour of one thing', 'Constants, counters, factory and helper methods'],
        ]),
        h3('Static factory methods'),
        p("A very common use of `static` is a method that builds and returns an object. Unlike a constructor it has a name, so it can say what the arguments mean, and it can reject or reuse values."),
        ex('Two clearly named ways to build a value', String.raw`final class Distance {
    private final int metres;

    private Distance(int metres) { this.metres = metres; }

    static Distance ofMetres(int m) { return new Distance(m); }

    static Distance ofKilometres(int km) { return new Distance(km * 1000); }

    int metres() { return metres; }
}

System.out.println(Distance.ofKilometres(2).metres());
System.out.println(Distance.ofMetres(2).metres());`, [['private Distance', 'Outside code cannot call the constructor directly.'], ['ofKilometres', 'The name states the unit. Two constructors taking one int each could not both exist.']], String.raw`2000
2`),
        p("The next example uses a **list**, which is like an array that can grow. `add` puts a value at the end. The collections lecture covers it fully."),
        code('final does not freeze the object', String.raw`final java.util.List<String> skills = new java.util.ArrayList<>();
skills.add("Java");
skills.add("SQL");
System.out.println(skills);
// skills = new java.util.ArrayList<>();  would not compile

static final int MAX_ATTEMPTS = 5;`, [[2, 'Changing the contents is allowed.'], [5, 'Pointing the variable elsewhere is not.'], [7, 'A constant: `static final` with an UPPER_CASE name, declared inside a class.']], '[Java, SQL]'),
        hand("`final` locks the arrow, not the thing it points to. Your variable will always point to the same list, but anyone holding that list can still add to it."),
        h('Making an object truly unchangeable'),
        p("An **immutable** object cannot change after it is built. `String` is one. Immutable objects are safe to share: nobody can surprise you by editing them, and threads can read them freely. To change something, you create a new object."),
        { t: 'steps', items: [
  { title: 'Make the class `final`', text: "No subclass can add changeable behaviour." },
  { title: 'Make fields `private final`', text: "Set once in the constructor." },
  { title: 'Offer no setters', text: "A \"change\" method returns a new object instead." },
  { title: 'Copy changeable inputs', text: "A list passed in could still be edited by the caller, so keep your own copy with `List.copyOf`." },
] },
        code('A change returns a new object', String.raw`final class Price {
    private final long paise;

    Price(long paise) { this.paise = paise; }

    Price plus(long extra) {
        return new Price(paise + extra);
    }

    long paise() { return paise; }
}

Price base = new Price(500);
Price withTax = base.plus(90);
System.out.println(base.paise() + " " + withTax.paise());`, [[7, 'The old object is left alone.'], [15, 'Anyone still holding `base` sees the original value.']], '500 590'),
        h('Initialisation order'),
        flow('What runs first', [['static fields and blocks', 'once, when the class loads'], ['instance fields', 'for each new object'], ['constructor body', 'after the fields']]),
        ex('Watch initialisation happen', String.raw`class Setup {
    static int shared = log("static field");

    static {
        log("static block");
    }

    int own = log("instance field");

    Setup() {
        log("constructor");
    }

    static int log(String what) {
        System.out.println(what);
        return 0;
    }
}

new Setup();
System.out.println("---");
new Setup();`, [['static int shared', 'Runs when the class is first used.'], ['static {', 'A static block: extra one-time setup, in the order written.'], ['int own', 'Runs again for every object, before the constructor body.']], String.raw`static field
static block
instance field
constructor
---
instance field
constructor`),
        h('Packages in practice'),
        p("Two classes can share a short name, such as `Date`, if they sit in different packages. The package is the surname that tells them apart."),
        code('Package and import lines', String.raw`package com.jobready.billing;

import java.util.List;
import static java.lang.Math.max;

public class Invoice {
    public int largest(List<Integer> amounts) {
        int best = 0;
        for (int amount : amounts) best = max(best, amount);
        return best;
    }
}`, [[1, 'First line of the file. The folders must be com/jobready/billing.'], [3, 'Use `List` without writing java.util every time.'], [4, 'A static import lets you call `max` without `Math.`.']]),
        h3('Walkthrough: where a package file lives'),
        tree('Folders mirror the package name', { label: 'src/main/java', children: [{ label: 'com/jobready', children: [{ label: 'billing', sub: 'package com.jobready.billing', children: [{ label: 'Invoice.java' }, { label: 'TaxRule.java', sub: 'no modifier: seen only in billing' }] }, { label: 'users', sub: 'package com.jobready.users', children: [{ label: 'User.java' }] }] }] }),
        table('What can User.java reach in billing?', ['Declaration in billing', 'Reachable from `com.jobready.users`?'], [
          ['`public class Invoice`', 'Yes, after `import com.jobready.billing.Invoice;`'],
          ['`class TaxRule` (no modifier)', 'No: `TaxRule is not public ... cannot be accessed from outside package`'],
          ['A `public` method inside `TaxRule`', 'No, the class itself is hidden'],
          ['A package-private method inside `Invoice`', 'No'],
        ]),
        p("`com.jobready` and `com.jobready.billing` are two unrelated packages as far as access is concerned. The folder nesting is only naming. There is no special permission between a package and its \"sub-package\"."),
        h('Getters and setters: think before adding them'),
        { t: 'compare', left: { title: 'A setter for everything', tone: 'bad', lang: 'java', code: 'account.setBalance(account.getBalance() - 500);\n// any code can break the rules' }, right: { title: 'Behaviour with rules', tone: 'good', lang: 'java', code: 'account.withdraw(500);\n// the account checks the balance itself' } },
        p("A getter is fine when others need to read a value. A setter should exist only when changing that value freely is truly safe. This idea is often called **tell, do not ask**."),
        h('Utility classes'),
        code('A class that only holds static helpers', String.raw`public final class Gst {
    public static final int RATE = 18;

    private Gst() {}

    public static long addTo(long paise) {
        return paise + paise * RATE / 100;
    }
}`, [[1, 'final: nobody should extend a bag of helpers.'], [4, 'A private constructor stops anyone creating an object.'], [6, 'Called as `Gst.addTo(1000)`.']]),
        note('mistake', 'Static mutable state', "A changeable static field is shared by the whole program. It makes tests depend on each other and breaks with many threads. Keep static fields for constants where you can."),
        table('Common mistakes', ['Symptom', 'Cause', 'Fix'], [
          ['`non-static variable cannot be referenced from a static context`', 'A static method such as `main` touched an instance field', 'Create an object first, or pass the value in'],
          ['`cannot assign a value to final variable`', 'Reassigning a final', 'Use a new variable, or drop `final` if it truly changes'],
          ['A counter keeps its value between tests', 'Changeable static field', 'Make it an instance field'],
          ['Outside code changed your private list', 'A getter returned the real list', 'Return `List.copyOf(list)`'],
        ]),
        note('info', 'Try it yourself', "Write a `Temperature` class with a private value, a constructor that rejects anything below -273.15, and methods that return Celsius and Fahrenheit. Add no setter."),
        hand("Start every field as `private final`. Relax it only when you have a reason."),
        quiz('Which member can a static method use directly?', ['An instance field', '`this`', 'A static field', 'An instance method'], 2, 'There is no current object inside a static method.'),
        quiz('A field is declared `private`. Who can read it directly?', ['Any class in the package', 'Only code inside the same class', 'Subclasses', 'Everyone'], 1, '`private` limits access to the declaring class.'),
        qa(['Why is `main` static?', 'The JVM can call it without first creating an object of the class. Since Java 25, `main` may also be an instance method, in which case the JVM creates the object first using a no-argument constructor.'],
          ['Difference between `final`, `finally` and `finalize`?', '`final` restricts reassignment, overriding or extension. `finally` is the block that runs after try and catch. `finalize` was an old cleanup hook that is deprecated for removal.']),
        keys('Keep fields private and expose behaviour', '`static` is one per class, not one per object', '`final` stops reassignment, not mutation', 'Static initialisation happens once'),
      ],
    },
    {
      id: 'inheritance-polymorphism', title: 'Inheritance and Polymorphism', minutes: 19, part: 'Part 2 · Object oriented Java',
      summary: 'Reuse a class, override behaviour and let objects decide what runs.',
      blocks: [
        h('Inheritance'),
        p("With `extends`, a **subclass** receives the fields and methods of a **superclass** and can add or change behaviour. It models an **is-a** relationship: a manager is an employee."),
        p("Suppose managers and interns both have a name and a payslip. Copying that code into each class means fixing every bug several times. Instead, put the shared part in one parent class and let each child state only what is different."),
        code('extends and super', String.raw`class Employee {
    protected final String name;

    Employee(String name) {
        this.name = name;
    }

    double monthlyPay() {
        return 40000;
    }

    String describe() {
        return name + " earns " + monthlyPay();
    }
}

class Manager extends Employee {
    Manager(String name) {
        super(name);
    }

    @Override
    double monthlyPay() {
        return super.monthlyPay() + 25000;
    }
}`, [[17, 'Manager gets everything Employee has.'], [19, '`super(...)` runs the parent constructor first.'], [22, '`@Override` makes the compiler check that you really replace a parent method.'], [24, '`super.monthlyPay()` reuses the parent version.']]),
        tree('A small hierarchy', { label: 'Object', sub: 'root of all classes', children: [{ label: 'Employee', children: [{ label: 'Manager' }, { label: 'Intern' }] }, { label: 'String' }] }),
        hand("`super` means \"my parent's side of me\". In a constructor, `super(name)` lets the parent set up its own fields first. In a method, `super.monthlyPay()` runs the parent's version so you can build on it."),
        table('What Manager ends up with', ['Member', 'Where it comes from'], [
  ['`name`', 'Inherited from `Employee`'],
  ['`describe()`', 'Inherited, unchanged'],
  ['`monthlyPay()`', 'Overridden by `Manager`'],
  ['`Manager(String)`', 'Its own. Constructors are never inherited'],
]),
        h3('What one Manager object looks like inside'),
        p("A `Manager` is a single object, not a Manager plus a separate Employee. It holds the fields of every class in its chain, and for each method call Java looks for the closest version, starting at the object's own class."),
        layers('One object, three levels', [['Manager part', 'overrides monthlyPay()'], ['Employee part', 'field name, describe(), monthlyPay()'], ['Object part', 'toString(), equals(), hashCode()']], 'The search for a method goes from the top layer downwards and stops at the first match.'),
        ex('Adding a second child without touching the parent', String.raw`class Intern extends Employee {
    Intern(String name) {
        super(name);
    }

    @Override
    double monthlyPay() {
        return 15000;
    }
}

Employee e = new Intern("Tara");
System.out.println(e.describe());`, [['super(name)', 'The parent stores the name.'], ['return 15000', 'Replaces the parent rule completely, without calling super.']], 'Tara earns 15000.0'),
        h('Polymorphism'),
        p("A variable of the parent type can hold any child object. When you call an overridden method, the **actual object** decides which version runs. This is **dynamic dispatch**."),
        hand("There are two types in play. The type on the left (`Employee e`) decides what you are **allowed to call**. The object that was actually created decides **which code runs**."),
        code('One call, different results', String.raw`Employee[] team = { new Employee("Ira"), new Manager("Kabir") };

for (Employee e : team) {
    System.out.println(e.describe());
}`, [[1, 'Both fit in an Employee array.'], [4, '`describe` calls `monthlyPay`, and each object uses its own version.']], 'Ira earns 40000.0\nKabir earns 65000.0'),
        { t: 'steps', items: [
  { title: 'The compiler checks', text: "`e` is declared as `Employee`. Does `Employee` have `describe`? Yes, so it compiles." },
  { title: 'The JVM looks at the object', text: "For the second element the object is a `Manager`." },
  { title: '`describe` is inherited', text: "The parent's code runs." },
  { title: 'It calls `monthlyPay`', text: "The search starts again at `Manager`, finds the override and returns 65000.0." },
] },
        flow('Finding the method to run', [['e.describe()', 'object is a Manager'], ['Manager', 'no describe here'], ['Employee', 'describe found, runs'], ['monthlyPay()', 'Manager has its own, so that one runs']]),
        analogy('A play button', "The same button plays a song, a video or a podcast. You press one thing and the item knows what to do."),
        h3('Why this is worth having'),
        p("The loop above never asks \"are you a manager?\". Without polymorphism you would write a chain of type checks, and every new kind of employee would mean finding and editing each such chain."),
        { t: 'compare', left: { title: 'Checking types by hand', tone: 'bad', lang: 'java', code: "if (e instanceof Manager) {\n    pay = 65000;\n} else if (e instanceof Intern) {\n    pay = 15000;\n} else {\n    pay = 40000;\n}\n// repeated wherever pay is needed" }, right: { title: 'Letting the object answer', tone: 'good', lang: 'java', code: "pay = e.monthlyPay();\n\n// a new subclass brings\n// its own answer with it" } },
        ex('A total that works for kinds not yet written', String.raw`static double payroll(Employee[] team) {
    double total = 0;
    for (Employee member : team) {
        total += member.monthlyPay();
    }
    return total;
}

Employee[] team = { new Employee("Ira"), new Manager("Kabir"), new Intern("Tara") };
System.out.println(payroll(team));`, [['Employee[] team', 'The method knows only the parent type.'], ['member.monthlyPay()', 'Each object runs its own version.']], '120000.0'),
        table('Walking the loop', ['Element', 'Declared type', 'Real object', 'Version that runs', '`total` after'], [
          ['0', '`Employee`', '`Employee`', '`Employee.monthlyPay`', '40000.0'],
          ['1', '`Employee`', '`Manager`', '`Manager.monthlyPay`', '105000.0'],
          ['2', '`Employee`', '`Intern`', '`Intern.monthlyPay`', '120000.0'],
        ]),
        h('Overloading versus overriding'),
        table('Do not mix them up', ['', 'Overloading', 'Overriding'], [
          ['Where', 'Usually the same class', 'Parent and child'],
          ['Signature', 'Different parameters', 'Same name and parameters'],
          ['Decided', 'At compile time', 'At run time'],
        ]),
        code('Fields and static methods are not polymorphic', String.raw`class Parent {
    String kind = "parent";
    static String who() { return "Parent"; }
    String hello() { return "from parent"; }
}

class Child extends Parent {
    String kind = "child";
    static String who() { return "Child"; }
    @Override String hello() { return "from child"; }
}

Parent x = new Child();
System.out.println(x.kind);
System.out.println(x.who());
System.out.println(x.hello());`, [[14, 'Fields are chosen by the variable type.'], [15, 'Static methods too. This is called hiding. Avoid calling them through an object.'], [16, 'Instance methods use the real object.']], 'parent\nParent\nfrom child'),
        h('Casting and instanceof'),
        code('Safe downcast', String.raw`Employee someone = new Manager("Zoya");

if (someone instanceof Manager boss) {
    System.out.println(boss.monthlyPay());
}`, [[3, 'Checks the type and gives you a typed variable in one step (Java 16). A wrong plain cast throws ClassCastException.']], '65000.0'),
        h3('What a bad cast looks like'),
        p("Casting does not convert an object into something else. It only tells the compiler to trust you about what the object already is. If you are wrong, the JVM stops the program."),
        ex('The cast that fails', String.raw`Employee plain = new Employee("Ira");
Manager boss = (Manager) plain;`, [['(Manager) plain', 'Compiles, because a variable of type Employee could hold a Manager. This one does not.']], String.raw`Exception in thread "main" java.lang.ClassCastException:
class Employee cannot be cast to class Manager`),
        graph('Casting direction', [['o', 'Object', 50, 10, 'gray'], ['e', 'Employee', 50, 50, 'cyan'], ['m', 'Manager', 50, 90, 'green']], [['m', 'e', 'up: always safe, automatic'], ['e', 'o', 'up']], 'Going down the picture needs a cast and can fail. Check with instanceof first.'),
        note('tip', 'Prefer composition', "Inherit only for a true is-a relationship. If a `Car` needs an engine, give it an `Engine` field. This is **composition**, and it is easier to change."),
        code('Calling something only the child has', String.raw`class Dog {
    String sound() { return "Woof"; }
}

class GuideDog extends Dog {
    String guide() { return "Crossing now"; }
}

Dog d = new GuideDog();
// d.guide();  does not compile: Dog has no guide()
System.out.println(((GuideDog) d).guide());`, [[9, 'A child object stored in a parent variable. This is always safe.'], [11, 'A cast tells the compiler to treat it as the child. It fails at run time if the object is not one.']], 'Crossing now'),
        h('The order of construction'),
        code('Parents are built first', String.raw`class Base {
    Base() { System.out.println("Base"); }
}

class Middle extends Base {
    Middle() { System.out.println("Middle"); }
}

class Leaf extends Middle {
    Leaf() { System.out.println("Leaf"); }
}

new Leaf();`, [[6, 'An invisible `super()` runs before this line.'], [13, 'Creating the child runs the whole chain, top down.']], 'Base\nMiddle\nLeaf'),
        h('Rules for overriding'),
        table('What the child method may do', ['Part', 'Rule'], [
          ['Name and parameters', 'Must be identical'],
          ['Return type', 'Same, or a more specific type'],
          ['Access', 'Same or more open, never more private'],
          ['Checked exceptions', 'Same, narrower or none'],
          ['`final`, `static`, `private` methods', 'Cannot be overridden'],
        ]),
        h3('Every class already has a parent: Object'),
        table('Methods every object inherits', ['Method', 'Default behaviour', 'Override it when'], [
          ['`toString()`', 'Class name, `@`, a hex number', 'Always for classes you log or debug'],
          ['`equals(Object)`', 'Same object only', 'Two different objects can mean the same value'],
          ['`hashCode()`', 'A number tied to the identity', 'You override `equals`'],
          ['`getClass()`', 'The real class of the object', 'Never, it is final'],
        ]),
        ex('A pitfall: calling an overridable method from a constructor', String.raw`class Shape {
    Shape() {
        System.out.println("Creating " + name());
    }

    String name() { return "shape"; }
}

class Circle extends Shape {
    private final String label = "circle";

    @Override
    String name() { return label; }
}

new Circle();`, [['name()', 'Dispatches to Circle, even though Circle is not finished yet.'], ['private final String label = "circle"', 'Assigned only after the parent constructor returns. It is declared with a literal, so the compiler treats it as a constant and the value is already visible.']], 'Creating circle'),
        p("Change that line to `label = \"circle\".trim();` and the output becomes `Creating null`, because the field is no longer a compile time constant and has not been assigned yet. The lesson: do not call methods that a child can override from a constructor."),
        h('Composition in code'),
        code('A car has an engine', String.raw`interface Engine {
    String start();
}

class ElectricEngine implements Engine {
    public String start() { return "silent start"; }
}

class Car {
    private final Engine engine;

    Car(Engine engine) {
        this.engine = engine;
    }

    String drive() {
        return engine.start() + ", moving";
    }
}`, [[10, 'The car holds an engine, it is not a kind of engine.'], [12, 'Pass in any engine. Swapping it needs no change here. Interfaces are the next lecture.']]),
        h3('The same idea, two ways'),
        table('Inheritance or composition', ['Question', 'Inheritance (`extends`)', 'Composition (a field)'], [
          ['The relationship', 'is-a', 'has-a'],
          ['Chosen', 'While writing the code', 'Can be swapped while running'],
          ['A change in the other class', 'Can silently change your behaviour', 'Only its public methods affect you'],
          ['How many', 'One parent', 'As many parts as you like'],
        ]),
        table('Common mistakes', ['Symptom', 'Cause', 'Fix'], [
          ['`constructor Employee in class Employee cannot be applied to given types`', 'The parent has no no-argument constructor and you did not call `super(...)`', 'Call `super(name)` first'],
          ['Your override is never called', 'Different parameter type, so you overloaded', 'Add `@Override` and read the error'],
          ['`attempting to assign weaker access privileges`', 'The child made a method more private', 'Use the same or a wider modifier'],
          ['A field shows the parent value', 'Fields are not overridden', 'Use a method instead of a second field'],
        ]),
        note('info', 'Try it yourself', "Create `Shape` with an `area()` method, then `Circle` and `Square` that override it. Put them in one array and print the total area with a single loop."),
        hand("Java allows only one parent class. Interfaces, next lecture, fill that gap."),
        quiz('`Animal a = new Dog();` and Dog overrides `sound()`. Which runs for `a.sound()`?', ['The Animal version', 'The Dog version', 'Both', 'It does not compile'], 1, 'Overridden instance methods are chosen by the object at run time.'),
        quiz('Why use `@Override`?', ['It makes the method faster', 'It is required for any method', 'The compiler reports an error if nothing is actually overridden', 'It makes the method public'], 2, 'It catches typos and wrong parameter types.'),
        qa(['Can a constructor be overridden?', 'No. Constructors are not inherited. A subclass declares its own and calls a parent constructor with `super`.'],
          ['Why does Java not allow multiple class inheritance?', 'Two parents could give conflicting state and implementations, known as the diamond problem. Java allows many interfaces instead.']),
        keys('`extends` models is-a', '`super` reaches the parent', 'Instance methods are dispatched at run time', 'Favour composition when the relationship is has-a'),
      ],
    },
    {
      id: 'interfaces-abstract', title: 'Interfaces and Abstract Classes', minutes: 19, part: 'Part 2 · Object oriented Java',
      summary: 'Describe what something can do, and choose the right tool for shared behaviour.',
      blocks: [
        h('Interfaces are contracts'),
        p("An **interface** lists methods a class promises to provide. Code that depends on the interface works with any class that keeps the promise."),
        p("Suppose your app must tell a new user \"welcome\". Today by SMS, next month by email, in tests not at all. If the signup code names the SMS class directly, every change means editing it. If it only asks for \"something that can send a message\", you can hand it anything that can."),
        note('remember', 'What, not how', "An interface says **what** can be done and nothing about **how**. A class that writes `implements Notifier` is signing that contract, and the compiler refuses to build it until every promised method has a body."),
        code('Swappable implementations', String.raw`interface Notifier {
    void send(String message);

    default void sendAll(String... messages) {
        for (String m : messages) send(m);
    }
}

class EmailNotifier implements Notifier {
    public void send(String message) {
        System.out.println("Email: " + message);
    }
}

class SmsNotifier implements Notifier {
    public void send(String message) {
        System.out.println("SMS: " + message);
    }
}

Notifier channel = new SmsNotifier();
channel.sendAll("Code sent", "Welcome");`, [[2, 'No body. Implicitly public and abstract.'], [4, 'A `default` method (Java 8) has a body that classes inherit.'], [10, 'Implementations must be `public`.'], [21, 'Change this one line to switch the channel.']], 'SMS: Code sent\nSMS: Welcome'),
        hand("You cannot write `new Notifier()`, because a promise has no code to run. But a variable can be of type `Notifier`. It means: \"I do not care what is in here, as long as it can send\"."),
        { t: 'diagram', kind: 'graph', title: 'Code depends on the contract', nodes: [{ id: 'app', label: 'SignupService', x: 12, y: 50 }, { id: 'i', label: 'Notifier', x: 50, y: 50 }, { id: 'e', label: 'EmailNotifier', x: 86, y: 18 }, { id: 's', label: 'SmsNotifier', x: 86, y: 82 }], edges: [{ from: 'app', to: 'i', label: 'uses', directed: true }, { from: 'e', to: 'i', label: 'implements', directed: true }, { from: 's', to: 'i', label: 'implements', directed: true }] },
        analogy('Wall socket', "Any appliance with the right plug works. The socket does not care whether it powers a fan or a laptop."),
        h3('How the call finds its code'),
        p("When the compiler sees `channel.send(...)` it checks only that `Notifier` declares `send`. At run time the JVM looks at the object the variable actually refers to and runs that class's method. This is the same dynamic dispatch you saw with inheritance."),
        seq('channel.sendAll("Code sent", "Welcome")', ['caller', 'SmsNotifier object', 'Notifier default'], [[0, 1, 'sendAll(...)'], [1, 2, 'class has no sendAll, use the default'], [2, 1, 'send("Code sent")'], [2, 1, 'send("Welcome")']], 'The default method is written once in the interface and calls the method each class supplied.'),
        table('What may go inside an interface', ['Member', 'Has a body?', 'Called as'], [
          ['Abstract method', 'No', '`object.send(...)`'],
          ['`default` method', 'Yes', '`object.sendAll(...)`'],
          ['`static` method', 'Yes', '`Notifier.helper()`'],
          ['`private` method (Java 9)', 'Yes', 'Only from other methods in the interface'],
          ['Field', 'It is a constant (`public static final`)', '`Notifier.MAX_LENGTH`'],
        ]),
        h('Abstract classes'),
        p("An **abstract class** cannot be created directly. It can hold fields and finished methods, and leave some methods for subclasses."),
        code('Template with a gap', String.raw`abstract class Report {
    private final String title;

    Report(String title) {
        this.title = title;
    }

    final String render() {
        return "== " + title + " ==\n" + body();
    }

    abstract String body();
}

class SalesReport extends Report {
    SalesReport() {
        super("Sales");
    }

    String body() {
        return "Total: 42";
    }
}`, [[2, 'Abstract classes can keep state.'], [8, 'The fixed outline. `final` stops subclasses changing it.'], [12, 'Each subclass must fill this in.']]),
        table('Which one?', ['Question', 'Interface', 'Abstract class'], [
          ['Instance fields', 'No, only constants', 'Yes'],
          ['Constructors', 'No', 'Yes'],
          ['How many per class', 'Many', 'One'],
          ['Best for', 'A capability: Comparable, Runnable', 'Shared state and code among close relatives'],
        ]),
        hand("An abstract class is a half-built house: the walls and wiring are done, and each owner finishes the kitchen their own way. An interface is only the list of rooms a house must have."),
        flow('What report.render() does', [['render()', 'written once in Report'], ['title', 'from the parent field'], ['body()', 'the child fills the gap'], ['result', 'both joined']]),
        ex('Using the template', String.raw`Report report = new SalesReport();
System.out.println(report.render());`, [['Report report', 'The abstract class works as a variable type.'], ['render()', 'The parent method runs and calls the child body() to fill the gap.']], String.raw`== Sales ==
Total: 42`),
        p("This shape has a name: the **template method** pattern. The parent fixes the order of the steps, and each child supplies only the parts that differ. Frameworks use it often."),
        h('The two together'),
        p("Interfaces and abstract classes are often used side by side: the interface is the public promise, and an abstract class saves close relatives from repeating code. Compare them in one small design."),
        code('One promise, shared code, two relatives', String.raw`interface Payable {
    long amountDue();
}

abstract class Staff implements Payable {
    protected final String name;
    Staff(String name) { this.name = name; }
}

class Salaried extends Staff {
    Salaried(String name) { super(name); }
    public long amountDue() { return 50_000; }
}

class Hourly extends Staff {
    private final int hours;
    Hourly(String name, int hours) { super(name); this.hours = hours; }
    public long amountDue() { return hours * 300L; }
}

class Vendor implements Payable {
    public long amountDue() { return 12_000; }
}

Payable[] bills = { new Salaried("Ira"), new Hourly("Dev", 40), new Vendor() };
long total = 0;
for (Payable b : bills) total += b.amountDue();
System.out.println(total);`, [[1, 'The promise: anything payable can say what is due.'], [5, 'Shared state (`name`) lives in the abstract class, which leaves `amountDue` unwritten.'], [21, 'A vendor is not staff, yet it can still be paid.'], [27, 'The loop needs only the interface.']], '74000'),
        tree('Who is related to whom', { label: 'Payable', sub: 'interface', children: [{ label: 'Staff', sub: 'abstract, holds name', children: [{ label: 'Salaried' }, { label: 'Hourly' }] }, { label: 'Vendor', sub: 'unrelated to staff' }] }),
        h3('Two defaults with the same name'),
        p("A class can implement many interfaces, so two of them may offer the same default method. Java refuses to guess. You override the method and say what you want."),
        ex('Resolving the clash', String.raw`interface Printer {
    default String status() { return "ready to print"; }
}

interface Scanner {
    default String status() { return "ready to scan"; }
}

class Copier implements Printer, Scanner {
    @Override
    public String status() {
        return Printer.super.status() + " and " + Scanner.super.status();
    }
}

System.out.println(new Copier().status());`, [['implements Printer, Scanner', 'Without the override below this does not compile.'], ['Printer.super.status()', 'Picks the default of one named interface.']], 'ready to print and ready to scan'),
        h('Functional interfaces'),
        p("An interface with exactly one abstract method is a **functional interface**. It can be written as a lambda, which you will meet in the streams lecture."),
        h('Programming to an interface'),
        p("Notice how `SignupService` below never mentions email or SMS. That is the point: it can be tested with a fake and extended with a new channel without editing it."),
        p("`List<String>` below means a growable list of text, and `ArrayList` is the usual class that provides it. Both are covered in the collections lecture."),
        code('The service receives what it needs', String.raw`class SignupService {
    private final Notifier notifier;

    SignupService(Notifier notifier) {
        this.notifier = notifier;
    }

    void register(String name) {
        notifier.send("Welcome " + name);
    }
}

class RecordingNotifier implements Notifier {
    final List<String> sent = new ArrayList<>();

    public void send(String message) {
        sent.add(message);
    }
}`, [[4, 'The dependency is handed in from outside.'], [13, 'A fake for tests: it remembers messages instead of sending them.']]),
        ex('Testing the service without sending anything', String.raw`RecordingNotifier fake = new RecordingNotifier();
SignupService service = new SignupService(fake);

service.register("Asha");

System.out.println(fake.sent);`, [['new SignupService(fake)', 'The service cannot tell the difference.'], ['fake.sent', 'The test can now check exactly what would have been sent.']], '[Welcome Asha]'),
        h('Interfaces from the Java library'),
        table('You will implement or receive these', ['Interface', 'Meaning', 'Method'], [
          ['`Comparable<T>`', 'Objects have a natural order', '`compareTo`'],
          ['`Comparator<T>`', 'An order defined outside the class', '`compare`'],
          ['`Runnable`', 'A piece of work', '`run`'],
          ['`AutoCloseable`', 'Can be closed by try with resources', '`close`'],
          ['`Iterable<T>`', 'Can be used in for-each', '`iterator`'],
        ]),
        p("The example uses a `record`, a one-line way to write a class that only holds values. The `<Version>` in angle brackets says what a version can be compared with: other versions."),
        h3('A second order, defined outside the class'),
        p("`Comparable` gives a class one natural order. When you need another order, or you cannot edit the class, write a `Comparator`: a separate object that compares two things."),
        ex('Sorting names by length', String.raw`String[] names = { "Meera", "Al", "Ravi" };

java.util.Arrays.sort(names);
System.out.println(String.join(" ", names));

java.util.Comparator<String> byLength = (a, b) -> Integer.compare(a.length(), b.length());
java.util.Arrays.sort(names, byLength);
System.out.println(String.join(" ", names));`, [['Arrays.sort(names);', 'Uses the natural order of String, which is alphabetical.'], ['(a, b) ->', 'A short way to implement the one method of Comparator. Read it as "given a and b".'], ['Arrays.sort(names, byLength)', 'Same data, a different rule.']], String.raw`Al Meera Ravi
Al Ravi Meera`),
        flow('What sort does with your rule', [['sort', 'picks two items'], ['compare(a, b)', 'your code'], ['negative, 0 or positive', 'the verdict'], ['reorder', 'repeat until sorted']], 'The sorting method was written years before your class existed. It works because it depends only on the interface.'),
        code('Natural order with Comparable', String.raw`record Version(int major, int minor) implements Comparable<Version> {
    public int compareTo(Version other) {
        int byMajor = Integer.compare(major, other.major);
        return byMajor != 0 ? byMajor : Integer.compare(minor, other.minor);
    }
}`, [[3, 'Negative, zero or positive: smaller, equal or larger.'], [4, 'Use the minor number only to break a tie.']]),
        p("To remember `compareTo`, read the sign as the position of `this`: negative means I come before the other one, positive means I come after, zero means we tie."),
        h3('Using the order you defined'),
        ex('Sorting versions', String.raw`Version[] releases = { new Version(2, 1), new Version(1, 9), new Version(2, 0) };
java.util.Arrays.sort(releases);

for (Version v : releases) {
    System.out.print(v.major() + "." + v.minor() + " ");
}`, [['Arrays.sort', 'It calls your compareTo to decide which comes first.']], '1.9 2.0 2.1'),
        table('Common mistakes', ['Symptom', 'Cause', 'Fix'], [
          ['`is not abstract and does not override abstract method`', 'A promised method is missing', 'Implement it, or declare the class `abstract`'],
          ['`attempting to assign weaker access privileges`', 'You left `public` off the implementing method', 'Interface methods are public, so yours must be too'],
          ['`ClassCastException ... cannot be cast to Comparable`', 'Sorting objects that define no order', 'Implement `Comparable` or pass a `Comparator`'],
          ['An interface with one implementation everywhere', 'Added out of habit', 'Add it when there is a second implementation or a test needs a fake'],
        ]),
        note('info', 'Try it yourself', "Define a `PaymentMethod` interface with `pay(int amount)`. Write two implementations and a checkout method that accepts either."),
        hand("When unsure, start with an interface. It keeps your options open."),
        quiz('Which statement about interfaces is correct?', ['A class can implement several', 'A class can implement only one', 'They can have instance fields', 'They can be created with `new` directly'], 0, 'Java supports multiple interface implementation.'),
        quiz('Can you write `new Report()` when Report is abstract?', ['Yes, always', 'Only inside the package', 'No', 'Only if it has no abstract methods'], 2, 'An abstract class cannot be instantiated.'),
        qa(['What happens if two interfaces give the same default method?', 'The class must override it and may choose one explicitly with `InterfaceName.super.method()`.'],
          ['Can an interface have private methods?', 'Yes, since Java 9, to share code between its default or static methods.']),
        keys('An interface describes behaviour', 'A class implements many interfaces but extends one class', 'Abstract classes can hold state', 'One abstract method makes an interface functional'),
      ],
    },
    {
      id: 'exceptions', title: 'Exceptions', minutes: 19, part: 'Part 3 · Core library',
      summary: 'Handle failures cleanly, know checked from unchecked, and never lose the cause.',
      blocks: [
        h('When things go wrong'),
        p("A file is missing, the network drops, a number is divided by zero. Java reports such problems by **throwing an exception**, an object that describes the failure. If nothing handles it, the thread stops and prints a **stack trace**."),
        p("Without exceptions, every method would need a special \"it failed\" return value, and every caller would have to remember to check it. An exception cannot be forgotten like that. It interrupts the normal flow and travels upwards until someone deals with it."),
        code('The same program with and without handling', String.raw`int[] marks = { 70, 80 };
try {
    System.out.println(marks[5]);
    System.out.println("never printed");
} catch (ArrayIndexOutOfBoundsException e) {
    System.out.println("No such position");
}
System.out.println("still running");`, [[3, 'The failure happens here.'], [4, 'The rest of the `try` block is skipped.'], [5, 'Control jumps to the matching `catch`.'], [8, 'After handling, the program carries on normally.']], 'No such position\nstill running'),
        tree('The family tree', { label: 'Throwable', children: [{ label: 'Error', sub: 'serious JVM trouble', children: [{ label: 'OutOfMemoryError' }] }, { label: 'Exception', sub: 'checked', children: [{ label: 'IOException' }, { label: 'RuntimeException', sub: 'unchecked' }] }] }),
        table('Checked and unchecked', ['', 'Checked', 'Unchecked'], [
          ['Parent', '`Exception`', '`RuntimeException`'],
          ['Compiler forces you to handle', 'Yes', 'No'],
          ['Typical meaning', 'Outside world failed', 'Bug or bad argument'],
          ['Examples', '`IOException`, `SQLException`', '`NullPointerException`, `IllegalArgumentException`'],
        ]),
        hand("Checked and unchecked is only about the compiler's attitude. For a checked exception it says \"show me your plan before I build this\". For an unchecked one it stays quiet, because the real fix is usually to correct the code."),
        h3('What happens inside a throw'),
        steps(
          ['Create the object', "`new` builds the exception, and it records the current chain of method calls. That record is the stack trace."],
          ['Stop the normal flow', "`throw` abandons the current line. Nothing after it in this block runs."],
          ['Search this method', "Is the line inside a `try` with a `catch` that matches the type, or a parent of the type? If so, jump there."],
          ['Otherwise leave the method', "The method's frame is discarded and the search repeats at the line that called it, running any `finally` blocks on the way."],
          ['Nobody caught it', "The thread ends and the JVM prints the trace."],
        ),
        ex('Watch the order', String.raw`public class Flow {
    static void inner() {
        System.out.println("inner start");
        throw new IllegalStateException("boom");
    }

    static void middle() {
        try {
            inner();
            System.out.println("after inner");
        } finally {
            System.out.println("middle cleanup");
        }
    }

    public static void main(String[] args) {
        try {
            middle();
        } catch (IllegalStateException e) {
            System.out.println("main caught " + e.getMessage());
        }
    }
}`, [['throw new', 'The journey starts here.'], ['"after inner"', 'Skipped, because inner did not return normally.'], ['finally', 'Runs on the way out even though middle does not catch.'], ['catch (IllegalStateException', 'The first matching handler up the chain.']], String.raw`inner start
middle cleanup
main caught boom`),
        h('try, catch, finally'),
        code('Handling a failure', String.raw`static int parsePort(String text) {
    try {
        return Integer.parseInt(text);
    } catch (NumberFormatException e) {
        System.out.println("Not a number: " + text);
        return 8080;
    } finally {
        System.out.println("checked");
    }
}

System.out.println(parsePort("abc"));`, [[2, 'Code that may fail.'], [4, 'Catch the specific type you can deal with.'], [7, 'Runs whether or not there was an exception, even after `return`.']], 'Not a number: abc\nchecked\n8080'),
        table('Asking an exception what happened', ['Call', 'Gives you'], [
  ['`e.getMessage()`', 'The short description'],
  ['`e.getClass().getSimpleName()`', 'The type, such as `NumberFormatException`'],
  ['`e.getCause()`', 'The exception that led to this one, or `null`'],
  ['`e.printStackTrace()`', 'Prints the whole trail. Fine while learning, use a logger in real services'],
]),
        h('try with resources'),
        p("Files and database connections must be closed. Declare them in the `try` brackets and Java closes them for you, in reverse order."),
        p("In this example `Path` is the location of a file and `BufferedReader` is an object that reads text from it line by line. Both come from the standard library."),
        code('Automatic closing', String.raw`static String firstLine(Path path) throws IOException {
    try (BufferedReader reader = Files.newBufferedReader(path)) {
        return reader.readLine();
    }
}`, [[1, '`throws` passes a checked exception to the caller.'], [2, 'The reader is closed automatically, even if reading fails.']]),
        { t: 'compare', left: { title: 'Closing by hand', tone: 'bad', lang: 'java', code: 'BufferedReader r = Files.newBufferedReader(path);\nString line = r.readLine(); // if this throws...\nr.close();                  // ...this never runs' }, right: { title: 'try with resources', tone: 'good', lang: 'java', code: 'try (var r = Files.newBufferedReader(path)) {\n    return r.readLine();\n} // closed on every path out' } },
        h3('When closing also fails'),
        p("A try with resources accepts several resources, separated by semicolons, and closes the last one opened first. If both the body and `close` throw, you receive the body's exception, and the one from `close` is attached to it as a **suppressed** exception. A `finally` block written by hand would lose the first and more useful one."),
        ex('Closing order, made visible', String.raw`record Door(String name) implements AutoCloseable {
    @Override
    public void close() {
        System.out.println("close " + name);
    }
}

try (Door front = new Door("front");
     Door back = new Door("back")) {
    System.out.println("inside");
}`, [['implements AutoCloseable', 'Anything with this interface can be used in the try brackets.'], ['Door back', 'Opened second, so closed first.']], String.raw`inside
close back
close front`),
        h('Throwing your own'),
        code('A meaningful custom exception', String.raw`class InsufficientBalanceException extends RuntimeException {
    InsufficientBalanceException(long wanted, long available) {
        super("Wanted " + wanted + " but only " + available);
    }
}

void withdraw(long amount) {
    if (amount > balance) throw new InsufficientBalanceException(amount, balance);
    balance -= amount;
}

try {
    loadProfile();
} catch (IOException e) {
    throw new IllegalStateException("Could not load profile", e);
}`, [[1, 'Extend RuntimeException for rule violations.'], [8, '`throw` raises the exception right here.'], [15, 'Pass `e` as the cause so the original stack trace survives.']]),
        flow('How an exception travels', [['method C', 'throws'], ['method B', 'no catch'], ['method A', 'catches'], ['continue', 'program lives']]),
        note('mistake', 'The silent catch', "An empty `catch` block hides the problem and makes it far harder to find. Handle it, log it or let it go up."),
        analogy('Fire alarm', "You do not tape over a ringing alarm. You either put out the fire or call someone who can."),
        layers('The call stack when C throws', [['C: throw', 'stops here at once'], ['B: no catch', 'also stops, passes it on'], ['A: catch', 'handles it'], ['main', 'never notices']], 'Methods below the catch carry on. Methods between the throw and the catch are abandoned.'),
        hand("When you wrap an exception in a new one, always hand over the old one too. It is like forwarding an email with the original attached. Without it, you know loading failed but not why."),
        h('Catching more than one'),
        code('Order and multi catch', String.raw`try {
    process(file);
} catch (FileNotFoundException e) {
    System.out.println("No such file");
} catch (IOException e) {
    System.out.println("Could not read: " + e.getMessage());
} catch (NumberFormatException | ArithmeticException e) {
    System.out.println("Bad data");
}`, [[3, 'Put the more specific type first. The other order does not compile.'], [5, 'Catches every other input and output failure.'], [7, 'One block for two unrelated types.']]),
        h('Checked or unchecked for your own types'),
        table('A quick decision', ['Situation', 'Choose'], [
          ['The caller passed a wrong argument', '`IllegalArgumentException`'],
          ['The object is in the wrong state for this call', '`IllegalStateException`'],
          ['A business rule was broken', 'Your own `RuntimeException`'],
          ['An expected outside failure the caller must plan for', 'A checked exception'],
        ]),
        code('A checked exception of your own', String.raw`class SeatTakenException extends Exception {
    SeatTakenException(String seat) {
        super("Seat " + seat + " is taken");
    }
}

static void book(String seat) throws SeatTakenException {
    if (seat.equals("A1")) throw new SeatTakenException(seat);
    System.out.println("Booked " + seat);
}

public static void main(String[] args) {
    try {
        book("B2");
        book("A1");
    } catch (SeatTakenException e) {
        System.out.println(e.getMessage());
    }
}`, [[1, 'Extending `Exception` (not `RuntimeException`) makes it checked.'], [7, 'The method must announce it.'], [16, 'And the caller must catch it or announce it too. Leave this out and the code does not compile.']], 'Booked B2\nSeat A1 is taken'),
        h3('Validating at the edge'),
        p("A useful pattern in real programs: check the input where it enters, throw with a message that names the bad value, and handle it in one place that can talk to the user."),
        ex('Check, throw, handle', String.raw`static int parseQuantity(String text) {
    int value;
    try {
        value = Integer.parseInt(text.strip());
    } catch (NumberFormatException e) {
        throw new IllegalArgumentException("Not a number: " + text, e);
    }
    if (value <= 0) {
        throw new IllegalArgumentException("Must be above zero: " + value);
    }
    return value;
}

for (String input : new String[] { " 3 ", "two", "-1" }) {
    try {
        System.out.println(parseQuantity(input));
    } catch (IllegalArgumentException e) {
        System.out.println(e.getMessage());
    }
}`, [['text.strip()', 'Forgive stray spaces.'], [', e);', 'Keeps the original failure as the cause.'], ['catch (IllegalArgumentException e) {', 'One handler for both kinds of bad input, and the loop carries on.']], String.raw`3
Not a number: two
Must be above zero: -1`),
        h('Reading a stack trace'),
        table('Exceptions you will meet most', ['Exception', 'Usual cause', 'Fix'], [
          ['`NullPointerException`', 'Calling something on `null`', 'Find which reference was never set'],
          ['`ArrayIndexOutOfBoundsException`', 'Index below 0 or at `length` and beyond', 'Check the loop bounds'],
          ['`NumberFormatException`', 'Text that is not a number', 'Validate, or catch and tell the user'],
          ['`ClassCastException`', 'A wrong downcast', 'Check with `instanceof`'],
          ['`ConcurrentModificationException`', 'Changing a collection while looping over it', '`removeIf` or an iterator'],
          ['`IllegalStateException`', 'The call is not allowed right now', 'Read the message and check the order of calls'],
        ]),
        { t: 'code', lang: 'text', title: 'A typical trace', code: `Exception in thread "main" java.lang.NullPointerException: Cannot invoke "String.length()" because "name" is null
    at com.jobready.User.initials(User.java:14)
    at com.jobready.App.main(App.java:5)`, notes: [{ line: 1, text: 'The type of failure and a message saying exactly what was null.' }, { line: 2, text: 'Where it happened: class, method, file and line.' }, { line: 3, text: 'Who called that method.' }] },
        note('tip', 'Log once', "Either handle and log an exception, or pass it on. Doing both at every level fills the logs with the same error many times."),
        h3('Reading a trace with a cause'),
        ex('A wrapped failure', String.raw`Exception in thread "main" java.lang.IllegalStateException: Could not load profile
    at com.jobready.App.start(App.java:21)
    at com.jobready.App.main(App.java:7)
Caused by: java.nio.file.NoSuchFileException: profile.json
    at com.jobready.App.loadProfile(App.java:30)
    at com.jobready.App.start(App.java:19)`, [['IllegalStateException', 'What the program was trying to do.'], ['Caused by', 'Why it failed. In long traces the last Caused by is the real origin.']]),
        table('Catching: good and bad', ['Habit', 'Verdict'], [
          ['`catch (NumberFormatException e)` and show a message', 'Good: specific and handled'],
          ['`catch (Exception e) {}`', 'Bad: hides every bug'],
          ['`catch (Exception e) { log it; }` at the very top of a request or job', 'Fine: one last safety net'],
          ['Using exceptions to end an ordinary loop', 'Bad: unclear and slow'],
          ['`catch (Throwable t)`', 'Almost never: it also swallows `Error`'],
        ]),
        note('info', 'Try it yourself', "Write a method that parses an age from text. Throw `IllegalArgumentException` for negative numbers and non numbers, and catch it in `main` with a friendly message."),
        hand("Read a stack trace from the top: the first line says what happened, and the first line from your own package says where."),
        quiz('Which one must be handled or declared by the compiler rules?', ['NullPointerException', 'IOException', 'ArithmeticException', 'IllegalArgumentException'], 1, 'IOException is a checked exception.'),
        quiz('When does a `finally` block run?', ['Only after an exception', 'Only when there is no exception', 'After try and catch, in normal and failing cases', 'Never if the try returns'], 2, 'It runs in both cases, including after a return.'),
        qa(['Difference between `throw` and `throws`?', '`throw` raises an exception object. `throws` in a method signature declares which checked exceptions may escape.'],
          ['Can `finally` override a return value?', 'A `return` inside `finally` replaces the earlier return and swallows exceptions. It is a bad practice for exactly that reason.']),
        keys('Catch specific exceptions you can handle', 'Use try with resources for anything closable', 'Keep the cause when wrapping', 'Never swallow exceptions silently'),
      ],
    },
    {
      id: 'generics', title: 'Generics', minutes: 18, part: 'Part 3 · Core library',
      summary: 'Write code once for many types without losing type safety.',
      blocks: [
        h('The problem'),
        p("A box that stores `Object` accepts anything, and you only discover a wrong type when the program runs. **Generics** let you say what the box holds, so the compiler checks it."),
        p("`T` works like a blank on a form. The class is written once with the blank left in. Whoever uses it fills the blank, and from then on the compiler reads every `T` as that type. In these examples `List<T>` means a growable list holding values of type `T`."),
        flow('Filling in the blank', [['Box<T>', 'the template'], ['Box<String>', 'T means String'], ['get()', 'now returns String']]),
        code('A generic class and method', String.raw`class Box<T> {
    private final T value;

    Box(T value) {
        this.value = value;
    }

    T get() {
        return value;
    }
}

static <T> T first(java.util.List<T> items) {
    return items.get(0);
}

Box<String> label = new Box<>("fragile");
String text = label.get();
Box<Integer> count = new Box<>(3);`, [[1, '`T` is a placeholder for a type chosen later.'], [13, 'The method declares its own type parameter before the return type.'], [17, '`<>` lets the compiler fill in the type.'], [18, 'No cast needed.'], [19, 'Primitives are not allowed, so use `Integer`, not `int`.']]),
        h3('Reading a generic declaration'),
        table('What each piece says', ['Code', 'Read it as'], [
          ['`class Box<T>`', 'Box has one blank type, called T'],
          ['`Box<String> b`', 'b is a Box with T filled in as String'],
          ['`new Box<>("x")`', 'Make a Box, and work out T from what you can see'],
          ['`static <T> T first(List<T> items)`', 'For any type T: give me a list of T and you get back one T'],
          ['`Map<String, List<Integer>>`', 'From text to a list of whole numbers'],
        ]),
        compare0(),
        hand("`<>` is not decoration. `Box<String>` is a promise: only text goes in, so what comes out needs no checking and no cast. A wrong value is now a red line in your editor instead of a crash at a customer's desk."),
        table('The same mistake, found at different times', ['', 'Raw or `Object` box', 'Generic box'], [
  ['Putting a number into a text box', 'Accepted', 'Compile error'],
  ['Reading it back', 'Needs a cast', 'Already the right type'],
  ['When you learn about the mistake', 'At run time, as `ClassCastException`', 'While writing the code'],
]),
        h('Bounds and wildcards'),
        code('Limiting the type', String.raw`static <T extends Comparable<T>> T max(T a, T b) {
    return a.compareTo(b) >= 0 ? a : b;
}

static double total(java.util.List<? extends Number> numbers) {
    double sum = 0;
    for (Number n : numbers) sum += n.doubleValue();
    return sum;
}

static void addDefaults(java.util.List<? super Integer> target) {
    target.add(0);
    target.add(1);
}`, [[1, 'T must be able to compare itself.'], [5, 'Accepts a list of Integer, Double or any Number. You can read from it.'], [11, 'Accepts a list of Integer, Number or Object. You can write Integers into it.']]),
        table('PECS: producer extends, consumer super', ['You want to', 'Use', 'Allowed'], [
          ['Read items out', '`? extends T`', 'Read as T, cannot add'],
          ['Put items in', '`? super T`', 'Add T, read only as Object'],
          ['Both', '`T`', 'Read and add'],
        ]),
        tree('Why List<Integer> is not a List<Number>', { label: 'List<? extends Number>', sub: 'accepts all three', children: [{ label: 'List<Number>' }, { label: 'List<Integer>' }, { label: 'List<Double>' }] }, 'The three lists are siblings. None is a kind of another, even though Integer is a kind of Number.'),
        hand("`? extends Number` means \"a list of some kind of number, I do not know which\". You can safely take a number out. You cannot put one in, because the list might really be a list of `Double` and you are holding an `Integer`."),
        cells('What each wildcard accepts for T = Integer', [{ label: 'type', cells: ['Object', 'Number', 'Integer'] }, { label: '? super Integer', cells: ['yes', 'yes', 'yes'], highlight: [0, 1, 2] }, { label: '? extends Integer', cells: ['no', 'no', 'yes'], highlight: [2] }], '`super` looks up the family tree, `extends` looks down.'),
        h3('Watching the compiler infer T'),
        ex('One method, several types', String.raw`static <T> T last(java.util.List<T> items) {
    return items.get(items.size() - 1);
}

String city = last(java.util.List.of("Pune", "Delhi"));
int marks = last(java.util.List.of(70, 82));

System.out.println(city + " " + marks);
// Integer wrong = last(java.util.List.of("a"));`, [['<T> T last', 'T is declared once and used for both the input and the result.'], ['String city', 'Here T is String, so no cast is needed.'], ['int marks', 'Here T is Integer, unboxed into an int.'], ['Integer wrong', 'Would not compile: the list holds text.']], 'Delhi 82'),
        p("You can see why bounds matter if you try to write `max` for any `T`. The compiler knows nothing about a plain `T` except that it is an object, so `a.compareTo(b)` would not compile. `<T extends Comparable<T>>` is the promise that makes the call legal. The word `extends` is used in bounds even when the bound is an interface."),
        h('Type erasure'),
        p("Generic types are checked at compile time and then **erased**. At run time a `List<String>` and a `List<Integer>` are the same class. That is why you cannot write `new T()` or `x instanceof List<String>`."),
        { t: 'compare', left: { title: 'What you write', tone: 'neutral', lang: 'java', code: 'List<String> names = new ArrayList<>();\nnames.add("Asha");\nString first = names.get(0);' }, right: { title: 'Roughly what runs', tone: 'neutral', lang: 'java', code: 'List names = new ArrayList();\nnames.add("Asha");\nString first = (String) names.get(0);' } },
        analogy('Labels on jars', "The label helps you put sugar in the sugar jar. The glass itself is the same for every jar."),
        table('What erasure forbids, and the way round it', ['You cannot write', 'Why', 'Do this instead'], [
          ['`new T()`', 'T is unknown while running', 'Pass in a `Supplier<T>`, a small function that makes one'],
          ['`new T[10]`', 'The array needs a real element type', 'Use `List<T>`'],
          ['`x instanceof List<String>`', 'The `String` part is gone', '`x instanceof List<?>`, then check elements'],
          ['`static T shared;` in `Box<T>`', 'One static field would serve every T', 'Make it an instance field'],
          ['Two methods taking `List<String>` and `List<Integer>`', 'Both erase to `List`', 'Give them different names'],
        ]),
        h('A generic type with two parameters'),
        code('Pair', String.raw`record Pair<K, V>(K key, V value) {}

static <K, V> Pair<V, K> swap(Pair<K, V> pair) {
    return new Pair<>(pair.value(), pair.key());
}

Pair<String, Integer> score = new Pair<>("Asha", 92);
Pair<Integer, String> flipped = swap(score);
System.out.println(flipped);`, [[1, 'Records can be generic too.'], [3, 'The method introduces K and V, then returns them swapped.']], 'Pair[key=92, value=Asha]'),
        table('Common type parameter names', ['Letter', 'Usually means'], [
          ['`T`', 'Any type'],
          ['`E`', 'Element of a collection'],
          ['`K`, `V`', 'Key and value'],
          ['`R`', 'Result type'],
        ]),
        h('Your own generic container'),
        p("Here is the kind of class generics were made for. The storage logic is the same whatever you store, so you write it once and let the caller choose the element type."),
        code('A small stack', String.raw`class Stack<E> {
    private final java.util.List<E> items = new java.util.ArrayList<>();

    void push(E item) {
        items.add(item);
    }

    E pop() {
        if (items.isEmpty()) throw new IllegalStateException("empty");
        return items.remove(items.size() - 1);
    }
}

Stack<String> pages = new Stack<>();
pages.push("home");
pages.push("cart");
System.out.println(pages.pop());
System.out.println(pages.pop());`, [[1, '`E` stands for the element type.'], [10, '`remove` returns the element it took out, which is already an `E`.'], [14, 'From here on, `E` means `String` for this object.']], 'cart\nhome'),
        cells('Last in, first out', [{ label: 'push home', cells: ['home'] }, { label: 'push cart', cells: ['home', 'cart'], highlight: [1] }, { label: 'pop', cells: ['home'] }]),
        h3('Generic interfaces'),
        p("An interface can have type parameters too. You have seen `Comparable<T>`. Writing your own lets one contract serve many types, which is exactly how database libraries describe storage."),
        ex('One contract, any type of item', String.raw`interface Store<K, V> {
    void save(K key, V value);
    V find(K key);
}

class MemoryStore<K, V> implements Store<K, V> {
    private final java.util.Map<K, V> data = new java.util.HashMap<>();

    public void save(K key, V value) { data.put(key, value); }

    public V find(K key) { return data.get(key); }
}

Store<Integer, String> users = new MemoryStore<>();
users.save(1, "Asha");
System.out.println(users.find(1).toUpperCase());
System.out.println(users.find(2));`, [['Store<K, V>', 'Two blanks: the type of the key and of the value.'], ['implements Store<K, V>', 'The class stays generic and passes its blanks on.'], ['.toUpperCase()', 'No cast: the compiler knows find returns a String.']], String.raw`ASHA
null`),
        flow('How K and V get filled', [['Store<K, V>', 'two blanks'], ['Store<Integer, String>', 'caller chooses'], ['save(Integer, String)', 'checked'], ['find returns String', 'no cast']]),
        h('Where generics help every day'),
        p("You will rarely write a generic class at work, but you will read them constantly: `List<User>`, `Map<String, List<Order>>`, `Optional<Account>`. Read them from the outside in. The second one is a map from text to a list of orders."),
        note('mistake', 'Raw types', "Writing `List items` without a type argument switches the checks off. It exists only for very old code."),
        table('Common mistakes', ['Symptom', 'Cause', 'Fix'], [
          ['`unexpected type; required: reference, found: int`', 'A primitive as a type argument', 'Use `Integer`'],
          ['`incompatible types: List<Integer> cannot be converted to List<Number>`', 'Generics are invariant', '`List<? extends Number>` in the parameter'],
          ['`cannot find symbol: method compareTo`', 'T has no bound', 'Add `extends Comparable<T>`'],
          ['`uses unchecked or unsafe operations`', 'A raw type somewhere', 'Add the type argument'],
        ]),
        note('info', 'Try it yourself', "Write a generic `Stack<E>` that uses an `ArrayList` inside, with `push`, `pop` and `isEmpty`. Then write a generic method that counts how many items equal a given value."),
        h3('Walkthrough: why the compiler says no'),
        steps(
          ['Start', "`List<Integer> ids = new ArrayList<>();` is a list that must only ever hold Integers."],
          ['Suppose this were allowed', "`List<Number> numbers = ids;` would give the same list a second, looser name."],
          ['The damage', "`numbers.add(2.5);` is legal for a list of numbers, and now a Double sits inside `ids`."],
          ['The crash', "`int first = ids.get(0);` would fail far from the real mistake."],
          ['So Java blocks step two', "The compile error at the assignment is the cheapest possible place to find out."],
        ),
        graph('Two names for one list is the problem', [['i', 'List<Integer> ids', 12, 20, 'cyan'], ['n', 'List<Number> numbers', 12, 80, 'red'], ['l', 'one list in memory', 75, 50, 'amber']], [['i', 'l', 'expects Integer'], ['n', 'l', 'could add Double']]),
        hand("If you see an unchecked warning, treat it as a real warning. It marks a place where the safety net has a hole."),
        quiz('Which declaration is valid?', ['`List<int> ids`', '`List<Integer> ids`', '`List<> ids`', '`new T[10]` inside a generic class'], 1, 'Type arguments must be reference types.'),
        quiz('What can you safely do with a `List<? extends Number>`?', ['Add any Integer', 'Add any Number', 'Read elements as Number', 'Add a Double'], 2, 'The exact element type is unknown, so adding is not allowed, but every element is a Number.'),
        qa(['Is `List<Integer>` a subtype of `List<Number>`?', 'No. Generics are invariant. If it were, you could add a Double into a list of Integers. Use `List<? extends Number>` to accept both.'],
          ['What is type erasure?', 'The compiler removes type arguments after checking them, replacing them with their bounds and inserting casts. This kept old code compatible when generics arrived in Java 5.']),
        keys('Generics move type errors to compile time', 'Use bounds to require abilities', 'Remember producer extends, consumer super', 'Types are erased at run time'),
      ],
    },
    {
      id: 'collections', title: 'Collections and How HashMap Works', minutes: 21, part: 'Part 3 · Core library',
      summary: 'Lists, sets, maps and queues, plus the internals every interviewer asks about.',
      blocks: [
        h('Why collections'),
        p("Arrays cannot grow. The **collections framework** gives you ready-made structures that do, each fast at different things."),
        tree('The main types', { label: 'Collections', children: [{ label: 'List', sub: 'ordered', children: [{ label: 'ArrayList' }, { label: 'LinkedList' }] }, { label: 'Set', sub: 'unique', children: [{ label: 'HashSet' }, { label: 'TreeSet' }] }, { label: 'Queue', sub: 'waiting line', children: [{ label: 'ArrayDeque' }, { label: 'PriorityQueue' }] }, { label: 'Map', sub: 'key to value', children: [{ label: 'HashMap' }, { label: 'TreeMap' }] }] }),
        p("Choose by asking what you need to do. Keep things in order and reach them by position? A **list**. Keep only one of each? A **set**. Look something up by a name or id? A **map**. Handle things in turn? A **queue** or a stack."),
        p("A few new pieces of syntax appear below. `Integer::sum` and `k -> new ArrayList<>()` are short ways to hand a small function to a method. Read the first as \"add the two numbers\" and the second as \"given a key, make a new list\". The next lecture explains them fully."),
        code('The four you will use most', String.raw`List<String> queue = new ArrayList<>();
queue.add("Asha");
queue.add("Ravi");
queue.add("Asha");

Set<String> unique = new LinkedHashSet<>(queue);

Map<String, Integer> visits = new HashMap<>();
for (String name : queue) {
    visits.merge(name, 1, Integer::sum);
}

Deque<Integer> stack = new ArrayDeque<>();
stack.push(1);
stack.push(2);

System.out.println(queue);
System.out.println(unique);
System.out.println(visits.get("Asha"));
System.out.println(stack.pop());`, [[1, 'Declare with the interface, create the implementation.'], [6, 'Removes duplicates and keeps insertion order.'], [10, 'Insert 1 if the key is new, otherwise add 1.'], [13, 'ArrayDeque serves as both stack and queue.']], '[Asha, Ravi, Asha]\n[Asha, Ravi]\n2\n2'),
        hand("`merge(name, 1, Integer::sum)` reads as: if this name is new, store 1. If it is already there, add 1 to what is stored. It replaces an `if` with two branches."),
        table('Choose by cost', ['Type', 'Get by index or key', 'Add', 'Keeps order'], [
          ['`ArrayList`', 'O(1) by index', 'O(1) at the end on average', 'Insertion'],
          ['`LinkedList`', 'O(n)', 'O(1) at the ends', 'Insertion'],
          ['`HashSet` / `HashMap`', 'O(1) on average', 'O(1) on average', 'None'],
          ['`LinkedHashMap`', 'O(1) on average', 'O(1)', 'Insertion'],
          ['`TreeSet` / `TreeMap`', 'O(log n)', 'O(log n)', 'Sorted'],
          ['`PriorityQueue`', 'Smallest in O(1)', 'O(log n)', 'Heap order'],
        ]),
        note('info', 'What O(1) means', "It describes how cost grows with size. **O(1)** stays about the same, **O(log n)** grows very slowly and **O(n)** grows in step with the number of items."),
        h3('The operations of each family'),
        table('Methods you will type every day', ['Family', 'Add', 'Read', 'Remove', 'Ask'], [
          ['`List`', '`add(x)`, `add(i, x)`', '`get(i)`', '`remove(i)`', '`contains(x)`, `indexOf(x)`'],
          ['`Set`', '`add(x)` (false if present)', 'loop', '`remove(x)`', '`contains(x)`'],
          ['`Map`', '`put(k, v)`', '`get(k)`, `getOrDefault`', '`remove(k)`', '`containsKey(k)`'],
          ['`Deque` as queue', '`offer(x)`', '`peek()`', '`poll()`', '`isEmpty()`'],
          ['`Deque` as stack', '`push(x)`', '`peek()`', '`pop()`', '`isEmpty()`'],
        ]),
        ex('Queue and stack are two ends of one idea', String.raw`Deque<String> line = new ArrayDeque<>();
line.offer("first");
line.offer("second");
System.out.println(line.poll());

Deque<String> pile = new ArrayDeque<>();
pile.push("first");
pile.push("second");
System.out.println(pile.pop());

List<Integer> ids = new ArrayList<>(List.of(10, 20, 30));
ids.remove(1);
ids.remove(Integer.valueOf(30));
System.out.println(ids);`, [['line.poll()', 'Queue: first in, first out.'], ['pile.pop()', 'Stack: last in, first out.'], ['ids.remove(1)', 'Removes the element at index 1, which is 20.'], ['Integer.valueOf(30)', 'Removes the value 30. A well known trap with lists of numbers.']], String.raw`first
second
[10]`),
        h('equals and hashCode'),
        p("Hash based collections find objects with two methods from `Object`. `hashCode` returns a number used to pick a **bucket**. `equals` confirms the match inside that bucket. The rule: **equal objects must have equal hash codes**."),
        cells('Finding a key takes two steps', [{ label: '1. hashCode', cells: ['picks bucket 3'], highlight: [0] }, { label: '2. equals', cells: ['B? no', 'C? yes'], highlight: [1] }], 'Only the entries in one bucket are compared, not the whole map.'),
        code('A correct key class', String.raw`final class UserId {
    private final String value;

    UserId(String value) {
        this.value = value;
    }

    @Override
    public boolean equals(Object other) {
        return other instanceof UserId id && value.equals(id.value);
    }

    @Override
    public int hashCode() {
        return value.hashCode();
    }

    @Override
    public String toString() {
        return "UserId(" + value + ")";
    }
}`, [[2, 'A key should be immutable, or it can get lost inside the map.'], [10, 'True only for another UserId with the same value.'], [14, 'Built from the same field as equals.'], [19, 'Makes logs readable.']]),
        h('Inside HashMap'),
        flow('put(key, value)', [['key.hashCode()', 'a number'], ['spread bits', 'h ^ (h >>> 16)'], ['index', '(n - 1) & hash'], ['bucket', 'compare with equals'], ['store', 'insert or replace']]),
        cells('A table with 8 buckets', [{ label: 'index', cells: [0, 1, 2, 3, 4, 5, 6, 7] }, { label: 'entries', cells: ['', 'A', '', 'B, C', '', '', 'D', ''], highlight: [3] }], 'B and C collided into bucket 3 and are chained together.'),
        list('The table starts with 16 buckets and always has a power of two size', 'When entries exceed capacity times the **load factor** (0.75), it doubles and redistributes', 'When a chain grows past 8 entries, that bucket becomes a balanced tree, if the table has at least 64 buckets', 'One `null` key is allowed', 'It is not thread safe, so use `ConcurrentHashMap` across threads'),
        h3('Working through one put by hand'),
        p("Take a table of 16 buckets. `(n - 1) & hash` keeps only the lowest 4 bits of the hash, which gives a number from 0 to 15. This is why the size is always a power of two. The extra shift and XOR step first mixes the high bits down, so they are not ignored."),
        table('Putting three one-letter keys', ['Key', '`hashCode()`', 'Index with 16 buckets', 'Result'], [
          ['`"A"`', '65', '`65 & 15` = 1', 'New entry in bucket 1'],
          ['`"B"`', '66', '`66 & 15` = 2', 'New entry in bucket 2'],
          ['`"Q"`', '81', '`81 & 15` = 1', 'Collision: chained after `"A"`'],
        ]),
        graph('The table after the three puts', [['t1', 'bucket 1', 12, 30, 'cyan'], ['t2', 'bucket 2', 12, 75, 'cyan'], ['a', 'A', 50, 30, 'green'], ['q', 'Q', 85, 30, 'amber'], ['b', 'B', 50, 75, 'green']], [['t1', 'a'], ['a', 'q', 'next'], ['t2', 'b']], 'A get for Q goes to bucket 1, asks A \"are you Q?\", gets no, and follows the link.'),
        p("A resize doubles the table, so one more bit of the hash starts to count. Each entry either stays at its old index or moves up by exactly the old size. If you know you will store about 1000 entries, `HashMap.newHashMap(1000)` (Java 19) creates a table large enough to avoid repeated resizing."),
        code('A key that changes gets lost', String.raw`List<String> key = new ArrayList<>();
key.add("a");

Set<List<String>> seen = new HashSet<>();
seen.add(key);

key.add("b");
System.out.println(seen.contains(key));
System.out.println(seen.size());`, [[5, 'Stored in the bucket chosen by the hash code at this moment.'], [7, 'Changing the list changes its hash code.'], [8, 'The search now uses the new hash and misses the entry, which is still inside.']], 'false\n1'),
        hand("Think of the hash code as the shelf number written down when you put the book away. If the book later changes its own number, you walk to the wrong shelf and report it missing."),
        h('Iterators'),
        p("How does `for (String s : names)` work on a list, a set and a queue, which store things so differently? Each one can hand out an **iterator**: a small object that remembers where you are. It answers two questions: `hasNext()`, is there more? and `next()`, give me the next one."),
        code('What for-each does for you', String.raw`List<String> names = new ArrayList<>(List.of("Asha", "Ravi", "Meera"));

Iterator<String> it = names.iterator();
while (it.hasNext()) {
    String name = it.next();
    if (name.startsWith("R")) {
        it.remove();
    }
}
System.out.println(names);`, [[3, 'Ask the collection for a fresh iterator.'], [5, '`next` returns one element and moves forward.'], [7, 'Remove through the iterator, so it stays in step. `names.remove` here would break it.']], '[Asha, Meera]'),
        cells('The iterator as a bookmark between elements', [{ label: 'start', cells: ['Asha', 'Ravi', 'Meera'], pointers: [{ index: 0, label: 'next' }] }, { label: 'after next()', cells: ['Asha', 'Ravi', 'Meera'], pointers: [{ index: 1, label: 'next' }] }]),
        h('Looping and removing'),
        p("An iterator expects the collection to stay as it was when it started. If you add or remove behind its back, it usually notices and throws `ConcurrentModificationException`. This happens even with a single thread, despite the name."),
        code('Safe removal', String.raw`List<Integer> scores = new ArrayList<>(List.of(40, 75, 30, 90));

scores.removeIf(s -> s < 50);
System.out.println(scores);

List<String> fixed = List.of("a", "b");
// fixed.add("c") throws UnsupportedOperationException`, [[3, 'Removing inside a for-each loop throws ConcurrentModificationException. Use `removeIf` or an iterator.'], [6, '`List.of` creates an unmodifiable list.']], '[75, 90]'),
        h('Sorting'),
        code('Comparable and Comparator', String.raw`record Student(String name, int marks) {}

List<Student> all = new ArrayList<>(List.of(
        new Student("Neha", 88), new Student("Amit", 95), new Student("Bala", 88)));

all.sort(Comparator.comparingInt(Student::marks).reversed()
        .thenComparing(Student::name));

all.forEach(s -> System.out.println(s.name() + " " + s.marks()));`, [[1, 'A record is a short class for data, covered later.'], [6, 'Highest marks first.'], [7, 'Names break ties.']], 'Amit 95\nBala 88\nNeha 88'),
        analogy('Library shelves', "The hash code tells you which shelf to walk to. `equals` is reading the spine to find the exact book."),
        h('Walking a map'),
        code('Entries, defaults and computeIfAbsent', String.raw`Map<String, List<String>> byCity = new TreeMap<>();
byCity.computeIfAbsent("Pune", k -> new ArrayList<>()).add("Asha");
byCity.computeIfAbsent("Pune", k -> new ArrayList<>()).add("Ravi");
byCity.computeIfAbsent("Delhi", k -> new ArrayList<>()).add("Meera");

for (Map.Entry<String, List<String>> entry : byCity.entrySet()) {
    System.out.println(entry.getKey() + " " + entry.getValue());
}
System.out.println(byCity.getOrDefault("Agra", List.of()));`, [[2, 'Create the list only if the city is new, then add to it.'], [6, '`entrySet` gives key and value together.'], [9, 'Avoids a null when the key is missing.']], 'Delhi [Meera]\nPune [Asha, Ravi]\n[]'),
        h('How ArrayList grows'),
        p("An `ArrayList` keeps an ordinary array inside. When it is full, it creates a larger one (about one and a half times) and copies everything across. That copy is rare, so adding at the end is cheap on average. Inserting at the front shifts every element, which costs O(n)."),
        cells('Inserting X at index 1 shifts the rest', [{ label: 'before', cells: ['A', 'B', 'C', ''] }, { label: 'after', cells: ['A', 'X', 'B', 'C'], highlight: [1] }]),
        h3('Choosing a collection'),
        tree('Questions to ask in order', { label: 'What do you need?', children: [{ label: 'Look up by key', sub: 'Map', children: [{ label: 'any order: HashMap' }, { label: 'sorted: TreeMap' }] }, { label: 'No duplicates', sub: 'Set', children: [{ label: 'any order: HashSet' }, { label: 'insertion: LinkedHashSet' }] }, { label: 'Keep a sequence', sub: 'ArrayList' }, { label: 'Take in turn', sub: 'ArrayDeque or PriorityQueue' }] }),
        ex('The same words in three sets', String.raw`List<String> words = List.of("pear", "apple", "mango", "apple");

System.out.println(new LinkedHashSet<>(words));
System.out.println(new TreeSet<>(words));
System.out.println(new HashSet<>(words).size());`, [['LinkedHashSet', 'Order of first appearance.'], ['TreeSet', 'Sorted.'], ['HashSet', 'No promised order, so only the size is printed here.']], String.raw`[pear, apple, mango]
[apple, mango, pear]
3`),
        h('PriorityQueue in action'),
        code('Always get the smallest first', String.raw`PriorityQueue<Integer> waiting = new PriorityQueue<>();
waiting.add(30);
waiting.add(10);
waiting.add(20);

while (!waiting.isEmpty()) {
    System.out.print(waiting.poll() + " ");
}`, [[1, 'Pass `Comparator.reverseOrder()` to get the largest first.'], [7, '`poll` removes and returns the head.']], '10 20 30'),
        table('Common mistakes', ['Symptom', 'Cause', 'Fix'], [
          ['`get` returns `null` for a key you stored', 'The key class has no `equals` and `hashCode`', 'Override both, or use a record'],
          ['`NullPointerException` on `int n = map.get(k);`', 'Missing key gives `null`, which cannot be unboxed', '`map.getOrDefault(k, 0)`'],
          ['`ConcurrentModificationException`', 'Removing inside for-each', '`removeIf` or an iterator'],
          ['`UnsupportedOperationException` on `add`', 'The list came from `List.of` or `toList()`', 'Wrap it: `new ArrayList<>(list)`'],
          ['Output order changes unexpectedly', 'You relied on `HashMap` order', '`LinkedHashMap` or `TreeMap`'],
        ]),
        note('info', 'Try it yourself', "Count how often each word appears in a sentence and print the three most frequent. Remove duplicate numbers from a list while keeping the first appearance order."),
        hand("Override both `equals` and `hashCode`, or neither. One without the other is a bug waiting to appear."),
        quiz('Which collection keeps its keys sorted?', ['HashMap', 'LinkedHashMap', 'TreeMap', 'ConcurrentHashMap'], 2, 'TreeMap is a sorted map built on a red-black tree.'),
        quiz('Two objects are equal according to `equals`. What must be true?', ['They have the same hash code', 'They are the same reference', 'Their hash codes differ', 'Nothing about hash codes'], 0, 'This is the core contract between the two methods.'),
        qa(['ArrayList or LinkedList?', 'ArrayList in almost all cases. It stores references contiguously, so index access and iteration are fast. LinkedList costs more memory and needs a walk to reach an index. For a queue or stack, ArrayDeque is usually better.'],
          ['What happens when two keys have the same hash code?', 'They go to the same bucket. HashMap compares them with `equals`. Unequal keys are kept as a chain, or a tree when the chain grows large.'],
          ['HashMap versus ConcurrentHashMap?', 'HashMap is unsafe with concurrent writes. ConcurrentHashMap supports safe concurrent access with fine grained locking and atomic methods such as `compute` and `merge`. It rejects null keys and values.']),
        keys('Pick the structure by how you will read it', 'HashMap relies on `hashCode` and `equals`', 'Do not modify a collection inside for-each', 'Sort with Comparator'),
      ],
    },
    {
      id: 'lambdas-streams', title: 'Lambdas, Streams and Optional', minutes: 18, part: 'Part 4 · Modern Java',
      summary: 'Pass behaviour as a value and process data as a readable pipeline.',
      blocks: [
        h('Lambdas'),
        p("A **lambda** is a short function without a name. It works wherever a functional interface (one abstract method) is expected."),
        p("Sometimes you want to hand a method not a value but a **rule**: sort by length, keep the ones above 50, print each one. Before Java 8 that meant writing a whole class for one line of logic. A lambda is just that line."),
        { t: 'steps', items: [
  { title: 'Start with a method', text: "`boolean isLong(String s) { return s.length() > 4; }`" },
  { title: 'Drop the name and the return type', text: "The interface already says them: `(String s) -> { return s.length() > 4; }`" },
  { title: 'Drop the parameter type', text: "The compiler can infer it: `s -> { return s.length() > 4; }`" },
  { title: 'One expression needs no braces or return', text: "`s -> s.length() > 4`" },
] },
        compare1(),
        hand("Read `->` as \"gives\". On the left is what comes in, on the right is what to do with it. `s -> s.length()` is \"given s, give back its length\". Nothing runs when you write it. It runs when someone calls it."),
        code('Storing a rule and using it later', String.raw`Predicate<Integer> passed = mark -> mark >= 40;
Function<Integer, String> label = mark -> mark + " marks";

System.out.println(passed.test(35));
System.out.println(passed.test(70));
System.out.println(label.apply(70));`, [[1, 'The rule is stored in a variable.'], [4, 'Each interface has its own method name: `test` here.'], [6, '`apply` for a Function.']], 'false\ntrue\n70 marks'),
        h3('Using values from outside the lambda'),
        p("A lambda may read local variables of the method around it, as long as they never change after being set. Java calls this **effectively final**. The lambda keeps a copy of the value, so letting the original change would be confusing."),
        ex('Capturing a limit', String.raw`int limit = 50;
Predicate<Integer> above = mark -> mark > limit;

System.out.println(above.test(60));
// limit = 70;`, [['mark > limit', '`limit` comes from the surrounding method.'], ['limit = 70', 'Remove the slashes and the lambda line stops compiling.']], 'true'),
        table('Four kinds of method reference', ['Form', 'Example', 'Same as'], [
          ['Static method', '`Integer::parseInt`', '`s -> Integer.parseInt(s)`'],
          ['Method of one particular object', '`System.out::println`', '`x -> System.out.println(x)`'],
          ['Method of whatever object arrives', '`String::toUpperCase`', '`s -> s.toUpperCase()`'],
          ['Constructor', '`ArrayList::new`', '`() -> new ArrayList<>()`'],
        ]),
        table('Built in functional interfaces', ['Interface', 'Takes', 'Gives', 'Example'], [
          ['`Predicate<T>`', 'T', 'boolean', '`s -> s.isEmpty()`'],
          ['`Function<T,R>`', 'T', 'R', '`s -> s.length()`'],
          ['`Consumer<T>`', 'T', 'nothing', '`s -> System.out.println(s)`'],
          ['`Supplier<T>`', 'nothing', 'T', '`() -> new ArrayList<>()`'],
        ]),
        p("When a lambda only calls an existing method, write a **method reference**: `String::length` or `System.out::println`."),
        h('Streams'),
        p("A **stream** moves elements through steps. Nothing happens until a **terminal operation** asks for a result."),
        h3('The three stages'),
        table('Anatomy of a pipeline', ['Stage', 'How many', 'Returns', 'Does work?'], [
          ['Source: `list.stream()`, `Stream.of`, `IntStream.range`', 'Exactly one', 'A stream', 'Not yet'],
          ['Intermediate: `filter`, `map`, `sorted`', 'Zero or more', 'Another stream', 'Not yet'],
          ['Terminal: `toList`, `count`, `forEach`', 'Exactly one', 'A result or nothing', 'Yes, all of it'],
        ]),
        { t: 'compare', left: { title: 'With a loop', tone: 'neutral', lang: 'java', code: "List<String> result = new ArrayList<>();\nfor (String n : names) {\n    if (n.length() > 3) {\n        result.add(n.toUpperCase());\n    }\n}\nCollections.sort(result);" }, right: { title: 'With a stream', tone: 'good', lang: 'java', code: "List<String> result = names.stream()\n        .filter(n -> n.length() > 3)\n        .map(String::toUpperCase)\n        .sorted()\n        .toList();" } },
        p("The loop says how: make a list, walk, test, add, sort. The stream says what: the long names, in capitals, in order. Neither changes `names`."),
        flow('A pipeline', [['source', 'a list'], ['filter', 'keep some'], ['map', 'change each'], ['sorted', 'order'], ['toList', 'terminal']]),
        table('One element at a time', ['Element', '`filter(n > 2)`', '`map(n * 10)`', 'Collected so far'], [
  ['1', 'rejected', 'not reached', '[]'],
  ['5', 'kept', '50', '[50]'],
  ['2', 'rejected', 'not reached', '[50]'],
  ['7', 'kept', '70', '[50, 70]'],
]),
        hand("A stream is not a list. It stores nothing. It is a description of work, and the terminal operation is the person finally pressing Start. Each element then travels down all the steps before the next one begins (`sorted` is the exception, since it must see everything first)."),
        tree('Which functional interface do you need?', { label: 'What goes in and out?', children: [{ label: 'value in, boolean out', sub: 'Predicate: test' }, { label: 'value in, value out', sub: 'Function: apply' }, { label: 'value in, nothing out', sub: 'Consumer: accept' }, { label: 'nothing in, value out', sub: 'Supplier: get' }, { label: 'two in, one out', sub: 'BiFunction: apply' }] }),
        code('See the laziness yourself', String.raw`List<Integer> result = Stream.of(1, 5, 2, 7)
        .filter(n -> {
            System.out.println("filter " + n);
            return n > 2;
        })
        .map(n -> n * 10)
        .limit(1)
        .toList();

System.out.println(result);`, [[3, 'Printing inside a step is only to watch the order.'], [7, 'Once one result is collected, the stream stops. 2 and 7 are never examined.']], 'filter 1\nfilter 5\n[50]'),
        code('From orders to a result', String.raw`record Order(String city, int amount) {}

List<Order> orders = List.of(
        new Order("Pune", 450), new Order("Jaipur", 900),
        new Order("Pune", 700), new Order("Jaipur", 120));

List<Integer> large = orders.stream()
        .filter(o -> o.amount() > 400)
        .map(Order::amount)
        .sorted()
        .toList();

Map<String, Integer> byCity = orders.stream()
        .collect(Collectors.groupingBy(Order::city, TreeMap::new,
                Collectors.summingInt(Order::amount)));

System.out.println(large);
System.out.println(byCity);`, [[8, 'Intermediate step: lazy.'], [11, 'Terminal step: the work happens now. `toList` needs Java 16.'], [14, 'Group by city, in a sorted map.'], [15, 'Add up the amounts within each group.']], '[450, 700, 900]\n{Jaipur=1020, Pune=1150}'),
        table('Operations worth memorising', ['Intermediate', 'Terminal'], [
          ['`filter`, `map`, `flatMap`', '`toList`, `collect`'],
          ['`sorted`, `distinct`', '`reduce`, `count`'],
          ['`limit`, `skip`, `peek`', '`anyMatch`, `allMatch`, `findFirst`'],
        ]),
        note('warn', 'One use only', "A stream can be consumed once. Calling a second terminal operation throws `IllegalStateException`."),
        h('Optional'),
        p("`Optional<T>` is a container that may be empty. It makes \"there might be nothing\" visible in the method signature."),
        code('Handling absence', String.raw`Optional<String> match = Stream.of("react", "java", "sql")
        .filter(s -> s.startsWith("j"))
        .findFirst();

String result = match.map(String::toUpperCase).orElse("NONE");
System.out.println(result);`, [[3, 'There may be no match, so the result is Optional.'], [5, 'Transform if present, otherwise use the fallback. Avoid calling `get()` blindly.']], 'JAVA'),
        analogy('Assembly line', "Items move past one station at a time. Nothing moves until someone at the end is ready to pack the box."),
        h3('Step by step: what the orders pipeline did'),
        table('The first pipeline above, stage by stage', ['After', 'Contents'], [
          ['`orders.stream()`', 'Pune 450, Jaipur 900, Pune 700, Jaipur 120'],
          ['`filter(amount > 400)`', 'Pune 450, Jaipur 900, Pune 700'],
          ['`map(Order::amount)`', '450, 900, 700'],
          ['`sorted()`', '450, 700, 900'],
          ['`toList()`', 'The list `[450, 700, 900]`'],
        ]),
        p("To debug a long pipeline, add `.peek(System.out::println)` between two steps to see what passes that point, and remove it afterwards."),
        p("`Optional` is a box that is either holding one thing or empty. Instead of returning `null` and hoping the caller remembers to check, you return the box, and the caller has to open it."),
        table('Opening an Optional', ['Method', 'If a value is there', 'If empty'], [
  ['`orElse(x)`', 'The value', '`x`'],
  ['`orElseThrow()`', 'The value', 'Throws `NoSuchElementException`'],
  ['`map(f)`', '`Optional` of `f(value)`', 'Stays empty'],
  ['`ifPresent(f)`', 'Runs `f`', 'Does nothing'],
]),
        h3('Creating Optionals, and when not to'),
        ex('Returning an Optional from your own method', String.raw`static Optional<String> cityOf(String user) {
    Map<String, String> cities = Map.of("asha", "Pune");
    return Optional.ofNullable(cities.get(user));
}

System.out.println(cityOf("asha"));
System.out.println(cityOf("ravi"));
System.out.println(cityOf("ravi").orElse("unknown"));`, [['ofNullable', 'Empty if the value is null, otherwise holding it.']], String.raw`Optional[Pune]
Optional.empty
unknown`),
        table('Where Optional belongs', ['Use', 'Advice'], [
          ['Return type of a method that may find nothing', 'Yes, this is what it is for'],
          ['A field in a class', 'Avoid'],
          ['A method parameter', 'Avoid, offer two methods instead'],
          ['A list that may be empty', 'No, return the empty list'],
          ['`Optional.of(null)`', 'Throws at once. Use `ofNullable`'],
        ]),
        p("`orElse(x)` always evaluates `x`, even when a value is present. If building the fallback is expensive or has side effects, use `orElseGet(() -> loadDefault())`, which runs only when the box is empty."),
        h('More useful operations'),
        code('flatMap, reduce and matching', String.raw`List<List<String>> teams = List.of(List.of("Asha", "Ravi"), List.of("Meera"));

List<String> everyone = teams.stream()
        .flatMap(List::stream)
        .toList();

int total = Stream.of(5, 10, 15).reduce(0, Integer::sum);
boolean anyLong = everyone.stream().anyMatch(n -> n.length() > 4);
String joined = everyone.stream().collect(Collectors.joining(", "));

System.out.println(everyone);
System.out.println(total + " " + anyLong);
System.out.println(joined);`, [[4, 'Turns a stream of lists into a stream of names.'], [7, 'Start at 0 and keep adding.'], [9, 'Builds one string with separators.']], '[Asha, Ravi, Meera]\n30 true\nAsha, Ravi, Meera'),
        code('Grouping and splitting', String.raw`List<String> names = List.of("Asha", "Ravi", "Anil", "Meera");

Map<Boolean, List<String>> split = names.stream()
        .collect(Collectors.partitioningBy(n -> n.startsWith("A")));

System.out.println(split.get(true));
System.out.println(split.get(false));`, [[4, '`partitioningBy` always makes exactly two groups: true and false.']], '[Asha, Anil]\n[Ravi, Meera]'),
        h('Streams of numbers'),
        code('IntStream and statistics', String.raw`int sumOfSquares = IntStream.rangeClosed(1, 4)
        .map(n -> n * n)
        .sum();

var stats = IntStream.of(70, 85, 95).summaryStatistics();

System.out.println(sumOfSquares);
System.out.println(stats.getMax() + " " + stats.getMin());`, [[1, '1, 2, 3 and 4. `rangeClosed` includes the end.'], [5, 'Count, sum, minimum, maximum and average in one pass.']], '30\n95 70'),
        h3('Following reduce, and grouping with counts'),
        table('Tracing reduce(0, Integer::sum) over 5, 10, 15', ['Step', 'Total so far', 'Next element', 'New total'], [
          ['1', '0', '5', '5'],
          ['2', '5', '10', '15'],
          ['3', '15', '15', '30'],
        ]),
        ex('Counting and building maps', String.raw`List<String> words = List.of("tea", "milk", "tea", "sugar", "tea");

Map<String, Long> counts = words.stream()
        .collect(Collectors.groupingBy(w -> w, TreeMap::new, Collectors.counting()));
System.out.println(counts);

Map<String, Integer> lengths = words.stream()
        .distinct()
        .collect(Collectors.toMap(w -> w, String::length));
System.out.println(lengths.get("sugar"));`, [['Collectors.counting()', 'How many fell into each group. The type is Long.'], ['.distinct()', 'toMap throws on a repeated key, so remove repeats first.']], String.raw`{milk=1, sugar=1, tea=3}
5`),
        p("`parallelStream()` splits the work over several threads. It helps only for large amounts of independent calculation, and it makes things worse when steps block, share data or the list is small. Measure before you use it."),
        h('Loop or stream'),
        table('Choosing', ['Use a stream when', 'Use a loop when'], [
          ['You filter, transform and collect', 'You need to break out in a complex way'],
          ['Each element is handled independently', 'You change several variables at once'],
          ['The pipeline reads like a sentence', 'The index itself matters'],
        ]),
        table('Common mistakes', ['Symptom', 'Cause', 'Fix'], [
          ['Nothing happens', 'No terminal operation', 'End with `toList`, `count` or `forEach`'],
          ['`stream has already been operated upon or closed`', 'The stream was used twice', 'Create a new stream from the source'],
          ['`Duplicate key` from `toMap`', 'Two elements produced the same key', 'Pass a third argument that merges, such as `Integer::sum`'],
          ['`local variables referenced from a lambda must be final`', 'You changed a captured variable', 'Use `sum`, `count` or `reduce` instead of updating a variable'],
          ['Wrong order from `a - b` comparators', 'Subtraction can overflow', '`Integer.compare(a, b)` or `Comparator.comparingInt`'],
        ]),
        note('info', 'Try it yourself', "Given a list of student records, find the names of those above 75 sorted by marks, the average mark, and a map from pass or fail to the list of students."),
        hand("If a stream needs a paragraph to explain, a plain loop is the kinder choice."),
        quiz('Which of these is a terminal operation?', ['map', 'filter', 'count', 'sorted'], 2, '`count` produces a result and triggers the pipeline.'),
        quiz('What happens with `list.stream().filter(x -> x > 0);` and nothing else?', ['The list is filtered in place', 'Nothing is evaluated', 'It throws', 'It returns a new list'], 1, 'Intermediate operations are lazy.'),
        qa(['`map` versus `flatMap`?', '`map` turns each element into one result. `flatMap` turns each element into a stream and flattens them into one stream.'],
          ['What does effectively final mean?', 'A local variable used inside a lambda must never be reassigned after it is set, even if it is not declared `final`.']),
        keys('Lambdas implement functional interfaces', 'Streams are lazy until a terminal operation', 'Use `groupingBy` for grouped results', 'Return Optional for a value that may be missing'),
      ],
    },
    {
      id: 'records-sealed-patterns', title: 'Records, Sealed Types and Pattern Matching', minutes: 19, part: 'Part 4 · Modern Java',
      summary: 'Newer features that remove boilerplate and let the compiler check every case.',
      blocks: [
        h('Records (Java 16)'),
        p("A **record** is a class for plain data. From one line you get a constructor, accessors, `equals`, `hashCode` and `toString`, and the fields are final."),
        p("Many classes exist only to carry a few values around: a point, an amount of money, a search result. Writing the constructor, getters, `equals`, `hashCode` and `toString` by hand is long and easy to get wrong, especially when you add a field and forget to update one of them."),
        code('A record with validation', String.raw`record Money(long paise, String currency) {
    Money {
        if (paise < 0) throw new IllegalArgumentException("negative");
    }

    Money plus(Money other) {
        return new Money(paise + other.paise(), currency);
    }
}

Money a = new Money(500, "INR");
System.out.println(a.plus(new Money(250, "INR")));
System.out.println(a.equals(new Money(500, "INR")));`, [[2, 'A compact constructor: check the values before they are stored.'], [7, 'Accessors are named after the fields, with no "get".'], [13, 'Equality compares the contents.']], 'Money[paise=750, currency=INR]\ntrue'),
        h3('What the compiler writes for you'),
        table('From `record Money(long paise, String currency)`', ['You get', 'Details'], [
          ['Two fields', '`private final`'],
          ['A canonical constructor', '`Money(long paise, String currency)`'],
          ['Two accessors', '`paise()` and `currency()`'],
          ['`equals` and `hashCode`', 'Built from every component'],
          ['`toString`', '`Money[paise=500, currency=INR]`'],
          ['No setters', 'A change means a new record'],
        ]),
        flow('new Money(500, "INR") step by step', [['Arguments arrive', '500, INR'], ['Compact constructor', 'check or adjust them'], ['Fields assigned', 'automatically, at the end'], ['Object ready', 'never changes again']]),
        hand("The compact constructor looks strange because it has no brackets for parameters. Read it as a checkpoint: the values pass through it on their way into the fields. Reject them there and the object is never made."),
        h('Enums: a fixed set of values'),
        p("Before sealed types, learn their older cousin. An **enum** is a type with a fixed list of named values. Use it for things like order status or days of the week, where a plain `String` would allow typos such as `\"SHIPED\"`."),
        code('An enum with data', String.raw`enum Size {
    SMALL(199), MEDIUM(299), LARGE(399);

    private final int price;

    Size(int price) { this.price = price; }

    int price() { return price; }
}

Size choice = Size.valueOf("MEDIUM");
System.out.println(choice + " " + choice.price());
for (Size s : Size.values()) System.out.print(s.ordinal() + " ");`, [[2, 'The only three objects of this type that will ever exist.'], [6, 'An enum constructor is private by nature.'], [11, 'Turns text into a value, and throws for an unknown name.'], [13, '`ordinal` is the position. Do not store it, because reordering changes it.']], 'MEDIUM 299\n0 1 2'),
        h3('Enums in a switch'),
        ex('Handling each status', String.raw`enum Status { PLACED, SHIPPED, DELIVERED }

static String next(Status s) {
    return switch (s) {
        case PLACED -> "pack it";
        case SHIPPED -> "track it";
        case DELIVERED -> "nothing to do";
    };
}

System.out.println(next(Status.SHIPPED));
System.out.println(Status.SHIPPED == Status.valueOf("SHIPPED"));`, [['case PLACED', 'Inside the switch you write the name without `Status.`'], ['};', 'No default needed: a switch expression that lists every constant is complete.'], ['==', 'Safe for enums, because only one object exists per constant.']], String.raw`track it
true`),
        h('Sealed types (Java 17)'),
        p("A **sealed** interface names exactly which types may implement it. The set is closed, so the compiler knows all the possibilities."),
        h3('Why close a family of types?'),
        p("With an open interface, any new class can appear tomorrow, so every `switch` needs a `default` that guesses. With a sealed one, you list the members, and each permitted type must say what it is: `final` (no further children), `sealed` (its own closed list) or `non-sealed` (open again). Records are already final."),
        h('Pattern matching in switch (Java 21)'),
        table('Three ways to limit what a value can be', ['Tool', 'The fixed set is of', 'Each one can carry'], [
  ['`enum`', 'Single objects', 'The same fields as the others'],
  ['`sealed` interface', 'Types', 'Completely different fields'],
  ['Plain interface', 'Nothing, anyone may implement it', 'Anything'],
]),
        code('Every case, checked by the compiler', String.raw`sealed interface Payment permits Card, Upi, Cash {}
record Card(String last4) implements Payment {}
record Upi(String id) implements Payment {}
record Cash() implements Payment {}

static String describe(Payment p) {
    return switch (p) {
        case Card c -> "Card ending " + c.last4();
        case Upi(String id) when id.endsWith("@bank") -> "Bank UPI " + id;
        case Upi(String id) -> "UPI " + id;
        case Cash() -> "Cash";
    };
}

System.out.println(describe(new Upi("asha@bank")));`, [[1, 'Only these three may implement Payment.'], [8, 'Match by type and get a typed variable.'], [9, 'A record pattern takes the field out, and `when` adds a condition.'], [11, 'No `default` needed: all permitted types are covered. Add a fourth type and this stops compiling until you handle it.']], 'Bank UPI asha@bank'),
        tree('A closed family', { label: 'Payment', sub: 'sealed', children: [{ label: 'Card' }, { label: 'Upi' }, { label: 'Cash' }] }),
        flow('How the switch tries the cases', [['value', 'Upi("asha@bank")'], ['case Card', 'wrong type'], ['case Upi when', 'type fits, condition true'], ['stop', 'later cases ignored']]),
        hand("Order matters: the guarded case with `when` must come before the plain `Upi` case. Put the wider one first and the compiler refuses, because the narrower one could never be reached."),
        h3('Pattern matching in plain if statements'),
        ex('Before and after', String.raw`static int size(Object o) {
    if (o instanceof String s && !s.isBlank()) {
        return s.length();
    }
    if (!(o instanceof int[] numbers)) {
        return 0;
    }
    return numbers.length;
}

System.out.println(size("java") + " " + size(new int[7]) + " " + size(3.5));`, [['instanceof String s &&', '`s` exists only where the test is certainly true, so it can be used on the right of &&.'], ['!(o instanceof int[] numbers)', 'After this early return, `numbers` is in scope for the rest of the method.']], '4 7 0'),
        h('Other conveniences'),
        table('Features by version', ['Feature', 'Since', 'What it gives you'], [
          ['`var`', '10', 'Inferred local variable types'],
          ['Switch expressions', '14', 'A switch that returns a value'],
          ['Text blocks `"""`', '15', 'Multi line strings for JSON and SQL'],
          ['Records, `instanceof` patterns', '16', 'Less boilerplate'],
          ['Sealed types', '17', 'Closed hierarchies'],
          ['Switch patterns, record patterns, virtual threads', '21', 'Safer branching, cheap concurrency'],
          ['Compact source files, scoped values', '25', 'Shorter programs, safer shared data'],
        ]),
        analogy('A fixed menu', "With a sealed type the kitchen knows every dish that can be ordered, so it can check there is a recipe for each."),
        h3('Choosing the right shape for your data'),
        tree('Which one should you write?', { label: 'What are you modelling?', children: [{ label: 'A fixed list of values', sub: 'enum' }, { label: 'A bundle of data', sub: 'record' }, { label: 'One of a few different shapes', sub: 'sealed interface + records' }, { label: 'Something that changes over time', sub: 'class' }] }),
        ex('All of them in one small model', String.raw`enum Currency { INR, USD }

record Amount(long minor, Currency currency) {}

sealed interface Result permits Paid, Declined {}
record Paid(Amount amount) implements Result {}
record Declined(String reason) implements Result {}

static String message(Result r) {
    return switch (r) {
        case Paid(Amount(var minor, var cur)) -> "Paid " + minor + " " + cur;
        case Declined(var reason) -> "Declined: " + reason;
    };
}

System.out.println(message(new Paid(new Amount(4999, Currency.INR))));
System.out.println(message(new Declined("card expired")));`, [['record Amount', 'Records may hold enums and other records.'], ['case Paid(Amount(var minor, var cur))', 'A pattern inside a pattern reaches the inner values.'], ['case Declined', 'The caller cannot forget the failure case.']], String.raw`Paid 4999 INR
Declined: card expired`),
        h('Before and after'),
        { t: 'compare', left: { title: 'The old way', tone: 'bad', lang: 'java', code: 'final class Point {\n    private final int x, y;\n    Point(int x, int y) { this.x = x; this.y = y; }\n    int x() { return x; }\n    int y() { return y; }\n    // plus equals, hashCode, toString\n}' }, right: { title: 'With a record', tone: 'good', lang: 'java', code: 'record Point(int x, int y) {}' } },
        h('Nested record patterns'),
        code('Taking a structure apart in one step', String.raw`record Point(int x, int y) {}
record Line(Point from, Point to) {}

static String shape(Object o) {
    if (o instanceof Line(Point(var x1, var y1), Point(var x2, var y2))) {
        if (x1 == x2) return "vertical";
        if (y1 == y2) return "horizontal";
        return "slanted";
    }
    return "not a line";
}

System.out.println(shape(new Line(new Point(1, 1), new Point(1, 5))));`, [[5, 'Checks the type and pulls out all four numbers (Java 21).'], [10, 'Anything else lands here.']], 'vertical'),
        code('Keeping a record really unchangeable', String.raw`record Team(String name, List<String> members) {
    Team {
        members = List.copyOf(members);
    }
}

List<String> source = new ArrayList<>(List.of("Asha"));
Team team = new Team("Core", source);
source.add("Ravi");
System.out.println(team);`, [[3, 'In a compact constructor you may replace the parameter. The new value is what gets stored.'], [9, 'Changing the original list no longer affects the team.']], 'Team[name=Core, members=[Asha]]'),
        cells('Without the copy, both names would share one list', [{ label: 'source', cells: ['Asha', 'Ravi'] }, { label: 'team.members', cells: ['Asha'], highlight: [0] }]),
        h3('Worked example: an area calculator'),
        ex('Sealed shapes and one switch', String.raw`sealed interface Shape permits Circle, Rect {}
record Circle(double radius) implements Shape {}
record Rect(double width, double height) implements Shape {}

static double area(Shape shape) {
    return switch (shape) {
        case Circle(double r) -> Math.PI * r * r;
        case Rect(double w, double h) -> w * h;
    };
}

for (Shape s : new Shape[] { new Circle(1), new Rect(2, 3) }) {
    System.out.printf("%.2f%n", area(s));
}`, [['case Circle(double r)', 'Match the type and take the radius out in one step.'], ['};', 'No default. A new shape would break the build here until handled.'], ['printf', '`%.2f` prints two decimals and `%n` ends the line.']], String.raw`3.14
6.00`),
        table('Records as map keys', ['Why it works', 'Detail'], [
          ['`equals` and `hashCode` come free', 'Two records with equal components are the same key'],
          ['Components are final', 'The hash cannot change while stored, if the component values are immutable'],
        ]),
        h('Text blocks'),
        code('Readable SQL and JSON', String.raw`String query = """
        SELECT name, city
        FROM users
        WHERE active = true
        """;`, [[1, 'Three quotes open the block (Java 15).'], [5, 'The closing quotes set how much indentation is removed.']]),
        note('tip', 'When not to use a record', "If the object must change over time, or must hide how it stores its data, write a normal class."),
        table('Common mistakes', ['Symptom', 'Cause', 'Fix'], [
          ['`cannot find symbol: method getPaise()`', 'Record accessors have no `get`', 'Call `paise()`'],
          ['`the switch expression does not cover all possible input values`', 'A permitted type is missing', 'Add its case'],
          ['`this case label is dominated by a preceding case label`', 'The wider case comes first', 'Move the guarded or narrower case up'],
          ['A record changed behind your back', 'It holds a mutable list or array', 'Copy it in the compact constructor'],
          ['`NullPointerException` from a switch', 'The value was `null`', 'Add `case null ->` or check first'],
        ]),
        note('info', 'Try it yourself', "Model a `Shape` as a sealed interface with `Circle` and `Rectangle` records, and write an `area` method using a switch with no default."),
        hand("In an interview, using a record for a small data type shows you have kept up."),
        quiz('Which does a record generate for you?', ['Setters for each field', 'equals, hashCode and toString', 'A database table', 'A no-argument constructor with defaults'], 1, 'Records are immutable data carriers and generate these methods.'),
        quiz('Why can a switch over a sealed interface omit `default`?', ['default is not allowed in Java', 'The compiler knows all permitted types', 'It always returns null otherwise', 'Records cannot be matched'], 1, 'The set of subtypes is closed, so the switch can be checked as exhaustive.'),
        qa(['Can a record extend a class?', 'No. A record implicitly extends `java.lang.Record`. It can implement interfaces.'],
          ['Are records deeply immutable?', 'No. The reference is final, but a list inside it can still change unless you copy it, for example with `List.copyOf`, in the compact constructor.']),
        keys('Records remove data class boilerplate', 'Sealed types close a hierarchy', 'Switch patterns match on type and shape', 'Know which version brought each feature'),
      ],
    },
    {
      id: 'memory-gc', title: 'Memory and Garbage Collection', minutes: 19, part: 'Part 5 · Under the hood',
      summary: 'Stack, heap, class loading, garbage collectors and how leaks still happen.',
      blocks: [
        h('Where things live'),
        p("The JVM splits memory into areas. Two matter most: each thread has a **stack** for method calls and local variables, and all threads share the **heap**, where objects live."),
        layers('JVM memory areas', [['Stack (one per thread)', 'frames, local variables, references'], ['Heap (shared)', 'all objects and arrays'], ['Metaspace', 'class information'], ['Code cache', 'machine code from the JIT']]),
        p("You never ask for memory or give it back by hand in Java, but you still need to know where things sit. It explains why two variables can share one object, why deep recursion crashes, and why a program can run out of memory."),
        code('What goes where', String.raw`static void register() {
    int attempts = 3;
    String name = new String("Asha");
    int[] marks = new int[100];
}`, [[2, 'The value 3 sits in this method frame on the stack.'], [3, 'The reference is on the stack, the String object on the heap.'], [4, 'The array is on the heap. When the method returns, nothing points to it.']]),
        cells('Memory while register() is running', [{ label: 'stack frame', cells: ['attempts: 3', 'name: ref', 'marks: ref'] }, { label: 'heap', cells: ['String "Asha"', 'int[100]'], highlight: [0, 1] }], 'When the method returns, the whole top row vanishes at once. The bottom row waits for the collector.'),
        analogy('Desk and warehouse', "The stack is your desk: quick, small and cleared when the task ends. The heap is the warehouse: large, shared and cleaned by a crew now and then."),
        hand("The rule for \"where\": whatever you make with `new` goes to the heap. The variable that points to it sits wherever the variable was declared. A local variable is on the stack, a field is inside its object on the heap."),
        h3('Following the stack and heap through two calls'),
        ex('Two frames, one object', String.raw`static void rename(StringBuilder label) {
    String suffix = "-v2";
    label.append(suffix);
}

public static void main(String[] args) {
    StringBuilder name = new StringBuilder("report");
    rename(name);
    System.out.println(name);
}`, [['new StringBuilder', 'One object on the heap. `name` in main refers to it.'], ['rename(name)', 'A new frame is pushed. `label` gets a copy of the reference.'], ['label.append', 'Changes the shared object.']], 'report-v2'),
        table('Memory at each moment', ['Moment', 'Stack frames', 'Who reaches the builder'], [
          ['After `new`', '`main`', '`name`'],
          ['Inside `rename`', '`rename` on top of `main`', '`name` and `label`'],
          ['After `rename` returns', '`main`', '`name`'],
          ['After `main` ends', 'none', 'nobody, so it is garbage'],
        ]),
        graph('Inside rename()', [['n', 'main: name', 12, 70, 'cyan'], ['l', 'rename: label', 12, 20, 'violet'], ['sb', 'StringBuilder object', 70, 45, 'green']], [['n', 'sb'], ['l', 'sb']]),
        table('Stack and heap', ['', 'Stack', 'Heap'], [
          ['Holds', 'Method frames with locals', 'Objects and arrays'],
          ['Shared between threads', 'No, one each', 'Yes'],
          ['Freed', 'Automatically when the method returns', 'By the garbage collector'],
          ['Size setting', '`-Xss`', '`-Xms` and `-Xmx`'],
          ['When full', '`StackOverflowError`', '`OutOfMemoryError`'],
        ]),
        h('Garbage collection'),
        p("The **garbage collector** frees objects that can no longer be reached from **GC roots**, such as local variables on a stack and static fields. Most objects die young, so the heap is split into generations."),
        flow('Life of an object', [['Eden', 'new objects'], ['Survivor', 'lived through a collection'], ['Old generation', 'long lived'], ['Reclaimed', 'when unreachable']]),
        { t: 'diagram', kind: 'graph', title: 'Reachable or not', nodes: [{ id: 'root', label: 'stack variable', x: 10, y: 25 }, { id: 'a', label: 'User', x: 45, y: 25, tone: 'green' }, { id: 'b', label: 'Address', x: 80, y: 25, tone: 'green' }, { id: 'c', label: 'old Order', x: 45, y: 78, tone: 'red' }, { id: 'd', label: 'old Item', x: 80, y: 78, tone: 'red' }], edges: [{ from: 'root', to: 'a', directed: true }, { from: 'a', to: 'b', directed: true }, { from: 'c', to: 'd', directed: true }, { from: 'd', to: 'c', directed: true }], caption: 'The two red objects point at each other, but no path from a root reaches them, so both are collected.' },
        hand("The collector does not hunt for rubbish. It starts from things you can still use, follows every reference, and keeps whatever it can reach. Everything left over is rubbish by definition."),
        h3('How a collection works'),
        steps(
          ['Pause', "Application threads are stopped at safe points so the references do not move while being read."],
          ['Mark', "Starting at the GC roots, follow every reference and mark each object reached."],
          ['Move or sweep', "Surviving objects are copied together into a clean area. Whatever was not marked is simply left behind, so dead objects cost almost nothing."],
          ['Resume', "The threads continue. Free memory is one continuous space again, which makes the next `new` very fast."],
        ),
        p("A **young collection** looks only at the new objects, where most are already dead, so it is quick. Objects that survive several rounds are **promoted** to the old generation, which is collected less often. Newer collectors do much of the marking while your program keeps running, to shorten the pauses."),
        cells('One young collection', [{ label: 'Eden before', cells: ['A', 'B', 'C', 'D', 'E'], highlight: [1] }, { label: 'Survivor after', cells: ['B', '', '', '', ''], highlight: [0] }, { label: 'Eden after', cells: ['', '', '', '', ''] }], 'Only B was still reachable. It was copied out, and all of Eden is free again.'),
        table('Common collectors', ['Collector', 'Aim', 'Flag'], [
          ['G1 (default on server machines)', 'Balance of throughput and pause time', '`-XX:+UseG1GC`'],
          ['ZGC', 'Very short pauses on large heaps', '`-XX:+UseZGC`'],
          ['Parallel', 'Highest throughput for batch jobs', '`-XX:+UseParallelGC`'],
          ['Serial', 'Small programs and containers', '`-XX:+UseSerialGC`'],
        ]),
        shell('Setting the heap size', "java -Xms512m -Xmx2g -Xlog:gc App", [[1, 'Start with 512 MB, allow up to 2 GB and log each collection.']]),
        h('Setting a variable to null'),
        p("You rarely need `x = null;`. A local variable disappears with its method anyway. It matters mainly for something long lived, such as a field or a slot in your own array, that would otherwise keep a large object reachable."),
        code('One object, two names', String.raw`StringBuilder first = new StringBuilder("report");
StringBuilder second = first;

first = null;
System.out.println(second);

second = null;`, [[4, 'Not collectable: `second` still reaches the object.'], [7, 'Now nothing reaches it, so the collector may reclaim it whenever it likes.']], 'report'),
        h('Leaks in a garbage collected language'),
        p("A **memory leak** in Java means objects you no longer need are still reachable."),
        code('A cache that only grows', String.raw`class SessionCache {
    private static final Map<String, byte[]> SESSIONS = new HashMap<>();

    static void open(String id) {
        SESSIONS.put(id, new byte[1_000_000]);
    }

    static void close(String id) {
        SESSIONS.remove(id);
    }
}`, [[2, 'A static map lives as long as the class, so everything in it stays alive.'], [9, 'Forget to call this and the heap fills until OutOfMemoryError.']]),
        list('Static collections that are never trimmed', 'Listeners that are registered and never removed', 'Resources that are not closed', '`ThreadLocal` values left on pooled threads'),
        { t: 'compare', left: { title: 'Leak', tone: 'bad', lang: 'java', code: 'static final List<byte[]> HISTORY = new ArrayList<>();\n\nvoid handle(byte[] request) {\n    HISTORY.add(request); // never removed\n}' }, right: { title: 'Bounded', tone: 'good', lang: 'java', code: 'private final Deque<byte[]> recent = new ArrayDeque<>();\n\nvoid handle(byte[] request) {\n    recent.addLast(request);\n    if (recent.size() > 100) recent.removeFirst();\n}' } },
        h3('Finding the leak, step by step'),
        steps(
          ['Confirm', "Watch the heap in use after collections. A steady climb over hours is the sign."],
          ['Capture', "`jcmd <pid> GC.heap_dump /tmp/heap.hprof` writes every live object to a file. The file can contain private data, so handle it carefully."],
          ['Open', "Load it in Eclipse Memory Analyzer and look for the types using the most memory."],
          ['Trace to a root', "Ask for the path to GC roots. It shows which static field or thread is still holding on."],
          ['Fix and verify', "Remove the reference or bound the collection, then watch the graph again."],
        ),
        tree('What a path to a root might show', { label: 'GC root: class SessionCache', children: [{ label: 'static SESSIONS', sub: 'HashMap', children: [{ label: 'entry "user-8812"', children: [{ label: 'byte[1000000]', sub: 'cannot be collected' }] }] }] }),
        h('Class loading'),
        p("Classes are loaded when first needed. A **class loader** finds the bytecode, the JVM verifies it, and static initialisation runs once. Loaders ask their parent first, which stops your code replacing core classes."),
        h3('Softer references'),
        p("A normal variable is a **strong reference**: while it can be reached, the object stays. A `WeakReference` points at an object without keeping it alive, so the collector may take it once no strong reference remains. A `WeakHashMap` uses this for keys. You rarely write either one, but interviewers ask, and a real cache is usually better built with a size limit and an expiry time."),
        table('Reference strength', ['Kind', 'Collected when', 'Used for'], [
          ['Strong', 'Only when unreachable', 'Everything normal'],
          ['Soft', 'Memory runs short', 'Memory sensitive caches'],
          ['Weak', 'The next collection after strong references are gone', 'Extra data attached to another object'],
          ['Phantom', 'After the object is finished with', 'Cleanup bookkeeping'],
        ]),
        h('Following one object through a program'),
        { t: 'steps', items: [
          { title: 'Created', text: "`new User()` reserves space in Eden and runs the constructor." },
          { title: 'Referenced', text: "A local variable on the stack points to it, so it is reachable." },
          { title: 'Dropped', text: "The method returns. The frame and its variable disappear." },
          { title: 'Collected', text: "At the next young collection nothing reaches the object, so its space is reused." },
        ] },
        h('What a pause is'),
        p("To move objects safely, the collector sometimes stops all application threads for a moment. This is a **stop the world pause**. Young collections are usually short. Choosing a collector is mostly a trade between total work done and how long these pauses are."),
        table('Symptoms and first checks', ['Symptom', 'First check'], [
          ['`OutOfMemoryError: Java heap space`', 'Heap dump: what is holding the memory'],
          ['`OutOfMemoryError: Metaspace`', 'Classes generated or loaded repeatedly'],
          ['High CPU with many collections', 'Heap too small or very fast allocation'],
          ['`StackOverflowError`', 'Recursion without a base case'],
        ]),
        shell('Looking inside a running program', "jps -l\njcmd <pid> GC.heap_info\njcmd <pid> Thread.print", [[1, 'List running Java processes with their ids.'], [2, 'Show how full the heap is.'], [3, 'Dump what every thread is doing.']]),
        ex('Reading a collection log line', String.raw`[0.412s][info][gc] GC(3) Pause Young (Normal) (G1 Evacuation Pause) 52M->11M(256M) 3.214ms`, [['52M->11M', 'In use before and after, the total heap size in brackets, and how long the pause took. GC(3) is the fourth collection, since counting starts at 0.']]),
        table('What the numbers tell you', ['You see', 'Meaning'], [
          ['The "after" value stays level over hours', 'Healthy'],
          ['The "after" value climbs steadily', 'Probably a leak'],
          ['`Pause Full` appearing again and again', 'The heap is nearly full and the collector is struggling'],
          ['Many collections per second', 'Very high allocation rate or a small heap'],
        ]),
        p("Inside a container, remember that the heap is only part of the memory a JVM uses. Thread stacks, Metaspace and the code cache need room too. By default the JVM takes a share of the container limit, and `-XX:MaxRAMPercentage` changes that share."),
        note('remember', 'Do not tune early', "The default settings are good. Measure first, change one flag at a time and measure again."),
        note('info', 'Try it yourself', "Write a loop that keeps adding large arrays to a list and run it with `-Xmx64m -Xlog:gc`. Watch the collections happen until the error appears."),
        hand("`System.gc()` is only a request. Do not build logic around it."),
        quiz('Where is an object created with `new` stored?', ['On the stack', 'On the heap', 'In the code cache', 'On disk'], 1, 'Objects live on the heap, and references to them may be on the stack.'),
        quiz('When is an object eligible for garbage collection?', ['When its method is long', 'When it is no longer reachable from any GC root', 'After one minute', 'When you set any variable to null'], 1, 'Reachability decides it. Other references may still point to the object.'),
        qa(['What is the difference between StackOverflowError and OutOfMemoryError?', 'The first means a thread ran out of stack, usually deep recursion. The second means the JVM could not allocate memory, commonly a full heap.'],
          ['How do you investigate a memory leak?', 'Watch heap usage after collections, take a heap dump with `jcmd <pid> GC.heap_dump`, and open it in a tool such as Eclipse Memory Analyzer to find what keeps objects alive.']),
        keys('Locals and references on the stack, objects on the heap', 'The collector removes unreachable objects', 'G1 is the usual default', 'Leaks come from references you forgot about'),
      ],
    },
    {
      id: 'concurrency', title: 'Threads, Synchronisation and Virtual Threads', minutes: 19, part: 'Part 5 · Under the hood',
      summary: 'Run work at the same time without corrupting data.',
      blocks: [
        h('What a thread is'),
        p("A **thread** is an independent path of execution inside a program. Several threads share the heap, which is both the benefit and the danger."),
        p("A normal program does one thing at a time, top to bottom. With two threads, two lists of instructions move forward together. You do not control which one gets ahead: the operating system switches between them whenever it likes, even in the middle of a line."),
        { t: 'diagram', kind: 'seq', title: 'start and join', actors: ['main', 'worker'], messages: [{ from: 0, to: 1, text: 'start(): worker begins' }, { from: 0, to: 0, text: 'join(): main waits' }, { from: 1, to: 1, text: 'prints "working"' }, { from: 1, to: 0, text: 'finished', dashed: true }, { from: 0, to: 0, text: 'prints "done"' }] },
        code('Starting a thread', String.raw`Thread worker = new Thread(() -> System.out.println("working"));
worker.start();
worker.join();
System.out.println("done");`, [[1, 'The lambda is a Runnable: the work to do.'], [2, '`start` creates a new thread. Calling `run` would stay on the current one.'], [3, 'Wait for it to finish. `join` can throw InterruptedException.']], 'working\ndone'),
        h3('Two ways to give a thread its work'),
        ex('Names make logs readable', String.raw`Runnable task = () ->
        System.out.println("running on " + Thread.currentThread().getName());

Thread worker = new Thread(task, "report-worker");
worker.start();
worker.join();

task.run();`, [['Runnable task', 'The work, described separately from who runs it.'], ['"report-worker"', 'A name shows up in stack dumps and logs.'], ['task.run()', 'Runs right here, on the main thread.']], String.raw`running on report-worker
running on main`),
        p("`join` and `sleep` can be interrupted from outside, so they declare the checked `InterruptedException`. Put them in a method that says `throws InterruptedException`, or catch it and call `Thread.currentThread().interrupt()` to keep the signal."),
        h('Race conditions'),
        p("`count++` looks like one step but is three: read, add, write. Two threads can read the same old value and one update is lost. This is a **race condition**."),
        { t: 'diagram', kind: 'seq', title: 'A lost update', actors: ['Thread A', 'count', 'Thread B'], messages: [{ from: 0, to: 1, text: 'read 5' }, { from: 2, to: 1, text: 'read 5' }, { from: 0, to: 1, text: 'write 6' }, { from: 2, to: 1, text: 'write 6' }] },
        hand("Picture two people updating one number on a whiteboard. Both read 5, both work out 6 in their heads, both write 6. Two visits happened and the board shows one. Nobody did anything wrong alone."),
        h3('The lost update, measured'),
        ex('Run this a few times', String.raw`public class Race {
    static int count = 0;

    public static void main(String[] args) throws InterruptedException {
        Runnable work = () -> {
            for (int i = 0; i < 100_000; i++) count++;
        };
        Thread a = new Thread(work);
        Thread b = new Thread(work);
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println(count);
    }
}`, [['count++', 'Read, add, write. Another thread can slip in between.'], ['a.join()', 'Wait for both before reading the result.']], '137482'),
        p("The printed number is one example. It differs from run to run and is usually below 200000, though now and then it happens to be exactly right. That randomness is what makes these bugs hard: the test can pass many times and fail in production."),
        code('Three ways to be correct', String.raw`class Counters {
    private int plain;
    private int locked;
    private final AtomicInteger atomic = new AtomicInteger();

    void hit() {
        plain++;
        synchronized (this) {
            locked++;
        }
        atomic.incrementAndGet();
    }
}`, [[7, 'Unsafe: updates can be lost.'], [8, 'Only one thread at a time may enter this block for the same object.'], [11, 'A lock free atomic update, ideal for a single counter.']]),
        p("Two words appear in the table. **Atomicity** means the whole operation happens as one step that no other thread can split. **Visibility** means that when one thread writes a value, other threads actually see the new value and not an old cached copy."),
        table('Tools and what they promise', ['Tool', 'Visibility', 'Atomicity', 'Use for'], [
          ['`volatile`', 'Yes', 'No (`++` still unsafe)', 'A stop flag'],
          ['`synchronized`', 'Yes', 'Yes, for the block', 'Several related fields'],
          ['`AtomicInteger`', 'Yes', 'Yes, one variable', 'Counters'],
          ['`ReentrantLock`', 'Yes', 'Yes', 'Timeouts, interruptible locking'],
          ['`ConcurrentHashMap`', 'Yes', 'Per operation', 'Shared maps'],
        ]),
        code('A stop flag with volatile', String.raw`class Worker implements Runnable {
    private volatile boolean running = true;

    public void run() {
        while (running) {
            // do one small piece of work
        }
        System.out.println("stopped");
    }

    void stop() {
        running = false;
    }
}`, [[2, 'Without `volatile`, the looping thread might never notice the change.'], [5, 'Checked again on every round.'], [12, 'Called from a different thread. One plain write, so no lock is needed.']]),
        seq('What synchronized does', ['Thread A', 'lock of the object', 'Thread B'], [[0, 1, 'acquire'], [2, 1, 'tries to acquire, must wait'], [0, 0, 'count++'], [0, 1, 'release', true], [1, 2, 'now yours', true], [2, 2, 'count++']], 'Only code that takes the same lock is kept out. A method that touches count without it can still interfere.'),
        h('Deadlock'),
        p("A **deadlock** happens when thread A holds lock 1 and waits for lock 2, while thread B holds lock 2 and waits for lock 1. The simple cure is to always take locks in the same order."),
        flow('A circle of waiting', [['A holds lock 1', 'wants lock 2'], ['B holds lock 2', 'wants lock 1'], ['Nobody moves', 'deadlock']]),
        { t: 'codetabs', tabs: [
  { label: 'Can deadlock', lang: 'java', code: 'void transfer(Account from, Account to, long amount) {\n    synchronized (from) {\n        synchronized (to) {\n            from.withdraw(amount);\n            to.deposit(amount);\n        }\n    }\n}' },
  { label: 'Same order always', lang: 'java', code: 'void transfer(Account from, Account to, long amount) {\n    Account first  = from.id() < to.id() ? from : to;\n    Account second = first == from ? to : from;\n    synchronized (first) {\n        synchronized (second) {\n            from.withdraw(amount);\n            to.deposit(amount);\n        }\n    }\n}' },
] },
        hand("In the first version, one thread sends A to B while another sends B to A. Each grabs its own `from` and waits for the other's. Locking by the smaller id first means both reach for the same lock first, so one simply waits its turn."),
        h('Executors'),
        p("Do not create a thread for each task by hand. An **executor** manages a pool and gives back a `Future` for each result."),
        code('A thread pool', String.raw`try (ExecutorService pool = Executors.newFixedThreadPool(4)) {
    Future<Integer> price = pool.submit(() -> 450);
    Future<Integer> tax = pool.submit(() -> 81);
    System.out.println(price.get() + tax.get());
}`, [[1, 'Four reusable threads. Executors can be closed by try with resources since Java 19.'], [2, 'Submitting returns at once.'], [4, '`get` waits for the result. It throws checked exceptions in real code.']], '531'),
        p("`CompletableFuture` goes further: you chain steps that run when earlier ones finish, with `thenApply`, `thenCombine` and `exceptionally`."),
        h('Virtual threads (Java 21)'),
        p("A normal **platform thread** is an operating system thread, so a few thousand is a practical limit. A **virtual thread** is managed by the JVM and is very cheap, so you can have a very large number of them. While one waits for the network or a database, its carrier thread runs another."),
        code('One virtual thread per task', String.raw`try (ExecutorService pool = Executors.newVirtualThreadPerTaskExecutor()) {
    for (int i = 0; i < 10_000; i++) {
        pool.submit(() -> {
            Thread.sleep(Duration.ofSeconds(1));
            return null;
        });
    }
}`, [[1, 'No pool size to tune. Each task gets its own virtual thread.'], [4, 'Sleeping frees the carrier thread. All ten thousand finish in about a second.']]),
        table('Platform and virtual threads', ['', 'Platform thread', 'Virtual thread'], [
          ['Managed by', 'Operating system', 'The JVM'],
          ['Cost to create', 'Higher, so you pool them', 'Very low, so create one per task'],
          ['While waiting for I/O', 'Stays occupied', 'Steps off its carrier'],
          ['Best for', 'Heavy calculation', 'Many tasks that mostly wait'],
        ]),
        p("Since Java 24, a virtual thread that waits inside a `synchronized` block also releases its carrier. Older advice to replace every `synchronized` with `ReentrantLock` for this reason is out of date."),
        note('remember', 'What they do not do', "Virtual threads help work that **waits**. They do not make heavy calculation faster, and shared data still needs the same care."),
        analogy('Restaurant waiters', "A waiter does not stand in the kitchen until one dish is ready. They take other orders meanwhile. A virtual thread frees its carrier in the same way."),
        h('The life of a thread'),
        flow('States', [['NEW', 'created'], ['RUNNABLE', 'ready or running'], ['BLOCKED', 'waiting for a lock'], ['WAITING', 'waiting for a signal'], ['TIMED_WAITING', 'waiting with a time limit'], ['TERMINATED', 'finished']]),
        h('Chaining with CompletableFuture'),
        code('Two calls at once, then combine', String.raw`CompletableFuture<Integer> price = CompletableFuture.supplyAsync(() -> 450);
CompletableFuture<Integer> shipping = CompletableFuture.supplyAsync(() -> 50);

String bill = price.thenCombine(shipping, Integer::sum)
        .thenApply(total -> "Pay " + total)
        .exceptionally(error -> "Could not calculate")
        .join();

System.out.println(bill);`, [[1, 'Starts on a background thread right away.'], [4, 'Runs when both results are ready.'], [6, 'A fallback if any earlier step fails.'], [7, 'Wait for the final result.']], 'Pay 500'),
        h3('Sharing a map between threads'),
        ex('Counting safely', String.raw`var hits = new ConcurrentHashMap<String, Integer>();

try (var pool = Executors.newFixedThreadPool(4)) {
    for (int i = 0; i < 1000; i++) {
        pool.submit(() -> hits.merge("home", 1, Integer::sum));
    }
}

System.out.println(hits.get("home"));`, [['ConcurrentHashMap', 'Built for access from many threads.'], ['merge', 'Read and update as one atomic step. A separate get then put would lose updates.'], ['System.out', 'Leaving the try block waits for all the tasks.']], '1000'),
        h('Producer and consumer'),
        code('A blocking queue does the waiting for you', String.raw`BlockingQueue<String> jobs = new ArrayBlockingQueue<>(10);

Thread producer = new Thread(() -> {
    try {
        jobs.put("send email");
        jobs.put("stop");
    } catch (InterruptedException e) {
        Thread.currentThread().interrupt();
    }
});

Thread consumer = new Thread(() -> {
    try {
        String job;
        while (!(job = jobs.take()).equals("stop")) {
            System.out.println("Doing " + job);
        }
    } catch (InterruptedException e) {
        Thread.currentThread().interrupt();
    }
});

producer.start();
consumer.start();`, [[5, '`put` waits if the queue is full.'], [8, 'Restore the interrupt flag so callers can still see it.'], [15, '`take` waits if the queue is empty.']], 'Doing send email'),
        table('Symptom, cause, fix', ['Symptom', 'Cause', 'Fix'], [
          ['Totals are sometimes too low', 'Race condition', 'Atomic class or lock'],
          ['A loop never notices a flag', 'No visibility guarantee', '`volatile`'],
          ['Program hangs, CPU idle', 'Deadlock', 'Fixed lock order, read a thread dump'],
          ['Program does not exit', 'A thread pool was never shut down', 'try with resources or `shutdown()`'],
          ['An exception vanished', 'It is stored in a `Future` nobody read', 'Call `get()` and handle `ExecutionException`'],
        ]),
        note('info', 'Try it yourself', "Increase a plain int from two threads 100,000 times each and print the result a few times. Then fix it twice: once with `synchronized` and once with `AtomicInteger`."),
        hand("The easiest concurrent bug to fix is the one you avoided by not sharing mutable data."),
        quiz('What does `volatile` guarantee?', ['That `count++` is atomic', 'That other threads see the latest write', 'That only one thread runs', 'That no deadlock occurs'], 1, 'It gives visibility, not atomic compound updates.'),
        quiz('What happens if you call `thread.run()` instead of `thread.start()`?', ['A compile error', 'Two threads start', 'The code runs on the current thread', 'Nothing at all'], 2, '`run` is an ordinary method call.'),
        qa(['`synchronized` versus `ReentrantLock`?', 'Both give mutual exclusion. `synchronized` is simpler and releases automatically. `ReentrantLock` adds timed and interruptible acquisition and multiple conditions, and you must unlock in `finally`.'],
          ['`wait` versus `sleep`?', '`sleep` pauses the thread and keeps any locks. `wait` is called while holding a monitor, releases it and waits to be notified.'],
          ['When would you choose virtual threads?', 'For servers doing many blocking calls, such as one request per thread talking to databases and APIs. For CPU bound work, use a pool sized to the processor count.']),
        keys('Shared mutable state needs protection', 'Use atomics, locks or concurrent collections', 'Take locks in a consistent order', 'Executors manage threads, and virtual threads suit waiting work'),
      ],
    },
    {
      id: 'files-build-testing', title: 'Files, Packages, Maven and Testing', minutes: 17, part: 'Part 6 · Job ready',
      summary: 'Read and write files, organise a project, use a build tool and write your first tests.',
      blocks: [
        h('Files'),
        p("The `Path` and `Files` classes handle most file work in a few lines."),
        p("A variable disappears when the program ends. A file stays. A `Path` is only the address of a file (it may not exist yet), and `Files` is the set of tools that act on that address."),
        table('Everyday file operations', ['Call', 'What it does'], [
  ['`Files.exists(path)`', 'Is there something at this address?'],
  ['`Files.readString(path)`', 'The whole file as one string'],
  ['`Files.writeString(path, text)`', 'Create or replace the file'],
  ['`Files.writeString(path, text, StandardOpenOption.APPEND)`', 'Add to the end of an existing file'],
  ['`Files.createDirectories(path)`', 'Make the folder and any missing parents'],
  ['`Files.delete(path)`', 'Remove it, with an error if it is missing'],
]),
        code('Write, read and process', String.raw`Path file = Path.of("tasks.txt");
Files.writeString(file, "learn java\nbuild api\n");

List<String> lines = Files.readAllLines(file);
System.out.println(lines.size());

try (Stream<String> stream = Files.lines(file)) {
    stream.map(String::toUpperCase).forEach(System.out::println);
}`, [[2, 'Creates or replaces the file. These calls throw IOException.'], [4, 'Loads everything into memory: fine for small files.'], [7, 'Reads lazily, line by line. Close it with try with resources.']], '2\nLEARN JAVA\nBUILD API'),
        hand("`readAllLines` pours the whole file into memory. `Files.lines` hands you one line at a time. For a shopping list it makes no difference. For a 5 GB log, only the second one survives."),
        h3('Paths and what can go wrong'),
        ex('Building paths safely', String.raw`Path folder = Path.of("data", "reports");
Path file = folder.resolve("march.txt");

Files.createDirectories(folder);
Files.writeString(file, "ok");

System.out.println(file.getFileName());
System.out.println(Files.exists(file));

try {
    Files.readString(Path.of("missing.txt"));
} catch (NoSuchFileException e) {
    System.out.println("Not found: " + e.getMessage());
}`, [['Path.of("data", "reports")', 'No slashes typed by hand, so it works on every system.'], ['resolve', 'Adds a name below a folder.'], ['NoSuchFileException', 'A subclass of IOException, from java.nio.file.']], String.raw`march.txt
true
Not found: missing.txt`),
        p("A **relative path** such as `data/reports` starts from the folder you ran the program in, not the folder holding the source file. When a file that exists is \"not found\", print `file.toAbsolutePath()` and look at where Java is really searching."),
        h3('Adding to a file and listing a folder'),
        ex('Append, then list', String.raw`Path log = Path.of("app.log");
Files.writeString(log, "started\n");
Files.writeString(log, "stopped\n", StandardOpenOption.APPEND);
System.out.print(Files.readString(log));

try (Stream<Path> entries = Files.list(Path.of("."))) {
    entries.filter(f -> f.toString().endsWith(".log"))
           .forEach(f -> System.out.println(f.getFileName()));
}`, [['StandardOpenOption.APPEND', 'Without it the second write would replace the first line.'], ['Files.list', 'The entries directly inside a folder. Close the stream.']], String.raw`started
stopped
app.log`),
        flow('The life of a file read', [['Path', 'just an address'], ['open', 'the OS finds the file'], ['read', 'bytes arrive'], ['decode', 'UTF-8 turns bytes into text'], ['close', 'the handle is freed']], '`Files` methods use UTF-8 unless you ask for another encoding, which keeps results the same on every machine.'),
        p("The output assumes `app.log` is the only file ending in `.log` in the folder you run from."),
        code('A worked example: totalling a CSV file', String.raw`Path file = Path.of("sales.csv");
Files.writeString(file, "pen,20\nbook,150\nbag,700\n");

int total = 0;
for (String line : Files.readAllLines(file)) {
    String[] parts = line.split(",");
    total += Integer.parseInt(parts[1]);
}
System.out.println("Total: " + total);`, [[6, '`pen,20` becomes the two parts `pen` and `20`.'], [7, 'Text from a file must be converted before you can add it.']], 'Total: 870'),
        p("A CSV file is plain text with commas between values. Splitting on commas is fine for simple data like this. Real files can have commas inside quoted values, so use a CSV library for those."),
        h('Packages and imports'),
        p("A **package** groups related classes and matches the folder path. `import` lets you use a class by its short name."),
        tree('A standard Maven project', { label: 'my-app', children: [{ label: 'pom.xml', sub: 'build file' }, { label: 'src/main/java', sub: 'your code' }, { label: 'src/test/java', sub: 'your tests' }, { label: 'target', sub: 'generated output' }] }),
        h('Build tools'),
        p("Real projects use libraries written by others. **Maven** or **Gradle** downloads them, compiles, tests and packages your app."),
        { t: 'code', lang: 'xml', title: 'pom.xml (the important part)', code: `<dependencies>
  <dependency>
    <groupId>org.junit.jupiter</groupId>
    <artifactId>junit-jupiter</artifactId>
    <version>5.11.4</version>
    <scope>test</scope>
  </dependency>
</dependencies>`, notes: [{ line: 3, text: 'Who publishes the library.' }, { line: 4, text: 'Which library.' }, { line: 6, text: 'Needed only while testing. Check for the newest version when you start a project.' }] },
        shell('Everyday Maven commands', "mvn compile\nmvn test\nmvn package", [[1, 'Compile the main code.'], [2, 'Compile and run the tests.'], [3, 'Build the jar file in target.']]),
        flow('What mvn package does, in order', [['validate', 'is the project sound'], ['compile', 'main code'], ['test', 'compile and run tests'], ['package', 'make the jar']], 'Asking for a later step runs all the earlier ones. A failing test stops the build.'),
        h3('How a dependency reaches your program'),
        flow('What happens to one entry in pom.xml', [['Read pom.xml', 'group, artifact, version'], ['Check ~/.m2', 'already downloaded?'], ['Download', 'from Maven Central'], ['Add to classpath', 'for compile or test'], ['Package', 'by scope']], 'The classpath is the list of places Java searches for classes. A library may bring further libraries with it, called transitive dependencies. `mvn dependency:tree` shows them all.'),
        table('Dependency scopes', ['Scope', 'Available when', 'Example'], [
          ['`compile` (default)', 'Compiling, testing and running', 'A JSON library'],
          ['`test`', 'Only in tests', 'JUnit'],
          ['`runtime`', 'Running and testing, not compiling', 'A database driver'],
          ['`provided`', 'Compiling and testing, the server supplies it later', 'Servlet API in an external server'],
        ]),
        h('Your first test'),
        p("A **unit test** calls a small piece of code and checks the answer automatically."),
        p("Each test follows the same shape: **arrange** the inputs, **act** by calling the code, **assert** what you expect. Running `mvn test` runs all of them in seconds, so you find out at once if a change broke something."),
        code('PriceTest.java', String.raw`import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class PriceTest {

    static int discounted(int price, int percent) {
        if (percent < 0 || percent > 100) throw new IllegalArgumentException();
        return price - price * percent / 100;
    }

    @Test
    void appliesTheDiscount() {
        assertEquals(900, discounted(1000, 10));
    }

    @Test
    void rejectsNonsense() {
        assertThrows(IllegalArgumentException.class, () -> discounted(1000, 150));
    }
}`, [[11, '`@Test` marks a method for JUnit to run.'], [13, 'Expected value first, then the actual one.'], [18, 'Passes only if the call throws that exception.']]),
        h3('Setting up and repeating'),
        ex('One setup, many inputs', String.raw`class DiscountTest {
    private List<Integer> prices;

    @BeforeEach
    void setUp() {
        prices = new ArrayList<>(List.of(100, 200));
    }

    @ParameterizedTest
    @CsvSource({ "1000, 0, 1000", "1000, 10, 900", "1000, 100, 0" })
    void discounts(int price, int percent, int expected) {
        assertEquals(expected, PriceTest.discounted(price, percent));
    }

    @Test
    void startsFresh() {
        prices.add(300);
        assertEquals(3, prices.size());
    }
}`, [['@BeforeEach', 'Runs before every test, so no test sees what another changed.'], ['@ParameterizedTest', 'One test method, run once per row.'], ['@CsvSource', 'Each string is one row of arguments.']]),
        p("The imports come from `org.junit.jupiter.api` and `org.junit.jupiter.params`, both included in the `junit-jupiter` dependency shown earlier."),
        hand("A test is your manual checking written down once. Instead of running the program and squinting at the output every time, you say what the right answer is, and the computer does the squinting."),
        ex('What mvn test prints (shortened)', String.raw`[INFO] Running PriceTest
[INFO] Tests run: 2, Failures: 0, Errors: 0, Skipped: 0
[INFO] BUILD SUCCESS`, [['Failures: 0', 'A failure is a check that did not hold. An error is an unexpected exception.']]),
        p("When a check fails you see the expected and actual values, for example `expected: <900> but was: <1000>`. That line usually tells you the bug. JUnit 6 is the current major version and keeps the same `org.junit.jupiter` annotations you see here; start a new project on the newest release."),
        flow('Where Java goes next', [['Core Java', 'this topic'], ['SQL', 'store data'], ['JDBC and JPA', 'talk to a database'], ['Spring Boot', 'build APIs'], ['Docker', 'ship it']]),
        analogy('A recipe with suppliers', "The build file lists ingredients and steps. The build tool orders the ingredients and cooks the same dish every time."),
        table('What to test', ['Kind of case', 'For `discounted(price, percent)`'], [
  ['Normal', '1000 at 10 percent gives 900'],
  ['Edges', '0 percent and 100 percent'],
  ['Invalid input', '-1 and 150 are rejected'],
]),
        h('Talking to a database with JDBC'),
        p("**JDBC** is the standard way Java talks to databases. Frameworks sit on top of it, but interviewers still ask how it works."),
        code('A safe query', String.raw`String sql = "SELECT name FROM users WHERE city = ?";

try (Connection db = DriverManager.getConnection(url, user, password);
     PreparedStatement query = db.prepareStatement(sql)) {
    query.setString(1, city);
    try (ResultSet rows = query.executeQuery()) {
        while (rows.next()) {
            System.out.println(rows.getString("name"));
        }
    }
}`, [[1, 'The `?` is a placeholder. Never glue user input into the SQL text.'], [3, 'Everything opened here is closed automatically.'], [5, 'The value is sent separately, which blocks SQL injection.'], [7, '`next` moves to the following row.']]),
        h('Project habits that matter'),
        list('Keep secrets such as passwords in environment variables, never in the code', 'Commit `pom.xml`, ignore the `target` folder', 'Write a README that says how to run the project in three commands', 'Run the tests before every push'),
        table('Maven and Gradle', ['', 'Maven', 'Gradle'], [
          ['Build file', '`pom.xml` (XML)', '`build.gradle` or `build.gradle.kts`'],
          ['Style', 'Fixed lifecycle, convention first', 'Scriptable and flexible'],
          ['Common in', 'Enterprise services', 'Android and large builds'],
        ]),
        table('Common mistakes', ['Symptom', 'Cause', 'Fix'], [
          ['`unreported exception IOException`', 'File calls throw a checked exception', 'Add `throws IOException` or catch it'],
          ['Tests are not run at all', 'Wrong folder or class name', 'Put them in `src/test/java` and end the name with `Test`'],
          ['`package org.junit.jupiter.api does not exist`', 'Dependency missing or wrong scope', 'Check `pom.xml`, then reload the project'],
          ['Works in the editor, fails from the jar', 'A file read by a path inside `src`', 'Put it in `src/main/resources` and load it from the classpath'],
          ['`no main manifest attribute`', 'The jar does not name a start class', 'Configure the jar plugin, or run `java -cp app.jar com.example.App`'],
        ]),
        note('info', 'Try it yourself', "Build a small command line to-do app: add, list and delete tasks saved in a text file, with unit tests for the add and delete logic. Put it on GitHub."),
        hand("A small project with tests and a clear README speaks louder in an interview than a list of course certificates."),
        quiz('What is the job of Maven?', ['To edit code', 'To manage dependencies and build the project', 'To replace the JVM', 'To host websites'], 1, 'It resolves libraries and runs the build lifecycle.'),
        quiz('Where do test classes go in a Maven project?', ['src/main/java', 'target', 'src/test/java', 'The project root'], 2, 'This is the standard layout.'),
        qa(['What is a jar file?', 'A zip archive of class files and resources, often with a manifest naming the main class. It is the usual way to ship Java code.'],
          ['What makes a good unit test?', 'It is fast, independent of other tests, deterministic and checks one behaviour with a clear name.']),
        keys('Use `Path` and `Files` for file work', 'Follow the standard project layout', 'Maven or Gradle manages libraries', 'Test normal cases and failure cases'),
      ],
    },
    {
      id: 'interview-round', title: 'Interview Round: Puzzles and Coding Questions', minutes: 19, part: 'Part 6 · Job ready',
      summary: 'Output puzzles, favourite coding problems and quick answers to revise before the call.',
      blocks: [
        h('How to answer'),
        steps0(),
        flow('What the interviewer is scoring', [['Understand', 'good questions'], ['Plan', 'sensible structure'], ['Code', 'clean and correct'], ['Test', 'you find your own bugs'], ['Discuss', 'cost and trade-offs']], 'A silent, perfect solution scores lower than you might expect. Talk while you work.'),
        table('Edge cases to ask about', ['Input', 'Ask or test'], [
          ['String', 'Empty, `null`, upper and lower case, spaces, non-English characters'],
          ['Array or list', 'Empty, one element, duplicates, already sorted'],
          ['Number', 'Zero, negative, very large (overflow)'],
          ['Result', 'What to return when there is no answer'],
        ]),
        h('Output puzzles'),
        code('Integer caching', String.raw`Integer a = 127, b = 127;
Integer c = 128, d = 128;

System.out.println(a == b);
System.out.println(c == d);
System.out.println(c.equals(d));`, [[4, 'Values from -128 to 127 are cached, so these are the same object.'], [5, 'Outside that range you normally get two objects, so compare with `equals`.']], 'true\nfalse\ntrue'),
        cells('Why 127 and 128 behave differently', [{ label: 'a, b', cells: ['one cached object (127)'], highlight: [0] }, { label: 'c', cells: ['object (128)'] }, { label: 'd', cells: ['another object (128)'] }], '`==` compares which object, not which number.'),
        code('Strings and compile time constants', String.raw`String full = "javacode";
String part = "java";
final String fixed = "java";

System.out.println((part + "code") == full);
System.out.println((fixed + "code") == full);`, [[5, 'Joined at run time, so a new object.'], [6, '`fixed` is a constant, so the compiler joins it into the pooled literal.']], 'false\ntrue'),
        hand("The only question in both puzzles is when the value gets built. If the compiler can work it out while compiling, you get the shared pooled string. If it must wait until the program runs, you get a new object."),
        h('Coding problems'),
        h3('A worked answer, from question to test'),
        p("Question: **are two words anagrams of each other?** An anagram uses exactly the same letters in a different order, such as `listen` and `silent`."),
        steps(
          ['Clarify', "Do capitals matter? Spaces? Assume lowercase letters a to z only, and say so aloud."],
          ['First idea', "Sort both words and compare. Simple and correct, with time O(n log n)."],
          ['Better idea', "Count letters: add for the first word, subtract for the second, then check every counter is 0. Time O(n)."],
          ['Edge cases', "Different lengths can never match, so return early. Two empty words match."],
        ),
        ex('Anagram check', String.raw`static boolean isAnagram(String a, String b) {
    if (a.length() != b.length()) return false;

    int[] count = new int[26];
    for (int i = 0; i < a.length(); i++) {
        count[a.charAt(i) - 'a']++;
        count[b.charAt(i) - 'a']--;
    }
    for (int c : count) {
        if (c != 0) return false;
    }
    return true;
}

System.out.println(isAnagram("listen", "silent"));
System.out.println(isAnagram("aab", "abb"));`, [['a.length() != b.length()', 'The cheap check first.'], ['count[b.charAt(i)', 'One loop handles both words.'], ['c != 0', 'A leftover count means a letter did not pair up.']], String.raw`true
false`),
        table('Tracing "aab" and "abb"', ['i', 'letters', 'count of a', 'count of b'], [
          ['0', 'a, a', '0', '0'],
          ['1', 'a, b', '1', '-1'],
          ['2', 'b, b', '1', '-1'],
        ]),
        code('First character that does not repeat', String.raw`static char firstUnique(String text) {
    Map<Character, Integer> count = new LinkedHashMap<>();
    for (char c : text.toCharArray()) {
        count.merge(c, 1, Integer::sum);
    }
    for (var entry : count.entrySet()) {
        if (entry.getValue() == 1) return entry.getKey();
    }
    return '_';
}`, [[2, 'LinkedHashMap keeps the order in which characters first appeared.'], [4, 'Count in one pass.'], [6, 'The first entry with count 1 is the answer. Time O(n).']]),
        code('Two numbers that add to a target', String.raw`static int[] twoSum(int[] nums, int target) {
    Map<Integer, Integer> seen = new HashMap<>();
    for (int i = 0; i < nums.length; i++) {
        Integer j = seen.get(target - nums[i]);
        if (j != null) return new int[] { j, i };
        seen.put(nums[i], i);
    }
    return new int[0];
}`, [[4, 'Have we already seen the number that completes this one?'], [6, 'Remember it for later. One pass instead of two nested loops.']]),
        cells('twoSum([2, 11, 7, 15], 9) step by step', [{ label: 'nums', cells: [2, 11, 7, 15], highlight: [0, 2] }, { label: 'needed', cells: [7, -2, 2, ''] }, { label: 'found?', cells: ['no', 'no', 'yes', ''] }], 'At index 2 the needed value 2 is already in the map at index 0, so the answer is [0, 2].'),
        hand("The trick in `twoSum` is to stop asking \"which pair adds to 9?\" and ask, for each number, \"have I already met my partner?\". A map answers that instantly."),
        code('Counting words', String.raw`static Map<String, Integer> wordCount(String sentence) {
    Map<String, Integer> count = new TreeMap<>();
    for (String word : sentence.toLowerCase().split("\\s+")) {
        if (!word.isEmpty()) count.merge(word, 1, Integer::sum);
    }
    return count;
}

System.out.println(wordCount("to be or not to be"));`, [[2, 'TreeMap prints the words in alphabetical order.'], [3, 'Split on any run of spaces.'], [4, 'A leading space would produce one empty piece.']], '{be=2, not=1, or=1, to=2}'),
        code('An immutable class', String.raw`public final class Profile {
    private final String name;
    private final List<String> skills;

    public Profile(String name, List<String> skills) {
        this.name = name;
        this.skills = List.copyOf(skills);
    }

    public String name() { return name; }
    public List<String> skills() { return skills; }
}`, [[1, 'final stops a subclass from adding mutability.'], [7, 'Copy the input so the caller cannot change it later.'], [11, 'Safe to return because the copy is unmodifiable.']]),
        h3('Two more patterns worth practising'),
        ex('Find duplicates, and reverse the words', String.raw`static List<Integer> duplicates(int[] nums) {
    Set<Integer> seen = new HashSet<>();
    Set<Integer> repeated = new LinkedHashSet<>();
    for (int n : nums) {
        if (!seen.add(n)) repeated.add(n);
    }
    return List.copyOf(repeated);
}

static String reverseWords(String line) {
    String[] words = line.strip().split("\\s+");
    StringBuilder out = new StringBuilder();
    for (int i = words.length - 1; i >= 0; i--) {
        out.append(words[i]);
        if (i > 0) out.append(' ');
    }
    return out.toString();
}

System.out.println(duplicates(new int[] { 4, 7, 4, 9, 7, 4 }));
System.out.println(reverseWords("  spring  boot java "));`, [['!seen.add(n)', '`add` returns false when the value is already there.'], ['LinkedHashSet', 'Each duplicate once, in the order found.'], ['strip().split', 'Removes outer spaces, then splits on runs of spaces.']], String.raw`[4, 7]
java boot spring`),
        table('Which pattern fits', ['The question mentions', 'Reach for'], [
          ['"Have I seen it?"', '`HashSet`'],
          ['"How many of each?"', '`HashMap` with `merge`'],
          ['"Matching pairs" or "most recent first"', 'A stack (`ArrayDeque`)'],
          ['"Sorted data"', 'Binary search or two pointers'],
          ['"Longest or shortest stretch"', 'Sliding window'],
        ]),
        code('A thread safe singleton', String.raw`public enum Config {
    INSTANCE;

    public String appName() {
        return "JobReadyU";
    }
}`, [[2, 'The JVM creates this exactly once, safely. Use it as `Config.INSTANCE`.']]),
        table('Revise these the night before', ['Question', 'Short answer'], [
          ['`==` or `equals`', 'Same object or same content'],
          ['ArrayList or LinkedList', 'Almost always ArrayList'],
          ['Checked or unchecked', 'Compiler enforced or not'],
          ['Abstract class or interface', 'Shared state or a capability'],
          ['HashMap internals', 'Hash, bucket, equals, resize at 0.75'],
          ['`volatile` or `synchronized`', 'Visibility only or mutual exclusion too'],
          ['Stack or heap', 'Calls and locals or objects'],
        ]),
        analogy('A practice match', "Solving these aloud is the net session before the game. The aim is to make explaining feel normal."),
        h3('Complexity answers in one line'),
        table('Say the cost with the reason', ['Approach', 'Time', 'Extra memory'], [
          ['Two nested loops over n items', 'O(n squared)', 'O(1)'],
          ['One pass with a hash map', 'O(n) on average', 'O(n)'],
          ['Sort first, then one pass', 'O(n log n)', 'Depends on the sort'],
          ['Binary search on sorted data', 'O(log n)', 'O(1)'],
          ['Recursive `fib(n)` without memory', 'Grows exponentially', 'O(n) stack'],
        ]),
        ex('Remember results to avoid repeating work', String.raw`static Map<Integer, Long> memo = new HashMap<>();

static long fib(int n) {
    if (n <= 2) return 1;
    Long known = memo.get(n);
    if (known != null) return known;
    long result = fib(n - 1) + fib(n - 2);
    memo.put(n, result);
    return result;
}

System.out.println(fib(50));`, [['memo.get(n)', 'Already worked out? Return it at once.'], ['memo.put', 'Each n is now calculated only once, so the time is O(n).']], '12586269025'),
        h('More puzzles'),
        code('Exceptions and finally', String.raw`static int test() {
    int value = 1;
    try {
        return value;
    } finally {
        value = 2;
    }
}

System.out.println(test());`, [[4, 'The value 1 is saved for returning at this moment.'], [6, 'Changing the variable afterwards does not change the saved value.']], '1'),
        code('Order of initialisation', String.raw`class Demo {
    static { System.out.println("static block"); }
    { System.out.println("instance block"); }
    Demo() { System.out.println("constructor"); }
}

new Demo();
new Demo();`, [[2, 'Runs once, when the class is first used.'], [3, 'Runs for every object, just before the constructor body.']], 'static block\ninstance block\nconstructor\ninstance block\nconstructor'),
        { t: 'diagram', kind: 'flow', title: 'What happens around a return with finally', steps: [{ label: 'return value', sub: '1 is copied aside' }, { label: 'finally', sub: 'value = 2' }, { label: 'leave method', sub: 'the saved 1 goes back' }] },
        code('Overload or override?', String.raw`class Printer {
    void show(Object o) { System.out.println("object"); }
    void show(String s) { System.out.println("string"); }
}

Object value = "hello";
new Printer().show(value);
new Printer().show("hello");`, [[7, 'The overload is picked at compile time from the declared type, which is `Object`.'], [8, 'A String literal picks the more specific method.']], 'object\nstring'),
        code('Valid brackets, a stack classic', String.raw`static boolean isBalanced(String text) {
    Deque<Character> open = new ArrayDeque<>();
    for (char c : text.toCharArray()) {
        switch (c) {
            case '(' -> open.push(')');
            case '[' -> open.push(']');
            case '{' -> open.push('}');
            case ')', ']', '}' -> {
                if (open.isEmpty() || open.pop() != c) return false;
            }
            default -> { }
        }
    }
    return open.isEmpty();
}`, [[5, 'Remember which closing bracket we now expect.'], [9, 'A closing bracket must match the latest open one.'], [14, 'Nothing may be left unclosed.']]),
        table('Habits that cost marks', ['Habit', 'Better'], [
          ['Typing immediately', 'Restate the problem and give an example first'],
          ['Using `==` on strings or wrappers', '`equals`'],
          ['Ignoring `null` and empty input', 'Say how you treat them'],
          ['Saying \"it works\" without running through it', 'Trace your example line by line'],
          ['Reciting a definition', 'Add where you used it yourself'],
        ]),
        note('tip', 'Try it yourself', "Without looking back, write `firstUnique` and `isBalanced` on paper, then trace `isBalanced(\"([)]\")`. A correct trace returns false at the `)`, because the stack expected `]` first."),
        hand("If you do not know something, say what you do know and how you would find out. Guessing confidently is easy to spot."),
        quiz('What does `Integer x = 200, y = 200; x == y` normally evaluate to?', ['true', 'false', 'A compile error', 'null'], 1, '200 is outside the default cache range, so two different objects are compared.'),
        quiz('Which structure finds whether a value was seen before in O(1) on average?', ['ArrayList', 'LinkedList', 'HashSet', 'TreeSet'], 2, 'HashSet uses hashing for constant time lookups on average.'),
        qa(['What are the SOLID principles?', 'Single responsibility, open for extension but closed for modification, Liskov substitution, interface segregation and dependency inversion.'],
          ['What is dependency injection?', 'A class receives the objects it needs, usually through its constructor, instead of creating them. It makes code easier to test and change. Spring does this for you.'],
          ['How does Java achieve abstraction?', 'With interfaces and abstract classes, which expose what can be done and hide how it is done.']),
        keys('Clarify, give an example, then code', 'Know the Integer cache and string pool puzzles', 'Reach for a map to avoid nested loops', 'Explain your choices out loud'),
      ],
    },
  ],
};

// the few one-off blocks
function compare0() {
  return { t: 'compare', left: { title: 'Without generics', tone: 'bad', lang: 'java', code: 'List items = new ArrayList();\nitems.add("pen");\nitems.add(42);\nString s = (String) items.get(1); // fails at run time' }, right: { title: 'With generics', tone: 'good', lang: 'java', code: 'List<String> items = new ArrayList<>();\nitems.add("pen");\n// items.add(42); does not compile\nString s = items.get(0);' } };
}
function compare1() {
  return { t: 'compare', left: { title: 'Anonymous class', tone: 'neutral', lang: 'java', code: 'names.sort(new Comparator<String>() {\n    public int compare(String a, String b) {\n        return a.length() - b.length();\n    }\n});' }, right: { title: 'Lambda', tone: 'good', lang: 'java', code: 'names.sort((a, b) -> a.length() - b.length());\n\n// or\nnames.sort(Comparator.comparingInt(String::length));' } };
}
function steps0() {
  return { t: 'steps', items: [{ title: 'Repeat the question', text: 'Say it back in your own words and ask about edge cases.' }, { title: 'Give an example', text: 'One small input and the expected output.' }, { title: 'Explain the plan', text: 'Name the data structure and the cost before writing.' }, { title: 'Code, then test', text: 'Walk your example through the code line by line.' }] };
}
