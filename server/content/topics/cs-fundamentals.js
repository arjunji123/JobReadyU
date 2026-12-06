export default {
  id: 'cs-fundamentals', title: 'CS Fundamentals', icon: '🧠', color: '#f87171', desc: 'OS, Networks, DBMS aur OOP — interview ka core.', level: 'Intermediate',
  lectures: [
{
  id: 'processes-threads', title: 'Processes, Threads & Memory Layout', minutes: 20, part: 'Part 1 · Operating Systems',
  summary: 'What an OS actually does, how a program becomes a process, and why threads are cheaper but riskier.',
  blocks: [
    { t: 'h', text: 'What does an operating system actually do?' },
    { t: 'p', text: "Your laptop has one CPU (a few cores), some RAM, a disk and a network card. Dozens of programs want them all at once. The **operating system** is the referee: it shares the hardware between programs, keeps them from trampling each other, and gives them a clean interface (system calls) so nobody has to talk to the disk controller directly." },
    { t: 'list', items: ["**Resource manager** — CPU time, memory, files, devices are handed out fairly.", "**Abstraction** — you see files and sockets, not disk sectors and NIC registers.", "**Protection** — a buggy Chrome tab cannot overwrite VS Code's memory.", "**Kernel mode vs user mode** — only the kernel runs privileged CPU instructions; your code asks it via a **system call** (`read`, `write`, `fork`, `mmap`)."] },
    { t: 'analogy', title: 'Real life me aise samjho', text: "OS ek building ka manager hai. Flats (programs) ke andar jo marzi karo, lekin bijli, paani aur lift (CPU, RAM, disk) manager ke through hi milte hain. Kisi aur ke flat me ghusne ki permission nahi." },
    { t: 'h', text: 'Program vs process' },
    { t: 'p', text: "A **program** is a file on disk — a recipe. A **process** is that recipe being cooked right now: it has its own memory, open files, registers and a unique **PID**. Run `node app.js` twice and you get two processes from one program." },
    { t: 'diagram', kind: 'layers', title: 'Memory layout of a process (high address at top)', caption: 'Stack grows down, heap grows up — the gap between them is why a runaway recursion hits a wall.', layers: [{ label: 'Kernel space', sub: 'not accessible from user code', tone: 'gray' }, { label: 'Stack', sub: 'function frames, locals, return addresses — grows downward', tone: 'pink' }, { label: '↕ free space', sub: 'unmapped until needed', tone: 'gray' }, { label: 'Heap', sub: 'malloc / new / objects — grows upward', tone: 'amber' }, { label: 'BSS', sub: 'uninitialised globals (zeroed)', tone: 'cyan' }, { label: 'Data', sub: 'initialised globals and statics', tone: 'green' }, { label: 'Text (code)', sub: 'machine instructions, read-only', tone: 'violet' }] },
    { t: 'table', title: 'Stack vs heap — the table people forget', head: ['', 'Stack', 'Heap'], rows: [['Holds', 'Locals, parameters, return addresses', 'Dynamically allocated objects'], ['Allocation', 'Automatic, just move a pointer', 'Manual (`malloc`) or GC'], ['Speed', 'Very fast, cache friendly', 'Slower, can fragment'], ['Lifetime', 'Until function returns', 'Until freed / garbage collected'], ['Failure', '**Stack overflow** (deep recursion)', '**Out of memory** / leaks'], ['Shared by threads?', 'No — each thread has its own', 'Yes — all threads share it']] },
    { t: 'hand', text: "Interview classic: 'int *p = malloc(4);' — p lives on the stack, the 4 bytes it points to live on the heap. Dono alag jagah!", tone: 'amber' },
    { t: 'h', text: 'Life of a process: the state machine' },
    { t: 'p', text: "A process is never just 'running'. It bounces between states depending on whether it has the CPU, is waiting for I/O, or is waiting its turn. The OS keeps this in a **Process Control Block (PCB)**: PID, state, program counter, saved registers, memory maps, open files, priority." },
    { t: 'diagram', kind: 'graph', title: 'Process state diagram', caption: 'Ready means "I could run if you gave me the CPU". Waiting means "don\'t even bother, I\'m blocked on I/O".', nodes: [{ id: 'new', label: 'New', x: 6, y: 50, tone: 'gray' }, { id: 'ready', label: 'Ready', x: 34, y: 50, tone: 'cyan' }, { id: 'run', label: 'Running', x: 66, y: 50, tone: 'green' }, { id: 'wait', label: 'Waiting', x: 50, y: 90, tone: 'amber' }, { id: 'term', label: 'Terminated', x: 93, y: 50, tone: 'red' }], edges: [{ from: 'new', to: 'ready', label: 'admitted', directed: true }, { from: 'ready', to: 'run', label: 'dispatch', directed: true }, { from: 'run', to: 'ready', label: 'timeout / preempt', directed: true }, { from: 'run', to: 'wait', label: 'I/O request', directed: true }, { from: 'wait', to: 'ready', label: 'I/O done', directed: true }, { from: 'run', to: 'term', label: 'exit', directed: true }] },
    { t: 'callout', kind: 'remember', title: 'Context switch', text: "When the OS takes the CPU from process A and gives it to B, it saves A's registers into A's PCB and loads B's. This is a **context switch**. It is pure overhead — no useful work happens during it — and it also pollutes CPU caches and TLB. That is why too many processes make a system slower, not faster." },
    { t: 'h', text: 'Creating processes: fork and exec' },
    { t: 'p', text: "On Unix, a new process is born by **cloning** the caller with `fork()`. The child gets a copy of the parent's memory (lazily, via copy-on-write) and then usually replaces itself with a different program using `exec()`. Your shell does exactly this every time you type a command." },
    { t: 'code', lang: 'python', title: 'fork_demo.py (Linux/macOS)', code: `import os

print(f"before fork, pid={os.getpid()}")

pid = os.fork()          # clone this process

if pid == 0:
    # child: fork returned 0
    print(f"child  pid={os.getpid()} parent={os.getppid()}")
    os.execvp("echo", ["echo", "hello from a brand new program"])
else:
    # parent: fork returned the child's PID
    os.waitpid(pid, 0)   # block until child exits
    print(f"parent pid={os.getpid()} reaped child {pid}")`, notes: [{ line: 5, text: 'One call, two returns — once in parent, once in child' }, { line: 7, text: 'fork returns 0 in the child' }, { line: 10, text: 'exec REPLACES the child\'s code; nothing after this runs' }, { line: 13, text: 'wait() collects exit status. Skip it and the child becomes a zombie' }], output: 'before fork, pid=4120\nchild  pid=4121 parent=4120\nhello from a brand new program\nparent pid=4120 reaped child 4121' },
    { t: 'table', title: 'Zombie vs orphan', head: ['Term', 'What happened', 'Fix'], rows: [['**Zombie**', 'Child finished, parent has not called `wait()` yet. Only its PCB entry lingers.', 'Parent calls `wait()`; or kill the parent so init reaps it'], ['**Orphan**', 'Parent died first while child still runs. `init`/`systemd` (PID 1) adopts it.', 'Nothing needed — it is adopted automatically']] },
    { t: 'h', text: 'Threads: many workers, one house' },
    { t: 'p', text: "A **thread** is a unit of execution *inside* a process. Threads of the same process share code, heap, globals and open files, but each has its own **stack, registers and program counter**. That sharing is the whole point — and the whole danger." },
    { t: 'compare', left: { title: 'Process', tone: 'neutral', items: ['Own address space', 'Heavy to create, heavy context switch', 'Talks via IPC (pipes, sockets, shared memory)', 'A crash stays inside it — isolation'] }, right: { title: 'Thread', tone: 'neutral', items: ['Shares address space with siblings', 'Light to create, cheap switch', 'Talks by just reading shared variables', 'One bad thread can crash the whole process'] } },
    { t: 'diagram', kind: 'graph', title: 'What threads share and what they own', nodes: [{ id: 'p', label: 'Process', x: 50, y: 12, tone: 'violet' }, { id: 'shared', label: 'Shared: code, heap, globals, files', x: 50, y: 48, tone: 'green' }, { id: 't1', label: 'Thread 1 (stack, regs, PC)', x: 14, y: 88, tone: 'pink' }, { id: 't2', label: 'Thread 2 (stack, regs, PC)', x: 50, y: 88, tone: 'pink' }, { id: 't3', label: 'Thread 3 (stack, regs, PC)', x: 86, y: 88, tone: 'pink' }], edges: [{ from: 'p', to: 'shared', directed: true }, { from: 'shared', to: 't1' }, { from: 'shared', to: 't2' }, { from: 'shared', to: 't3' }] },
    { t: 'code', lang: 'python', title: 'race.py — shared state without protection', code: `import threading

balance = 0

def deposit_many():
    global balance
    for _ in range(1_000_000):
        balance += 1        # read, add, write: 3 steps, not 1!

threads = [threading.Thread(target=deposit_many) for _ in range(4)]
for t in threads: t.start()
for t in threads: t.join()

print(balance)   # you'd expect 4000000`, notes: [{ line: 8, text: 'balance += 1 is load → add → store. Two threads can interleave between those steps' }, { line: 10, text: 'Four threads hammer the same variable' }, { line: 14, text: 'Result can be less than 4,000,000 (on classic CPython it varies by version; in free-threaded builds it definitely breaks)' }], output: '3187422   (varies each run)' },
    { t: 'hand', text: "Ye hi **race condition** hai: result is run pe depend karta hai ki threads kis order me chale. Fix next lecture me — locks, semaphores.", tone: 'pink' },
    { t: 'quiz', q: 'Which of these is NOT shared between threads of the same process?', options: ['Heap', 'Global variables', 'Stack', 'Open file descriptors'], answer: 2, why: 'Every thread needs its own stack to hold its own function calls and locals. Heap, globals and file descriptors are shared.' },
    { t: 'h', text: 'Kernel threads, user threads, and the multi-threading models' },
    { t: 'p', text: "Kernel threads are scheduled by the OS and can run on different cores truly in parallel. Old-style *user-level* threads were managed by a library; the kernel saw one thread, so one blocking call froze all of them. Modern Linux, Windows and macOS use a **1:1 model**: each language thread maps to a kernel thread. Go's goroutines and Java's virtual threads (Java 21+) are M:N — many cheap user-space tasks multiplexed over a few kernel threads." },
    { t: 'table', title: 'Concurrency vs parallelism', head: ['', 'Concurrency', 'Parallelism'], rows: [['Idea', 'Dealing with many things at once (interleaving)', 'Doing many things at the same instant'], ['Needs multiple cores?', 'No — one core can time-slice', 'Yes'], ['Example', 'Node.js event loop serving 10k sockets', 'Video encoder splitting frames across 8 cores']] },
    { t: 'callout', kind: 'interview', title: 'IPC — how do processes talk?', text: "Since processes do not share memory, they use **IPC**: pipes (parent-child byte stream), named pipes/FIFOs, message queues, **shared memory** (fastest, needs your own synchronisation), sockets (works across machines too) and signals (tiny notifications like SIGTERM)." },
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
  id: 'cpu-scheduling', title: 'CPU Scheduling Algorithms', minutes: 20, part: 'Part 1 · Operating Systems',
  summary: 'FCFS, SJF, SRTF, Round Robin, Priority and MLFQ — worked on one example with real Gantt charts.',
  blocks: [
    { t: 'h', text: 'The problem: one CPU, many ready processes' },
    { t: 'p', text: "At any moment several processes sit in the **ready queue**. The **short-term scheduler** picks one; the **dispatcher** does the context switch and hands it the CPU. The question is *which one* — and the answer changes how fast, fair and responsive your system feels." },
    { t: 'table', title: 'Terms you must know cold', head: ['Term', 'Meaning', 'Formula'], rows: [['Arrival time (AT)', 'When process enters the ready queue', '—'], ['Burst time (BT)', 'CPU time it needs', '—'], ['Completion time (CT)', 'When it finishes', '—'], ['Turnaround time (TAT)', 'Total time from arrival to finish', '`CT − AT`'], ['Waiting time (WT)', 'Time spent sitting in ready queue', '`TAT − BT`'], ['Response time', 'First CPU − arrival', '`first run − AT`'], ['Throughput', 'Processes finished per unit time', '—']] },
    { t: 'callout', kind: 'remember', title: 'Preemptive vs non-preemptive', text: "**Non-preemptive**: once a process gets the CPU it keeps it until it finishes or blocks. **Preemptive**: the OS can snatch the CPU (timer interrupt, higher-priority arrival). Every modern desktop/server OS is preemptive." },
    { t: 'h', text: 'Our running example' },
    { t: 'table', title: 'Four processes', head: ['Process', 'Arrival', 'Burst'], rows: [['P1', '0', '5'], ['P2', '1', '3'], ['P3', '2', '1'], ['P4', '3', '2']] },
    { t: 'p', text: "Total CPU work = 11 units, so every algorithm below finishes at t = 11. What changes is *who waits*. Each cell in the charts is one time unit (t=0 to t=10)." },
    { t: 'h', text: 'FCFS — first come, first served' },
    { t: 'p', text: "Simplest possible: a FIFO queue, non-preemptive. Fair in the 'queue at a ticket counter' sense, but one long job makes everyone behind it wait — the **convoy effect**." },
    { t: 'diagram', kind: 'cells', title: 'FCFS Gantt chart', caption: 'P1 hogs the CPU for 5 units while P3 (needs just 1) waits 6.', rows: [{ label: 'CPU', cells: ['P1', 'P1', 'P1', 'P1', 'P1', 'P2', 'P2', 'P2', 'P3', 'P4', 'P4'], highlight: [0, 5, 8, 9], pointers: [{ index: 0, label: 't=0' }, { index: 5, label: 't=5' }, { index: 8, label: 't=8' }, { index: 10, label: 'ends t=11' }] }] },
    { t: 'p', text: "Completion: P1=5, P2=8, P3=9, P4=11. Waiting times (TAT−BT): 0, 4, 6, 6 → **average WT = 4.0**." },
    { t: 'h', text: 'SJF and SRTF — shortest job first' },
    { t: 'p', text: "Always run the process with the smallest burst. This is **provably optimal for average waiting time**. Non-preemptive SJF picks the shortest among those *already arrived* when the CPU frees up. Its preemptive twin, **SRTF** (shortest remaining time first), re-checks every time something arrives." },
    { t: 'diagram', kind: 'cells', title: 'SJF (non-preemptive) vs SRTF (preemptive)', rows: [{ label: 'SJF', cells: ['P1', 'P1', 'P1', 'P1', 'P1', 'P3', 'P4', 'P4', 'P2', 'P2', 'P2'], highlight: [5, 6, 7] }, { label: 'SRTF', cells: ['P1', 'P2', 'P3', 'P2', 'P2', 'P4', 'P4', 'P1', 'P1', 'P1', 'P1'], highlight: [1, 2, 3, 4] }] },
    { t: 'list', items: ["**SJF**: at t=5, ready = P2(3), P3(1), P4(2) → P3, then P4, then P2. WT = 0, 7, 3, 3 → **avg 3.25**.", "**SRTF**: P2 preempts P1 at t=1 (3 < 4 left), P3 preempts P2 at t=2. WT = 6, 1, 0, 2 → **avg 2.25** — best of all four."] },
    { t: 'callout', kind: 'warn', title: 'The catch', text: "SJF/SRTF need to know the burst time in advance, which nobody does. Real systems *predict* it with exponential averaging of past bursts. Also, a stream of short jobs can **starve** a long one forever." },
    { t: 'h', text: 'Round Robin — fairness by time slice' },
    { t: 'p', text: "FCFS plus a timer. Each process gets a **time quantum** (say 2 units); if it is not done, it goes to the back of the queue. This is the heart of every time-sharing system." },
    { t: 'diagram', kind: 'cells', title: 'Round Robin, quantum = 2', caption: 'Order: P1 P2 P3 P1 P4 P2 P1. New arrivals join the queue before the preempted process.', rows: [{ label: 'RR', cells: ['P1', 'P1', 'P2', 'P2', 'P3', 'P1', 'P1', 'P4', 'P4', 'P2', 'P1'], highlight: [0, 2, 4, 7, 9] }] },
    { t: 'p', text: "WT = 6, 6, 1, 4 → average 4.25. Slightly worse than FCFS on average waiting, but nobody starves and **response time** is excellent: P3 and P4 got the CPU quickly instead of waiting for P1 to finish." },
    { t: 'quiz', q: 'In Round Robin, what happens if the quantum is made extremely large?', options: ['It becomes SJF', 'It behaves like FCFS', 'It becomes priority scheduling', 'Context switches increase'], answer: 1, why: 'If the quantum exceeds every burst time, no process is ever preempted, so processes run to completion in arrival order, which is FCFS. Making it too tiny does the opposite: constant context switching.' },
    { t: 'table', title: 'Side by side on our example', head: ['Algorithm', 'Preemptive?', 'Avg WT', 'Avg TAT', 'Starvation?', 'Good for'], rows: [['FCFS', 'No', '4.00', '6.75', 'No', 'Batch jobs, simplicity'], ['SJF', 'No', '3.25', '6.00', 'Yes (long jobs)', 'Known burst times'], ['SRTF', 'Yes', '**2.25**', '**5.00**', 'Yes', 'Theory benchmark'], ['Round Robin (q=2)', 'Yes', '4.25', '7.25', 'No', 'Interactive / time-sharing'], ['Priority', 'Either', 'depends', 'depends', 'Yes (low priority)', 'Real-time, system tasks']] },
    { t: 'h', text: 'Priority scheduling, starvation and aging' },
    { t: 'p', text: "Each process has a priority number; highest priority runs first. Simple, but low-priority work can starve. The fix is **aging**: the longer a process waits, the more its priority is bumped up, so eventually even the lowest gets a turn. The Mars Pathfinder bug (1997) was a famous *priority inversion*: a low-priority task held a lock the high-priority task needed, and a medium task kept pre-empting the low one. The fix was **priority inheritance**." },
    { t: 'hand', text: "Exam tip: Gantt chart banate waqt pehle arrival table likho aur har time unit pe ready queue likh ke chalo. 90% galtiyan 'kaun ready hai' bhoolne se hoti hain.", tone: 'green' },
    { t: 'h', text: 'Multilevel Feedback Queue — what real OSes approximate' },
    { t: 'p', text: "MLFQ keeps several queues with different priorities and quanta. A new process starts at the top (short quantum). If it burns its whole quantum it is demoted — it looks CPU-bound. If it blocks early for I/O it stays high — it looks interactive. So interactive programs feel snappy and compute jobs still make progress; periodic boosts prevent starvation. Linux's current default, **EEVDF** (replaced CFS in kernel 6.6), and Windows's priority-based scheduler use ideas in this family: track how much CPU each task has had and favour the ones that got less." },
    { t: 'diagram', kind: 'layers', title: 'MLFQ idea', layers: [{ label: 'Queue 0 — quantum 8 ms', sub: 'new & interactive tasks start here', tone: 'green' }, { label: 'Queue 1 — quantum 16 ms', sub: 'used its full slice once → demoted', tone: 'cyan' }, { label: 'Queue 2 — FCFS', sub: 'long CPU-bound jobs, lowest priority', tone: 'amber' }] },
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

print(round_robin([("P1",0,5),("P2",1,3),("P3",2,1),("P4",3,2)], 2))`, notes: [{ line: 5, text: 'Track remaining burst per process' }, { line: 11, text: 'Handle idle CPU: jump to next arrival' }, { line: 14, text: 'Run for min(quantum, what is left)' }, { line: 19, text: 'Tie-break rule: newcomers enter queue before the preempted process' }], output: "['P1','P1','P2','P2','P3','P1','P1','P4','P4','P2','P1']" },
    { t: 'qa', title: 'Interview round: scheduling', items: [
      { q: 'Which scheduling algorithm gives minimum average waiting time?', a: 'SJF (and its preemptive version SRTF) is provably optimal for average waiting time, but it needs burst-time knowledge and can starve long processes.' },
      { q: 'What is the convoy effect?', a: 'In FCFS, a long CPU-bound process delays many short ones queued behind it, hurting average waiting time and keeping I/O devices idle.' },
      { q: 'How do you choose the time quantum in Round Robin?', a: 'It is a trade-off. Too small means too many context switches and overhead dominates; too large degenerates to FCFS and response time suffers. A rule of thumb is that about 80% of CPU bursts should be shorter than the quantum.' },
      { q: 'What is starvation and how does aging solve it?', a: 'Starvation is a ready process never getting the CPU because higher-priority ones keep arriving. Aging gradually raises the priority of waiting processes so they eventually run.' },
      { q: 'Explain priority inversion.', a: 'A high-priority task is blocked waiting for a lock held by a low-priority task, which in turn cannot run because a medium-priority task keeps pre-empting it. Solved by priority inheritance: the lock holder temporarily gets the waiter\'s priority.' },
      { q: 'Dispatcher vs scheduler?', a: 'The scheduler decides which process runs next; the dispatcher performs the actual switch (context switch, switch to user mode, jump to the right instruction). Dispatch latency is the time the dispatcher takes.' } ] },
    { t: 'keypoints', items: ['TAT = CT − AT, WT = TAT − BT. Memorise these two.', 'FCFS is simple but suffers the convoy effect; SJF/SRTF minimise average waiting but need prediction and can starve.', 'Round Robin trades a little throughput for fairness and great response time; quantum size is the knob.', 'Priority scheduling needs aging to avoid starvation; priority inversion is fixed by inheritance.', 'Real schedulers are MLFQ-like: reward I/O-bound tasks, demote CPU hogs.'] },
  ],
},
{
  id: 'synchronization-deadlocks', title: 'Synchronization, Deadlocks & Classic Problems', minutes: 22, part: 'Part 1 · Operating Systems',
  summary: 'Race conditions, mutex vs semaphore, producer-consumer, dining philosophers and the four deadlock conditions.',
  blocks: [
    { t: 'h', text: 'The critical section problem' },
    { t: 'p', text: "Last lecture's `balance += 1` broke because two threads touched shared data at the same time. The stretch of code that touches shared state is the **critical section**. A correct solution needs three guarantees:" },
    { t: 'list', ordered: true, items: ["**Mutual exclusion** — only one thread inside the critical section at a time.", "**Progress** — if nobody is inside, a waiting thread must be allowed in; decisions cannot be postponed forever.", "**Bounded waiting** — no thread waits indefinitely while others keep entering."] },
    { t: 'analogy', title: 'Real life me aise samjho', text: "Public toilet ka lock. Andar ek hi banda jaa sakta hai (mutual exclusion). Agar andar koi nahi hai toh bahar wale ko wait nahi karna chahiye (progress). Aur koi bandha 3 ghante tak line me khada na rahe (bounded waiting)." },
    { t: 'h', text: 'Mutex and semaphore' },
    { t: 'p', text: "Hardware gives us an **atomic** instruction like test-and-set or compare-and-swap. Everything else — mutexes, semaphores, monitors — is built on top of it. A **mutex** is a lock with *ownership*: the thread that locked it must unlock it. A **semaphore** is an integer counter with two atomic operations, `wait` (P, decrement, block if it would go below 0) and `signal` (V, increment, wake a waiter)." },
    { t: 'table', title: 'Mutex vs semaphore vs monitor', head: ['', 'Mutex', 'Binary semaphore', 'Counting semaphore', 'Monitor'], rows: [['Value', 'locked / unlocked', '0 or 1', '0 … N', 'Lock + condition variables'], ['Ownership', '**Yes** — locker unlocks', 'No — anyone can signal', 'No', 'Implicit (enter/exit method)'], ['Typical use', 'Protect a critical section', 'Signalling between threads', 'Limit access to N identical resources (DB connection pool)', 'Java `synchronized`, Python `Condition`'], ['Danger', 'Deadlock if not released', 'Misuse is easy', 'Forgetting a signal', 'Lost wakeup if no `while` check']] },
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
print(balance)`, notes: [{ line: 9, text: 'The with-block is the critical section. Keep it as SMALL as possible' }, { line: 9, text: 'with guarantees release even if an exception is thrown — never use bare acquire() without try/finally' }], output: '4000000' },
    { t: 'callout', kind: 'tip', title: 'Locks are slow if you hold them long', text: "Do I/O, network calls or sleeping *outside* the critical section. Lock only around the few lines that touch shared data. Better still, avoid sharing: message passing, immutable data, thread-local state." },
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
    { t: 'hand', text: "Bug jo har fresher karta hai: mutex pehle lena aur phir semaphore pe wait karna. Mutex pakde pakde so gaye — ab dusra thread andar aa hi nahi sakta. Deadlock!", tone: 'pink' },
    { t: 'h', text: 'Classic 2: readers–writers' },
    { t: 'p', text: "Many readers may read at once; a writer needs exclusive access. The naive version favours readers and can **starve writers**. Variants prefer writers or are fair. In practice you use a **read-write lock** (`ReentrantReadWriteLock` in Java, `RWMutex` in Go, `SELECT` vs `UPDATE` locks in databases)." },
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
    { t: 'cards', items: [{ icon: '🛡️', title: 'Prevention', text: 'Design so one Coffman condition can never hold (lock ordering, request all at once).' }, { icon: '🧮', title: 'Avoidance', text: "Banker's algorithm: grant a request only if the system stays in a **safe state** where some order lets everyone finish. Needs max needs known in advance." }, { icon: '🔍', title: 'Detection & recovery', text: 'Let it happen, find cycles in the wait-for graph, then kill or roll back a victim. Databases do this.' }, { icon: '🙈', title: 'Ostrich algorithm', text: 'Ignore it. Linux and Windows mostly do for user processes — deadlocks are rare and checking is expensive.' }] },
    { t: 'callout', kind: 'info', title: 'Deadlock vs livelock vs starvation', text: "**Deadlock**: nobody moves, everyone blocked. **Livelock**: everyone keeps moving (retrying, backing off) but makes no progress, like two people sidestepping in a corridor. **Starvation**: one thread never gets the resource while others do fine." },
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
  id: 'virtual-memory', title: 'Virtual Memory, Paging & Page Replacement', minutes: 22, part: 'Part 1 · Operating Systems',
  summary: 'How every process gets its own private address space: page tables, TLB, page faults, FIFO/LRU/Optimal and thrashing.',
  blocks: [
    { t: 'h', text: 'Why virtual memory exists' },
    { t: 'p', text: "Early computers gave programs raw physical addresses. One bad pointer could overwrite another program, and a program had to fit entirely in RAM, in one contiguous chunk. **Virtual memory** fixes all this with one trick: every process sees its own private, giant, contiguous address space, and hardware plus the OS translate those **virtual addresses** into **physical addresses** on every access." },
    { t: 'cards', items: [{ icon: '🧱', title: 'Isolation', text: 'Process A literally cannot name an address in B. Segfault instead of corruption.' }, { icon: '📦', title: 'Run bigger than RAM', text: 'Only the pages in use need to be in RAM; the rest wait on disk.' }, { icon: '🔗', title: 'Sharing', text: 'Libc is loaded once; many processes map the same physical frames read-only.' }, { icon: '🐄', title: 'Copy-on-write', text: 'fork() is cheap: parent and child share pages until one writes.' }] },
    { t: 'h', text: 'Paging: chopping memory into equal pieces' },
    { t: 'p', text: "Virtual memory is split into fixed-size **pages** (typically 4 KB); physical RAM into same-size **frames**. Any page can sit in any frame, so there is **no external fragmentation**. A per-process **page table** records which frame holds each page. A virtual address is split into `page number | offset`." },
    { t: 'diagram', kind: 'cells', title: 'Page table for one process', caption: 'Page 2 is on disk (valid bit = 0). Touching it triggers a page fault.', rows: [{ label: 'page #', cells: [0, 1, 2, 3, 4] }, { label: 'frame #', cells: [5, 9, '—', 7, 2], highlight: [3] }, { label: 'valid', cells: [1, 1, 0, 1, 1], highlight: [2] }] },
    { t: 'steps', items: [
      { title: 'Split the address', text: "Page size 4 KB = 2¹² bytes, so the low 12 bits are the **offset**, the rest is the **page number**. Virtual address 13000 → page 13000 ÷ 4096 = **3**, offset 13000 − 12288 = **712**." },
      { title: 'Look up the page table', text: 'Page 3 → frame 7 (valid = 1).' },
      { title: 'Form the physical address', text: 'frame × page size + offset = 7 × 4096 + 712 = **29384**.' },
      { title: 'Access RAM', text: 'The MMU (memory management unit) does all of this in hardware on every load/store.' }] },
    { t: 'callout', kind: 'remember', title: 'Internal fragmentation', text: "Paging wastes space only *inside* the last page of an allocation: ask for 4097 bytes and you consume 2 pages (8192 B), wasting up to a page. Segmentation has the opposite problem — external fragmentation." },
    { t: 'h', text: 'The speed problem: TLB' },
    { t: 'p', text: "A page table lives in RAM, so naively every memory access costs **two** accesses (table + data). Real systems use multi-level tables (x86-64 uses 4 or 5 levels, so a walk can be 4 extra reads!) which is why CPUs carry a small, very fast cache of recent translations: the **TLB** (translation lookaside buffer)." },
    { t: 'diagram', kind: 'flow', title: 'Address translation path', direction: 'row', steps: [{ label: 'CPU', sub: 'virtual addr', tone: 'violet' }, { label: 'TLB', sub: 'hit? ~1 cycle', tone: 'cyan' }, { label: 'Page table walk', sub: 'on TLB miss', tone: 'amber' }, { label: 'Physical RAM', sub: 'data', tone: 'green' }], edges: ['page #', 'miss', 'frame #'] },
    { t: 'p', text: "With a 99% TLB hit rate, a 1 ns TLB lookup and 100 ns memory, effective access time ≈ 0.99×(1+100) + 0.01×(1+100+100) = 102 ns — barely worse than no translation. This is why locality matters so much." },
    { t: 'h', text: 'Demand paging and page faults' },
    { t: 'p', text: "The OS does not load a whole program. Pages are brought in **on demand**. When the CPU touches a page whose valid bit is 0, the hardware raises a **page fault** and the OS takes over." },
    { t: 'diagram', kind: 'seq', title: 'Handling a page fault', actors: ['CPU / MMU', 'OS kernel', 'Disk'], messages: [{ from: 0, to: 1, text: 'trap: page 2 not in memory' }, { from: 1, to: 1, text: 'check access is legal; find free frame' }, { from: 1, to: 2, text: 'read page 2 from swap/file' }, { from: 2, to: 1, text: 'page data (milliseconds!)', dashed: true }, { from: 1, to: 1, text: 'update page table: valid=1' }, { from: 1, to: 0, text: 'restart the instruction', dashed: true }] },
    { t: 'hand', text: "Disk access ~ millions of CPU cycles. Isliye page faults bahut costly hain — 1 fault in 1000 accesses bhi program ko 40x slow kar sakta hai.", tone: 'amber' },
    { t: 'quiz', q: 'A system uses 4 KB pages. Virtual address 8200 maps to which page and offset?', options: ['page 1, offset 8', 'page 2, offset 8', 'page 2, offset 200', 'page 8, offset 2'], answer: 1, why: '8200 / 4096 = 2 (8192), remainder 8. So page 2, offset 8.' },
    { t: 'h', text: 'Page replacement: who gets evicted?' },
    { t: 'p', text: "When RAM is full and a new page must come in, the OS must evict a **victim**. Goal: minimise page faults. Let us run the textbook reference string with **3 frames**." },
    { t: 'code', lang: 'text', title: 'Reference string (20 accesses)', code: `7 0 1 2 0 3 0 4 2 3 0 3 2 1 2 0 1 7 0 1` },
    { t: 'table', title: 'Result on this string with 3 frames', head: ['Algorithm', 'Evicts', 'Page faults', 'Notes'], rows: [['**FIFO**', 'Oldest loaded page', '15', 'Simple queue. Suffers Belady\'s anomaly'], ['**LRU**', 'Least recently used', '12', 'Uses the past to guess the future. Needs hardware/approximation'], ['**Optimal (OPT / MIN)**', 'Page used farthest in future', '9', 'Impossible in practice (needs future). Yardstick for others']] },
    { t: 'diagram', kind: 'cells', title: 'LRU: first 8 accesses, frames after each step', caption: 'F = fault. Rightmost value is the most recently used.', rows: [{ label: 'access', cells: [7, 0, 1, 2, 0, 3, 0, 4] }, { label: 'fault?', cells: ['F', 'F', 'F', 'F', '-', 'F', '-', 'F'], highlight: [0, 1, 2, 3, 5, 7] }, { label: 'frames', cells: ['7', '7 0', '7 0 1', '0 1 2', '1 2 0', '2 0 3', '2 3 0', '3 0 4'] }] },
    { t: 'p', text: "At the 4th access (page 2), LRU evicts 7 because it is the least recently used. At the 6th (page 3) it evicts 1; at the 8th (page 4) it evicts 2. Real kernels approximate LRU with a **reference bit** and the **Clock (second-chance)** algorithm: sweep a pointer around the frames; if the reference bit is 1, clear it and move on; if 0, evict." },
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
print("FIFO", fifo(refs, 3), "LRU", lru(refs, 3))`, notes: [{ line: 9, text: 'FIFO ignores whether a page is still hot' }, { line: 17, text: 'A hit REFRESHES recency — the key difference from FIFO' }, { line: 22, text: 'OrderedDict keeps order; the first item is the LRU victim' }], output: 'FIFO 15 LRU 12' },
    { t: 'h', text: 'Thrashing and the working set' },
    { t: 'p', text: "If processes do not get enough frames for their **working set** (the pages they actively use), they fault constantly, spend all their time swapping, and CPU utilisation collapses — **thrashing**. A naive OS sees low CPU use and starts *more* processes, making it worse. Cures: reduce multiprogramming, track and guarantee each process its working set, use page-fault-frequency control, or buy more RAM." },
    { t: 'table', title: 'Memory-management cheat-sheet', head: ['Concept', 'One-liner'], rows: [['Page / frame', 'Fixed-size block of virtual / physical memory'], ['Page table', 'Per-process map page → frame'], ['TLB', 'Cache of recent translations'], ['Page fault', 'Access to a page not in RAM → OS loads it'], ['Swap', 'Disk area holding evicted pages'], ['Thrashing', 'More time paging than executing'], ['Segmentation', 'Variable-size logical units (code, stack); external fragmentation'], ['Copy-on-write', 'Share until written, then copy the page']] },
    { t: 'qa', title: 'Interview round: memory', items: [
      { q: 'What is virtual memory and why do we need it?', a: 'An abstraction giving each process its own large contiguous address space that the MMU maps to physical frames, with unused pages kept on disk. It gives isolation, lets programs exceed RAM, enables sharing and simplifies loading.' },
      { q: 'Paging vs segmentation?', a: 'Paging uses fixed-size blocks invisible to the programmer, causing internal fragmentation only. Segmentation uses variable-size logical segments (code, data, stack), matching the programmer view but suffering external fragmentation. Many systems combine them.' },
      { q: 'What is a TLB and what happens on a miss?', a: 'A hardware cache of recent page-to-frame translations. On a miss, the page table is walked (by hardware on x86, sometimes by software on MIPS) and the entry is loaded into the TLB. On a context switch the TLB is flushed or tagged with ASIDs.' },
      { q: 'Explain Belady\'s anomaly.', a: 'For FIFO, increasing the number of frames can increase page faults. It does not occur with stack algorithms like LRU and OPT.' },
      { q: 'What is thrashing and how do you prevent it?', a: 'Excessive paging so that little real work gets done, because processes lack their working set in RAM. Prevent by limiting the degree of multiprogramming, working-set model or page-fault-frequency control.' },
      { q: 'Why is the LRU algorithm rarely implemented exactly?', a: 'Updating a timestamp or reordering a list on every memory access is far too expensive. Systems approximate it with reference bits, the Clock algorithm or aging counters.' } ] },
    { t: 'keypoints', items: ['Virtual address = page number + offset; page table maps page → frame; MMU does it in hardware.', 'TLB caches translations; multi-level page tables save space for sparse address spaces.', 'Page fault: trap → find frame → read from disk → update table → restart instruction.', 'FIFO (15), LRU (12), OPT (9) faults on the classic string; FIFO has Belady\'s anomaly.', 'Thrashing happens when working sets do not fit in RAM; more processes is the wrong cure.'] },
  ],
},
{
  id: 'osi-ip-addressing', title: 'OSI vs TCP/IP, IP Addressing, Subnetting & NAT', minutes: 22, part: 'Part 2 · Computer Networks',
  summary: 'The layered model, who does what at each layer, and how IP addresses, subnets and NAT actually work.',
  blocks: [
    { t: 'h', text: 'Why networks are built in layers' },
    { t: 'p', text: "Sending an email involves wires, radio, routing across continents, reliable delivery and a text format. Nobody designs that as one blob. Networks are split into **layers**: each layer solves one problem, uses only the layer below it, and offers a clean service to the one above. Wi-Fi can be swapped for Ethernet and your browser does not care." },
    { t: 'diagram', kind: 'layers', title: 'OSI model (7 layers) vs TCP/IP (4 layers)', caption: 'OSI is the teaching model; TCP/IP is what the internet actually runs. Interviewers want both.', layers: [{ label: '7 · Application', sub: 'HTTP, DNS, SMTP, FTP — what the user program speaks', tone: 'violet' }, { label: '6 · Presentation', sub: 'encoding, compression, encryption (TLS is often placed here)', tone: 'violet' }, { label: '5 · Session', sub: 'opens, maintains, closes dialogues', tone: 'violet' }, { label: '4 · Transport', sub: 'TCP / UDP — ports, reliability, flow control. Unit: segment / datagram', tone: 'cyan' }, { label: '3 · Network', sub: 'IP, routers — logical addressing & routing. Unit: packet', tone: 'pink' }, { label: '2 · Data Link', sub: 'Ethernet, Wi-Fi, MAC addresses, switches. Unit: frame', tone: 'amber' }, { label: '1 · Physical', sub: 'cables, radio, voltage, light. Unit: bits', tone: 'green' }] },
    { t: 'table', title: 'Mapping the two models', head: ['TCP/IP layer', 'OSI layers', 'Examples', 'Device'], rows: [['Application', '5, 6, 7', 'HTTP, DNS, SMTP, SSH', 'Proxy, firewall (L7)'], ['Transport', '4', 'TCP, UDP, QUIC', 'Load balancer (L4)'], ['Internet', '3', 'IP, ICMP, ARP*', 'Router'], ['Link', '1, 2', 'Ethernet, Wi-Fi', 'Switch, NIC, hub']] },
    { t: 'hand', text: "Yaad rakhne ka trick (top to bottom): **A**ll **P**eople **S**eem **T**o **N**eed **D**ata **P**rocessing. Bottom to top: Please Do Not Throw Sausage Pizza Away.", tone: 'violet' },
    { t: 'h', text: 'Encapsulation: the Russian-doll idea' },
    { t: 'p', text: "As data goes down the stack, each layer wraps it with its own **header** (Ethernet adds a trailer too). At the receiver, each layer peels its header and passes the payload up." },
    { t: 'diagram', kind: 'flow', title: 'Encapsulation of an HTTP request', direction: 'row', steps: [{ label: 'HTTP data', sub: 'GET /index', tone: 'violet' }, { label: 'TCP segment', sub: '+ ports, seq #', tone: 'cyan' }, { label: 'IP packet', sub: '+ src/dst IP, TTL', tone: 'pink' }, { label: 'Ethernet frame', sub: '+ MAC addrs, CRC', tone: 'amber' }], edges: ['add TCP header', 'add IP header', 'add frame header'] },
    { t: 'table', title: 'The three addresses — know which layer owns what', head: ['Address', 'Layer', 'Example', 'Scope', 'Changes hop by hop?'], rows: [['**MAC**', '2 · Link', '`3C:22:FB:9A:11:0E`', 'Local network only', '**Yes** — rewritten at each router'], ['**IP**', '3 · Network', '`192.168.1.7` / `2406:da1c::1`', 'End to end across the internet', 'No (except NAT)'], ['**Port**', '4 · Transport', '`443`', 'Identifies the application process', 'No']] },
    { t: 'callout', kind: 'interview', title: 'Switch vs router', text: "A **switch** (L2) forwards frames using MAC addresses inside one LAN. A **router** (L3) forwards packets using IP addresses between networks. ARP is the glue: 'who has 192.168.1.1? tell me its MAC'." },
    { t: 'h', text: 'IP addressing: IPv4 in 60 seconds' },
    { t: 'p', text: "An IPv4 address is 32 bits, written as four decimal bytes: `192.168.10.37`. It has a **network part** and a **host part**; the **subnet mask** (or CIDR prefix) says where the split is. `/26` means the first 26 bits are the network, leaving 6 bits for hosts." },
    { t: 'diagram', kind: 'cells', title: '192.168.10.37/26 in binary', caption: 'First 26 bits = network. Last 6 bits = host. AND the address with the mask to get the network address.', rows: [{ label: 'address', cells: ['11000000', '10101000', '00001010', '00100101'] }, { label: 'mask /26', cells: ['11111111', '11111111', '11111111', '11000000'], highlight: [3] }, { label: 'network', cells: ['192', '168', '10', '0'], highlight: [3] }] },
    { t: 'steps', items: [
      { title: 'Hosts per subnet', text: '2^(32 − prefix) − 2. For /26: 2⁶ − 2 = **62** usable (minus network address and broadcast).' },
      { title: 'Block size', text: 'In the interesting octet: 256 − 192 = **64**. Subnets start at 0, 64, 128, 192.' },
      { title: 'Find 192.168.10.37', text: '37 lies in 0–63, so network = 192.168.10.**0**, broadcast = 192.168.10.**63**, usable hosts .1 to .62.' }] },
    { t: 'table', title: 'CIDR cheat-sheet', head: ['Prefix', 'Mask', 'Addresses', 'Usable hosts'], rows: [['/8', '255.0.0.0', '16,777,216', '16,777,214'], ['/16', '255.255.0.0', '65,536', '65,534'], ['/24', '255.255.255.0', '256', '254'], ['/26', '255.255.255.192', '64', '62'], ['/30', '255.255.255.252', '4', '2 (point-to-point links)'], ['/32', '255.255.255.255', '1', 'a single host']] },
    { t: 'code', lang: 'python', title: 'subnet.py', code: `import ipaddress

net = ipaddress.ip_network("192.168.10.0/24")

# Carve the /24 into four /26 subnets
for sub in net.subnets(new_prefix=26):
    hosts = list(sub.hosts())
    print(sub, "->", hosts[0], "…", hosts[-1], "| broadcast", sub.broadcast_address)

ip = ipaddress.ip_address("192.168.10.37")
print(ip in ipaddress.ip_network("192.168.10.0/26"))
print(ip.is_private)`, notes: [{ line: 6, text: 'subnets() splits one block into smaller ones' }, { line: 7, text: 'hosts() excludes network and broadcast addresses' }, { line: 11, text: 'Membership test is exactly the mask-and-compare the router does' }], output: '192.168.10.0/26 -> 192.168.10.1 … 192.168.10.62 | broadcast 192.168.10.63\n192.168.10.64/26 -> 192.168.10.65 … 192.168.10.126 | broadcast 192.168.10.127\n192.168.10.128/26 -> 192.168.10.129 … 192.168.10.190 | broadcast 192.168.10.191\n192.168.10.192/26 -> 192.168.10.193 … 192.168.10.254 | broadcast 192.168.10.255\nTrue\nTrue' },
    { t: 'quiz', q: 'How many usable host addresses does a /27 subnet have?', options: ['32', '30', '62', '28'], answer: 1, why: '/27 leaves 5 host bits: 2^5 = 32 addresses, minus network and broadcast = 30 usable.' },
    { t: 'h', text: 'Private addresses, NAT and IPv6' },
    { t: 'p', text: "IPv4 has only about 4.3 billion addresses — we ran out years ago. The cheat: reserve **private ranges** that any home or office may reuse, and let a router translate them to one public IP. That translation is **NAT**." },
    { t: 'table', title: 'Private IPv4 ranges (RFC 1918)', head: ['Range', 'CIDR', 'Typical use'], rows: [['10.0.0.0 – 10.255.255.255', '10.0.0.0/8', 'Big companies, cloud VPCs'], ['172.16.0.0 – 172.31.255.255', '172.16.0.0/12', 'Docker default network, mid-size LANs'], ['192.168.0.0 – 192.168.255.255', '192.168.0.0/16', 'Home Wi-Fi routers']] },
    { t: 'diagram', kind: 'graph', title: 'NAT (PAT) at your home router', caption: 'Many private devices share one public IP; the router keeps a table mapping (private IP:port) ↔ (public IP:port).', nodes: [{ id: 'ph', label: 'Phone 192.168.1.5:50001', x: 14, y: 20, tone: 'cyan' }, { id: 'lp', label: 'Laptop 192.168.1.9:50001', x: 14, y: 80, tone: 'cyan' }, { id: 'r', label: 'Router NAT 103.21.4.8', x: 52, y: 50, tone: 'amber' }, { id: 's', label: 'Server 142.250.x.x:443', x: 90, y: 50, tone: 'green' }], edges: [{ from: 'ph', to: 'r', label: 'src port 50001', directed: true }, { from: 'lp', to: 'r', label: 'src port 50001', directed: true }, { from: 'r', to: 's', label: '103.21.4.8:40001 / :40002', directed: true }] },
    { t: 'callout', kind: 'info', title: 'IPv6', text: "128-bit addresses (`2001:db8::1`), no NAT needed, no broadcast (multicast instead), simplified header. Adoption is well over 40% of Google traffic and in India, mobile carriers like Jio are overwhelmingly IPv6. Dual-stack (both at once) is the common transition." },
    { t: 'hand', text: "NAT ek side-effect me security deta hai (bahar se koi seedha connect nahi kar sakta), lekin NAT ≠ firewall. Port forwarding se tum hole khol bhi sakte ho.", tone: 'amber' },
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
  id: 'tcp-udp-load-balancing', title: 'TCP vs UDP, Handshakes, Congestion & Load Balancers', minutes: 22, part: 'Part 2 · Computer Networks',
  summary: 'How TCP makes an unreliable network reliable, when UDP wins, and how L4/L7 load balancers spread traffic.',
  blocks: [
    { t: 'h', text: 'Two transport protocols, two philosophies' },
    { t: 'p', text: "IP only promises best-effort delivery: packets may be lost, duplicated or reordered. The transport layer decides what to do about it. **TCP** adds reliability, ordering and flow/congestion control. **UDP** adds almost nothing — just ports and a checksum — and lets the application decide." },
    { t: 'table', title: 'TCP vs UDP', head: ['', 'TCP', 'UDP'], rows: [['Connection', 'Connection-oriented (handshake first)', 'Connectionless'], ['Reliability', 'ACKs, retransmission, in-order delivery', 'None — fire and forget'], ['Unit', 'Byte stream (no message boundaries)', 'Datagrams (boundaries preserved)'], ['Header', '20+ bytes', '8 bytes'], ['Flow / congestion control', 'Yes', 'No'], ['Speed / overhead', 'Slower, more overhead', 'Faster, lightweight'], ['Used by', 'HTTP/1.1 & 2, HTTPS, SSH, SMTP, databases', 'DNS, VoIP, video calls, online games, **QUIC / HTTP-3**']] },
    { t: 'analogy', title: 'Real life me aise samjho', text: "TCP = registered post with delivery confirmation: har parcel ka receipt, kho gaya toh dobara bhejo, aur order me pahunchao. UDP = postcard dalna letter box me: tez, sasta, par pahunche ya na pahunche koi guarantee nahi — live cricket score ke liye theek hai, bank transfer ke liye nahi." },
    { t: 'h', text: 'The three-way handshake' },
    { t: 'p', text: "Before any data flows, both sides agree on **initial sequence numbers** (ISNs) so they can number bytes and detect loss." },
    { t: 'diagram', kind: 'seq', title: 'TCP connection setup', actors: ['Client', 'Server'], messages: [{ from: 0, to: 1, text: 'SYN  seq=x' }, { from: 1, to: 0, text: 'SYN+ACK  seq=y, ack=x+1', dashed: true }, { from: 0, to: 1, text: 'ACK  ack=y+1' }, { from: 0, to: 1, text: 'data (GET / HTTP/1.1)' }] },
    { t: 'list', items: ["Why three and not two? The server must be sure the *client* can receive too, and stale duplicate SYNs from old connections must be rejected.", "A flood of SYNs that never complete the third step is a **SYN flood** DoS attack; defence = SYN cookies.", "Cost: one extra **RTT** before data. HTTPS adds the TLS handshake on top, which is why connection reuse (keep-alive) matters."] },
    { t: 'diagram', kind: 'seq', title: 'Connection teardown (four-way)', actors: ['Client', 'Server'], messages: [{ from: 0, to: 1, text: 'FIN' }, { from: 1, to: 0, text: 'ACK', dashed: true }, { from: 1, to: 0, text: 'FIN (after it is done sending)' }, { from: 0, to: 1, text: 'ACK → client sits in TIME_WAIT (~2×MSL)', dashed: true }] },
    { t: 'callout', kind: 'tip', title: 'Why TIME_WAIT?', text: "The side that closes last waits (commonly 60 s on Linux) so that the final ACK can be retransmitted if lost, and old delayed packets of this connection die out before the same port pair is reused. Thousands of TIME_WAIT sockets on a busy server are normal, not a leak." },
    { t: 'h', text: 'How TCP achieves reliability' },
    { t: 'cards', items: [{ icon: '🔢', title: 'Sequence numbers', text: 'Every byte is numbered; the receiver reorders and drops duplicates.' }, { icon: '✅', title: 'Cumulative ACKs', text: 'ACK n means "I have everything up to n-1, send n next".' }, { icon: '⏱️', title: 'Retransmission', text: 'No ACK before the timeout (RTO), or 3 duplicate ACKs (fast retransmit) → resend.' }, { icon: '🪟', title: 'Sliding window', text: 'Sender may have many unacknowledged bytes in flight, not stop-and-wait.' }] },
    { t: 'h', text: 'Flow control vs congestion control' },
    { t: 'p', text: "Often confused. **Flow control** protects the *receiver*: it advertises a receive window (rwnd) of free buffer. **Congestion control** protects the *network*: the sender keeps a congestion window (cwnd) and sends at most `min(rwnd, cwnd)` bytes in flight." },
    { t: 'diagram', kind: 'cells', title: 'cwnd growth (in segments per RTT)', caption: 'Slow start doubles each RTT until ssthresh (16), then congestion avoidance adds 1 per RTT. A loss event cuts it down again.', rows: [{ label: 'RTT', cells: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] }, { label: 'cwnd', cells: [1, 2, 4, 8, 16, 17, 18, 19, 20, 21], highlight: [0, 1, 2, 3, 4], pointers: [{ index: 4, label: 'ssthresh' }] }] },
    { t: 'table', title: 'Congestion control phases (Reno-style)', head: ['Phase', 'Behaviour', 'Triggered by'], rows: [['Slow start', 'cwnd doubles every RTT (exponential despite the name)', 'Connection start, or after timeout'], ['Congestion avoidance', 'cwnd += 1 segment per RTT (additive increase)', 'cwnd ≥ ssthresh'], ['Fast retransmit / recovery', 'Resend lost segment after 3 dup ACKs; cwnd halved (multiplicative decrease)', '3 duplicate ACKs'], ['Timeout', 'ssthresh = cwnd/2, cwnd back to 1, slow start again', 'RTO expiry (severe congestion)']] },
    { t: 'callout', kind: 'info', title: 'AIMD, CUBIC, BBR', text: "The pattern 'add a little, halve on loss' is **AIMD** and it makes flows share bandwidth fairly. Modern Linux defaults to **CUBIC**; Google's **BBR** models bandwidth and RTT instead of reacting to loss and is popular for long fat links." },
    { t: 'quiz', q: 'A TCP sender receives three duplicate ACKs for the same sequence number. What does it do?', options: ['Waits for timeout', 'Closes the connection', 'Fast retransmits the missing segment and halves cwnd', 'Resets cwnd to 1 and starts slow start'], answer: 2, why: 'Three duplicate ACKs signal a single lost segment while later ones are arriving, so TCP retransmits immediately without waiting for the RTO and halves cwnd (fast recovery). A full timeout is the more severe case that resets cwnd to 1.' },
    { t: 'h', text: 'Sockets in code' },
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
        conn.sendall(data.upper())`, notes: [{ line: 2, text: 'SOCK_STREAM = TCP' }, { line: 4, text: 'SO_REUSEADDR lets you restart quickly despite TIME_WAIT' }, { line: 9, text: 'accept returns a NEW socket per client' }, { line: 11, text: 'TCP has no message boundaries — real protocols need length prefixes or delimiters' }] },
      { label: 'UDP echo server', lang: 'python', code: `import socket

srv = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)   # UDP
srv.bind(("0.0.0.0", 9001))

while True:
    data, addr = srv.recvfrom(2048)   # one datagram = one message
    srv.sendto(data.upper(), addr)    # no connection, reply to sender`, notes: [{ line: 3, text: 'SOCK_DGRAM = UDP: no listen/accept' }, { line: 7, text: 'Each recvfrom gives one whole datagram, or nothing if it was lost' }] }] },
    { t: 'hand', text: "Interview trap: 'UDP unreliable hai toh use kyun karte hain?' — jawab: latency. Video call me 200 ms purana frame retransmit karne se behtar hai usse skip karna. Aur QUIC (HTTP/3) UDP ke upar reliability khud banata hai.", tone: 'pink' },
    { t: 'h', text: 'Load balancers: L4 vs L7' },
    { t: 'p', text: "One server cannot handle a popular site, so traffic is spread across many using a **load balancer** (LB) that also health-checks backends and removes dead ones. Where it sits in the stack decides what it can see." },
    { t: 'diagram', kind: 'graph', title: 'A typical setup', nodes: [{ id: 'c', label: 'Clients', x: 8, y: 50, tone: 'cyan' }, { id: 'lb', label: 'Load balancer', x: 40, y: 50, tone: 'amber' }, { id: 's1', label: 'App server 1', x: 78, y: 15, tone: 'green' }, { id: 's2', label: 'App server 2', x: 78, y: 50, tone: 'green' }, { id: 's3', label: 'App server 3 (unhealthy)', x: 78, y: 85, tone: 'red' }], edges: [{ from: 'c', to: 'lb', directed: true }, { from: 'lb', to: 's1', directed: true }, { from: 'lb', to: 's2', directed: true }, { from: 'lb', to: 's3', label: 'removed', directed: false }] },
    { t: 'table', title: 'L4 vs L7 load balancing', head: ['', 'Layer 4 (transport)', 'Layer 7 (application)'], rows: [['Sees', 'IP + port only', 'HTTP URL, headers, cookies'], ['Speed', 'Very fast, no payload parsing', 'More CPU (terminates TLS, parses HTTP)'], ['Routing', 'By connection', '`/api` → service A, `/img` → service B; sticky sessions via cookie'], ['Extras', '—', 'Caching, compression, WAF, auth'], ['Examples', 'AWS NLB, HAProxy (tcp mode), IPVS', 'Nginx, AWS ALB, Envoy, HAProxy (http mode)']] },
    { t: 'table', title: 'Balancing algorithms', head: ['Algorithm', 'How', 'Best when'], rows: [['Round robin', 'Next server in turn', 'Equal servers, similar requests'], ['Weighted round robin', 'More turns for bigger servers', 'Mixed hardware'], ['Least connections', 'Pick the server with fewest active connections', 'Long-lived or uneven requests'], ['IP hash', 'hash(client IP) → same server', 'Cheap session stickiness'], ['Consistent hashing', 'Ring; adding a node moves few keys', 'Caches, sharded backends']] },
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
  id: 'dns-http-tls', title: 'DNS, HTTP, HTTPS/TLS & the URL Journey', minutes: 24, part: 'Part 2 · Computer Networks',
  summary: 'DNS resolution, HTTP versions and methods, the TLS handshake, and the classic "what happens when you type a URL" answer.',
  blocks: [
    { t: 'h', text: 'DNS: the internet\'s phone book' },
    { t: 'p', text: "Computers route by IP, humans remember names. **DNS** translates `www.example.com` into `93.184.216.34`. It is a globally distributed, hierarchical, heavily cached database — which is why it usually answers in a few milliseconds." },
    { t: 'diagram', kind: 'seq', title: 'Recursive resolution of www.example.com (cold cache)', actors: ['Browser / OS', 'Recursive resolver (ISP / 1.1.1.1)', 'Root server', '.com TLD server', 'example.com auth server'], messages: [{ from: 0, to: 1, text: 'A record for www.example.com?' }, { from: 1, to: 2, text: 'www.example.com?' }, { from: 2, to: 1, text: 'ask the .com servers', dashed: true }, { from: 1, to: 3, text: 'www.example.com?' }, { from: 3, to: 1, text: 'ask ns1.example.com', dashed: true }, { from: 1, to: 4, text: 'www.example.com?' }, { from: 4, to: 1, text: '93.184.216.34 (TTL 3600)', dashed: true }, { from: 1, to: 0, text: '93.184.216.34', dashed: true }] },
    { t: 'table', title: 'DNS record types you must know', head: ['Type', 'Maps', 'Example'], rows: [['`A`', 'name → IPv4', '`example.com → 93.184.216.34`'], ['`AAAA`', 'name → IPv6', '`example.com → 2606:2800::1`'], ['`CNAME`', 'alias → canonical name', '`www → example.com` (not allowed at the zone apex)'], ['`MX`', 'mail servers + priority', '`10 mail.example.com`'], ['`NS`', 'authoritative name servers', '`ns1.example.com`'], ['`TXT`', 'free text (SPF, domain verification)', '`v=spf1 include:_spf.google.com ~all`']] },
    { t: 'callout', kind: 'remember', title: 'Caching and TTL', text: "Every answer carries a **TTL**. Browser, OS, router and resolver all cache it. Lowering TTL *before* a migration lets you switch servers quickly; that is why 'DNS propagation takes time' — it is really caches expiring." },
    { t: 'hand', text: "DNS mostly UDP port 53 pe chalta hai (TCP jab response bada ho ya zone transfer). DoH/DoT ab encrypt bhi karte hain.", tone: 'violet' },
    { t: 'h', text: 'HTTP: the request/response language' },
    { t: 'p', text: "HTTP is a stateless, text-ish, request/response protocol on top of TCP (or QUIC). The client sends a method, path, headers and optional body; the server replies with a status code, headers and body. **Stateless** means each request stands alone — that is why cookies and tokens exist." },
    { t: 'code', lang: 'http', title: 'A raw request and response', code: `GET /api/users/42 HTTP/1.1
Host: api.example.com
Accept: application/json
Authorization: Bearer eyJhbGciOi...

HTTP/1.1 200 OK
Content-Type: application/json
Cache-Control: max-age=60
Content-Length: 41

{"id":42,"name":"Asha","role":"student"}`, notes: [{ line: 1, text: 'Method + path + version' }, { line: 2, text: 'Host header lets one IP serve many sites (virtual hosting)' }, { line: 6, text: 'Status line: 2xx success, 3xx redirect, 4xx client error, 5xx server error' }, { line: 8, text: 'Caching instructions for browsers and CDNs' }] },
    { t: 'table', title: 'Methods and idempotency', head: ['Method', 'Purpose', 'Safe?', 'Idempotent?'], rows: [['GET', 'Read', 'Yes', 'Yes'], ['POST', 'Create / trigger an action', 'No', '**No**'], ['PUT', 'Replace a resource fully', 'No', 'Yes'], ['PATCH', 'Partial update', 'No', 'Not guaranteed'], ['DELETE', 'Remove', 'No', 'Yes'], ['HEAD / OPTIONS', 'Headers only / allowed methods (CORS preflight)', 'Yes', 'Yes']] },
    { t: 'table', title: 'Status codes worth memorising', head: ['Code', 'Meaning', 'When'], rows: [['200 / 201 / 204', 'OK / Created / No content', 'Success variants'], ['301 / 302 / 304', 'Moved permanently / found (temporary) / not modified', 'Redirects, cache validation'], ['400 / 401 / 403 / 404 / 429', 'Bad request / unauthenticated / forbidden / not found / too many requests', 'Client errors'], ['500 / 502 / 503 / 504', 'Server error / bad gateway / unavailable / gateway timeout', 'Server or proxy trouble']] },
    { t: 'table', title: 'HTTP/1.1 vs HTTP/2 vs HTTP/3', head: ['', 'HTTP/1.1', 'HTTP/2', 'HTTP/3'], rows: [['Transport', 'TCP', 'TCP', '**QUIC (UDP)**'], ['Format', 'Text', 'Binary frames', 'Binary frames'], ['Multiplexing', 'No — 6 parallel connections per host as a workaround', 'Yes — many streams on one connection', 'Yes, with independent streams'], ['Head-of-line blocking', 'At HTTP level', 'Gone at HTTP level, still at TCP level', 'Gone'], ['Handshake', 'TCP + TLS (2–3 RTT)', 'TCP + TLS', '1 RTT (0-RTT resumption), TLS 1.3 built in']] },
    { t: 'quiz', q: 'Which HTTP method is NOT idempotent?', options: ['PUT', 'DELETE', 'POST', 'GET'], answer: 2, why: 'Calling POST /orders twice typically creates two orders. PUT, DELETE and GET leave the server in the same state however many times you repeat them.' },
    { t: 'h', text: 'HTTPS and the TLS handshake' },
    { t: 'p', text: "Plain HTTP is readable and modifiable by anyone on the path (café Wi-Fi, ISP). **TLS** gives three things: **confidentiality** (encryption), **integrity** (tamper detection) and **authentication** (you are really talking to example.com, proven via a certificate). It uses slow-but-clever *asymmetric* crypto only to agree on a key, then fast *symmetric* encryption (AES-GCM / ChaCha20) for the data." },
    { t: 'diagram', kind: 'seq', title: 'TLS 1.3 handshake (1 round trip)', actors: ['Client (browser)', 'Server'], messages: [{ from: 0, to: 1, text: 'ClientHello: TLS 1.3, cipher suites, key share (ECDHE public)' }, { from: 1, to: 0, text: 'ServerHello: chosen cipher, server key share', dashed: true }, { from: 1, to: 0, text: '{Certificate, CertificateVerify, Finished} — already encrypted', dashed: true }, { from: 0, to: 1, text: 'Client verifies cert chain; sends {Finished}' }, { from: 0, to: 1, text: 'Application data (HTTP request), encrypted with session keys' }, { from: 1, to: 0, text: 'Application data (response)', dashed: true }] },
    { t: 'steps', items: [
      { title: 'Key exchange (ECDHE)', text: 'Both sides contribute an ephemeral public value; each combines it with its own private value to derive the **same shared secret** without ever sending it. Ephemeral keys give **forward secrecy**: stealing the server key later cannot decrypt recorded traffic.' },
      { title: 'Certificate check', text: "The server's certificate (X.509) binds its domain to a public key and is signed by a **Certificate Authority**. The browser walks the chain up to a root CA it already trusts, checks the domain, expiry and revocation." },
      { title: 'Proof of possession', text: 'The server signs the handshake transcript with its private key (CertificateVerify), proving it really owns the certificate.' },
      { title: 'Symmetric session keys', text: 'Traffic keys are derived from the shared secret. All further data is AES-GCM/ChaCha20-encrypted with authentication tags.' }] },
    { t: 'callout', kind: 'warn', title: 'TLS 1.2 vs 1.3', text: "TLS 1.2 needs **2 round trips** and still allows weak legacy options (RSA key exchange, no forward secrecy). TLS 1.3 needs **1 RTT** (0-RTT on resumption, with replay risk), removes obsolete ciphers and always uses forward-secret key exchange. Disable SSLv3, TLS 1.0 and 1.1 everywhere." },
    { t: 'table', title: 'Which crypto does what', head: ['Tool', 'Kind', 'Job in HTTPS'], rows: [['ECDHE / RSA', 'Asymmetric', 'Key agreement / signatures (certificate)'], ['AES-GCM, ChaCha20-Poly1305', 'Symmetric (AEAD)', 'Encrypt + authenticate the data stream'], ['SHA-256 / HKDF', 'Hash', 'Transcript hashes, key derivation'], ['Certificate + CA chain', 'PKI', 'Prove identity of the server']] },
    { t: 'h', text: 'The grand finale: what happens when you type a URL?' },
    { t: 'p', text: "The most asked networking question ever. Tie everything together, in order, and mention caching at every step." },
    { t: 'diagram', kind: 'flow', title: 'Typing https://www.example.com/ and pressing Enter', direction: 'col', steps: [{ label: '1. Parse URL & check caches', sub: 'scheme, host, path; HSTS list; browser/OS DNS cache', tone: 'violet' }, { label: '2. DNS lookup', sub: 'resolver → root → TLD → authoritative (UDP 53)', tone: 'cyan' }, { label: '3. TCP handshake', sub: 'SYN, SYN+ACK, ACK to port 443 (via ARP + router, NAT)', tone: 'pink' }, { label: '4. TLS handshake', sub: 'key exchange, certificate validation', tone: 'amber' }, { label: '5. HTTP request', sub: 'through CDN / load balancer to an app server', tone: 'green' }, { label: '6. Server work', sub: 'app logic, cache, DB query, build response', tone: 'violet' }, { label: '7. Response & render', sub: 'HTML parse → DOM, CSSOM → layout → paint; more requests for JS/CSS/images', tone: 'cyan' }] },
    { t: 'hand', text: "Is answer me Layers ka reference do: DNS = app layer, TCP = transport, IP routing = network, ARP/Ethernet = link. Interviewer ko dikhta hai ki tum sab connect kar paa rahe ho.", tone: 'green' },
    { t: 'code', lang: 'javascript', title: 'whats-happening.mjs — watch the phases from Node', code: `import dns from 'node:dns/promises';
import tls from 'node:tls';

const host = 'example.com';

console.time('dns');
const { address } = await dns.lookup(host);
console.timeEnd('dns');

console.time('tcp+tls');
const socket = tls.connect({ host: address, port: 443, servername: host }, () => {
  console.timeEnd('tcp+tls');
  console.log('protocol:', socket.getProtocol());
  console.log('cipher  :', socket.getCipher().name);
  console.log('cert CN :', socket.getPeerCertificate().subject.CN);
  socket.write('GET / HTTP/1.1\\r\\nHost: ' + host + '\\r\\nConnection: close\\r\\n\\r\\n');
});
socket.once('data', (d) => { console.log(d.toString().split('\\r\\n')[0]); socket.end(); });`, notes: [{ line: 7, text: 'Phase 1: DNS lookup returns an IP' }, { line: 11, text: 'servername sets SNI so the right certificate is picked on shared IPs' }, { line: 13, text: 'After the handshake, which version and cipher won?' }, { line: 16, text: 'Hand-written HTTP over the encrypted socket' }], output: 'dns: 12ms\ntcp+tls: 58ms\nprotocol: TLSv1.3\ncipher  : TLS_AES_256_GCM_SHA384\ncert CN : example.com\nHTTP/1.1 200 OK' },
    { t: 'qa', title: 'Interview round: application layer', items: [
      { q: 'What happens when you type a URL in the browser and press Enter?', a: 'Browser parses the URL and checks caches/HSTS; DNS resolves the hostname to an IP (browser, OS, resolver caches, then root/TLD/authoritative); a TCP (or QUIC) connection is established; for HTTPS a TLS handshake negotiates keys and validates the certificate; the browser sends the HTTP request, possibly through CDN/load balancer; the server processes it (cache/DB) and responds; the browser parses HTML, builds DOM and CSSOM, fetches sub-resources and renders.' },
      { q: 'What is the difference between HTTP and HTTPS?', a: 'HTTPS is HTTP carried over TLS: traffic is encrypted, integrity-protected and the server is authenticated via a certificate. Port 443 instead of 80.' },
      { q: 'Why does TLS use both asymmetric and symmetric encryption?', a: 'Asymmetric crypto solves key exchange and authentication but is slow; symmetric crypto is fast for bulk data. TLS uses the first to agree on keys and the second for the actual traffic.' },
      { q: 'What is a CNAME and can it be at the root domain?', a: 'An alias from one name to another canonical name. It cannot coexist with other records, so it is not allowed at the zone apex (example.com); providers offer ALIAS/ANAME flattening instead.' },
      { q: 'GET vs POST?', a: 'GET is for safe, idempotent, cacheable reads with parameters in the URL. POST sends data in the body, is not idempotent and is not cached by default. Never put secrets in a GET URL — they end up in logs and history.' },
      { q: 'What is CORS?', a: 'A browser rule that stops a page from reading responses of a different origin unless the server opts in via headers like Access-Control-Allow-Origin. Non-simple requests trigger an OPTIONS preflight. It is enforced by the browser, not the server.' } ] },
    { t: 'keypoints', items: ['DNS: hierarchical, cached by TTL; A/AAAA/CNAME/MX/NS/TXT; UDP 53.', 'HTTP is stateless request/response; know methods, idempotency, status classes; HTTP/3 = QUIC over UDP.', 'TLS 1.3: one round trip, ECDHE key exchange, certificate chain validation, AEAD symmetric encryption.', 'URL journey: cache → DNS → TCP → TLS → HTTP → server → render, with caching at every stage.', 'Cookies, tokens and sessions exist because HTTP is stateless.'] },
  ],
},
{
  id: 'keys-normalization', title: 'Keys, Relationships & Normalization', minutes: 22, part: 'Part 3 · DBMS',
  summary: 'Super/candidate/primary/foreign keys, functional dependencies, and 1NF to BCNF with a messy table fixed step by step.',
  blocks: [
    { t: 'h', text: 'Why DBMS instead of files?' },
    { t: 'p', text: "Store student marks in a CSV and soon you have duplicate data, half-finished updates after a crash, two people overwriting each other and no way to say 'only admins may see this'. A **DBMS** gives you structured storage, a query language, concurrency control, crash recovery, security and integrity rules. In this lecture we focus on *designing* tables well." },
    { t: 'h', text: 'Keys: how rows are identified' },
    { t: 'table', title: 'The key family — with a Student(RollNo, Email, Aadhaar, Name, Phone) example', head: ['Key', 'Definition', 'Example'], rows: [['**Super key**', 'Any set of attributes that uniquely identifies a row (may contain extras)', '{RollNo}, {RollNo, Name}, {Email, Phone}'], ['**Candidate key**', 'A *minimal* super key — remove any attribute and uniqueness is lost', '{RollNo}, {Email}, {Aadhaar}'], ['**Primary key**', 'The one candidate key you choose; NOT NULL + unique', '{RollNo}'], ['**Alternate key**', 'Candidate keys not chosen as primary', '{Email}, {Aadhaar}'], ['**Composite key**', 'Key made of 2+ columns', '{StudentID, CourseID} in Enrollment'], ['**Foreign key**', 'Column(s) referencing a primary key in another table; enforces referential integrity', 'Enrollment.StudentID → Student.RollNo'], ['**Surrogate key**', 'Meaningless generated ID (auto-increment / UUID)', '`id BIGSERIAL`']] },
    { t: 'diagram', kind: 'tree', title: 'Keys nest inside each other', root: { label: 'Super keys', sub: 'all uniquely identifying sets', children: [{ label: 'Candidate keys', sub: 'minimal super keys', children: [{ label: 'Primary key', sub: 'the chosen one' }, { label: 'Alternate keys', sub: 'the rest' }] }, { label: 'Non-minimal super keys', sub: 'RollNo + Name…' }] } },
    { t: 'callout', kind: 'tip', title: 'Natural vs surrogate keys', text: "Email, Aadhaar or phone as a primary key feels natural until someone changes their email — now every foreign key must change. Most apps use a stable surrogate `id` as primary key and keep email as a `UNIQUE` column. (And never store Aadhaar in plaintext anyway.)" },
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
    { t: 'cards', items: [{ icon: '1️⃣', title: 'One-to-one', text: 'User ↔ Profile. FK with UNIQUE on either side.' }, { icon: '🔁', title: 'One-to-many', text: 'Department → Employees. FK on the "many" side.' }, { icon: '🕸️', title: 'Many-to-many', text: 'Students ↔ Courses. Needs a junction table holding both FKs.' }] },
    { t: 'h', text: 'Why normalise? The anomalies' },
    { t: 'p', text: "Consider one flat table where everything about orders is crammed together:" },
    { t: 'table', title: 'Orders_flat (key = {OrderID, ProductID})', head: ['OrderID', 'CustomerID', 'CustomerName', 'CustomerCity', 'ProductID', 'ProductName', 'Qty'], rows: [['101', 'C1', 'Asha', 'Pune', 'P1', 'Keyboard', '1'], ['101', 'C1', 'Asha', 'Pune', 'P2', 'Mouse', '2'], ['102', 'C2', 'Ravi', 'Delhi', 'P1', 'Keyboard', '1'], ['103', 'C1', 'Asha', 'Pune', 'P3', 'Monitor', '1']] },
    { t: 'list', items: ["**Update anomaly**: Asha moves to Mumbai — you must edit three rows; miss one and the data contradicts itself.", "**Insert anomaly**: you cannot add a new product until someone orders it (OrderID is part of the key).", "**Delete anomaly**: delete order 102 and you lose the fact that Ravi from Delhi and that customer exist at all."] },
    { t: 'h', text: 'Functional dependencies: the engine of normalization' },
    { t: 'p', text: "`A → B` means: if two rows agree on A, they must agree on B. Here `CustomerID → CustomerName, CustomerCity` and `ProductID → ProductName`. A **partial dependency** is a non-key attribute depending on *part* of a composite key. A **transitive dependency** is a non-key attribute depending on another non-key attribute (`A → B → C`)." },
    { t: 'diagram', kind: 'flow', title: 'Normalization ladder', direction: 'row', steps: [{ label: '1NF', sub: 'atomic values, no repeating groups', tone: 'cyan' }, { label: '2NF', sub: 'no partial dependency', tone: 'green' }, { label: '3NF', sub: 'no transitive dependency', tone: 'amber' }, { label: 'BCNF', sub: 'every determinant is a candidate key', tone: 'pink' }], edges: ['remove partial deps', 'remove transitive deps', 'fix odd determinants'] },
    { t: 'steps', items: [
      { title: '1NF — atomic cells', text: "Each cell holds one value; no lists like `phones = '9876, 9123'` and no repeating columns (`phone1, phone2`). Split into rows or a child table. Every row must be uniquely identifiable." },
      { title: '2NF — no partial dependency', text: "Applies to composite keys. In Orders_flat, `CustomerName` depends only on OrderID (via customer) and `ProductName` only on ProductID — parts of the key. Move product facts to `Products(ProductID, ProductName)`, order facts to `Orders(OrderID, CustomerID, …)`, leave `OrderItems(OrderID, ProductID, Qty)`." },
      { title: '3NF — no transitive dependency', text: "In `Orders(OrderID, CustomerID, CustomerName, CustomerCity)` we have OrderID → CustomerID → CustomerName. Move customer facts to `Customers(CustomerID, Name, City)`. Rule of thumb: every non-key attribute depends on **the key, the whole key, and nothing but the key**." },
      { title: 'BCNF — stricter 3NF', text: "For every dependency X → Y, X must be a super key. Differs from 3NF only in rare cases where a non-key attribute determines part of a candidate key, e.g. Teaching(Student, Course, Teacher) when each teacher teaches exactly one course (Teacher → Course): decompose to (Teacher, Course) and (Student, Teacher)." }] },
    { t: 'diagram', kind: 'graph', title: 'Result: Orders_flat decomposed to 3NF', nodes: [{ id: 'c', label: 'Customers (CustomerID PK, Name, City)', x: 18, y: 15, tone: 'cyan' }, { id: 'o', label: 'Orders (OrderID PK, CustomerID FK)', x: 50, y: 50, tone: 'violet' }, { id: 'i', label: 'OrderItems (OrderID, ProductID, Qty)', x: 80, y: 85, tone: 'amber' }, { id: 'p', label: 'Products (ProductID PK, Name)', x: 22, y: 85, tone: 'green' }], edges: [{ from: 'o', to: 'c', label: 'customer', directed: true }, { from: 'i', to: 'o', label: 'order', directed: true }, { from: 'i', to: 'p', label: 'product', directed: true }] },
    { t: 'quiz', q: 'A table has key {StudentID, CourseID} and a column CourseName that depends only on CourseID. Which normal form is violated?', options: ['1NF', '2NF', '3NF', 'BCNF only'], answer: 1, why: 'CourseName depends on part of the composite key (CourseID): a partial dependency, which violates 2NF.' },
    { t: 'callout', kind: 'warn', title: 'Normalization is not a religion', text: "More tables means more JOINs. Read-heavy analytics, reporting and some NoSQL designs **denormalise on purpose**: duplicate a column, keep a pre-computed total. Do it deliberately, after measuring, and own the job of keeping copies in sync." },
    { t: 'hand', text: "Interview shortcut: 1NF = atomic, 2NF = poori key pe depend, 3NF = sirf key pe depend, BCNF = har determinant key ho. 'Key, whole key, nothing but the key — so help me Codd.'", tone: 'pink' },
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
  id: 'acid-transactions-concurrency', title: 'ACID, Transactions & Concurrency Control', minutes: 24, part: 'Part 3 · DBMS',
  summary: 'Why transfers do not lose money: atomicity, isolation levels, anomalies, locking, MVCC and deadlocks in databases.',
  blocks: [
    { t: 'h', text: 'What is a transaction?' },
    { t: 'p', text: "A **transaction** is a group of operations treated as a single logical unit: all of it happens, or none of it does. Transfer ₹500 from Asha to Ravi = debit Asha + credit Ravi. If the server dies between the two, you must not lose ₹500 into thin air." },
    { t: 'code', lang: 'sql', title: 'transfer.sql', code: `BEGIN;

UPDATE accounts SET balance = balance - 500 WHERE id = 1 AND balance >= 500;
-- check rows affected = 1, else ROLLBACK

UPDATE accounts SET balance = balance + 500 WHERE id = 2;

COMMIT;     -- both changes become permanent together
-- ROLLBACK;   -- or undo everything since BEGIN`, notes: [{ line: 1, text: 'Start of the unit of work' }, { line: 3, text: 'The balance check lives INSIDE the same atomic statement' }, { line: 8, text: 'Only at COMMIT do changes become durable and visible to others' }] },
    { t: 'h', text: 'ACID' },
    { t: 'cards', items: [{ icon: '⚛️', title: 'Atomicity', text: 'All or nothing. Implemented with an undo log / rollback.' }, { icon: '✅', title: 'Consistency', text: 'A transaction moves the DB from one valid state to another — constraints, foreign keys, triggers hold. (Partly the app\'s job too.)' }, { icon: '🔒', title: 'Isolation', text: 'Concurrent transactions do not see each other\'s half-done work, as if they ran one by one.' }, { icon: '💾', title: 'Durability', text: 'Once committed, it survives a crash. Implemented with a write-ahead log (WAL) flushed to disk.' }] },
    { t: 'diagram', kind: 'graph', title: 'Transaction state diagram', nodes: [{ id: 'a', label: 'Active', x: 10, y: 50, tone: 'cyan' }, { id: 'pc', label: 'Partially committed', x: 40, y: 22, tone: 'amber' }, { id: 'c', label: 'Committed', x: 80, y: 22, tone: 'green' }, { id: 'f', label: 'Failed', x: 40, y: 80, tone: 'red' }, { id: 'ab', label: 'Aborted', x: 80, y: 80, tone: 'red' }], edges: [{ from: 'a', to: 'pc', label: 'last statement done', directed: true }, { from: 'pc', to: 'c', label: 'log flushed', directed: true }, { from: 'a', to: 'f', label: 'error', directed: true }, { from: 'pc', to: 'f', label: 'crash', directed: true }, { from: 'f', to: 'ab', label: 'rollback', directed: true }] },
    { t: 'callout', kind: 'remember', title: 'Write-ahead logging (WAL)', text: "Before changing a data page, the database appends the change to a sequential log and flushes it. After a crash it **replays** committed changes (redo) and **undoes** uncommitted ones. Sequential log writes are cheap, which is how Postgres/MySQL are both durable and fast." },
    { t: 'h', text: 'What goes wrong without isolation' },
    { t: 'table', title: 'Concurrency anomalies', head: ['Anomaly', 'What happens', 'Example'], rows: [['**Dirty read**', 'Read data another transaction has not committed (and may roll back)', 'T2 sees T1\'s uncommitted +₹500, T1 rolls back'], ['**Non-repeatable read**', 'Same row read twice gives different values', 'T1 reads balance 1000; T2 commits update; T1 reads 500'], ['**Phantom read**', 'Same query returns different *set of rows*', 'T1 counts 5 orders; T2 inserts one; T1 counts 6'], ['**Lost update**', 'Two read-modify-write cycles overwrite each other', 'Both read stock = 10, both write 9; one sale vanished'], ['**Write skew**', 'Two transactions read overlapping data and write disjoint rows, breaking an invariant', 'Two doctors both go off-call because each saw the other on-call']] },
    { t: 'diagram', kind: 'seq', title: 'Lost update (no locking)', actors: ['Txn A', 'Database', 'Txn B'], messages: [{ from: 0, to: 1, text: 'SELECT stock → 10' }, { from: 2, to: 1, text: 'SELECT stock → 10' }, { from: 0, to: 1, text: 'UPDATE stock = 9 ; COMMIT' }, { from: 2, to: 1, text: 'UPDATE stock = 9 ; COMMIT (overwrites!)' }] },
    { t: 'table', title: 'SQL isolation levels (what each allows)', head: ['Level', 'Dirty read', 'Non-repeatable', 'Phantom', 'Notes'], rows: [['READ UNCOMMITTED', 'Possible', 'Possible', 'Possible', 'Almost never used (Postgres treats it as READ COMMITTED)'], ['READ COMMITTED', 'No', 'Possible', 'Possible', '**Default in PostgreSQL**, Oracle, SQL Server'], ['REPEATABLE READ', 'No', 'No', 'Possible by the standard*', '**Default in MySQL InnoDB**; Postgres version is snapshot isolation (no phantoms)'], ['SERIALIZABLE', 'No', 'No', 'No', 'Behaves as if one-by-one; may abort with serialization errors — retry']] },
    { t: 'hand', text: "*Standard ke table me REPEATABLE READ me phantom 'possible' hai, par asli databases (Postgres, InnoDB with gap locks) me practically kam hota hai. Interview me standard wala table bolo, phir real DB ka detail add karo.", tone: 'amber' },
    { t: 'quiz', q: 'Two transactions both read stock = 10 and then each writes stock = 9 after selling one item. This is a:', options: ['Dirty read', 'Phantom read', 'Lost update', 'Deadlock'], answer: 2, why: 'Both did read-modify-write on the same row and one overwrote the other\'s change, so one sale was lost. Prevent it with SELECT ... FOR UPDATE, atomic UPDATE stock = stock - 1, optimistic versioning, or SERIALIZABLE.' },
    { t: 'h', text: 'How databases enforce isolation' },
    { t: 'compare', left: { title: 'Pessimistic: locks (2PL)', tone: 'neutral', items: ['Shared (S) lock to read, exclusive (X) lock to write', '**Two-phase locking**: grow phase (acquire) then shrink phase (release, usually at commit) → guarantees serializability', 'Readers block writers and vice versa', 'Risk: deadlocks, waiting'] }, right: { title: 'MVCC (what Postgres/InnoDB use)', tone: 'good', items: ['Each write creates a **new version** of the row stamped with a transaction ID', 'A reader sees a consistent **snapshot**, ignoring newer versions', '**Readers never block writers and writers never block readers**', 'Cost: old versions need cleanup (VACUUM in Postgres), write-write conflicts still lock'] } },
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
      { label: 'Optimistic (version column)', lang: 'sql', code: `-- read: SELECT stock, version FROM products WHERE id = 7;  (version = 12)
UPDATE products
SET stock = stock - 1, version = version + 1
WHERE id = 7 AND version = 12;
-- 0 rows updated => someone else changed it, retry` }] },
    { t: 'h', text: 'Deadlocks in databases' },
    { t: 'p', text: "Transaction A locks row 1 and wants row 2; B locks row 2 and wants row 1. The database keeps a **wait-for graph**, detects the cycle, and aborts one transaction (the **victim**) with an error such as `deadlock detected`. Your code must catch it and **retry**. Reduce them by touching rows in a consistent order, keeping transactions short and indexed (fewer locked rows)." },
    { t: 'code', lang: 'python', title: 'transfer_atomic.py — sqlite3 demo of rollback', code: `import sqlite3

con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE accounts(id INTEGER PRIMARY KEY, balance INTEGER CHECK(balance >= 0))")
con.executemany("INSERT INTO accounts VALUES (?, ?)", [(1, 1000), (2, 200)])
con.commit()

def transfer(src, dst, amount):
    try:
        with con:                      # BEGIN ... COMMIT, or ROLLBACK on exception
            con.execute("UPDATE accounts SET balance = balance - ? WHERE id = ?", (amount, src))
            con.execute("UPDATE accounts SET balance = balance + ? WHERE id = ?", (amount, dst))
        print("ok")
    except sqlite3.IntegrityError as e:
        print("failed, rolled back:", e)

transfer(1, 2, 300)    # ok
transfer(2, 1, 9999)   # CHECK fails on debit -> nothing changes
print(con.execute("SELECT * FROM accounts").fetchall())`, notes: [{ line: 10, text: 'The with-block is the transaction boundary' }, { line: 4, text: 'Constraint = the Consistency in ACID' }, { line: 17, text: 'Debit violates CHECK, exception triggers rollback of the whole block' }], output: 'ok\nfailed, rolled back: CHECK constraint failed: balance >= 0\n[(1, 700), (2, 500)]' },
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
  id: 'indexing-sql-nosql-cap', title: 'Indexing, B+ Trees, SQL vs NoSQL & CAP', minutes: 24, part: 'Part 3 · DBMS',
  summary: 'Why indexes make queries fast, how a B+ tree is laid out on disk, and how to choose between SQL and NoSQL using CAP.',
  blocks: [
    { t: 'h', text: 'The problem indexes solve' },
    { t: 'p', text: "A table of 10 million users sits on disk in pages. `SELECT * FROM users WHERE email = 'asha@x.com'` with no index forces a **full table scan**: read every page, compare every row. An **index** is a separate, sorted structure that maps column values to row locations, like the index at the back of a textbook." },
    { t: 'analogy', title: 'Real life me aise samjho', text: "500 page ki book me 'Normalization' dhundhna ho. Ya toh har page palto (full scan), ya last ke index me alphabetical dekho aur seedha page number pe jao (index lookup). Index ka price: extra pages chhapne padte hain aur book edit karo toh index bhi update karo." },
    { t: 'h', text: 'Why B+ trees?' },
    { t: 'p', text: "Disk reads are in page-sized blocks (4–16 KB) and are the slow part. A binary tree would be very deep (log₂ 10M ≈ 23 reads). A **B+ tree** has hundreds of keys per node, so it is extremely short: with ~200 keys per node, 3 levels address 8 million rows and 4 levels address 1.6 billion. Finding any row costs about 3–4 page reads, and the top levels are cached in RAM." },
    { t: 'diagram', kind: 'tree', title: 'A small B+ tree (order 3) on an indexed id column', caption: 'Internal nodes hold only separator keys. All real entries live in the leaves, which are linked left-to-right for range scans.', root: { label: '[ 30 | 60 ]', sub: 'root', children: [{ label: '[ 10 | 20 ]', sub: 'internal', children: [{ label: '5 · 8', sub: 'leaf →' }, { label: '10 · 15', sub: 'leaf →' }, { label: '20 · 25', sub: 'leaf →' }] }, { label: '[ 40 | 50 ]', sub: 'internal', children: [{ label: '30 · 35', sub: 'leaf →' }, { label: '40 · 45', sub: 'leaf →' }, { label: '50 · 55', sub: 'leaf →' }] }, { label: '[ 70 ]', sub: 'internal', children: [{ label: '60 · 65', sub: 'leaf →' }, { label: '70 · 90', sub: 'leaf' }] }] } },
    { t: 'table', title: 'B tree vs B+ tree', head: ['', 'B tree', 'B+ tree'], rows: [['Where is the data / row pointer?', 'In internal and leaf nodes', '**Only in leaves**'], ['Internal node fan-out', 'Lower (stores data too)', '**Higher** → shallower tree'], ['Range query `BETWEEN`', 'Needs tree traversal', 'Walk the linked leaves — very fast'], ['Search time', 'Can end early at an internal node', 'Always reaches a leaf — predictable'], ['Used by', 'Some file systems', 'Almost every RDBMS index (InnoDB, Postgres btree, SQL Server)']] },
    { t: 'steps', items: [
      { title: 'Search', text: 'Start at root, pick the child whose key range contains the target, repeat until a leaf. O(log n) page reads.' },
      { title: 'Insert', text: 'Find the leaf; insert in order. If the leaf overflows, **split** it in two and push the middle key up. Splits may cascade to the root, which is how the tree grows taller — evenly, always balanced.' },
      { title: 'Range scan', text: 'Find the first key with a tree search, then follow the leaf links until the upper bound.' }] },
    { t: 'h', text: 'Clustered, non-clustered, composite, covering' },
    { t: 'table', title: 'Index flavours', head: ['Kind', 'Idea', 'Remember'], rows: [['**Clustered**', 'The table rows themselves are stored in key order (leaf = row). InnoDB primary key; SQL Server clustered index', 'Only **one** per table. Random UUID keys cause page splits'], ['**Non-clustered (secondary)**', 'Separate tree whose leaves store the key + a pointer (or the primary key in InnoDB)', 'Lookup = index seek + extra row fetch'], ['**Composite**', 'Index on `(a, b, c)`', '**Leftmost-prefix rule**: usable for `a`, `a,b`, `a,b,c`, not for `b` alone'], ['**Covering**', 'Index contains every column the query needs', 'Query is answered from the index alone (index-only scan)'], ['**Unique / partial / hash**', 'Enforce uniqueness / index a subset / equality only', 'Hash: O(1) equality, no ranges']] },
    { t: 'code', lang: 'sql', title: 'indexes.sql', code: `-- 10M-row orders table
EXPLAIN ANALYZE SELECT * FROM orders WHERE customer_id = 4821 AND status = 'PAID';
-- Seq Scan on orders  (cost=0.00..212000 ... ) Execution Time: 1840 ms

CREATE INDEX idx_orders_cust_status ON orders (customer_id, status);

EXPLAIN ANALYZE SELECT * FROM orders WHERE customer_id = 4821 AND status = 'PAID';
-- Index Scan using idx_orders_cust_status ... Execution Time: 0.4 ms

-- Leftmost prefix: uses the index
SELECT * FROM orders WHERE customer_id = 4821;
-- Does NOT use it (skips the first column)
SELECT * FROM orders WHERE status = 'PAID';

-- Function on the column defeats the index
SELECT * FROM users WHERE LOWER(email) = 'asha@x.com';   -- needs an expression index
SELECT * FROM users WHERE name LIKE '%sha';              -- leading wildcard = scan`, notes: [{ line: 2, text: 'ALWAYS check the plan with EXPLAIN ANALYZE' }, { line: 5, text: 'Equality column first, then the range/sort column — usually' }, { line: 12, text: 'Not usable: status is not the leftmost column' }, { line: 15, text: 'Wrapping the column in a function hides it from the index' }] },
    { t: 'callout', kind: 'warn', title: 'Indexes are not free', text: "Every INSERT/UPDATE/DELETE must also update every index on that table, and indexes eat disk and RAM. Over-indexing slows writes. Index columns used in WHERE, JOIN, ORDER BY — and low-cardinality columns (gender, boolean) alone are usually not worth it." },
    { t: 'quiz', q: 'You have a composite index on (country, city, pincode). Which query can NOT use it efficiently?', options: ['WHERE country = \'IN\'', 'WHERE country = \'IN\' AND city = \'Pune\'', 'WHERE city = \'Pune\'', 'WHERE country = \'IN\' AND city = \'Pune\' AND pincode = \'411001\''], answer: 2, why: 'Leftmost-prefix rule: the index is sorted by country first, so filtering only by city cannot seek into it.' },
    { t: 'h', text: 'SQL vs NoSQL' },
    { t: 'table', title: 'Choosing a database family', head: ['', 'SQL (relational)', 'NoSQL'], rows: [['Model', 'Tables, rows, fixed schema, JOINs', 'Document (MongoDB), key-value (Redis, DynamoDB), wide-column (Cassandra), graph (Neo4j)'], ['Schema', 'Strict, migrations', 'Flexible / schema-on-read'], ['Transactions', 'Full ACID, multi-row', 'Varies; many offer single-document or limited multi-doc ACID'], ['Scaling', 'Vertical first; replicas, sharding is harder', 'Designed for horizontal scale / sharding'], ['Queries', 'Powerful ad-hoc SQL, aggregations', 'Fast on the access patterns you model for'], ['Best for', 'Money, orders, anything with relationships and integrity', 'Huge scale, caching, sessions, event/log data, flexible content']] },
    { t: 'hand', text: "'NoSQL scalable hai, SQL nahi' — ye half-truth hai. Postgres bhi lakhon QPS handle karta hai sahi design ke saath. Default choice Postgres; NoSQL tab jab specific need (scale, shape, latency) ho.", tone: 'green' },
    { t: 'h', text: 'CAP theorem' },
    { t: 'p', text: "In a distributed data store, when a **network partition** (P) happens — nodes cannot talk to each other — you must choose between **Consistency** (every read sees the latest write, or an error) and **Availability** (every request gets a non-error response, maybe stale data). Partitions are a fact of life, so the real choice is CP or AP *during a partition*. When there is no partition you can have both." },
    { t: 'diagram', kind: 'graph', title: 'CAP triangle: pick two... but P is not optional', nodes: [{ id: 'c', label: 'C: Consistency', x: 50, y: 10, tone: 'violet' }, { id: 'a', label: 'A: Availability', x: 12, y: 85, tone: 'cyan' }, { id: 'p', label: 'P: Partition tolerance', x: 88, y: 85, tone: 'amber' }], edges: [{ from: 'c', to: 'a', label: 'CA: single node only' }, { from: 'c', to: 'p', label: 'CP: HBase, MongoDB (default), etcd' }, { from: 'a', to: 'p', label: 'AP: Cassandra, DynamoDB (eventual)' }] },
    { t: 'compare', left: { title: 'CP choice', tone: 'neutral', items: ['During a partition, reject or block writes on the minority side', 'Everyone who gets an answer gets the correct one', 'Banking ledgers, inventory, leader election'] }, right: { title: 'AP choice', tone: 'neutral', items: ['Keep serving requests on both sides; reconcile later', '**Eventual consistency** — replicas converge when the partition heals', 'Shopping carts, likes counters, feeds, DNS'] } },
    { t: 'callout', kind: 'info', title: 'BASE and PACELC', text: "NoSQL systems often describe themselves as **BASE**: Basically Available, Soft state, Eventually consistent — the counterpart of ACID. **PACELC** extends CAP: if Partition, choose A or C; **E**lse (normal operation), choose between **L**atency and **C**onsistency. Replication always costs something." },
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
  id: 'oop-pillars-solid', title: 'OOP Pillars & SOLID Principles', minutes: 25, part: 'Part 4 · OOP & Design',
  summary: 'Encapsulation, abstraction, inheritance, polymorphism in real code, then SOLID with a bad version and a good version of each.',
  blocks: [
    { t: 'h', text: 'Objects: bundling data with behaviour' },
    { t: 'p', text: "Procedural code keeps data in one place and functions in another. **Object-oriented programming** bundles the two: a **class** is a blueprint, an **object** is one instance with its own state, and **methods** are the operations that work on that state. The aim is not 'use classes everywhere' — it is to manage complexity by giving each piece of code one clear owner." },
    { t: 'cards', items: [{ icon: '🔒', title: 'Encapsulation', text: 'Hide state, expose a small safe interface.' }, { icon: '🎭', title: 'Abstraction', text: 'Show *what* it does, hide *how*.' }, { icon: '🧬', title: 'Inheritance', text: 'Reuse and specialise an existing type (is-a).' }, { icon: '🔀', title: 'Polymorphism', text: 'Same call, different behaviour depending on the object.' }] },
    { t: 'h', text: 'Encapsulation' },
    { t: 'p', text: "Protect an object's invariants. If `balance` is a public field anyone can set it to −1,000,000. Make it private, and let only methods that enforce the rules change it." },
    { t: 'codetabs', tabs: [
      { label: 'Java', lang: 'java', code: `public class BankAccount {
    private long balancePaise;                 // hidden state

    public BankAccount(long openingPaise) {
        if (openingPaise < 0) throw new IllegalArgumentException("negative");
        this.balancePaise = openingPaise;
    }
    public void withdraw(long paise) {
        if (paise <= 0 || paise > balancePaise)
            throw new IllegalStateException("invalid withdrawal");
        balancePaise -= paise;                 // invariant kept: never negative
    }
    public long balance() { return balancePaise; }   // read-only view
}`, notes: [{ line: 2, text: 'private: only this class can touch it' }, { line: 9, text: 'All rules live in one place' }, { line: 14, text: 'Getter without a setter = read-only' }] },
      { label: 'Python', lang: 'python', code: `class BankAccount:
    def __init__(self, opening_paise: int):
        if opening_paise < 0:
            raise ValueError("negative")
        self._balance = opening_paise      # single underscore = "internal, please don't touch"

    def withdraw(self, paise: int) -> None:
        if paise <= 0 or paise > self._balance:
            raise ValueError("invalid withdrawal")
        self._balance -= paise

    @property
    def balance(self) -> int:              # read-only attribute
        return self._balance`, notes: [{ line: 5, text: 'Python relies on convention (_x); __x does name-mangling, still not true privacy' }, { line: 11, text: '@property gives attribute syntax with method control' }] },
      { label: 'JavaScript', lang: 'javascript', code: `class BankAccount {
  #balance;                          // truly private (ES2022)

  constructor(openingPaise) {
    if (openingPaise < 0) throw new RangeError('negative');
    this.#balance = openingPaise;
  }
  withdraw(paise) {
    if (paise <= 0 || paise > this.#balance) throw new RangeError('invalid');
    this.#balance -= paise;
  }
  get balance() { return this.#balance; }
}

const acc = new BankAccount(5000);
// acc.#balance  -> SyntaxError: private field` , notes: [{ line: 2, text: '# fields are enforced by the language, not a convention' }, { line: 12, text: 'getter only, so acc.balance = 1 silently fails/throws in strict mode' }] }] },
    { t: 'h', text: 'Abstraction: interface vs implementation' },
    { t: 'p', text: "You drive a car with a steering wheel and pedals; you do not need to know about the fuel injector. In code, abstraction is an **interface** or **abstract class** that states the contract while concrete classes decide the how. Encapsulation hides *data*; abstraction hides *complexity*." },
    { t: 'table', title: 'Abstract class vs interface (Java flavour)', head: ['', 'Abstract class', 'Interface'], rows: [['State (fields)', 'Yes', 'Only constants'], ['Constructors', 'Yes', 'No'], ['Inheritance', 'Single class only', 'A class can implement many'], ['Methods', 'Abstract + concrete', 'Abstract + `default` / static'], ['Use when', 'Related classes share code/state ("is-a")', 'Unrelated classes share a capability ("can-do": `Comparable`, `Runnable`)']] },
    { t: 'h', text: 'Inheritance and polymorphism' },
    { t: 'p', text: "A subclass reuses and extends a parent. **Polymorphism** is the payoff: code written against the parent type works with any child, and the right method runs at **runtime** (dynamic dispatch, via a virtual table). Compile-time flavour = method **overloading**; runtime flavour = method **overriding**." },
    { t: 'code', lang: 'java', title: 'Payments.java — runtime polymorphism', code: `interface PaymentMethod {
    boolean pay(long paise);
}

class UpiPayment implements PaymentMethod {
    public boolean pay(long paise) { System.out.println("UPI: " + paise); return true; }
}
class CardPayment implements PaymentMethod {
    public boolean pay(long paise) { System.out.println("Card: " + paise); return true; }
}

public class Checkout {
    static void complete(PaymentMethod m, long paise) {
        m.pay(paise);                 // which pay()? decided at runtime
    }
    public static void main(String[] args) {
        complete(new UpiPayment(), 49900);
        complete(new CardPayment(), 120000);
    }
}`, notes: [{ line: 1, text: 'Abstraction: the contract' }, { line: 14, text: 'Depends only on the interface, never on concrete classes' }, { line: 15, text: 'Dynamic dispatch picks UpiPayment.pay or CardPayment.pay from the real object type' }], output: 'UPI: 49900\nCard: 120000' },
    { t: 'compare', left: { title: 'Inheritance (is-a)', tone: 'neutral', items: ['Tight coupling to the parent', 'Fragile base class problem', 'Good for true taxonomy: `Dog` is an `Animal`'] }, right: { title: 'Composition (has-a)', tone: 'good', items: ['Assemble behaviour from small parts', 'Swap parts at runtime', '**Prefer composition over inheritance** — the standard advice'] } },
    { t: 'callout', kind: 'interview', title: 'Overloading vs overriding', text: "**Overloading**: same method name, different parameters, same class — resolved at compile time. **Overriding**: subclass redefines a parent's method with the same signature — resolved at runtime. Also: Java has no multiple inheritance of classes (diamond problem) but allows multiple interfaces; Python uses the MRO (C3 linearisation)." },
    { t: 'quiz', q: 'Which statement about runtime polymorphism is true?', options: ['It is resolved by the compiler using the declared type', 'It requires method overloading', 'The method executed depends on the actual object type', 'It only works with abstract classes'], answer: 2, why: 'Dynamic dispatch looks at the real object at runtime; it works with interfaces, abstract classes or plain overridden methods.' },
    { t: 'h', text: 'SOLID: five rules for code that survives change' },
    { t: 'p', text: "Coined by Robert C. Martin. They are guidelines, not laws — but interviewers love them, and they genuinely reduce pain in growing codebases." },
    { t: 'h3', text: 'S — Single Responsibility' },
    { t: 'p', text: "A class should have **one reason to change**. If the same class changes when the tax rule changes *and* when the email template changes, it is doing two jobs." },
    { t: 'codetabs', tabs: [
      { label: 'Bad', lang: 'javascript', code: `class Invoice {
  constructor(items) { this.items = items; }
  total()      { return this.items.reduce((s, i) => s + i.price * i.qty, 0); }
  printPdf()   { /* layout + PDF library code */ }
  saveToDb()   { /* SQL queries */ }
  emailToUser(){ /* SMTP code */ }
}` },
      { label: 'Good', lang: 'javascript', code: `class Invoice {
  constructor(items) { this.items = items; }
  total() { return this.items.reduce((s, i) => s + i.price * i.qty, 0); }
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
    elif kind == "festival":                 # every new offer edits this function
        return order.total * 0.20` },
      { label: 'Good', lang: 'python', code: `from abc import ABC, abstractmethod

class Discount(ABC):
    @abstractmethod
    def apply(self, total: float) -> float: ...

class NoDiscount(Discount):
    def apply(self, total): return 0
class StudentDiscount(Discount):
    def apply(self, total): return total * 0.10
class FestivalDiscount(Discount):            # new offer = new class, nothing edited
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
    @Override void setWidth(int w)  { this.w = w; this.h = w; }   // surprise!
    @Override void setHeight(int h) { this.w = h; this.h = h; }
}

static void resize(Rectangle r) {
    r.setWidth(5);
    r.setHeight(4);
    assert r.area() == 20;      // fails for Square: area is 16
}`, notes: [{ line: 8, text: 'The child silently changes the contract: setWidth now also changes height' }, { line: 16, text: 'Code written against Rectangle breaks when given a Square — that is a Liskov violation' }] },
    { t: 'hand', text: "Fix: Square aur Rectangle ko 'Shape' interface ke through alag rakho (area() sab implement karein). 'Is-a' real life me hota hai, behaviour me nahi — behaviour compatible ho tabhi inherit karo.", tone: 'amber' },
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
    { t: 'codetabs', tabs: [
      { label: 'Bad', lang: 'javascript', code: `import { SmtpClient } from './smtp.js';

class SignupService {
  constructor() { this.mailer = new SmtpClient('smtp.gmail.com'); }  // hard-wired
  register(user) {
    // ... save user ...
    this.mailer.send(user.email, 'Welcome!');   // can't test without real SMTP
  }
}` },
      { label: 'Good', lang: 'javascript', code: `class SignupService {
  constructor(mailer) { this.mailer = mailer; }   // any object with send()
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
    { t: 'table', title: 'SOLID one-page summary', head: ['Letter', 'Rule', 'Smell it fixes', 'One-liner'], rows: [['**S**', 'Single Responsibility', 'God classes', 'One reason to change'], ['**O**', 'Open/Closed', 'Giant if/else on type', 'Extend by adding, not editing'], ['**L**', 'Liskov Substitution', 'Subclass that throws or surprises', 'Children must honour the parent contract'], ['**I**', 'Interface Segregation', 'Empty / throwing methods', 'Small focused interfaces'], ['**D**', 'Dependency Inversion', '`new` everywhere, untestable code', 'Depend on abstractions, inject details']] },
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
  id: 'design-patterns', title: 'Design Patterns: Singleton, Factory, Observer, Strategy', minutes: 22, part: 'Part 4 · OOP & Design',
  summary: 'Four patterns you will actually meet in code and interviews, with working implementations and when not to use them.',
  blocks: [
    { t: 'h', text: 'What is a design pattern?' },
    { t: 'p', text: "A design pattern is a **named, reusable solution to a recurring design problem** — not a library you import, but a shape you recognise. The 1994 book by the 'Gang of Four' catalogued 23 of them in three families. Knowing the names gives your team a shared vocabulary: 'make that a Strategy' replaces a ten-minute explanation." },
    { t: 'cards', items: [{ icon: '🏭', title: 'Creational', text: 'How objects get created: Singleton, Factory, Builder, Prototype.' }, { icon: '🧩', title: 'Structural', text: 'How objects are composed: Adapter, Decorator, Facade, Proxy.' }, { icon: '🔄', title: 'Behavioural', text: 'How objects talk and share work: Observer, Strategy, Command, State, Iterator.' }] },
    { t: 'h', text: 'Singleton: exactly one instance' },
    { t: 'p', text: "Guarantee a class has only one instance and give a global access point: a config object, a logger, a connection pool. The trick is a private constructor plus a static accessor." },
    { t: 'codetabs', tabs: [
      { label: 'Java (thread-safe)', lang: 'java', code: `public class AppConfig {
    private static volatile AppConfig instance;

    private AppConfig() { /* load files, env vars */ }

    public static AppConfig getInstance() {
        if (instance == null) {                     // 1st check: no lock (fast path)
            synchronized (AppConfig.class) {
                if (instance == null) {             // 2nd check: inside lock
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
    { t: 'callout', kind: 'warn', title: 'Singleton is the most over-used pattern', text: "It is a global variable in a suit: hidden dependencies, hard to test (state leaks between tests), problematic with multiple threads or processes. Prefer creating one object at startup and **injecting** it. Use a true singleton only for things that are genuinely unique, such as a connection pool or logger." },
    { t: 'h', text: 'Factory: let one place decide which class to create' },
    { t: 'p', text: "Callers ask for *something that does X*; the factory decides the concrete class. This removes `new ConcreteClass()` (and its imports) from business logic and gives you one place to add new types." },
    { t: 'code', lang: 'javascript', title: 'notifier-factory.js', code: `class EmailNotifier { send(to, msg) { console.log('email ->', to, msg); } }
class SmsNotifier   { send(to, msg) { console.log('sms   ->', to, msg); } }
class PushNotifier  { send(to, msg) { console.log('push  ->', to, msg); } }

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
createNotifier(user.preferredChannel).send(user.contact, 'Your OTP is 482913');`, notes: [{ line: 5, text: 'Registry map keeps the factory open for extension (add a line, no if/else chain)' }, { line: 12, text: 'Fail loudly on unknown input' }, { line: 18, text: 'Business code never mentions concrete classes' }], output: "sms   -> 98xxxxxx12 Your OTP is 482913" },
    { t: 'table', title: 'Simple Factory vs Factory Method vs Abstract Factory', head: ['Name', 'Idea', 'Example'], rows: [['Simple factory', 'One function/class with a switch that returns objects', '`createNotifier("sms")`'], ['**Factory Method**', 'Base class defines `create()`; subclasses decide the type', '`Dialog.createButton()` overridden by `WindowsDialog` / `WebDialog`'], ['**Abstract Factory**', 'Factory of *families* of related objects', 'UIFactory → (Button, Checkbox) for Dark or Light theme']] },
    { t: 'h', text: 'Observer: tell me when something happens' },
    { t: 'p', text: "One **subject** keeps a list of **observers** and notifies them all when its state changes — without knowing who they are. It is the idea behind DOM `addEventListener`, Node's `EventEmitter`, Redux subscriptions, RxJS and every pub-sub system." },
    { t: 'diagram', kind: 'seq', title: 'Observer in action', actors: ['Order (subject)', 'EmailService', 'InventoryService', 'AnalyticsService'], messages: [{ from: 1, to: 0, text: 'subscribe()' }, { from: 2, to: 0, text: 'subscribe()' }, { from: 3, to: 0, text: 'subscribe()' }, { from: 0, to: 0, text: 'status = PAID' }, { from: 0, to: 1, text: 'notify(order)' }, { from: 0, to: 2, text: 'notify(order)' }, { from: 0, to: 3, text: 'notify(order)' }] },
    { t: 'code', lang: 'javascript', title: 'observer.js', code: `class EventBus {
  #handlers = new Map();               // event -> Set of callbacks

  on(event, fn) {
    if (!this.#handlers.has(event)) this.#handlers.set(event, new Set());
    this.#handlers.get(event).add(fn);
    return () => this.#handlers.get(event).delete(fn);   // unsubscribe handle
  }
  emit(event, payload) {
    for (const fn of this.#handlers.get(event) ?? []) fn(payload);
  }
}

const bus = new EventBus();
const stopEmail = bus.on('order.paid', (o) => console.log('email receipt for', o.id));
bus.on('order.paid', (o) => console.log('reserve stock for', o.id));

bus.emit('order.paid', { id: 'A-1001' });
stopEmail();                             // no memory leak: always unsubscribe
bus.emit('order.paid', { id: 'A-1002' });`, notes: [{ line: 7, text: 'Returning an unsubscribe function avoids the classic leaked-listener bug' }, { line: 10, text: 'The subject loops over observers; it knows nothing about them' }, { line: 19, text: 'Observers can be removed at any time' }], output: 'email receipt for A-1001\nreserve stock for A-1001\nreserve stock for A-1002' },
    { t: 'hand', text: "Observer ka catch: order of notification guaranteed nahi hota, ek observer slow ho ya exception de toh baaki affect ho sakte hain, aur unsubscribe bhoolo toh memory leak. Production me async queue (Kafka/RabbitMQ) isi idea ka bada version hai.", tone: 'pink' },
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
print(cart.total())                  # 1250.0
cart.strategy = student
print(cart.total())                  # 1125.0
cart.strategy = coupon("DIWALI250")
print(cart.total())                  # 1000.0`, notes: [{ line: 4, text: 'The "interface" is just a function type' }, { line: 13, text: 'Context holds a strategy, not a type switch' }, { line: 24, text: 'Strategy can even be swapped while the program runs' }], output: '1250\n1125.0\n1000.0' },
    { t: 'table', title: 'Pattern chooser', head: ['Problem you have', 'Pattern', 'Real-world example'], rows: [['Need exactly one shared instance', 'Singleton (or DI)', 'Logger, connection pool, config'], ['Object type depends on input; callers should not care', 'Factory', 'Payment gateway selector, parser per file type'], ['Many parties must react to one change', 'Observer', 'DOM events, EventEmitter, Redux, stock tickers'], ['Several interchangeable ways to do one job', 'Strategy', 'Sorting comparator, pricing rules, auth providers (Passport)'], ['Add behaviour without subclassing', 'Decorator', 'Express middleware, Java I/O streams'], ['Make an incompatible API fit', 'Adapter', 'Wrapping a third-party SDK']] },
    { t: 'callout', kind: 'tip', title: 'Do not pattern-hunt', text: "Start with the simplest code. When you notice the *pain* (a switch growing each sprint, a class impossible to test), reach for the pattern that cures it. Patterns applied up-front to a 50-line script are over-engineering, and over-engineering is also a design smell." },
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
