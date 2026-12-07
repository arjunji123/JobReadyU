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

export default {
  id: 'java',
  title: 'Java',
  icon: 'openjdk',
  color: '#f59e0b',
  desc: 'Strongly typed OOP for enterprise and placements.',
  level: 'Beginner to Advanced',
  lectures: [
    {
      id: 'how-java-runs', title: 'How Java Runs and Your First Program', minutes: 15, part: 'Part 1 · Starting out',
      summary: 'What the compiler and the JVM do, how to install a JDK, and your first running program.',
      blocks: [
        h('What a program is'),
        p("A computer only follows very small instructions written as numbers. You write something people can read, called **source code**, and a tool turns it into something the machine can run."),
        p("**Java** is one such language. It is strict: every value has a type, and many mistakes are reported before the program ever runs. That strictness is why large banks, shopping sites and Android teams have relied on it for years."),
        h('Compile once, run anywhere'),
        p("A **compiler** is a program that translates source code into another form. The Java compiler, `javac`, turns your `.java` file into **bytecode**, stored in a `.class` file. Bytecode is not tied to Windows, macOS or Linux."),
        p("The **JVM** (Java Virtual Machine) reads that bytecode and runs it on your actual computer. Each operating system has its own JVM, and they all understand the same bytecode."),
        flow('From your file to a running program', [['Hello.java', 'text you write'], ['javac', 'compiles'], ['Hello.class', 'bytecode'], ['JVM', 'runs it'], ['Screen', 'your output']]),
        analogy('Sheet music', "The composer writes the music once. A pianist in Delhi and a pianist in Berlin can both play it. The sheet is the bytecode, and each pianist is a JVM."),
        table('Three names you will keep hearing', ['Name', 'What it contains', 'You need it to'], [
          ['JVM', 'The engine that runs bytecode', 'Run programs'],
          ['JRE', 'JVM plus the standard libraries', 'Run programs (no longer shipped separately by most vendors)'],
          ['JDK', 'Everything above plus `javac` and other tools', 'Write and run programs'],
        ]),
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
        table('Errors every beginner meets', ['Message', 'Usual cause', 'Fix'], [
          ["`';' expected`", 'Missing semicolon', 'Add it at the end of the line above'],
          ['`cannot find symbol`', 'Typo, or wrong capital letter', 'Java is case sensitive: `System`, not `system`'],
          ['`class Hello is public, should be declared in a file named Hello.java`', 'File and class names differ', 'Rename one to match'],
          ['`reached end of file while parsing`', 'A closing brace is missing', 'Count your `{` and `}`'],
        ]),
        note('tip', 'Pick an editor', "IntelliJ IDEA Community Edition is free and the most common choice for Java. VS Code with the Java extension pack also works. Type your first programs by hand and do not paste them."),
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
      id: 'variables-and-types', title: 'Variables, Types and Casting', minutes: 11, part: 'Part 1 · Starting out',
      summary: 'Store values, pick the right type, and avoid the classic number traps.',
      blocks: [
        h('A variable is a named box'),
        p("A **variable** is a name for a value kept in memory. In Java you state its **type** first, which decides what it can hold. This is called static typing."),
        code('Declaring variables', String.raw`int age = 21;
double price = 499.50;
boolean enrolled = true;
char grade = 'A';
String name = "Asha";

age = 22;
var city = "Jaipur";`, [[1, 'Type, name, then value. `int` holds whole numbers.'], [4, 'A single character uses single quotes.'], [5, '`String` holds text and uses double quotes.'], [7, 'Reassigning keeps the same type. Assigning text to `age` will not compile.'], [8, '`var` (Java 10) lets the compiler infer the type. It is still a fixed `String`.']]),
        h('The eight primitive types'),
        p("Java has eight **primitive** types that hold the value itself. Everything else, including `String`, is a **reference type**: the variable holds a pointer to an object."),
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
        h('Converting between types'),
        p("Moving a small type into a bigger one is automatic and is called **widening**. Going the other way can lose information, so you must write a **cast**."),
        code('Widening and narrowing', String.raw`int marks = 87;
double exact = marks;

double total = 9.99;
int rupees = (int) total;

int a = 7, b = 2;
System.out.println(a / b);
System.out.println((double) a / b);

String text = "42";
int parsed = Integer.parseInt(text);`, [[2, 'Automatic: every int fits in a double.'], [5, 'A cast cuts off the decimals. It does not round.'], [8, 'int divided by int stays an int.'], [9, 'Cast one side first to keep the decimals.'], [12, 'Text to number needs a method, not a cast.']], '3\n3.5'),
        h('Two number traps'),
        code('Overflow and rounding', String.raw`int max = Integer.MAX_VALUE;
System.out.println(max + 1);

System.out.println(0.1 + 0.2);`, [[2, 'It silently wraps around to the smallest int. Use `long` or `Math.addExact`.'], [4, 'Binary floating point cannot store 0.1 exactly.']], '-2147483648\n0.30000000000000004'),
        note('warn', 'Money', "Never store money in `double`. Use `BigDecimal` created from a string, such as `new BigDecimal(\"19.99\")`, or count the smallest unit (paise) in a `long`."),
        cells('A primitive and a reference in memory', [{ label: 'age', cells: ['21'] }, { label: 'name', cells: ['address', 'points to', '"Asha"'], highlight: [0] }]),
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
        h('Wrapper classes'),
        p("Each primitive has an object version: `int` has `Integer`, `double` has `Double`, `char` has `Character`. You need these in collections, and they carry useful helpers such as `Integer.MAX_VALUE` and `Double.parseDouble`."),
        code('Characters are numbers underneath', String.raw`char letter = 'A';
int value = letter;
char next = (char) (letter + 1);

System.out.println(value);
System.out.println(next);
System.out.println('7' - '0');`, [[2, 'A char widens to its code number.'], [3, 'Adding produces an int, so cast it back to char.'], [7, 'A common trick to turn a digit character into its number.']], '65\nB\n7'),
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
      id: 'control-flow', title: 'Operators, Conditions and Loops', minutes: 11, part: 'Part 1 · Starting out',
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
        code('switch expression (Java 14)', String.raw`String day = "SAT";

int hours = switch (day) {
    case "SAT", "SUN" -> 0;
    case "FRI" -> 6;
    default -> 8;
};

System.out.println(hours);`, [[3, 'The switch produces a value, which is assigned to `hours`.'], [4, 'The arrow form never falls through to the next case.'], [6, '`default` covers everything else.']], '0'),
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
        flow('How a for loop runs', [['Start', 'i = 1'], ['Check', 'i <= 3 ?'], ['Body', 'print i'], ['Step', 'i++'], ['Check', 'again']]),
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
        h('Tracing a loop on paper'),
        table('sum = sum + i for i from 1 to 4', ['Round', 'i', 'sum before', 'sum after'], [
          ['1', '1', '0', '1'],
          ['2', '2', '1', '3'],
          ['3', '3', '3', '6'],
          ['4', '4', '6', '10'],
        ]),
        p("Writing a table like this is the fastest way to find a bug in a loop. Interviewers like to watch you do it."),
        note('mistake', 'Off by one', "`i <= array.length` runs one round too many. For arrays, the condition is almost always `i < array.length`."),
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
      id: 'methods', title: 'Methods', minutes: 11, part: 'Part 1 · Starting out',
      summary: 'Package logic into reusable pieces and understand how arguments are passed.',
      blocks: [
        h('Why methods'),
        p("A **method** is a named block of code. You write it once and **call** it whenever you need it. It can accept **parameters** and give back a **return value**."),
        code('Declaring and calling', String.raw`public class Billing {
    static double withTax(double amount, double rate) {
        return amount + amount * rate;
    }

    public static void main(String[] args) {
        double total = withTax(1000, 0.18);
        System.out.println(total);
    }
}`, [[2, 'Return type `double`, name, then the parameters. `static` lets `main` call it without creating an object.'], [3, '`return` ends the method and sends the value back.'], [7, 'The values 1000 and 0.18 are the arguments.']], '1180.0'),
        p("A method that returns nothing uses `void`."),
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
        h('Recursion and the call stack'),
        p("A method may call itself. This is **recursion**. Each call gets its own frame on the **call stack**, so you need a case that stops."),
        code('Factorial', String.raw`static long factorial(int n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}`, [[2, 'The base case. Without it you get StackOverflowError.'], [3, 'Each call waits for the smaller one to finish.']]),
        layers('Call stack for factorial(3)', [['factorial(1)', 'returns 1'], ['factorial(2)', 'waiting'], ['factorial(3)', 'waiting'], ['main', 'waiting']]),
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
        h('What makes a good method'),
        table('Habits that reviewers notice', ['Habit', 'Why'], [
          ['It does one thing', 'Easy to name, test and reuse'],
          ['Short parameter list', 'Hard to pass values in the wrong order'],
          ['Returns a result instead of printing it', 'The caller decides what to do with it'],
          ['No hidden changes to shared data', 'Fewer surprises'],
        ]),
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
      id: 'arrays-and-strings', title: 'Arrays and Strings', minutes: 10, part: 'Part 1 · Starting out',
      summary: 'Fixed-size lists, immutable text, the string pool and StringBuilder.',
      blocks: [
        h('Arrays'),
        p("An **array** holds a fixed number of values of one type. Each position has an **index** that starts at 0."),
        cells('int[] marks = {72, 85, 90, 66}', [{ label: 'index', cells: [0, 1, 2, 3] }, { label: 'value', cells: [72, 85, 90, 66], highlight: [0] }]),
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
        h('Building strings in a loop'),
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
        h('Splitting and joining text'),
        code('From a line of text to parts and back', String.raw`String line = "java,sql,git";
String[] skills = line.split(",");

System.out.println(skills.length);
System.out.println(String.join(" | ", skills));
System.out.println("abc".compareTo("abd"));
System.out.println("Java".equalsIgnoreCase("java"));`, [[2, 'Breaks the text at each comma.'], [6, 'Negative means the first string comes earlier in dictionary order.']], '3\njava | sql | git\n-1\ntrue'),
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
      id: 'classes-and-objects', title: 'Classes, Objects and Constructors', minutes: 11, part: 'Part 2 · Object oriented Java',
      summary: 'Model real things as objects with state and behaviour.',
      blocks: [
        h('Class versus object'),
        p("A **class** is a blueprint. An **object** is one thing built from it. A class describes **fields** (data the object remembers) and **methods** (what it can do)."),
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
        h('Constructors in detail'),
        p("If you write no constructor, Java supplies an empty **default constructor**. As soon as you write any constructor, that free one disappears."),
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
        h('Printing an object'),
        p("Printing an object shows something like `Book@1b6d3586` unless the class overrides `toString`. Add `@Override public String toString()` that returns the useful fields."),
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
      id: 'static-final-access', title: 'Access Modifiers, static and final', minutes: 11, part: 'Part 2 · Object oriented Java',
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
        h('static: belongs to the class'),
        p("A `static` field has **one copy** shared by all objects. A `static` method runs without any object, so it cannot use instance fields or `this`."),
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
        h('final'),
        table('What final means in each place', ['On', 'Effect'], [
          ['Variable', 'Cannot be reassigned'],
          ['Field', 'Assigned once, in the declaration or constructor'],
          ['Method', 'Subclasses cannot override it'],
          ['Class', 'Cannot be extended (`String` is final)'],
        ]),
        code('final does not freeze the object', String.raw`final java.util.List<String> skills = new java.util.ArrayList<>();
skills.add("Java");
skills.add("SQL");
System.out.println(skills);
// skills = new java.util.ArrayList<>();  would not compile

static final int MAX_ATTEMPTS = 5;`, [[2, 'Changing the contents is allowed.'], [5, 'Pointing the variable elsewhere is not.'], [7, 'A constant: `static final` with an UPPER_CASE name, declared inside a class.']], '[Java, SQL]'),
        h('Initialisation order'),
        flow('What runs first', [['static fields and blocks', 'once, when the class loads'], ['instance fields', 'for each new object'], ['constructor body', 'after the fields']]),
        h('Packages in practice'),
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
        note('info', 'Try it yourself', "Write a `Temperature` class with a private value, a constructor that rejects anything below -273.15, and methods that return Celsius and Fahrenheit. Add no setter."),
        hand("Start every field as `private final`. Relax it only when you have a reason."),
        quiz('Which member can a static method use directly?', ['An instance field', '`this`', 'A static field', 'An instance method'], 2, 'There is no current object inside a static method.'),
        quiz('A field is declared `private`. Who can read it directly?', ['Any class in the package', 'Only code inside the same class', 'Subclasses', 'Everyone'], 1, '`private` limits access to the declaring class.'),
        qa(['Why is `main` static?', 'The JVM can call it without first creating an object of the class. Java 25 also allows an instance `main` in compact programs.'],
          ['Difference between `final`, `finally` and `finalize`?', '`final` restricts reassignment, overriding or extension. `finally` is the block that runs after try and catch. `finalize` was an old cleanup hook that is deprecated for removal.']),
        keys('Keep fields private and expose behaviour', '`static` is one per class, not one per object', '`final` stops reassignment, not mutation', 'Static initialisation happens once'),
      ],
    },
    {
      id: 'inheritance-polymorphism', title: 'Inheritance and Polymorphism', minutes: 11, part: 'Part 2 · Object oriented Java',
      summary: 'Reuse a class, override behaviour and let objects decide what runs.',
      blocks: [
        h('Inheritance'),
        p("With `extends`, a **subclass** receives the fields and methods of a **superclass** and can add or change behaviour. It models an **is-a** relationship: a manager is an employee."),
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
        h('Polymorphism'),
        p("A variable of the parent type can hold any child object. When you call an overridden method, the **actual object** decides which version runs. This is **dynamic dispatch**."),
        code('One call, different results', String.raw`Employee[] team = { new Employee("Ira"), new Manager("Kabir") };

for (Employee e : team) {
    System.out.println(e.describe());
}`, [[1, 'Both fit in an Employee array.'], [4, '`describe` calls `monthlyPay`, and each object uses its own version.']], 'Ira earns 40000.0\nKabir earns 65000.0'),
        analogy('A play button', "The same button plays a song, a video or a podcast. You press one thing and the item knows what to do."),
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
        note('tip', 'Prefer composition', "Inherit only for a true is-a relationship. If a `Car` needs an engine, give it an `Engine` field. This is **composition**, and it is easier to change."),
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
      id: 'interfaces-abstract', title: 'Interfaces and Abstract Classes', minutes: 10, part: 'Part 2 · Object oriented Java',
      summary: 'Describe what something can do, and choose the right tool for shared behaviour.',
      blocks: [
        h('Interfaces are contracts'),
        p("An **interface** lists methods a class promises to provide. Code that depends on the interface works with any class that keeps the promise."),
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
        { t: 'diagram', kind: 'graph', title: 'Code depends on the contract', nodes: [{ id: 'app', label: 'SignupService', x: 12, y: 50 }, { id: 'i', label: 'Notifier', x: 50, y: 50 }, { id: 'e', label: 'EmailNotifier', x: 86, y: 18 }, { id: 's', label: 'SmsNotifier', x: 86, y: 82 }], edges: [{ from: 'app', to: 'i', label: 'uses', directed: true }, { from: 'e', to: 'i', label: 'implements', directed: true }, { from: 's', to: 'i', label: 'implements', directed: true }] },
        analogy('Wall socket', "Any appliance with the right plug works. The socket does not care whether it powers a fan or a laptop."),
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
        h('Functional interfaces'),
        p("An interface with exactly one abstract method is a **functional interface**. It can be written as a lambda, which you will meet in the streams lecture."),
        h('Programming to an interface'),
        p("Notice how `SignupService` below never mentions email or SMS. That is the point: it can be tested with a fake and extended with a new channel without editing it."),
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
        h('Interfaces from the Java library'),
        table('You will implement or receive these', ['Interface', 'Meaning', 'Method'], [
          ['`Comparable<T>`', 'Objects have a natural order', '`compareTo`'],
          ['`Comparator<T>`', 'An order defined outside the class', '`compare`'],
          ['`Runnable`', 'A piece of work', '`run`'],
          ['`AutoCloseable`', 'Can be closed by try with resources', '`close`'],
          ['`Iterable<T>`', 'Can be used in for-each', '`iterator`'],
        ]),
        code('Natural order with Comparable', String.raw`record Version(int major, int minor) implements Comparable<Version> {
    public int compareTo(Version other) {
        int byMajor = Integer.compare(major, other.major);
        return byMajor != 0 ? byMajor : Integer.compare(minor, other.minor);
    }
}`, [[3, 'Negative, zero or positive: smaller, equal or larger.'], [4, 'Use the minor number only to break a tie.']]),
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
      id: 'exceptions', title: 'Exceptions', minutes: 10, part: 'Part 3 · Core library',
      summary: 'Handle failures cleanly, know checked from unchecked, and never lose the cause.',
      blocks: [
        h('When things go wrong'),
        p("A file is missing, the network drops, a number is divided by zero. Java reports such problems by **throwing an exception**, an object that describes the failure. If nothing handles it, the thread stops and prints a **stack trace**."),
        tree('The family tree', { label: 'Throwable', children: [{ label: 'Error', sub: 'serious JVM trouble', children: [{ label: 'OutOfMemoryError' }] }, { label: 'Exception', sub: 'checked', children: [{ label: 'IOException' }, { label: 'RuntimeException', sub: 'unchecked' }] }] }),
        table('Checked and unchecked', ['', 'Checked', 'Unchecked'], [
          ['Parent', '`Exception`', '`RuntimeException`'],
          ['Compiler forces you to handle', 'Yes', 'No'],
          ['Typical meaning', 'Outside world failed', 'Bug or bad argument'],
          ['Examples', '`IOException`, `SQLException`', '`NullPointerException`, `IllegalArgumentException`'],
        ]),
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
        h('try with resources'),
        p("Files and database connections must be closed. Declare them in the `try` brackets and Java closes them for you, in reverse order."),
        code('Automatic closing', String.raw`static String firstLine(Path path) throws IOException {
    try (BufferedReader reader = Files.newBufferedReader(path)) {
        return reader.readLine();
    }
}`, [[1, '`throws` passes a checked exception to the caller.'], [2, 'The reader is closed automatically, even if reading fails.']]),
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
        h('Reading a stack trace'),
        { t: 'code', lang: 'text', title: 'A typical trace', code: `Exception in thread "main" java.lang.NullPointerException: Cannot invoke "String.length()" because "name" is null
    at com.jobready.User.initials(User.java:14)
    at com.jobready.App.main(App.java:5)`, notes: [{ line: 1, text: 'The type of failure and a message saying exactly what was null.' }, { line: 2, text: 'Where it happened: class, method, file and line.' }, { line: 3, text: 'Who called that method.' }] },
        note('tip', 'Log once', "Either handle and log an exception, or pass it on. Doing both at every level fills the logs with the same error many times."),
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
      id: 'generics', title: 'Generics', minutes: 10, part: 'Part 3 · Core library',
      summary: 'Write code once for many types without losing type safety.',
      blocks: [
        h('The problem'),
        p("A box that stores `Object` accepts anything, and you only discover a wrong type when the program runs. **Generics** let you say what the box holds, so the compiler checks it."),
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
        compare0(),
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
        h('Type erasure'),
        p("Generic types are checked at compile time and then **erased**. At run time a `List<String>` and a `List<Integer>` are the same class. That is why you cannot write `new T()` or `x instanceof List<String>`."),
        analogy('Labels on jars', "The label helps you put sugar in the sugar jar. The glass itself is the same for every jar."),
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
        h('Where generics help every day'),
        p("You will rarely write a generic class at work, but you will read them constantly: `List<User>`, `Map<String, List<Order>>`, `Optional<Account>`. Read them from the outside in. The second one is a map from text to a list of orders."),
        note('mistake', 'Raw types', "Writing `List items` without a type argument switches the checks off. It exists only for very old code."),
        note('info', 'Try it yourself', "Write a generic `Stack<E>` that uses an `ArrayList` inside, with `push`, `pop` and `isEmpty`. Then write a generic method that counts how many items equal a given value."),
        hand("If you see an unchecked warning, treat it as a real warning. It marks a place where the safety net has a hole."),
        quiz('Which declaration is valid?', ['`List<int> ids`', '`List<Integer> ids`', '`List<> ids`', '`new T[10]` inside a generic class'], 1, 'Type arguments must be reference types.'),
        quiz('What can you safely do with a `List<? extends Number>`?', ['Add any Integer', 'Add any Number', 'Read elements as Number', 'Add a Double'], 2, 'The exact element type is unknown, so adding is not allowed, but every element is a Number.'),
        qa(['Is `List<Integer>` a subtype of `List<Number>`?', 'No. Generics are invariant. If it were, you could add a Double into a list of Integers. Use `List<? extends Number>` to accept both.'],
          ['What is type erasure?', 'The compiler removes type arguments after checking them, replacing them with their bounds and inserting casts. This kept old code compatible when generics arrived in Java 5.']),
        keys('Generics move type errors to compile time', 'Use bounds to require abilities', 'Remember producer extends, consumer super', 'Types are erased at run time'),
      ],
    },
    {
      id: 'collections', title: 'Collections and How HashMap Works', minutes: 13, part: 'Part 3 · Core library',
      summary: 'Lists, sets, maps and queues, plus the internals every interviewer asks about.',
      blocks: [
        h('Why collections'),
        p("Arrays cannot grow. The **collections framework** gives you ready-made structures that do, each fast at different things."),
        tree('The main types', { label: 'Collections', children: [{ label: 'List', sub: 'ordered', children: [{ label: 'ArrayList' }, { label: 'LinkedList' }] }, { label: 'Set', sub: 'unique', children: [{ label: 'HashSet' }, { label: 'TreeSet' }] }, { label: 'Queue', sub: 'waiting line', children: [{ label: 'ArrayDeque' }, { label: 'PriorityQueue' }] }, { label: 'Map', sub: 'key to value', children: [{ label: 'HashMap' }, { label: 'TreeMap' }] }] }),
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
        table('Choose by cost', ['Type', 'Get by index or key', 'Add', 'Keeps order'], [
          ['`ArrayList`', 'O(1) by index', 'O(1) at the end on average', 'Insertion'],
          ['`LinkedList`', 'O(n)', 'O(1) at the ends', 'Insertion'],
          ['`HashSet` / `HashMap`', 'O(1) on average', 'O(1) on average', 'None'],
          ['`LinkedHashMap`', 'O(1) on average', 'O(1)', 'Insertion'],
          ['`TreeSet` / `TreeMap`', 'O(log n)', 'O(log n)', 'Sorted'],
          ['`PriorityQueue`', 'Smallest in O(1)', 'O(log n)', 'Heap order'],
        ]),
        note('info', 'What O(1) means', "It describes how cost grows with size. **O(1)** stays about the same, **O(log n)** grows very slowly and **O(n)** grows in step with the number of items."),
        h('equals and hashCode'),
        p("Hash based collections find objects with two methods from `Object`. `hashCode` returns a number used to pick a **bucket**. `equals` confirms the match inside that bucket. The rule: **equal objects must have equal hash codes**."),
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
        list('The table starts with 16 buckets and always has a power of two size', 'When entries exceed capacity times the **load factor** (0.75), it doubles and redistributes', 'A bucket with 8 or more entries becomes a balanced tree, if the table has at least 64 buckets', 'One `null` key is allowed', 'It is not thread safe, so use `ConcurrentHashMap` across threads'),
        h('Looping and removing'),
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
        h('PriorityQueue in action'),
        code('Always get the smallest first', String.raw`PriorityQueue<Integer> waiting = new PriorityQueue<>();
waiting.add(30);
waiting.add(10);
waiting.add(20);

while (!waiting.isEmpty()) {
    System.out.print(waiting.poll() + " ");
}`, [[1, 'Pass `Comparator.reverseOrder()` to get the largest first.'], [7, '`poll` removes and returns the head.']], '10 20 30'),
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
      id: 'lambdas-streams', title: 'Lambdas, Streams and Optional', minutes: 10, part: 'Part 4 · Modern Java',
      summary: 'Pass behaviour as a value and process data as a readable pipeline.',
      blocks: [
        h('Lambdas'),
        p("A **lambda** is a short function without a name. It works wherever a functional interface (one abstract method) is expected."),
        compare1(),
        table('Built in functional interfaces', ['Interface', 'Takes', 'Gives', 'Example'], [
          ['`Predicate<T>`', 'T', 'boolean', '`s -> s.isEmpty()`'],
          ['`Function<T,R>`', 'T', 'R', '`s -> s.length()`'],
          ['`Consumer<T>`', 'T', 'nothing', '`s -> System.out.println(s)`'],
          ['`Supplier<T>`', 'nothing', 'T', '`() -> new ArrayList<>()`'],
        ]),
        p("When a lambda only calls an existing method, write a **method reference**: `String::length` or `System.out::println`."),
        h('Streams'),
        p("A **stream** moves elements through steps. Nothing happens until a **terminal operation** asks for a result."),
        flow('A pipeline', [['source', 'a list'], ['filter', 'keep some'], ['map', 'change each'], ['sorted', 'order'], ['toList', 'terminal']]),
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
        h('Streams of numbers'),
        code('IntStream and statistics', String.raw`int sumOfSquares = IntStream.rangeClosed(1, 4)
        .map(n -> n * n)
        .sum();

var stats = IntStream.of(70, 85, 95).summaryStatistics();

System.out.println(sumOfSquares);
System.out.println(stats.getMax() + " " + stats.getMin());`, [[1, '1, 2, 3 and 4. `rangeClosed` includes the end.'], [5, 'Count, sum, minimum, maximum and average in one pass.']], '30\n95 70'),
        h('Loop or stream'),
        table('Choosing', ['Use a stream when', 'Use a loop when'], [
          ['You filter, transform and collect', 'You need to break out in a complex way'],
          ['Each element is handled independently', 'You change several variables at once'],
          ['The pipeline reads like a sentence', 'The index itself matters'],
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
      id: 'records-sealed-patterns', title: 'Records, Sealed Types and Pattern Matching', minutes: 10, part: 'Part 4 · Modern Java',
      summary: 'Newer features that remove boilerplate and let the compiler check every case.',
      blocks: [
        h('Records (Java 16)'),
        p("A **record** is a class for plain data. From one line you get a constructor, accessors, `equals`, `hashCode` and `toString`, and the fields are final."),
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
        h('Sealed types (Java 17)'),
        p("A **sealed** interface names exactly which types may implement it. The set is closed, so the compiler knows all the possibilities."),
        h('Pattern matching in switch (Java 21)'),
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
        h('Text blocks'),
        code('Readable SQL and JSON', String.raw`String query = """
        SELECT name, city
        FROM users
        WHERE active = true
        """;`, [[1, 'Three quotes open the block (Java 15).'], [5, 'The closing quotes set how much indentation is removed.']]),
        note('tip', 'When not to use a record', "If the object must change over time, or must hide how it stores its data, write a normal class."),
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
      id: 'memory-gc', title: 'Memory and Garbage Collection', minutes: 11, part: 'Part 5 · Under the hood',
      summary: 'Stack, heap, class loading, garbage collectors and how leaks still happen.',
      blocks: [
        h('Where things live'),
        p("The JVM splits memory into areas. Two matter most: each thread has a **stack** for method calls and local variables, and all threads share the **heap**, where objects live."),
        layers('JVM memory areas', [['Stack (one per thread)', 'frames, local variables, references'], ['Heap (shared)', 'all objects and arrays'], ['Metaspace', 'class information'], ['Code cache', 'machine code from the JIT']]),
        code('What goes where', String.raw`static void register() {
    int attempts = 3;
    String name = new String("Asha");
    int[] marks = new int[100];
}`, [[2, 'The value 3 sits in this method frame on the stack.'], [3, 'The reference is on the stack, the String object on the heap.'], [4, 'The array is on the heap. When the method returns, nothing points to it.']]),
        analogy('Desk and warehouse', "The stack is your desk: quick, small and cleared when the task ends. The heap is the warehouse: large, shared and cleaned by a crew now and then."),
        h('Garbage collection'),
        p("The **garbage collector** frees objects that can no longer be reached from **GC roots**, such as local variables on a stack and static fields. Most objects die young, so the heap is split into generations."),
        flow('Life of an object', [['Eden', 'new objects'], ['Survivor', 'lived through a collection'], ['Old generation', 'long lived'], ['Reclaimed', 'when unreachable']]),
        table('Common collectors', ['Collector', 'Aim', 'Flag'], [
          ['G1 (default on server machines)', 'Balance of throughput and pause time', '`-XX:+UseG1GC`'],
          ['ZGC', 'Very short pauses on large heaps', '`-XX:+UseZGC`'],
          ['Parallel', 'Highest throughput for batch jobs', '`-XX:+UseParallelGC`'],
          ['Serial', 'Small programs and containers', '`-XX:+UseSerialGC`'],
        ]),
        shell('Setting the heap size', "java -Xms512m -Xmx2g -Xlog:gc App", [[1, 'Start with 512 MB, allow up to 2 GB and log each collection.']]),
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
        h('Class loading'),
        p("Classes are loaded when first needed. A **class loader** finds the bytecode, the JVM verifies it, and static initialisation runs once. Loaders ask their parent first, which stops your code replacing core classes."),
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
      id: 'concurrency', title: 'Threads, Synchronisation and Virtual Threads', minutes: 13, part: 'Part 5 · Under the hood',
      summary: 'Run work at the same time without corrupting data.',
      blocks: [
        h('What a thread is'),
        p("A **thread** is an independent path of execution inside a program. Several threads share the heap, which is both the benefit and the danger."),
        code('Starting a thread', String.raw`Thread worker = new Thread(() -> System.out.println("working"));
worker.start();
worker.join();
System.out.println("done");`, [[1, 'The lambda is a Runnable: the work to do.'], [2, '`start` creates a new thread. Calling `run` would stay on the current one.'], [3, 'Wait for it to finish. `join` can throw InterruptedException.']], 'working\ndone'),
        h('Race conditions'),
        p("`count++` looks like one step but is three: read, add, write. Two threads can read the same old value and one update is lost. This is a **race condition**."),
        { t: 'diagram', kind: 'seq', title: 'A lost update', actors: ['Thread A', 'count', 'Thread B'], messages: [{ from: 0, to: 1, text: 'read 5' }, { from: 2, to: 1, text: 'read 5' }, { from: 0, to: 1, text: 'write 6' }, { from: 2, to: 1, text: 'write 6' }] },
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
        table('Tools and what they promise', ['Tool', 'Visibility', 'Atomicity', 'Use for'], [
          ['`volatile`', 'Yes', 'No (`++` still unsafe)', 'A stop flag'],
          ['`synchronized`', 'Yes', 'Yes, for the block', 'Several related fields'],
          ['`AtomicInteger`', 'Yes', 'Yes, one variable', 'Counters'],
          ['`ReentrantLock`', 'Yes', 'Yes', 'Timeouts, interruptible locking'],
          ['`ConcurrentHashMap`', 'Yes', 'Per operation', 'Shared maps'],
        ]),
        h('Deadlock'),
        p("A **deadlock** happens when thread A holds lock 1 and waits for lock 2, while thread B holds lock 2 and waits for lock 1. The simple cure is to always take locks in the same order."),
        flow('A circle of waiting', [['A holds lock 1', 'wants lock 2'], ['B holds lock 2', 'wants lock 1'], ['Nobody moves', 'deadlock']]),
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
        note('remember', 'What they do not do', "Virtual threads help work that **waits**. They do not make heavy calculation faster, and shared data still needs the same care."),
        analogy('Restaurant waiters', "A waiter does not stand in the kitchen until one dish is ready. They take other orders meanwhile. A virtual thread frees its carrier in the same way."),
        h('The life of a thread'),
        flow('States', [['NEW', 'created'], ['RUNNABLE', 'ready or running'], ['BLOCKED', 'waiting for a lock'], ['WAITING', 'waiting for a signal'], ['TERMINATED', 'finished']]),
        h('Chaining with CompletableFuture'),
        code('Two calls at once, then combine', String.raw`CompletableFuture<Integer> price = CompletableFuture.supplyAsync(() -> 450);
CompletableFuture<Integer> shipping = CompletableFuture.supplyAsync(() -> 50);

String bill = price.thenCombine(shipping, Integer::sum)
        .thenApply(total -> "Pay " + total)
        .exceptionally(error -> "Could not calculate")
        .join();

System.out.println(bill);`, [[1, 'Starts on a background thread right away.'], [4, 'Runs when both results are ready.'], [6, 'A fallback if any earlier step fails.'], [7, 'Wait for the final result.']], 'Pay 500'),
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
      id: 'files-build-testing', title: 'Files, Packages, Maven and Testing', minutes: 10, part: 'Part 6 · Job ready',
      summary: 'Read and write files, organise a project, use a build tool and write your first tests.',
      blocks: [
        h('Files'),
        p("The `Path` and `Files` classes handle most file work in a few lines."),
        code('Write, read and process', String.raw`Path file = Path.of("tasks.txt");
Files.writeString(file, "learn java\nbuild api\n");

List<String> lines = Files.readAllLines(file);
System.out.println(lines.size());

try (Stream<String> stream = Files.lines(file)) {
    stream.map(String::toUpperCase).forEach(System.out::println);
}`, [[2, 'Creates or replaces the file. These calls throw IOException.'], [4, 'Loads everything into memory: fine for small files.'], [7, 'Reads lazily, line by line. Close it with try with resources.']], '2\nLEARN JAVA\nBUILD API'),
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
        h('Your first test'),
        p("A **unit test** calls a small piece of code and checks the answer automatically."),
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
        flow('Where Java goes next', [['Core Java', 'this topic'], ['SQL', 'store data'], ['JDBC and JPA', 'talk to a database'], ['Spring Boot', 'build APIs'], ['Docker', 'ship it']]),
        analogy('A recipe with suppliers', "The build file lists ingredients and steps. The build tool orders the ingredients and cooks the same dish every time."),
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
      id: 'interview-round', title: 'Interview Round: Puzzles and Coding Questions', minutes: 12, part: 'Part 6 · Job ready',
      summary: 'Output puzzles, favourite coding problems and quick answers to revise before the call.',
      blocks: [
        h('How to answer'),
        steps0(),
        h('Output puzzles'),
        code('Integer caching', String.raw`Integer a = 127, b = 127;
Integer c = 128, d = 128;

System.out.println(a == b);
System.out.println(c == d);
System.out.println(c.equals(d));`, [[4, 'Values from -128 to 127 are cached, so these are the same object.'], [5, 'Outside that range you normally get two objects, so compare with `equals`.']], 'true\nfalse\ntrue'),
        code('Strings and compile time constants', String.raw`String full = "javacode";
String part = "java";
final String fixed = "java";

System.out.println((part + "code") == full);
System.out.println((fixed + "code") == full);`, [[5, 'Joined at run time, so a new object.'], [6, '`fixed` is a constant, so the compiler joins it into the pooled literal.']], 'false\ntrue'),
        h('Coding problems'),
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
