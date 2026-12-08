export default {
  id: 'cs-fundamentals', title: 'CS Fundamentals', icon: 'cpu', color: '#f87171', desc: 'Operating systems, networks, DBMS and OOP.', level: 'Beginner to Intermediate',
  lectures: [
{
  id: 'how-computers-work', title: 'Start Here: How a Computer Works', minutes: 18, part: 'Part 0 · Start Here',
  summary: 'CPU, memory, disk, bits and bytes, and how to read the small code samples used in this topic.',
  blocks: [
    { t: 'h', text: 'What this topic covers' },
    { t: 'p', text: "CS fundamentals are the four subjects behind almost every software interview: **operating systems** (how one machine runs many programs), **computer networks** (how machines talk), **DBMS** (database management systems: how data is stored safely) and **OOP** (object-oriented programming: how large programs are organised). You do not need any programming experience. This lecture gives you the few words everything else is built on." },
    { t: 'h', text: 'The four parts you need to know' },
    { t: 'cards', items: [{ title: 'CPU (processor)', text: 'Executes instructions: add, compare, copy, jump. A **core** is one independent worker inside it. A 4-core CPU can do four things at the same instant.' }, { title: 'RAM (memory)', text: 'The fast working desk. Running programs and their data live here. It is wiped when power goes off.' }, { title: 'Disk (SSD or HDD)', text: 'The cupboard. Much bigger and much slower than RAM, but it keeps data without power.' }, { title: 'I/O devices', text: 'I/O means input/output: keyboard, screen, disk and network card. Anything the CPU has to send data to or wait data from.' }] },
    { t: 'analogy', title: 'In real life', text: "Picture a cook. The cook is the CPU, the kitchen counter is RAM, the storeroom down the corridor is the disk, and the delivery person at the door is I/O. Cooking from the counter is quick. Walking to the storeroom for every pinch of salt would be a disaster, and a lot of computer science is about avoiding that walk." },
    { t: 'diagram', kind: 'layers', title: 'The memory hierarchy (rough, typical figures)', caption: 'Higher is faster, smaller and costlier. A cache is a small fast store that keeps copies of recently used data.', layers: [{ label: 'CPU registers', sub: 'under 1 ns, a few hundred bytes', tone: 'violet' }, { label: 'CPU caches (L1, L2, L3)', sub: 'about 1 to 40 ns, KB to MB', tone: 'cyan' }, { label: 'RAM', sub: 'about 100 ns, several GB', tone: 'green' }, { label: 'SSD', sub: 'about 100 microseconds, hundreds of GB', tone: 'amber' }, { label: 'Hard disk (HDD)', sub: 'about 10 ms, TB', tone: 'pink' }] },
    { t: 'table', title: 'Time units you will meet', head: ['Unit', 'Size', 'Typical thing that takes this long'], rows: [['1 nanosecond (ns)', 'a billionth of a second', 'One simple CPU step (even less)'], ['1 microsecond (µs)', '1,000 ns', 'A fast SSD or local network operation (tens to hundreds of µs)'], ['1 millisecond (ms)', '1,000 µs', 'A hard disk seek, a request to a nearby server'], ['1 second (s)', '1,000 ms', 'A very slow web page']] },
    { t: 'h', text: 'Inside the CPU: fetch, decode, execute' },
    { t: 'p', text: "A program in memory is a list of very small instructions. The CPU also has a few storage slots of its own, called **registers**. One of them, the **program counter (PC)**, holds the address of the next instruction. The CPU then repeats three steps, billions of times a second." },
    { t: 'diagram', kind: 'flow', title: 'The instruction cycle', direction: 'row', caption: 'After executing, the CPU goes back to fetch. An instruction can change the PC itself, which is how loops and if statements work.', steps: [{ label: 'Fetch', sub: 'read the instruction at the PC address', tone: 'violet' }, { label: 'Decode', sub: 'work out what it asks for', tone: 'cyan' }, { label: 'Execute', sub: 'calculate, load or store', tone: 'green' }, { label: 'Next', sub: 'move the PC forward', tone: 'amber' }], edges: ['instruction', 'operation', 'result'] },
    { t: 'p', text: "Here is the line `total = price + tax` as the CPU might see it. The instruction names are simplified; real machine code differs between processor families." },
    { t: 'table', title: 'Tracing three-and-a-bit instructions (price = 100 at address 500, tax = 18 at 504)', head: ['PC', 'Instruction', 'Register R1', 'Register R2', 'Memory address 508 (total)'], rows: [['1', 'LOAD R1 from 500', '100', 'empty', 'old value'], ['2', 'LOAD R2 from 504', '100', '18', 'old value'], ['3', 'ADD R1, R2', '**118**', '18', 'old value'], ['4', 'STORE R1 to 508', '118', '18', '**118**']] },
    { t: 'p', text: "Remember this picture. When the operating system pauses a program, it must save the PC and the registers, so the program can later continue as if nothing happened." },
    { t: 'h', text: 'Bits, bytes and binary' },
    { t: 'p', text: "Hardware stores everything as **bits**: 0 or 1. Eight bits make a **byte**, which can hold 2⁸ = 256 different values (0 to 255). With n bits you get 2ⁿ values. Remember that one rule: you will use it for memory pages and for IP addresses." },
      { t: 'hand', text: 'Count it with light switches. One switch has 2 settings: off, on. Add a second switch and you get those 2 settings twice, so 4. A third makes 8. **Every extra bit doubles** the number of patterns. That is all that 2ⁿ says.' },
    { t: 'diagram', kind: 'cells', title: 'Reading the byte 00100101', caption: 'Add the place values wherever the bit is 1: 32 + 4 + 1 = 37.', rows: [{ label: 'value', cells: [128, 64, 32, 16, 8, 4, 2, 1] }, { label: 'bit', cells: [0, 0, 1, 0, 0, 1, 0, 1], highlight: [2, 5, 7] }] },
    { t: 'table', title: 'Size words', head: ['Name', 'Exact size', 'Power of two'], rows: [['1 KB', '1,024 bytes', '2¹⁰'], ['1 MB', '1,024 KB', '2²⁰'], ['1 GB', '1,024 MB', '2³⁰'], ['4 KB', '4,096 bytes', '2¹²']] },
    { t: 'p', text: "Strictly, the 1,024-based units are written KiB, MiB and GiB, but OS textbooks and interviews usually say KB, MB and GB. Long binary numbers are often written in **hexadecimal** (base 16, digits 0-9 then A-F), where one digit stands for exactly 4 bits. So `0xFF` is `11111111`, which is 255." },
    { t: 'h3', text: 'Converting numbers, and storing text' },
    { t: 'p', text: "To turn a decimal number into binary, keep dividing by 2 and write down the remainders, then read them from the last to the first. For 13: 13 gives remainder **1**, then 6 gives **0**, then 3 gives **1**, then 1 gives **1**. Read upwards: `1101`, which is 8 + 4 + 1 = 13." },
    { t: 'p', text: "Text is numbers too. A **character encoding** is the agreed table from characters to numbers. **ASCII** covers English letters and symbols (`A` is 65). **Unicode** covers practically every writing system, and **UTF-8** is the most common way to store it, using 1 to 4 bytes per character." },
    { t: 'code', lang: 'python', title: 'bits_and_text.py', code: `print(bin(13))                    # decimal to binary
print(int("00100101", 2))         # binary to decimal
print(hex(255))                   # decimal to hexadecimal
print(ord("A"), chr(66))          # character <-> number
print(len("A".encode("utf-8")))   # bytes needed for one letter
print(len("₹".encode("utf-8")))   # the rupee sign needs more`, notes: [{ line: 1, text: '0b is just a prefix meaning "this is binary"' }, { line: 2, text: 'The second argument is the base' }, { line: 5, text: 'encode turns text into the bytes that are actually stored' }], output: '0b1101\n37\n0xff\n65 B\n1\n3' },
    { t: 'h', text: 'Addresses: every byte has a number' },
    { t: 'p', text: "Think of RAM as a very long row of boxes, one byte each. The number of a box is its **address**. A **pointer** is simply a value that holds an address: it tells you where something is, not what it is." },
      { t: 'hand', text: 'An address is like a house number written on a slip of paper. The slip is not the house. You can copy the slip, hand it to a friend, and you both reach the **same** house. If your friend paints the door, you will see the new colour too.' },
    { t: 'diagram', kind: 'cells', title: 'A pointer holds an address', caption: 'The box at address 100 holds the number 104, which is the address of the value 7.', rows: [{ label: 'address', cells: [100, 101, 102, 103, 104] }, { label: 'content', cells: ['104', '', '', '', '7'], highlight: [0, 4] }] },
      { t: 'quiz', q: 'Memory address 200 holds the number 300, and address 300 holds the number 9. A pointer is stored at address 200. What value do you get by following it?', options: ['300, because that is what the pointer holds', '9, because the pointer says to look at address 300', '200, the address of the pointer', '309, the two numbers added'], answer: 1, why: 'A pointer holds an address. Following it means going to that address (300) and reading what is there (9).' },
    { t: 'h', text: 'From source code to running program' },
    { t: 'p', text: "You write **source code**, a text file that humans can read. The CPU only understands **machine code**. A **compiler** translates the whole program before you run it (C, C++). An **interpreter** reads and runs it as it goes (Python, in its usual form). Java and JavaScript mix both ideas." },
    { t: 'diagram', kind: 'flow', title: 'Getting your code to the CPU', direction: 'row', steps: [{ label: 'Source code', sub: 'file on disk', tone: 'violet' }, { label: 'Translate', sub: 'compiler or interpreter', tone: 'amber' }, { label: 'Load into RAM', sub: 'done by the OS', tone: 'cyan' }, { label: 'CPU runs it', sub: 'one instruction at a time', tone: 'green' }] },
    { t: 'h', text: 'How to read the code in this topic' },
    { t: 'p', text: "Most samples are in Python because it reads almost like English. You only need to follow them, not write them. Here is nearly everything you need." },
    { t: 'code', lang: 'python', title: 'reading_python.py', code: `total = 0                      # a variable: a named value

def add_all(numbers):          # a function: reusable named steps
    result = 0
    for n in numbers:          # a loop: repeat for each item
        result = result + n
    return result              # hand the answer back

total = add_all([5, 3, 1])     # [5, 3, 1] is a list

if total > 8:                  # a decision
    print(f"big: {total}")     # f"..." inserts values into text
else:
    print("small")`, notes: [{ line: 1, text: 'Text after # is a comment for humans' }, { line: 3, text: 'def defines a function; the indented lines belong to it' }, { line: 9, text: 'Calling the function with real data' }, { line: 12, text: 'print shows text on the screen' }], output: 'big: 9' },
    { t: 'p', text: "Later you will also see Java, JavaScript and SQL. In Java and JavaScript, curly braces `{ }` group lines instead of indentation, and `//` starts a comment. SQL is a language for asking a database questions, and it gets its own lecture before we use it seriously." },
    { t: 'hand', text: "Do not try to memorise syntax here. In every sample, read the notes on the side and ask one question: what is this line doing to the machine?" },
    { t: 'h', text: 'Mistakes beginners make here' },
    { t: 'table', title: 'Mix-up, why it is wrong, what to say instead', head: ['Mix-up', 'Why it is wrong', 'Say this instead'], rows: [['"My laptop has 512 GB of memory"', 'That is disk space. Memory usually means RAM', 'It has, say, 16 GB of RAM and a 512 GB SSD'], ['Treating Mb and MB as the same', 'b is bit and B is byte, an 8 times difference', 'A 100 Mbps link moves at most 12.5 MB per second'], ['"More cores make every program faster"', 'A program with one thread uses one core at a time', 'Extra cores help work that can be split up'], ['"A pointer is the value"', 'A pointer is only the address of the value', 'Follow the pointer to reach the value']] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "On paper, convert 45 to binary and `10010110` to decimal. Then check with `bin(45)` and `int('10010110', 2)` in Python. You should get `0b101101` and `150`. If you have no Python yet, add up the place values 128, 64, 32, 16, 8, 4, 2, 1 to check." },
    { t: 'quiz', q: 'How many different values can 6 bits represent?', options: ['6', '12', '36', '64'], answer: 3, why: 'n bits give 2ⁿ values, so 6 bits give 2⁶ = 64 values (0 to 63).' },
    { t: 'qa', title: 'Warm-up questions', items: [
      { q: 'What is the difference between RAM and disk?', a: 'RAM is fast, smaller and volatile (loses data without power); it holds running programs. Disk is slower, larger and persistent; it holds files.' },
      { q: 'What is a cache?', a: 'A small, fast store holding copies of data that was used recently or is likely to be used soon, so the slower source is visited less often. CPUs, operating systems, browsers and DNS all use caches.' },
      { q: 'Why does locality matter?', a: 'Programs tend to reuse the same data soon (temporal locality) and use nearby data next (spatial locality). Caches work because of this.' } ] },
    { t: 'keypoints', items: ['CPU computes, RAM holds what is in use, disk keeps data, I/O is how data goes in and out.', 'Each step down the memory hierarchy is bigger but far slower.', '8 bits = 1 byte; n bits give 2ⁿ values; 4 KB = 2¹² bytes.', 'Every byte in memory has an address; a pointer is a stored address.'] },
  ],
},
{
  id: 'processes-threads', title: 'Processes, Threads & Memory Layout', minutes: 28, part: 'Part 1 · Operating Systems',
  summary: 'What an OS actually does, how a program becomes a process, and why threads are cheaper but riskier.',
  blocks: [
    { t: 'h', text: 'What does an operating system actually do?' },
    { t: 'p', text: "Your laptop has one CPU (a few cores), some RAM, a disk and a network card. Dozens of programs want them all at once. The **operating system** is the referee: it shares the hardware between programs, keeps them from trampling each other, and gives them a clean interface (system calls) so nobody has to talk to the disk controller directly." },
    { t: 'list', items: ["**Resource manager**: CPU time, memory, files and devices are handed out fairly.", "**Abstraction**: you see files and network connections, not disk blocks and network-card registers.", "**Protection**: a buggy Chrome tab cannot overwrite VS Code's memory."] },
    { t: 'h', text: 'Kernel mode, user mode and system calls' },
    { t: 'p', text: "The **kernel** is the core of the OS, the part that is always in memory and controls the hardware. The CPU has two privilege levels. In **user mode** (your programs) dangerous instructions are forbidden. In **kernel mode** everything is allowed. To read a file or send data, a program makes a **system call**: a controlled jump into the kernel, which checks the request, does the work and returns. Examples on Unix are `open`, `read`, `write` and `fork`." },
    { t: 'diagram', kind: 'seq', title: 'One system call: reading a file', actors: ['Program', 'Kernel', 'Disk'], messages: [{ from: 0, to: 1, text: 'read() : switch to kernel mode' }, { from: 1, to: 1, text: 'check permissions' }, { from: 1, to: 2, text: 'ask for the data' }, { from: 2, to: 1, text: 'interrupt: data is ready', dashed: true }, { from: 1, to: 0, text: 'return data, back to user mode', dashed: true }] },
    { t: 'p', text: "An **interrupt** is a signal that makes the CPU pause what it is doing and run a kernel handler. A disk raises one when data is ready, a keyboard when you press a key, and a **timer** raises one many times a second so the OS can take the CPU back from a greedy program. A **trap** is the same mechanism raised by the program itself, such as a system call or a divide-by-zero." },
    { t: 'table', title: 'Kinds of system you will be asked about', head: ['Term', 'Meaning'], rows: [['**Multiprogramming**', 'Several programs kept in RAM; when one waits for I/O, another runs'], ['**Multitasking / time-sharing**', 'The CPU switches so quickly that all seem to run together'], ['**Multiprocessing**', 'More than one CPU or core'], ['**Real-time OS**', 'Must respond within a fixed deadline (airbags, medical devices)']] },
    { t: 'table', title: 'Kernel designs', head: ['Design', 'Idea', 'Example'], rows: [['**Monolithic**', 'Drivers, file systems and networking all run inside the kernel; fast', 'Linux'], ['**Microkernel**', 'Only the essentials in the kernel, the rest as ordinary programs; sturdier, more message passing', 'QNX, seL4'], ['**Hybrid**', 'A mix of both', 'Windows, macOS']] },
    { t: 'analogy', title: 'In real life', text: "The OS is the manager of a building. Inside your flat (your program) you can do whatever you like, but electricity, water and the lift (CPU, RAM, disk) all come through the manager. And nobody gets permission to walk into someone else's flat." },
    { t: 'h', text: 'Program vs process' },
    { t: 'p', text: "A **program** is a file on disk — a recipe. A **process** is that recipe being cooked right now: it has its own memory, open files, current CPU values and a unique **PID** (process id). Those CPU values live in **registers**, tiny storage slots inside the CPU. One of them, the **program counter**, holds the address of the next instruction. Run `node app.js` twice and you get two processes from one program." },
    { t: 'p', text: "Each process gets its own range of memory addresses, divided into regions. The **stack** holds one *frame* per function call (its local variables and where to return to). The **heap** holds data you ask for while the program runs, either by hand (`malloc` in C) or through objects that a **garbage collector** (GC) frees for you." },
    { t: 'diagram', kind: 'layers', title: 'Memory layout of a process (high address at top)', caption: 'Stack grows down, heap grows up — the gap between them is why a runaway recursion hits a wall.', layers: [{ label: 'Kernel space', sub: 'not accessible from user code', tone: 'gray' }, { label: 'Stack', sub: 'function frames, locals, return addresses — grows downward', tone: 'pink' }, { label: 'Free space (gap)', sub: 'unmapped until needed', tone: 'gray' }, { label: 'Heap', sub: 'malloc / new / objects — grows upward', tone: 'amber' }, { label: 'BSS', sub: 'uninitialised globals (zeroed)', tone: 'cyan' }, { label: 'Data', sub: 'initialised globals and statics', tone: 'green' }, { label: 'Text (code)', sub: 'machine instructions, read-only', tone: 'violet' }] },
    { t: 'table', title: 'Stack vs heap — the table people forget', head: ['', 'Stack', 'Heap'], rows: [['Holds', 'Locals, parameters, return addresses', 'Dynamically allocated objects'], ['Allocation', 'Automatic, just move a pointer', 'Manual (`malloc`) or GC'], ['Speed', 'Very fast, cache friendly', 'Slower, can fragment'], ['Lifetime', 'Until function returns', 'Until freed / garbage collected'], ['Failure', '**Stack overflow** (deep recursion)', '**Out of memory** / leaks'], ['Shared by threads?', 'No — each thread has its own', 'Yes — all threads share it']] },
    { t: 'hand', text: "Interview classic: 'int *p = malloc(4);' — p lives on the stack, the 4 bytes it points to live on the heap. Two different places." },
    { t: 'h', text: 'Life of a process: the state machine' },
    { t: 'p', text: "A process is never just 'running'. It bounces between states depending on whether it has the CPU, is waiting for I/O, or is waiting its turn. The OS keeps its notes about each process in a **Process Control Block (PCB)**: PID, state, program counter, saved registers, memory information, open files and priority." },
    { t: 'diagram', kind: 'graph', title: 'Process state diagram', caption: 'Ready means "I could run if you gave me the CPU". Waiting means "don\'t even bother, I\'m blocked on I/O".', nodes: [{ id: 'new', label: 'New', x: 6, y: 50, tone: 'gray' }, { id: 'ready', label: 'Ready', x: 34, y: 50, tone: 'cyan' }, { id: 'run', label: 'Running', x: 66, y: 50, tone: 'green' }, { id: 'wait', label: 'Waiting', x: 50, y: 90, tone: 'amber' }, { id: 'term', label: 'Terminated', x: 93, y: 50, tone: 'red' }], edges: [{ from: 'new', to: 'ready', label: 'admitted', directed: true }, { from: 'ready', to: 'run', label: 'dispatch', directed: true }, { from: 'run', to: 'ready', label: 'timeout / preempt', directed: true }, { from: 'run', to: 'wait', label: 'I/O request', directed: true }, { from: 'wait', to: 'ready', label: 'I/O done', directed: true }, { from: 'run', to: 'term', label: 'exit', directed: true }] },
    { t: 'callout', kind: 'remember', title: 'Context switch', text: "When the OS takes the CPU from process A and gives it to B, it saves A's registers into A's PCB and loads B's. This is a **context switch**. It is pure overhead — no useful work happens during it — and the new process finds the CPU caches full of someone else's data (including the TLB, a cache of address translations explained in the virtual memory lecture). That is why too many processes make a system slower, not faster." },
    { t: 'table', title: 'The three schedulers', head: ['Scheduler', 'Decides', 'How often'], rows: [['**Long-term** (job)', 'Which jobs are admitted into memory', 'Rarely; mostly batch systems'], ['**Short-term** (CPU)', 'Which ready process runs next', 'Every few milliseconds'], ['**Medium-term**', 'Which process to swap out to disk and bring back later', 'When memory is tight']] },
    { t: 'h', text: 'Creating processes: fork and exec' },
    { t: 'p', text: "On Unix, a new process is born by **cloning** the caller with `fork()`. The original is the **parent**, the clone is the **child**. The child gets a copy of the parent's memory (**copy-on-write**: both share the same memory until one of them changes it) and then usually replaces itself with a different program using `exec()`. Your shell does exactly this every time you type a command." },
    { t: 'code', lang: 'python', title: 'fork_demo.py (Linux/macOS)', code: `import os

print(f"before fork, pid={os.getpid()}", flush=True)

pid = os.fork()          # clone this process

if pid == 0:
    # child: fork returned 0
    print(f"child  pid={os.getpid()} parent={os.getppid()}", flush=True)
    os.execvp("echo", ["echo", "hello from a brand new program"])
else:
    # parent: fork returned the child's PID
    os.waitpid(pid, 0)   # block until child exits
    print(f"parent pid={os.getpid()} reaped child {pid}")`, notes: [{ line: 3, text: 'flush=True writes the text out now, before the copy is made' }, { line: 5, text: 'One call, two returns — once in parent, once in child' }, { line: 7, text: 'fork returns 0 in the child' }, { line: 10, text: 'exec REPLACES the child\'s code; nothing after this runs' }, { line: 13, text: 'waitpid() collects the exit status. Skip it and the child becomes a zombie' }], output: 'before fork, pid=4120\nchild  pid=4121 parent=4120\nhello from a brand new program\nparent pid=4120 reaped child 4121' },
      { t: 'hand', text: '`fork()` feels strange because one call gives two answers. Picture a photocopier that copies you in the middle of a sentence. Now there are two of you, both waiting for the same line to finish. The only difference is the note each one receives: the copy reads **0**, the original reads **the copy\'s ID**. The `if` uses that note to give them different jobs.' },
    { t: 'h3', text: 'The fork counting puzzle' },
    { t: 'p', text: "A favourite written-test question: how many processes exist after three `fork()` calls in a row? Every process that reaches a fork runs it, including the children made earlier. So the count **doubles** each time." },
    { t: 'diagram', kind: 'tree', title: 'Who creates whom with three forks', caption: 'Eight processes in total: the original plus 7 new ones. With n forks in a row there are 2ⁿ processes.', root: { label: 'P (original)', sub: 'runs forks 1, 2, 3', children: [{ label: 'C1', sub: 'born at fork 1', children: [{ label: 'C4', sub: 'born at fork 2', children: [{ label: 'C7', sub: 'born at fork 3' }] }, { label: 'C5', sub: 'born at fork 3' }] }, { label: 'C2', sub: 'born at fork 2', children: [{ label: 'C6', sub: 'born at fork 3' }] }, { label: 'C3', sub: 'born at fork 3' }] } },
    { t: 'table', title: 'Zombie vs orphan', head: ['Term', 'What happened', 'Fix'], rows: [['**Zombie**', 'Child finished, parent has not called `wait()` yet. Only its PCB entry lingers.', 'Parent calls `wait()`; or kill the parent so init reaps it'], ['**Orphan**', 'Parent died first while child still runs. `init`/`systemd` (PID 1) adopts it.', 'Nothing needed — it is adopted automatically']] },
      { t: 'quiz', q: 'A parent has `x = 1` and calls `fork()`. The child then sets `x = 2` and exits. After waiting for the child, what value of `x` does the parent see?', options: ['1, because the child changed only its own copy', '2, because they share the same memory', '0, because fork resets variables', 'The program crashes'], answer: 0, why: 'Copy-on-write shares memory only until someone writes. The write gives the child its own copy, so the parent is untouched. Threads would behave differently, because they do share memory.' },
    { t: 'h', text: 'Threads: many workers, one house' },
    { t: 'p', text: "A **thread** is a unit of execution *inside* a process. Think of it as one worker following the code; a process can have several. Threads of the same process share code, heap, global variables and open files, but each has its own **stack, registers and program counter**. That sharing is the whole point — and the whole danger." },
    { t: 'compare', left: { title: 'Process', tone: 'neutral', items: ['Own address space', 'Heavy to create, heavy context switch', 'Talks via IPC (pipes, sockets, shared memory)', 'A crash stays inside it — isolation'] }, right: { title: 'Thread', tone: 'neutral', items: ['Shares address space with siblings', 'Light to create, cheap switch', 'Talks by just reading shared variables', 'One bad thread can crash the whole process'] } },
    { t: 'diagram', kind: 'graph', title: 'What threads share and what they own', nodes: [{ id: 'p', label: 'Process', x: 50, y: 12, tone: 'violet' }, { id: 'shared', label: 'Shared: code, heap, globals, files', x: 50, y: 48, tone: 'green' }, { id: 't1', label: 'Thread 1 (stack, regs, PC)', x: 14, y: 88, tone: 'pink' }, { id: 't2', label: 'Thread 2 (stack, regs, PC)', x: 50, y: 88, tone: 'pink' }, { id: 't3', label: 'Thread 3 (stack, regs, PC)', x: 86, y: 88, tone: 'pink' }], edges: [{ from: 'p', to: 'shared', directed: true }, { from: 'shared', to: 't1' }, { from: 'shared', to: 't2' }, { from: 'shared', to: 't3' }] },
    { t: 'p', text: "Here four threads each add 1 to a shared balance 100 times. The tiny `sleep` stands for any pause between reading and writing, which the OS can cause at any moment." },
    { t: 'code', lang: 'python', title: 'race.py: shared state without protection', code: `import threading, time

balance = 0

def deposit_many():
    global balance
    for _ in range(100):
        current = balance        # 1. read
        time.sleep(0.001)        # pause: other threads run now
        balance = current + 1    # 2. add and write back

threads = [threading.Thread(target=deposit_many) for _ in range(4)]
for t in threads: t.start()
for t in threads: t.join()

print(balance)   # you would expect 400`, notes: [{ line: 8, text: 'Several threads read the same old value' }, { line: 10, text: 'Each writes old value + 1, wiping out the others' }, { line: 12, text: 'Create four threads; start() runs them, join() waits' }], output: '100   (typical; can vary between runs)' },
    { t: 'diagram', kind: 'seq', title: 'How an update gets lost', actors: ['Thread A', 'balance', 'Thread B'], messages: [{ from: 0, to: 1, text: 'read 0' }, { from: 2, to: 1, text: 'read 0' }, { from: 0, to: 1, text: 'write 1' }, { from: 2, to: 1, text: 'write 1 (A is lost)' }] },
    { t: 'p', text: "Even a one-line `balance += 1` is really three steps (read, add, write), so it is not safe either. It may just fail rarely, which is worse because testing will not catch it." },
    { t: 'hand', text: "That is a **race condition**: the result depends on which order the threads happen to run in this time. We fix it in the next lecture with locks and semaphores." },
    { t: 'quiz', q: 'Which of these is NOT shared between threads of the same process?', options: ['Heap', 'Global variables', 'Stack', 'Open file descriptors'], answer: 2, why: 'A file descriptor is the number the OS gives you for an open file. Every thread needs its own stack to hold its own function calls and locals. Heap, globals and file descriptors are shared.' },
    { t: 'h', text: 'Kernel threads, user threads, and the multi-threading models' },
    { t: 'p', text: "Kernel threads are scheduled by the OS and can run on different cores truly in parallel. Old-style *user-level* threads were managed by a library; the kernel saw one thread, so one blocking call froze all of them. Modern Linux, Windows and macOS use a **1:1 model**: each language thread maps to a kernel thread. Go's goroutines and Java's virtual threads (Java 21+) are M:N: many cheap tasks managed by the language share a few kernel threads." },
    { t: 'table', title: 'Concurrency vs parallelism', head: ['', 'Concurrency', 'Parallelism'], rows: [['Idea', 'Dealing with many things at once (interleaving)', 'Doing many things at the same instant'], ['Needs multiple cores?', 'No — one core can time-slice', 'Yes'], ['Example', 'One core switching between thousands of waiting network requests', 'Video encoder splitting frames across 8 cores']] },
    { t: 'callout', kind: 'interview', title: 'IPC — how do processes talk?', text: "Since processes do not share memory, they use **IPC**: pipes (parent-child byte stream), named pipes/FIFOs, message queues, **shared memory** (fastest, but you must coordinate access yourself), sockets (network connections; they work across machines too) and signals (tiny notifications like SIGTERM, a polite request to stop). A *pipe* is what `ls | grep txt` uses: the output of one process flows into the input of the next." },
    { t: 'h3', text: 'A pipe in code' },
    { t: 'p', text: "A **pipe** is a one-way channel kept by the kernel: bytes written into one end come out of the other. Because `fork()` copies the open file numbers, the parent and child can both reach the same pipe. This works on Linux and macOS." },
    { t: 'code', lang: 'python', title: 'pipe_demo.py (Linux/macOS)', code: `import os

read_end, write_end = os.pipe()      # create the channel first

pid = os.fork()
if pid == 0:                         # child: the sender
    os.close(read_end)
    os.write(write_end, b"report ready")
    os.close(write_end)
    os._exit(0)

os.close(write_end)                  # parent: the receiver
message = os.read(read_end, 100)     # sleeps until data arrives
os.waitpid(pid, 0)
print("parent received:", message.decode())`, notes: [{ line: 3, text: 'Make the pipe before fork so both processes have it' }, { line: 7, text: 'Each side closes the end it does not use' }, { line: 10, text: 'Leave the child here so it never runs the parent code' }, { line: 13, text: 'Blocking read: the OS moves the parent to Waiting' }], output: 'parent received: report ready' },
    { t: 'h', text: 'Common mistakes' },
    { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Likely cause', 'Fix'], rows: [['Many processes marked `Z` or `defunct` in `ps`', 'The parent never calls `wait()`', 'Reap each child, or handle the child-finished signal (`SIGCHLD`)'], ['A total is sometimes too small', 'Threads update shared data without a lock', 'Protect the update with a lock'], ['Four threads are no faster for heavy maths in Python', 'Standard CPython has a **global interpreter lock (GIL)**: only one thread runs Python code at a time', 'Use several processes for CPU-heavy work; threads still help when waiting on I/O'], ['Memory grows until the program is killed', 'Objects stay referenced, or `malloc` without `free`', 'Drop references you no longer need; free what you allocate']] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "On Linux or macOS, save a script that does `os.fork()` twice and then prints `os.getpid()`. Before running it, write down how many lines you expect. A correct run prints **4 lines** with 4 different numbers. Their order may change from run to run, which shows that the scheduler decides who goes first." },
    { t: 'qa', title: 'Interview round: processes & threads', items: [
      { q: 'Process vs thread — give the difference in one breath.', a: 'A process is an independent program in execution with its own address space; threads are lightweight execution paths inside one process that share its code, heap and files but have separate stacks and registers. Thread creation and switching is cheaper, but shared memory means you need synchronisation.' },
      { q: 'What is a context switch and why is it costly?', a: 'Saving the state (registers, PC, stack pointer) of the running task in its PCB and restoring another task\'s state. No useful work is done during it, plus caches and TLB entries become cold for the new task. Thread switches within a process are cheaper because the address space does not change.' },
      { q: 'What does fork() return?', a: 'Twice: 0 in the child, the child\'s PID in the parent, and -1 on failure.' },
      { q: 'What is a zombie process? How do you get rid of it?', a: 'A terminated child whose exit status has not been collected by the parent via wait(). It holds only a PCB slot. Make the parent call wait/waitpid (or handle SIGCHLD); if the parent dies, init adopts and reaps it.' },
      { q: 'Why does each thread need its own stack?', a: 'The stack stores function call frames, local variables and return addresses. Two threads executing different functions at the same time would corrupt each other\'s calls if they shared one.' },
      { q: 'Can a stack overflow happen on the heap?', a: 'No. Stack overflow is the stack exceeding its limit (usually unbounded recursion). Heap exhaustion is out-of-memory.' } ] },
    { t: 'keypoints', items: ['OS = resource manager + abstraction + protection; user code reaches the kernel through system calls.', 'Process memory: text, data, BSS, heap (up), stack (down).', 'States: new, ready, running, waiting, terminated; context switch is pure overhead.', 'fork clones, exec replaces, wait reaps — forget wait and you leak zombies.', 'Threads share heap/globals/files, own their stack and registers — fast but race-prone.'] },
  ],
},
{
  id: 'cpu-scheduling', title: 'CPU Scheduling Algorithms', minutes: 28, part: 'Part 1 · Operating Systems',
  summary: 'FCFS, SJF, SRTF, Round Robin, Priority and MLFQ — worked on one example with real Gantt charts.',
  blocks: [
    { t: 'h', text: 'The problem: one CPU, many ready processes' },
    { t: 'p', text: "At any moment several processes sit in the **ready queue**. The **short-term scheduler** picks one; the **dispatcher** does the context switch and hands it the CPU. The question is *which one* — and the answer changes how fast, fair and responsive your system feels." },
    { t: 'p', text: "Processes alternate between using the CPU and waiting for I/O. One stretch of CPU use is a **CPU burst**. A **CPU-bound** process has long bursts (video encoding); an **I/O-bound** one has short bursts and waits a lot (a text editor). A **Gantt chart** is a timeline showing who had the CPU when." },
    { t: 'table', title: 'Terms you must know cold', head: ['Term', 'Meaning', 'Formula'], rows: [['Arrival time (AT)', 'When process enters the ready queue', '—'], ['Burst time (BT)', 'CPU time it needs', '—'], ['Completion time (CT)', 'When it finishes', '—'], ['Turnaround time (TAT)', 'Total time from arrival to finish', '`CT − AT`'], ['Waiting time (WT)', 'Time spent sitting in ready queue', '`TAT − BT`'], ['Response time (RT)', 'Delay until it first gets the CPU', '`first run − AT`'], ['Throughput', 'Processes finished per unit time', '—']] },
      { t: 'hand', text: 'Think of a bank visit. **Turnaround** is everything from walking in to walking out. **Burst** is the time the clerk actually spends on you. **Waiting** is the rest: all the sitting around. **Response** is only the wait until a clerk first says hello.' },
    { t: 'callout', kind: 'remember', title: 'Preemptive vs non-preemptive', text: "**Non-preemptive**: once a process gets the CPU it keeps it until it finishes or blocks. **Preemptive**: the OS can take the CPU away (timer interrupt, higher-priority arrival). Every modern desktop/server OS is preemptive." },
    { t: 'analogy', title: 'In real life', text: "A single doctor and a waiting room. FCFS sees patients in the order they walked in. SJF takes the quick prescription renewal before the long check-up. Priority takes the person with chest pain first. Round Robin gives everyone five minutes and sends them back to their seat if more is needed." },
    { t: 'h', text: 'Our running example' },
    { t: 'table', title: 'Four processes', head: ['Process', 'Arrival', 'Burst'], rows: [['P1', '0', '5'], ['P2', '1', '3'], ['P3', '2', '1'], ['P4', '3', '2']] },
    { t: 'p', text: "Total CPU work = 11 units, so every algorithm below finishes at t = 11. What changes is *who waits*. Each cell in the charts is one time unit: the first cell is time 0 to 1, the last is 10 to 11." },
    { t: 'h', text: 'FCFS — first come, first served' },
    { t: 'p', text: "Simplest possible: a FIFO queue, non-preemptive. Fair in the 'queue at a ticket counter' sense, but one long job makes everyone behind it wait — the **convoy effect**." },
    { t: 'diagram', kind: 'cells', title: 'FCFS Gantt chart', caption: 'P1 hogs the CPU for 5 units while P3 (needs just 1) waits 6.', rows: [{ label: 'CPU', cells: ['P1', 'P1', 'P1', 'P1', 'P1', 'P2', 'P2', 'P2', 'P3', 'P4', 'P4'], highlight: [0, 5, 8, 9], pointers: [{ index: 0, label: 't=0' }, { index: 5, label: 't=5' }, { index: 8, label: 't=8' }, { index: 10, label: 'ends t=11' }] }] },
    { t: 'p', text: "Completion: P1=5, P2=8, P3=9, P4=11. Turnaround (CT − AT): 5, 7, 7, 8, average 6.75. Waiting (TAT − BT) for P1 to P4: 0, 4, 6, 6, so **average WT = 4.0**." },
      { t: 'quiz', q: 'A process arrives at time 4, needs 5 units of CPU, and finishes at time 15. What is its waiting time?', options: ['11', '10', '6', '4'], answer: 2, why: 'Turnaround = completion − arrival = 15 − 4 = 11. Waiting = turnaround − burst = 11 − 5 = 6.' },
    { t: 'h', text: 'SJF and SRTF — shortest job first' },
    { t: 'p', text: "Always run the process with the smallest burst. This is **provably optimal for average waiting time**. Non-preemptive SJF picks the shortest among those *already arrived* when the CPU frees up. Its preemptive twin, **SRTF** (shortest remaining time first), re-checks every time something arrives." },
    { t: 'diagram', kind: 'cells', title: 'SJF (non-preemptive) vs SRTF (preemptive)', rows: [{ label: 'SJF', cells: ['P1', 'P1', 'P1', 'P1', 'P1', 'P3', 'P4', 'P4', 'P2', 'P2', 'P2'], highlight: [5, 6, 7] }, { label: 'SRTF', cells: ['P1', 'P2', 'P3', 'P2', 'P2', 'P4', 'P4', 'P1', 'P1', 'P1', 'P1'], highlight: [1, 2, 3, 4] }] },
    { t: 'list', items: ["**SJF**: P1 is alone at t=0, so it runs to 5. Then ready = P2(3), P3(1), P4(2) → P3, then P4, then P2. WT = 0, 7, 3, 3 → **avg 3.25**.", "**SRTF**: P2 preempts P1 at t=1 (3 < 4 left), P3 preempts P2 at t=2. At t=3, P2 and the new P4 both need 2, and the earlier arrival (P2) wins the tie. WT = 6, 1, 0, 2 → **avg 2.25**, the best here."] },
    { t: 'callout', kind: 'warn', title: 'The catch', text: "SJF/SRTF need to know the burst time in advance, which nobody does. Systems can only *predict* it from past bursts. Also, a stream of short jobs can **starve** a long one forever." },
    { t: 'p', text: "The usual prediction is **exponential averaging**: `next = a × last burst + (1 − a) × previous prediction`, with `a` between 0 and 1. With `a = 0.5`, a first guess of 10 and actual bursts of 6, 4, 6, 4, the predictions become 8, 6, 6, 5. Recent behaviour counts most, old behaviour fades." },
    { t: 'h', text: 'Round Robin — fairness by time slice' },
    { t: 'p', text: "FCFS plus a timer. Each process gets a **time quantum** (a time slice, say 2 units); if it is not done, it goes to the back of the queue. This is the heart of every time-sharing system." },
    { t: 'table', title: 'Round Robin trace (q = 2): queue after each slice', head: ['Time', 'Ran', 'Arrived meanwhile', 'Queue afterwards'], rows: [['0 to 2', 'P1 (3 left)', 'P2, P3', 'P2, P3, P1'], ['2 to 4', 'P2 (1 left)', 'P4', 'P3, P1, P4, P2'], ['4 to 5', 'P3 (done)', 'none', 'P1, P4, P2'], ['5 to 7', 'P1 (1 left)', 'none', 'P4, P2, P1'], ['7 to 9', 'P4 (done)', 'none', 'P2, P1'], ['9 to 10', 'P2 (done)', 'none', 'P1'], ['10 to 11', 'P1 (done)', 'none', 'empty']] },
    { t: 'diagram', kind: 'cells', title: 'Round Robin, quantum = 2', caption: 'Order: P1 P2 P3 P1 P4 P2 P1. New arrivals join the queue before the preempted process.', rows: [{ label: 'RR', cells: ['P1', 'P1', 'P2', 'P2', 'P3', 'P1', 'P1', 'P4', 'P4', 'P2', 'P1'], highlight: [0, 2, 4, 7, 9] }] },
    { t: 'p', text: "Completion: P1=11, P2=10, P3=5, P4=9. WT = 6, 6, 2, 4 → **average 4.5**. Worse than FCFS on waiting, but nobody starves and **response time** is much better: first runs are at 0, 2, 4, 7, so the average response is 1.75 against 4.0 for FCFS." },
      { t: 'hand', text: 'How can Round Robin wait **longer** on average and still feel faster? Waiting adds up every pause until a job is finished. Response only counts the first pause. A person typing cares about "did something happen when I pressed the key?", and Round Robin gets to everyone early.' },
    { t: 'table', title: 'The quantum is the knob (same four processes)', head: ['Quantum', 'Avg WT', 'Avg response', 'Switches'], rows: [['1', '3.75', '0.75', '9'], ['2', '4.50', '1.75', '6'], ['4', '4.75', '3.25', '4'], ['100 (same as FCFS)', '4.00', '4.00', '3']] },
    { t: 'p', text: "Switches are not free. If each one costs 0.1 ms and the quantum is 1 ms, about 0.1 / 1.1 = **9%** of the CPU is wasted. With a 10 ms quantum it drops to about 1%." },
    { t: 'quiz', q: 'In Round Robin, what happens if the quantum is made extremely large?', options: ['It becomes SJF', 'It behaves like FCFS', 'It becomes priority scheduling', 'Context switches increase'], answer: 1, why: 'If the quantum exceeds every burst time, no process is ever preempted, so processes run to completion in arrival order, which is FCFS. Making it too tiny does the opposite: constant context switching.' },
    { t: 'table', title: 'Side by side on our example', head: ['Algorithm', 'Preemptive?', 'Avg WT / Avg TAT', 'Starvation?'], rows: [['FCFS', 'No', '4.00 / 6.75', 'No'], ['SJF', 'No', '3.25 / 6.00', 'Yes (long jobs)'], ['SRTF', 'Yes', '**2.25** / **5.00**', 'Yes (long jobs)'], ['Round Robin (q=2)', 'Yes', '4.50 / 7.25', 'No'], ['Priority (below)', 'Yes', '3.50 / 6.25', 'Yes (low priority)']] },
    { t: 'h3', text: 'HRRN: shortest job first without starvation' },
    { t: 'p', text: "**Highest response ratio next** is non-preemptive. Each time the CPU becomes free it computes, for every ready process, `ratio = (waiting time + burst) / burst`, and runs the highest. A short job starts with an advantage, but the ratio of a long job keeps growing while it waits." },
    { t: 'table', title: 'HRRN on our four processes', head: ['CPU free at', 'Ratios of ready processes', 'Runs'], rows: [['0', 'only P1 is here', 'P1 (0 to 5)'], ['5', 'P2 = (4+3)/3 = 2.33, P3 = (3+1)/1 = **4.0**, P4 = (2+2)/2 = 2.0', 'P3 (5 to 6)'], ['6', 'P2 = (5+3)/3 = **2.67**, P4 = (3+2)/2 = 2.5', 'P2 (6 to 9)'], ['9', 'only P4 is left', 'P4 (9 to 11)']] },
    { t: 'p', text: "Waiting times are 0, 5, 3, 6, so the average is **3.5**: between SJF (3.25) and FCFS (4.0), with no starvation." },
    { t: 'h', text: 'Priority scheduling, starvation and aging' },
    { t: 'p', text: "Each process has a priority number and the highest priority runs first. Check which way the numbers go: here, as in many textbooks, **a smaller number means higher priority**. Give P1 to P4 priorities 3, 1, 4, 2 and preempt on arrival: P1 runs 0 to 1, P2 1 to 4, P4 4 to 6, P1 6 to 10, P3 10 to 11. WT = 5, 0, 8, 1, average 3.5. Low-priority work can starve. The fix is **aging**: the longer a process waits, the more its priority is bumped up, so eventually even the lowest gets a turn. A **lock** is a flag that only one task can hold at a time (the next lecture covers it properly). The Mars Pathfinder bug (1997) was a famous *priority inversion*: a low-priority task held a lock the high-priority task needed, and a medium task kept preempting the low one. The fix was **priority inheritance**." },
      { t: 'diagram', kind: 'seq', title: 'Priority inversion, step by step', actors: ['Low task', 'Medium task', 'High task'], messages: [{ from: 0, to: 0, text: 'takes the lock' }, { from: 2, to: 0, text: 'needs the same lock, must wait' }, { from: 1, to: 0, text: 'preempts Low (no lock needed)' }, { from: 1, to: 1, text: 'runs on and on while High is stuck' }], caption: 'High is effectively waiting for Medium. Priority inheritance lets Low borrow High\'s priority, finish its work and release the lock.' },
    { t: 'hand', text: "Exam tip: when you draw a Gantt chart, write the arrival table first, then write out the ready queue at every time unit as you go. Most mistakes come from forgetting who is ready." },
    { t: 'h', text: 'Multilevel Feedback Queue — what real OSes approximate' },
    { t: 'p', text: "MLFQ keeps several queues with different priorities and quanta. A new process starts at the top (short quantum). If it burns its whole quantum it is demoted — it looks CPU-bound. If it blocks early for I/O it stays high — it looks interactive. So interactive programs feel snappy and compute jobs still make progress; periodic boosts prevent starvation. Windows and macOS use priority queues with feedback in this spirit. Linux takes a different route, **fair scheduling**: its current scheduler, **EEVDF** (which replaced CFS from kernel 6.6), tracks how much CPU each task has received and favours those that are owed more." },
    { t: 'diagram', kind: 'layers', title: 'MLFQ idea', layers: [{ label: 'Queue 0 — quantum 8 ms', sub: 'new & interactive tasks start here', tone: 'green' }, { label: 'Queue 1 — quantum 16 ms', sub: 'used its full slice once → demoted', tone: 'cyan' }, { label: 'Queue 2 — FCFS', sub: 'long CPU-bound jobs, lowest priority', tone: 'amber' }] },
    { t: 'h3', text: 'Multilevel queue (no feedback)' },
    { t: 'p', text: "Do not mix this up with MLFQ. A plain **multilevel queue** sorts processes into fixed classes, for example system, interactive and batch. Each class has its own queue and its own algorithm, and **a process never moves** to another queue. The higher queue usually wins, so batch work can starve unless each queue is given a share of CPU time." },
    { t: 'h', text: 'Checking your own Gantt charts' },
    { t: 'p', text: "Once you know when each process finished, the rest is subtraction. This program takes a chart written as one letter per time unit and prints the averages, so you can check any practice question." },
    { t: 'code', lang: 'python', title: 'metrics.py', code: `arrival = {"A": 0, "B": 1, "C": 2, "D": 3}
burst   = {"A": 5, "B": 3, "C": 1, "D": 2}

def averages(chart):                     # one letter per time unit
    tat, wt, rt = [], [], []
    for p in arrival:
        completion = chart.rindex(p) + 1
        turnaround = completion - arrival[p]
        tat.append(turnaround)
        wt.append(turnaround - burst[p])
        rt.append(chart.index(p) - arrival[p])
    return [sum(x) / len(x) for x in (tat, wt, rt)]

for name, chart in [("FCFS", "AAAAABBBCDD"),
                    ("SRTF", "ABCBBDDAAAA"),
                    ("RR 2", "AABBCAADDBA")]:
    print(name, "TAT %.2f  WT %.2f  RT %.2f" % tuple(averages(chart)))`, notes: [{ line: 1, text: 'A, B, C, D are P1 to P4 from the running example' }, { line: 7, text: 'Last position of the letter gives the completion time' }, { line: 11, text: 'First position gives the response time' }], output: 'FCFS TAT 6.75  WT 4.00  RT 4.00\nSRTF TAT 5.00  WT 2.25  RT 0.50\nRR 2 TAT 7.25  WT 4.50  RT 1.75' },
    { t: 'code', lang: 'python', title: 'round_robin.py — simulate it yourself', code: `from collections import deque

def round_robin(procs, quantum):
    # procs: list of (name, arrival, burst), sorted by arrival
    remaining = {n: b for n, a, b in procs}
    arrivals = deque(procs)
    ready, t, timeline = deque(), 0, []

    while arrivals or ready:
        while arrivals and arrivals[0][1] <= t:
            ready.append(arrivals.popleft()[0])
        if not ready:                      # CPU idle until next arrival
            t = arrivals[0][1]
            continue
        name = ready.popleft()
        run = min(quantum, remaining[name])
        for _ in range(run):
            timeline.append(name)
        t += run
        remaining[name] -= run
        while arrivals and arrivals[0][1] <= t:   # arrivals first...
            ready.append(arrivals.popleft()[0])
        if remaining[name] > 0:
            ready.append(name)             # ...then the preempted one
    return timeline

print(round_robin([("P1",0,5),("P2",1,3),("P3",2,1),("P4",3,2)], 2))`, notes: [{ line: 5, text: 'Track remaining burst per process' }, { line: 12, text: 'Handle idle CPU: jump to next arrival' }, { line: 16, text: 'Run for min(quantum, what is left)' }, { line: 21, text: 'Tie-break rule: newcomers enter queue before the preempted process' }], output: "['P1', 'P1', 'P2', 'P2', 'P3', 'P1', 'P1', 'P4', 'P4', 'P2', 'P1']" },
    { t: 'h', text: 'Common mistakes' },
    { t: 'table', title: 'Where marks are lost', head: ['Mistake', 'Why it gives a wrong answer', 'Fix'], rows: [['Writing waiting time as completion minus burst', 'It forgets that the process arrived late', 'Find TAT = CT − AT first, then WT = TAT − BT'], ['Picking a job in SJF that has not arrived', 'The scheduler cannot see the future', 'List the ready processes at each decision time'], ['Comparing full burst times in SRTF', 'SRTF compares what is **left**', 'Keep a remaining-time column'], ['In Round Robin, putting the preempted process ahead of a new arrival', 'The usual textbook rule is the opposite', 'State your tie rule, and add arrivals first'], ['Starting the clock at the first process even when nothing has arrived', 'The CPU can be idle', 'Draw an idle block in the chart']] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Three processes all arrive at time 0 with bursts P1 = 8, P2 = 4, P3 = 1. Draw FCFS (in that order) and SJF. Correct averages of waiting time: FCFS = (0 + 8 + 12) / 3 = **6.67**, SJF = (0 + 1 + 5) / 3 = **2.0**. Then try Round Robin with quantum 2: you should get waiting times 5, 5 and 4." },
    { t: 'qa', title: 'Interview round: scheduling', items: [
      { q: 'Which scheduling algorithm gives minimum average waiting time?', a: 'SJF (and its preemptive version SRTF) is provably optimal for average waiting time, but it needs burst-time knowledge and can starve long processes.' },
      { q: 'What is the convoy effect?', a: 'In FCFS, a long CPU-bound process delays many short ones queued behind it, hurting average waiting time and keeping I/O devices idle.' },
      { q: 'How do you choose the time quantum in Round Robin?', a: 'It is a trade-off. Too small means too many context switches and overhead dominates; too large degenerates to FCFS and response time suffers. A textbook rule of thumb is that about 80% of CPU bursts should be shorter than the quantum.' },
      { q: 'What is starvation and how does aging solve it?', a: 'Starvation is a ready process never getting the CPU because higher-priority ones keep arriving. Aging gradually raises the priority of waiting processes so they eventually run.' },
      { q: 'Explain priority inversion.', a: 'A high-priority task is blocked waiting for a lock held by a low-priority task, which in turn cannot run because a medium-priority task keeps pre-empting it. Solved by priority inheritance: the lock holder temporarily gets the waiter\'s priority.' },
      { q: 'Dispatcher vs scheduler?', a: 'The scheduler decides which process runs next; the dispatcher performs the actual switch (context switch, switch to user mode, jump to the right instruction). Dispatch latency is the time the dispatcher takes.' } ] },
    { t: 'keypoints', items: ['TAT = CT − AT, WT = TAT − BT. Memorise these two.', 'FCFS is simple but suffers the convoy effect; SJF/SRTF minimise average waiting but need prediction and can starve.', 'Round Robin trades a little throughput for fairness and great response time; quantum size is the knob.', 'Priority scheduling needs aging to avoid starvation; priority inversion is fixed by inheritance.', 'Real schedulers keep interactive tasks responsive, with feedback queues or fair sharing.'] },
  ],
},
{
  id: 'synchronization-deadlocks', title: 'Synchronization, Deadlocks & Classic Problems', minutes: 32, part: 'Part 1 · Operating Systems',
  summary: 'Race conditions, mutex vs semaphore, producer-consumer, dining philosophers and the four deadlock conditions.',
  blocks: [
    { t: 'h', text: 'The critical section problem' },
    { t: 'p', text: "The shared `balance` in the processes lecture broke because two threads touched shared data at the same time. The stretch of code that touches shared state is the **critical section**. A correct solution needs three guarantees:" },
    { t: 'list', ordered: true, items: ["**Mutual exclusion** — only one thread inside the critical section at a time.", "**Progress** — if nobody is inside, a waiting thread must be allowed in; decisions cannot be postponed forever.", "**Bounded waiting** — no thread waits indefinitely while others keep entering."] },
    { t: 'analogy', title: 'In real life', text: "Think of the lock on a public restroom. Only one person can be inside at a time (mutual exclusion). If nobody is inside, the person waiting outside should not have to wait (progress). And nobody should be stuck in the queue for three hours (bounded waiting)." },
    { t: 'h3', text: "A software-only solution: Peterson's algorithm" },
    { t: 'p', text: "For exactly two threads, **Peterson's algorithm** meets all three guarantees using two shared variables. Each thread says *I want in* and then politely gives the turn to the other." },
    { t: 'code', lang: 'c', title: 'peterson.c (thread i, the other is j)', code: `flag[i] = true;                  // I want to enter
turn = j;                        // but you may go first
while (flag[j] && turn == j)
    ;                            // wait (busy loop)
/* critical section */
flag[i] = false;                 // I am done`, notes: [{ line: 2, text: 'If both arrive together, the last write to turn decides' }, { line: 3, text: 'Wait only while the other wants in AND has the turn' }] },
    { t: 'callout', kind: 'warn', title: 'Teaching tool only', text: "Modern compilers and CPUs may reorder these reads and writes, which breaks the plain version. Real code uses the locks provided by the language or OS." },
    { t: 'h', text: 'Mutex and semaphore' },
    { t: 'p', text: "An **atomic** operation happens completely or not at all: no other thread can see it half done. Hardware offers atomic instructions such as compare-and-swap (change a value only if it still equals what you expect), and locks are built on them. A **mutex** (mutual exclusion lock) has *ownership*: the thread that locked it must unlock it. A **semaphore** is a counter with two atomic operations: `wait` (also called P) takes one unit, sleeping while the count is 0, and `signal` (V) gives one back and wakes a sleeper. A **condition variable** lets a thread sleep until another says something changed, and a **monitor** bundles a lock with condition variables." },
      { t: 'hand', text: 'A **mutex** is the key to a single toilet: whoever took it brings it back. A **semaphore** is a bowl of tokens at a parking gate. Take a token to drive in, wait if the bowl is empty, and anyone may drop a token back. It counts free places and does not care who is who.' },
    { t: 'table', title: 'Mutex vs semaphore vs monitor', head: ['Tool', 'Value', 'Owner?', 'Typical use'], rows: [['**Mutex**', 'locked / unlocked', '**Yes**', 'Protect a critical section'], ['**Binary semaphore**', '0 or 1', 'No', 'One thread signals another'], ['**Counting semaphore**', '0 to N', 'No', 'N identical resources, such as a pool of database connections'], ['**Monitor**', 'Lock + condition variables', 'Yes', 'Java `synchronized` with `wait`/`notify`']] },
    { t: 'code', lang: 'python', title: 'fixed_race.py', code: `import threading

balance = 0
lock = threading.Lock()

def deposit_many():
    global balance
    for _ in range(1_000_000):
        with lock:              # acquire … release automatically
            balance += 1

threads = [threading.Thread(target=deposit_many) for _ in range(4)]
for t in threads: t.start()
for t in threads: t.join()
print(balance)`, notes: [{ line: 9, text: 'The with-block is the critical section. Keep it as SMALL as possible' }, { line: 10, text: 'with guarantees release even if an exception is thrown — never use bare acquire() without try/finally' }], output: '4000000' },
    { t: 'callout', kind: 'tip', title: 'Locks are slow if you hold them long', text: "Do I/O, network calls or sleeping *outside* the critical section. Lock only around the few lines that touch shared data. Better still, avoid sharing: message passing, immutable data, thread-local state." },
      { t: 'quiz', q: 'A counting semaphore starts at 2. Three threads each call `wait` and none of them calls `signal`. What happens?', options: ['Two threads continue and the third sleeps until someone signals', 'All three continue and the count becomes -1 permanently', 'All three sleep', 'Only one thread continues'], answer: 0, why: 'Each successful wait takes one unit. After two the count is 0, so the third thread sleeps until a unit is given back.' },
    { t: 'h3', text: 'What happens inside a lock' },
    { t: 'p', text: "Why can you not build a lock from an ordinary variable? `if (locked == 0) locked = 1;` is two steps, and another thread can slip in between them. The hardware solves this with **test-and-set**: in one atomic step, write `true` and get back the old value. If the old value was `false`, the lock is yours. If not, try again. A lock that keeps retrying like this is a **spinlock**." },
    { t: 'code', lang: 'c', title: 'spinlock.c', code: `#include <stdio.h>
#include <stdatomic.h>
#include <pthread.h>

atomic_flag busy = ATOMIC_FLAG_INIT;
long counter = 0;

void *add_many(void *arg) {
    for (int i = 0; i < 100000; i++) {
        while (atomic_flag_test_and_set(&busy))
            ;                          /* someone is inside: spin */
        counter++;                     /* critical section */
        atomic_flag_clear(&busy);      /* unlock */
    }
    return NULL;
}

int main(void) {
    pthread_t a, b;
    pthread_create(&a, NULL, add_many, NULL);
    pthread_create(&b, NULL, add_many, NULL);
    pthread_join(a, NULL);
    pthread_join(b, NULL);
    printf("%ld\\n", counter);
    return 0;
}`, notes: [{ line: 5, text: 'A flag that supports an atomic test-and-set' }, { line: 10, text: 'Returns the OLD value and sets the flag in one step' }, { line: 13, text: 'Forgetting this leaves every other thread spinning forever' }], output: '200000' },
    { t: 'p', text: "Spinning burns CPU, so it only suits very short waits. For longer waits the lock should put the thread to **sleep**. That is how a blocking semaphore works: the OS keeps a queue of sleepers next to the counter." },
    { t: 'diagram', kind: 'seq', title: 'A mutex with sleeping waiters', actors: ['Thread A', 'Lock (kept by the OS or library)', 'Thread B'], messages: [{ from: 0, to: 1, text: 'lock(): free, A is the owner' }, { from: 2, to: 1, text: 'lock(): taken' }, { from: 1, to: 2, text: 'sleep in the wait queue, no CPU used', dashed: true }, { from: 0, to: 1, text: 'unlock()' }, { from: 1, to: 2, text: 'wake up, you may take it now', dashed: true }] },
    { t: 'table', title: 'Spinlock vs blocking lock', head: ['', 'Spinlock', 'Blocking mutex'], rows: [['While waiting', 'Loops on the CPU', 'Sleeps; the CPU does other work'], ['Cost paid', 'Wasted cycles', 'Two context switches'], ['Choose it when', 'The wait is shorter than a switch and there are several cores', 'The wait may be long, which is the normal case']] },
    { t: 'h3', text: 'Waiting for something to happen' },
    { t: 'p', text: "A lock keeps others out. Often you also need to *sleep until a condition is true*, such as until there is an item to take. That is the condition variable's job." },
    { t: 'code', lang: 'python', title: 'condition.py', code: `import threading
from collections import deque

items = deque()                   # a queue
cond = threading.Condition()      # a lock plus a waiting room

def consumer():
    with cond:
        while not items:          # re-check after every wake-up
            print("consumer: nothing yet, sleeping")
            cond.wait()           # releases the lock while asleep
        print("consumer: got", items.popleft())

def producer():
    with cond:
        items.append("order-17")
        print("producer: added an item")
        cond.notify()             # wake one waiter

c = threading.Thread(target=consumer)
p = threading.Thread(target=producer)
c.start(); p.start()
c.join(); p.join()`, notes: [{ line: 9, text: 'while, never if: the condition may be false again' }, { line: 11, text: 'wait() unlocks, sleeps, then locks again' }, { line: 18, text: 'Signal that something changed' }], output: 'consumer: nothing yet, sleeping\nproducer: added an item\nconsumer: got order-17\n(if the producer wins the race, the first line is not printed)' },
    { t: 'h', text: 'Classic 1: producer–consumer (bounded buffer)' },
    { t: 'p', text: "Producers add items to a fixed-size buffer, consumers remove them. Producers must wait when it is **full**, consumers when it is **empty**, and buffer updates must be exclusive. Three synchronisers solve it: a mutex plus two counting semaphores — `empty` (free slots) and `full` (filled slots)." },
    { t: 'code', lang: 'python', title: 'producer_consumer.py', code: `import threading, time, random
from collections import deque

N = 3
buffer = deque()
mutex = threading.Lock()
empty = threading.Semaphore(N)   # free slots
full  = threading.Semaphore(0)   # filled slots

def producer():
    for item in range(6):
        empty.acquire()          # wait for a free slot
        with mutex:
            buffer.append(item)
            print(f"produced {item}  buffer={list(buffer)}")
        full.release()           # one more item available
        time.sleep(random.random() * 0.1)

def consumer():
    for _ in range(6):
        full.acquire()           # wait for an item
        with mutex:
            item = buffer.popleft()
            print(f"  consumed {item}")
        empty.release()          # one more free slot

p = threading.Thread(target=producer)
c = threading.Thread(target=consumer)
p.start(); c.start(); p.join(); c.join()`, notes: [{ line: 7, text: 'empty starts at N: N free slots' }, { line: 8, text: 'full starts at 0: nothing to consume yet' }, { line: 12, text: 'ORDER MATTERS: take the semaphore BEFORE the mutex' }, { line: 21, text: 'If you grabbed the mutex first and then blocked on full, the producer could never get in to add → deadlock' }] },
    { t: 'hand', text: "The bug every beginner writes: take the mutex first, then wait on a semaphore. You fall asleep still holding the mutex, so the other thread can never get in. Deadlock!" },
    { t: 'h', text: 'Classic 2: readers–writers' },
    { t: 'p', text: "Many readers may read at once; a writer needs exclusive access. The naive version favours readers and can **starve writers**. Variants prefer writers or are fair. In practice you use a **read-write lock** (`ReentrantReadWriteLock` in Java, `RWMutex` in Go, `SELECT` vs `UPDATE` locks in databases)." },
    { t: 'code', lang: 'text', title: 'Readers-writers (reader preference), pseudocode', code: `readers = 0
mutex = Semaphore(1)       # protects the readers counter
room  = Semaphore(1)       # held by a writer, or by readers together

reader:
    wait(mutex); readers += 1
    if readers == 1: wait(room)     # first reader locks out writers
    signal(mutex)
    ...read...
    wait(mutex); readers -= 1
    if readers == 0: signal(room)   # last reader lets writers in
    signal(mutex)

writer:
    wait(room)
    ...write...
    signal(room)`, notes: [{ line: 7, text: 'Only the first reader takes the room' }, { line: 11, text: 'Only the last reader gives it back' }, { line: 15, text: 'A writer needs the room alone' }] },
    { t: 'h', text: 'Classic 3: dining philosophers' },
    { t: 'p', text: "Five philosophers sit round a table with five forks, one between each pair. To eat, a philosopher needs the fork on the left **and** the right. If all five grab their left fork simultaneously, everyone waits for the right one forever — a textbook **deadlock**." },
    { t: 'diagram', kind: 'graph', title: 'Dining philosophers in deadlock (circular wait)', caption: 'Each philosopher holds the fork on one side and waits for the fork held by the neighbour.', nodes: [{ id: 'p1', label: 'Phil 1', x: 50, y: 6, tone: 'violet' }, { id: 'p2', label: 'Phil 2', x: 92, y: 38, tone: 'violet' }, { id: 'p3', label: 'Phil 3', x: 76, y: 90, tone: 'violet' }, { id: 'p4', label: 'Phil 4', x: 24, y: 90, tone: 'violet' }, { id: 'p5', label: 'Phil 5', x: 8, y: 38, tone: 'violet' }], edges: [{ from: 'p1', to: 'p2', label: 'waits for', directed: true }, { from: 'p2', to: 'p3', label: 'waits for', directed: true }, { from: 'p3', to: 'p4', label: 'waits for', directed: true }, { from: 'p4', to: 'p5', label: 'waits for', directed: true }, { from: 'p5', to: 'p1', label: 'waits for', directed: true }] },
    { t: 'p', text: "Fixes: let at most 4 philosophers sit; **impose an order** on forks (always pick the lower-numbered fork first, which breaks the cycle); make one philosopher left-handed; or use a waiter (monitor) who grants both forks atomically." },
    { t: 'h', text: 'Deadlock: four conditions' },
    { t: 'p', text: "A deadlock is a set of processes each waiting for a resource held by another in the set. It can happen **only if all four Coffman conditions hold simultaneously**. Break any one and deadlock is impossible." },
    { t: 'table', title: 'Coffman conditions and how to attack each', head: ['Condition', 'Meaning', 'How to break it'], rows: [['Mutual exclusion', 'Resource cannot be shared', 'Make it shareable (read-only files); rarely possible for locks'], ['Hold and wait', 'Holds some resources while waiting for more', 'Request everything at once, or release before asking again'], ['No preemption', 'Resource cannot be forcibly taken', 'Allow preemption / timeouts (`tryLock`)'], ['Circular wait', 'P1→P2→…→P1 chain of waiting', '**Global lock ordering** — the practical favourite']] },
    { t: 'diagram', kind: 'graph', title: 'Two-thread lock deadlock (resource allocation graph)', nodes: [{ id: 't1', label: 'Thread A', x: 12, y: 50, tone: 'cyan' }, { id: 't2', label: 'Thread B', x: 88, y: 50, tone: 'cyan' }, { id: 'l1', label: 'Lock 1', x: 50, y: 12, tone: 'amber' }, { id: 'l2', label: 'Lock 2', x: 50, y: 88, tone: 'amber' }], edges: [{ from: 'l1', to: 't1', label: 'held by', directed: true }, { from: 't1', to: 'l2', label: 'wants', directed: true }, { from: 'l2', to: 't2', label: 'held by', directed: true }, { from: 't2', to: 'l1', label: 'wants', directed: true }] },
    { t: 'codetabs', tabs: [
      { label: 'Deadlock-prone', lang: 'java', code: `// Thread 1                    // Thread 2
synchronized (accountA) {        synchronized (accountB) {
    synchronized (accountB) {        synchronized (accountA) {
        transfer(A, B, 100);             transfer(B, A, 50);
    }                                }
}                                }` },
      { label: 'Fixed: lock ordering', lang: 'java', code: `void transfer(Account from, Account to, long amt) {
    // always lock the lower id first, whatever the direction
    Account first  = from.id() < to.id() ? from : to;
    Account second = from.id() < to.id() ? to   : from;
    synchronized (first) {
        synchronized (second) {
            from.debit(amt);
            to.credit(amt);
        }
    }
}` }] },
    { t: 'quiz', q: 'Which single change makes the two-thread lock deadlock impossible?', options: ['Add more threads', 'Always acquire locks in the same global order', 'Use a bigger CPU', 'Make threads sleep randomly'], answer: 1, why: 'A fixed acquisition order removes the circular-wait condition, so the cycle in the wait-for graph can never form. Sleeping only makes it rarer, not impossible.' },
    { t: 'h', text: 'Handling deadlocks in general' },
    { t: 'cards', items: [{ title: 'Prevention', text: 'Design so one Coffman condition can never hold (lock ordering, request all at once).' }, { title: 'Avoidance', text: "Banker's algorithm: grant a request only if the system stays in a **safe state** where some order lets everyone finish. Needs max needs known in advance." }, { title: 'Detection & recovery', text: 'Let it happen, find cycles in the wait-for graph (who is waiting for whom), then kill or roll back a victim. Databases do this.' }, { title: 'Ostrich algorithm', text: 'Ignore it. Linux and Windows mostly do for user processes — deadlocks are rare and checking is expensive.' }] },
    { t: 'h3', text: 'Detecting a deadlock: look for a cycle' },
    { t: 'p', text: "When each resource has only one copy, draw an arrow from each waiting process to the process it waits for. This is the **wait-for graph**, and a cycle in it **is** a deadlock. Finding the cycle is simple: follow the arrows and see whether you come back to somewhere you have already been." },
    { t: 'code', lang: 'python', title: 'find_deadlock.py', code: `waits_for = {"T1": "T2", "T2": "T3", "T3": "T1", "T4": "T1"}

def find_cycle(graph):
    for start in graph:
        path = [start]
        while path[-1] in graph:          # that thread is waiting too
            nxt = graph[path[-1]]
            if nxt in path:               # back where we have been
                return path[path.index(nxt):]
            path.append(nxt)
    return None

print("deadlocked:", find_cycle(waits_for))

del waits_for["T3"]                       # kill the victim's wait
print("deadlocked:", find_cycle(waits_for))`, notes: [{ line: 1, text: 'T4 waits for the cycle but is not part of it' }, { line: 8, text: 'Seeing a node twice proves there is a cycle' }, { line: 15, text: 'Recovery: abort one member and the cycle breaks' }], output: "deadlocked: ['T1', 'T2', 'T3']\ndeadlocked: None" },
    { t: 'p', text: "**Recovery** means picking a **victim**: abort one process, or take a resource back and roll that process to an earlier point. Sensible choices are the one that has done the least work or holds the least. Always picking the same victim would starve it." },
    { t: 'h', text: "Banker's algorithm, worked" },
    { t: 'p', text: "Five processes share three resource types A, B, C with **10, 5 and 7** units in total. Each declared its **maximum** need. **Need = Max − Allocation**. Right now **Available = (3, 3, 2)**." },
    { t: 'table', title: 'Current state (A, B, C)', head: ['Process', 'Allocation', 'Max', 'Need'], rows: [['P0', '0 1 0', '7 5 3', '7 4 3'], ['P1', '2 0 0', '3 2 2', '1 2 2'], ['P2', '3 0 2', '9 0 2', '6 0 0'], ['P3', '2 1 1', '2 2 2', '0 1 1'], ['P4', '0 0 2', '4 3 3', '4 3 1']] },
    { t: 'p', text: "Look for a process whose Need fits in Available, pretend it finishes and returns what it holds, then repeat. If everyone can finish, the state is **safe**." },
      { t: 'hand', text: 'The Banker asks one question before lending: "If I give this out, can I still see **an order** in which everyone gets their maximum and pays me back?" It does not need everyone to be able to finish at once. It needs one person who can, whose returned money then lets the next one finish.' },
    { t: 'table', title: 'The safety check', head: ['Step', 'Can finish', 'Returns', 'Available after'], rows: [['1', 'P1', '2 0 0', '5 3 2'], ['2', 'P3', '2 1 1', '7 4 3'], ['3', 'P4', '0 0 2', '7 4 5'], ['4', 'P0', '0 1 0', '7 5 5'], ['5', 'P2', '3 0 2', '10 5 7']] },
    { t: 'list', items: ["Safe sequence: **P1, P3, P4, P0, P2**. Other safe sequences exist too.", "P1 now asks for (1, 0, 2): it is within its Need and within Available, and the new state is still safe, so **grant** it. Available becomes (2, 3, 0).", "Next P0 asks for (0, 2, 0): resources are free, but afterwards Available is (2, 1, 0) and nobody can finish. The state is **unsafe**, so P0 must wait."] },
    { t: 'p', text: "Unsafe does not mean deadlocked already. It means the system can no longer *guarantee* that deadlock will be avoided. With one instance of each resource, a cycle in the resource graph means deadlock; with several instances, a cycle only means deadlock is possible." },
    { t: 'callout', kind: 'info', title: 'Deadlock vs livelock vs starvation', text: "**Deadlock**: nobody moves, everyone blocked. **Livelock**: everyone keeps moving (retrying, backing off) but makes no progress, like two people sidestepping in a corridor. **Starvation**: one thread never gets the resource while others do fine." },
    { t: 'h', text: 'Common mistakes' },
    { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [['Program freezes with CPU near zero', 'Deadlock: threads asleep, waiting on each other', 'Lock in one global order; use timeouts to find the pair'], ['Program freezes with CPU at 100%', 'Livelock, or a spin loop that never ends', 'Add a random delay before retrying; check that the unlock runs'], ['Wrong totals, only under load', 'A shared variable is read or written outside the lock', 'Guard **every** access with the same lock'], ['Lock never released after an error', 'The exception skipped the unlock line', 'Use `with` in Python, `try/finally` elsewhere'], ['Consumer crashes on an empty queue after waking', 'Used `if` around `wait()`', 'Use `while` and re-check']] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "In `producer_consumer.py`, change `N` to 1 and run it. A correct result strictly alternates: produced 0, consumed 0, produced 1, consumed 1, and so on, because there is only one slot. Then, on purpose, move `full.acquire()` inside the `with mutex:` block of the consumer. If the consumer gets there first, the program hangs. Stop it with Ctrl+C and explain which thread holds what." },
    { t: 'qa', title: 'Interview round: synchronisation', items: [
      { q: 'Mutex vs binary semaphore?', a: 'A mutex has ownership: only the thread that locked it may unlock it, and it is meant for mutual exclusion. A binary semaphore has no owner, so any thread can signal it, which makes it suited to signalling between threads. Mutexes may also support priority inheritance.' },
      { q: 'What are the four necessary conditions for deadlock?', a: 'Mutual exclusion, hold and wait, no preemption and circular wait — all four must hold at once.' },
      { q: 'What is a race condition?', a: 'A bug where the outcome depends on the unpredictable interleaving of threads accessing shared data, with at least one write. Fixed with synchronisation or by avoiding shared mutable state.' },
      { q: 'What is a spinlock and when is it useful?', a: 'A lock where the waiter busy-loops checking the flag instead of sleeping. It wastes CPU but avoids the context-switch cost, so it only makes sense for very short critical sections on multiprocessors, e.g. inside the kernel.' },
      { q: 'What is the Banker\'s algorithm?', a: 'A deadlock-avoidance algorithm. Before granting a request it simulates whether the resulting state is safe, meaning there is some sequence in which every process can obtain its maximum demand and finish. If not safe, the request waits.' },
      { q: 'Why use a while loop (not if) around condition-variable wait?', a: 'Because of spurious wakeups and because another thread may have consumed the condition between the signal and your wake-up. You must re-check the predicate after waking.' } ] },
    { t: 'keypoints', items: ['Critical section needs mutual exclusion, progress and bounded waiting.', 'Mutex = ownership lock; semaphore = counter (binary for signalling, counting for pools).', 'Producer–consumer: two semaphores + one mutex, acquire the semaphore before the mutex.', 'Deadlock needs all four Coffman conditions; global lock ordering kills circular wait.', 'Prevention, avoidance (Banker), detection/recovery, or ignore — know all four.'] },
  ],
},
{
  id: 'virtual-memory', title: 'Virtual Memory, Paging & Page Replacement', minutes: 29, part: 'Part 1 · Operating Systems',
  summary: 'How every process gets its own private address space: page tables, TLB, page faults, FIFO/LRU/Optimal and thrashing.',
  blocks: [
    { t: 'h', text: 'Why virtual memory exists' },
    { t: 'p', text: "Early computers gave programs raw physical addresses. One bad pointer could overwrite another program, and a program had to fit entirely in RAM, in one contiguous chunk. **Virtual memory** fixes all this with one trick: every process sees its own private, giant, contiguous address space, and hardware plus the OS translate those **virtual addresses** into **physical addresses** on every access." },
    { t: 'cards', items: [{ title: 'Isolation', text: 'Process A literally cannot name an address in B. A bad access crashes that process (a segmentation fault) instead of corrupting others.' }, { title: 'Run bigger than RAM', text: 'Only the pages in use need to be in RAM; the rest wait on disk.' }, { title: 'Sharing', text: 'The C standard library is loaded once; many processes share the same physical memory read-only.' }, { title: 'Copy-on-write', text: 'fork() is cheap: parent and child share pages until one writes.' }] },
    { t: 'analogy', title: 'In real life', text: "A student has a small desk (RAM) and a large bookshelf (disk). Only the open books sit on the desk. When a book is needed that is not there, the student gets up and fetches it (a page fault), and may have to put another book back first (page replacement). If the desk is so small that every sentence needs a trip to the shelf, no studying happens (thrashing)." },
    { t: 'h', text: 'Paging: chopping memory into equal pieces' },
    { t: 'p', text: "Virtual memory is split into fixed-size **pages** (typically 4 KB); physical RAM into same-size **frames**. Any page can sit in any frame, so there is **no external fragmentation**. A per-process **page table** records which frame holds each page. A virtual address is split into `page number | offset`." },
    { t: 'diagram', kind: 'cells', title: 'Page table for one process', caption: 'Page 2 is on disk (valid bit = 0). Touching it triggers a page fault.', rows: [{ label: 'page #', cells: [0, 1, 2, 3, 4] }, { label: 'frame #', cells: [5, 9, '—', 7, 2], highlight: [3] }, { label: 'valid', cells: [1, 1, 0, 1, 1], highlight: [2] }] },
    { t: 'steps', items: [
      { title: 'Split the address', text: "Page size 4 KB = 2¹² bytes, so the low 12 bits are the **offset**, the rest is the **page number**. Virtual address 13000 → page 13000 ÷ 4096 = **3**, offset 13000 − 12288 = **712**." },
      { title: 'Look up the page table', text: 'Page 3 → frame 7 (valid = 1).' },
      { title: 'Form the physical address', text: 'frame × page size + offset = 7 × 4096 + 712 = **29384**.' },
      { title: 'Access RAM', text: 'The MMU (memory management unit) does all of this in hardware on every load/store.' }] },
      { t: 'hand', text: 'It works like a page number in a book. "Position 13000" becomes "page 3, 712 characters in". Moving the book to another shelf changes **where page 3 is kept**, never the 712. So the hardware only has to translate the page part and copy the offset across unchanged.' },
    { t: 'callout', kind: 'remember', title: 'Internal fragmentation', text: "Paging wastes space only *inside* the last page of an allocation: ask for 4097 bytes and you consume 2 pages (8192 B), wasting up to a page. Variable-size schemes such as segmentation (next lecture) have the opposite problem: external fragmentation." },
    { t: 'table', title: 'What one page table entry holds', head: ['Field', 'Meaning'], rows: [['Frame number', 'Where the page sits in RAM'], ['Valid (present) bit', 'Is the page in RAM right now?'], ['Protection bits', 'May the process read, write or execute it?'], ['Dirty bit', 'Was it changed since it was loaded?'], ['Reference bit', 'Was it used recently?']] },
    { t: 'h', text: 'The speed problem: TLB' },
    { t: 'p', text: "A page table lives in RAM, so naively every memory access costs **two** accesses (table, then data). CPUs therefore keep a small, very fast cache of recent translations: the **TLB** (translation lookaside buffer). A hit skips the table; a miss means walking the table first." },
    { t: 'diagram', kind: 'flow', title: 'Address translation path', direction: 'row', steps: [{ label: 'CPU', sub: 'virtual addr', tone: 'violet' }, { label: 'TLB', sub: 'hit? ~1 cycle', tone: 'cyan' }, { label: 'Page table walk', sub: 'on TLB miss', tone: 'amber' }, { label: 'Physical RAM', sub: 'data', tone: 'green' }], edges: ['page #', 'miss', 'frame #'] },
    { t: 'p', text: "With a 99% TLB hit rate, a 1 ns TLB lookup and 100 ns memory, and a single-level page table, effective access time = 0.99×(1+100) + 0.01×(1+100+100) = **102 ns**, barely worse than no translation. This works because programs show **locality**: they keep using the same few pages." },
    { t: 'h3', text: 'Multi-level page tables' },
    { t: 'p', text: "Take 32-bit addresses and 4 KB pages: there are 2³² / 2¹² = about a million pages. At 4 bytes per entry, one flat table costs **4 MB for every process**, even a tiny one. The fix is to page the page table: split it into pieces and create only the pieces that are used." },
    { t: 'diagram', kind: 'flow', title: 'Two-level lookup of a 32-bit address', direction: 'col', caption: 'The address splits into 10 + 10 + 12 bits.', steps: [{ label: 'Outer table', sub: 'first 10 bits pick an entry', tone: 'violet' }, { label: 'Inner table', sub: 'next 10 bits pick the frame', tone: 'cyan' }, { label: 'Physical address', sub: 'frame + last 12 bits (offset)', tone: 'green' }] },
    { t: 'p', text: "64-bit x86 processors use 4 or 5 levels, so one TLB miss can cost 4 or 5 extra memory reads. An **inverted page table** is another design: one entry per physical frame instead of per virtual page." },
    { t: 'h', text: 'Demand paging and page faults' },
    { t: 'p', text: "The OS does not load a whole program. Pages are brought in **on demand**. Each table entry has a **valid bit** saying whether the page is in RAM. When the CPU touches a page whose bit is 0, the hardware raises a **page fault** (a trap into the kernel). Pages pushed out of RAM can be kept in a disk area called **swap**. A page changed since loading has its **dirty bit** set and must be written back before its frame is reused." },
    { t: 'diagram', kind: 'seq', title: 'Handling a page fault', actors: ['CPU / MMU', 'OS kernel', 'Disk'], messages: [{ from: 0, to: 1, text: 'trap: page 2 not in memory' }, { from: 1, to: 1, text: 'check access is legal; find free frame' }, { from: 1, to: 2, text: 'read page 2 from swap/file' }, { from: 2, to: 1, text: 'page data (milliseconds!)', dashed: true }, { from: 1, to: 1, text: 'update page table: valid=1' }, { from: 1, to: 0, text: 'restart the instruction', dashed: true }] },
    { t: 'hand', text: "Do the sum once. Memory takes 100 ns and a fault served by a hard disk takes about 8 ms. With 1 fault in 1,000 accesses the average is roughly 100 + 0.001 × 8,000,000 = 8,100 ns: about 80 times slower." },
    { t: 'quiz', q: 'A system uses 4 KB pages. Virtual address 8200 maps to which page and offset?', options: ['page 1, offset 8', 'page 2, offset 8', 'page 2, offset 200', 'page 8, offset 2'], answer: 1, why: '8200 / 4096 = 2 (8192), remainder 8. So page 2, offset 8.' },
    { t: 'h', text: 'Page replacement: who gets evicted?' },
    { t: 'p', text: "When RAM is full and a new page must come in, the OS must evict a **victim**. Goal: minimise page faults. Let us run the textbook reference string with **3 frames**." },
    { t: 'code', lang: 'text', title: 'Reference string (20 accesses)', code: `7 0 1 2 0 3 0 4 2 3 0 3 2 1 2 0 1 7 0 1` },
    { t: 'p', text: "A **reference string** is the order in which pages are used. A **frame count** of 3 means only three pages fit in RAM at once. The first three loads are faults too." },
    { t: 'table', title: 'Result on this string with 3 frames', head: ['Algorithm', 'Evicts', 'Page faults', 'Notes'], rows: [['**FIFO** (first in, first out)', 'Oldest loaded page', '15', 'Simple queue. Suffers Belady\'s anomaly (below)'], ['**LRU** (least recently used)', 'Page unused for longest', '12', 'Uses the past to guess the future. Needs hardware/approximation'], ['**Optimal (OPT / MIN)**', 'Page used farthest in future', '9', 'Impossible in practice (needs future). Yardstick for others']] },
    { t: 'diagram', kind: 'cells', title: 'LRU: first 8 accesses, frames after each step', caption: 'F = fault. Each cell lists pages from least to most recently used.', rows: [{ label: 'access', cells: [7, 0, 1, 2, 0, 3, 0, 4] }, { label: 'fault?', cells: ['F', 'F', 'F', 'F', '-', 'F', '-', 'F'], highlight: [0, 1, 2, 3, 5, 7] }, { label: 'frames', cells: ['7', '7 0', '7 0 1', '0 1 2', '1 2 0', '2 0 3', '2 3 0', '3 0 4'] }] },
    { t: 'p', text: "At the 4th access (page 2), LRU evicts 7 because it was used longest ago. At the 6th (page 3) it evicts 1, and at the 8th (page 4) it evicts 2." },
      { t: 'quiz', q: 'Three frames hold pages 1, 2 and 3, loaded in that order. Page 1 is used again, then page 4 is requested. Which page does LRU evict?', options: ['2', '1', '3', '4'], answer: 0, why: 'LRU looks at last use, not load time. Page 1 was just used, so the one unused for longest is 2. FIFO would have evicted 1.' },
    { t: 'diagram', kind: 'cells', title: 'The same 8 accesses under Optimal', caption: 'At page 2, OPT evicts 7 (not needed again for a long time). Frames are shown in slot order.', rows: [{ label: 'access', cells: [7, 0, 1, 2, 0, 3, 0, 4] }, { label: 'fault?', cells: ['F', 'F', 'F', 'F', '-', 'F', '-', 'F'] }, { label: 'frames', cells: ['7', '7 0', '7 0 1', '2 0 1', '2 0 1', '2 0 3', '2 0 3', '2 4 3'] }] },
    { t: 'p', text: "Two more names are worth knowing. **LFU** (least frequently used) evicts the page with the smallest use count, so an old page that was once popular can linger. **MFU** (most frequently used) does the opposite and is rarely useful. On our string with 3 frames, LFU gives 13 faults when ties go to the page loaded earliest." },
    { t: 'h3', text: 'Clock (second chance)' },
    { t: 'p', text: "Real kernels approximate LRU cheaply. Each frame has a **reference bit** that is set to 1 when the page is used. A hand moves round the frames: if the bit is 1, clear it and move on (second chance); if 0, evict that page." },
      { t: 'hand', text: 'The reference bit is a "have you used me lately?" tick. The clock hand walks round asking each page. Ticked pages are spared but lose their tick. A page that has not earned a new tick by the next visit is the one to go.' },
    { t: 'table', title: 'Clock on 1 2 3 2 4 1 with 3 frames (page:bit)', head: ['Access', 'Frames after', 'Fault?', 'What happened'], rows: [['1, 2, 3', '1:1  2:1  3:1', 'Yes, 3', 'Filling empty frames'], ['2', '1:1  2:1  3:1', 'No', 'Bit of 2 stays 1'], ['4', '4:1  2:0  3:0', 'Yes', 'Hand clears every bit, then evicts 1'], ['1', '4:1  1:1  3:0', 'Yes', '2 has bit 0, so it goes']] },
    { t: 'callout', kind: 'warn', title: "Belady's anomaly", text: "With FIFO, giving a process **more** frames can cause **more** faults. On the string `1 2 3 4 1 2 5 1 2 3 4 5` FIFO has 9 faults with 3 frames but 10 faults with 4. LRU and OPT are *stack algorithms* and never show this." },
    { t: 'code', lang: 'python', title: 'page_replacement.py', code: `from collections import OrderedDict, deque

def fifo(refs, frames):
    mem, q, faults = set(), deque(), 0
    for p in refs:
        if p not in mem:
            faults += 1
            if len(mem) == frames:
                mem.remove(q.popleft())    # evict oldest
            mem.add(p); q.append(p)
    return faults

def lru(refs, frames):
    mem, faults = OrderedDict(), 0
    for p in refs:
        if p in mem:
            mem.move_to_end(p)             # mark most recent
        else:
            faults += 1
            if len(mem) == frames:
                mem.popitem(last=False)    # evict least recent
            mem[p] = True
    return faults

refs = [7,0,1,2,0,3,0,4,2,3,0,3,2,1,2,0,1,7,0,1]
print("FIFO", fifo(refs, 3), "LRU", lru(refs, 3))`, notes: [{ line: 9, text: 'FIFO ignores whether a page is still hot' }, { line: 17, text: 'A hit REFRESHES recency — the key difference from FIFO' }, { line: 21, text: 'OrderedDict keeps order; the first item is the LRU victim' }], output: 'FIFO 15 LRU 12' },
    { t: 'h3', text: "Seeing Belady's anomaly happen" },
    { t: 'code', lang: 'python', title: 'belady.py', code: `from collections import deque

def fifo_faults(refs, size):
    frames, faults = deque(), 0
    for page in refs:
        if page not in frames:
            faults += 1
            if len(frames) == size:
                frames.popleft()          # oldest goes
            frames.append(page)
    return faults

def optimal_faults(refs, size):
    frames, faults = [], 0
    for i, page in enumerate(refs):
        if page in frames:
            continue
        faults += 1
        if len(frames) == size:
            rest = refs[i + 1:]
            victim = max(frames, key=lambda p:
                         rest.index(p) if p in rest else len(rest))
            frames.remove(victim)
        frames.append(page)
    return faults

refs = [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5]
for size in (3, 4):
    print(size, "frames: FIFO", fifo_faults(refs, size),
          " OPT", optimal_faults(refs, size))`, notes: [{ line: 9, text: 'FIFO removes the page that entered first' }, { line: 21, text: 'OPT looks ahead: evict the page used farthest away, or never' }, { line: 27, text: 'The classic Belady string' }], output: '3 frames: FIFO 9  OPT 7\n4 frames: FIFO 10  OPT 6' },
    { t: 'h3', text: 'Handing out frames' },
    { t: 'table', title: 'Allocation choices (62 frames, process A needs 10 pages, B needs 127)', head: ['Choice', 'Idea', 'Result'], rows: [['**Equal allocation**', 'Same share each', '31 and 31'], ['**Proportional allocation**', 'Share by size: size / total × frames', 'A gets about 4, B about 57'], ['**Local replacement**', 'A process may evict only its own pages', 'One greedy process cannot hurt others'], ['**Global replacement**', 'Any page may be evicted', 'Better overall use, less predictable']] },
    { t: 'h', text: 'Thrashing and the working set' },
    { t: 'p', text: "The **degree of multiprogramming** is how many processes are in memory. If processes do not get enough frames for their **working set** (the pages they are actively using), they fault constantly, spend all their time swapping, and CPU utilisation collapses — **thrashing**. A naive OS sees low CPU use and starts *more* processes, making it worse. Cures: reduce multiprogramming, track and guarantee each process its working set, use page-fault-frequency control, or buy more RAM." },
    { t: 'p', text: "The **working set** is the set of different pages used in the last *k* accesses, where *k* is called the **window**. Take the accesses `1 2 1 3 4 4 4 3 4 4` with a window of 4." },
    { t: 'diagram', kind: 'cells', title: 'The working set shrinks when the program settles into a loop', caption: 'After the 4th access the last four are 1 2 1 3, so 3 pages are needed. After the 10th they are 4 3 4 4, so 2 frames are enough.', rows: [{ label: 'access', cells: [1, 2, 1, 3, 4, 4, 4, 3, 4, 4], highlight: [6, 7, 8, 9] }, { label: 'set size', cells: [1, 2, 2, 3, 4, 3, 2, 2, 2, 2] }] },
    { t: 'table', title: 'Memory-management cheat-sheet', head: ['Concept', 'One-liner'], rows: [['Page / frame', 'Fixed-size block of virtual / physical memory'], ['Page table', 'Per-process map page → frame'], ['TLB', 'Cache of recent translations'], ['Page fault', 'Access to a page not in RAM → OS loads it'], ['Swap', 'Disk area holding evicted pages'], ['Thrashing', 'More time paging than executing'], ['Dirty bit', 'Page was modified; write it back before reuse'], ['Copy-on-write', 'Share until written, then copy the page']] },
    { t: 'h', text: 'Common mistakes' },
    { t: 'table', title: 'Where learners slip', head: ['Mistake', 'Correction'], rows: [['Translating the offset', 'Only the page number is translated; the offset is copied'], ['"A TLB miss is a page fault"', 'A TLB miss only means the translation is not cached. The page may well be in RAM'], ['"A page fault means the program is broken"', 'Most faults are normal demand loading. An illegal access is what kills the program'], ['Forgetting the first loads when counting faults', 'Filling empty frames counts as faults too'], ['"Virtual memory is the swap file"', 'Swap is one part. Virtual memory is the whole scheme of private addresses and translation']] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "With 3 empty frames, run `2 3 2 1 5 2 4 5 3 2 5 2` by hand under FIFO, LRU and Optimal. Correct fault counts are **FIFO 9, LRU 7, Optimal 6**. Then check by adding the string to `page_replacement.py`." },
    { t: 'qa', title: 'Interview round: memory', items: [
      { q: 'What is virtual memory and why do we need it?', a: 'An abstraction giving each process its own large contiguous address space that the MMU maps to physical frames, with unused pages kept on disk. It gives isolation, lets programs exceed RAM, enables sharing and simplifies loading.' },
      { q: 'Paging vs segmentation?', a: 'Paging uses fixed-size blocks invisible to the programmer, causing internal fragmentation only. Segmentation uses variable-size logical segments (code, data, stack), matching the programmer view but suffering external fragmentation. Many systems combine them.' },
      { q: 'What is a TLB and what happens on a miss?', a: 'A hardware cache of recent page-to-frame translations. On a miss, the page table is walked (by hardware on x86, sometimes by software on MIPS) and the entry is loaded into the TLB. On a process switch the TLB is flushed, or entries are tagged with an address-space id so they can stay.' },
      { q: 'Explain Belady\'s anomaly.', a: 'For FIFO, increasing the number of frames can increase page faults. It does not occur with stack algorithms like LRU and OPT.' },
      { q: 'What is thrashing and how do you prevent it?', a: 'Excessive paging so that little real work gets done, because processes lack their working set in RAM. Prevent by limiting the degree of multiprogramming, working-set model or page-fault-frequency control.' },
      { q: 'Why is the LRU algorithm rarely implemented exactly?', a: 'Updating a timestamp or reordering a list on every memory access is far too expensive. Systems approximate it with reference bits, the Clock algorithm or aging counters.' } ] },
    { t: 'keypoints', items: ['Virtual address = page number + offset; page table maps page → frame; MMU does it in hardware.', 'TLB caches translations; multi-level page tables save space for sparse address spaces.', 'Page fault: trap → find frame → read from disk → update table → restart instruction.', 'FIFO (15), LRU (12), OPT (9) faults on the classic string; FIFO has Belady\'s anomaly.', 'Thrashing happens when working sets do not fit in RAM; more processes is the wrong cure.'] },
  ],
},
{
  id: 'memory-allocation-files-disks', title: 'Memory Allocation, File Systems & Disk Scheduling', minutes: 25, part: 'Part 1 · Operating Systems',
  summary: 'First fit vs best fit, inodes and file descriptors, hard and soft links, and the SCAN family worked on one request queue.',
  blocks: [
    { t: 'h', text: 'Before paging: giving each process one block' },
    { t: 'p', text: "The previous lecture showed paging, where a process can be scattered across RAM. The older and simpler idea is **contiguous allocation**: each process gets one unbroken block. Free gaps are called **holes**, and when a new request arrives the OS must choose a hole. The same question appears today inside memory allocators such as the one behind `malloc` (the C function that asks for heap memory)." },
    { t: 'table', title: 'Three placement strategies', head: ['Strategy', 'Picks', 'Trade-off'], rows: [['**First fit**', 'The first hole that is big enough', 'Fast; leaves small scraps near the start'], ['**Best fit**', 'The smallest hole that is big enough', 'Searches everything; leaves tiny unusable slivers'], ['**Worst fit**', 'The largest hole', 'Leftover stays big, but large requests soon fail']] },
    { t: 'p', text: "Worked example. Free holes in order: **100, 500, 200, 300, 600** KB. Requests arrive in order: **212, 417, 112, 426** KB. After a request is placed, the rest of that hole stays free." },
    { t: 'table', title: 'Which hole each request gets (hole sizes before any split)', head: ['Request', 'First fit', 'Best fit', 'Worst fit'], rows: [['212 KB', '500', '300', '600'], ['417 KB', '600', '500', '500'], ['112 KB', '500 (288 left of it)', '200', '600 (388 left of it)'], ['426 KB', '**must wait**', '600', '**must wait**']] },
    { t: 'p', text: "Best fit wins on this input, but that is not a rule. Notice why the last request fails under the other two: plenty of memory is free in total, but no single hole is large enough. That is **external fragmentation**." },
    { t: 'diagram', kind: 'cells', title: 'External fragmentation and compaction', caption: 'Compaction slides processes together so the holes merge. It works but costs a lot of copying. Paging avoids the problem altogether.', rows: [{ label: 'before', cells: ['A', 'free', 'B', 'free', 'C', 'free'], highlight: [1, 3, 5] }, { label: 'after', cells: ['A', 'B', 'C', 'free', 'free', 'free'], highlight: [3, 4, 5] }] },
    { t: 'callout', kind: 'remember', title: 'Internal vs external fragmentation', text: "**Internal**: space wasted *inside* a block you were given (you asked for 5 KB and got two 4 KB pages). **External**: free space *between* blocks that is too scattered to use." },
    { t: 'analogy', title: 'In real life', text: "Parking a row of vehicles along a kerb. A bus needs one long empty stretch. Ten gaps, each the size of a bicycle, add up to plenty of space but are useless to the bus: that is external fragmentation. Marked bays of one size avoid it, but a bicycle in a car bay wastes the rest: internal fragmentation." },
    { t: 'h3', text: 'Two more allocators' },
    { t: 'p', text: "**Next fit** works like first fit, but starts searching where the last search stopped, so it does not keep chopping up the front of memory. The **buddy system** hands out only power-of-two blocks: it halves a big block until the next halving would be too small. When both halves (**buddies**) are free, they merge back instantly. The Linux kernel manages whole pages this way." },
    { t: 'diagram', kind: 'tree', title: 'Buddy system: a 70 KB request in a 1024 KB block', caption: '70 KB gets a 128 KB block, wasting 58 KB inside it (internal fragmentation).', root: { label: '1024 KB', sub: 'split', children: [{ label: '512 KB', sub: 'split', children: [{ label: '256 KB', sub: 'split', children: [{ label: '128 KB', sub: 'given out', tone: 'green' }, { label: '128 KB', sub: 'free' }] }, { label: '256 KB', sub: 'free' }] }, { label: '512 KB', sub: 'free' }] } },
    { t: 'h', text: 'Segmentation' },
    { t: 'p', text: "**Segmentation** splits a program by meaning: a code segment, a data segment, a stack segment, each a different size. An address is written as (segment number, offset). A **segment table** stores a **base** (where the segment starts) and a **limit** (its length). If the offset is not smaller than the limit, the hardware stops the program with a **segmentation fault**." },
    { t: 'table', title: 'Segment table example', head: ['Segment', 'Base', 'Limit', 'Address (segment, 100)'], rows: [['0 code', '4000', '1000', '4000 + 100 = 4100'], ['1 data', '6300', '400', '6300 + 100 = 6400'], ['2 stack', '1400', '80', 'Fault: 100 is past limit 80']] },
    { t: 'h', text: 'File systems: names, inodes and blocks' },
    { t: 'p', text: "A disk is just a huge array of fixed-size **blocks** (commonly 4 KB). A **file system** (ext4, NTFS, APFS) turns that into files and folders. On Unix-like systems each file has an **inode**: a small record holding its size, owner, permissions, timestamps and the locations of its data blocks. The inode does **not** hold the file name. A **directory** is a table that maps names to inode numbers." },
      { t: 'hand', text: 'A directory is a **contacts list**: name on the left, number on the right. The inode is what that number reaches. The name lives only in the list, which is why renaming a huge file inside one disk is instant: no data moves, one line of the list changes.' },
    { t: 'diagram', kind: 'flow', title: 'Opening /home/asha/notes.txt', direction: 'col', steps: [{ label: 'Directory /', sub: 'name "home" gives an inode number', tone: 'violet' }, { label: 'Directory home', sub: 'name "asha" gives an inode number', tone: 'violet' }, { label: 'Directory asha', sub: 'name "notes.txt" gives an inode number', tone: 'cyan' }, { label: 'Inode of notes.txt', sub: 'permissions, size, block locations', tone: 'amber' }, { label: 'Data blocks', sub: 'the actual text', tone: 'green' }] },
    { t: 'p', text: "When a program opens a file, the kernel returns a small integer called a **file descriptor**. All later reads and writes use that number. Descriptors 0, 1 and 2 are already open: standard input, standard output and standard error. Network connections get descriptors too." },
    { t: 'code', lang: 'python', title: 'links_demo.py (Linux/macOS)', code: `import os

flags = os.O_WRONLY | os.O_CREAT | os.O_TRUNC
fd = os.open("notes.txt", flags, 0o644)
print("file descriptor:", fd)
os.write(fd, b"hello\\n")
os.close(fd)

os.link("notes.txt", "hard.txt")      # second name, same inode
os.symlink("notes.txt", "soft.txt")   # tiny file holding a path

a = os.stat("notes.txt").st_ino       # st_ino = inode number
b = os.stat("hard.txt").st_ino
print("same inode:", a == b)

os.remove("notes.txt")
print(open("hard.txt").read(), end="")
print("soft link works:", os.path.exists("soft.txt"))`, notes: [{ line: 4, text: '0o644: owner may read and write, others only read' }, { line: 9, text: 'Hard link: another name for the same data' }, { line: 10, text: 'Soft (symbolic) link: points at a name' }, { line: 16, text: 'Removes one name; data stays while any hard link exists' }], output: 'file descriptor: 3\nsame inode: True\nhello\nsoft link works: False' },
      { t: 'hand', text: 'A **hard link** is a second contact name saved with the same phone number: delete one name and the other still rings. A **soft link** is a note saying "look up Asha". Delete the entry for Asha and the note is still there, but it leads nowhere.' },
    { t: 'table', title: 'File permissions: rwx for owner, group, others', head: ['Number', 'Letters', 'Meaning'], rows: [['`7`', '`rwx`', 'Read, write, execute (4 + 2 + 1)'], ['`6`', '`rw-`', 'Read and write'], ['`5`', '`r-x`', 'Read and execute'], ['`4`', '`r--`', 'Read only']] },
      { t: 'quiz', q: '`a.txt` has a hard link `h` and a symbolic link `s` pointing to `a.txt`. You delete the name `a.txt`. What can you still read through?', options: ['Only h', 'Only s', 'Both h and s', 'Neither of them'], answer: 0, why: 'The hard link is another name for the same inode, so the data stays. The symbolic link only stores the path a.txt, which no longer exists.' },
    { t: 'table', title: 'How a file system can place file blocks', head: ['Method', 'Idea', 'Good', 'Bad'], rows: [['**Contiguous**', 'One run of neighbouring blocks', 'Fast sequential and random access', 'External fragmentation; hard to grow'], ['**Linked**', 'Each block points to the next (FAT keeps the links in a table)', 'No external fragmentation', 'Slow random access'], ['**Indexed**', 'An index lists all blocks (inodes do this)', 'Direct access, easy growth', 'Extra space for the index']] },
    { t: 'h3', text: 'How big can a file get? The inode pointers' },
    { t: 'p', text: "A classic Unix inode has 12 **direct** pointers to data blocks, then one **single indirect** pointer (to a block full of pointers), one **double indirect** and one **triple indirect**. Take 4 KB blocks and 4-byte pointers, so one block holds 4096 / 4 = **1024** pointers." },
    { t: 'table', title: 'Reach of each pointer type', head: ['Pointer', 'Data blocks reached', 'Size'], rows: [['12 direct', '12', '48 KB'], ['Single indirect', '1024', '4 MB'], ['Double indirect', '1024²', '4 GB'], ['Triple indirect', '1024³', '4 TB']] },
    { t: 'p', text: "Small files, which are most files, need no extra lookups. The total is a little over 4 TB. This is the textbook design; modern file systems such as ext4 usually record **extents** instead (start block plus length)." },
    { t: 'table', title: 'Keeping track of free blocks', head: ['Method', 'How', 'Trade-off'], rows: [['**Bitmap**', 'One bit per block: used or free', 'Easy to find neighbouring free blocks; a 1 TB disk of 4 KB blocks needs a 32 MB map'], ['**Linked list**', 'Each free block points to the next free one', 'Almost no extra space, slow to find a run']] },
    { t: 'callout', kind: 'info', title: 'Journaling', text: "If power fails halfway through creating a file, the file system can be left inconsistent. A **journaling** file system (ext4, NTFS) first writes what it is about to change into a log, then makes the change. After a crash it replays the log. Databases use the same trick, as you will see with the write-ahead log." },
    { t: 'h', text: 'Disk scheduling' },
    { t: 'p', text: "A **hard disk** has spinning platters and a moving head. The circles on a platter are numbered as **cylinders** (or tracks), and moving the head between them (**seek time**) is the slow part. When many requests wait, the order matters. SSDs have no moving head, so these algorithms matter mainly for HDDs and for exams." },
    { t: 'h3', text: 'Where the time goes in one disk read' },
    { t: 'p', text: "Access time is **seek time** (move the head) + **rotational latency** (wait for the sector to spin under it) + **transfer time**. At 7200 rpm one turn takes 60,000 / 7200 = 8.33 ms, so the average wait is half a turn: **4.17 ms**. With a 9 ms seek and 4 KB moved at 100 MB per second (0.04 ms), one random read costs about **13.2 ms**, or only about 75 reads per second. Reading neighbouring blocks skips the first two costs, which is why sequential access is so much faster." },
    { t: 'p', text: "Worked example: cylinders 0 to 199, head at **53**, request queue **98, 183, 37, 122, 14, 124, 65, 67**. We count total head movement." },
    { t: 'table', title: 'Same queue, different orders', head: ['Algorithm', 'Order served', 'Movement'], rows: [['**FCFS**', '98, 183, 37, 122, 14, 124, 65, 67', '640'], ['**SSTF** (nearest next)', '65, 67, 37, 14, 98, 122, 124, 183', '236'], ['**SCAN** (head going down)', '37, 14, (0), 65, 67, 98, 122, 124, 183', '236'], ['**C-SCAN** (going up)', '65, 67, 98, 122, 124, 183, (199), (0), 14, 37', '382'], ['**LOOK** (going down)', '37, 14, 65, 67, 98, 122, 124, 183', '208'], ['**C-LOOK** (going up)', '65, 67, 98, 122, 124, 183, 14, 37', '322']] },
    { t: 'list', items: ["**SSTF** (shortest seek time first) is greedy and can starve a far-away request.", "**SCAN** is the elevator: sweep to one end serving requests, then turn back.", "**C-SCAN** serves in one direction only, jumps back to the start and sweeps again, so waiting times are more even. Textbooks differ on whether to count the return jump; here it is counted, so say what you assumed.", "**LOOK** and **C-LOOK** are the same ideas, but turn around at the last request instead of the disk edge."] },
    { t: 'hand', text: "In an exam, always write the head direction first. The same queue gives a different SCAN answer going up (331) and going down (236)." },
    { t: 'code', lang: 'python', title: 'disk_scheduling.py', code: `queue = [98, 183, 37, 122, 14, 124, 65, 67]
head = 53

def movement(order):
    position, total = head, 0
    for cylinder in order:
        total += abs(cylinder - position)
        position = cylinder
    return total

def sstf(pending):
    pending, position, order = list(pending), head, []
    while pending:
        nearest = min(pending, key=lambda c: abs(c - position))
        pending.remove(nearest)
        order.append(nearest)
        position = nearest
    return order

below = sorted((c for c in queue if c < head), reverse=True)
above = sorted(c for c in queue if c >= head)

print("FCFS", movement(queue))
print("SSTF", movement(sstf(queue)))
print("SCAN", movement(below + [0] + above))
print("LOOK", movement(below + above))`, notes: [{ line: 14, text: 'SSTF is greedy: always the closest next' }, { line: 20, text: 'Requests below the head, nearest first' }, { line: 25, text: 'SCAN touches cylinder 0 before turning' }, { line: 26, text: 'LOOK turns at the last request' }], output: 'FCFS 640\nSSTF 236\nSCAN 236\nLOOK 208' },
    { t: 'table', title: 'RAID: several disks acting as one', head: ['Level', 'Idea', 'Survives'], rows: [['RAID 0', 'Striping: split data across disks', 'No failure at all'], ['RAID 1', 'Mirroring: full copy on each disk', 'One disk of a pair'], ['RAID 5', 'Striping plus parity (recovery data) spread around', 'Any one disk'], ['RAID 10', 'Mirrored pairs, then striped', 'One disk per pair']] },
    { t: 'quiz', q: 'Holes of 100, 500 and 200 KB exist in that order. Where does best fit put a 150 KB request?', options: ['In the 100 KB hole', 'In the 500 KB hole', 'In the 200 KB hole', 'It must wait'], answer: 2, why: 'Best fit picks the smallest hole that is large enough: 200 KB, leaving 50 KB. First fit would have chosen the 500 KB hole.' },
    { t: 'h', text: 'Common mistakes' },
    { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [['"No space left" although the disk shows free space', 'All inodes are used up by millions of tiny files', 'Check with `df -i` and delete or pack the small files'], ['Deleted a huge log file but space did not come back', 'A running program still has it open', 'Restart or signal the program so it closes the file'], ['A symbolic link stopped working', 'Its target was moved or renamed', 'Recreate the link with the new path'], ['"Permission denied" when running a script', 'The execute bit is missing', '`chmod u+x script.sh`'], ['A server stops accepting connections, "too many open files"', 'File descriptors are never closed', 'Close them, using `with` or `finally`']] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "In an empty practice folder on Linux or macOS, run `echo hi > a.txt`, then `ln a.txt h.txt`, then `ln -s a.txt s.txt`, then `ls -li`. A correct result shows the **same inode number** for `a.txt` and `h.txt` with a link count of 2, and a different number for `s.txt`, shown as `s.txt -> a.txt`." },
    { t: 'qa', title: 'Interview round: files and storage', items: [
      { q: 'Hard link vs soft link?', a: 'A hard link is another directory entry pointing to the same inode, so the data survives until the last link is removed; it usually cannot cross file systems or point to directories. A soft link is a separate file containing a path; it can cross file systems but dangles if the target is removed.' },
      { q: 'What is stored in an inode?', a: 'File type, size, owner, group, permissions, timestamps, link count and the locations of data blocks. Not the file name.' },
      { q: 'What is a file descriptor?', a: 'A small per-process integer that refers to an open file, pipe or socket. The kernel uses it to find the open-file entry and current position.' },
      { q: 'Which disk algorithm can cause starvation?', a: 'SSTF: a steady stream of nearby requests can postpone a distant one forever. SCAN and its variants avoid this by sweeping.' } ] },
    { t: 'keypoints', items: ['First, best and worst fit choose holes differently; contiguous allocation suffers external fragmentation.', 'Segmentation uses base and limit; going past the limit is a segmentation fault.', 'Directory maps name to inode; inode maps to data blocks.', 'Hard link = same inode; soft link = stored path.', 'SCAN, C-SCAN, LOOK and C-LOOK sweep like an elevator and avoid SSTF starvation.'] },
  ],
},
{
  id: 'osi-ip-addressing', title: 'OSI vs TCP/IP, IP Addressing, Subnetting & NAT', minutes: 29, part: 'Part 2 · Computer Networks',
  summary: 'The layered model, who does what at each layer, and how IP addresses, subnets and NAT actually work.',
  blocks: [
    { t: 'h', text: 'Network words first' },
    { t: 'p', text: "A **network** is a set of devices that can exchange data. A **host** is any device on it. A **client** asks for something and a **server** answers. Data travels as small chunks called **packets**, each carrying its destination, so many conversations can share the same wires (**packet switching**). A **protocol** is an agreed set of rules for talking." },
    { t: 'table', title: 'Basic vocabulary', head: ['Term', 'Meaning'], rows: [['**LAN / WAN**', 'Local network (home, office) / network across cities or countries'], ['**Bandwidth**', 'How much data per second the link can carry (width of the pipe)'], ['**Latency**', 'How long one piece takes to arrive (length of the pipe)'], ['**RTT**', 'Round-trip time: there and back'], ['**ISP**', 'Internet service provider, the company that connects you']] },
    { t: 'analogy', title: 'In real life', text: "Posting a parcel abroad. You write a letter (application). The courier puts it in a numbered box so lost boxes can be noticed (transport). The box gets the full destination address (network). Each van, plane and truck along the way adds its own label for just the next leg (link). The address on the box never changes; the leg labels change all the time." },
    { t: 'h', text: 'Why networks are built in layers' },
    { t: 'p', text: "Sending an email involves wires, radio, routing across continents, reliable delivery and a text format. Nobody designs that as one blob. Networks are split into **layers**: each layer solves one problem, uses only the layer below it, and offers a clean service to the one above. Wi-Fi can be swapped for Ethernet and your browser does not care." },
    { t: 'diagram', kind: 'layers', title: 'OSI model (7 layers) vs TCP/IP (4 layers)', caption: 'OSI is the teaching model; TCP/IP is what the internet actually runs. Interviewers want both.', layers: [{ label: '7 · Application', sub: 'HTTP, DNS, SMTP, FTP — what the user program speaks', tone: 'violet' }, { label: '6 · Presentation', sub: 'encoding, compression, encryption (TLS is often placed here)', tone: 'violet' }, { label: '5 · Session', sub: 'opens, maintains, closes dialogues', tone: 'violet' }, { label: '4 · Transport', sub: 'TCP / UDP — ports, reliability, flow control. Unit: segment / datagram', tone: 'cyan' }, { label: '3 · Network', sub: 'IP, routers — logical addressing & routing. Unit: packet', tone: 'pink' }, { label: '2 · Data Link', sub: 'Ethernet, Wi-Fi, MAC addresses, switches. Unit: frame', tone: 'amber' }, { label: '1 · Physical', sub: 'cables, radio, voltage, light. Unit: bits', tone: 'green' }] },
    { t: 'table', title: 'Mapping the two models', head: ['TCP/IP layer', 'OSI layers', 'Examples', 'Device'], rows: [['Application', '5, 6, 7', 'HTTP, DNS, SMTP, SSH', 'Proxy, L7 firewall'], ['Transport', '4', 'TCP, UDP, QUIC', 'L4 load balancer'], ['Internet', '3', 'IP, ICMP', 'Router'], ['Link', '1, 2', 'Ethernet, Wi-Fi, ARP', 'Switch, network card, hub']] },
    { t: 'p', text: "Quick glossary for the diagram: **HTTP** is the web's protocol, **DNS** turns names into addresses, **TLS** encrypts, **TCP** and **UDP** deliver data between programs, **IP** carries it between networks. Each gets its own section later. A **proxy** is a go-between server, and a **firewall** blocks unwanted traffic. ARP is often placed between layers 2 and 3." },
    { t: 'hand', text: "A memory trick (top to bottom): **A**ll **P**eople **S**eem **T**o **N**eed **D**ata **P**rocessing (Application down to Physical). Bottom to top: Please Do Not Throw Sausage Pizza Away." },
    { t: 'h', text: 'Encapsulation: the Russian-doll idea' },
    { t: 'p', text: "As data goes down the stack, each layer wraps it with its own **header**, a few bytes of control information (Ethernet adds a trailer too). At the receiver, each layer peels its header and passes the payload up." },
    { t: 'diagram', kind: 'flow', title: 'Encapsulation of an HTTP request', direction: 'row', steps: [{ label: 'HTTP data', sub: 'GET /index', tone: 'violet' }, { label: 'TCP segment', sub: '+ ports, seq #', tone: 'cyan' }, { label: 'IP packet', sub: '+ src/dst IP, TTL', tone: 'pink' }, { label: 'Ethernet frame', sub: '+ MAC addrs, CRC', tone: 'amber' }], edges: ['add TCP header', 'add IP header', 'add frame header'] },
    { t: 'p', text: "Two items in that picture need a word. **TTL** (time to live) is a counter that every router reduces by 1; at 0 the packet is dropped, so loops cannot run forever. **CRC** (cyclic redundancy check) is a number computed from the frame's bits; the receiver recomputes it, and a mismatch means the frame was damaged and is thrown away. Simpler checks are the **parity bit** (catches any single flipped bit) and the **checksum**." },
    { t: 'h3', text: 'Detecting damaged bits' },
    { t: 'p', text: "With **even parity**, one extra bit is added so that the total number of 1s is even. The data `1011001` has four 1s, so the parity bit is 0. Flip any one bit and the count becomes odd, which the receiver notices. Flip two bits and the count is even again, so the damage slips through. **CRC** is much stronger: the sender divides the bits by an agreed pattern and sends the remainder, which catches bursts of errors." },
    { t: 'table', title: 'The three addresses: which layer owns what', head: ['Address', 'Layer and example', 'Identifies', 'Changes at each hop?'], rows: [['**MAC**', '2: `3C:22:FB:9A:11:0E`', 'A network card on the local link', '**Yes**, rewritten by each router'], ['**IP**', '3: `192.168.1.7`', 'A host, end to end', 'No (except NAT)'], ['**Port**', '4: `443`', 'A program on the host', 'No (except NAT)']] },
    { t: 'callout', kind: 'interview', title: 'Switch vs router', text: "A **hub** blindly repeats everything to every port. A **switch** (L2) learns which MAC sits on which port and forwards frames only there, inside one LAN. A **router** (L3) forwards packets using IP addresses between networks. ARP is the glue: 'who has 192.168.1.1? tell me its MAC'." },
      { t: 'quiz', q: 'A packet travels from your laptop through two routers to a server, with no NAT on the way. Which addresses stay the same for the whole journey?', options: ['Only the MAC addresses', 'Both MAC and IP addresses', 'The source and destination IP addresses', 'Neither, every router rewrites both'], answer: 2, why: 'IP addresses name the two ends. MAC addresses only name the next hop on the current link, so each router writes new ones.' },
    { t: 'h3', text: 'Walkthrough: your first packet to a distant server' },
    { t: 'p', text: "Your laptop is `192.168.1.9` with subnet mask `255.255.255.0` (so `192.168.1` is the network part), the router is `192.168.1.1`, and the server is `203.0.113.10`. The laptop compares network parts, sees that the server is **not** on its own subnet, and decides to send the packet to the router. It therefore needs the router's MAC address, not the server's." },
    { t: 'diagram', kind: 'seq', title: 'ARP, then one hop to the router, then onwards', actors: ['Laptop', 'Router (gateway)', 'Server'], messages: [{ from: 0, to: 1, text: 'ARP broadcast: who has 192.168.1.1?' }, { from: 1, to: 0, text: 'ARP reply: it is at my MAC', dashed: true }, { from: 0, to: 1, text: 'frame to router MAC, IP to 203.0.113.10' }, { from: 1, to: 2, text: 'new frame, TTL reduced by 1, NAT changes source' }, { from: 2, to: 1, text: 'reply to the public IP', dashed: true }, { from: 1, to: 0, text: 'NAT restores 192.168.1.9', dashed: true }] },
    { t: 'table', title: 'What is on the wire at each leg', head: ['Leg', 'Source MAC to destination MAC', 'Source IP to destination IP'], rows: [['Laptop to router', 'laptop to router (home side)', '192.168.1.9 to 203.0.113.10'], ['Router to next router', 'router (internet side) to next hop', 'router public IP to 203.0.113.10'], ['Last router to server', 'last router to server', 'router public IP to 203.0.113.10']] },
    { t: 'table', title: 'Collision and broadcast domains', head: ['Device', 'Splits collision domains?', 'Splits broadcast domains?'], rows: [['Hub', 'No: everyone shares one', 'No'], ['Switch', 'Yes: one per port', 'No (unless divided into VLANs, virtual LANs)'], ['Router', 'Yes', '**Yes**']] },
    { t: 'h', text: 'IP addressing: IPv4 in 60 seconds' },
    { t: 'p', text: "An IPv4 address is 32 bits, written as four decimal bytes: `192.168.10.37`. It has a **network part** and a **host part**; the **subnet mask** (or CIDR prefix) says where the split is. `/26` means the first 26 bits are the network, leaving 6 bits for hosts. This slash style is called **CIDR** (classless inter-domain routing). A **subnet** is one such block of addresses. (Bits and binary are explained in the first lecture.)" },
    { t: 'diagram', kind: 'cells', title: '192.168.10.37/26 in binary', caption: 'First 26 bits = network. Last 6 bits = host. AND means: keep a bit only where both the address and the mask have a 1. That gives the network address.', rows: [{ label: 'address', cells: ['11000000', '10101000', '00001010', '00100101'] }, { label: 'mask /26', cells: ['11111111', '11111111', '11111111', '11000000'], highlight: [3] }, { label: 'network', cells: ['192', '168', '10', '0'], highlight: [3] }] },
      { t: 'hand', text: 'Think of a phone number with an area code. The mask only says **how many leading bits are the area code**. Two devices with the same area code can talk directly. If the codes differ, the packet is handed to the router.' },
    { t: 'steps', items: [
      { title: 'Hosts per subnet', text: 'The first address names the network and the last is the **broadcast** address (everyone in the subnet). So usable hosts = 2^(32 − prefix) − 2. For /26: 2⁶ − 2 = **62** usable (minus network address and broadcast).' },
      { title: 'Block size', text: 'An **octet** is one of the four bytes. Look at the octet where the mask is neither 255 nor 0: 256 − 192 = **64**. Subnets start at 0, 64, 128, 192.' },
      { title: 'Find 192.168.10.37', text: '37 lies in 0–63, so network = 192.168.10.**0**, broadcast = 192.168.10.**63**, usable hosts .1 to .62.' }] },
    { t: 'table', title: 'CIDR cheat-sheet', head: ['Prefix', 'Mask', 'Addresses', 'Usable hosts'], rows: [['/8', '255.0.0.0', '16,777,216', '16,777,214'], ['/16', '255.255.0.0', '65,536', '65,534'], ['/24', '255.255.255.0', '256', '254'], ['/26', '255.255.255.192', '64', '62'], ['/30', '255.255.255.252', '4', '2 (point-to-point links)'], ['/32', '255.255.255.255', '1', 'a single host']] },
    { t: 'code', lang: 'python', title: 'subnet.py', code: `import ipaddress

net = ipaddress.ip_network("192.168.10.0/24")

# Carve the /24 into four /26 subnets
for sub in net.subnets(new_prefix=26):
    hosts = list(sub.hosts())
    print(sub, "->", hosts[0], "…", hosts[-1],
          "| broadcast", sub.broadcast_address)

ip = ipaddress.ip_address("192.168.10.37")
print(ip in ipaddress.ip_network("192.168.10.0/26"))
print(ip.is_private)`, notes: [{ line: 6, text: 'subnets() splits one block into smaller ones' }, { line: 7, text: 'hosts() excludes network and broadcast addresses' }, { line: 12, text: 'Membership test is exactly the mask-and-compare the router does' }], output: '192.168.10.0/26 -> 192.168.10.1 … 192.168.10.62 | broadcast 192.168.10.63\n192.168.10.64/26 -> 192.168.10.65 … 192.168.10.126 | broadcast 192.168.10.127\n192.168.10.128/26 -> 192.168.10.129 … 192.168.10.190 | broadcast 192.168.10.191\n192.168.10.192/26 -> 192.168.10.193 … 192.168.10.254 | broadcast 192.168.10.255\nTrue\nTrue' },
    { t: 'h3', text: 'Second example: the split is in the third octet' },
    { t: 'p', text: "Find the subnet of `172.16.45.14/20`. A /20 mask is `255.255.240.0`. The block size in the third octet is 256 − 240 = **16**, so blocks start at 0, 16, 32, 48. The value 45 falls in the 32 block. Network = **172.16.32.0**, broadcast = **172.16.47.255**, usable hosts = 2¹² − 2 = **4094**." },
    { t: 'p', text: "The mask-and-compare is only a few lines of code. Writing it yourself shows that nothing magical happens: an address is one 32-bit number, and AND keeps the network bits." },
    { t: 'code', lang: 'python', title: 'mask_by_hand.py', code: `def to_number(ip):
    a, b, c, d = map(int, ip.split("."))
    return (a << 24) | (b << 16) | (c << 8) | d

def to_text(n):
    return ".".join(str((n >> s) & 255) for s in (24, 16, 8, 0))

def describe(ip, prefix):
    mask = (0xFFFFFFFF << (32 - prefix)) & 0xFFFFFFFF
    network = to_number(ip) & mask
    broadcast = network | (~mask & 0xFFFFFFFF)
    print(to_text(mask), to_text(network), to_text(broadcast),
          2 ** (32 - prefix) - 2)

describe("192.168.10.37", 26)
describe("172.16.45.14", 20)`, notes: [{ line: 3, text: 'Four bytes packed into one number' }, { line: 9, text: 'prefix ones followed by zeros' }, { line: 10, text: 'AND keeps only the network bits' }, { line: 11, text: 'Set every host bit to 1 for the broadcast address' }], output: '255.255.255.192 192.168.10.0 192.168.10.63 62\n255.255.240.0 172.16.32.0 172.16.47.255 4094' },
    { t: 'h3', text: 'VLSM: different sizes from one block' },
    { t: 'p', text: "**Variable-length subnet masking** gives each department only what it needs. Split `192.168.10.0/24` for teams of 100, 50, 25 hosts and one link between two routers. Allocate the **largest first**." },
    { t: 'table', title: 'VLSM plan', head: ['Need', 'Subnet', 'Usable range', 'Broadcast'], rows: [['100 hosts', '`.0/25`', '.1 to .126', '.127'], ['50 hosts', '`.128/26`', '.129 to .190', '.191'], ['25 hosts', '`.192/27`', '.193 to .222', '.223'], ['2 (router link)', '`.224/30`', '.225 to .226', '.227']] },
    { t: 'quiz', q: 'How many usable host addresses does a /27 subnet have?', options: ['32', '30', '62', '28'], answer: 1, why: '/27 leaves 5 host bits: 2^5 = 32 addresses, minus network and broadcast = 30 usable.' },
    { t: 'h3', text: 'Address classes (old, but still asked)' },
    { t: 'p', text: "Before CIDR, the first byte decided the size of the network. This **classful** scheme wasted huge numbers of addresses and is no longer used for routing, yet interviewers still ask for the ranges." },
    { t: 'table', title: 'IPv4 classes', head: ['Class', 'First octet', 'Default mask', 'Meant for'], rows: [['A', '1 to 126', '/8', 'Very large networks'], ['B', '128 to 191', '/16', 'Medium networks'], ['C', '192 to 223', '/24', 'Small networks'], ['D', '224 to 239', 'none', 'Multicast (one sender, a chosen group)'], ['E', '240 to 255', 'none', 'Reserved']] },
    { t: 'table', title: 'Special addresses you will meet', head: ['Address', 'Meaning'], rows: [['`127.0.0.1` (all of `127.0.0.0/8`)', 'Loopback: this same machine, also called localhost'], ['`0.0.0.0`', 'In a server: listen on all of my addresses. In routing, `0.0.0.0/0` means "everything"'], ['`255.255.255.255`', 'Broadcast to everyone on the local link'], ['`169.254.x.x`', 'Self-assigned: the machine asked DHCP and got no answer']] },
    { t: 'h', text: 'Getting an address and finding the way' },
    { t: 'p', text: "Your laptop usually receives its address automatically from **DHCP** (Dynamic Host Configuration Protocol), which runs in your router at home. Along with the IP it gets the subnet mask, the **default gateway** (the router to use for anything outside the subnet) and a DNS server." },
    { t: 'diagram', kind: 'seq', title: 'DHCP: the four messages (DORA)', actors: ['Laptop', 'DHCP server'], messages: [{ from: 0, to: 1, text: 'Discover (broadcast)' }, { from: 1, to: 0, text: 'Offer: use 192.168.1.9', dashed: true }, { from: 0, to: 1, text: 'Request that address' }, { from: 1, to: 0, text: 'Acknowledge, with lease time', dashed: true }] },
    { t: 'p', text: "A **router** keeps a routing table. For each packet it picks the matching entry with the **longest prefix**, meaning the most specific one." },
    { t: 'table', title: 'Where does a packet for 10.1.2.7 go?', head: ['Route', 'Matches?', 'Next hop'], rows: [['`0.0.0.0/0` (default)', 'Yes, matches all', 'Internet router'], ['`10.0.0.0/8`', 'Yes', 'Router A'], ['`10.1.0.0/16`', 'Yes', 'Router B'], ['`10.1.2.0/24`', '**Yes, longest**', '**Router C**']] },
    { t: 'table', title: 'Routing and helper protocols', head: ['Protocol', 'Job'], rows: [['**OSPF**', 'Routing inside one organisation; each router builds a map and finds shortest paths'], ['**RIP**', 'Older inside-routing that counts hops'], ['**BGP**', 'Routing between organisations; holds the internet together'], ['**ICMP**', 'Error and test messages; `ping` uses it'], ['**traceroute**', 'A tool: sends packets with TTL 1, 2, 3 ... so each router in turn reports back']] },
    { t: 'h', text: 'Private addresses, NAT and IPv6' },
    { t: 'p', text: "IPv4 has only about 4.3 billion addresses — we ran out years ago. The cheat: reserve **private ranges** that any home or office may reuse, and let a router translate them to one public IP. That translation is **NAT**." },
    { t: 'table', title: 'Private IPv4 ranges (RFC 1918)', head: ['Range', 'CIDR', 'Typical use'], rows: [['10.0.0.0 – 10.255.255.255', '10.0.0.0/8', 'Big companies, cloud VPCs'], ['172.16.0.0 – 172.31.255.255', '172.16.0.0/12', 'Docker default network, mid-size LANs'], ['192.168.0.0 – 192.168.255.255', '192.168.0.0/16', 'Home Wi-Fi routers']] },
    { t: 'diagram', kind: 'graph', title: 'NAT (PAT) at your home router', caption: 'Many private devices share one public IP; the router keeps a table mapping (private IP:port) to (public IP:port).', nodes: [{ id: 'ph', label: 'Phone 192.168.1.5:50001', x: 14, y: 20, tone: 'cyan' }, { id: 'lp', label: 'Laptop 192.168.1.9:50001', x: 14, y: 80, tone: 'cyan' }, { id: 'r', label: 'Router NAT 103.21.4.8', x: 52, y: 50, tone: 'amber' }, { id: 's', label: 'Server 142.250.x.x:443', x: 90, y: 50, tone: 'green' }], edges: [{ from: 'ph', to: 'r', label: 'src port 50001', directed: true }, { from: 'lp', to: 'r', label: 'src port 50001', directed: true }, { from: 'r', to: 's', label: '103.21.4.8:40001 / :40002', directed: true }] },
    { t: 'callout', kind: 'info', title: 'IPv6', text: "128-bit addresses (`2001:db8::1`), no NAT needed, no broadcast (multicast instead), simplified header. Adoption is well over 40% of Google traffic and in India, mobile carriers like Jio are overwhelmingly IPv6. Dual-stack (both at once) is the common transition." },
    { t: 'hand', text: "NAT gives you some security as a side effect (nobody outside can connect straight in), but NAT is not a firewall. With port forwarding you can punch holes in it yourself." },
    { t: 'h', text: 'Troubleshooting from the bottom up' },
    { t: 'table', title: 'Symptom, likely cause, check', head: ['Symptom', 'Likely cause', 'Check'], rows: [['Address starts with `169.254`', 'No DHCP answer', 'Cable or Wi-Fi, restart the router; `ipconfig` (Windows) or `ip addr` (Linux)'], ['Cannot ping the gateway', 'Local link problem or wrong subnet mask', 'Compare your address and mask with the router'], ['`ping 8.8.8.8` works but names do not open', 'DNS problem', '`nslookup example.com`'], ['One site is slow or unreachable', 'Trouble somewhere on the path', '`traceroute` (`tracert` on Windows)'], ['Ping fails but the website opens', 'A firewall blocks ICMP', 'Test the actual port, for example with `curl -v`']] },
    { t: 'callout', kind: 'mistake', title: 'Subnetting slips', text: "Do not forget to subtract 2 for usable hosts, and do not choose a block that is exactly the number of hosts: 30 hosts fit a /27, but 31 or 32 need a /26. Also remember the router itself uses one of the usable addresses." },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "For `10.20.30.200/28`, find the mask, network address, broadcast address and usable range. A correct answer is: mask `255.255.255.240`, network `10.20.30.192`, broadcast `10.20.30.207`, usable `.193` to `.206` (14 hosts). Confirm it with `describe('10.20.30.200', 28)`." },
    { t: 'qa', title: 'Interview round: layers and addressing', items: [
      { q: 'Difference between OSI and TCP/IP models?', a: 'OSI is a 7-layer reference model (application, presentation, session, transport, network, data link, physical) used for teaching; TCP/IP is the 4-layer practical model the internet uses (application, transport, internet, link), merging OSI layers 5-7 and 1-2. TCP/IP protocols came first and the model describes them.' },
      { q: 'At which layer do routers, switches and hubs work?', a: 'Routers at layer 3, switches at layer 2 (multilayer ones also at 3), hubs at layer 1.' },
      { q: 'MAC vs IP address?', a: 'MAC is a hardware address burned into the NIC, flat, only meaningful on the local link, rewritten at every hop. IP is a logical hierarchical address used for end-to-end routing.' },
      { q: 'What is ARP?', a: 'Address Resolution Protocol: maps an IP address to a MAC address on the local network by broadcasting a request and caching the reply.' },
      { q: 'What is NAT and why is it used?', a: 'A router rewrites source IP/port of outgoing packets to its public IP and keeps a translation table to forward replies. It lets many private hosts share one public IPv4 address, conserving address space.' },
      { q: 'How many hosts in 10.0.0.0/22?', a: '32 − 22 = 10 host bits, so 2^10 − 2 = 1022 usable hosts.' } ] },
    { t: 'keypoints', items: ['Layers: each adds a header going down (encapsulation), removes it going up.', 'Link = MAC, frames, switches. Network = IP, packets, routers. Transport = ports, segments, TCP/UDP.', 'Usable hosts = 2^(32 − prefix) − 2; block size = 256 − mask octet.', 'Private ranges: 10/8, 172.16/12, 192.168/16; NAT/PAT lets many devices share one public IP.', 'MAC changes every hop, IP stays end-to-end (until NAT).'] },
  ],
},
{
  id: 'tcp-udp-load-balancing', title: 'TCP vs UDP, Handshakes, Congestion & Load Balancers', minutes: 28, part: 'Part 2 · Computer Networks',
  summary: 'How TCP makes an unreliable network reliable, when UDP wins, and how L4/L7 load balancers spread traffic.',
  blocks: [
    { t: 'h', text: 'Two transport protocols, two philosophies' },
    { t: 'p', text: "IP only promises best-effort delivery: packets may be lost, duplicated or reordered. The transport layer decides what to do about it, and uses **port numbers** to pick the right program on the machine (443 for HTTPS, 53 for DNS, 22 for SSH). An **ACK** (acknowledgement) is the receiver saying what has arrived. **TCP** adds reliability, ordering and flow/congestion control. **UDP** adds almost nothing — just ports and a checksum — and lets the application decide." },
    { t: 'table', title: 'TCP vs UDP', head: ['', 'TCP', 'UDP'], rows: [['Connection', 'Connection-oriented (handshake first)', 'Connectionless'], ['Reliability', 'ACKs, retransmission, in-order delivery', 'None — fire and forget'], ['Unit', 'Byte stream (no message boundaries)', 'Datagrams (boundaries preserved)'], ['Header', '20+ bytes', '8 bytes'], ['Flow / congestion control', 'Yes', 'No'], ['Speed / overhead', 'Slower, more overhead', 'Faster, lightweight'], ['Used by', 'HTTP/1.1 & 2, HTTPS, SSH, SMTP, databases', 'DNS, VoIP, video calls, online games, **QUIC / HTTP-3**']] },
    { t: 'analogy', title: 'In real life', text: "TCP is registered post with delivery confirmation: every parcel gets a receipt, a lost one is sent again, and everything arrives in order. UDP is dropping a postcard in a letter box: fast and cheap, but no guarantee it arrives. That is fine for a live cricket score and not fine for a bank transfer." },
    { t: 'table', title: 'Ports worth knowing', head: ['Port', 'Service', 'Transport'], rows: [['20, 21', 'FTP data and control', 'TCP'], ['22', 'SSH', 'TCP'], ['23', 'Telnet (unencrypted, avoid)', 'TCP'], ['25', 'SMTP (mail between servers)', 'TCP'], ['53', 'DNS', 'UDP and TCP'], ['67, 68', 'DHCP server and client', 'UDP'], ['80 / 443', 'HTTP / HTTPS', 'TCP (443 also UDP for HTTP/3)'], ['3306 / 5432 / 6379', 'MySQL / PostgreSQL / Redis', 'TCP']] },
    { t: 'p', text: "A connection is identified by four values: **source IP, source port, destination IP, destination port**. That is how one server port 443 can hold thousands of connections at once. The client side uses a temporary (**ephemeral**) port chosen by its OS." },
    { t: 'table', title: 'The TCP header fields interviewers name', head: ['Field', 'Job'], rows: [['Source and destination port', 'Which programs are talking'], ['Sequence number', 'Position of the first data byte in this segment'], ['Acknowledgement number', 'Next byte expected from the other side'], ['Flags', '`SYN` open, `ACK` acknowledge, `FIN` close, `RST` abort, `PSH` deliver now'], ['Window size', 'Free space at the receiver (flow control)'], ['Checksum', 'Detects damage']] },
    { t: 'h', text: 'The three-way handshake' },
    { t: 'p', text: "Before any data flows, both sides agree on **initial sequence numbers** (ISNs) so they can number bytes and detect loss." },
    { t: 'diagram', kind: 'seq', title: 'TCP connection setup', actors: ['Client', 'Server'], messages: [{ from: 0, to: 1, text: 'SYN  seq=x' }, { from: 1, to: 0, text: 'SYN+ACK  seq=y, ack=x+1', dashed: true }, { from: 0, to: 1, text: 'ACK  ack=y+1' }, { from: 0, to: 1, text: 'data (GET / HTTP/1.1)' }] },
    { t: 'list', items: ["Why three and not two? The server must be sure the *client* can receive too, and stale duplicate SYNs from old connections must be rejected.", "A flood of SYNs that never complete the third step is a **SYN flood**, a denial-of-service attack; the defence is SYN cookies (the server stores nothing until the third step arrives).", "Cost: one extra **RTT** before data. HTTPS adds the encryption (TLS) handshake from the next lecture on top, which is why connection reuse (keep-alive) matters."] },
    { t: 'diagram', kind: 'seq', title: 'Connection teardown (four-way)', actors: ['Client', 'Server'], messages: [{ from: 0, to: 1, text: 'FIN' }, { from: 1, to: 0, text: 'ACK', dashed: true }, { from: 1, to: 0, text: 'FIN (after it is done sending)' }, { from: 0, to: 1, text: 'ACK → client sits in TIME_WAIT (~2×MSL)', dashed: true }] },
    { t: 'callout', kind: 'tip', title: 'Why TIME_WAIT?', text: "The side that closes first waits (60 s on Linux) so that the final ACK can be retransmitted if lost, and old delayed packets of this connection die out before the same port pair is reused. Thousands of TIME_WAIT sockets on a busy server are normal, not a leak." },
    { t: 'diagram', kind: 'graph', title: 'The TCP states you see in netstat or ss', caption: 'Simplified. The client takes the upper path; the server starts in LISTEN. Many CLOSE_WAIT sockets mean your program is not closing them.', nodes: [{ id: 'cl', label: 'CLOSED', x: 8, y: 50, tone: 'gray' }, { id: 'ss', label: 'SYN_SENT', x: 35, y: 15, tone: 'cyan' }, { id: 'li', label: 'LISTEN', x: 22, y: 85, tone: 'violet' }, { id: 'sr', label: 'SYN_RECEIVED', x: 50, y: 85, tone: 'violet' }, { id: 'es', label: 'ESTABLISHED', x: 55, y: 50, tone: 'green' }, { id: 'tw', label: 'FIN_WAIT then TIME_WAIT', x: 85, y: 15, tone: 'amber' }, { id: 'cw', label: 'CLOSE_WAIT then LAST_ACK', x: 85, y: 85, tone: 'pink' }], edges: [{ from: 'cl', to: 'ss', label: 'send SYN', directed: true }, { from: 'cl', to: 'li', label: 'listen()', directed: true }, { from: 'ss', to: 'es', label: 'get SYN+ACK', directed: true }, { from: 'li', to: 'sr', label: 'get SYN', directed: true }, { from: 'sr', to: 'es', label: 'get ACK', directed: true }, { from: 'es', to: 'tw', label: 'close first', directed: true }, { from: 'es', to: 'cw', label: 'peer closed', directed: true }] },
    { t: 'h', text: 'How TCP achieves reliability' },
    { t: 'cards', items: [{ title: 'Sequence numbers', text: 'Every byte is numbered; the receiver reorders and drops duplicates.' }, { title: 'Cumulative ACKs', text: 'ACK n means "I have everything up to n-1, send n next".' }, { title: 'Retransmission', text: 'No ACK before the timeout (RTO), or 3 duplicate ACKs (fast retransmit) → resend.' }, { title: 'Sliding window', text: 'Sender may have many unacknowledged bytes in flight, not stop-and-wait.' }] },
      { t: 'hand', text: '"ACK 101" does **not** mean "I got byte 101". It means "I have everything before 101, send me 101 next". If one piece goes missing, the receiver keeps repeating the same number, however much arrives after the gap. That repetition is how the sender notices.' },
    { t: 'h3', text: 'Walkthrough: one lost segment, byte by byte' },
    { t: 'table', title: 'Client sends 500 bytes as five segments of 100; the second is lost', head: ['Step', 'Client sends', 'Server holds', 'Server replies'], rows: [['1', 'seq 1 (bytes 1-100)', '1-100', 'ACK 101'], ['2', 'seq 101: **lost**', '1-100', 'nothing arrives'], ['3', 'seq 201', '1-100, 201-300', 'ACK 101 (duplicate 1)'], ['4', 'seq 301', '1-100, 201-400', 'ACK 101 (duplicate 2)'], ['5', 'seq 401', '1-100, 201-500', 'ACK 101 (duplicate 3)'], ['6', '**resends seq 101**', '1-500', '**ACK 501**']] },
    { t: 'h3', text: 'Why a window: the ARQ family' },
    { t: 'p', text: "**ARQ** (automatic repeat request) is the general idea of resending until acknowledged. The simplest form, **stop-and-wait**, sends one packet and waits. If sending takes 1 ms and the RTT is 20 ms, the link is busy only 1 / 21 = **about 5%** of the time. Sending a **window** of several packets before waiting fixes this." },
    { t: 'table', title: 'Three ARQ schemes (packet 3 of 1 to 6 is lost)', head: ['Scheme', 'Receiver keeps later packets?', 'Sender resends'], rows: [['**Stop-and-wait**', 'Nothing later was sent', '3'], ['**Go-Back-N**', 'No, discards 4, 5, 6', '3, 4, 5, 6'], ['**Selective repeat**', 'Yes, buffers them', '3 only']] },
    { t: 'p', text: "TCP is a mix: its ACKs are cumulative like Go-Back-N, but receivers keep out-of-order data, and with **selective ACK** (SACK) the sender resends only the gaps." },
      { t: 'quiz', q: 'A TCP receiver has received bytes 1 to 100 and bytes 201 to 300, but bytes 101 to 200 are missing. Which cumulative ACK number does it send?', options: ['101', '301', '201', '100'], answer: 0, why: 'A cumulative ACK names the next byte expected in order. Everything up to 100 is complete, so it asks for 101.' },
    { t: 'h', text: 'Flow control vs congestion control' },
    { t: 'p', text: "Often confused. **Flow control** protects the *receiver*: it advertises a receive window (rwnd) of free buffer. **Congestion control** protects the *network*: the sender keeps a congestion window (cwnd) and sends at most `min(rwnd, cwnd)` bytes in flight." },
      { t: 'hand', text: 'Pouring water into a bottle through a funnel. **Flow control** is "do not overfill the bottle" (the receiver). **Congestion control** is "do not overflow the funnel" (the network in between). The sender obeys whichever limit is smaller at that moment.' },
    { t: 'diagram', kind: 'cells', title: 'cwnd growth (in segments per RTT)', caption: 'Slow start doubles each RTT until ssthresh, the slow start threshold (16 here), then congestion avoidance adds 1 per RTT.', rows: [{ label: 'RTT', cells: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] }, { label: 'cwnd', cells: [1, 2, 4, 8, 16, 17, 18, 19, 20, 21], highlight: [0, 1, 2, 3, 4], pointers: [{ index: 4, label: 'ssthresh' }] }] },
    { t: 'diagram', kind: 'cells', title: 'What a loss does when cwnd has reached 20', caption: 'Simplified Reno. Three duplicate ACKs: continue from half. Timeout: restart from 1, double up to the new ssthresh of 10, then add 1.', rows: [{ label: '3 dup ACKs', cells: [20, 10, 11, 12, 13, 14], highlight: [1] }, { label: 'timeout', cells: [20, 1, 2, 4, 8, 10], highlight: [1] }] },
    { t: 'table', title: 'Congestion control phases (Reno-style)', head: ['Phase', 'Behaviour', 'Triggered by'], rows: [['Slow start', 'cwnd doubles every RTT (exponential despite the name)', 'Connection start, or after timeout'], ['Congestion avoidance', 'cwnd += 1 segment per RTT (additive increase)', 'cwnd ≥ ssthresh'], ['Fast retransmit / recovery', 'Resend lost segment after 3 dup ACKs; cwnd halved (multiplicative decrease)', '3 duplicate ACKs'], ['Timeout', 'ssthresh = cwnd/2, cwnd back to 1, slow start again', 'RTO expiry (severe congestion)']] },
    { t: 'callout', kind: 'info', title: 'AIMD, CUBIC, BBR', text: "The pattern 'add a little, halve on loss' is **AIMD** and it makes flows share bandwidth fairly. Modern Linux defaults to **CUBIC**; Google's **BBR** models bandwidth and RTT instead of reacting mainly to loss and is popular for long, high-bandwidth links." },
    { t: 'quiz', q: 'A TCP sender receives three duplicate ACKs for the same sequence number. What does it do?', options: ['Waits for timeout', 'Closes the connection', 'Fast retransmits the missing segment and halves cwnd', 'Resets cwnd to 1 and starts slow start'], answer: 2, why: 'Three duplicate ACKs signal a single lost segment while later ones are arriving, so TCP retransmits immediately without waiting for the RTO and halves cwnd (fast recovery). A full timeout is the more severe case that resets cwnd to 1.' },
    { t: 'p', text: "The window also limits speed. At most one window of data can be in flight per round trip, so **throughput is at most window / RTT**. A 64 KB window with a 100 ms RTT allows only about 640 KB per second, however fast the link is. Modern TCP uses the **window scale** option to allow much larger windows." },
    { t: 'h', text: 'Sockets in code' },
    { t: 'p', text: "A **socket** is a program's handle to one end of a network connection. A server binds a socket to a port and waits. An *echo* server just sends back what it receives (upper-cased here)." },
    { t: 'codetabs', tabs: [
      { label: 'TCP echo server', lang: 'python', code: `import socket

srv = socket.socket(socket.AF_INET, socket.SOCK_STREAM)  # TCP
srv.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
srv.bind(("0.0.0.0", 9000))
srv.listen()                       # kernel completes handshakes for us

while True:
    conn, addr = srv.accept()      # handshake already done
    with conn:
        data = conn.recv(1024)     # a STREAM: may return partial data
        conn.sendall(data.upper())`, notes: [{ line: 3, text: 'SOCK_STREAM = TCP' }, { line: 4, text: 'SO_REUSEADDR lets you restart quickly despite TIME_WAIT' }, { line: 9, text: 'accept returns a NEW socket per client (this simple server handles one at a time)' }, { line: 11, text: 'TCP has no message boundaries — real protocols need length prefixes or delimiters' }] },
      { label: 'UDP echo server', lang: 'python', code: `import socket

srv = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)   # UDP
srv.bind(("0.0.0.0", 9001))

while True:
    data, addr = srv.recvfrom(2048)   # one datagram = one message
    srv.sendto(data.upper(), addr)    # no connection, reply to sender`, notes: [{ line: 3, text: 'SOCK_DGRAM = UDP: no listen/accept' }, { line: 7, text: 'Each recvfrom returns one whole datagram; a lost one simply never arrives' }] }] },
    { t: 'hand', text: "Interview trap: 'UDP is unreliable, so why use it?' The answer is latency. In a video call it is better to skip a frame that is 200 ms old than to retransmit it. And QUIC (HTTP/3) builds its own reliability on top of UDP." },
    { t: 'p', text: "To see a whole conversation in one run, this program starts a server in a background thread and connects to it from the same machine (`127.0.0.1`). It also shows the stream trap: **one `recv` is not one message**, so the receiver reads until the other side finishes." },
    { t: 'code', lang: 'python', title: 'client_and_server.py', code: `import socket, threading

def read_all(sock):
    chunks = []
    while True:
        chunk = sock.recv(4)          # tiny on purpose
        if not chunk:                 # empty = peer finished sending
            return b"".join(chunks)
        chunks.append(chunk)

def serve(listener):
    conn, _ = listener.accept()
    with conn:
        request = read_all(conn)
        conn.sendall(b"got " + request)

listener = socket.socket()            # TCP by default
listener.bind(("127.0.0.1", 0))       # 0 = pick any free port
listener.listen()
threading.Thread(target=serve, args=(listener,)).start()

client = socket.create_connection(listener.getsockname())
client.sendall(b"hello ")
client.sendall(b"network")
client.shutdown(socket.SHUT_WR)       # sends FIN: no more data
print(read_all(client).decode())
client.close()
listener.close()`, notes: [{ line: 6, text: 'Reads at most 4 bytes at a time, so one message takes many reads' }, { line: 22, text: 'The three-way handshake happens inside this call' }, { line: 24, text: 'Two sends, yet the server sees one continuous stream' }, { line: 25, text: 'Half-close: we can still receive the reply' }], output: 'got hello network' },
    { t: 'h', text: 'Load balancers: L4 vs L7' },
    { t: 'p', text: "One server cannot handle a popular site, so traffic is spread across many using a **load balancer** (LB) that also health-checks backends and removes dead ones. Where it sits in the stack decides what it can see." },
    { t: 'diagram', kind: 'graph', title: 'A typical setup', nodes: [{ id: 'c', label: 'Clients', x: 8, y: 50, tone: 'cyan' }, { id: 'lb', label: 'Load balancer', x: 40, y: 50, tone: 'amber' }, { id: 's1', label: 'App server 1', x: 78, y: 15, tone: 'green' }, { id: 's2', label: 'App server 2', x: 78, y: 50, tone: 'green' }, { id: 's3', label: 'App server 3 (unhealthy)', x: 78, y: 85, tone: 'red' }], edges: [{ from: 'c', to: 'lb', directed: true }, { from: 'lb', to: 's1', directed: true }, { from: 'lb', to: 's2', directed: true }, { from: 'lb', to: 's3', label: 'removed', directed: false }] },
    { t: 'table', title: 'L4 vs L7 load balancing', head: ['', 'Layer 4 (transport)', 'Layer 7 (application)'], rows: [['Sees', 'IP + port only', 'HTTP URL, headers, cookies'], ['Speed', 'Very fast, no payload parsing', 'More CPU (decrypts TLS itself, reads HTTP)'], ['Routing', 'By connection', '`/api` → service A, `/img` → service B; sticky sessions via cookie'], ['Extras', '—', 'Caching, compression, login checks, WAF (web application firewall)'], ['Examples', 'AWS NLB, HAProxy (TCP mode), IPVS', 'Nginx, AWS ALB, Envoy, HAProxy (http mode)']] },
    { t: 'table', title: 'Balancing algorithms', head: ['Algorithm', 'How', 'Best when'], rows: [['Round robin', 'Next server in turn', 'Equal servers, similar requests'], ['Weighted round robin', 'More turns for bigger servers', 'Mixed hardware'], ['Least connections', 'Pick the server with fewest active connections', 'Long-lived or uneven requests'], ['IP hash', 'hash(client IP) → same server', 'Cheap session stickiness'], ['Consistent hashing', 'Ring; adding a node moves few keys', 'Caches, sharded backends']] },
    { t: 'callout', kind: 'info', title: 'Forward proxy vs reverse proxy', text: "A **forward proxy** sits in front of *clients* and makes requests on their behalf (an office web filter). A **reverse proxy** sits in front of *servers* and receives requests for them (Nginx). An L7 load balancer is a reverse proxy. A **VPN** creates an encrypted tunnel so your traffic appears to come from another network." },
    { t: 'p', text: "**Sticky sessions** mean the same user keeps reaching the same server. **Consistent hashing** places servers and keys on a ring, and each key belongs to the next server clockwise, so adding a server moves only the keys next to it." },
    { t: 'h', text: 'Common mistakes' },
    { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [['`Connection refused`', 'Nothing is listening on that port', 'Start the server; check the port and the address it bound to'], ['Connection **times out**', 'A firewall drops the packets, or the host is unreachable', 'Check firewall and security rules, routing'], ['`Address already in use`', 'Another process has the port, or old connections are in TIME_WAIT', 'Stop the other process; set `SO_REUSEADDR`'], ['Messages arrive glued together or cut in half', 'Assuming one send equals one recv', 'Add a length prefix or a delimiter'], ['Users are logged out at random behind a load balancer', 'The session lives in one server\'s memory', 'Keep sessions in a shared store, or use sticky sessions']] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Run the TCP echo server in one terminal. In another, run `python3 -c \"import socket; s = socket.create_connection(('127.0.0.1', 9000)); s.sendall(b'hello'); print(s.recv(1024))\"`. You should see `b'HELLO'`. Stop the server and run the client again: you should get `ConnectionRefusedError`." },
    { t: 'qa', title: 'Interview round: transport & load balancing', items: [
      { q: 'Explain the TCP three-way handshake.', a: 'Client sends SYN with its initial sequence number; server replies SYN+ACK with its own ISN and acknowledges the client\'s +1; client sends ACK. Both sides now agree on sequence numbers and the connection is established; data may follow (even in the third packet).' },
      { q: 'Flow control vs congestion control?', a: 'Flow control stops a fast sender from overwhelming a slow receiver using the receiver\'s advertised window. Congestion control stops senders from overloading the network using cwnd, slow start and AIMD. Effective window = min(rwnd, cwnd).' },
      { q: 'Why would a game or video call use UDP?', a: 'Late data is useless data. TCP\'s retransmission and in-order delivery add latency (head-of-line blocking); with UDP the app can skip lost packets or add its own light recovery.' },
      { q: 'What is head-of-line blocking?', a: 'In TCP, one lost segment blocks delivery of all later bytes until it is retransmitted. HTTP/2 over TCP inherits this for all multiplexed streams; HTTP/3 over QUIC fixes it with per-stream loss recovery.' },
      { q: 'L4 vs L7 load balancer — when pick which?', a: 'L4 for raw speed and non-HTTP protocols or database traffic; L7 when you need content-based routing, TLS termination, header manipulation, sticky sessions or WAF features.' },
      { q: 'What happens if the load balancer itself fails?', a: 'It becomes a single point of failure, so run them in pairs/active-active using a floating virtual IP (VRRP/keepalived), anycast, or DNS across multiple LBs; cloud LBs do this for you.' } ] },
    { t: 'keypoints', items: ['TCP = reliable ordered byte stream (handshake, ACKs, windows); UDP = minimal datagrams.', 'SYN → SYN+ACK → ACK; teardown uses FIN/ACK each way and TIME_WAIT.', 'Flow control = receiver window; congestion control = cwnd (slow start, AIMD, fast retransmit).', 'QUIC/HTTP-3 runs over UDP to dodge TCP head-of-line blocking and handshake latency.', 'L4 LBs route on IP/port, L7 LBs on HTTP content; add health checks and avoid a single LB failure.'] },
  ],
},
{
  id: 'dns-http-tls', title: 'DNS, HTTP, HTTPS/TLS & the URL Journey', minutes: 28, part: 'Part 2 · Computer Networks',
  summary: 'DNS resolution, HTTP versions and methods, the TLS handshake, and the classic "what happens when you type a URL" answer.',
  blocks: [
    { t: 'h', text: 'DNS: the internet\'s phone book' },
    { t: 'p', text: "Computers route by IP, humans remember names. **DNS** (Domain Name System) translates `www.example.com` into an IP address such as `203.0.113.10` (an address reserved for examples). It is a globally distributed, hierarchical, heavily cached database — which is why it usually answers in a few milliseconds." },
    { t: 'p', text: "Your machine asks one **recursive resolver** to do all the work. The resolver then asks a chain of servers: a **root** server, the server for the ending such as `.com` (the **TLD**, top-level domain), and finally the **authoritative** server that holds the real records for the domain." },
    { t: 'diagram', kind: 'seq', title: 'Recursive resolution of www.example.com (cold cache)', actors: ['Browser / OS', 'Recursive resolver (ISP / 1.1.1.1)', 'Root server', '.com TLD server', 'example.com auth server'], messages: [{ from: 0, to: 1, text: 'A record for www.example.com?' }, { from: 1, to: 2, text: 'www.example.com?' }, { from: 2, to: 1, text: 'ask the .com servers', dashed: true }, { from: 1, to: 3, text: 'www.example.com?' }, { from: 3, to: 1, text: 'ask ns1.example.com', dashed: true }, { from: 1, to: 4, text: 'www.example.com?' }, { from: 4, to: 1, text: '203.0.113.10 (TTL 3600)', dashed: true }, { from: 1, to: 0, text: '203.0.113.10', dashed: true }] },
    { t: 'analogy', title: 'In real life', text: "You ask a librarian for a book (the recursive resolver). The librarian does not know it, but knows which floor covers the subject (root), the floor desk knows the right shelf (TLD), and the shelf has the book (authoritative server). You only spoke to one person." },
    { t: 'table', title: 'Recursive vs iterative query', head: ['', 'Recursive', 'Iterative'], rows: [['The question means', '"Get me the final answer"', '"Tell me what you know, or whom to ask next"'], ['Used between', 'Your device and its resolver', 'The resolver and the root, TLD and authoritative servers']] },
    { t: 'table', title: 'DNS record types you must know', head: ['Type', 'Maps', 'Example'], rows: [['`A`', 'name → IPv4', '`example.com → 203.0.113.10`'], ['`AAAA`', 'name → IPv6', '`example.com → 2001:db8::10`'], ['`CNAME`', 'alias → canonical name', '`www → example.com` (not allowed at the zone apex)'], ['`MX`', 'mail servers + priority', '`10 mail.example.com`'], ['`NS`', 'authoritative name servers', '`ns1.example.com`'], ['`TXT`', 'free text (SPF, domain verification)', '`v=spf1 include:_spf.google.com ~all`']] },
    { t: 'callout', kind: 'remember', title: 'Caching and TTL', text: "Every answer carries a **TTL**. Browser, OS, router and resolver all cache it. Lowering TTL *before* a migration lets you switch servers quickly; that is why 'DNS propagation takes time' — it is really caches expiring." },
      { t: 'quiz', q: 'A DNS record has a TTL of 86400 seconds. You change the IP address, but an hour later some users still reach the old server. What is the most likely reason?', options: ['The root servers are down', 'Resolvers and devices are still using the cached old answer', 'DNS records cannot be changed once created', 'Their browsers are using the wrong port'], answer: 1, why: '86400 seconds is one day. Anything that cached the old answer may keep using it until that time runs out. Lower the TTL well before a planned move.' },
    { t: 'hand', text: "DNS mostly runs over UDP port 53 (TCP is used when the response is large, or for zone transfers). DoH (DNS over HTTPS) and DoT (DNS over TLS) now encrypt it too." },
    { t: 'h', text: 'HTTP: the request/response language' },
    { t: 'p', text: "HTTP (HyperText Transfer Protocol) is a stateless request/response protocol on top of TCP, or of QUIC (a newer transport built on UDP). The client sends a method, path, headers and optional body; the server replies with a status code, headers and body. **Stateless** means each request stands alone — that is why cookies and tokens exist." },
    { t: 'p', text: "A **URL** has parts: in `https://shop.example.com:443/items?page=2#top`, `https` is the **scheme**, `shop.example.com` the **host**, `443` the **port**, `/items` the **path**, `page=2` the **query** and `top` the **fragment** (used by the browser, never sent to the server). A **header** is a `Name: value` line of extra information." },
    { t: 'code', lang: 'http', title: 'A raw request and response', code: `GET /api/users/42 HTTP/1.1
Host: api.example.com
Accept: application/json
Authorization: Bearer eyJhbGciOi...

HTTP/1.1 200 OK
Content-Type: application/json
Cache-Control: max-age=60
Content-Length: 40

{"id":42,"name":"Asha","role":"student"}`, notes: [{ line: 1, text: 'Method + path + version' }, { line: 2, text: 'Host header lets one IP serve many sites (virtual hosting)' }, { line: 6, text: 'Status line: 2xx success, 3xx redirect, 4xx client error, 5xx server error' }, { line: 8, text: 'Caching instructions for browsers and CDNs' }] },
    { t: 'p', text: "A method is **safe** if it only reads. It is **idempotent** if doing it twice leaves the server in the same state as doing it once. That matters when a client retries after a timeout." },
    { t: 'table', title: 'Methods and idempotency', head: ['Method', 'Purpose', 'Safe?', 'Idempotent?'], rows: [['GET', 'Read', 'Yes', 'Yes'], ['POST', 'Create / trigger an action', 'No', '**No**'], ['PUT', 'Replace a resource fully', 'No', 'Yes'], ['PATCH', 'Partial update', 'No', 'Not guaranteed'], ['DELETE', 'Remove', 'No', 'Yes'], ['HEAD / OPTIONS', 'Headers only / allowed methods (CORS preflight)', 'Yes', 'Yes']] },
    { t: 'table', title: 'Status codes worth memorising', head: ['Code', 'Meaning', 'When'], rows: [['200 / 201 / 204', 'OK / Created / No content', 'Success variants'], ['301 / 302 / 304', 'Moved permanently / found (temporary) / not modified', 'Redirects, cache validation'], ['400 / 401 / 403 / 404 / 429', 'Bad request / unauthenticated / forbidden / not found / too many requests', 'Client errors'], ['500 / 502 / 503 / 504', 'Server error / bad gateway / unavailable / gateway timeout', 'Server or proxy trouble']] },
    { t: 'table', title: 'HTTP/1.1 vs HTTP/2 vs HTTP/3', head: ['', 'HTTP/1.1', 'HTTP/2', 'HTTP/3'], rows: [['Transport', 'TCP', 'TCP', '**QUIC (UDP)**'], ['Format', 'Text', 'Binary frames', 'Binary frames'], ['Multiplexing', 'No — 6 parallel connections per host as a workaround', 'Yes — many streams on one connection', 'Yes, with independent streams'], ['Head-of-line blocking', 'At HTTP level', 'Gone at HTTP level, still at TCP level', 'Gone'], ['Handshake', 'TCP + TLS (2–3 RTT)', 'TCP + TLS', '1 RTT (0-RTT resumption), TLS 1.3 built in']] },
    { t: 'quiz', q: 'Which HTTP method is NOT idempotent?', options: ['PUT', 'DELETE', 'POST', 'GET'], answer: 2, why: 'Calling POST /orders twice typically creates two orders. PUT, DELETE and GET leave the server in the same state however many times you repeat them.' },
    { t: 'h3', text: 'HTTP caching: do not send what the browser already has' },
    { t: 'p', text: "`Cache-Control: max-age=60` means: reuse this copy for 60 seconds without asking. After that the browser asks again, but cheaply. The server had labelled the content with an **ETag** (a version tag). The browser sends it back in `If-None-Match`, and if nothing changed the server answers `304 Not Modified` with no body." },
    { t: 'diagram', kind: 'seq', title: 'Revalidation with an ETag', actors: ['Browser', 'Server'], messages: [{ from: 0, to: 1, text: 'GET /price' }, { from: 1, to: 0, text: '200, ETag "v1", body', dashed: true }, { from: 0, to: 1, text: 'GET /price, If-None-Match "v1"' }, { from: 1, to: 0, text: '304 Not Modified, no body', dashed: true }] },
    { t: 'code', lang: 'javascript', title: 'etag-server.mjs', code: `import http from 'node:http';

const body = 'price list v1';
const tag = '"v1"';

const server = http.createServer((req, res) => {
  const headers = { ETag: tag, 'Cache-Control': 'no-cache' };
  if (req.headers['if-none-match'] === tag) {
    res.writeHead(304, headers).end();
  } else {
    res.writeHead(200, headers).end(body);
  }
});

server.listen(0, async () => {
  const url = 'http://127.0.0.1:' + server.address().port + '/price';
  const first = await fetch(url);
  console.log(first.status, await first.text());

  const etag = first.headers.get('etag');
  const second = await fetch(url, { headers: { 'If-None-Match': etag } });
  console.log(second.status, JSON.stringify(await second.text()));
  server.close();
});`, notes: [{ line: 7, text: 'no-cache means: you may store it, but check with me before reusing' }, { line: 9, text: 'Same version: send only headers' }, { line: 21, text: 'The browser does this step for you automatically' }], output: '200 price list v1\n304 ""' },
    { t: 'table', title: 'Cache-Control values', head: ['Value', 'Meaning', 'Typical use'], rows: [['`max-age=31536000, immutable`', 'Keep for a year, never recheck', 'Files with a version in the name'], ['`no-cache`', 'Store, but revalidate before use', 'HTML pages'], ['`no-store`', 'Do not keep a copy at all', 'Bank statements, private data'], ['`private`', 'Only the browser may cache it, not a CDN', 'Personalised responses']] },
    { t: 'h3', text: 'Remembering you: cookies, sessions and tokens' },
    { t: 'diagram', kind: 'seq', title: 'Session cookie login', actors: ['Browser', 'Server'], messages: [{ from: 0, to: 1, text: 'POST /login (name, password)' }, { from: 1, to: 0, text: 'Set-Cookie: sid=abc123', dashed: true }, { from: 0, to: 1, text: 'GET /orders, Cookie: sid=abc123' }, { from: 1, to: 0, text: 'your orders', dashed: true }] },
    { t: 'table', title: 'Ways to stay logged in', head: ['Mechanism', 'Where the data lives', 'Note'], rows: [['**Cookie**', 'Browser; sent back automatically', 'Mark it `HttpOnly`, `Secure`, `SameSite`'], ['**Session**', 'Server; the cookie holds only an id', 'Easy to revoke'], ['**Token** (e.g. JWT)', 'Signed data held by the client', 'No lookup needed; harder to revoke']] },
    { t: 'table', title: 'Other web building blocks', head: ['Term', 'Meaning'], rows: [['**REST**', 'API style: resources as URLs, actions as HTTP methods'], ['**WebSocket**', 'One long-lived two-way connection (chat, live scores); starts as an HTTP upgrade'], ['**CDN**', 'Content delivery network: cached copies on servers near users'], ['**SMTP / IMAP / FTP**', 'Send mail / read mail / transfer files']] },
    { t: 'callout', kind: 'info', title: 'Same-origin policy and CORS', text: "An **origin** is scheme + host + port. A page from one origin may not read responses from another unless that server allows it with CORS (cross-origin resource sharing) headers." },
    { t: 'h', text: 'HTTPS and the TLS handshake' },
    { t: 'p', text: "Plain HTTP is readable and modifiable by anyone on the path (café Wi-Fi, ISP). **TLS** gives three things: **confidentiality** (encryption), **integrity** (tamper detection) and **authentication** (you are really talking to example.com, proven via a certificate). It uses slow-but-clever *asymmetric* crypto only to agree on a key, then fast *symmetric* encryption (AES-GCM / ChaCha20) for the data." },
    { t: 'p', text: "Two kinds of encryption are used. **Symmetric**: one shared key both locks and unlocks; fast, but how do you share the key safely? **Asymmetric**: a pair of keys, a **public** one anyone may see and a **private** one kept secret. The private key can **sign** data and anyone can check the signature with the public key. A **hash** is a short fingerprint of data." },
    { t: 'diagram', kind: 'seq', title: 'TLS 1.3 handshake (1 round trip)', actors: ['Client (browser)', 'Server'], messages: [{ from: 0, to: 1, text: 'ClientHello: TLS 1.3, cipher suites, key share (ECDHE public)' }, { from: 1, to: 0, text: 'ServerHello: chosen cipher, server key share', dashed: true }, { from: 1, to: 0, text: '{Certificate, CertificateVerify, Finished} — already encrypted', dashed: true }, { from: 0, to: 1, text: 'Client verifies cert chain; sends {Finished}' }, { from: 0, to: 1, text: 'Application data (HTTP request), encrypted with session keys' }, { from: 1, to: 0, text: 'Application data (response)', dashed: true }] },
    { t: 'steps', items: [
      { title: 'Key exchange (ECDHE)', text: 'Both sides contribute an ephemeral public value; each combines it with its own private value to derive the **same shared secret** without ever sending it. Ephemeral keys give **forward secrecy**: stealing the server key later cannot decrypt recorded traffic.' },
      { title: 'Certificate check', text: "The server's certificate (X.509) binds its domain to a public key and is signed by a **Certificate Authority**. The browser walks the chain up to a root CA it already trusts, checks the domain name, the expiry date and whether it has been revoked (cancelled early)." },
      { title: 'Proof of possession', text: 'The server signs the handshake transcript with its private key (CertificateVerify), proving it really owns the certificate.' },
      { title: 'Symmetric session keys', text: 'Traffic keys are derived from the shared secret. All further data is AES-GCM/ChaCha20-encrypted with authentication tags.' }] },
      { t: 'hand', text: 'The key exchange trick, with paint. We agree openly on yellow. You secretly add your colour, I add mine, and we swap the mixtures in public. Then each of us adds our own secret colour again. We both end up with the **same** final shade, yet a watcher who saw both mixtures cannot easily recreate it. Real TLS does this with maths instead of paint.' },
    { t: 'callout', kind: 'warn', title: 'TLS 1.2 vs 1.3', text: "TLS 1.2 needs **2 round trips** and still allows weak legacy options (RSA key exchange, no forward secrecy). TLS 1.3 needs **1 RTT** (0-RTT on resumption, with replay risk), removes obsolete ciphers and always uses forward-secret key exchange. Disable SSLv3, TLS 1.0 and 1.1 everywhere." },
    { t: 'table', title: 'Which crypto does what', head: ['Tool', 'Kind', 'Job in HTTPS'], rows: [['ECDHE / RSA', 'Asymmetric', 'Key agreement / signatures (certificate)'], ['AES-GCM, ChaCha20-Poly1305', 'Symmetric (AEAD)', 'Encrypt + authenticate the data stream'], ['SHA-256 / HKDF', 'Hash', 'Transcript hashes, key derivation'], ['Certificate + CA chain', 'PKI', 'Prove identity of the server']] },
    { t: 'h', text: 'The grand finale: what happens when you type a URL?' },
    { t: 'p', text: "The most asked networking question ever. Tie everything together, in order, and mention caching at every step." },
    { t: 'diagram', kind: 'flow', title: 'Typing https://www.example.com/ and pressing Enter', direction: 'col', steps: [{ label: '1. Parse URL & check caches', sub: 'scheme, host, path; force HTTPS if listed; caches', tone: 'violet' }, { label: '2. DNS lookup', sub: 'resolver → root → TLD → authoritative (UDP 53)', tone: 'cyan' }, { label: '3. TCP handshake', sub: 'SYN, SYN+ACK, ACK to port 443 (via ARP + router, NAT)', tone: 'pink' }, { label: '4. TLS handshake', sub: 'key exchange, certificate validation', tone: 'amber' }, { label: '5. HTTP request', sub: 'through CDN / load balancer to an app server', tone: 'green' }, { label: '6. Server work', sub: 'app logic, cache, DB query, build response', tone: 'violet' }, { label: '7. Response & render', sub: 'build page tree and styles, layout, paint; fetch more files', tone: 'cyan' }] },
    { t: 'hand', text: "Refer to the layers in this answer: DNS = application layer, TCP = transport, IP routing = network, ARP/Ethernet = link. It shows the interviewer that you can connect all the pieces." },
    { t: 'p', text: "**HSTS** is a header with which a site tells the browser: only ever use HTTPS with me. The **DOM** is the browser's tree of page elements and the **CSSOM** its tree of style rules. You can watch the first phases yourself with this short Node.js (server-side JavaScript) program; the timings will differ on your machine." },
    { t: 'code', lang: 'javascript', title: 'whats-happening.mjs — watch the phases from Node', code: `import dns from 'node:dns/promises';
import tls from 'node:tls';

const host = 'example.com';

console.time('dns');
const { address } = await dns.lookup(host);
console.timeEnd('dns');

console.time('tcp+tls');
const options = { host: address, port: 443, servername: host };
const socket = tls.connect(options, () => {
  console.timeEnd('tcp+tls');
  console.log('protocol:', socket.getProtocol());
  console.log('cipher  :', socket.getCipher().name);
  console.log('cert CN :', socket.getPeerCertificate().subject.CN);
  socket.write('GET / HTTP/1.1\\r\\nHost: ' + host +
    '\\r\\nConnection: close\\r\\n\\r\\n');
});
socket.once('data', (d) => {
  console.log(d.toString().split('\\r\\n')[0]);
  socket.end();
});`, notes: [{ line: 7, text: 'Phase 1: DNS lookup returns an IP' }, { line: 11, text: 'servername sets SNI so the right certificate is picked on shared IPs' }, { line: 14, text: 'After the handshake, which version and cipher won?' }, { line: 17, text: 'Hand-written HTTP over the encrypted socket' }], output: 'dns: 12ms\ntcp+tls: 58ms\nprotocol: TLSv1.3\ncipher  : TLS_AES_256_GCM_SHA384\ncert CN : example.com\nHTTP/1.1 200 OK' },
    { t: 'h', text: 'When a page does not load' },
    { t: 'table', title: 'Symptom, likely cause, command', head: ['You see', 'Likely cause', 'Try'], rows: [['"Could not resolve host"', 'DNS name wrong or resolver down', '`dig example.com +short` or `nslookup example.com`'], ['Certificate warning', 'Expired certificate, wrong name, or wrong clock on your device', '`curl -v https://example.com` and read the certificate lines'], ['401', 'Not logged in or token expired', 'Check the `Authorization` header or cookie'], ['403', 'Logged in, but not allowed', 'Check permissions'], ['502 or 504', 'The proxy could not get a good or timely answer from the app', 'Check whether the app server is running and how long it takes'], ['CORS error in the browser console, but `curl` works', 'The server did not allow this origin', 'Fix the CORS headers on the **server**']] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Run `curl -sI https://example.com` (headers only), then `dig example.com +short` (or `nslookup example.com`). A correct result: a status line with `200`, a `content-type` of `text/html`, and one or more IP addresses from the DNS command. Add `-v` to curl and find the line that names the TLS version." },
    { t: 'qa', title: 'Interview round: application layer', items: [
      { q: 'What happens when you type a URL in the browser and press Enter?', a: 'Browser parses the URL and checks caches and its HSTS list; DNS resolves the hostname to an IP (browser, OS, resolver caches, then root/TLD/authoritative); a TCP (or QUIC) connection is established; for HTTPS a TLS handshake negotiates keys and validates the certificate; the browser sends the HTTP request, possibly through CDN/load balancer; the server processes it (cache/DB) and responds; the browser parses HTML, builds DOM and CSSOM, fetches sub-resources and renders.' },
      { q: 'What is the difference between HTTP and HTTPS?', a: 'HTTPS is HTTP carried over TLS: traffic is encrypted, integrity-protected and the server is authenticated via a certificate. Port 443 instead of 80.' },
      { q: 'Why does TLS use both asymmetric and symmetric encryption?', a: 'Asymmetric crypto solves key exchange and authentication but is slow; symmetric crypto is fast for bulk data. TLS uses the first to agree on keys and the second for the actual traffic.' },
      { q: 'What is a CNAME and can it be at the root domain?', a: 'An alias from one name to another canonical name. It cannot coexist with other records, so it is not allowed at the zone apex (example.com); providers offer ALIAS/ANAME flattening instead.' },
      { q: 'GET vs POST?', a: 'GET is for safe, idempotent, cacheable reads with parameters in the URL. POST sends data in the body, is not idempotent and is not cached by default. Never put secrets in a GET URL — they end up in logs and history.' },
      { q: 'What is CORS?', a: 'A browser rule that stops a page from reading responses of a different origin unless the server opts in via headers like Access-Control-Allow-Origin. Non-simple requests trigger an OPTIONS preflight. It is enforced by the browser, not the server.' } ] },
    { t: 'keypoints', items: ['DNS: hierarchical, cached by TTL; A/AAAA/CNAME/MX/NS/TXT; UDP 53.', 'HTTP is stateless request/response; know methods, idempotency, status classes; HTTP/3 = QUIC over UDP.', 'TLS 1.3: one round trip, ECDHE key exchange, certificate chain validation, AEAD symmetric encryption.', 'URL journey: cache → DNS → TCP → TLS → HTTP → server → render, with caching at every stage.', 'Cookies, tokens and sessions exist because HTTP is stateless.'] },
  ],
},
{
  id: 'tables-sql-joins', title: 'DBMS Basics: Tables, SQL, Joins & ER Models', minutes: 24, part: 'Part 3 · DBMS',
  summary: 'What a database management system does, the SQL you are asked to write in interviews, every join type, and ER modelling.',
  blocks: [
    { t: 'h', text: 'Why use a DBMS instead of files?' },
    { t: 'p', text: "Store marks in a plain text file and soon you have duplicate data, half-finished updates after a crash, two people overwriting each other and no way to say 'only admins may see this'. A **database management system** (DBMS) such as PostgreSQL or MySQL gives you structured storage, a query language, safe sharing between many users, crash recovery, security and integrity rules." },
    { t: 'analogy', title: 'In real life', text: "A notebook of marks that anyone can scribble in, versus the college records office. At the office there is one official register, a clerk checks every entry, two people cannot change the same line at once, and not everyone may look. The office is the DBMS." },
    { t: 'h3', text: 'Three levels of a database' },
    { t: 'p', text: "Textbooks describe a database in three layers, so that a change in one does not force changes in the others. This is a very common first interview question in DBMS." },
    { t: 'diagram', kind: 'layers', title: 'Three-schema architecture', layers: [{ label: 'External level (views)', sub: 'what one kind of user sees: a student sees only their own marks', tone: 'violet' }, { label: 'Conceptual (logical) level', sub: 'all tables, columns, relationships and rules', tone: 'cyan' }, { label: 'Internal (physical) level', sub: 'files, pages and indexes on disk', tone: 'amber' }] },
    { t: 'table', title: 'Data independence', head: ['Kind', 'You can change', 'Without changing'], rows: [['**Physical**', 'Indexes, file layout, disks', 'Tables or queries'], ['**Logical** (harder)', 'Tables, for example adding a column or splitting one', 'What applications see, often by using views']] },
    { t: 'h', text: 'The relational model' },
    { t: 'p', text: "A **relational** database stores data in **tables**. Each **row** is one record, each **column** is one fact with a fixed **type** (number, text, date). The list of tables, columns and rules is the **schema**. A **primary key** is the column that identifies each row; the next lecture studies keys properly. **SQL** (Structured Query Language) is how you talk to the database." },
    { t: 'table', title: 'employees', head: ['id', 'name', 'salary', 'dept_id'], rows: [['1', 'Asha', '90000', '1'], ['2', 'Ravi', '70000', '1'], ['3', 'Meera', '60000', '2'], ['4', 'John', '50000', 'NULL']] },
    { t: 'table', title: 'departments', head: ['id', 'name'], rows: [['1', 'Engineering'], ['2', 'Sales'], ['3', 'Legal']] },
    { t: 'p', text: "`NULL` means *unknown or missing*. It is not zero and not empty text. `dept_id` in employees refers to `id` in departments: John has no department, and Legal has no employees. Keep both facts in mind for joins." },
    { t: 'table', title: 'SQL command families', head: ['Family', 'Commands', 'What they change'], rows: [['**DDL** (definition)', '`CREATE`, `ALTER`, `DROP`, `TRUNCATE`', 'Structure of tables'], ['**DML** (manipulation)', '`SELECT`, `INSERT`, `UPDATE`, `DELETE`', 'Rows (some books call SELECT "DQL")'], ['**DCL** (control)', '`GRANT`, `REVOKE`', 'Who is allowed to do what'], ['**TCL** (transactions)', '`COMMIT`, `ROLLBACK`, `SAVEPOINT`', 'Whether changes are kept']] },
    { t: 'h3', text: 'Build the sample tables yourself' },
    { t: 'p', text: "Every query in this lecture runs on these two tables. Paste the script into any SQL playground or the `sqlite3` command line. The **constraints** (the words after each type) are rules the database enforces for you." },
    { t: 'code', lang: 'sql', title: 'setup.sql', code: `CREATE TABLE departments (
  id   INTEGER PRIMARY KEY,
  name TEXT NOT NULL UNIQUE
);
CREATE TABLE employees (
  id      INTEGER PRIMARY KEY,
  name    TEXT NOT NULL,
  salary  INTEGER CHECK (salary > 0),
  dept_id INTEGER REFERENCES departments(id)
);

INSERT INTO departments VALUES (1,'Engineering'), (2,'Sales'), (3,'Legal');
INSERT INTO employees VALUES
  (1,'Asha', 90000,1), (2,'Ravi',70000,1),
  (3,'Meera',60000,2), (4,'John',50000,NULL);

UPDATE employees SET name = 'John' WHERE id = 4;       -- change rows
DELETE FROM employees WHERE id = 99;                    -- remove rows

SELECT COUNT(*), COUNT(dept_id), SUM(salary) FROM employees;`, notes: [{ line: 3, text: 'NOT NULL: required. UNIQUE: no repeats' }, { line: 8, text: 'CHECK rejects values that break the rule' }, { line: 9, text: 'Foreign key. SQLite enforces it only after PRAGMA foreign_keys = ON' }, { line: 17, text: 'Without WHERE, UPDATE and DELETE hit every row' }], output: '4|3|270000' },
    { t: 'table', title: 'Filtering words you will use daily', head: ['Clause', 'Example', 'Meaning'], rows: [['`IN`', '`dept_id IN (1, 2)`', 'Any value in the list'], ['`BETWEEN`', '`salary BETWEEN 60000 AND 70000`', 'A range, both ends included'], ['`LIKE`', "`name LIKE 'A%'`", '`%` any run of characters, `_` exactly one'], ['`DISTINCT`', '`SELECT DISTINCT dept_id`', 'Remove repeated result rows'], ['`LIMIT`', '`ORDER BY salary DESC LIMIT 3`', 'Only the first few (SQL Server uses `TOP`)']] },
    { t: 'h', text: 'Reading data: SELECT' },
    { t: 'code', lang: 'sql', title: 'queries.sql', code: `SELECT name, salary
FROM employees
WHERE salary > 55000
ORDER BY salary DESC;
-- Asha 90000, Ravi 70000, Meera 60000

SELECT dept_id, COUNT(*) AS people, AVG(salary) AS average
FROM employees
WHERE dept_id IS NOT NULL
GROUP BY dept_id
HAVING COUNT(*) >= 2;
-- dept_id 1, people 2, average 80000`, notes: [{ line: 3, text: 'WHERE filters individual rows' }, { line: 4, text: 'DESC = highest first' }, { line: 9, text: 'NULL is tested with IS NULL, never with =' }, { line: 10, text: 'One output row per department' }, { line: 11, text: 'HAVING filters whole groups' }] },
    { t: 'diagram', kind: 'flow', title: 'Logical order in which a query is evaluated', direction: 'col', caption: 'This is why WHERE cannot use COUNT(*): groups do not exist yet.', steps: [{ label: 'FROM / JOIN', sub: 'gather rows', tone: 'violet' }, { label: 'WHERE', sub: 'filter rows', tone: 'cyan' }, { label: 'GROUP BY', sub: 'make groups', tone: 'green' }, { label: 'HAVING', sub: 'filter groups', tone: 'amber' }, { label: 'SELECT', sub: 'pick and compute columns', tone: 'pink' }, { label: 'ORDER BY / LIMIT', sub: 'sort and cut', tone: 'gray' }] },
      { t: 'hand', text: 'You **write** `SELECT` first, but the database **reads** it almost last. It collects the rows, throws some away, bundles them into groups, and only then decides what to show you. When an error says a column or alias is unknown, walk down this list and check whether it exists yet.' },
    { t: 'callout', kind: 'mistake', title: 'The NULL trap', text: "`WHERE dept_id = NULL` returns **no rows at all**, because comparing with unknown gives unknown. Use `IS NULL`. Also, `COUNT(*)` counts rows (4 here) while `COUNT(dept_id)` skips NULLs (3 here)." },
      { t: 'quiz', q: 'An `employees` table has `dept_id` values 1, 1, 2 and NULL. How many rows does `SELECT * FROM employees WHERE dept_id <> 1` return?', options: ['1', '2', '0', '3'], answer: 0, why: 'Only the row with dept_id 2. For the NULL row, "NULL <> 1" is unknown rather than true, so WHERE leaves it out.' },
    { t: 'h', text: 'Joins: combining tables' },
    { t: 'p', text: "A **join** puts rows from two tables side by side when a condition matches, usually foreign column = primary key. The difference between join types is only what happens to rows that find **no partner**." },
      { t: 'hand', text: 'Picture two guest lists. An inner join prints only the people found on **both**. A left join prints **everyone on the first list**, leaving the other columns blank if there is no match. "Left" simply means the table written before the word `JOIN`.' },
    { t: 'code', lang: 'sql', title: 'joins.sql', code: `SELECT e.name, d.name
FROM employees e
JOIN departments d ON d.id = e.dept_id;
-- Asha, Ravi, Meera (3 rows)

SELECT e.name, d.name
FROM employees e
LEFT JOIN departments d ON d.id = e.dept_id;
-- the 3 above + (John, NULL)

SELECT e.name, d.name
FROM employees e
FULL OUTER JOIN departments d ON d.id = e.dept_id;
-- the 4 above + (NULL, Legal)

SELECT e.name AS employee, m.name AS manager
FROM employees e
LEFT JOIN employees m ON m.id = e.manager_id;
-- self join: assumes employees also has a manager_id column`, notes: [{ line: 3, text: 'Plain JOIN means INNER JOIN: matches only' }, { line: 8, text: 'Keep every left row, fill gaps with NULL' }, { line: 13, text: 'Keep unmatched rows from both sides (MySQL lacks this)' }, { line: 18, text: 'Same table twice, under two short names (aliases)' }] },
    { t: 'table', title: 'Join cheat-sheet', head: ['Join', 'Keeps', 'Rows here'], rows: [['INNER', 'Matching pairs only', '3'], ['LEFT', 'All employees', '4'], ['RIGHT', 'All departments', '4'], ['FULL OUTER', 'Everything from both', '5'], ['CROSS', 'Every employee with every department', '4 × 3 = 12']] },
    { t: 'h', text: 'Subqueries and window functions' },
    { t: 'p', text: "A **subquery** is a query inside another. A **window function** computes across related rows without collapsing them into one. The second highest salary question uses either." },
    { t: 'code', lang: 'sql', title: 'second_highest.sql', code: `SELECT MAX(salary)
FROM employees
WHERE salary < (SELECT MAX(salary) FROM employees);
-- 70000

SELECT name, salary
FROM (
  SELECT name, salary,
         DENSE_RANK() OVER (ORDER BY salary DESC) AS pos
  FROM employees
) ranked
WHERE pos = 2;
-- Ravi 70000`, notes: [{ line: 3, text: 'Inner query runs: highest is 90000' }, { line: 9, text: 'Rank rows; equal salaries share a rank, no gaps' }, { line: 12, text: 'Change 2 to N for the Nth highest' }] },
    { t: 'h3', text: 'Four queries interviewers love' },
    { t: 'p', text: "A **correlated subquery** refers to the row of the outer query, so logically it is worked out again for each row. A **CTE** (`WITH name AS (...)`) gives a subquery a name so the main query reads top to bottom." },
    { t: 'code', lang: 'sql', title: 'classics.sql', code: `CREATE TABLE emp (name TEXT, dept TEXT, salary INTEGER);
INSERT INTO emp VALUES ('Asha','Eng',90000), ('Ravi','Eng',70000),
  ('Kiran','Eng',90000), ('Meera','Sales',60000), ('Dev','Sales',40000);

-- 1. earns more than the average of their own department
SELECT name FROM emp e
WHERE salary > (SELECT AVG(salary) FROM emp WHERE dept = e.dept);

-- 2. top earner(s) in each department
WITH ranked AS (
  SELECT dept, name,
         RANK() OVER (PARTITION BY dept ORDER BY salary DESC) AS pos
  FROM emp
)
SELECT dept, name FROM ranked WHERE pos = 1 ORDER BY dept, name;

-- 3. salaries that appear more than once
SELECT salary, COUNT(*) FROM emp GROUP BY salary HAVING COUNT(*) > 1;

-- 4. the three ranking functions side by side
SELECT name, salary,
       ROW_NUMBER() OVER (ORDER BY salary DESC, name),
       RANK()       OVER (ORDER BY salary DESC),
       DENSE_RANK() OVER (ORDER BY salary DESC)
FROM emp ORDER BY salary DESC, name;`, notes: [{ line: 7, text: 'e.dept comes from the outer row: that is the correlation' }, { line: 12, text: 'PARTITION BY restarts the ranking for each department' }, { line: 18, text: 'The standard way to find duplicates' }], output: 'Asha\nKiran\nMeera\nEng|Asha\nEng|Kiran\nSales|Meera\n90000|2\nAsha|90000|1|1|1\nKiran|90000|2|1|1\nRavi|70000|3|3|2\nMeera|60000|4|4|3\nDev|40000|5|5|4' },
    { t: 'table', title: 'Ranking a tie', head: ['Function', 'Equal values get', 'Next number'], rows: [['`ROW_NUMBER`', 'Different numbers', 'Continues: 1, 2, 3'], ['`RANK`', 'The same number', 'Skips: 1, 1, 3'], ['`DENSE_RANK`', 'The same number', 'No gap: 1, 1, 2']] },
    { t: 'table', title: 'DELETE vs TRUNCATE vs DROP', head: ['', 'DELETE', 'TRUNCATE', 'DROP'], rows: [['Removes', 'Chosen rows (`WHERE`)', 'All rows', 'Rows and the table itself'], ['Speed on big tables', 'Slower, row by row', 'Very fast', 'Very fast'], ['Family', 'DML', 'DDL', 'DDL'], ['Undo', 'Rollback before commit', 'Depends on the database (Postgres yes, MySQL no)', 'Same as TRUNCATE']] },
    { t: 'table', title: 'Other objects interviewers mention', head: ['Object', 'What it is'], rows: [['**View**', 'A saved query that behaves like a virtual table'], ['**Materialized view**', 'A view whose result is stored and must be refreshed'], ['**Stored procedure**', 'Code saved inside the database and called by name'], ['**Trigger**', 'Code that runs automatically on insert, update or delete']] },
    { t: 'h', text: 'ER modelling: design before tables' },
    { t: 'p', text: "An **entity-relationship (ER) model** is a sketch of your data. An **entity** is a thing (Student), an **attribute** is a fact about it (name), and a **relationship** connects entities (Student *enrols in* Course). **Cardinality** says how many can be connected: one-to-one, one-to-many or many-to-many." },
    { t: 'diagram', kind: 'graph', title: 'ER sketch for a college', caption: 'N and M mean "many". A weak entity (not shown) is one that cannot be identified without its owner, such as a room inside a building.', nodes: [{ id: 'd', label: 'Department', x: 15, y: 15, tone: 'violet' }, { id: 's', label: 'Student', x: 15, y: 80, tone: 'cyan' }, { id: 'c', label: 'Course', x: 85, y: 80, tone: 'amber' }], edges: [{ from: 'd', to: 's', label: '1 : N has' }, { from: 's', to: 'c', label: 'M : N enrols' }, { from: 'd', to: 'c', label: '1 : N offers' }] },
    { t: 'steps', items: [
      { title: 'Each entity becomes a table', text: 'Attributes become columns; choose a primary key.' },
      { title: 'One-to-many becomes a foreign column', text: 'Put the department id on each student and each course (the "many" side).' },
      { title: 'Many-to-many becomes its own table', text: 'An `enrollments` table holds one row per (student, course) pair, plus facts about the pairing such as grade.' }] },
    { t: 'hand', text: "When you are asked to design a schema, say the nouns out loud first. Nouns usually become tables, and verbs between them become relationships." },
    { t: 'quiz', q: 'Which query lists departments that have no employees?', options: ['SELECT d.name FROM departments d JOIN employees e ON e.dept_id = d.id WHERE e.id IS NULL', 'SELECT d.name FROM departments d LEFT JOIN employees e ON e.dept_id = d.id WHERE e.id IS NULL', 'SELECT d.name FROM departments d CROSS JOIN employees e', 'SELECT name FROM departments WHERE id = NULL'], answer: 1, why: 'LEFT JOIN keeps every department; those with no match have NULL in the employee columns. An inner join would have dropped them already.' },
    { t: 'h', text: 'Common mistakes' },
    { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [['Far too many rows after a join', 'Missing or incomplete `ON` condition', 'Join on the full key; check the row count'], ['A `LEFT JOIN` behaves like an inner join', '`WHERE` filters a right-table column and removes the NULL rows', 'Move that condition into `ON`'], ['"Column must appear in GROUP BY"', 'Selecting a column that has many values per group', 'Group by it, or wrap it in an aggregate'], ['`NOT IN (subquery)` returns nothing', 'The subquery produced a NULL', 'Use `NOT EXISTS`, or exclude NULLs'], ['Every row changed or deleted', '`WHERE` was forgotten', 'Run it as a `SELECT` first, and use a transaction']] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Using `setup.sql`, list **every** department with its number of employees, including empty ones. Hint: `LEFT JOIN` from departments, `GROUP BY` the department, and count `e.id`. A correct result is Engineering 2, Sales 1, Legal **0**. If Legal shows 1, you wrote `COUNT(*)`, which counts the row full of NULLs." },
    { t: 'qa', title: 'Interview round: SQL basics', items: [
      { q: 'WHERE vs HAVING?', a: 'WHERE filters rows before grouping and cannot use aggregate functions. HAVING filters groups after GROUP BY and can.' },
      { q: 'UNION vs UNION ALL?', a: 'Both stack the results of two queries with matching columns. UNION removes duplicate rows, which costs extra work; UNION ALL keeps everything and is faster.' },
      { q: 'What does an aggregate function do?', a: 'It turns many rows into one value: COUNT, SUM, AVG, MIN and MAX. All except COUNT(*) ignore NULLs.' },
      { q: 'What is an N+1 query problem?', a: 'Code runs one query for a list and then one more query per item. Replace it with a join or a single query using IN.' } ] },
    { t: 'keypoints', items: ['A DBMS adds queries, concurrency, recovery, security and integrity on top of storage.', 'WHERE filters rows, GROUP BY groups, HAVING filters groups.', 'NULL means unknown; test it with IS NULL.', 'INNER keeps matches; LEFT, RIGHT and FULL also keep unmatched rows.', 'ER model first, then tables; many-to-many needs its own table.'] },
  ],
},
{
  id: 'keys-normalization', title: 'Keys, Relationships & Normalization', minutes: 25, part: 'Part 3 · DBMS',
  summary: 'Super/candidate/primary/foreign keys, functional dependencies, and 1NF to BCNF with a messy table fixed step by step.',
  blocks: [
    { t: 'h', text: 'From tables to good tables' },
    { t: 'p', text: "The previous lecture showed what tables and joins are. Now we *design* them well. An **attribute** is a column, and a **tuple** is a row; textbooks use both pairs of words." },
    { t: 'analogy', title: 'In real life', text: "A phone contact list. If you write a friend's address in every note about them, one house move means hunting down every note. Write the address once in the contact card and let the notes just name the friend. That is normalization, and the name you use to point at the card is the foreign key." },
    { t: 'h', text: 'Keys: how rows are identified' },
    { t: 'table', title: 'The key family, using Student(RollNo, Email, Aadhaar, Name, Phone)', head: ['Key', 'Definition', 'Example'], rows: [['**Super key**', 'Any set of columns that uniquely identifies a row (may contain extras)', '{RollNo}, {RollNo, Name}'], ['**Candidate key**', 'A *minimal* super key: drop any column and uniqueness is lost', '{RollNo}, {Email}, {Aadhaar}'], ['**Primary key**', 'The candidate key you choose; unique and never NULL', '{RollNo}'], ['**Alternate key**', 'Candidate keys not chosen as primary', '{Email}, {Aadhaar}'], ['**Composite key**', 'Key made of 2 or more columns', '{StudentID, CourseID} in Enrollment'], ['**Foreign key**', 'Column(s) pointing to a key in another table; the database rejects values that do not exist there (**referential integrity**)', 'Enrollment.StudentID → Student.RollNo'], ['**Surrogate key**', 'Meaningless generated id (auto-number or UUID)', '`id BIGINT`']] },
    { t: 'diagram', kind: 'tree', title: 'Keys nest inside each other', root: { label: 'Super keys', sub: 'all uniquely identifying sets', children: [{ label: 'Candidate keys', sub: 'minimal super keys', children: [{ label: 'Primary key', sub: 'the chosen one' }, { label: 'Alternate keys', sub: 'the rest' }] }, { label: 'Non-minimal super keys', sub: 'RollNo + Name…' }] } },
    { t: 'callout', kind: 'tip', title: 'Natural vs surrogate keys', text: "Email, Aadhaar or phone as a primary key feels natural until someone changes their email — now every foreign key must change. Most apps use a stable surrogate `id` as primary key and keep email as a `UNIQUE` column. (Sensitive numbers such as Aadhaar should not sit in plain text anyway.)" },
    { t: 'code', lang: 'sql', title: 'schema.sql — keys in real DDL', code: `CREATE TABLE students (
  id         BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  email      TEXT NOT NULL UNIQUE,
  name       TEXT NOT NULL
);

CREATE TABLE courses (
  id    BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  title TEXT NOT NULL
);

CREATE TABLE enrollments (          -- many-to-many bridge table
  student_id BIGINT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  course_id  BIGINT NOT NULL REFERENCES courses(id),
  grade      CHAR(2),
  PRIMARY KEY (student_id, course_id)   -- composite key
);`, notes: [{ line: 2, text: 'Surrogate primary key' }, { line: 3, text: 'Alternate (candidate) key enforced with UNIQUE' }, { line: 13, text: 'Foreign key; CASCADE removes enrollments when student is deleted' }, { line: 16, text: 'The pair is unique: a student can enrol in a course only once' }] },
    { t: 'h', text: 'Relationships' },
    { t: 'cards', items: [{ title: 'One-to-one', text: 'User to Profile. FK with UNIQUE on either side.' }, { title: 'One-to-many', text: 'Department → Employees. FK on the "many" side.' }, { title: 'Many-to-many', text: 'Students to Courses. Needs a junction table holding both FKs.' }] },
    { t: 'h', text: 'Why normalise? The anomalies' },
    { t: 'p', text: "**Normalization** means organising columns into tables so each fact is stored once. An **anomaly** is trouble caused by storing it many times. Consider one flat table where everything about orders is crammed together:" },
    { t: 'table', title: 'Orders_flat (key = OrderID + ProductID), customer side', head: ['OrderID', 'CustomerID', 'CustomerName', 'City'], rows: [['101', 'C1', 'Asha', 'Pune'], ['101', 'C1', 'Asha', 'Pune'], ['102', 'C2', 'Ravi', 'Delhi'], ['103', 'C1', 'Asha', 'Pune']] },
    { t: 'table', title: 'The same four rows, product side', head: ['OrderID', 'ProductID', 'ProductName', 'Qty'], rows: [['101', 'P1', 'Keyboard', '1'], ['101', 'P2', 'Mouse', '2'], ['102', 'P1', 'Keyboard', '1'], ['103', 'P3', 'Monitor', '1']] },
    { t: 'list', items: ["**Update anomaly**: Asha moves to Mumbai — you must edit three rows; miss one and the data contradicts itself.", "**Insert anomaly**: you cannot add a new product until someone orders it (OrderID is part of the key).", "**Delete anomaly**: delete order 102 and you also lose the only record that Ravi from Delhi is a customer."] },
    { t: 'h', text: 'Functional dependencies: the engine of normalization' },
    { t: 'p', text: "`A → B` means: if two rows agree on A, they must agree on B. Here `CustomerID → CustomerName, CustomerCity` and `ProductID → ProductName`. The left side is called the **determinant**. A **prime attribute** is one that belongs to some candidate key. A **partial dependency** is a non-key attribute depending on *part* of a composite key. A **transitive dependency** is a non-key attribute depending on another non-key attribute (`A → B → C`)." },
      { t: 'hand', text: 'Read `A → B` as "**tell me A and I can tell you B**". Tell me the product ID and I know the product name. The other way round is not promised: two products could share a name. The arrow is a rule about the real world, so you cannot prove it just by looking at a few rows.' },
    { t: 'table', title: "Armstrong's axioms: the rules behind every derivation", head: ['Rule', 'Says', 'Example'], rows: [['**Reflexivity**', 'A set determines its own parts', '{RollNo, Name} → Name'], ['**Augmentation**', 'Add the same column to both sides', 'If A → B then AC → BC'], ['**Transitivity**', 'Chain two rules', 'If A → B and B → C then A → C'], ['Union (derived)', 'Join right sides', 'A → B and A → C give A → BC'], ['Decomposition (derived)', 'Split a right side', 'A → BC gives A → B and A → C']] },
    { t: 'h3', text: 'Finding candidate keys with attribute closure' },
    { t: 'p', text: "The **closure** of a set of columns, written X+, is everything you can derive from X using the dependencies. If X+ contains every column, X is a super key. Take R(A, B, C, D, E) with `A → B`, `B → C` and `CD → E`." },
      { t: 'hand', text: 'Closure is a collecting game. Start with the columns in your hand. Look for any rule whose left side you already hold, and pick up its right side. Keep going until nothing new turns up. If you end up holding every column, your starting hand was enough to identify a row.' },
    { t: 'table', title: 'Computing (AD)+', head: ['Use', 'Closure so far'], rows: [['Start', 'A, D'], ['A → B', 'A, B, D'], ['B → C', 'A, B, C, D'], ['CD → E', 'A, B, C, D, E (everything)']] },
    { t: 'p', text: "So AD is a super key. A+ is only {A, B, C} and D+ only {D}, so neither part works alone: **AD is a candidate key**. A and D never appear on a right-hand side, so every key must contain them." },
    { t: 'code', lang: 'python', title: 'closure.py', code: `rules = [("A", "B"), ("B", "C"), ("CD", "E")]

def closure(start):
    have = set(start)
    changed = True
    while changed:
        changed = False
        for left, right in rules:
            if set(left) <= have and not set(right) <= have:
                have |= set(right)
                changed = True
    return "".join(sorted(have))

for columns in ["A", "D", "AD"]:
    print(columns + "+ =", closure(columns))`, notes: [{ line: 9, text: 'Use a rule only when we already hold its whole left side' }, { line: 11, text: 'Go round again: a new column may unlock another rule' }], output: 'A+ = ABC\nD+ = D\nAD+ = ABCDE' },
    { t: 'diagram', kind: 'flow', title: 'Normalization ladder', direction: 'row', steps: [{ label: '1NF', sub: 'atomic values, no repeating groups', tone: 'cyan' }, { label: '2NF', sub: 'no partial dependency', tone: 'green' }, { label: '3NF', sub: 'no transitive dependency', tone: 'amber' }, { label: 'BCNF', sub: 'every determinant is a candidate key', tone: 'pink' }], edges: ['remove partial deps', 'remove transitive deps', 'fix odd determinants'] },
    { t: 'steps', items: [
      { title: '1NF — atomic cells', text: "Each cell holds one value; no lists like `phones = '9876, 9123'` and no repeating columns (`phone1, phone2`). Split into rows or a child table. Every row must be uniquely identifiable." },
      { title: '2NF — no partial dependency', text: "Applies to composite keys. In Orders_flat, `CustomerName` depends only on OrderID (via customer) and `ProductName` only on ProductID — parts of the key. Move product facts to `Products(ProductID, ProductName)`, order facts to `Orders(OrderID, CustomerID, …)`, leave `OrderItems(OrderID, ProductID, Qty)`." },
      { title: '3NF — no transitive dependency', text: "In `Orders(OrderID, CustomerID, CustomerName, CustomerCity)` we have OrderID → CustomerID → CustomerName. Move customer facts to `Customers(CustomerID, Name, City)`. Rule of thumb: every non-key attribute depends on **the key, the whole key, and nothing but the key**." },
      { title: 'BCNF — stricter 3NF', text: "For every dependency X → Y, X must be a super key. Differs from 3NF only in rare cases where a non-key attribute determines part of a candidate key, e.g. Teaching(Student, Course, Teacher) when each teacher teaches exactly one course (Teacher → Course): decompose to (Teacher, Course) and (Student, Teacher)." }] },
    { t: 'table', title: '1NF fix: one value per cell', head: ['Before', 'After'], rows: [['`(Asha, "9876, 9123")` in one row', '`(Asha, 9876)` and `(Asha, 9123)` in a phones table']] },
      { t: 'quiz', q: 'A table is `Employee(EmpID, Name, DeptID, DeptName)` with EmpID as the key, and DeptID decides DeptName. Which normal form does it break first?', options: ['1NF', '2NF', '3NF', 'It breaks none'], answer: 2, why: 'EmpID → DeptID → DeptName is a transitive dependency: a non-key column depends on another non-key column. 2NF is fine because the key is a single column.' },
    { t: 'diagram', kind: 'graph', title: 'Result: Orders_flat decomposed to 3NF', nodes: [{ id: 'c', label: 'Customers (CustomerID PK, Name, City)', x: 18, y: 15, tone: 'cyan' }, { id: 'o', label: 'Orders (OrderID PK, CustomerID FK)', x: 50, y: 50, tone: 'violet' }, { id: 'i', label: 'OrderItems (OrderID, ProductID, Qty)', x: 80, y: 85, tone: 'amber' }, { id: 'p', label: 'Products (ProductID PK, Name)', x: 22, y: 85, tone: 'green' }], edges: [{ from: 'o', to: 'c', label: 'customer', directed: true }, { from: 'i', to: 'o', label: 'order', directed: true }, { from: 'i', to: 'p', label: 'product', directed: true }] },
    { t: 'p', text: "Splitting must be **lossless**: joining the pieces must give back exactly the original rows, no more and no fewer. For a split into two tables, this holds when the shared columns are a key of at least one of them. It is also nice if the split is **dependency preserving**, so each rule can be checked inside one table. Higher forms (4NF, 5NF) deal with multi-valued facts and are rarely asked." },
    { t: 'p', text: "A bad split can invent rows. Below, a table of who teaches what in which room is cut on `teacher`, which is a key of neither piece." },
    { t: 'code', lang: 'sql', title: 'lossy_split.sql', code: `CREATE TABLE teaching (course TEXT, teacher TEXT, room TEXT);
INSERT INTO teaching VALUES ('DBMS','Rao','R1'), ('OS','Rao','R2');

CREATE TABLE who   AS SELECT course, teacher FROM teaching;
CREATE TABLE place AS SELECT teacher, room   FROM teaching;

SELECT course, teacher, room
FROM who JOIN place USING (teacher)
ORDER BY course, room;`, notes: [{ line: 4, text: 'Split one: which teacher takes which course' }, { line: 5, text: 'Split two: which rooms a teacher uses' }, { line: 8, text: 'Joining pairs every course with every room of that teacher' }], output: 'DBMS|Rao|R1\nDBMS|Rao|R2\nOS|Rao|R1\nOS|Rao|R2' },
    { t: 'p', text: "Two rows went in and four came out. You lost the knowledge of which room each course uses, which is why this is called a **lossy** split even though there are more rows." },
    { t: 'quiz', q: 'A table has key {StudentID, CourseID} and a column CourseName that depends only on CourseID. Which normal form is violated?', options: ['1NF', '2NF', '3NF', 'BCNF only'], answer: 1, why: 'CourseName depends on part of the composite key (CourseID): a partial dependency, which violates 2NF.' },
    { t: 'h3', text: 'One step further: 4NF' },
    { t: 'p', text: "Suppose a student has several skills and several languages, and the two have nothing to do with each other. One table `(Student, Skill, Language)` must then store every combination: 3 skills and 2 languages need 6 rows. This is a **multi-valued dependency**. **4NF** splits it into `(Student, Skill)` and `(Student, Language)`, needing 3 + 2 = 5 rows with no forced combinations." },
    { t: 'table', title: 'Normal forms on one page', head: ['Form', 'Problem it removes', 'Test to apply'], rows: [['1NF', 'Lists or repeating columns', 'Is every cell a single value?'], ['2NF', 'Partial dependency', 'Does a non-prime column depend on part of a candidate key?'], ['3NF', 'Transitive dependency', 'For each X → A: is X a super key, or A prime?'], ['BCNF', 'Remaining odd determinants', 'For each X → Y: is X a super key?'], ['4NF', 'Independent multi-valued facts', 'Are two unrelated lists crossed in one table?']] },
    { t: 'callout', kind: 'warn', title: 'Normalization is not a religion', text: "More tables means more JOINs. Read-heavy analytics, reporting and some NoSQL designs **denormalise on purpose**: duplicate a column, keep a pre-computed total. Do it deliberately, after measuring, and own the job of keeping copies in sync." },
    { t: 'hand', text: "Interview shortcut: 1NF = atomic values, 2NF = depends on the whole key, 3NF = depends on nothing but the key, BCNF = every determinant is a key. 'Key, whole key, nothing but the key — so help me Codd.'" },
    { t: 'h', text: 'Common mistakes' },
    { t: 'table', title: 'Design smell and the fix', head: ['Smell', 'Why it hurts', 'Fix'], rows: [['`tags = "a,b,c"` in one cell', 'Cannot search, join or constrain single values', 'A child table with one row per tag'], ['`item1`, `item2`, `item3` columns', 'Fixed limit, awkward queries', 'One row per item'], ['No foreign key "for speed"', 'Orphan rows pile up', 'Declare it, and index the column'], ['Copying the price from Products into queries of old orders', 'Old bills change when the price changes', 'Store the price **at the time of sale** on the order item; it is a different fact'], ['Guessing dependencies from sample data', 'Today\'s rows may not show a future duplicate', 'Ask what the business rule is']] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Normalise `Enrolment(StudentID, CourseID, StudentName, CourseName, TeacherID, TeacherName, Grade)`, where each course has one teacher. A correct 3NF result is: `Students(StudentID, StudentName)`, `Teachers(TeacherID, TeacherName)`, `Courses(CourseID, CourseName, TeacherID)` and `Enrolments(StudentID, CourseID, Grade)`." },
    { t: 'qa', title: 'Interview round: keys & normalization', items: [
      { q: 'Primary key vs unique key?', a: 'Both enforce uniqueness. A table has only one primary key and it can never be NULL; a table may have many unique constraints, and they typically allow NULL (behaviour on multiple NULLs varies by DB).' },
      { q: 'What is a foreign key and what happens on delete?', a: 'A column referencing another table\'s key to enforce referential integrity. ON DELETE options: RESTRICT/NO ACTION (block), CASCADE (delete children), SET NULL, SET DEFAULT.' },
      { q: 'What are the three anomalies normalization removes?', a: 'Insertion, update and deletion anomalies caused by redundant data being stored in one table.' },
      { q: 'Difference between 3NF and BCNF?', a: '3NF allows a dependency X → Y if Y is a prime attribute even when X is not a super key; BCNF requires X to be a super key in every dependency. BCNF is stricter but may not preserve all dependencies.' },
      { q: 'When would you denormalise?', a: 'When read performance matters more than write simplicity: reporting tables, caches, precomputed aggregates, or document databases. Accept the cost of keeping duplicates consistent.' },
      { q: 'Candidate key vs super key?', a: 'A candidate key is a minimal super key: no proper subset still identifies rows uniquely.' } ] },
    { t: 'keypoints', items: ['Super ⊇ candidate ⊇ primary; foreign keys link tables and enforce integrity.', 'Normalise to remove update, insert and delete anomalies.', '1NF atomic; 2NF no partial dependency; 3NF no transitive dependency; BCNF every determinant is a super key.', 'Many-to-many always needs a junction table.', 'Denormalise only deliberately for read performance.'] },
  ],
},
{
  id: 'acid-transactions-concurrency', title: 'ACID, Transactions & Concurrency Control', minutes: 26, part: 'Part 3 · DBMS',
  summary: 'Why transfers do not lose money: atomicity, isolation levels, anomalies, locking, MVCC and deadlocks in databases.',
  blocks: [
    { t: 'h', text: 'What is a transaction?' },
    { t: 'p', text: "A **transaction** is a group of operations treated as a single logical unit: all of it happens, or none of it does. Transfer ₹500 from Asha to Ravi = debit Asha + credit Ravi. If the server dies between the two, you must not lose ₹500 into thin air." },
    { t: 'code', lang: 'sql', title: 'transfer.sql', code: `BEGIN;

UPDATE accounts SET balance = balance - 500
WHERE id = 1 AND balance >= 500;
-- check rows affected = 1, else ROLLBACK

UPDATE accounts SET balance = balance + 500 WHERE id = 2;

COMMIT;     -- both changes become permanent together
-- ROLLBACK;   -- or undo everything since BEGIN`, notes: [{ line: 1, text: 'Start of the unit of work' }, { line: 4, text: 'The balance check lives INSIDE the same atomic statement' }, { line: 9, text: 'Only at COMMIT do changes become durable and visible to others' }] },
    { t: 'analogy', title: 'In real life', text: "Buying a flat. The money and the ownership papers change hands together or not at all (atomicity), the registry rules are obeyed (consistency), another buyer cannot slip in halfway (isolation), and once it is stamped and recorded, a power cut does not undo it (durability)." },
    { t: 'h3', text: 'Savepoints: undo part of a transaction' },
    { t: 'code', lang: 'sql', title: 'savepoint.sql', code: `CREATE TABLE orders (item TEXT);

BEGIN;
INSERT INTO orders VALUES ('keyboard');
SAVEPOINT before_gift;
INSERT INTO orders VALUES ('gift wrap');
ROLLBACK TO before_gift;
INSERT INTO orders VALUES ('mouse');
COMMIT;

SELECT item FROM orders;`, notes: [{ line: 5, text: 'A bookmark inside the transaction' }, { line: 7, text: 'Undoes only what came after the bookmark; the transaction stays open' }], output: 'keyboard\nmouse' },
    { t: 'h', text: 'ACID' },
    { t: 'cards', items: [{ title: 'Atomicity', text: 'All or nothing. Implemented with an undo log or by keeping old row versions.' }, { title: 'Consistency', text: 'A transaction moves the DB from one valid state to another — constraints, foreign keys, triggers hold. (Partly the app\'s job too.)' }, { title: 'Isolation', text: 'Concurrent transactions do not see each other\'s half-done work, as if they ran one by one.' }, { title: 'Durability', text: 'Once committed, it survives a crash. Implemented with a write-ahead log (WAL) flushed to disk.' }] },
    { t: 'diagram', kind: 'graph', title: 'Transaction state diagram', nodes: [{ id: 'a', label: 'Active', x: 10, y: 50, tone: 'cyan' }, { id: 'pc', label: 'Partially committed', x: 40, y: 22, tone: 'amber' }, { id: 'c', label: 'Committed', x: 80, y: 22, tone: 'green' }, { id: 'f', label: 'Failed', x: 40, y: 80, tone: 'red' }, { id: 'ab', label: 'Aborted', x: 80, y: 80, tone: 'red' }], edges: [{ from: 'a', to: 'pc', label: 'last statement done', directed: true }, { from: 'pc', to: 'c', label: 'log flushed', directed: true }, { from: 'a', to: 'f', label: 'error', directed: true }, { from: 'pc', to: 'f', label: 'crash', directed: true }, { from: 'f', to: 'ab', label: 'rollback', directed: true }] },
    { t: 'p', text: "**Partially committed** means the last statement has run but the commit is not yet safely recorded. A **checkpoint** is a periodic moment when changed pages are written to disk, so recovery only needs to start from there." },
    { t: 'callout', kind: 'remember', title: 'Write-ahead logging (WAL)', text: "Before changing a data page, the database appends the change to a sequential log and flushes it. A **page** is the fixed-size block the database reads and writes. After a crash it **redoes** changes from the log and makes sure uncommitted ones are undone or ignored (MySQL uses undo logs; Postgres simply treats those row versions as invisible). Sequential log writes are cheap, which is how Postgres/MySQL are both durable and fast." },
      { t: 'quiz', q: 'A transfer debits one account, and the server loses power before the credit and before `COMMIT`. What do you find after the database recovers?', options: ['Neither change: the unfinished transaction is rolled back or ignored', 'Only the debit, because it had already run', 'Both changes, because recovery finishes the transaction', 'The whole accounts table is empty'], answer: 0, why: 'Atomicity: without a COMMIT the transaction never happened. Recovery does not guess the missing steps.' },
    { t: 'h3', text: 'Walkthrough: recovering after a crash' },
    { t: 'p', text: "Accounts start with A = 1000 and B = 200. Each **log record** notes the transaction, the item, the old value and the new value. The server crashes after the last line." },
    { t: 'table', title: 'The log on disk and what recovery does', head: ['Log record', 'Meaning', 'At recovery'], rows: [['`<T1 start>`', 'T1 begins', ''], ['`<T1, A, 1000, 700>`', 'A goes from 1000 to 700', '**Redo**: set A = 700'], ['`<T1, B, 200, 500>`', 'B goes from 200 to 500', '**Redo**: set B = 500'], ['`<T1 commit>`', 'T1 is permanent', 'T1 counts as done'], ['`<T2 start>`', 'T2 begins', ''], ['`<T2, A, 700, 600>`', 'A goes from 700 to 600', '**Undo**: set A back to 700'], ['(crash)', 'No commit record for T2', 'Final state: A = 700, B = 500']] },
    { t: 'h', text: 'What goes wrong without isolation' },
    { t: 'table', title: 'Concurrency anomalies', head: ['Anomaly', 'What happens', 'Example'], rows: [['**Dirty read**', 'Read data another transaction has not committed (and may roll back)', 'T2 sees T1\'s uncommitted +₹500, T1 rolls back'], ['**Non-repeatable read**', 'Same row read twice gives different values', 'T1 reads balance 1000; T2 commits update; T1 reads 500'], ['**Phantom read**', 'Same query returns different *set of rows*', 'T1 counts 5 orders; T2 inserts one; T1 counts 6'], ['**Lost update**', 'Two read-modify-write cycles overwrite each other', 'Both read stock = 10, both write 9; one sale vanished'], ['**Write skew**', 'Two transactions read overlapping data and write disjoint rows, breaking an invariant', 'Two doctors both go off-call because each saw the other on-call']] },
      { t: 'hand', text: 'Three of these sound alike, so ask **what changed under your feet**. Dirty read: you saw a draft that was never saved. Non-repeatable read: a row you already read was edited. Phantom: a row that was not there before has appeared in your search results.' },
    { t: 'diagram', kind: 'seq', title: 'Lost update (no locking)', actors: ['Txn A', 'Database', 'Txn B'], messages: [{ from: 0, to: 1, text: 'SELECT stock → 10' }, { from: 2, to: 1, text: 'SELECT stock → 10' }, { from: 0, to: 1, text: 'UPDATE stock = 9 ; COMMIT' }, { from: 2, to: 1, text: 'UPDATE stock = 9 ; COMMIT (overwrites!)' }] },
    { t: 'table', title: 'SQL isolation levels (what the standard allows)', head: ['Level', 'Dirty read', 'Non-repeatable', 'Phantom'], rows: [['READ UNCOMMITTED', 'Possible', 'Possible', 'Possible'], ['READ COMMITTED', 'No', 'Possible', 'Possible'], ['REPEATABLE READ', 'No', 'No', 'Possible'], ['SERIALIZABLE', 'No', 'No', 'No']] },
    { t: 'list', items: ["**Default in PostgreSQL**, Oracle and SQL Server: READ COMMITTED. **Default in MySQL InnoDB**: REPEATABLE READ.", "PostgreSQL treats READ UNCOMMITTED as READ COMMITTED, and its REPEATABLE READ is **snapshot isolation**: you see the database as it was when your transaction began, so no phantoms appear in reads.", "SERIALIZABLE behaves as if transactions ran one at a time. It may abort one with a serialization error, so your code must retry."] },
    { t: 'hand', text: "In an interview, quote the standard table first, then add how real databases are often stricter than the standard requires." },
    { t: 'quiz', q: 'Two transactions both read stock = 10 and then each writes stock = 9 after selling one item. This is a:', options: ['Dirty read', 'Phantom read', 'Lost update', 'Deadlock'], answer: 2, why: 'Both did read-modify-write on the same row and one overwrote the other\'s change, so one sale was lost. Prevent it with SELECT ... FOR UPDATE, atomic UPDATE stock = stock - 1, optimistic versioning, or SERIALIZABLE.' },
    { t: 'h', text: 'Schedules and serializability' },
    { t: 'p', text: "A **schedule** is the actual order in which the steps of several transactions run. A **serial** schedule runs one transaction fully, then the next: always correct, but slow. A schedule is **serializable** if its effect equals some serial order." },
    { t: 'p', text: "Two steps **conflict** if they belong to different transactions, touch the same item and at least one writes. Draw an arrow T1 → T2 whenever a T1 step comes before a conflicting T2 step. This is the **precedence graph**: no cycle means the schedule is **conflict serializable**." },
    { t: 'table', title: 'Schedule: R1(X), R2(X), W1(X), W2(X)', head: ['Conflicting pair', 'Arrow'], rows: [['R1(X) before W2(X)', 'T1 → T2'], ['R2(X) before W1(X)', 'T2 → T1'], ['W1(X) before W2(X)', 'T1 → T2']] },
    { t: 'diagram', kind: 'graph', title: 'Precedence graph with a cycle: not serializable', nodes: [{ id: 't1', label: 'T1', x: 20, y: 50, tone: 'cyan' }, { id: 't2', label: 'T2', x: 80, y: 50, tone: 'amber' }], edges: [{ from: 't1', to: 't2', directed: true }, { from: 't2', to: 't1', directed: true }] },
    { t: 'h3', text: 'Recoverable and cascadeless schedules' },
    { t: 'p', text: "Serializability is not enough: you must also be able to undo safely. If T2 reads a value written by T1, and T2 commits before T1, then a later rollback of T1 leaves T2 permanently built on data that never existed." },
    { t: 'table', title: 'From weakest to strongest (T2 reads what T1 wrote)', head: ['Property', 'Rule', 'Protects against'], rows: [['**Recoverable**', 'T2 commits only after T1 commits', 'An impossible undo'], ['**Cascadeless**', 'T2 reads only committed data', 'One rollback forcing a chain of rollbacks'], ['**Strict**', 'No read or overwrite until T1 ends', 'Complicated undo of overwritten values']] },
    { t: 'p', text: "You may also hear of **view serializability**, a looser test than conflict serializability that is expensive to check, and of **timestamp ordering**, which uses no locks: each transaction gets a number when it starts, and an operation that arrives too late for that order causes its transaction to restart." },
    { t: 'h', text: 'How databases enforce isolation' },
    { t: 'compare', left: { title: 'Pessimistic: locks (2PL)', tone: 'neutral', items: ['Shared (S) lock to read, exclusive (X) lock to write', '**Two-phase locking**: grow phase (acquire) then shrink phase (release, usually at commit) → guarantees serializability', 'Readers block writers and vice versa', 'Risk: deadlocks, waiting'] }, right: { title: 'MVCC (what Postgres/InnoDB use)', tone: 'good', items: ['Each write creates a **new version** of the row stamped with a transaction ID', 'A reader sees a consistent **snapshot**, ignoring newer versions', '**Readers never block writers and writers never block readers**', 'Cost: old versions need cleanup (VACUUM in Postgres), write-write conflicts still lock'] } },
      { t: 'hand', text: 'MVCC is like a shared document where nobody erases. A writer adds a new copy of the line beside the old one. You, the reader, keep looking at the copy that was current when you started. That is why you never have to wait for the writer.' },
    { t: 'table', title: 'Lock compatibility', head: ['Held / Requested', 'Shared (S)', 'Exclusive (X)'], rows: [['**S**', 'Granted', 'Wait'], ['**X**', 'Wait', 'Wait']] },
    { t: 'p', text: "**Strict 2PL** keeps exclusive locks until commit, so nobody reads uncommitted data. Plain 2PL can still deadlock." },
    { t: 'codetabs', tabs: [
      { label: 'Pessimistic (row lock)', lang: 'sql', code: `BEGIN;
SELECT stock FROM products WHERE id = 7 FOR UPDATE;  -- row locked
-- app checks stock > 0
UPDATE products SET stock = stock - 1 WHERE id = 7;
COMMIT;` },
      { label: 'Atomic update', lang: 'sql', code: `UPDATE products
SET stock = stock - 1
WHERE id = 7 AND stock > 0;
-- rows_affected = 0 means sold out. One statement, no race.` },
      { label: 'Optimistic (version column)', lang: 'sql', code: `-- read stock and version of product 7 (say version = 12)
UPDATE products
SET stock = stock - 1, version = version + 1
WHERE id = 7 AND version = 12;
-- 0 rows updated => someone else changed it, retry` }] },
    { t: 'h3', text: 'See isolation with two connections' },
    { t: 'code', lang: 'python', title: 'two_connections.py', code: `import sqlite3, tempfile, os

path = os.path.join(tempfile.mkdtemp(), "shop.db")
writer = sqlite3.connect(path, isolation_level=None)
reader = sqlite3.connect(path, isolation_level=None)
writer.execute("PRAGMA journal_mode=WAL")
writer.execute("CREATE TABLE product(stock INTEGER)")
writer.execute("INSERT INTO product VALUES (10)")

def seen_by(connection):
    return connection.execute("SELECT stock FROM product").fetchone()[0]

writer.execute("BEGIN")
writer.execute("UPDATE product SET stock = 9")
print("writer sees", seen_by(writer))
print("reader sees", seen_by(reader))

writer.execute("COMMIT")
print("after commit, reader sees", seen_by(reader))`, notes: [{ line: 4, text: 'isolation_level=None lets us write BEGIN and COMMIT ourselves' }, { line: 6, text: 'WAL mode lets readers carry on while a writer works' }, { line: 16, text: 'No dirty read: the reader gets the last committed value' }], output: 'writer sees 9\nreader sees 10\nafter commit, reader sees 9' },
    { t: 'h', text: 'Deadlocks in databases' },
    { t: 'p', text: "Transaction A locks row 1 and wants row 2; B locks row 2 and wants row 1. The database keeps a **wait-for graph**, detects the cycle, and aborts one transaction (the **victim**) with an error such as `deadlock detected`. Your code must catch it and **retry**. Reduce them by touching rows in a consistent order, keeping transactions short, and indexing the columns you filter on (an index, covered next lecture, lets the database lock fewer rows)." },
    { t: 'code', lang: 'python', title: 'transfer_atomic.py — sqlite3 demo of rollback', code: `import sqlite3

con = sqlite3.connect(":memory:")
con.execute("""CREATE TABLE accounts(
    id INTEGER PRIMARY KEY,
    balance INTEGER CHECK(balance >= 0))""")
con.executemany("INSERT INTO accounts VALUES (?, ?)",
                [(1, 1000), (2, 200)])
con.commit()

CHANGE = "UPDATE accounts SET balance = balance + ? WHERE id = ?"

def transfer(src, dst, amount):
    try:
        with con:              # COMMIT, or ROLLBACK on an error
            con.execute(CHANGE, (-amount, src))
            con.execute(CHANGE, (amount, dst))
        print("ok")
    except sqlite3.IntegrityError as e:
        print("failed, rolled back:", e)

transfer(1, 2, 300)    # ok
transfer(2, 1, 9999)   # CHECK fails on debit -> nothing changes
print(con.execute("SELECT * FROM accounts").fetchall())`, notes: [{ line: 6, text: 'Constraint = the Consistency in ACID' }, { line: 15, text: 'The with-block is the transaction boundary' }, { line: 23, text: 'Debit violates CHECK, exception triggers rollback of the whole block' }], output: 'ok\nfailed, rolled back: CHECK constraint failed: balance >= 0\n[(1, 700), (2, 500)]' },
    { t: 'h', text: 'Common mistakes' },
    { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [['Stock goes negative or sales are lost', 'Read, calculate in the app, then write', 'One atomic `UPDATE`, a row lock, or a version column'], ['Other requests hang', 'A transaction stays open while calling an API or waiting for a user', 'Do slow work outside; keep transactions short'], ['Occasional "deadlock detected"', 'Rows locked in different orders', 'Lock in one order and retry the whole transaction'], ['Half of an operation is saved', 'Each statement was committed on its own (**autocommit**)', 'Wrap them in `BEGIN ... COMMIT`'], ['"Could not serialize access"', 'Normal under strict isolation', 'Catch it and retry']] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Write the precedence graph for the schedule `R1(X), W1(X), R2(X), W2(X), R1(Y), W1(Y)`. A correct answer has only arrows from T1 to T2 (on X). There is no cycle, so it is conflict serializable and equal to running **T1 then T2**." },
    { t: 'qa', title: 'Interview round: transactions', items: [
      { q: 'Explain ACID with an example.', a: 'In a bank transfer: Atomicity - debit and credit both happen or neither. Consistency - total money and constraints (no negative balance) hold before and after. Isolation - another transfer does not see a half-finished one. Durability - once commit returns, a crash will not undo it.' },
      { q: 'What are isolation levels and which is the default in Postgres and MySQL?', a: 'They trade performance for protection against anomalies: read uncommitted, read committed, repeatable read, serializable. PostgreSQL defaults to read committed; MySQL InnoDB defaults to repeatable read.' },
      { q: 'What is MVCC?', a: 'Multi-version concurrency control keeps multiple versions of each row so readers use a snapshot and never block writers. Old versions are garbage-collected later (VACUUM).' },
      { q: 'Pessimistic vs optimistic locking?', a: 'Pessimistic locks the data up front (SELECT FOR UPDATE) assuming conflicts are likely. Optimistic does not lock but checks at write time (version column / compare-and-set) and retries on conflict; better when conflicts are rare.' },
      { q: 'What is two-phase locking?', a: 'A protocol where a transaction acquires all its locks before releasing any (growing then shrinking phase), which guarantees conflict-serializable schedules. Strict 2PL holds write locks until commit.' },
      { q: 'How does a database achieve durability?', a: 'Write-ahead logging: the log record is flushed to stable storage before commit is acknowledged; data pages can be written lazily and recovered by replaying the log after a crash.' } ] },
    { t: 'keypoints', items: ['Transaction = BEGIN … COMMIT/ROLLBACK as one logical unit.', 'ACID: atomic (undo log), consistent (constraints), isolated (locks/MVCC), durable (WAL).', 'Anomalies: dirty read, non-repeatable read, phantom, lost update, write skew.', 'Isolation levels: RC (Postgres default), RR (MySQL default), Serializable (retry on abort).', 'Prefer atomic updates or optimistic versioning; keep transactions short; retry on deadlock.'] },
  ],
},
{
  id: 'indexing-sql-nosql-cap', title: 'Indexing, B+ Trees, SQL vs NoSQL & CAP', minutes: 29, part: 'Part 3 · DBMS',
  summary: 'Why indexes make queries fast, how a B+ tree is laid out on disk, and how to choose between SQL and NoSQL using CAP.',
  blocks: [
    { t: 'h', text: 'The problem indexes solve' },
    { t: 'p', text: "A table of 10 million users sits on disk in **pages** (fixed-size blocks). `SELECT * FROM users WHERE email = 'asha@x.com'` with no index forces a **full table scan**: read every page, compare every row. An **index** is a separate, sorted structure that maps column values to row locations, like the index at the back of a textbook." },
    { t: 'analogy', title: 'In real life', text: "Say you need to find 'Normalization' in a 500-page book. You can either flip through every page (full scan), or look it up alphabetically in the index at the back and jump straight to the page number (index lookup). The price of an index: extra pages to print, and every time you edit the book you must update the index too." },
    { t: 'h', text: 'Why B+ trees?' },
    { t: 'p', text: "Disk reads are in page-sized blocks (4–16 KB) and are the slow part. A binary search tree (each node has at most two children) would be very deep: about 23 levels for 10 million keys, so about 23 reads. A **B+ tree** has hundreds of keys per node, so it is extremely short: with ~200 keys per node, 3 levels address 8 million rows and 4 levels address 1.6 billion. Finding any row costs about 3–4 page reads, and the top levels are cached in RAM." },
    { t: 'diagram', kind: 'tree', title: 'A small B+ tree (order 3) on an indexed id column', caption: 'Internal nodes hold only separator keys. All real entries live in the leaves, which are linked left-to-right for range scans.', root: { label: '[ 30 | 60 ]', sub: 'root', children: [{ label: '[ 10 | 20 ]', sub: 'internal', children: [{ label: '5 · 8', sub: 'leaf →' }, { label: '10 · 15', sub: 'leaf →' }, { label: '20 · 25', sub: 'leaf →' }] }, { label: '[ 40 | 50 ]', sub: 'internal', children: [{ label: '30 · 35', sub: 'leaf →' }, { label: '40 · 45', sub: 'leaf →' }, { label: '50 · 55', sub: 'leaf →' }] }, { label: '[ 70 ]', sub: 'internal', children: [{ label: '60 · 65', sub: 'leaf →' }, { label: '70 · 90', sub: 'leaf' }] }] } },
    { t: 'table', title: 'B tree vs B+ tree', head: ['', 'B tree', 'B+ tree'], rows: [['Where is the data / row pointer?', 'In internal and leaf nodes', '**Only in leaves**'], ['Internal node fan-out', 'Lower (stores data too)', '**Higher** → shallower tree'], ['Range query `BETWEEN`', 'Needs tree traversal', 'Walk the linked leaves — very fast'], ['Search time', 'Can end early at an internal node', 'Always reaches a leaf — predictable'], ['Used by', 'Some file systems', 'Almost every RDBMS index (InnoDB, Postgres btree, SQL Server)']] },
    { t: 'steps', items: [
      { title: 'Search', text: 'Start at root, pick the child whose key range contains the target, repeat until a leaf. The number of reads grows very slowly (logarithmically) with table size.' },
      { title: 'Insert', text: 'Find the leaf; insert in order. If the leaf overflows, **split** it in two and send a separator key up to the parent. Splits may cascade to the root, which is how the tree grows taller — evenly, always balanced.' },
      { title: 'Range scan', text: 'Find the first key with a tree search, then follow the leaf links until the upper bound.' }] },
    { t: 'h3', text: 'Watching a split happen' },
    { t: 'diagram', kind: 'cells', title: 'Insert 17 into a leaf that already holds 10 and 15 (max 2 keys)', caption: 'The leaf would hold three keys, so it splits. The first key of the new right leaf (15) is copied up into the parent as a separator.', rows: [{ label: 'full', cells: [10, 15] }, { label: 'overflow', cells: [10, 15, 17], highlight: [2] }, { label: 'left', cells: [10] }, { label: 'right', cells: [15, 17] }] },
    { t: 'table', title: 'Dense vs sparse index', head: ['', 'Dense', 'Sparse'], rows: [['Entries', 'One per row (or per search value)', 'One per data page'], ['Needs the table sorted by this column?', 'No', '**Yes**'], ['Size', 'Larger', 'Much smaller'], ['Lookup', 'Go straight to the row', 'Find the right page, then search inside it']] },
    { t: 'p', text: "A secondary index must be dense, because the table is not ordered by its column. The upper levels of a B+ tree act like a sparse index over the level below." },
    { t: 'h', text: 'Clustered, non-clustered, composite, covering' },
    { t: 'table', title: 'Index flavours', head: ['Kind', 'Idea', 'Remember'], rows: [['**Clustered**', 'The table rows themselves are stored in key order (leaf = row). InnoDB primary key; SQL Server clustered index', 'Only **one** per table. Random UUID keys cause page splits'], ['**Non-clustered (secondary)**', 'Separate tree whose leaves store the key + a pointer (or the primary key in InnoDB)', 'Lookup = index seek + extra row fetch'], ['**Composite**', 'Index on `(a, b, c)`', '**Leftmost-prefix rule**: usable for `a`, `a,b`, `a,b,c`, not for `b` alone'], ['**Covering**', 'Index contains every column the query needs', 'Query is answered from the index alone (index-only scan)'], ['**Unique / partial / hash**', 'Enforce uniqueness / index a subset / equality only', 'Hash: about one step for equality, no ranges']] },
      { t: 'hand', text: 'In an index on `(country, city)`, think of an old phone book sorted by surname, then first name. Finding "Sharma" is easy, and "Sharma, Asha" is easier still. Finding everyone called Asha means reading the whole book, because the Ashas are scattered under every surname.' },
    { t: 'p', text: "`EXPLAIN ANALYZE` makes the database show its plan and actually run the query. A **Seq Scan** reads the whole table; an **Index Scan** uses an index. The timings below are illustrative." },
    { t: 'code', lang: 'sql', title: 'indexes.sql', code: `-- 10M-row orders table
EXPLAIN ANALYZE SELECT * FROM orders
WHERE customer_id = 4821 AND status = 'PAID';
-- Seq Scan on orders  (cost=0.00..212000 ... ) Execution Time: 1840 ms

CREATE INDEX idx_orders_cust_status ON orders (customer_id, status);

EXPLAIN ANALYZE SELECT * FROM orders
WHERE customer_id = 4821 AND status = 'PAID';
-- Index Scan using idx_orders_cust_status ... Execution Time: 0.4 ms

-- Leftmost prefix: uses the index
SELECT * FROM orders WHERE customer_id = 4821;
-- Usually cannot use it well (skips the first column)
SELECT * FROM orders WHERE status = 'PAID';

-- Function on the column defeats the index
SELECT * FROM users WHERE LOWER(email) = 'asha@x.com'; -- needs expression index
SELECT * FROM users WHERE name LIKE '%sha';  -- leading % = scan`, notes: [{ line: 2, text: 'ALWAYS check the plan with EXPLAIN ANALYZE' }, { line: 6, text: 'Equality column first, then the range/sort column — usually' }, { line: 15, text: 'status is not the leftmost column' }, { line: 18, text: 'Wrapping the column in a function hides it from the index' }] },
    { t: 'p', text: "You can watch a planner make these choices on your own machine, with no server, using Python's built-in SQLite. `EXPLAIN QUERY PLAN` is SQLite's short form: **SCAN** means reading everything, **SEARCH** means jumping in through an index." },
    { t: 'code', lang: 'python', title: 'query_plan.py', code: `import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE users(id INTEGER PRIMARY KEY,"
           " city TEXT, email TEXT, name TEXT)")

def plan(sql):
    for row in db.execute("EXPLAIN QUERY PLAN " + sql):
        print(row[3])                       # the readable part

query = "SELECT * FROM users WHERE email = 'asha@x.com'"
plan(query)

db.execute("CREATE INDEX idx_email ON users(email)")
plan(query)

plan("SELECT email FROM users WHERE email = 'asha@x.com'")
plan("SELECT * FROM users WHERE lower(email) = 'asha@x.com'")
plan("SELECT * FROM users WHERE id = 42")`, notes: [{ line: 12, text: 'No index on email yet' }, { line: 15, text: 'Same query, now with an index' }, { line: 17, text: 'Only email is needed, so the table is never touched' }, { line: 18, text: 'The function hides the column from the index' }, { line: 19, text: 'The primary key is already the way rows are stored' }], output: 'SCAN users\nSEARCH users USING INDEX idx_email (email=?)\nSEARCH users USING COVERING INDEX idx_email (email=?)\nSCAN users\nSEARCH users USING INTEGER PRIMARY KEY (rowid=?)' },
    { t: 'callout', kind: 'info', title: 'Skip scan', text: "Some databases (MySQL 8, PostgreSQL 18) can sometimes use a composite index without the first column, by jumping through each distinct value of that column. It helps only when there are few such values, so keep designing around the leftmost-prefix rule." },
    { t: 'callout', kind: 'warn', title: 'Indexes are not free', text: "Every INSERT/UPDATE/DELETE must also update every index on that table, and indexes eat disk and RAM. Over-indexing slows writes. Index columns used in WHERE, JOIN, ORDER BY — and columns with very few distinct values (**low cardinality**, such as a true/false flag) alone are usually not worth it." },
    { t: 'quiz', q: 'You have a composite index on (country, city, pincode). Which query can NOT use it efficiently?', options: ['WHERE country = \'IN\'', 'WHERE country = \'IN\' AND city = \'Pune\'', 'WHERE city = \'Pune\'', 'WHERE country = \'IN\' AND city = \'Pune\' AND pincode = \'411001\''], answer: 2, why: 'Leftmost-prefix rule: the index is sorted by country first, so filtering only by city cannot seek into it.' },
    { t: 'h', text: 'SQL vs NoSQL' },
    { t: 'table', title: 'Choosing a database family', head: ['', 'SQL (relational)', 'NoSQL'], rows: [['Model', 'Tables, rows, fixed schema, JOINs', 'Document (MongoDB), key-value (Redis, DynamoDB), wide-column (Cassandra), graph (Neo4j)'], ['Schema', 'Strict, migrations', 'Flexible / schema-on-read'], ['Transactions', 'Full ACID, multi-row', 'Varies; many offer single-document or limited multi-doc ACID'], ['Scaling', 'Vertical first; replicas, sharding is harder', 'Designed for horizontal scale / sharding'], ['Queries', 'Powerful ad-hoc SQL, aggregations', 'Fast on the access patterns you model for'], ['Best for', 'Money, orders, anything with relationships and integrity', 'Huge scale, caching, sessions, event/log data, flexible content']] },
    { t: 'hand', text: "'NoSQL scales, SQL does not' is only half true. Postgres handles hundreds of thousands of QPS with the right design. Make Postgres your default choice, and reach for NoSQL when you have a specific need (scale, data shape, latency)." },
    { t: 'table', title: 'The four NoSQL families, one user stored each way', head: ['Family', 'Shape of the data', 'Natural question'], rows: [['**Key-value**', '`session:abc` → a blob', 'Give me the value for this key'], ['**Document**', '`{ id: 1, name: "Asha", addresses: [ ... ] }`', 'Give me this whole object, or filter on its fields'], ['**Wide-column**', 'Rows grouped by a partition key, each with its own columns', 'All events for user 1, newest first'], ['**Graph**', 'Nodes and edges', 'Friends of friends who like cricket']] },
    { t: 'h', text: 'Scaling out: replication and sharding' },
    { t: 'p', text: "**Vertical scaling** means a bigger machine. **Horizontal scaling** means more machines. **Replication** keeps copies of the same data on several machines. **Sharding** (horizontal partitioning) splits the data so each machine holds a part." },
    { t: 'table', title: 'Replication vs sharding', head: ['', 'Replication', 'Sharding'], rows: [['Each machine holds', 'A full copy', 'A slice, e.g. users A to M'], ['Helps with', 'Read load, surviving failures', 'Write load, data too big for one machine'], ['New problem', 'Replicas can lag behind', 'Queries and transactions across shards are hard']] },
    { t: 'h3', text: 'How to decide which shard' },
    { t: 'p', text: "The column used to decide is the **shard key**. Choose one that spreads traffic evenly and appears in most queries. A bad key creates a **hot shard** that does most of the work." },
    { t: 'table', title: 'Sharding strategies', head: ['Strategy', 'Rule', 'Good', 'Bad'], rows: [['**Range**', 'Users 1 to 1M on shard A, the next on B', 'Range queries stay together', 'Newest ids all hit one shard'], ['**Hash**', '`hash(key) % number_of_shards`', 'Even spread', 'Changing the number of shards moves most keys'], ['**Consistent hashing**', 'Keys and shards on a ring', 'Adding a shard moves few keys', 'Range queries touch many shards'], ['**Directory**', 'A lookup table says where each key is', 'Fully flexible', 'The lookup must be fast and highly available']] },
    { t: 'code', lang: 'python', title: 'resharding.py', code: `keys = range(1, 1001)

moved = sum(1 for k in keys if k % 4 != k % 5)
print(f"{moved} of 1000 keys move when going from 4 to 5 shards")`, notes: [{ line: 3, text: 'A key stays only if both formulas give the same shard' }], output: '800 of 1000 keys move when going from 4 to 5 shards' },
    { t: 'h', text: 'CAP theorem' },
    { t: 'p', text: "A **distributed** data store runs on several machines that talk over a network. In such a store, when a **network partition** (P) happens — nodes cannot talk to each other — you must choose between **Consistency** (every read sees the latest write, or an error) and **Availability** (every request gets a non-error response, maybe stale data). Partitions are a fact of life, so the real choice is CP or AP *during a partition*. When there is no partition you can have both." },
      { t: 'hand', text: 'Two bank branches, and the phone line between them is cut. A customer walks into one. You can **refuse** because you cannot check with the other branch (consistent), or **serve them anyway** and sort out the books later (available). There is no third answer until the line is fixed.' },
    { t: 'diagram', kind: 'graph', title: 'CAP triangle: pick two... but P is not optional', nodes: [{ id: 'c', label: 'C: Consistency', x: 50, y: 10, tone: 'violet' }, { id: 'a', label: 'A: Availability', x: 12, y: 85, tone: 'cyan' }, { id: 'p', label: 'P: Partition tolerance', x: 88, y: 85, tone: 'amber' }], edges: [{ from: 'c', to: 'a', label: 'CA: single node only' }, { from: 'c', to: 'p', label: 'CP: HBase, MongoDB (default), etcd' }, { from: 'a', to: 'p', label: 'AP: Cassandra, DynamoDB (eventual)' }] },
    { t: 'compare', left: { title: 'CP choice', tone: 'neutral', items: ['During a partition, reject or block writes on the minority side', 'Everyone who gets an answer gets the correct one', 'Banking ledgers, inventory, leader election'] }, right: { title: 'AP choice', tone: 'neutral', items: ['Keep serving requests on both sides; reconcile later', '**Eventual consistency** — replicas converge when the partition heals', 'Shopping carts, likes counters, feeds, DNS'] } },
      { t: 'quiz', q: 'A network partition cuts one replica off from the majority. The system makes that replica reject writes until the link returns. Which choice has it made?', options: ['Consistency over availability (CP)', 'Availability over consistency (AP)', 'Both, with no trade-off', 'Neither, it dropped partition tolerance'], answer: 0, why: 'It gives up answering some requests so that the two sides can never accept conflicting data.' },
    { t: 'h3', text: 'Tuning consistency with quorums' },
    { t: 'p', text: "Many replicated stores let you choose, per request, how many copies must answer. With **N** copies, **W** that must confirm a write and **R** that are asked on a read, if **R + W > N** the two groups share at least one copy, so a read can see the latest successful write." },
    { t: 'diagram', kind: 'cells', title: 'N = 3, W = 2, R = 2', caption: 'The write reached replicas 1 and 2. A read that asks replicas 2 and 3 still meets the new value on replica 2 and uses the newer version.', rows: [{ label: 'replica', cells: [1, 2, 3] }, { label: 'after write', cells: ['new', 'new', 'old'], highlight: [0, 1] }, { label: 'read asks', cells: ['', 'yes', 'yes'], highlight: [1] }] },
    { t: 'callout', kind: 'info', title: 'BASE and PACELC', text: "NoSQL systems often describe themselves as **BASE**: Basically Available, Soft state, Eventually consistent — the counterpart of ACID. **PACELC** extends CAP: if Partition, choose A or C; **E**lse (normal operation), choose between **L**atency and **C**onsistency. Replication always costs something." },
    { t: 'h', text: 'Common mistakes' },
    { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [['A query is slow only as the table grows', 'Full scan: no suitable index', 'Read the plan, add an index for the filter and sort'], ['An index exists but is ignored', 'Function or type conversion on the column, leading `%`, or most rows match anyway', 'Rewrite the condition, or build an expression index'], ['Inserts became slow', 'Too many indexes', 'Drop the unused ones'], ['Page 5000 of a list is slow', '`OFFSET` still reads all the skipped rows', 'Continue after the last seen key: `WHERE id > ? ORDER BY id LIMIT 20`'], ['A user does not see their own change', 'The read went to a replica that lags', 'Read from the primary right after a write']] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Extend `query_plan.py`: add `CREATE INDEX idx_city_name ON users(city, name)`, then plan one query with `WHERE city = 'Pune'` and one with `WHERE name = 'Asha'`. A correct result shows `SEARCH` using `idx_city_name` for the city query and a `SCAN` for the name query: the leftmost-prefix rule in action." },
    { t: 'qa', title: 'Interview round: indexing and database choice', items: [
      { q: 'Why do databases use B+ trees instead of binary search trees or hash tables?', a: 'B+ trees have very high fan-out, so they are shallow and minimise disk page reads; they are balanced, support range queries and ordering through linked leaves, and handle inserts and deletes with local splits and merges. Hashes only support equality.' },
      { q: 'Clustered vs non-clustered index?', a: 'A clustered index determines the physical order of the rows (leaf level holds the actual row), so a table has only one. A non-clustered index is a separate structure with pointers to rows; a table may have many.' },
      { q: 'Explain the leftmost-prefix rule.', a: 'A composite index on (a, b, c) is sorted by a, then b within a, then c. It serves queries that filter on a, on a and b, or on a, b and c, but not on b or c alone.' },
      { q: 'Why can adding an index make things slower?', a: 'Every write must maintain each index, indexes consume memory and disk, and the optimiser may pick a worse plan. Unused or low-selectivity indexes are pure cost.' },
      { q: 'State the CAP theorem and give a CP and an AP example.', a: 'A distributed system cannot guarantee both consistency and availability during a network partition. CP: etcd, ZooKeeper, HBase. AP: Cassandra and DynamoDB (in default eventual-consistency mode).' },
      { q: 'When would you pick a document DB over Postgres?', a: 'When data is naturally nested and read as a whole, the schema changes rapidly, or you need easy horizontal sharding. If you need strong relations, joins and multi-row transactions, stay relational (Postgres even supports JSONB for hybrid needs).' } ] },
    { t: 'keypoints', items: ['An index trades write speed and space for read speed; verify with EXPLAIN.', 'B+ tree: shallow, balanced, data in linked leaves → great for equality and ranges.', 'Clustered = rows ordered by key (one per table); composite indexes obey leftmost-prefix.', 'Functions on indexed columns and leading wildcards defeat indexes.', 'SQL for integrity and relations, NoSQL for scale/shape; CAP: under partition choose consistency or availability.'] },
  ],
},
{
  id: 'classes-objects-basics', title: 'Classes & Objects from Zero', minutes: 19, part: 'Part 4 · OOP & Design',
  summary: 'Class, object, constructor, self and this, static members, references and your first inheritance, one small step at a time.',
  blocks: [
    { t: 'h', text: 'The problem objects solve' },
    { t: 'p', text: "Say you track students. You could keep one list of names and another list of marks, and hope position 3 in both is the same person. It gets fragile fast. **Object-oriented programming** (OOP) keeps the data about one thing, together with the actions on that data, in one bundle." },
    { t: 'analogy', title: 'In real life', text: "A **class** is the blank admission form: it says which fields exist. An **object** is one filled-in form. You can print a thousand forms from one design, and writing on Asha's form changes nothing on Ravi's." },
    { t: 'h', text: 'Your first class' },
    { t: 'code', lang: 'python', title: 'student.py', code: `class Student:
    college = "City College"          # class attribute: shared

    def __init__(self, name, marks):  # constructor
        self.name = name              # instance attributes
        self.marks = marks

    def has_passed(self):             # method
        return self.marks >= 40

asha = Student("Asha", 82)
ravi = Student("Ravi", 35)
print(asha.name, asha.has_passed())
print(ravi.name, ravi.has_passed())
print(asha.college, "|", ravi.college)

same = asha          # copies the reference, not the object
same.marks = 90
print(asha.marks)`, notes: [{ line: 1, text: 'The class: a blueprint, no student exists yet' }, { line: 4, text: 'Runs automatically when an object is created' }, { line: 5, text: 'self means "this particular object"' }, { line: 11, text: 'Creates an object, also called an instance' }, { line: 17, text: 'Two names, one object' }], output: 'Asha True\nRavi False\nCity College | City College\n90' },
      { t: 'hand', text: '`self` is just "**me**". The class has one copy of the method `has_passed`, shared by everyone. When you write `ravi.has_passed()`, Python hands Ravi in as `self`, so `self.marks` means Ravi\'s marks.' },
    { t: 'table', title: 'The vocabulary', head: ['Word', 'Meaning', 'In the code'], rows: [['**Class**', 'Blueprint for objects', '`Student`'], ['**Object / instance**', 'One real thing built from it', '`asha`, `ravi`'], ['**Attribute / field**', 'Data held by an object (its **state**)', '`name`, `marks`'], ['**Method**', 'A function that belongs to a class (its **behaviour**)', '`has_passed()`'], ['**Constructor**', 'Sets up a new object', '`__init__`'], ['**self / this**', 'The object the method was called on', '`self.marks`']] },
    { t: 'h', text: 'Objects are handled by reference' },
    { t: 'p', text: "A variable does not contain the object; it holds a **reference** to it (think: its address). Assigning one variable to another copies the reference. That is why changing `same.marks` also changed `asha.marks`." },
      { t: 'hand', text: 'An object is a TV and a variable is a remote. `same = asha` gives you a second remote for the **same TV**, not a second TV. Change the channel with either one and the picture changes for both.' },
    { t: 'diagram', kind: 'graph', title: 'Two names, one object', nodes: [{ id: 'a', label: 'asha', x: 12, y: 25, tone: 'violet' }, { id: 's', label: 'same', x: 12, y: 75, tone: 'violet' }, { id: 'o', label: 'Student: Asha, 90', x: 75, y: 50, tone: 'green' }], edges: [{ from: 'a', to: 'o', directed: true }, { from: 's', to: 'o', directed: true }] },
    { t: 'p', text: "In Java, JavaScript and Python, an object that no variable can reach any more is cleaned up automatically by the **garbage collector**. In C++ you control this yourself, and a **destructor** runs when an object is destroyed." },
      { t: 'quiz', q: 'In Python, you run `a = Student("Asha", 82)`, then `b = a`, then `b = Student("Ravi", 35)`. What is `a.name` now?', options: ['"Ravi"', 'None, because b was reassigned', '"Asha"', 'An error, because the object was replaced'], answer: 2, why: 'Reassigning b only points that name at a different object. The first object is untouched and a still refers to it.' },
    { t: 'h3', text: 'Copying an object: shallow and deep' },
    { t: 'p', text: "If assignment does not copy, how do you get a real second object? A **shallow copy** makes a new outer object but keeps pointing at the same inner objects. A **deep copy** copies the inner ones as well." },
    { t: 'code', lang: 'python', title: 'copies.py', code: `import copy

class Student:
    def __init__(self, name, subjects):
        self.name = name
        self.subjects = subjects            # a list: an inner object

asha = Student("Asha", ["Maths"])
shallow = copy.copy(asha)
deep = copy.deepcopy(asha)

asha.subjects.append("Physics")             # change the inner list
shallow.name = "Meera"                      # rebind on the copy only

print(asha.name, asha.subjects)
print(shallow.name, shallow.subjects)
print(deep.name, deep.subjects)`, notes: [{ line: 9, text: 'New object, same list inside' }, { line: 10, text: 'New object and a new list' }, { line: 12, text: 'The shallow copy sees this change, the deep copy does not' }], output: "Asha ['Maths', 'Physics']\nMeera ['Maths', 'Physics']\nAsha ['Maths']" },
    { t: 'diagram', kind: 'graph', title: 'Who points at which list', nodes: [{ id: 'a', label: 'asha', x: 12, y: 15, tone: 'violet' }, { id: 's', label: 'shallow', x: 12, y: 50, tone: 'violet' }, { id: 'd', label: 'deep', x: 12, y: 85, tone: 'violet' }, { id: 'l1', label: "list: Maths, Physics", x: 80, y: 30, tone: 'green' }, { id: 'l2', label: 'list: Maths', x: 80, y: 85, tone: 'amber' }], edges: [{ from: 'a', to: 'l1', label: 'subjects', directed: true }, { from: 's', to: 'l1', label: 'subjects', directed: true }, { from: 'd', to: 'l2', label: 'subjects', directed: true }] },
    { t: 'h3', text: 'Passing objects to functions' },
    { t: 'p', text: "Java, Python and JavaScript pass the **reference by value**: the function gets its own copy of the reference. Changing the object through it is visible to the caller. Pointing the parameter at a new object is not." },
    { t: 'code', lang: 'javascript', title: 'passing.js', code: `function add10(student)  { student.marks += 10; }
function replace(student) { student = { marks: 0 }; }

const ravi = { marks: 35 };
add10(ravi);
console.log(ravi.marks);
replace(ravi);
console.log(ravi.marks);`, notes: [{ line: 1, text: 'Reaches the same object and changes it' }, { line: 2, text: 'Only rebinds the local name' }], output: '45\n45' },
    { t: 'h', text: 'The same class in Java and JavaScript' },
    { t: 'codetabs', tabs: [
      { label: 'Java', lang: 'java', code: `class Student {
    static String college = "City College";  // one per class
    String name;                             // one per object
    int marks;

    Student(String name, int marks) {        // constructor
        this.name = name;
        this.marks = marks;
    }

    boolean hasPassed() {
        return marks >= 40;
    }
}
// Student asha = new Student("Asha", 82);` },
      { label: 'JavaScript', lang: 'javascript', code: `class Student {
  static college = 'City College';   // one per class

  constructor(name, marks) {
    this.name = name;
    this.marks = marks;
  }

  hasPassed() {
    return this.marks >= 40;
  }
}
// const asha = new Student('Asha', 82);` }] },
    { t: 'callout', kind: 'remember', title: 'Static members', text: "A **static** field or method belongs to the class itself, not to any one object. There is one shared copy, and you reach it through the class name (`Student.college`). A static method has no `this`, so it cannot use instance fields directly." },
    { t: 'table', title: 'Kinds of constructor', head: ['Kind', 'Takes', 'Used for'], rows: [['**Default**', 'Nothing', 'Supplied by Java and C++ only if you write no constructor'], ['**Parameterised**', 'Values', 'The usual case: `new Student("Asha", 82)`'], ['**Copy**', 'Another object of the same class', 'Making a duplicate; common in C++']] },
    { t: 'h3', text: 'Three kinds of method' },
    { t: 'code', lang: 'python', title: 'method_kinds.py', code: `class Student:
    count = 0

    def __init__(self, name):
        self.name = name
        Student.count += 1

    def greet(self):                 # instance method: needs an object
        return "Hi " + self.name

    @classmethod
    def from_csv(cls, line):         # receives the class itself
        return cls(line.split(",")[0])

    @staticmethod
    def is_pass(marks):              # receives neither
        return marks >= 40

a = Student("Asha")
b = Student.from_csv("Ravi,35")
print(b.greet(), "|", Student.count, "|", Student.is_pass(35))`, notes: [{ line: 6, text: 'One shared counter, updated through the class name' }, { line: 11, text: 'Often used as an alternative constructor' }, { line: 15, text: 'A plain function that lives in the class for tidiness' }], output: 'Hi Ravi | 2 | False' },
    { t: 'h', text: 'Inheritance: building on an existing class' },
    { t: 'p', text: "**Inheritance** lets a new class start with everything an existing class has. The original is the **parent** (base, superclass) and the new one is the **child** (derived, subclass). The child can add things, or **override** a method, which means replacing the parent's version with its own." },
    { t: 'code', lang: 'python', title: 'accounts.py', code: `class Account:
    def __init__(self, owner, balance):
        self.owner = owner
        self.balance = balance

    def monthly_interest(self):
        return 0

    def describe(self):
        return f"{self.owner}: interest {self.monthly_interest()}"

class SavingsAccount(Account):             # is-a Account
    def __init__(self, owner, balance, rate_percent):
        super().__init__(owner, balance)   # run the parent setup
        self.rate_percent = rate_percent

    def monthly_interest(self):            # override
        return self.balance * self.rate_percent // 1200

accounts = [Account("Asha", 12000), SavingsAccount("Ravi", 12000, 6)]
for account in accounts:
    print(account.describe())`, notes: [{ line: 12, text: 'The name in brackets is the parent' }, { line: 14, text: 'super() reaches the parent class' }, { line: 17, text: 'Same method name, new behaviour' }, { line: 22, text: 'describe() is inherited, yet calls the child method' }], output: 'Asha: interest 0\nRavi: interest 60' },
    { t: 'diagram', kind: 'tree', title: 'A small class hierarchy', root: { label: 'Account', sub: 'owner, balance, describe()', children: [{ label: 'SavingsAccount', sub: 'adds rate, overrides interest' }, { label: 'CurrentAccount', sub: 'could add an overdraft limit' }] } },
    { t: 'table', title: 'Access modifiers (Java)', head: ['Modifier', 'Same class', 'Subclass', 'Everyone'], rows: [['`private`', 'Yes', 'No', 'No'], ['*(none)*', 'Yes', 'Same package only', 'Same package only'], ['`protected`', 'Yes', 'Yes', 'Same package only'], ['`public`', 'Yes', 'Yes', 'Yes']] },
    { t: 'hand', text: "A package in Java is a named folder of related classes. You do not need more than that to read the table." },
    { t: 'quiz', q: 'In the Python example, why does Ravi print an interest of 60 although describe() is written only in Account?', options: ['describe() was copied and edited', 'self is the SavingsAccount object, so its own monthly_interest runs', 'Account.monthly_interest returns 60', 'super() runs for every method'], answer: 1, why: 'The method is looked up on the actual object at run time. This is polymorphism, which the next lecture explores.' },
    { t: 'h', text: 'Common mistakes' },
    { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [['All objects share one list', 'The list was defined in the class body, not in `__init__`', 'Create it as `self.items = []` in the constructor'], ['`TypeError: ... takes 0 positional arguments but 1 was given`', 'The method is missing `self`', 'Make `self` the first parameter'], ['Java: constructor never runs', 'You wrote `void Student()`, which is an ordinary method', 'A constructor has no return type'], ['Java: two equal-looking objects are not `==`', '`==` compares references', 'Override `equals` (and `hashCode`) and call `equals`'], ['`Cannot read properties of undefined` inside a JavaScript method', 'The method was passed around and lost its `this`', 'Use `obj.method.bind(obj)` or an arrow function']] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Write a `Counter` class with a constructor that sets `value` to 0 and a method `tick()` that adds 1. Make two counters, tick the first twice and the second once. A correct result prints 2 and 1. If you get 3 for both, you stored the number on the class instead of on `self`." },
    { t: 'qa', title: 'Interview round: class basics', items: [
      { q: 'Class vs object?', a: 'A class is the definition of fields and methods; an object is a specific instance created from it with its own state in memory.' },
      { q: 'What is a constructor?', a: 'A special method that initialises a new object. In Java it has the class name and no return type; if you write none, a default no-argument one is provided.' },
      { q: 'Instance vs static members?', a: 'Instance members exist per object; static members exist once per class and are shared by all objects.' },
      { q: 'Shallow copy vs deep copy?', a: 'A shallow copy makes a new outer object but its fields still reference the same inner objects. A deep copy duplicates the inner objects too.' } ] },
    { t: 'keypoints', items: ['Class = blueprint, object = instance with its own state.', 'The constructor sets up the object; self or this refers to it.', 'Variables hold references, so two names can point at one object.', 'Static members belong to the class.', 'A child class inherits from a parent and can override its methods.'] },
  ],
},
{
  id: 'oop-pillars-solid', title: 'OOP Pillars & SOLID Principles', minutes: 31, part: 'Part 4 · OOP & Design',
  summary: 'Encapsulation, abstraction, inheritance, polymorphism in real code, then SOLID with a bad version and a good version of each.',
  blocks: [
    { t: 'h', text: 'Objects: bundling data with behaviour' },
    { t: 'p', text: "You now know classes, objects and inheritance from the previous lecture. OOP is usually summarised as four ideas, called pillars. The aim is not to use classes everywhere. It is to manage complexity by giving each piece of data one clear owner." },
    { t: 'cards', items: [{ title: 'Encapsulation', text: 'Hide state, expose a small safe interface.' }, { title: 'Abstraction', text: 'Show *what* it does, hide *how*.' }, { title: 'Inheritance', text: 'Reuse and specialise an existing type (is-a).' }, { title: 'Polymorphism', text: 'Same call, different behaviour depending on the object.' }] },
    { t: 'analogy', title: 'In real life', text: "An ATM. The cash and the ledger are locked inside (encapsulation). You see four or five buttons, not the machinery (abstraction). A newer model starts from the older design and adds deposit (inheritance). Press Withdraw on any bank's machine and each does it its own way (polymorphism)." },
    { t: 'h', text: 'Encapsulation' },
    { t: 'p', text: "Protect an object's **invariants**, the rules that must always be true (a balance is never negative). If `balance` is a public field anyone can set it to −1,000,000. Make it private, and let only methods that enforce the rules change it." },
    { t: 'codetabs', tabs: [
      { label: 'Java', lang: 'java', code: `public class BankAccount {
    private long balancePaise;                 // hidden state

    public BankAccount(long openingPaise) {
        if (openingPaise < 0) throw new IllegalArgumentException();
        this.balancePaise = openingPaise;
    }
    public void withdraw(long paise) {
        if (paise <= 0 || paise > balancePaise)
            throw new IllegalStateException("invalid withdrawal");
        balancePaise -= paise;                 // never negative
    }
    public long balance() { return balancePaise; }   // read-only view
}`, notes: [{ line: 2, text: 'private: only this class can touch it' }, { line: 9, text: 'All rules live in one place' }, { line: 13, text: 'Getter without a setter = read-only' }] },
      { label: 'Python', lang: 'python', code: `class BankAccount:
    def __init__(self, opening_paise: int):
        if opening_paise < 0:
            raise ValueError("negative")
        self._balance = opening_paise      # _ means "internal"

    def withdraw(self, paise: int) -> None:
        if paise <= 0 or paise > self._balance:
            raise ValueError("invalid withdrawal")
        self._balance -= paise

    @property
    def balance(self) -> int:              # read-only attribute
        return self._balance`, notes: [{ line: 5, text: 'Python relies on convention (_x); __x does name-mangling, still not true privacy' }, { line: 12, text: '@property gives attribute syntax with method control' }] },
      { label: 'JavaScript', lang: 'javascript', code: `class BankAccount {
  #balance;                          // truly private (ES2022)

  constructor(openingPaise) {
    if (openingPaise < 0) throw new RangeError('negative');
    this.#balance = openingPaise;
  }
  withdraw(paise) {
    if (paise <= 0 || paise > this.#balance) throw new RangeError();
    this.#balance -= paise;
  }
  get balance() { return this.#balance; }
}

const acc = new BankAccount(5000);
// acc.#balance  -> SyntaxError: private field` , notes: [{ line: 2, text: '# fields are enforced by the language, not a convention' }, { line: 12, text: 'Getter only: assigning acc.balance fails (a TypeError in strict mode)' }] }] },
    { t: 'h', text: 'Abstraction: interface vs implementation' },
    { t: 'p', text: "You drive a car with a steering wheel and pedals; you do not need to know about the fuel injector. In code, abstraction is an **interface** or **abstract class** that states the contract while concrete classes decide the how. Encapsulation hides *data*; abstraction hides *complexity*." },
    { t: 'table', title: 'Abstract class vs interface (Java flavour)', head: ['', 'Abstract class', 'Interface'], rows: [['State (fields)', 'Yes', 'Only constants'], ['Constructors', 'Yes', 'No'], ['Inheritance', 'Single class only', 'A class can implement many'], ['Methods', 'Abstract + concrete', 'Abstract + `default` / static'], ['Use when', 'Related classes share code/state ("is-a")', 'Unrelated classes share a capability ("can-do": `Comparable`, `Runnable`)']] },
    { t: 'h', text: 'Inheritance and polymorphism' },
    { t: 'p', text: "A subclass reuses and extends a parent. **Polymorphism** is the payoff: code written against the parent type works with any child, and the right method is chosen while the program runs (**dynamic dispatch**; C++ and Java typically use a per-class table of method addresses). **Compile time** is when code is translated; **runtime** is when it runs. Compile-time flavour = method **overloading**; runtime flavour = method **overriding**." },
      { t: 'hand', text: 'Polymorphism in everyday words: you press **play**, and a song app plays audio while a video app plays a film. You gave one instruction. The thing receiving it decided what it meant. Your code can say `pay()` the same way, without asking which kind of payment it holds.' },
    { t: 'code', lang: 'java', title: 'Payments.java — runtime polymorphism', code: `interface PaymentMethod {
    void pay(long paise);
}

class UpiPayment implements PaymentMethod {
    public void pay(long paise) { System.out.println("UPI: " + paise); }
}
class CardPayment implements PaymentMethod {
    public void pay(long paise) { System.out.println("Card: " + paise); }
}

public class Checkout {
    static void complete(PaymentMethod m, long paise) {
        m.pay(paise);                 // which pay()? decided at runtime
    }
    public static void main(String[] args) {
        complete(new UpiPayment(), 49900);
        complete(new CardPayment(), 120000);
    }
}`, notes: [{ line: 1, text: 'Abstraction: the contract' }, { line: 13, text: 'Depends only on the interface, never on concrete classes' }, { line: 14, text: 'Dynamic dispatch picks UpiPayment.pay or CardPayment.pay from the real object type' }], output: 'UPI: 49900\nCard: 120000' },
    { t: 'code', lang: 'java', title: 'Calculator.java: overloading', code: `class Calculator {
    int add(int a, int b)           { return a + b; }
    int add(int a, int b, int c)    { return a + b + c; }
    double add(double a, double b)  { return a + b; }
}`, notes: [{ line: 2, text: 'Same name, chosen by the arguments you pass' }, { line: 4, text: 'The compiler decides, before the program runs' }] },
    { t: 'h3', text: 'The same idea in C++: the virtual keyword' },
    { t: 'p', text: "In Java and Python, overridden methods are chosen by the real object automatically. In C++ you must mark the parent method **virtual**. Without it, the choice is made from the type of the pointer." },
    { t: 'code', lang: 'cpp', title: 'virtual_demo.cpp', code: `#include <iostream>

struct Animal {
    virtual const char* sound() const { return "..."; }
    const char* kind() const          { return "animal"; }
    virtual ~Animal() = default;
};
struct Dog : Animal {
    const char* sound() const override { return "Woof"; }
    const char* kind() const           { return "dog"; }
};

int main() {
    Dog dog;
    Animal* pet = &dog;
    std::cout << pet->sound() << "\\n";
    std::cout << pet->kind() << "\\n";
}`, notes: [{ line: 4, text: 'virtual: decide at run time from the real object' }, { line: 6, text: 'A base class used this way needs a virtual destructor' }, { line: 9, text: 'override asks the compiler to check that something is really overridden' }, { line: 17, text: 'Not virtual, so the pointer type (Animal) wins' }], output: 'Woof\nanimal' },
    { t: 'diagram', kind: 'flow', title: 'How pet->sound() finds Dog', direction: 'row', caption: 'The usual implementation: each object with virtual methods carries a hidden pointer to its class table (the vtable).', steps: [{ label: 'pet', sub: 'type Animal*', tone: 'violet' }, { label: 'Dog object', sub: 'hidden vtable pointer', tone: 'cyan' }, { label: 'Dog vtable', sub: 'entry for sound()', tone: 'amber' }, { label: 'Dog::sound', sub: 'runs, returns Woof', tone: 'green' }], edges: ['points to', 'follow', 'call'] },
    { t: 'h3', text: 'Abstract classes and the diamond in Python' },
    { t: 'code', lang: 'python', title: 'abstract_and_mro.py', code: `from abc import ABC, abstractmethod

class Device(ABC):
    @abstractmethod
    def start(self): ...

class Printer(Device):
    def start(self): return "printer warming up"

class Scanner(Device):
    def start(self): return "scanner calibrating"

class AllInOne(Printer, Scanner):       # the diamond
    pass

try:
    Device()
except TypeError:
    print("cannot create an abstract class")

print(AllInOne().start())
print([c.__name__ for c in AllInOne.__mro__])`, notes: [{ line: 4, text: 'Every concrete child must supply this method' }, { line: 13, text: 'Two parents that share a grandparent' }, { line: 22, text: 'The method resolution order: Python searches left to right' }], output: "cannot create an abstract class\nprinter warming up\n['AllInOne', 'Printer', 'Scanner', 'Device', 'ABC', 'object']" },
    { t: 'table', title: 'What can and cannot be overridden (Java)', head: ['Member', 'Overridden?', 'Why'], rows: [['Ordinary instance method', 'Yes', 'Chosen by the object at run time'], ['`static` method', 'No, only **hidden**', 'It belongs to the class, so the reference type decides'], ['`private` method', 'No', 'The child cannot see it'], ['`final` method', 'No', 'Declared as not changeable'], ['Constructor', 'No', 'Not inherited; the child calls it with `super(...)`'], ['Field', 'No, only hidden', 'Fields are not dispatched at run time']] },
    { t: 'h3', text: 'Composition: build from parts' },
    { t: 'code', lang: 'javascript', title: 'composition.js', code: `class Engine   { start() { return 'petrol engine on'; } }
class Electric { start() { return 'motor on'; } }

class Car {
  constructor(powerUnit) { this.powerUnit = powerUnit; }  // has-a
  start() { return this.powerUnit.start(); }              // delegate
}

console.log(new Car(new Engine()).start());
console.log(new Car(new Electric()).start());`, notes: [{ line: 5, text: 'The part is handed in, not inherited' }, { line: 6, text: 'The car passes the work to its part' }], output: 'petrol engine on\nmotor on' },
    { t: 'compare', left: { title: 'Inheritance (is-a)', tone: 'neutral', items: ['Tight coupling to the parent', 'A change in the parent can break children (fragile base class)', 'Good for true taxonomy: `Dog` is an `Animal`'] }, right: { title: 'Composition (has-a)', tone: 'good', items: ['Assemble behaviour from small parts', 'Swap parts at runtime', '**Prefer composition over inheritance** — the standard advice'] } },
    { t: 'callout', kind: 'interview', title: 'Overloading vs overriding', text: "**Overloading**: same method name, different parameters, same class — resolved at compile time. **Overriding**: subclass redefines a parent's method with the same signature — resolved at runtime. Also: Java has no multiple inheritance of classes (diamond problem) but allows multiple interfaces; Python uses the MRO (C3 linearisation)." },
    { t: 'quiz', q: 'Which statement about runtime polymorphism is true?', options: ['It is resolved by the compiler using the declared type', 'It requires method overloading', 'The method executed depends on the actual object type', 'It only works with abstract classes'], answer: 2, why: 'Dynamic dispatch looks at the real object at runtime; it works with interfaces, abstract classes or plain overridden methods.' },
    { t: 'table', title: 'Two words that judge any design', head: ['Word', 'Meaning', 'You want'], rows: [['**Cohesion**', 'How closely the things inside one class belong together', 'High'], ['**Coupling**', 'How much one class depends on the insides of another', 'Low']] },
    { t: 'h', text: 'SOLID: five rules for code that survives change' },
    { t: 'p', text: "Coined by Robert C. Martin. They are guidelines, not laws — but interviewers love them, and they genuinely reduce pain in growing codebases." },
    { t: 'h3', text: 'S — Single Responsibility' },
    { t: 'p', text: "A class should have **one reason to change**. If the same class changes when the tax rule changes *and* when the email template changes, it is doing two jobs." },
    { t: 'codetabs', tabs: [
      { label: 'Bad', lang: 'javascript', code: `class Invoice {
  constructor(items) { this.items = items; }
  total() { return this.items.reduce((s, i) => s + i.price*i.qty, 0); }
  printPdf()   { /* layout + PDF library code */ }
  saveToDb()   { /* SQL queries */ }
  emailToUser(){ /* SMTP code */ }
}` },
      { label: 'Good', lang: 'javascript', code: `class Invoice {
  constructor(items) { this.items = items; }
  total() { return this.items.reduce((s, i) => s + i.price*i.qty, 0); }
}
class InvoicePdfRenderer { render(invoice) { /* ... */ } }
class InvoiceRepository  { save(invoice)   { /* ... */ } }
class InvoiceMailer      { send(invoice, to) { /* ... */ } }` }] },
    { t: 'h3', text: 'O — Open/Closed' },
    { t: 'p', text: "Open for **extension**, closed for **modification**: add new behaviour by adding code, not by editing tested code. The tell-tale smell is a growing `if/else` or `switch` on type." },
    { t: 'codetabs', tabs: [
      { label: 'Bad', lang: 'python', code: `def discount(order, kind):
    if kind == "regular":
        return 0
    elif kind == "student":
        return order.total * 0.10
    elif kind == "festival":   # each new offer edits this
        return order.total * 0.20` },
      { label: 'Good', lang: 'python', code: `from abc import ABC, abstractmethod

class Discount(ABC):
    @abstractmethod
    def apply(self, total: float) -> float: ...

class NoDiscount(Discount):
    def apply(self, total): return 0
class StudentDiscount(Discount):
    def apply(self, total): return total * 0.10
class FestivalDiscount(Discount):   # new offer = new class
    def apply(self, total): return total * 0.20

def checkout(total: float, discount: Discount) -> float:
    return total - discount.apply(total)` }] },
    { t: 'h3', text: 'L — Liskov Substitution' },
    { t: 'p', text: "Anywhere you use a parent, you must be able to use a child **without surprises**. The classic violation: `Square extends Rectangle`. Set width and height independently on a Rectangle and `area = w*h`; a Square must keep them equal, so code that works for any Rectangle breaks for a Square." },
    { t: 'code', lang: 'java', title: 'LiskovViolation.java', code: `class Rectangle {
    protected int w, h;
    void setWidth(int w)  { this.w = w; }
    void setHeight(int h) { this.h = h; }
    int area() { return w * h; }
}
class Square extends Rectangle {
    @Override void setWidth(int w)  { this.w = w; this.h = w; }
    @Override void setHeight(int h) { this.w = h; this.h = h; }
}

public class LiskovViolation {
    static void resize(Rectangle r) {
        r.setWidth(5);
        r.setHeight(4);
        System.out.println(r.area());    // caller expects 20
    }
    public static void main(String[] args) {
        resize(new Rectangle());
        resize(new Square());
    }
}`, notes: [{ line: 8, text: 'Surprise: setting the width also changes the height' }, { line: 16, text: 'Code written for Rectangle assumes 5 x 4' }, { line: 20, text: 'A Square in its place breaks that assumption' }], output: '20\n16' },
    { t: 'hand', text: "Fix: keep Square and Rectangle separate behind a 'Shape' interface (each implements area()). 'Is-a' holds in real life, not necessarily in behaviour. Inherit only when the behaviour is truly compatible." },
      { t: 'quiz', q: '`Bird` has a `fly()` method. `Penguin extends Bird` and makes `fly()` throw an error. Which SOLID principle is broken?', options: ['Liskov Substitution', 'Single Responsibility', 'Open/Closed', 'Dependency Inversion'], answer: 0, why: 'Code that works with any Bird will fail when handed a Penguin, so the child cannot stand in for the parent.' },
    { t: 'h3', text: 'I — Interface Segregation' },
    { t: 'p', text: "Many small, specific interfaces beat one fat interface. Do not force a class to implement methods it cannot support." },
    { t: 'compare', left: { title: 'Bad: one fat interface', tone: 'bad', lang: 'java', code: `interface Worker {
  void code();
  void test();
  void manageTeam();
}
class Intern implements Worker {
  public void code() {}
  public void test() {}
  public void manageTeam() {
    throw new UnsupportedOperationException();
  }
}` }, right: { title: 'Good: role interfaces', tone: 'good', lang: 'java', code: `interface Coder   { void code(); }
interface Tester  { void test(); }
interface Manager { void manageTeam(); }

class Intern implements Coder, Tester {
  public void code() {}
  public void test() {}
}
class TechLead implements Coder, Manager {
  public void code() {}
  public void manageTeam() {}
}` } },
    { t: 'h3', text: 'D — Dependency Inversion' },
    { t: 'p', text: "High-level logic should depend on **abstractions**, not on concrete low-level details; the details are *injected* from outside. This is what makes code testable: swap the real database or mail server for a fake." },
      { t: 'hand', text: 'Think of a wall socket. Your charger does not wire itself to one particular power station. It asks for "something with this plug shape", and anything that fits will do. Here the plug shape is "has a `send` method".' },
    { t: 'codetabs', tabs: [
      { label: 'Bad', lang: 'javascript', code: `import { SmtpClient } from './smtp.js';

class SignupService {
  constructor() { this.mailer = new SmtpClient('smtp.gmail.com'); }  // fixed
  register(user) {
    // ... save user ...
    this.mailer.send(user.email, 'Welcome!');   // needs real SMTP
  }
}` },
      { label: 'Good', lang: 'javascript', code: `class SignupService {
  constructor(mailer) { this.mailer = mailer; }   // has send()
  register(user) {
    // ... save user ...
    this.mailer.send(user.email, 'Welcome!');
  }
}

// production
new SignupService(new SmtpClient('smtp.gmail.com'));
// test
const sent = [];
new SignupService({ send: (to, msg) => sent.push({ to, msg }) });` }] },
      { t: 'diagram', kind: 'graph', title: 'Dependency inversion: both sides point at the contract', nodes: [{ id: 's', label: 'SignupService', x: 12, y: 50, tone: 'violet' }, { id: 'm', label: 'Mailer contract: send()', x: 50, y: 50, tone: 'amber' }, { id: 'r', label: 'SmtpClient (production)', x: 86, y: 15, tone: 'green' }, { id: 'f', label: 'Fake mailer (tests)', x: 86, y: 85, tone: 'cyan' }], edges: [{ from: 's', to: 'm', label: 'uses', directed: true }, { from: 'r', to: 'm', label: 'fulfils', directed: true }, { from: 'f', to: 'm', directed: true }], caption: 'SignupService never names a concrete mailer. In JavaScript the contract is simply "an object with send()".' },
    { t: 'table', title: 'SOLID one-page summary', head: ['Letter', 'Rule', 'Smell it fixes', 'One-liner'], rows: [['**S**', 'Single Responsibility', 'God classes', 'One reason to change'], ['**O**', 'Open/Closed', 'Giant if/else on type', 'Extend by adding, not editing'], ['**L**', 'Liskov Substitution', 'Subclass that throws or surprises', 'Children must honour the parent contract'], ['**I**', 'Interface Segregation', 'Empty / throwing methods', 'Small focused interfaces'], ['**D**', 'Dependency Inversion', '`new` everywhere, untestable code', 'Depend on abstractions, inject details']] },
    { t: 'h', text: 'Common mistakes' },
    { t: 'table', title: 'Smell, why it hurts, fix', head: ['Smell', 'Why it hurts', 'Fix'], rows: [['A getter and setter for every field', 'The data is as exposed as before', 'Offer actions (`withdraw`) with rules'], ['Inheriting only to reuse two methods', 'The child gets everything else too, and is not really an "is-a"', 'Hold the other object and delegate'], ['Hierarchy five levels deep', 'One change ripples everywhere', 'Flatten it; compose'], ['`if type == ...` chains next to subclasses', 'Polymorphism is being bypassed', 'Move the behaviour into the classes'], ['An interface for every single class', 'Extra files with no benefit', 'Add one when there is a second implementation, or a test needs a fake']] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Write a `Shape` base with an `area()` method, plus `Rectangle` and `Circle`. Loop over a list holding one of each and add up the areas. A correct solution for a 3 by 4 rectangle and a circle of radius 1 prints about **15.14**, and adding a `Triangle` class requires **no change** to the loop." },
    { t: 'qa', title: 'Interview round: OOP and SOLID', items: [
      { q: 'Explain the four pillars of OOP with one example each.', a: 'Encapsulation: a BankAccount hides its balance behind validated methods. Abstraction: a PaymentMethod interface hides how payment happens. Inheritance: SavingsAccount extends Account to reuse its code. Polymorphism: calling pay() on a PaymentMethod runs UPI or card logic depending on the real object.' },
      { q: 'Abstraction vs encapsulation?', a: 'Abstraction is about design: exposing only what is relevant and hiding complexity (interfaces, abstract classes). Encapsulation is about implementation: hiding data and protecting invariants behind access control.' },
      { q: 'Why prefer composition over inheritance?', a: 'Inheritance couples child to parent internals and is fixed at compile time; composition lets you assemble and swap behaviour at runtime, avoids deep hierarchies and the fragile base class problem.' },
      { q: 'What is the diamond problem?', a: 'When a class inherits from two classes that share a common ancestor, it is ambiguous which version of an inherited method to use. Java forbids multiple class inheritance (interfaces with default methods need an explicit override); C++ uses virtual inheritance; Python resolves via MRO.' },
      { q: 'Give an example that breaks the Liskov Substitution Principle.', a: 'Square extending Rectangle with setters that keep sides equal, or a ReadOnlyList subclass whose add() throws. Code using the base type breaks when given the subtype.' },
      { q: 'How does dependency injection relate to Dependency Inversion?', a: 'Dependency Inversion is the principle (depend on abstractions). Dependency Injection is the technique of supplying those dependencies from outside through constructors/parameters, often assisted by a container such as Spring.' } ] },
    { t: 'keypoints', items: ['Encapsulation protects invariants; abstraction hides complexity; inheritance is is-a reuse; polymorphism picks behaviour at runtime.', 'Prefer composition over inheritance.', 'SRP: one reason to change. OCP: extend, do not edit. LSP: subtypes must be substitutable.', 'ISP: small interfaces. DIP: depend on abstractions and inject them.', 'SOLID is a guide for managing change, not a checklist to apply blindly.'] },
  ],
},
{
  id: 'design-patterns', title: 'Design Patterns: Singleton, Factory, Observer, Strategy', minutes: 27, part: 'Part 4 · OOP & Design',
  summary: 'Four patterns you will actually meet in code and interviews, with working implementations and when not to use them.',
  blocks: [
    { t: 'h', text: 'What is a design pattern?' },
    { t: 'p', text: "A design pattern is a **named, reusable solution to a recurring design problem** — not a library you import, but a shape you recognise. The 1994 book by the 'Gang of Four' catalogued 23 of them in three families. Knowing the names gives your team a shared vocabulary: 'make that a Strategy' replaces a ten-minute explanation." },
    { t: 'cards', items: [{ title: 'Creational', text: 'How objects get created: Singleton, Factory, Builder, Prototype.' }, { title: 'Structural', text: 'How objects are composed: Adapter, Decorator, Facade, Proxy.' }, { title: 'Behavioural', text: 'How objects talk and share work: Observer, Strategy, Command, State, Iterator.' }] },
    { t: 'analogy', title: 'In real life', text: "Chess openings have names. Saying 'we are playing the Sicilian' tells a player the shape of the position in one word, and they still have to play the moves well. Design patterns are named shapes of the same kind." },
    { t: 'h', text: 'Singleton: exactly one instance' },
    { t: 'p', text: "Guarantee a class has only one instance and give a global access point: a config object, a logger, a connection pool. The trick is a private constructor (so outsiders cannot use `new`) plus a static method that returns the one instance. *Thread-safe* means it still works when several threads call it at once." },
    { t: 'codetabs', tabs: [
      { label: 'Java (thread-safe)', lang: 'java', code: `public class AppConfig {
    private static volatile AppConfig instance;

    private AppConfig() { /* load files, env vars */ }

    public static AppConfig getInstance() {
        if (instance == null) {   // 1st check: no lock
            synchronized (AppConfig.class) {
                if (instance == null) {   // 2nd check: locked
                    instance = new AppConfig();
                }
            }
        }
        return instance;
    }
}`, notes: [{ line: 2, text: 'volatile prevents a half-constructed object being seen by another thread' }, { line: 4, text: 'Private constructor: nobody else can call new' }, { line: 7, text: 'Double-checked locking avoids locking on every call' }] },
      { label: 'JavaScript (module)', lang: 'javascript', code: `// config.js — ES modules are evaluated once and cached,
// so exporting an instance IS a singleton.
class Config {
  constructor() { this.env = process.env.NODE_ENV ?? 'development'; }
}
export default new Config();

// anywhere: import config from './config.js'  -> same object everywhere`, notes: [{ line: 6, text: 'The module cache gives you one instance for free' }] },
      { label: 'Python', lang: 'python', code: `class Settings:
    _instance = None

    def __new__(cls):
        if cls._instance is None:
            cls._instance = super().__new__(cls)
            cls._instance.debug = False
        return cls._instance

a, b = Settings(), Settings()
print(a is b)   # True`, notes: [{ line: 4, text: '__new__ runs before __init__ and controls object creation' }], output: 'True' }] },
      { t: 'hand', text: 'Why check twice? The first check is the quick glance: "is it already built? then take it". The second is for two threads that both glanced at an empty shelf at the same time. They enter the locked room one after the other, and the second must look again, or it would build a second copy.' },
    { t: 'callout', kind: 'warn', title: 'Singleton is the most over-used pattern', text: "It is a global variable in a suit: hidden dependencies, hard to test (state leaks between tests), problematic with multiple threads or processes. Prefer creating one object at startup and **injecting** it. Use a true singleton only for things that are genuinely unique, such as a connection pool or logger." },
    { t: 'diagram', kind: 'flow', title: 'Double-checked locking with two threads', direction: 'col', steps: [{ label: 'A and B both see no instance', sub: 'first check, no lock', tone: 'violet' }, { label: 'A takes the lock', sub: 'B waits outside', tone: 'cyan' }, { label: 'A checks again and creates it', sub: 'then releases the lock', tone: 'green' }, { label: 'B takes the lock and checks again', sub: 'instance exists, creates nothing', tone: 'amber' }, { label: 'Both return the same object', sub: 'later callers never lock', tone: 'green' }] },
    { t: 'h', text: 'Factory: let one place decide which class to create' },
    { t: 'p', text: "Callers ask for *something that does X*; the factory decides the concrete class. This removes `new ConcreteClass()` (and its imports) from business logic and gives you one place to add new types." },
    { t: 'code', lang: 'javascript', title: 'notifier-factory.js', code: `class EmailNotifier { send(to, m) { console.log('email ->', to, m); } }
class SmsNotifier   { send(to, m) { console.log('sms   ->', to, m); } }
class PushNotifier  { send(to, m) { console.log('push  ->', to, m); } }

const registry = {
  email: () => new EmailNotifier(),
  sms:   () => new SmsNotifier(),
  push:  () => new PushNotifier(),
};

function createNotifier(channel) {
  const make = registry[channel];
  if (!make) throw new Error('Unknown channel: ' + channel);
  return make();
}

// caller only knows the abstraction (an object with send())
const user = { preferredChannel: 'sms', contact: '98xxxxxx12' };
createNotifier(user.preferredChannel)
  .send(user.contact, 'Your OTP is 482913');`, notes: [{ line: 5, text: 'Registry map keeps the factory open for extension (add a line, no if/else chain)' }, { line: 13, text: 'Fail loudly on unknown input' }, { line: 19, text: 'Business code never mentions concrete classes' }], output: "sms   -> 98xxxxxx12 Your OTP is 482913" },
    { t: 'table', title: 'Simple Factory vs Factory Method vs Abstract Factory', head: ['Name', 'Idea', 'Example'], rows: [['Simple factory', 'One function/class with a switch that returns objects', '`createNotifier("sms")`'], ['**Factory Method**', 'Base class defines `create()`; subclasses decide the type', '`Dialog.createButton()` overridden by `WindowsDialog` / `WebDialog`'], ['**Abstract Factory**', 'Factory of *families* of related objects', 'UIFactory → (Button, Checkbox) for Dark or Light theme']] },
    { t: 'h', text: 'Observer: tell me when something happens' },
    { t: 'p', text: "One **subject** keeps a list of **observers** and notifies them all when its state changes — without knowing who they are. It is the idea behind DOM `addEventListener`, Node's `EventEmitter`, Redux subscriptions, RxJS and every pub-sub system." },
    { t: 'diagram', kind: 'seq', title: 'Observer in action', actors: ['Order (subject)', 'EmailService', 'InventoryService', 'AnalyticsService'], messages: [{ from: 1, to: 0, text: 'subscribe()' }, { from: 2, to: 0, text: 'subscribe()' }, { from: 3, to: 0, text: 'subscribe()' }, { from: 0, to: 0, text: 'status = PAID' }, { from: 0, to: 1, text: 'notify(order)' }, { from: 0, to: 2, text: 'notify(order)' }, { from: 0, to: 3, text: 'notify(order)' }] },
    { t: 'code', lang: 'javascript', title: 'observer.js', code: `class EventBus {
  #subs = new Map();               // event -> Set of callbacks

  on(event, fn) {
    if (!this.#subs.has(event)) this.#subs.set(event, new Set());
    this.#subs.get(event).add(fn);
    return () => this.#subs.get(event).delete(fn); // unsubscribe
  }
  emit(event, payload) {
    for (const fn of this.#subs.get(event) ?? []) fn(payload);
  }
}

const bus = new EventBus();
const stopEmail = bus.on('paid', (o) => console.log('email', o.id));
bus.on('paid', (o) => console.log('stock', o.id));

bus.emit('paid', { id: 'A-1001' });
stopEmail();                             // avoids a memory leak
bus.emit('paid', { id: 'A-1002' });`, notes: [{ line: 7, text: 'Returning an unsubscribe function avoids the classic leaked-listener bug' }, { line: 10, text: 'The subject loops over observers; it knows nothing about them' }, { line: 19, text: 'Observers can be removed at any time' }], output: 'email A-1001\nstock A-1001\nstock A-1002' },
    { t: 'hand', text: "The catch with Observer: observers should never rely on the order in which they are called, one slow or failing observer can affect the others, and forgetting to unsubscribe causes a memory leak. In production, a message queue (Kafka, RabbitMQ) is the big-brother version of this same idea." },
    { t: 'quiz', q: 'A UI button notifies several widgets when clicked, without knowing who they are. Which pattern is this?', options: ['Singleton', 'Factory', 'Observer', 'Strategy'], answer: 2, why: 'The button (subject) maintains a list of listeners (observers) and notifies them on events: the Observer pattern.' },
    { t: 'h', text: 'Strategy: swap the algorithm at runtime' },
    { t: 'p', text: "Put each algorithm behind a common interface and let the caller (the **context**) pick one. It replaces big if/else chains for 'how to do X' — pricing rules, sorting, payment, compression, route finding. It is Open/Closed in action." },
    { t: 'diagram', kind: 'graph', title: 'Strategy structure', nodes: [{ id: 'ctx', label: 'ShoppingCart (context)', x: 12, y: 50, tone: 'violet' }, { id: 'i', label: 'PricingStrategy.apply()', x: 50, y: 50, tone: 'amber' }, { id: 'a', label: 'NoDiscount', x: 88, y: 12, tone: 'green' }, { id: 'b', label: 'StudentDiscount', x: 88, y: 50, tone: 'green' }, { id: 'c', label: 'CouponDiscount', x: 88, y: 88, tone: 'green' }], edges: [{ from: 'ctx', to: 'i', label: 'has-a', directed: true }, { from: 'a', to: 'i', label: 'implements', directed: true }, { from: 'b', to: 'i', directed: true }, { from: 'c', to: 'i', directed: true }] },
    { t: 'code', lang: 'python', title: 'strategy.py', code: `from typing import Callable

# In Python/JS a strategy can simply be a function
PricingStrategy = Callable[[float], float]

def no_discount(total: float) -> float:      return total
def student(total: float) -> float:          return total * 0.90
def coupon(code: str) -> PricingStrategy:
    off = {"WELCOME100": 100, "DIWALI250": 250}.get(code, 0)
    return lambda total: max(0, total - off)

class ShoppingCart:
    def __init__(self, strategy: PricingStrategy = no_discount):
        self.items: list[float] = []
        self.strategy = strategy              # injected behaviour

    def add(self, price: float): self.items.append(price)
    def total(self) -> float:    return self.strategy(sum(self.items))

cart = ShoppingCart()
cart.add(800); cart.add(450)
print(cart.total())                  # 1250
cart.strategy = student
print(cart.total())                  # 1125.0
cart.strategy = coupon("DIWALI250")
print(cart.total())                  # 1000`, notes: [{ line: 4, text: 'The "interface" is just a function type' }, { line: 13, text: 'Context holds a strategy, not a type switch' }, { line: 23, text: 'Strategy can even be swapped while the program runs' }], output: '1250\n1125.0\n1000' },
      { t: 'quiz', q: 'A checkout screen lets the customer choose how the delivery fee is calculated: flat, by distance or free. The cart code should not change when a new rule is added. Which pattern fits best?', options: ['Singleton', 'Strategy', 'Adapter', 'Builder'], answer: 1, why: 'These are interchangeable ways of doing one job. Each rule goes behind the same interface and the cart simply uses whichever it is given.' },
    { t: 'h', text: 'Three more you will be asked about: Builder, Decorator, Adapter' },
    { t: 'h3', text: 'Builder: construct step by step' },
    { t: 'p', text: "When an object has many optional settings, a constructor with eight arguments is unreadable. A **builder** sets them one named step at a time." },
    { t: 'code', lang: 'javascript', title: 'builder.js', code: `class RequestBuilder {
  #req = { method: 'GET', headers: {} };
  constructor(url) { this.#req.url = url; }
  method(m) { this.#req.method = m; return this; }
  header(k, v) { this.#req.headers[k] = v; return this; }
  build() { return { ...this.#req }; }
}

const req = new RequestBuilder('/orders')
  .method('POST')
  .header('x-id', '7')
  .build();
console.log(req.method, req.url, req.headers['x-id']);`, notes: [{ line: 4, text: 'Returning this allows chaining' }, { line: 6, text: 'Hand back the finished object' }], output: 'POST /orders 7' },
    { t: 'h3', text: 'Decorator: wrap to add behaviour' },
    { t: 'p', text: "A **decorator** has the same interface as the thing it wraps, adds something, then passes the call on. You can stack several." },
      { t: 'hand', text: 'A decorator is like putting a letter into one envelope, then that into another. Each envelope can add a stamp, but from outside you still just "send the envelope". That sameness is what lets you stack as many as you like.' },
    { t: 'code', lang: 'javascript', title: 'decorator.js', code: `const plain = { send: (msg) => console.log('sending:', msg) };

const withTimestamp = (n) => ({
  send: (msg) => n.send('[10:30] ' + msg),
});
const withShout = (n) => ({
  send: (msg) => n.send(msg.toUpperCase()),
});

withShout(withTimestamp(plain)).send('Order shipped');`, notes: [{ line: 4, text: 'Add something, then delegate' }, { line: 10, text: 'The outer wrapper runs first' }], output: 'sending: [10:30] ORDER SHIPPED' },
    { t: 'h3', text: 'Adapter: make a mismatched API fit' },
    { t: 'code', lang: 'javascript', title: 'adapter.js', code: `// third-party code you cannot change: works in rupees
const oldGateway = { makePayment: (rupees) => 'paid Rs ' + rupees };

// your app expects pay(paise)
const gateway = {
  pay: (paise) => oldGateway.makePayment(paise / 100),
};

console.log(gateway.pay(49900));`, notes: [{ line: 6, text: 'Translate the name and the unit, nothing else' }], output: 'paid Rs 499' },
    { t: 'h3', text: 'Proxy and Facade' },
    { t: 'p', text: "A **proxy** stands in for an object, with the same interface, and decides whether or when the real one is called. A **facade** offers one simple method in front of several parts that would otherwise need calling in the right order." },
    { t: 'code', lang: 'javascript', title: 'proxy_and_facade.js', code: `const slowRepo = {
  find(id) { console.log('  database query for', id); return 'user' + id; },
};

function cached(repo) {                       // proxy: same interface
  const memory = new Map();
  return {
    find(id) {
      if (!memory.has(id)) memory.set(id, repo.find(id));
      return memory.get(id);
    },
  };
}

const repo = cached(slowRepo);
console.log(repo.find(7));
console.log(repo.find(7));

const stock = { reserve: () => 'stock reserved' };
const bank  = { charge:  () => 'card charged' };
const ship  = { book:    () => 'courier booked' };

const checkout = {                            // facade: one simple door
  placeOrder: () => [stock.reserve(), bank.charge(), ship.book()],
};
console.log(checkout.placeOrder().join(', '));`, notes: [{ line: 9, text: 'Only call the real object when needed' }, { line: 17, text: 'Second call is served from memory: no query line is printed' }, { line: 24, text: 'The caller no longer needs to know the three parts or their order' }], output: '  database query for 7\nuser7\nuser7\nstock reserved, card charged, courier booked' },
    { t: 'table', title: 'Names you may also be asked', head: ['Pattern', 'One line', 'Example'], rows: [['**Command**', 'Wrap a request as an object, so it can be queued or undone', 'Undo and redo in an editor'], ['**State**', 'Behaviour changes with an internal state object', 'Order: placed, paid, shipped'], ['**Iterator**', 'Walk a collection without knowing how it is stored', '`for ... of`'], ['**Template Method**', 'Parent fixes the steps; children fill some in', 'A report that always loads, formats, sends'], ['**MVC** (architectural)', 'Model holds data, View displays, Controller handles input', 'Many web frameworks']] },
    { t: 'table', title: 'Look-alikes', head: ['Pattern', 'Interface seen by caller', 'Purpose'], rows: [['**Adapter**', 'Changes it', 'Compatibility'], ['**Decorator**', 'Keeps it', 'Add behaviour'], ['**Proxy**', 'Keeps it', 'Control access (cache, lazy load, permissions)'], ['**Facade**', 'New, simpler one', 'Hide a complicated subsystem']] },
    { t: 'table', title: 'Pattern chooser', head: ['Problem you have', 'Pattern', 'Real-world example'], rows: [['Need exactly one shared instance', 'Singleton (or DI)', 'Logger, connection pool, config'], ['Object type depends on input; callers should not care', 'Factory', 'Payment gateway selector, parser per file type'], ['Many parties must react to one change', 'Observer', 'DOM events, EventEmitter, Redux, stock tickers'], ['Several interchangeable ways to do one job', 'Strategy', 'Sorting comparator, pricing rules, login methods (Google, password)'], ['Add behaviour without subclassing', 'Decorator', 'Java I/O streams, logging or retry wrappers'], ['Make an incompatible API fit', 'Adapter', 'Wrapping a third-party SDK']] },
    { t: 'callout', kind: 'tip', title: 'Do not pattern-hunt', text: "Start with the simplest code. When you notice the *pain* (a switch growing each sprint, a class impossible to test), reach for the pattern that cures it. Patterns applied up-front to a 50-line script are over-engineering, and over-engineering is also a design smell." },
    { t: 'h', text: 'Common mistakes' },
    { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [['Tests pass alone but fail together', 'A singleton keeps state between tests', 'Inject the object; make a fresh one per test'], ['An event handler runs twice, then three times', 'Subscribed again without unsubscribing', 'Keep the unsubscribe function and call it'], ['A factory with a long `switch` that everyone edits', 'Creation rules are not registered', 'Use a map from name to creator'], ['Five layers of wrappers and nobody knows what runs', 'Too many decorators', 'Keep the stack short and build it in one place'], ['A class named `...Strategy` with only one implementation', 'Pattern used before the need', 'Write the plain function until a second variant appears']] },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: "Add a `member` rule (5% off) to `strategy.py` and apply it to the cart of 800 and 450. A correct result prints `1187.5`, and the `ShoppingCart` class is not edited at all. If you had to touch the class, the algorithm has leaked into the context." },
    { t: 'qa', title: 'Interview round: design patterns', items: [
      { q: 'Name the three categories of GoF patterns with examples.', a: 'Creational (Singleton, Factory, Builder), Structural (Adapter, Decorator, Facade), Behavioural (Observer, Strategy, Command).' },
      { q: 'How do you make a Singleton thread-safe?', a: 'Eager initialisation (static field created at class load), the initialisation-on-demand holder idiom, an enum singleton in Java, or double-checked locking with a volatile field. In JS/Python, module-level instances are already created once.' },
      { q: 'Why is Singleton considered an anti-pattern by some?', a: 'It introduces hidden global state, tight coupling, makes unit tests order-dependent and hard to mock, and behaves differently across processes or class loaders. Prefer dependency injection with a single shared instance.' },
      { q: 'Strategy vs State pattern?', a: 'Structurally almost identical (context delegates to an interchangeable object). Strategy is chosen by the client for how to perform a task; State objects change themselves as the context moves between states, e.g. a vending machine.' },
      { q: 'Factory vs Abstract Factory?', a: 'A factory creates one kind of product; an abstract factory creates families of related products that must be used together (e.g. matching dark-theme button and checkbox).' },
      { q: 'Where have you seen Observer in real systems?', a: 'DOM events, Node EventEmitter, React/Redux subscriptions, RxJS, database triggers, and message brokers (pub/sub) at architecture scale.' } ] },
    { t: 'keypoints', items: ['Patterns are named solutions to recurring problems, not mandatory building blocks.', 'Singleton: one instance, but prefer injecting a single shared object.', 'Factory centralises which concrete class gets created; callers use the abstraction.', 'Observer decouples a publisher from many subscribers; always provide unsubscribe.', 'Strategy swaps algorithms behind an interface and replaces type-switch chains.'] },
  ],
},
  ],
};
