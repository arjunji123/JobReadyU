export default {
  id: 'linux-shell', title: 'Linux & Shell Scripting', icon: 'linux', color: '#16a34a', desc: 'The terminal, files, processes, networking and automation scripts.', level: 'Beginner',
  lectures: [
    // ───────────────────────────────────────── 1
    {
      id: 'terminal-and-filesystem', title: 'The terminal and the filesystem', minutes: 18, part: 'Part 1 · Finding your way',
      summary: 'What happens when you type a command, and how to never get lost on a machine with no mouse.',
      blocks: [
        { t: 'h', text: 'Four words that people mix up' },
        { t: 'p', text: 'An **operating system** is the software that runs a computer and shares its hardware between programs. **Linux** is one, and strictly speaking the name means its core, the **kernel**: the part that talks to the processor, memory and disks. A **distribution** is the kernel plus a set of tools, ready to install. Ubuntu, Debian and Amazon Linux are distributions you will meet on servers.' },
        { t: 'p', text: 'A **terminal** is the window where you type. The **shell** is the program inside it that reads your line, works out what you meant and starts other programs. The most common shell on servers is **bash**. You need these because most servers have no screen at all. Typing is how you run them.' },
        { t: 'diagram', kind: 'layers', title: 'Where your typing goes', layers: [
          { label: 'Terminal', sub: 'draws text, sends your keys', tone: 'gray' },
          { label: 'Shell (bash)', sub: 'reads the line, finds the program', tone: 'green' },
          { label: 'Programs (ls, cp, python)', sub: 'do the actual work', tone: 'amber' },
          { label: 'Kernel', sub: 'controls files, memory, network', tone: 'green' },
          { label: 'Hardware', sub: 'processor, disk, network card', tone: 'gray' },
        ] },
        { t: 'hand', text: 'The terminal is the window. The shell is who you are talking to. Swap bash for another shell and the window stays the same.' },
        { t: 'analogy', title: 'A waiter in a restaurant', text: 'The terminal is the table where you sit. The shell is the waiter who takes your order, checks that it makes sense and walks it to the kitchen. The programs are the cooks. The kernel owns the kitchen itself: the stoves, the fridge and the rule about who may touch them. You never walk into the kitchen. You ask.' },
        { t: 'h', text: 'Anatomy of a command' },
        { t: 'p', text: 'When the shell is ready it shows a **prompt**, such as `asha@web1:~$`. It reads as user `asha`, on the machine `web1`, currently in `~` (your own folder). The `$` means you are an ordinary user. A `#` there usually means you are the administrator, so slow down.' },
        { t: 'p', text: 'A command is a program name followed by **options** (switches that change behaviour, starting with `-`) and **arguments** (the things to work on). Spaces separate them, and capital letters matter.' },
        { t: 'code', lang: 'bash', title: 'Your first commands', code: `whoami
pwd
ls
ls -l -a /var
ls -la /var
man ls
ls --help`,
          notes: [
            { line: 1, text: 'Which user am I?' },
            { line: 2, text: 'Print working directory: which folder am I standing in?' },
            { line: 3, text: 'List what is here.' },
            { line: 4, text: '-l is the long, detailed view. -a also shows hidden names, which start with a dot. /var is the argument.' },
            { line: 5, text: 'Single-letter options can be joined. Same as the line before.' },
            { line: 6, text: 'The manual page. Scroll with arrows, search with /, leave with q.' },
          ] },
        { t: 'h', text: 'What happens when you press Enter' },
        { t: 'p', text: 'Knowing these steps turns most "why did that not work?" moments into obvious ones. Suppose you type `ls -l ~/shop` and press Enter.' },
        { t: 'steps', items: [
          { title: 'Split', text: 'The shell cuts the line at spaces into words: `ls`, `-l`, `~/shop`.' },
          { title: 'Expand', text: 'It rewrites special characters before any program runs. `~` becomes `/home/asha`.' },
          { title: 'Find', text: 'The first word is the command. The shell looks for a file with that name in a list of folders.' },
          { title: 'Start', text: 'It asks the kernel to start that program and hands it the remaining words as arguments.' },
          { title: 'Wait', text: 'The program prints its results to your screen. The shell waits until it finishes.' },
          { title: 'Report', text: 'The program leaves behind a number called the **exit status**. Then the prompt returns.' },
        ] },
        { t: 'diagram', kind: 'seq', title: 'One command, start to finish', actors: ['You', 'Shell', 'Kernel', 'ls'], messages: [
          { from: 0, to: 1, text: 'ls -l ~/shop' },
          { from: 1, to: 1, text: 'split words, expand ~' },
          { from: 1, to: 2, text: 'start /usr/bin/ls' },
          { from: 2, to: 3, text: 'run with -l and /home/asha/shop' },
          { from: 3, to: 0, text: 'prints the listing', dashed: true },
          { from: 3, to: 1, text: 'exits with status 0', dashed: true },
          { from: 1, to: 0, text: 'shows the prompt again', dashed: true },
        ] },
        { t: 'p', text: 'The list of folders searched in step 3 is kept in a setting called **PATH**. A named setting the shell remembers like this is a **variable**, and you read one by putting `$` in front of its name.' },
        { t: 'code', lang: 'bash', title: 'How the shell finds a program', code: `echo "$PATH"
type ls
type cd
type python3
ls /nothing
echo $?
lss`, output: `/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin
ls is /usr/bin/ls
cd is a shell builtin
python3 is /usr/bin/python3
ls: cannot access '/nothing': No such file or directory
2
bash: lss: command not found`, notes: [
          { line: 1, text: 'echo prints its arguments. PATH is a list of folders separated by colons, searched left to right.' },
          { line: 2, text: 'type tells you what the shell would run for a name.' },
          { line: 3, text: 'cd is a builtin: part of the shell itself. A separate program could not change the folder your shell is in.' },
          { line: 6, text: '$? holds the exit status of the previous command. 0 means success, anything else means failure.' },
          { line: 7, text: 'A typo. The shell searched every folder in PATH and found nothing.' },
        ] },
        { t: 'p', text: 'This is why a program you wrote yourself, sitting in your current folder, does not start by name. The current folder is not on PATH, for safety. You say where it is: `./backup.sh`, which reads as "the file backup.sh, right here".' },
        { t: 'h3', text: 'Spaces and quotes' },
        { t: 'p', text: 'Because the shell splits on spaces, quoting is how you keep words together. There are two kinds of quote and they behave differently.' },
        { t: 'table', title: 'Quoting in the shell', head: ['You type', 'The program receives', 'Why'], rows: [
          ['`echo My   Notes`', '`My` and `Notes`, printed with one space', 'Two separate words; extra spaces are lost'],
          ['`echo "My   Notes"`', '`My   Notes`', 'One word, spaces kept'],
          ['`echo "Home is $HOME"`', '`Home is /home/asha`', 'Double quotes still expand `$` variables'],
          ['`echo \'Home is $HOME\'`', '`Home is $HOME`', 'Single quotes keep every character as typed'],
          ['`ls *.txt`', 'The matching file names', 'The star is expanded by the shell'],
          ['`ls \'*.txt\'`', 'The literal text `*.txt`', 'Quotes switch expansion off'],
        ] },
        { t: 'h', text: 'One tree, no drive letters' },
        { t: 'p', text: 'Folders are called **directories**. All of them hang from a single directory written `/`, called the **root**. A second disk does not get a new letter. It is attached, or **mounted**, at some directory inside the same tree.' },
        { t: 'diagram', kind: 'tree', title: 'The standard directories', caption: 'Every distribution follows roughly this layout.', root: { label: '/', sub: 'root of the tree', children: [
          { label: 'home', sub: 'one folder per user', children: [{ label: 'asha', sub: 'this is ~ for asha' }] },
          { label: 'etc', sub: 'settings files', tone: 'amber' },
          { label: 'var', sub: 'data that grows', children: [{ label: 'log', sub: 'what programs wrote down', tone: 'green' }] },
          { label: 'usr', sub: 'installed programs', children: [{ label: 'bin' }, { label: 'local', sub: 'installed by hand' }] },
          { label: 'tmp', sub: 'scratch space' },
        ] } },
        { t: 'table', title: 'Where to look for what', head: ['You want', 'Go to'], rows: [
          ['The settings of a program', '`/etc`'],
          ['Messages explaining a failure', '`/var/log`'],
          ['Your own files', '`/home/yourname`'],
          ['A program you downloaded and installed yourself', '`/usr/local/bin` or `/opt`'],
          ['Live information about the running system', '`/proc` (made up by the kernel, not stored on disk)'],
        ] },
        { t: 'h', text: 'Paths: absolute and relative' },
        { t: 'p', text: 'A **path** is the address of a file. An **absolute path** starts with `/` and means the same thing from anywhere. A **relative path** starts from the directory you are in now. Two shortcuts help: `.` is "here" and `..` is "one level up".' },
        { t: 'code', lang: 'bash', title: 'Moving around', code: `cd /var/log
pwd
cd ..
cd ~
cd -
cd "/home/asha/My Reports"`,
          notes: [
            { line: 1, text: 'cd means change directory. This is an absolute path.' },
            { line: 3, text: 'Up one level, from /var/log to /var.' },
            { line: 4, text: 'Home. Plain cd with nothing after it does the same.' },
            { line: 5, text: 'Jump back to where you just were, like a back button.' },
            { line: 6, text: 'A name with spaces needs quotes, or the shell sees two separate arguments.' },
          ],
          output: `/var/log
/var` },
        { t: 'quiz', q: 'You are in /var/log. Where does the command `cd ../..` take you?', options: ['/var', 'Your home directory', '/', '/var/log stays unchanged'], answer: 2, why: 'Each .. goes up one level: first to /var, then to /.' },
        { t: 'h', text: 'Creating, copying, moving, removing' },
        { t: 'code', lang: 'bash', title: 'Build a small project folder', code: `mkdir -p ~/shop/config ~/shop/logs
touch ~/shop/config/app.conf
cp ~/shop/config/app.conf ~/shop/config/app.conf.bak
mv ~/shop/config/app.conf.bak ~/shop/app.old
cp -r ~/shop ~/shop-copy
rm ~/shop/app.old
rm -r ~/shop-copy`,
          notes: [
            { line: 1, text: 'mkdir makes directories. -p creates missing parents and does not complain if they exist.' },
            { line: 2, text: 'Creates an empty file, or updates the time stamp of an existing one.' },
            { line: 3, text: 'Copy: source first, destination second.' },
            { line: 4, text: 'mv both moves and renames. They are the same operation.' },
            { line: 5, text: '-r means recursive: the directory and everything inside it.' },
            { line: 7, text: 'Gone for good. The terminal has no recycle bin.' },
          ] },
        { t: 'callout', kind: 'mistake', title: 'The space that deletes everything', text: '`rm -rf /srv/app /logs` is not the same as `rm -rf /srv/app/logs`. One stray space gives `rm` two targets. `-f` means "do not ask", so read the line twice before pressing Enter.' },
        { t: 'hand', text: 'My habit: type ls with the same path first. If the list shows what I expect, I press the up arrow and change ls to rm.' },
        { t: 'h', text: 'Walkthrough: follow yourself around the tree' },
        { t: 'p', text: 'Start in your home folder as `asha` and watch what "current directory" holds after every line. Relative paths only make sense when you know this value.' },
        { t: 'table', title: 'Where am I after each line?', head: ['Command', 'Current directory afterwards', 'What happened'], rows: [
          ['`cd`', '`/home/asha`', 'Plain cd goes home'],
          ['`mkdir -p shop/logs`', '`/home/asha`', 'Creates folders, you do not move'],
          ['`cd shop`', '`/home/asha/shop`', 'Relative: starts from where you are'],
          ['`touch logs/app.log`', '`/home/asha/shop`', 'The file is `/home/asha/shop/logs/app.log`'],
          ['`cd logs`', '`/home/asha/shop/logs`', 'One level deeper'],
          ['`ls ../..`', '`/home/asha/shop/logs`', 'Lists `/home/asha`; ls does not move you'],
          ['`cd /etc`', '`/etc`', 'Absolute: where you were does not matter'],
          ['`cd -`', '`/home/asha/shop/logs`', 'Back to the previous place'],
        ] },
        { t: 'diagram', kind: 'tree', title: 'What those lines built', root: { label: '/home/asha', sub: 'you started here', children: [{ label: 'shop', children: [{ label: 'logs', children: [{ label: 'app.log', sub: 'created by touch' }] }] }] } },
        { t: 'h', text: 'Wildcards and speed' },
        { t: 'p', text: 'The shell expands patterns before the program runs. `*` stands for any run of characters and `?` for exactly one. So `ls *.log` becomes `ls app.log db.log`, and `ls` never sees the star. This expansion is called **globbing**.' },
        { t: 'table', title: 'Keys that save hours', head: ['Key', 'What it does'], rows: [
          ['`Tab`', 'Completes a command or file name. Press twice to see the choices'],
          ['Up arrow', 'Brings back earlier commands'],
          ['`Ctrl + R`', 'Searches your command history as you type'],
          ['`Ctrl + C`', 'Stops the running command'],
          ['`Ctrl + L`', 'Clears the screen'],
          ['`Ctrl + A` / `Ctrl + E`', 'Jump to the start or end of the line'],
        ] },
        { t: 'quiz', q: 'A directory holds a.txt, b.txt and notes.md. What does the program `rm` receive when you run `rm *.txt` there?', options: ['The two names a.txt and b.txt', 'The literal text *.txt', 'All three files', 'The name of the directory'], answer: 0, why: 'The shell expands the pattern into matching names before starting rm.' },
        { t: 'h', text: 'Errors you will meet in the first week' },
        { t: 'table', title: 'Symptom, cause, fix', head: ['Message', 'Cause', 'Fix'], rows: [
          ['`command not found`', 'Typo, program not installed, or not on PATH', 'Check spelling; use `./name` for a file in this folder'],
          ['`No such file or directory`', 'The path is wrong from where you stand', 'Run `pwd` and `ls`, then use Tab completion'],
          ['`Permission denied`', 'Your user may not do this', 'Check ownership before reaching for `sudo`'],
          ['`Is a directory`', 'You used a file command on a folder', 'Add `-r` for `cp` and `rm`, or name a file'],
          ['`Directory not empty`', '`rmdir` only removes empty folders', 'Use `rm -r` after listing the contents'],
          ['The prompt changes to `>` and nothing happens', 'A quote was opened and never closed', 'Press `Ctrl + C` and retype'],
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'In your home folder create `practice/reports` and `practice/images` with one command. Inside `reports` create `jan.txt` and `feb.txt`. Move into `images` and, without leaving it, list the two reports using a relative path. A correct run: `ls ../reports` shows `feb.txt` and `jan.txt`, and `pwd` still ends in `/practice/images`.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'What is the difference between a terminal, a shell and a kernel?', a: 'The terminal is the window that shows text and takes keys. The shell is the program that interprets what you type and launches other programs. The kernel is the core of the operating system that controls hardware and that all programs ask for files, memory and network access.' },
          { q: 'What is the difference between an absolute and a relative path?', a: 'An absolute path starts at `/` and points to the same place from anywhere. A relative path is resolved from the current directory. Scripts should usually use absolute paths because you cannot be sure where they will be started from.' },
          { q: 'How does the shell find the program when you type `ls`?', a: 'It searches the directories listed in `PATH`, a setting holding a list of places to look, in order, for an executable file with that name. Some commands, such as `cd`, are built into the shell itself. `type ls` or `command -v ls` shows what would run.' },
        ] },
        { t: 'keypoints', items: [
          'The shell reads your line and starts programs; the terminal is just the window.',
          'There is one directory tree starting at `/`.',
          'Settings live in `/etc`, logs in `/var/log`, your files in `/home`.',
          '`pwd` before you delete. `rm` has no undo.',
          'Tab completion and `Ctrl + R` make you fast and prevent typos.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 2
    {
      id: 'files-and-text-tools', title: 'Reading files and slicing text', minutes: 20, part: 'Part 1 · Finding your way',
      summary: 'Logs and settings are plain text. Learn the small tools that, chained together, answer real questions in one line.',
      blocks: [
        { t: 'h', text: 'Look without opening an editor' },
        { t: 'p', text: 'A **log** is a text file in which a program records what happened. On a server you read logs and settings all day, and some of them are enormous. Pick a tool that fits the size.' },
        { t: 'code', lang: 'bash', title: 'Four ways to read', code: `cat /etc/hostname
less /var/log/syslog
head -n 5 access.log
tail -n 50 access.log
tail -F access.log`,
          notes: [
            { line: 1, text: 'cat prints the whole file. Fine for short ones.' },
            { line: 2, text: 'less shows one screen at a time. / searches, G jumps to the end, q quits.' },
            { line: 3, text: 'The first 5 lines.' },
            { line: 4, text: 'The last 50 lines, where the newest events are.' },
            { line: 5, text: 'Keep following new lines. Capital F also copes with the file being replaced by a fresh one. Ctrl + C stops.' },
          ] },
        { t: 'p', text: 'Some files need your administrator rights to read. If you see "Permission denied", put `sudo` in front, which runs one command as the administrator. The next lecture explains it properly. To edit, `nano file` is the gentle choice: `Ctrl + O` saves and `Ctrl + X` exits. If you land in the editor `vim` by accident, press `Esc`, type `:q!` and press Enter to leave without saving.' },
        { t: 'analogy', title: 'Water pipes in a house', text: 'Each program is a fitting with one inlet and two outlets. The main outlet carries results, the second carries complaints. Redirection points an outlet into a bucket (a file). A pipe screws the outlet of one fitting straight into the inlet of the next.' },
        { t: 'p', text: 'Why separate readers instead of always opening an editor? Many editors load the whole file into memory. `less`, `head` and `tail` read only the part they show, so they open a 20 GB log on a small server without trouble.' },
        { t: 'h', text: 'Streams, redirection and pipes' },
        { t: 'p', text: 'Every program gets three channels. **Standard input** (number 0) is what it reads. **Standard output** (1) is its normal results. **Standard error** (2) is its complaints. By default all three are connected to your terminal, and you can reconnect them.' },
        { t: 'diagram', kind: 'flow', title: 'A pipe connects output to input', caption: 'Error messages do not travel through a plain pipe. They still go to your screen.', direction: 'row', steps: [
          { label: 'cat access.log', sub: 'writes to stdout', tone: 'gray' },
          { label: 'grep " 500 "', sub: 'keeps matching lines', tone: 'amber' },
          { label: 'wc -l', sub: 'counts lines', tone: 'green' },
        ], edges: ['|', '|'] },
        { t: 'table', title: 'Redirection cheat sheet', head: ['Syntax', 'Meaning'], rows: [
          ['`cmd > out.txt`', 'Send output to a file, replacing its contents'],
          ['`cmd >> out.txt`', 'Add to the end of the file'],
          ['`cmd 2> errors.txt`', 'Send only error messages to a file'],
          ['`cmd > all.txt 2>&1`', 'Send both to the same file'],
          ['`cmd < input.txt`', 'Feed a file in as standard input'],
          ['`cmd > /dev/null`', 'Throw output away. `/dev/null` is a bottomless bin'],
          ['`cmd | tee out.txt`', 'Show on screen and save to a file'],
        ] },
        { t: 'hand', text: 'One > wipes, two >> appends. I have seen a settings file emptied by a single missing character.' },
        { t: 'quiz', q: 'You run `./build.sh > build.log` and error messages still appear on screen. Why?', options: ['The file is read-only', 'The redirect only works with pipes', 'The log file is full', 'Errors go to standard error, which was not redirected'], answer: 3, why: '> redirects only standard output. Add 2>&1 after it to capture errors too.' },
        { t: 'h3', text: 'What happens inside a pipe' },
        { t: 'p', text: 'The shell starts all the programs of a pipeline **at the same time** and connects them through a small buffer that the kernel keeps in memory. Nothing is written to disk. When the buffer is full the writer pauses, and when it is empty the reader waits. That is why `tail -F app.log | grep ERROR` works on a log that never ends.' },
        { t: 'diagram', kind: 'seq', title: 'A pipeline runs as a team', actors: ['cat', 'pipe buffer', 'grep', 'screen'], messages: [
          { from: 0, to: 1, text: 'write a chunk of lines' },
          { from: 2, to: 1, text: 'read the chunk' },
          { from: 2, to: 3, text: 'print matching lines' },
          { from: 0, to: 1, text: 'write the next chunk' },
          { from: 2, to: 1, text: 'read the next chunk' },
          { from: 0, to: 1, text: 'end of file: close', dashed: true },
          { from: 1, to: 2, text: 'nothing left: grep finishes', dashed: true },
        ] },
        { t: 'code', lang: 'bash', title: 'Redirection, one step at a time', code: `printf 'one\\ntwo\\n' > list.txt
echo three >> list.txt
cat list.txt
ls list.txt missing.txt > out.txt 2> err.txt
cat out.txt
cat err.txt
sort list.txt > list.txt
wc -l list.txt`, output: `one
two
three
list.txt
ls: cannot access 'missing.txt': No such file or directory
0 list.txt`, notes: [
          { line: 1, text: 'printf writes two lines; \\n means a new line. The file is created.' },
          { line: 2, text: '>> adds a third line.' },
          { line: 4, text: 'One command, two destinations: results to out.txt, the complaint to err.txt.' },
          { line: 7, text: 'A classic trap. The shell empties list.txt for writing BEFORE sort starts to read it.' },
          { line: 8, text: 'The data is gone. Write to a second file, or use sort -o list.txt list.txt.' },
        ] },
        { t: 'p', text: 'One more detail that surprises people: order matters in `cmd > all.txt 2>&1`. Read it left to right. First, output goes to the file. Then errors go to wherever output points now. Written the other way round, `2>&1 > all.txt`, errors still land on your screen.' },
        { t: 'h', text: 'grep: find the lines that matter' },
        { t: 'p', text: '`grep` prints the lines that match a pattern. The pattern can be plain text or a **regular expression**, a small language for describing shapes of text: `^` means start of line, `$` end of line, `.` any character and `[0-9]` any digit.' },
        { t: 'code', lang: 'bash', title: 'Searching', code: `grep "ERROR" app.log
grep -i -n "timeout" app.log
grep -v "healthcheck" access.log
grep -c "ERROR" app.log
grep -rn "DB_HOST" /srv/shop
grep -E "^2026-12-07 .*(ERROR|FATAL)" app.log
grep -B 2 -A 5 "Traceback" app.log`,
          notes: [
            { line: 2, text: '-i ignores capital letters. -n shows line numbers.' },
            { line: 3, text: '-v inverts: every line that does NOT match. Great for removing noise.' },
            { line: 4, text: 'Count matching lines.' },
            { line: 5, text: '-r searches every file under a directory.' },
            { line: 6, text: '-E allows richer patterns, such as (this|that).' },
            { line: 7, text: '2 lines before and 5 after each match, for context.' },
          ] },
        { t: 'h', text: 'find: locate files by their properties' },
        { t: 'p', text: '`grep` looks inside files. `find` looks for the files themselves, by name, age, size or type.' },
        { t: 'code', lang: 'bash', title: 'Finding files', code: `find /etc -name "*.conf"
find /var/log -type f -size +100M
find /tmp -type f -mtime +7
find /tmp -type f -mtime +7 -delete`,
          notes: [
            { line: 1, text: 'Quote the pattern so find receives it, not the shell.' },
            { line: 2, text: 'Regular files larger than 100 megabytes.' },
            { line: 3, text: 'Last modified more than 7 days ago. Run this first and read the list.' },
            { line: 4, text: 'Same search, now deleting. -delete must come last.' },
          ] },
        { t: 'callout', kind: 'warn', title: 'Order matters in find', text: 'Conditions are checked left to right. If `-delete` comes before `-name`, files are removed before the name is ever checked.' },
        { t: 'h3', text: 'Regular expressions you will actually use' },
        { t: 'table', title: 'Patterns for grep -E', head: ['Pattern', 'Matches', 'Example hit'], rows: [
          ['`^ERROR`', 'ERROR at the start of a line', '`ERROR disk full`'],
          ['`failed$`', 'failed at the end of a line', '`login failed`'],
          ['`a.c`', 'a, any one character, c', '`abc`, `a-c`'],
          ['`[0-9]+`', 'One or more digits', '`4821`'],
          ['`colou?r`', 'The u is optional', '`color`, `colour`'],
          ['`(GET|POST) /orders`', 'Either word, then the path', '`POST /orders`'],
          ['`10\\.0\\.`', 'A real dot, because of the backslash', '`10.0.1.5`'],
        ] },
        { t: 'callout', kind: 'mistake', title: 'A wildcard is not a regular expression', text: 'In the shell, `*.log` means "anything ending in .log". In a regular expression, `*` means "repeat the thing before me", and "any text" is written `.*`. Quote your grep patterns so the shell leaves them alone.' },
        { t: 'h', text: 'The text toolbox' },
        { t: 'table', title: 'Small tools, one job each', head: ['Tool', 'Job', 'Example'], rows: [
          ['`wc -l`', 'Count lines', '`wc -l users.csv`'],
          ['`sort`', 'Order lines (`-n` by number, `-r` reversed)', '`sort -nr scores.txt`'],
          ['`uniq -c`', 'Collapse repeats that sit next to each other and count them', '`sort ips.txt | uniq -c`'],
          ['`cut`', 'Take columns by a separator', '`cut -d "," -f 2 users.csv`'],
          ['`awk`', 'Take columns and do sums', '`awk \'{s+=$10} END {print s}\' access.log`'],
          ['`sed`', 'Replace text as it flows past', '`sed \'s/staging/production/g\' app.conf`'],
          ['`tar`', 'Bundle many files into one, optionally compressed', '`tar -czf logs.tar.gz logs/`'],
        ] },
        { t: 'p', text: 'Here is where it pays off. A web server writes one line per visit, starting with the visitor\'s network address. Which five visitors are hitting you hardest?' },
        { t: 'code', lang: 'bash', title: 'A real question, one line', code: `awk '{print $1}' access.log |
  sort |
  uniq -c |
  sort -nr |
  head -n 5`,
          notes: [
            { line: 1, text: '$1 is the first column, split on spaces. Here that is the address.' },
            { line: 2, text: 'Bring identical addresses together.' },
            { line: 3, text: 'Count each group.' },
            { line: 4, text: 'Biggest count first.' },
          ],
          output: `   4821 203.0.113.44
    312 198.51.100.7
    205 198.51.100.23
     97 192.0.2.15
     64 192.0.2.80` },
        { t: 'hand', text: 'Build pipelines one step at a time. Run the first command, look, add the next. Nobody writes the whole thing correctly in one go.' },
        { t: 'callout', kind: 'tip', title: 'sed edits a copy unless you say otherwise', text: '`sed` prints the result and leaves the file alone. `sed -i.bak` edits the file in place and keeps the original with `.bak` added to its name. Keep the backup.' },
        { t: 'quiz', q: 'Why is `sort` usually run before `uniq -c`?', options: ['uniq cannot read from a file', 'uniq only merges identical lines that are next to each other', 'sort removes empty lines', 'uniq needs numbers as input'], answer: 1, why: 'uniq compares neighbouring lines, so equal lines must be adjacent first.' },
        { t: 'h', text: 'Walkthrough: trace the top-visitors pipeline' },
        { t: 'p', text: 'Six visits are enough to see what each stage passes to the next.' },
        { t: 'diagram', kind: 'cells', title: 'Data at every stage', caption: 'Letters stand in for addresses.', rows: [
          { label: 'input addresses', cells: ['A', 'B', 'A', 'C', 'A', 'B'] },
          { label: 'after sort', cells: ['A', 'A', 'A', 'B', 'B', 'C'] },
          { label: 'after uniq -c', cells: ['3 A', '2 B', '1 C'] },
          { label: 'after sort -nr', cells: ['3 A', '2 B', '1 C'], highlight: [0] },
          { label: 'after head -n 2', cells: ['3 A', '2 B'] },
        ] },
        { t: 'p', text: 'Now the same method on a different question: **which pages returned a server error, and how often?** In the common web log format, split on spaces, column 7 is the path and column 9 is the status code.' },
        { t: 'code', lang: 'bash', title: 'From raw log to an answer', code: `cat > access.log <<'END'
203.0.113.44 - - [07/Dec/2026:09:10:01 +0000] "GET /home HTTP/1.1" 200 512
203.0.113.44 - - [07/Dec/2026:09:10:02 +0000] "GET /pay HTTP/1.1" 500 87
198.51.100.7 - - [07/Dec/2026:09:10:03 +0000] "POST /pay HTTP/1.1" 502 90
198.51.100.7 - - [07/Dec/2026:09:10:04 +0000] "GET /pay HTTP/1.1" 500 87
END
awk '$9 >= 500 {print $7, $9}' access.log | sort | uniq -c | sort -nr`, output: `   2 /pay 500
   1 /pay 502`, notes: [
          { line: 1, text: 'A here-document: everything up to the line END becomes the file. Handy for making test data.' },
          { line: 7, text: 'awk keeps only rows whose 9th column is 500 or more, then prints the path and the status.' },
        ] },
        { t: 'table', title: 'When a text command misbehaves', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['`grep` prints nothing though the word is there', 'Capital letters differ', 'Add `-i`'],
          ['`uniq -c` shows the same line several times', 'Input was not sorted', '`sort` first'],
          ['`sort` puts 100 before 9', 'Sorting as text', '`sort -n`'],
          ['`find` says "paths must precede expression"', 'An unquoted `*` was expanded by the shell', 'Quote it: `-name "*.log"`'],
          ['The file is empty after `cmd file > file`', 'The shell truncated it first', 'Write to a new file, then `mv` it'],
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Create the `access.log` above and answer two questions with one line each: how many requests used GET, and which address made the most requests? Correct results: `grep -c \'"GET\' access.log` prints `3`; ranking with `awk`, `sort` and `uniq -c` shows the two addresses tied at 2 each.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'How would you count the number of lines containing "ERROR" in all `.log` files of a directory?', a: '`grep -h "ERROR" *.log | wc -l` gives one total. `grep -c "ERROR" *.log` gives a count per file. `-h` hides file names in the output.' },
          { q: 'What does `2>&1` mean?', a: 'Send stream 2, standard error, to wherever stream 1, standard output, currently points. Order matters: `> file 2>&1` captures both, while `2>&1 > file` leaves errors on the screen.' },
          { q: 'When would you use `grep`, `awk` and `sed`?', a: '`grep` to select lines, `awk` to work with columns and calculate, and `sed` to substitute or delete text in a stream.' },
        ] },
        { t: 'keypoints', items: [
          'Use `less` and `tail -F` for big or growing files.',
          'Programs have three streams: input 0, output 1, errors 2.',
          '`>` replaces, `>>` appends, `|` connects programs.',
          '`grep` searches inside files, `find` searches for files.',
          'Chain `awk`, `sort`, `uniq -c` and `head` to rank anything.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 3
    {
      id: 'users-and-permissions', title: 'Users, groups and permissions', minutes: 20, part: 'Part 2 · Running a system',
      summary: 'Why you see "Permission denied", and how to fix it without opening the door to everyone.',
      blocks: [
        { t: 'h', text: 'Every action has an owner' },
        { t: 'p', text: 'Linux was built for many people sharing one machine. Every file belongs to a **user** and a **group** (a named set of users). Every running program also acts as some user, and can only touch what that user may touch.' },
        { t: 'p', text: 'One user, **root**, ignores almost all permission checks. Working as root all day is dangerous because a typo has no safety net. Instead, `sudo` runs a single command with root rights, after checking that you are allowed to, and records that you did it.' },
        { t: 'code', lang: 'bash', title: 'Who am I, and what can I do?', code: `id
cat /etc/passwd | tail -n 3
sudo -l
sudo systemctl restart nginx`,
          notes: [
            { line: 1, text: 'Your user number (uid), main group and extra groups.' },
            { line: 2, text: 'The list of accounts. Fields are split by colons. Passwords are not stored here.' },
            { line: 3, text: 'What are you allowed to run with sudo?' },
            { line: 4, text: 'One command with root rights. nginx is a web server program, and systemctl restarts it.' },
          ],
          output: `uid=1000(asha) gid=1000(asha) groups=1000(asha),27(sudo)` },
        { t: 'diagram', kind: 'graph', title: 'How access is decided', caption: 'Only the first matching class applies, even if a later one would give more.', nodes: [
          { id: 'p', label: 'a program runs as asha', x: 10, y: 50, tone: 'gray' },
          { id: 'o', label: 'is asha the owner?', x: 40, y: 20, tone: 'amber' },
          { id: 'g', label: 'in the file group?', x: 65, y: 50, tone: 'amber' },
          { id: 'x', label: 'use "others" rights', x: 90, y: 80, tone: 'red' },
          { id: 'u', label: 'use owner rights', x: 90, y: 10, tone: 'green' },
        ], edges: [
          { from: 'p', to: 'o', directed: true },
          { from: 'o', to: 'u', label: 'yes', directed: true },
          { from: 'o', to: 'g', label: 'no', directed: true },
          { from: 'g', to: 'x', label: 'no', directed: true },
        ] },
        { t: 'analogy', title: 'Keys in an office building', text: 'Every room has one named owner and one team that shares it; everyone else is a visitor. The sign on the door says what each of the three may do. Root holds the master key. `sudo` is borrowing that key for one door, and signing the log book when you do.' },
        { t: 'h3', text: 'What the kernel actually checks' },
        { t: 'p', text: 'Names are for people. The kernel works with numbers: each user has a **UID** and each group a **GID**. A file stores those two numbers and its permission bits. When a program asks to open a file, the kernel compares the numbers.' },
        { t: 'steps', items: [
          { title: 'Is it root?', text: 'UID 0 skips the ordinary read and write checks.' },
          { title: 'Same user?', text: 'If the process UID equals the file owner, only the **owner** bits count.' },
          { title: 'Shared group?', text: 'Otherwise, if one of the process groups matches the file group, only the **group** bits count.' },
          { title: 'Everyone else', text: 'Otherwise the **others** bits count.' },
        ] },
        { t: 'p', text: 'Only one set is used. They are never added together. A file with mode `044` that you own cannot be read by you, even though everybody else can.' },
        { t: 'h', text: 'Reading the permission string' },
        { t: 'p', text: '`ls -l` shows lines such as `-rwxr-x--- 1 asha deploy 812 Dec 7 09:10 release.sh`. The first character is the type: `-` for a file, `d` for a directory, `l` for a **symbolic link** (a pointer to another path). The next nine come in three groups of three: owner, group, others.' },
        { t: 'diagram', kind: 'cells', title: 'Taking -rwxr-x--- apart', rows: [
          { label: 'Class', cells: ['type', 'owner', 'group', 'others'], highlight: [1] },
          { label: 'Letters', cells: ['-', 'rwx', 'r-x', '---'] },
          { label: 'Number', cells: ['', '4+2+1 = 7', '4+1 = 5', '0'] },
        ] },
        { t: 'p', text: '**r** is read (4), **w** is write (2), **x** is execute (1). The meaning changes slightly for directories, and this trips up almost everyone.' },
        { t: 'table', title: 'The same letters, two meanings', head: ['Letter', 'On a file', 'On a directory'], rows: [
          ['`r`', 'Read the contents', 'List the names inside'],
          ['`w`', 'Change the contents', 'Create, rename and delete names inside'],
          ['`x`', 'Run it as a program', 'Enter it and reach things inside'],
        ] },
        { t: 'hand', text: 'Deleting a file depends on the directory, not on the file. A read-only file in a folder you can write to can still be removed.' },
        { t: 'quiz', q: 'A user has write and execute permission on a directory but only read permission on a file inside it. What can the user do to that file?', options: ['Nothing at all', 'Only read it', 'Edit its contents in place', 'Read it, and also delete or rename it'], answer: 3, why: 'Removing and renaming change the directory listing, which needs w and x on the directory.' },
        { t: 'h', text: 'Changing permissions and ownership' },
        { t: 'code', lang: 'bash', title: 'chmod and chown', code: `chmod 640 db.conf
chmod u+x release.sh
chmod g-w,o-r report.txt
sudo chown asha:deploy release.sh
sudo chown -R www-data:www-data /srv/shop/uploads
chmod -R u=rwX,g=rX,o= /srv/shop/public`,
          notes: [
            { line: 1, text: 'Numbers set all nine bits at once: owner read and write, group read, others nothing.' },
            { line: 2, text: 'Letters change just one thing. u is the user (owner), g group, o others, a all.' },
            { line: 3, text: 'Several changes separated by commas.' },
            { line: 4, text: 'chown changes owner and group. Normally only root may give files away.' },
            { line: 5, text: 'www-data is the account that web servers use on Ubuntu and Debian. -R goes through the whole directory.' },
            { line: 6, text: 'Capital X adds execute only to directories and to files already executable. This avoids making every file runnable.' },
          ] },
        { t: 'table', title: 'Numbers worth remembering', head: ['Mode', 'Use it for'], rows: [
          ['`600`', 'Private keys and files holding passwords'],
          ['`640`', 'Settings a service group must read'],
          ['`644`', 'Ordinary files anyone may read'],
          ['`700`', 'A private directory, such as `~/.ssh`'],
          ['`755`', 'Directories and programs everyone may use'],
        ] },
        { t: 'callout', kind: 'mistake', title: 'chmod 777 is not a fix', text: 'It lets every account on the machine, including a hacked web program, change the file. Find out which user needs access (`ls -l`, plus `ps` from the next lecture, will tell you) and grant only that.' },
        { t: 'code', lang: 'bash', title: 'Watch the string change', code: `touch release.sh
ls -l release.sh
chmod u+x release.sh
ls -l release.sh
chmod 750 release.sh
ls -l release.sh
stat -c '%a %U %G %n' release.sh`, output: `-rw-r--r-- 1 asha asha 0 Dec  7 09:10 release.sh
-rwxr--r-- 1 asha asha 0 Dec  7 09:10 release.sh
-rwxr-x--- 1 asha asha 0 Dec  7 09:10 release.sh
750 asha asha release.sh`, notes: [
          { line: 1, text: 'A new file, filtered by the umask.' },
          { line: 3, text: 'Add execute for the owner only.' },
          { line: 5, text: 'Set all nine bits at once: 7 = rwx, 5 = r-x, 0 = nothing.' },
          { line: 7, text: 'stat prints the numeric mode directly. This -c form is the Linux version of stat.' },
        ] },
        { t: 'diagram', kind: 'cells', title: 'How 750 becomes letters', rows: [
          { label: 'class', cells: ['owner', 'group', 'others'] },
          { label: 'digit', cells: ['7', '5', '0'] },
          { label: 'bits r w x', cells: ['111', '101', '000'] },
          { label: 'letters', cells: ['rwx', 'r-x', '---'] },
        ] },
        { t: 'h3', text: 'Walkthrough: can the web server read the file?' },
        { t: 'p', text: 'The web server runs as `www-data`. It wants `/home/asha/site/index.html`. It must pass **every** directory on the way, needing `x` on each, and then needs `r` on the file.' },
        { t: 'code', lang: 'bash', title: 'Walk the whole path', code: 'namei -l /home/asha/site/index.html', output: `f: /home/asha/site/index.html
drwxr-xr-x root root   /
drwxr-xr-x root root   home
drwxr-x--- asha asha   asha
drwxr-xr-x asha asha   site
-rw-r--r-- asha asha   index.html`, notes: [{ line: 1, text: 'namei prints one line per step of the path, with its permissions and owner.' }] },
        { t: 'diagram', kind: 'flow', title: 'The check stops at the first no', steps: [
          { label: '/', sub: 'others have x: pass', tone: 'green' },
          { label: 'home', sub: 'others have x: pass', tone: 'green' },
          { label: 'asha', sub: 'others have nothing: STOP', tone: 'red' },
          { label: 'index.html', sub: 'never reached', tone: 'gray' },
        ] },
        { t: 'p', text: 'The file itself is readable by everyone, yet the answer is "Permission denied". The fix is not `chmod 777`. Either move the site to a shared place such as `/srv`, or let that one account through the home folder with the smallest grant that works.' },
        { t: 'callout', kind: 'info', title: 'When owner, group and others are not enough', text: 'An **ACL** (access control list) adds a rule for one extra user: `setfacl -m u:www-data:x /home/asha` lets only the web server pass through. `getfacl` shows the rules, and `ls -l` marks such a file with a `+` after the permissions. The tools may need the `acl` package.' },
        { t: 'h', text: 'Creating users and groups' },
        { t: 'p', text: 'Each person and each application should get its own account. A **service account** is a user made for a program, with no password and no login shell, so a break-in is limited to that program\'s files.' },
        { t: 'code', lang: 'bash', title: 'Set up a teammate and an app account', code: `sudo adduser ravi
sudo groupadd deploy
sudo usermod -aG deploy ravi
sudo useradd --system --shell /usr/sbin/nologin shopapp
sudo chown -R shopapp:deploy /srv/shop
sudo chmod 2775 /srv/shop`,
          notes: [
            { line: 1, text: 'Interactive and friendly on Debian and Ubuntu. Creates the home directory too.' },
            { line: 3, text: '-aG appends to a group. Without -a you REPLACE all extra groups, which can remove your own sudo access.' },
            { line: 4, text: 'A service account nobody can log in as.' },
            { line: 6, text: 'The leading 2 is the setgid bit: new files inside inherit the group deploy.' },
          ] },
        { t: 'p', text: 'Group changes apply at the next login. If a new group seems to have no effect, log out and back in, then check with `id`.' },
        { t: 'h', text: 'Defaults and special bits' },
        { t: 'p', text: 'New files get permissions filtered by the **umask**, a mask of bits to remove. With the common value `022`, new files start as `644` and new directories as `755`. Two more bits appear in the wild. The **sticky bit** on `/tmp` stops users deleting each other\'s files in a shared directory. The **setuid** bit makes a program run as its owner, which is how `passwd` can update a root-owned file. Treat unexpected setuid files as suspicious.' },
        { t: 'hand', text: 'Fix permissions from the top down. One directory missing x anywhere along the path blocks everything under it. The command namei -l /full/path shows every step.' },
        { t: 'quiz', q: 'You run `sudo usermod -G docker asha` (without -a). What happens?', options: ['asha is added to docker and keeps other groups', 'The command fails with an error', 'asha is removed from other extra groups and put only in docker', 'A new user called docker is created'], answer: 2, why: '-G sets the list of extra groups. Only -a together with -G appends.' },
        { t: 'h', text: 'Permission problems and their fixes' },
        { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['`./job.sh: Permission denied`', 'No execute bit', '`chmod u+x job.sh`'],
          ['Permissions on the file look right, still denied', 'A directory above lacks `x`', '`namei -l /full/path`'],
          ['`sudo echo hi > /etc/x` is denied', 'The redirect is done by your shell, not by sudo', '`echo hi | sudo tee /etc/x`'],
          ['New group has no effect', 'Groups are read at login', 'Log in again, check with `id`'],
          ['App cannot write uploads after a deploy', 'Files are now owned by the deploying user', '`chown -R` to the app account, on that folder only'],
          [
            '`asha is not in the sudoers file`',
            'The user was never granted sudo',
            'An administrator adds the user to the `sudo` group (`wheel` on the RHEL family)',
          ],
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Make a folder `vault` with a file `secret.txt` inside. Run `chmod 600 vault` (read and write, no x), then try `cat vault/secret.txt`. As an ordinary user you should get "Permission denied" although the file itself is readable. Restore with `chmod 700 vault` and `cat` works again. You have just seen what `x` means on a directory.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'Explain the permission `750` on a directory.', a: 'The owner can list, create and enter. The group can list and enter but not create or delete. Others have no access at all.' },
          { q: 'Why use `sudo` instead of logging in as root?', a: 'You get elevated rights only for the command that needs them, every use is logged against your own name, and access can be limited to certain commands and removed per person.' },
          { q: 'A script exists but running `./job.sh` says "Permission denied". What do you check?', a: 'Whether it has the execute bit (`ls -l`, then `chmod u+x`), whether every parent directory has x for your user, and whether the filesystem was mounted with `noexec`, which forbids running programs from it.' },
        ] },
        { t: 'keypoints', items: [
          'Every file has an owner, a group and rights for others.',
          'r=4, w=2, x=1. On directories, x means "may enter".',
          '`chmod` changes rights, `chown` changes ownership.',
          'Use `usermod -aG`, never `-G` alone, to add a group.',
          'Give each app its own account and the least access that works.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 4
    {
      id: 'processes-and-services', title: 'Processes, signals and services', minutes: 20, part: 'Part 2 · Running a system',
      summary: 'See what is running, stop it politely, and make your app survive crashes and reboots.',
      blocks: [
        { t: 'h', text: 'A program in motion' },
        { t: 'p', text: 'A program is a file on disk. A **process** is that program running, with its own memory. Each has a number, the **PID** (process ID), and a **parent** that started it. The first process, PID 1, starts everything else. On most distributions it is **systemd**.' },
        { t: 'diagram', kind: 'tree', title: 'A family of processes', root: { label: 'systemd (PID 1)', tone: 'green', children: [
          { label: 'sshd', sub: 'accepts remote logins', children: [{ label: 'bash', sub: 'your shell', children: [{ label: 'top', sub: 'a command you ran', tone: 'amber' }] }] },
          { label: 'nginx', sub: 'web server', children: [{ label: 'nginx worker' }, { label: 'nginx worker' }] },
          { label: 'cron', sub: 'runs scheduled jobs' },
        ] } },
        { t: 'analogy', title: 'A recipe and a cooking session', text: 'A program is a recipe printed in a book. A process is one cook following it right now, with their own bowls and their own place on the page. Two cooks can follow the same recipe at once without mixing their ingredients. systemd is the head chef who hires cooks at opening time and replaces anyone who faints.' },
        { t: 'h3', text: 'How a process is born and dies' },
        { t: 'p', text: 'A process is never created from nothing. An existing one asks the kernel to make a copy of itself (**fork**), and the copy then replaces its program with a new one (**exec**). That is why every process has a parent. When it ends, it leaves its exit status for the parent to collect (**wait**).' },
        { t: 'diagram', kind: 'seq', title: 'Your shell runs a command', actors: ['bash (parent)', 'kernel', 'child'], messages: [
          { from: 0, to: 1, text: 'fork: copy me' },
          { from: 1, to: 2, text: 'a new PID is created' },
          { from: 2, to: 1, text: 'exec: become ls' },
          { from: 2, to: 2, text: 'ls does its work' },
          { from: 2, to: 1, text: 'exit with status 0' },
          { from: 0, to: 1, text: 'wait: how did it go?' },
          { from: 1, to: 0, text: 'status 0', dashed: true },
        ] },
        { t: 'p', text: 'Between `exit` and `wait` the child is the **zombie** from the state table below: no memory, no code running, only a line in the kernel list holding the result.' },
        { t: 'h', text: 'Looking at processes' },
        { t: 'code', lang: 'bash', title: 'Who is running, and how hungry?', code: `ps aux
ps aux --sort=-%mem | head -n 6
pgrep -af node
pstree -p
top`,
          notes: [
            { line: 1, text: 'Every process of every user, with its CPU and memory share.' },
            { line: 2, text: 'The biggest memory users first. The extra line is the header.' },
            { line: 3, text: 'Find processes by name and show their full command line.' },
            { line: 4, text: 'The family tree. Install the psmisc package if it is missing.' },
            { line: 5, text: 'A live screen. Press P to sort by CPU, M by memory, q to quit. htop is a friendlier version you can install.' },
          ] },
        { t: 'table', title: 'Process states in the STAT column', head: ['Letter', 'State', 'What it means for you'], rows: [
          ['`R`', 'Running or ready to run', 'Using or waiting for the processor'],
          ['`S`', 'Sleeping', 'Waiting for something. Normal for most processes'],
          ['`D`', 'Uninterruptible sleep', 'Stuck waiting on disk or network storage. Cannot be killed until it returns'],
          ['`T`', 'Stopped', 'Paused, for example with `Ctrl + Z`'],
          ['`Z`', 'Zombie', 'Finished, but the parent has not collected the result'],
        ] },
        { t: 'code', lang: 'bash', title: 'Read one process list', code: 'ps -eo pid,ppid,user,stat,%cpu,%mem,cmd --sort=-%cpu | head -n 4', output: `    PID    PPID USER     STAT %CPU %MEM CMD
   4821       1 shopapp  Rsl  96.4  3.1 /usr/bin/node server.js
    911       1 www-data S     1.2  0.4 nginx: worker process
   2203    2180 asha     Ss    0.0  0.1 -bash`, notes: [{ line: 1, text: '-e means every process, -o chooses the columns. ppid is the parent PID.' }] },
        { t: 'table', title: 'Reading those columns', head: ['Column', 'Tells you', 'In the example'], rows: [
          ['`PID`', 'The number you act on', '4821 is the busy one'],
          ['`PPID`', 'Who started it', '1, so systemd manages it'],
          ['`USER`', 'What it is allowed to touch', 'The service account `shopapp`'],
          ['`STAT`', 'State, plus extra letters', '`R` running; `s` and `l` mean session leader and multi-threaded'],
          ['`%CPU`', 'Share of one processor core', '96 percent: one core is full'],
        ] },
        { t: 'h', text: 'Signals: how to ask a process to stop' },
        { t: 'p', text: 'A **signal** is a short message the kernel delivers to a process. The `kill` command sends one, despite its dramatic name.' },
        { t: 'table', title: 'Signals you will use', head: ['Signal', 'Number', 'Meaning', 'Can the program handle it?'], rows: [
          ['`SIGTERM`', '15', 'Please finish and exit. The default of `kill`', 'Yes'],
          ['`SIGINT`', '2', 'Interrupt. What `Ctrl + C` sends', 'Yes'],
          ['`SIGHUP`', '1', 'Terminal closed; many services reload settings', 'Yes'],
          ['`SIGKILL`', '9', 'End now', 'No'],
        ] },
        { t: 'code', lang: 'bash', title: 'Stopping, gently then firmly', code: `kill 4821
sleep 5
kill -0 4821 && kill -9 4821
pkill -f "node server.js"`,
          notes: [
            { line: 1, text: 'SIGTERM. The program can finish requests and save data.' },
            { line: 2, text: 'Wait five seconds to give it time.' },
            { line: 3, text: 'kill -0 sends nothing, it only tests that the process still exists. && runs the next command only if that succeeded.' },
            { line: 4, text: 'Signal by matching the command line. Check with pgrep -af first.' },
          ] },
        { t: 'hand', text: 'Reaching for kill -9 first is like pulling the plug to close a document. Give the program a chance to say goodbye.' },
        { t: 'quiz', q: 'Which signal can a program neither catch nor ignore?', options: ['SIGKILL', 'SIGTERM', 'SIGINT', 'SIGHUP'], answer: 0, why: 'The kernel ends the process itself on SIGKILL, so the program gets no chance to react.' },
        { t: 'h3', text: 'Handling a signal in your own program' },
        { t: 'p', text: 'SIGTERM is only useful if the program listens. A **graceful shutdown** stops taking new work, finishes what is in hand and then exits. This tiny script does it, so you can watch.' },
        { t: 'code', lang: 'bash', title: 'worker.sh', code: `#!/usr/bin/env bash
trap 'echo "got TERM, finishing the current job"; exit 0' TERM
echo "worker running as PID $$"
while true; do
  sleep 1
done`, notes: [
          { line: 1, text: 'This first line says which program should run the file.' },
          { line: 2, text: 'trap registers what to do when a signal arrives.' },
          { line: 3, text: '$$ is the PID of this script.' },
          { line: 5, text: 'The signal is handled once the current sleep ends.' },
        ] },
        { t: 'p', text: 'Run it with `bash worker.sh &`, then send `kill` with the PID it printed. It says goodbye and stops. Send `kill -9` instead and you see no message at all: the program never got a turn.' },
        { t: 'h', text: 'Foreground and background' },
        { t: 'p', text: 'A command normally holds your terminal until it ends. Add `&` to run it in the **background**. `Ctrl + Z` pauses the current one, `bg` resumes it in the background, `fg` brings it back and `jobs` lists them. Background jobs are still tied to your session. `nohup cmd &` lets one survive logging out, and the tool `tmux` keeps a whole terminal session alive that you can rejoin later. Neither restarts a crashed program. For that you want a service.' },
        { t: 'h', text: 'Services and systemd' },
        { t: 'p', text: 'A **service** is a long-running background program that the system manages: started at boot, restarted after a crash. systemd describes each one in a **unit file**, and you control it with `systemctl`.' },
        { t: 'code', lang: 'ini', title: '/etc/systemd/system/shop.service', code: `[Unit]
Description=Shop web app
After=network-online.target
Wants=network-online.target

[Service]
User=shopapp
WorkingDirectory=/srv/shop
EnvironmentFile=/etc/shop/env
ExecStart=/usr/bin/node server.js
Restart=on-failure
RestartSec=3

[Install]
WantedBy=multi-user.target`,
          notes: [
            { line: 3, text: 'Start after the network is up.' },
            { line: 7, text: 'Run as a service account, not as root.' },
            { line: 9, text: 'A file of NAME=value settings, handed to the program. Keep it mode 600.' },
            { line: 10, text: 'The full path to the program. Check yours with command -v node.' },
            { line: 11, text: 'Restart if it crashes, but not if you stop it on purpose.' },
            { line: 15, text: 'Which stage of boot should pull this service in.' },
          ] },
        { t: 'code', lang: 'bash', title: 'Load it and watch it', code: `sudo systemctl daemon-reload
sudo systemctl enable --now shop
systemctl status shop
journalctl -u shop -n 50 -f
sudo systemctl restart shop`,
          notes: [
            { line: 1, text: 'Tell systemd to re-read unit files. Needed after every edit.' },
            { line: 2, text: 'enable means start at boot; --now also starts it this minute.' },
            { line: 3, text: 'Is it active? Shows the PID and the latest messages.' },
            { line: 4, text: 'The journal is systemd\'s log store. -u picks one service, -f follows.' },
          ] },
        { t: 'diagram', kind: 'graph', title: 'The life of a service', nodes: [
          { id: 'in', label: 'inactive', x: 10, y: 50, tone: 'gray' },
          { id: 'ac', label: 'active (running)', x: 50, y: 20, tone: 'green' },
          { id: 'fa', label: 'failed', x: 85, y: 70, tone: 'red' },
        ], edges: [
          { from: 'in', to: 'ac', label: 'start', directed: true },
          { from: 'ac', to: 'in', label: 'stop', directed: true },
          { from: 'ac', to: 'fa', label: 'crash loop', directed: true },
          { from: 'fa', to: 'ac', label: 'fix, start', directed: true },
        ] },
        { t: 'hand', text: 'enable and start are different things. Forget enable and everything looks fine until the first reboot at 3 am.' },
        { t: 'quiz', q: 'A service runs fine today but is not running after the server reboots. What was most likely missed?', options: ['`systemctl status`', '`systemctl enable`', '`journalctl -f`', '`chmod 755` on the unit file'], answer: 1, why: 'start affects only the current boot. enable registers the service to start at boot.' },
        { t: 'h', text: 'Walkthrough: a service that will not start' },
        { t: 'p', text: 'You edited the unit file and now the app is down. Three commands tell the story.' },
        { t: 'code', lang: 'bash', title: 'Status first, then the journal', code: `systemctl status shop
journalctl -u shop -n 5 --no-pager`, output: `x shop.service - Shop web app
     Loaded: loaded (/etc/systemd/system/shop.service; enabled)
     Active: activating (auto-restart) (Result: exit-code)
    Process: 5102 ExecStart=/usr/bin/node server.js (code=exited, status=1/FAILURE)

Error: listen EADDRINUSE: address already in use :::3000
shop.service: Main process exited, code=exited, status=1/FAILURE
shop.service: Scheduled restart job, restart counter is at 7.`, notes: [
          { line: 1, text: 'The summary: state, how it exited and the last few messages.' },
          { line: 2, text: '--no-pager prints straight to the screen instead of opening less.' },
        ] },
        { t: 'diagram', kind: 'flow', title: 'How to read it', steps: [
          { label: 'activating (auto-restart)', sub: 'it starts, dies, repeats', tone: 'amber' },
          { label: 'status=1', sub: 'the program itself reported failure', tone: 'red' },
          { label: 'EADDRINUSE', sub: 'port 3000 is taken', tone: 'red' },
          { label: 'ss -tlnp', sub: 'find who holds it and stop that', tone: 'green' },
        ] },
        { t: 'table', title: 'Unit failures: symptom, cause, fix', head: ['What the journal says', 'Cause', 'Fix'], rows: [
          ['`status=203/EXEC`', 'The ExecStart path is wrong or not executable', 'Use the full path from `command -v`'],
          ['`status=217/USER`', 'The `User=` account does not exist', 'Create the service account'],
          ['`status=200/CHDIR`', '`WorkingDirectory` is missing or closed to that user', 'Fix the path or permissions'],
          ['Works by hand, fails as a service', 'A different user and a nearly empty environment', 'Put settings in `EnvironmentFile`; check file ownership'],
          ['`start request repeated too quickly`', 'It crashed many times in a few seconds', 'Fix the cause, then `systemctl reset-failed shop`'],
        ] },
        { t: 'h', text: 'Priority and limits' },
        { t: 'p', text: 'Not every job is equally urgent. Each process has a **niceness** from -20 (greedy) to 19 (very polite). Start a heavy report or compression job with `nice -n 10 command`, and the processor favours your web app when both want to run. For one already running, `renice -n 10 -p PID` does the same. A unit file can also cap a service with lines such as `MemoryMax=500M`, so one leaking app cannot starve the whole machine.' },
        { t: 'callout', kind: 'mistake', title: 'Editing a unit file and only restarting', text: 'systemd keeps the old copy in memory until you run `sudo systemctl daemon-reload`. Reload first, then `restart`. Also, run your app in the foreground inside the unit. If the command puts itself in the background and returns, systemd thinks the service has ended.' },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Start `sleep 300 &`. Find its PID with `pgrep -af sleep`, check its parent with `ps -o pid,ppid,cmd -p PID`, then stop it with `kill PID`. A correct run: the parent PID equals the output of `echo $$` (your shell), and after `kill` the command `jobs` reports the job as `Terminated`.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'What is a zombie process and how do you remove it?', a: 'A process that has exited but whose parent has not yet read its exit status. It uses no memory or CPU, only a slot in the process table. You cannot kill it because it is already dead. Fix or restart the parent; if the parent exits, PID 1 adopts and cleans up the zombie.' },
          { q: 'What is the difference between a process and a thread?', a: 'A process has its own memory space. Threads are paths of execution inside one process that share its memory, so they communicate easily but can also corrupt each other\'s data.' },
          { q: 'Your service keeps restarting. How do you find out why?', a: '`systemctl status` for the exit code (the number a program hands back when it ends), then `journalctl -u name -n 100` for the program\'s own messages. Check the path in ExecStart, the user\'s permissions, the environment file and whether the network port it needs is already taken by another program.' },
        ] },
        { t: 'keypoints', items: [
          'A process is a running program with a PID and a parent.',
          'Use `ps`, `pgrep` and `top` to see what is running.',
          'Send SIGTERM first and SIGKILL only as a last resort.',
          'A unit file plus `systemctl enable --now` makes an app a service.',
          '`journalctl -u name` shows why a service failed.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 5
    {
      id: 'networking-tools', title: 'Networking from the command line', minutes: 20, part: 'Part 2 · Running a system',
      summary: 'Addresses, ports, DNS and the handful of commands that tell you exactly where a connection breaks.',
      blocks: [
        { t: 'h', text: 'The vocabulary first' },
        { t: 'p', text: 'Every machine on a network has an **IP address**, such as `10.0.1.25`. Each program accepting connections listens on a numbered **port**. A **protocol** is an agreed way of talking: **TCP** sets up a reliable connection first, **UDP** just sends packets. A **packet** is one small chunk of data on the wire.' },
        { t: 'table', title: 'Kinds of address', head: ['Address', 'Meaning'], rows: [
          ['`127.0.0.1` or `localhost`', 'This same machine. Called the **loopback** address'],
          ['`10.x.x.x`, `172.16` to `172.31`, `192.168.x.x`', '**Private** addresses, usable only inside a local network'],
          ['Almost everything else', '**Public** addresses, reachable across the internet'],
          ['`0.0.0.0` when listening', 'Accept connections on every network connection of this machine'],
        ] },
        { t: 'p', text: 'People remember names, not numbers. **DNS** (Domain Name System) turns a name into an address. And to leave the local network, a machine sends packets to its **gateway**, the router that knows the way out.' },
        { t: 'code', lang: 'bash', title: 'What is my own setup?', code: `ip -brief address
ip route
cat /etc/hosts
resolvectl status`,
          notes: [
            { line: 1, text: 'Each network interface (a network connection, real or virtual) and its addresses.' },
            { line: 2, text: 'The line starting with default names your gateway.' },
            { line: 3, text: 'A local list of names that is checked before DNS on a normal setup.' },
            { line: 4, text: 'Which DNS servers are in use, on systems with systemd-resolved.' },
          ] },
        { t: 'analogy', title: 'Posting a parcel', text: 'The IP address is the street address of a building. The port is the flat number inside it. DNS is the contact list that turns "Aunt Mira" into a street address. The gateway is your local post office: you do not need to know the whole route, only where to hand the parcel over.' },
        { t: 'h3', text: 'What happens when one machine talks to another' },
        { t: 'p', text: 'Say your app on `10.0.1.25` connects to a database name, `db.internal`, port 5432. First the name becomes an address. Then TCP agrees to talk with three short messages, the **handshake**, before any data moves.' },
        { t: 'diagram', kind: 'seq', title: 'Name lookup, then the TCP handshake', actors: ['App', 'DNS server', 'Database host'], messages: [
          { from: 0, to: 1, text: 'address of db.internal?' },
          { from: 1, to: 0, text: '10.0.2.15', dashed: true },
          { from: 0, to: 2, text: 'SYN: may I connect to 5432?' },
          { from: 2, to: 0, text: 'SYN-ACK: yes', dashed: true },
          { from: 0, to: 2, text: 'ACK: good, we are connected' },
          { from: 0, to: 2, text: 'data' },
        ] },
        { t: 'p', text: 'Now the failure messages make sense. "Refused" means the host answered the SYN with a firm no. "Timed out" means the SYN went out and nothing ever came back.' },
        { t: 'diagram', kind: 'graph', title: 'Two private networks of machines and the way out', nodes: [
          { id: 'app', label: 'app 10.0.1.25', x: 15, y: 25, tone: 'violet' },
          { id: 'db', label: 'db 10.0.2.15', x: 15, y: 75, tone: 'cyan' },
          { id: 'gw', label: 'gateway', x: 55, y: 50, tone: 'amber' },
          { id: 'net', label: 'internet', x: 88, y: 50, tone: 'green' },
        ], edges: [
          { from: 'app', to: 'gw', label: 'not local: send to gateway', directed: true },
          { from: 'gw', to: 'db', label: 'private traffic', directed: true },
          { from: 'gw', to: 'net', label: 'public traffic', directed: true },
        ] },
        { t: 'h', text: 'Test a connection in layers' },
        { t: 'p', text: 'When something cannot connect, do not guess. Walk up the layers and stop at the first one that fails.' },
        { t: 'diagram', kind: 'flow', title: 'The order of checks', direction: 'col', steps: [
          { label: 'Name', sub: 'does it resolve? dig', tone: 'gray' },
          { label: 'Route', sub: 'can packets get there? ping, tracepath', tone: 'gray' },
          { label: 'Port', sub: 'is something listening and allowed? nc, ss', tone: 'amber' },
          { label: 'Application', sub: 'does it answer correctly? curl', tone: 'green' },
        ] },
        { t: 'code', lang: 'bash', title: 'Name and route', code: `dig +short example.com
dig example.com MX
ping -c 4 example.com
tracepath example.com`,
          notes: [
            { line: 1, text: 'Just the addresses. dig lives in the dnsutils or bind-utils package.' },
            { line: 2, text: 'Ask for a different record type: MX names the mail servers.' },
            { line: 3, text: '-c 4 sends four test packets and stops. No reply does not prove a host is down, because many block ping.' },
            { line: 4, text: 'Lists the routers along the way, to see where packets stop.' },
          ] },
        { t: 'code', lang: 'bash', title: 'Port: who is listening, and can I reach it?', code: `sudo ss -tlnp
ss -tn state established
nc -zv db.internal 5432`,
          notes: [
            { line: 1, text: 't = TCP, l = listening, n = show numbers, p = which process. sudo is needed to see other users\' processes.' },
            { line: 2, text: 'Connections currently open.' },
            { line: 3, text: 'nc (netcat) tries to open the port and reports. -z sends no data, -v explains. 5432 is the PostgreSQL database port.' },
          ] },
        { t: 'table', title: 'Reading the failure', head: ['Message', 'Meaning', 'Look at'], rows: [
          ['Could not resolve host', 'The name has no address', 'Spelling, DNS settings'],
          ['Connection refused', 'The machine replied: nothing listens there', 'Is the service running? Right port?'],
          ['Connection timed out', 'No reply at all', 'Firewall, wrong address, machine off'],
          ['No route to host', 'The network does not know the way, or a firewall rejects', 'Routes, gateway, firewall'],
          ['Certificate error', 'Connected, but identity cannot be verified', 'Expired or wrong certificate, wrong clock'],
        ] },
        { t: 'hand', text: 'Refused is good news in a way: you reached the machine. A timeout usually means something is silently dropping you, so I check firewalls first.' },
        { t: 'quiz', q: 'Connecting to a server on port 8080 fails instantly with "Connection refused". What is the most likely cause?', options: ['The DNS name does not exist', 'A firewall is silently dropping packets', 'Nothing is listening on that port on the server', 'Your own network cable is unplugged'], answer: 2, why: 'An immediate refusal is an active answer from the machine: the port is closed.' },
        { t: 'h', text: 'curl: speak HTTP' },
        { t: 'p', text: '**HTTP** is the protocol of the web: a client sends a **request**, a server returns a **response** with a **status code**. 200 means success, 404 not found, 500 means the server itself failed. **HTTPS** is HTTP inside an encrypted connection, using a **certificate** that proves the server\'s identity. `curl` is the tool for all of this.' },
        { t: 'code', lang: 'bash', title: 'curl for daily checks', code: `curl -i http://localhost:3000/health
curl -I https://example.com
curl -v https://example.com
curl -sS -o /dev/null -w "%{http_code} %{time_total}s\\n" https://example.com
curl -sSfL --max-time 10 https://example.com -o page.html
curl -sS -X POST -H "Content-Type: application/json" -d '{"qty":2}' http://localhost:3000/orders`,
          notes: [
            { line: 1, text: '-i includes the response headers (extra details sent before the content).' },
            { line: 2, text: '-I asks for headers only.' },
            { line: 3, text: '-v shows the whole conversation, including the certificate check.' },
            { line: 4, text: 'Print only the status code and how long it took. Handy in scripts.' },
            { line: 5, text: '-f fails on error codes, -L follows redirects, -sS is quiet but still shows errors.' },
            { line: 6, text: 'Send data. POST is the request type used to create something.' },
          ],
          output: `200 0.214s` },
        { t: 'diagram', kind: 'seq', title: 'What curl -v shows you', actors: ['curl', 'DNS', 'Server'], messages: [
          { from: 0, to: 1, text: 'address of example.com?' },
          { from: 1, to: 0, text: 'here it is', dashed: true },
          { from: 0, to: 2, text: 'open TCP connection to port 443' },
          { from: 0, to: 2, text: 'start encryption, check certificate' },
          { from: 0, to: 2, text: 'GET / HTTP request' },
          { from: 2, to: 0, text: '200 OK and the page', dashed: true },
        ] },
        { t: 'h3', text: 'Status codes in groups' },
        { t: 'table', title: 'Reading an HTTP status code', head: ['Code', 'Meaning', 'First thing to check'], rows: [
          ['200, 201', 'It worked; 201 means something was created', 'Nothing'],
          ['301, 302', 'Moved: look at the `Location` header', 'Add `-L` so curl follows'],
          ['400', 'The request was badly formed', 'Your JSON and headers'],
          ['401 / 403', 'Not logged in / not allowed', 'Token or permissions'],
          ['404', 'No such path', 'The URL, and whether it was deployed'],
          ['500', 'The application crashed while handling it', 'The application log'],
          ['502 / 503 / 504', 'A middle server got a bad answer, none, or waited too long', 'Is the app behind the web server running?'],
        ] },
        { t: 'code', lang: 'bash', title: 'Practise with no server of your own', code: `python3 -m http.server 8000 --bind 127.0.0.1 &
sleep 1
curl -sS -o /dev/null -w "%{http_code}\\n" http://127.0.0.1:8000/
curl -sS -o /dev/null -w "%{http_code}\\n" http://127.0.0.1:8000/nope
kill %1
curl -sS http://127.0.0.1:8000/`, output: `200
404
curl: (7) Failed to connect to 127.0.0.1 port 8000 after 0 ms: Couldn't connect to server`, notes: [
          { line: 1, text: 'Python ships a tiny web server that serves the current folder. & keeps your prompt free.' },
          { line: 3, text: 'The folder listing exists.' },
          { line: 4, text: 'This path does not.' },
          { line: 5, text: '%1 means background job number 1.' },
          { line: 6, text: 'Nothing listens any more.' },
        ] },
        { t: 'p', text: 'The server also prints one log line per request in the same terminal. The exact wording of the last error differs a little between curl versions.' },
        { t: 'h', text: 'The firewall' },
        { t: 'p', text: 'A **firewall** decides which connections are allowed. Ubuntu offers a simple front end called `ufw`. The safe starting rule is: refuse everything coming in, then open only what you serve. Remote login uses a protocol called **SSH** on port 22, covered in the next lecture.' },
        { t: 'code', lang: 'bash', title: 'A minimal web server firewall', code: `sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow OpenSSH
sudo ufw allow 80,443/tcp
sudo ufw enable
sudo ufw status verbose`,
          notes: [
            { line: 3, text: 'Allow remote login BEFORE enabling, or you lock yourself out.' },
            { line: 4, text: 'The standard ports for HTTP and HTTPS.' },
            { line: 5, text: 'The rules take effect now and after reboots.' },
          ] },
        { t: 'hand', text: 'The database port never goes in an allow-from-anywhere rule. If another machine needs it, allow that one address only.' },
        { t: 'quiz', q: 'An app works with `curl localhost:3000` on the server, but not from your laptop. It listens on 127.0.0.1:3000. Why?', options: ['The loopback address only accepts connections from the same machine', 'curl cannot reach ports above 1024', 'DNS must be restarted', 'The app needs to run as root'], answer: 0, why: 'A program bound to 127.0.0.1 is invisible from outside. Listen on 0.0.0.0, or put a front-end web server before it.' },
        { t: 'h', text: 'Address ranges in one minute' },
        { t: 'p', text: 'You will often see an address followed by a slash, such as `10.0.1.0/24`. This is **CIDR notation**. The number says how many of the 32 bits are fixed. `/24` fixes the first three parts, leaving 256 addresses. `/32` is exactly one address, and `0.0.0.0/0` means every address there is. Firewall rules use it: `sudo ufw allow from 10.0.1.0/24 to any port 5432 proto tcp` opens the database to one internal range only.' },
        { t: 'h', text: 'Walkthrough: "the site is down"' },
        { t: 'p', text: 'A user reports that `shop.example.com` does not load. Follow one real order of checks and notice that each result rules something out.' },
        { t: 'steps', items: [
          { title: 'Name', text: '`dig +short shop.example.com` returns `203.0.113.10`. DNS is fine.' },
          { title: 'Port from outside', text: '`nc -zv 203.0.113.10 443` says it succeeded. The network and firewall are fine.' },
          { title: 'Application', text: '`curl -sS -o /dev/null -w "%{http_code}" https://shop.example.com` prints `502`. The web server is up, the thing behind it is not.' },
          { title: 'On the server', text: '`sudo ss -tlnp` shows nginx on 443 but nothing on 3000.' },
          { title: 'Cause', text: '`journalctl -u shop -n 50` shows the app exited. Restart it and read why it stopped.' },
        ] },
        { t: 'diagram', kind: 'layers', title: 'Stop at the first layer that fails', caption: 'Check from the bottom up.', layers: [
          { label: 'Application', sub: 'curl: status code and body', tone: 'violet' },
          { label: 'Port', sub: 'ss, nc: is anything listening and allowed', tone: 'cyan' },
          { label: 'Route', sub: 'ping, tracepath, ip route', tone: 'amber' },
          { label: 'Name', sub: 'dig, /etc/hosts', tone: 'green' },
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Run the practice server above. In a second terminal use `ss -tlnp` (on macOS: `lsof -iTCP:8000 -sTCP:LISTEN`) to find the process on port 8000, then request it with `curl -v`. A correct result shows the line `Connected to 127.0.0.1`, your `GET /` request marked with `>`, and the `200` response marked with `<`.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'A website is not loading. Walk me through your checks.', a: 'Resolve the name with `dig`. Test reachability and the port with `nc -zv host 443`. Request it with `curl -v` to see the certificate and status code. On the server, check `ss -tlnp`, the service status, its logs and the firewall rules.' },
          { q: 'What is the difference between TCP and UDP?', a: 'TCP opens a connection, delivers data in order and resends what is lost. UDP sends independent packets with no guarantee, which suits uses such as video calls and DNS lookups where speed matters more.' },
          { q: 'How do you find which process is using port 80?', a: '`sudo ss -tlnp` and look for `:80`, or `sudo lsof -i :80` if lsof is installed.' },
        ] },
        { t: 'keypoints', items: [
          'Check name, route, port, then application, in that order.',
          'Refused means nothing listens; timeout means no answer came.',
          '`dig`, `ss -tlnp`, `nc -zv` and `curl -v` cover most cases.',
          '`127.0.0.1` is private to the machine; `0.0.0.0` listens everywhere.',
          'Allow SSH before turning the firewall on.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 6
    {
      id: 'packages-and-ssh', title: 'Installing software and logging in with SSH', minutes: 19, part: 'Part 2 · Running a system',
      summary: 'Install and update software safely, then reach your servers with keys instead of passwords.',
      blocks: [
        { t: 'h', text: 'Packages and repositories' },
        { t: 'p', text: 'On Linux you rarely download installers from websites. A **package** is a bundle holding a program plus a list of what else it needs (its **dependencies**). A **repository** is an online store of packages, checked with digital signatures. A **package manager** fetches, installs, updates and removes them.' },
        { t: 'table', title: 'The same jobs on the two big families', head: ['Job', 'Debian and Ubuntu (apt)', 'Amazon Linux, Fedora, RHEL (dnf)'], rows: [
          ['Refresh the catalogue', '`sudo apt update`', 'Done automatically'],
          ['Install', '`sudo apt install nginx`', '`sudo dnf install nginx`'],
          ['Update everything', '`sudo apt upgrade`', '`sudo dnf upgrade`'],
          ['Remove', '`sudo apt remove nginx`', '`sudo dnf remove nginx`'],
          ['Search', '`apt search nginx`', '`dnf search nginx`'],
          ['Which package owns a file?', '`dpkg -S /usr/sbin/nginx`', '`rpm -qf /usr/sbin/nginx`'],
        ] },
        { t: 'code', lang: 'bash', title: 'A careful install on Ubuntu', code: `sudo apt update
apt list --upgradable
apt show nginx
sudo apt install -y nginx
apt-cache policy nginx
systemctl status nginx`,
          notes: [
            { line: 1, text: 'update only refreshes the list of what exists. It upgrades nothing.' },
            { line: 2, text: 'See what would change before changing it.' },
            { line: 4, text: '-y answers yes to the question. Use it in scripts, read the prompt by hand otherwise.' },
            { line: 5, text: 'Installed version and which repository offers it.' },
          ] },
        { t: 'callout', kind: 'warn', title: 'Be wary of "curl something | sudo bash"', text: 'That line downloads a script and runs it as the administrator without you reading it. Prefer the repository. If a vendor offers only a script, save it, read it, then run it.' },
        { t: 'hand', text: 'apt update, then apt install. Skip the first and you may get "unable to locate package" on a freshly created server.' },
        { t: 'quiz', q: 'What does `sudo apt update` do?', options: ['Upgrades every installed package', 'Updates the Linux distribution to its next release', 'Removes packages that are no longer needed', 'Refreshes the list of available packages and versions'], answer: 3, why: 'It only downloads fresh package lists. `apt upgrade` installs newer versions.' },
        { t: 'analogy', title: 'A padlock and its only key', text: 'Your public key is a padlock you can hand out to anyone. Your private key is the one key that opens it. A server fits your padlock to its door (`authorized_keys`). When you arrive you prove you can open it without ever handing over the key.' },
        { t: 'h3', text: 'What apt does when you install' },
        { t: 'p', text: 'The "catalogue" is a set of index files downloaded from each repository listed under `/etc/apt/`. They are signed, so a tampered copy is rejected.' },
        { t: 'diagram', kind: 'flow', title: 'apt install nginx, step by step', steps: [
          { label: 'read the index', sub: 'which versions exist', tone: 'violet' },
          { label: 'resolve', sub: 'which dependencies are missing', tone: 'cyan' },
          { label: 'download', sub: '.deb files into a cache', tone: 'amber' },
          { label: 'verify', sub: 'checksums from the signed index', tone: 'green' },
          { label: 'unpack and configure', sub: 'files placed, service set up', tone: 'pink' },
        ] },
        { t: 'table', title: 'remove, purge and friends', head: ['Command', 'Program', 'Its settings in /etc', 'Unused dependencies'], rows: [
          ['`apt remove nginx`', 'Removed', 'Kept', 'Kept'],
          ['`apt purge nginx`', 'Removed', 'Removed', 'Kept'],
          ['`apt autoremove`', 'Only orphaned packages', 'Kept', 'Removed'],
          ['`apt-mark hold nginx`', 'Stays at its version', 'Kept', 'Kept'],
        ] },
        { t: 'h', text: 'SSH: a terminal on another machine' },
        { t: 'p', text: '**SSH** (Secure Shell) gives you an encrypted terminal on a remote computer. The program accepting logins on the server is `sshd`. The safe way to prove who you are is a **key pair**: a **private key** that stays on your laptop and a matching **public key** that you place on the server.' },
        { t: 'diagram', kind: 'seq', title: 'Two checks happen on every login', actors: ['Your laptop', 'Server'], messages: [
          { from: 1, to: 0, text: 'here is my host key (the server identifies itself)', dashed: true },
          { from: 0, to: 0, text: 'compare with ~/.ssh/known_hosts' },
          { from: 0, to: 1, text: 'log me in as asha with this public key' },
          { from: 0, to: 1, text: 'signature made with my private key' },
          { from: 1, to: 0, text: 'matches authorized_keys: welcome', dashed: true },
        ] },
        { t: 'code', lang: 'bash', title: 'Create a key and use it', code: `ssh-keygen -t ed25519 -C "asha laptop"
ssh-copy-id asha@203.0.113.10
ssh asha@203.0.113.10
ssh asha@203.0.113.10 "df -h /"
scp report.pdf asha@203.0.113.10:/home/asha/
rsync -avz --dry-run ./site/ asha@203.0.113.10:/srv/site/`,
          notes: [
            { line: 1, text: 'Creates id_ed25519 (private) and id_ed25519.pub (public) in ~/.ssh. Set a passphrase, a password protecting the private key.' },
            { line: 2, text: 'Appends your public key to ~/.ssh/authorized_keys on the server.' },
            { line: 4, text: 'Run one command remotely and come straight back.' },
            { line: 5, text: 'Copy a file over SSH.' },
            { line: 6, text: 'rsync sends only what changed. --dry-run shows the plan without doing it.' },
          ] },
        { t: 'p', text: 'The first time you connect, SSH shows the server\'s fingerprint and asks whether to trust it. Later, a warning that the host key **changed** means either the server was rebuilt or someone is impersonating it. Find out which before removing the old entry with `ssh-keygen -R address`.' },
        { t: 'h3', text: 'Why the private key never travels' },
        { t: 'p', text: 'The server does not ask you to send a secret. It checks a **signature**: a value only the private key can produce for this particular session, and which the public key can verify. A copy captured on the wire is useless for the next login.' },
        { t: 'diagram', kind: 'flow', title: 'Proof without sharing', steps: [
          { label: 'session data', sub: 'unique to this connection', tone: 'violet' },
          { label: 'sign', sub: 'your laptop uses the private key', tone: 'cyan' },
          { label: 'send signature', sub: 'across the encrypted link', tone: 'amber' },
          { label: 'verify', sub: 'server uses your public key', tone: 'green' },
          { label: 'shell', sub: 'you are in', tone: 'pink' },
        ] },
        { t: 'h', text: 'Make it convenient' },
        { t: 'code', lang: 'text', title: '~/.ssh/config', code: `Host web1
  HostName 203.0.113.10
  User asha
  IdentityFile ~/.ssh/id_ed25519

Host db1
  HostName 10.0.2.15
  User asha
  ProxyJump web1`,
          notes: [
            { line: 1, text: 'A nickname. Now plain "ssh web1" works.' },
            { line: 4, text: 'Which private key to offer.' },
            { line: 6, text: 'A database machine with only a private address.' },
            { line: 9, text: 'Hop through web1 to reach it. Such a go-between is often called a bastion or jump host.' },
          ] },
        { t: 'p', text: 'Typing a passphrase each time gets old. `ssh-agent` holds the unlocked key in memory for your session: add it once with `ssh-add`. You can also forward a port: `ssh -L 5433:localhost:5432 web1` makes port 5433 on your laptop reach port 5432 on web1 through the encrypted link. This is called a **tunnel**.' },
        { t: 'table', title: 'Files in ~/.ssh', head: ['File', 'What it holds', 'Mode'], rows: [
          ['`id_ed25519`', 'Your private key. Never share it', '`600`'],
          ['`id_ed25519.pub`', 'Your public key. Safe to share', '`644`'],
          ['`authorized_keys`', 'On a server: public keys allowed to log in', '`600`'],
          ['`known_hosts`', 'Fingerprints of servers you trust', '`644`'],
          ['`config`', 'Your nicknames and settings', '`600`'],
        ] },
        { t: 'h', text: 'Hardening the server' },
        { t: 'p', text: 'Once keys work, turn off password logins. Settings live in `/etc/ssh/sshd_config` and in files under `/etc/ssh/sshd_config.d/`. The first value found for a setting wins.' },
        { t: 'code', lang: 'bash', title: 'Safely disable passwords', code: `printf 'PasswordAuthentication no\\nPermitRootLogin no\\n' |
  sudo tee /etc/ssh/sshd_config.d/00-hardening.conf
sudo sshd -t
sudo systemctl reload ssh
sudo sshd -T | grep -Ei "passwordauth|permitrootlogin"`,
          notes: [
            { line: 2, text: 'tee writes the file with root rights. A plain > would be done by your own unprivileged shell.' },
            { line: 3, text: 'Check the syntax. Silence means it is fine.' },
            { line: 4, text: 'The unit is called ssh on Ubuntu and sshd on Amazon Linux and RHEL.' },
            { line: 5, text: 'Show the settings actually in effect.' },
          ] },
        { t: 'hand', text: 'Keep your current session open while you test a second login. If you broke something, that open window is your only way back in.' },
        { t: 'quiz', q: 'Which file may you safely give to a colleague so they can add you to their server?', options: ['`id_ed25519`', '`id_ed25519.pub`', '`known_hosts`', '`~/.ssh/config`'], answer: 1, why: 'The .pub file is the public half and is designed to be shared.' },
        { t: 'h', text: 'When a login fails' },
        { t: 'p', text: 'Run `ssh -v web1`. The `-v` option narrates each step, so you can see whether the connection opened, which keys were offered and where it stopped. Then match what you see.' },
        { t: 'table', title: 'SSH problems', head: ['Message', 'Likely cause'], rows: [
          ['Connection timed out', 'Wrong address, or a firewall blocking port 22'],
          ['Connection refused', 'sshd is not running, or listens on another port'],
          ['Permission denied (publickey)', 'Wrong user name, wrong key, or your public key is not in `authorized_keys`'],
          ['Unprotected private key file', 'The key is readable by others: `chmod 600` it'],
        ] },
        { t: 'h', text: 'Walkthrough: first login to a new server' },
        { t: 'p', text: 'The cloud provider gives you an address and has already placed your public key for the user `ubuntu`. Here is the whole first session.' },
        { t: 'code', lang: 'bash', title: 'First ten minutes', code: `ssh ubuntu@203.0.113.10
sudo apt update && sudo apt upgrade -y
sudo adduser asha
sudo usermod -aG sudo asha
sudo install -d -m 700 -o asha -g asha /home/asha/.ssh
sudo install -m 600 -o asha -g asha ~/.ssh/authorized_keys /home/asha/.ssh/
exit
ssh asha@203.0.113.10 "id"`, notes: [
          { line: 1, text: 'Say yes to the fingerprint after comparing it with the one your provider shows.' },
          { line: 2, text: '&& runs the upgrade only if the update worked.' },
          { line: 5, text: 'install -d creates a folder with the owner and mode set in one go.' },
          { line: 6, text: 'Copy the allowed public keys to the new account.' },
          { line: 8, text: 'Prove the new login works BEFORE you disable anything.' },
        ] },
        { t: 'table', title: 'Package problems', head: ['Message', 'Cause', 'Fix'], rows: [
          ['`Unable to locate package`', 'Index is old, or the name differs', '`sudo apt update`, then `apt search`'],
          ['`Could not get lock /var/lib/dpkg/lock-frontend`', 'Another install is running, often automatic updates', 'Wait; do not delete the lock file'],
          ['`E: You have held broken packages`', 'Conflicting versions requested', 'Install without pinning versions, check `apt-cache policy`'],
          ['`Permission denied` on apt', 'Forgot sudo', 'Run with `sudo`'],
        ] },
        { t: 'callout', kind: 'mistake', title: 'One key for everything, with no passphrase', text: 'A stolen laptop then opens every server. Set a passphrase, use `ssh-agent` so you type it once, and remove the public key from `authorized_keys` when a laptop is lost or a person leaves.' },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'On your own machine run `ssh-keygen -t ed25519 -f ./practice_key -N ""` in an empty folder, then `ls -l` and `cat practice_key.pub`. You should see two files, the private one with mode `-rw-------`, and a public key that is a single line starting with `ssh-ed25519`. Delete both afterwards. A real key should have a passphrase.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'How does SSH key authentication work?', a: 'The server holds your public key. At login your client signs data tied to this session with the private key, and the server verifies the signature with the public key. The private key is never sent.' },
          { q: 'What is the difference between `apt remove` and `apt purge`?', a: '`remove` uninstalls the program but keeps its configuration files. `purge` removes the configuration too.' },
          { q: 'How would you keep a fleet of servers patched?', a: 'Enable automatic security updates (for example the unattended-upgrades package on Ubuntu), apply other updates through a tested, scripted rollout in stages, and plan reboots for kernel updates.' },
        ] },
        { t: 'keypoints', items: [
          'Install from signed repositories with `apt` or `dnf`.',
          '`apt update` refreshes lists; `apt upgrade` installs newer versions.',
          'Private key stays with you; public key goes to the server.',
          'Use `~/.ssh/config` for nicknames and jump hosts.',
          'Disable password and root logins after testing keys.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 7
    {
      id: 'shell-scripting-basics', title: 'Shell scripting basics', minutes: 21, part: 'Part 3 · Automation',
      summary: 'Turn the commands you keep retyping into a program: variables, quoting, decisions, loops and functions.',
      blocks: [
        { t: 'h', text: 'A script is a saved conversation' },
        { t: 'p', text: 'A **script** is a text file of commands that the shell runs top to bottom. If you have typed the same five commands three times, write them down. It saves time, and the file documents how the job is done.' },
        { t: 'code', lang: 'bash', title: 'hello.sh', code: `#!/usr/bin/env bash
# Greets the person named in the first argument.
name="\${1:-friend}"
echo "Hello, $name. You are on $(hostname)."`,
          notes: [
            { line: 1, text: 'The shebang: tells the system which program should read this file. It must be the very first line.' },
            { line: 2, text: 'Lines starting with # are comments for humans.' },
            { line: 3, text: 'A variable. $1 is the first argument; :-friend supplies a default when it is missing. No spaces around =.' },
            { line: 4, text: '$name inserts the value. $( ) runs a command and inserts what it prints.' },
          ] },
        { t: 'code', lang: 'bash', title: 'Run it', code: `chmod +x hello.sh
./hello.sh Meera
bash hello.sh`,
          notes: [
            { line: 1, text: 'Give yourself permission to execute it. Needed once.' },
            { line: 2, text: './ means "the file here". The current directory is not searched automatically.' },
            { line: 3, text: 'Also works without the execute bit, because you name the interpreter.' },
          ],
          output: `Hello, Meera. You are on web1.
Hello, friend. You are on web1.` },
        { t: 'analogy', title: 'A recipe card', text: 'Typing commands is cooking from memory. A script is the recipe written on a card: the same steps in the same order, and a colleague can follow it. Variables are the blanks on the card, such as "serves ___ people", filled in each time you cook.' },
        { t: 'h3', text: 'What the shebang actually does' },
        { t: 'p', text: 'When you run `./hello.sh`, the kernel opens the file and reads the first two characters. If they are `#!`, it starts the program named after them and gives it your file to read. That program runs the lines one at a time.' },
        { t: 'diagram', kind: 'flow', title: 'From ./hello.sh to output', steps: [
          { label: './hello.sh Meera', sub: 'needs the execute bit', tone: 'violet' },
          { label: 'kernel reads line 1', sub: '#!/usr/bin/env bash', tone: 'cyan' },
          { label: 'env finds bash', sub: 'searches PATH', tone: 'amber' },
          { label: 'bash reads the file', sub: '$1 is Meera', tone: 'green' },
          { label: 'exit code', sub: 'of the last command run', tone: 'pink' },
        ] },
        { t: 'table', title: 'Special variables in a script', head: ['Variable', 'Holds', 'With `./deploy.sh web 3`'], rows: [
          ['`$0`', 'The script name as typed', '`./deploy.sh`'],
          ['`$1`, `$2`', 'The first and second argument', '`web`, `3`'],
          ['`$#`', 'How many arguments', '`2`'],
          ['`"$@"`', 'All arguments, each kept whole', '`web` `3`'],
          ['`$?`', 'Exit code of the last command', '`0` if it worked'],
          ['`$$`', 'PID of the script', 'For example `5102`'],
        ] },
        { t: 'code', lang: 'bash', title: 'args.sh: see exactly what arrived', code: `#!/usr/bin/env bash
echo "script: $0, count: $#"
for arg in "$@"; do
  echo "[$arg]"
done`, output: `$ ./args.sh "June report" 3
script: ./args.sh, count: 2
[June report]
[3]`, notes: [{ line: 3, text: 'The quotes around $@ keep "June report" as one item.' }, { line: 4, text: 'Square brackets make stray spaces visible.' }] },
        { t: 'h', text: 'Quoting: the number one source of bugs' },
        { t: 'p', text: 'When the shell replaces `$file` with its value, it then splits an unquoted result at spaces and expands any `*` in it. Quotes stop that.' },
        { t: 'compare', left: { title: 'Unquoted: breaks on spaces', tone: 'bad', lang: 'bash', code: `file="June report.txt"
rm $file
# tries: rm June report.txt` }, right: { title: 'Quoted: one value stays one', tone: 'good', lang: 'bash', code: `file="June report.txt"
rm "$file"
# tries: rm "June report.txt"` } },
        { t: 'table', title: 'Quoting rules', head: ['Form', 'Variables replaced?', 'Use for'], rows: [
          ['`"$var"` double quotes', 'Yes, with no splitting', 'Almost every variable'],
          ["`'$var'` single quotes", 'No, taken literally', 'Fixed text, awk and sed programs'],
          ['`$var` bare', 'Yes, then split and expanded', 'Rarely what you want'],
          ['`"$@"`', 'Each argument kept separate', 'Passing all arguments on'],
        ] },
        { t: 'hand', text: 'My rule is boring and it works: every variable gets double quotes unless I can say exactly why not.' },
        { t: 'quiz', q: 'With `greeting="hi"`, what does `echo \'$greeting there\'` print (single quotes)?', options: ['hi there', 'there', 'An error', '$greeting there'], answer: 3, why: 'Inside single quotes nothing is replaced.' },
        { t: 'h', text: 'Exit codes and decisions' },
        { t: 'p', text: 'Every command finishes with an **exit code** from 0 to 255. **0 means success**, anything else means failure. `$?` holds the last one. `if` does not test true or false values; it runs a command and looks at that code. `[[ ... ]]` is a bash command made for testing things.' },
        { t: 'code', lang: 'bash', title: 'if and tests', code: `file="/etc/shop/env"
if [[ -f "$file" ]]; then
  echo "settings found"
elif [[ -d "$file" ]]; then
  echo "expected a file, got a directory" >&2
  exit 1
else
  echo "missing: $file" >&2
  exit 1
fi

if grep -q "^PORT=" "$file"; then
  echo "port is set"
fi`,
          notes: [
            { line: 2, text: '-f: is it a regular file? Spaces inside the brackets are required.' },
            { line: 5, text: '>&2 sends the message to standard error, where complaints belong.' },
            { line: 6, text: 'Stop the script and report failure to whoever called it.' },
            { line: 10, text: 'fi closes the if. It is "if" backwards.' },
            { line: 12, text: 'No brackets: grep itself is the test. -q means quiet.' },
          ] },
        { t: 'table', title: 'Tests inside [[ ]]', head: ['Test', 'True when'], rows: [
          ['`-f path` / `-d path`', 'A file / a directory exists'],
          ['`-z "$s"` / `-n "$s"`', 'The text is empty / not empty'],
          ['`"$a" == "$b"`', 'The texts are equal'],
          ['`$x -eq 5`, `-ne`, `-lt`, `-gt`', 'Numbers equal, differ, less, greater'],
          ['`cmd1 && cmd2`', 'Run cmd2 only if cmd1 succeeded'],
          ['`cmd1 || cmd2`', 'Run cmd2 only if cmd1 failed'],
        ] },
        { t: 'h', text: 'Loops and functions' },
        { t: 'code', lang: 'bash', title: 'Repeat and reuse', code: `#!/usr/bin/env bash

check_site() {
  local url="$1"
  if curl -sSf --max-time 5 -o /dev/null "$url"; then
    echo "OK   $url"
  else
    echo "FAIL $url"
    return 1
  fi
}

failures=0
for url in https://example.com https://example.org; do
  check_site "$url" || failures=$((failures + 1))
done
echo "failures: $failures"

while IFS= read -r host; do
  echo "checking $host"
done < hosts.txt`,
          notes: [
            { line: 3, text: 'A function: a named block you can call like a command.' },
            { line: 4, text: 'local keeps the variable inside the function.' },
            { line: 9, text: 'return sets the function\'s exit code. exit would end the whole script.' },
            { line: 14, text: 'for walks through a list of words.' },
            { line: 15, text: '$(( )) does whole-number arithmetic.' },
            { line: 19, text: 'The safe way to read a file line by line. IFS= keeps leading spaces, -r keeps backslashes.' },
          ] },
        { t: 'diagram', kind: 'flow', title: 'What this health check does', direction: 'row', steps: [
          { label: 'Next URL', tone: 'gray' },
          { label: 'curl it', sub: '5 second limit', tone: 'amber' },
          { label: 'Exit code?', sub: '0 is OK', tone: 'amber' },
          { label: 'Count failures', tone: 'green' },
        ] },
        { t: 'h3', text: 'case: tidy branching' },
        { t: 'code', lang: 'bash', title: 'A tiny command menu', code: `case "\${1:-}" in
  start)  echo "starting" ;;
  stop)   echo "stopping" ;;
  *)      echo "usage: $0 start|stop" >&2; exit 2 ;;
esac`,
          notes: [
            { line: 1, text: 'Look at the first argument, or empty text if none was given.' },
            { line: 4, text: '* matches anything else. $0 is the script name. ;; ends a branch.' },
          ] },
        { t: 'hand', text: 'A return value in bash is only a number for success or failure. To hand back text, echo it and capture it with $( ).' },
        { t: 'quiz', q: 'In a shell script, what does an exit code of 0 mean?', options: ['The command failed', 'The command printed nothing', 'The command succeeded', 'The command is still running'], answer: 2, why: 'By convention 0 is success and every other value signals some kind of failure.' },
        { t: 'h3', text: 'Walkthrough: the health check with one bad address' },
        { t: 'p', text: 'Suppose the second address in the loop is down. Follow `failures` through the run.' },
        { t: 'table', title: 'Trace of check_site', head: ['Step', 'url', 'curl exit code', 'Function returns', 'failures'], rows: [
          ['Start', '-', '-', '-', '0'],
          ['First pass', '`https://example.com`', '0', '0, so the part after `||` is skipped', '0'],
          ['Second pass', '`https://example.org`', 'not 0', '1, so the part after `||` runs', '1'],
          ['After the loop', '-', '-', '-', '1'],
        ] },
        { t: 'callout', kind: 'info', title: 'Capturing an answer', text: 'To get text back from a function, print it and wrap the call: `today=$(date +%F)`. To get yes or no back, use the exit code: `if check_site "$url"; then`. Do not try `return "hello"`; return only accepts a number from 0 to 255.' },
        { t: 'h3', text: 'Parent and child' },
        { t: 'diagram', kind: 'seq', title: 'What a child program inherits', caption: 'The environment is copied downward, never back up.', actors: ['your shell', 'script (child)'], messages: [
          { from: 0, to: 0, text: 'NAME=asha (not exported)' },
          { from: 0, to: 0, text: 'export PORT=4000' },
          { from: 0, to: 1, text: 'start the script with a copy of PORT' },
          { from: 1, to: 1, text: 'PORT is 4000, NAME is empty' },
          { from: 1, to: 1, text: 'PORT=9999 changes only the copy' },
          { from: 1, to: 0, text: 'exit: the shell still has PORT=4000', dashed: true },
        ] },
        { t: 'p', text: 'That last arrow explains a puzzle: a script that runs `cd /tmp` or sets a variable leaves your own shell unchanged. If you want the change to stay, **source** the file with `source settings.sh`, which runs its lines inside your current shell.' },
        { t: 'h', text: 'Variables that other programs can see' },
        { t: 'p', text: 'A variable you set stays inside your shell. Programs you start do not see it unless you **export** it, which puts it in their **environment**, the set of named settings a program inherits from whoever started it. `export PORT=4000` affects everything you start afterwards. Writing `PORT=4000 node server.js` sets it for that one command only. Capital letters are the habit for environment variables, and small letters for the ones private to your script.' },
        { t: 'p', text: 'One variable matters more than the rest. `PATH` is a colon-separated list of directories that the shell searches for commands. If your new script is "not found" by name, its directory is not on that list.' },
        { t: 'h', text: 'Errors beginners hit' },
        { t: 'table', title: 'Symptom, cause, fix', head: ['You see', 'Cause', 'Fix'], rows: [
          ['`name: command not found` after `name = "x"`', 'Spaces around `=` make `name` a command', 'Write `name="x"`'],
          [
            '`/usr/bin/env: \'bash\\r\': No such file or directory`',
            'The file has Windows line endings',
            'Save with LF endings, or run `sed -i \'s/\\r$//\' file`',
          ],
          ['`[[: command not found` or `[[x: command not found`', 'Run with `sh`, or a missing space after `[[`', 'Use bash and keep the spaces'],
          ['`unary operator expected`', '`[ $x = y ]` with an empty `x`', 'Use `[[ ]]` and quote'],
          ['`syntax error: unexpected end of file`', 'A missing `fi`, `done` or quote', '`bash -n script.sh` and look above the reported line'],
          ['The script runs but nothing changes in your shell', 'It ran in a child process', '`source` it'],
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Write `backup-name.sh` that takes a project name as its first argument and prints `NAME-YYYY-MM-DD.tar.gz` for today. With no argument it should print a usage line on standard error and exit with code 2. A correct run: `./backup-name.sh shop` prints something like `shop-2026-12-09.tar.gz`, and `./backup-name.sh; echo $?` shows the usage line followed by `2`.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'What is the difference between `$@` and `$*`?', a: 'Inside double quotes, `"$@"` expands to each argument as a separate word, preserving spaces. `"$*"` joins all arguments into a single word. Use `"$@"` to forward arguments.' },
          { q: 'What is the shebang line and why use `/usr/bin/env bash`?', a: 'It names the interpreter for the file. Using `env` finds bash through `PATH`, which works on systems where bash lives somewhere other than `/bin/bash`.' },
          { q: 'What is the difference between running a script and sourcing it?', a: 'Running it starts a new shell process, so variables and directory changes vanish afterwards. `source file` runs the lines in the current shell, so they stay.' },
        ] },
        { t: 'keypoints', items: [
          'Start with `#!/usr/bin/env bash` and make the file executable.',
          'No spaces around `=`; quote variables with double quotes.',
          'Exit code 0 is success, and `if` tests exit codes.',
          '`for` walks lists; `while IFS= read -r` walks lines.',
          'Use functions with `local` variables to keep scripts readable.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 8
    {
      id: 'robust-scripts', title: 'Writing scripts you can trust', minutes: 21, part: 'Part 3 · Automation',
      summary: 'A script that fails loudly, cleans up after itself and is safe to run twice. The difference between a hack and a tool.',
      blocks: [
        { t: 'h', text: 'Bash carries on after errors' },
        { t: 'p', text: 'By default, if line 3 fails, bash shrugs and runs line 4. That is fine when you are typing and watching. In an unattended script it can be a disaster.' },
        { t: 'compare', left: { title: 'Dangerous', tone: 'bad', lang: 'bash', code: `cd /srv/shop/cache
rm -rf ./*
# if cd failed, this deletes
# whatever folder you were in` }, right: { title: 'Safe', tone: 'good', lang: 'bash', code: `set -euo pipefail
cd /srv/shop/cache
rm -rf ./*
# a failed cd stops the script` } },
        { t: 'table', title: 'What set -euo pipefail does', head: ['Option', 'Effect', 'Without it'], rows: [
          ['`-e`', 'Stop when a command fails', 'Errors are ignored'],
          ['`-u`', 'Stop on an unset variable', 'A typo becomes empty text'],
          ['`-o pipefail`', 'A pipeline fails if any part fails', 'Only the last command\'s result counts'],
        ] },
        { t: 'callout', kind: 'warn', title: '-e has blind spots', text: 'It does not stop on failures inside an `if` test, or on the left side of `&&` and `||`. Treat it as a safety net, not as error handling. For steps that matter, check them yourself and print a clear message.' },
        { t: 'hand', text: 'rm -rf "$dir/"* with an empty dir turns into rm -rf /*. The -u option is what stands between a typo and that.' },
        { t: 'quiz', q: 'A script has `set -e` but not `pipefail`. The line is `pg_dump shop | gzip > backup.gz` (pg_dump exports a database) and pg_dump fails while gzip succeeds. What happens?', options: ['The script continues as if the backup worked', 'The script stops at once', 'gzip also fails', 'Bash retries pg_dump'], answer: 0, why: 'Without pipefail the pipeline reports the exit code of its last command, gzip, which succeeded.' },
        { t: 'analogy', title: 'A pilot and the checklist', text: 'A pilot does not carry on taxiing when a warning light comes on. `set -e` stops at the warning, `-u` refuses to fly with a blank field on the form, and `trap` is the ground crew who tidies up whatever happened to the flight.' },
        { t: 'code', lang: 'bash', title: 'See the three options fire', code: `bash -c 'false; echo "still running"'
bash -c 'set -e; false; echo "never printed"'; echo "exit $?"
bash -c 'set -u; echo "$typo"'
bash -c 'false | true; echo "pipe $?"'
bash -c 'set -o pipefail; false | true; echo "pipe $?"'`, output: `still running
exit 1
bash: line 1: typo: unbound variable
pipe 0
pipe 1`, notes: [
          { line: 1, text: 'false is a command that always fails. bash carries on.' },
          { line: 2, text: 'With -e the script ends at the failure.' },
          { line: 3, text: '-u turns an unset variable into an error.' },
          { line: 4, text: 'A pipeline reports only its last command.' },
          { line: 5, text: 'pipefail reports the failure.' },
        ] },
        { t: 'h', text: 'A backup script, done properly' },
        { t: 'p', text: 'Here is a complete script that compresses a directory, keeps a week of copies and refuses to run twice at once. Read it slowly. Every line earns its place.' },
        { t: 'code', lang: 'bash', title: 'backup.sh', code: `#!/usr/bin/env bash
set -euo pipefail

SOURCE_DIR="\${1:?usage: backup.sh SOURCE_DIR DEST_DIR}"
DEST_DIR="\${2:?usage: backup.sh SOURCE_DIR DEST_DIR}"
KEEP_DAYS="\${KEEP_DAYS:-7}"

log() { printf '%s %s\\n' "$(date '+%F %T')" "$*" >&2; }
die() { log "ERROR: $*"; exit 1; }

[[ -d "$SOURCE_DIR" ]] || die "no such directory: $SOURCE_DIR"
mkdir -p "$DEST_DIR"

exec 9> "$DEST_DIR/.lock"
flock -n 9 || die "another backup is already running"

tmp="$(mktemp "$DEST_DIR/.partial.XXXXXX")"
trap 'rm -f "$tmp"' EXIT

target="$DEST_DIR/backup-$(date +%Y%m%d-%H%M%S).tar.gz"
log "backing up $SOURCE_DIR"
tar -czf "$tmp" -C "$SOURCE_DIR" .
mv "$tmp" "$target"

find "$DEST_DIR" -name 'backup-*.tar.gz' -mtime +"$KEEP_DAYS" -delete
log "done: $target"`,
          notes: [
            { line: 4, text: ':? stops with this message if the argument is missing. Fail early, explain how to use it.' },
            { line: 6, text: 'A setting that can be changed from outside: KEEP_DAYS=30 ./backup.sh a b' },
            { line: 8, text: 'Time-stamped messages on standard error.' },
            { line: 11, text: 'Check your inputs before doing any work.' },
            { line: 15, text: 'flock takes a lock on file number 9. -n means give up immediately if another run holds it.' },
            { line: 17, text: 'mktemp creates a unique empty file. No clashes, no guessable names.' },
            { line: 18, text: 'trap runs this when the script exits for any reason, so no half-written file is left.' },
            { line: 23, text: 'Rename only after success. Anyone looking sees a complete backup or none.' },
          ] },
        { t: 'diagram', kind: 'flow', title: 'Why write to a temporary file first', direction: 'row', steps: [
          { label: 'Write to .partial', sub: 'may fail halfway', tone: 'amber' },
          { label: 'Succeeded?', sub: 'if not, trap removes it', tone: 'amber' },
          { label: 'Rename', sub: 'instant on the same disk', tone: 'green' },
        ] },
        { t: 'h3', text: 'Walkthrough: two runs and one failure' },
        { t: 'p', text: 'Follow the files in the destination folder. The names are shortened.' },
        { t: 'table', title: 'What exists, moment by moment', head: ['Moment', 'Lock', 'Files in DEST_DIR', 'Result'], rows: [
          ['Run A starts tar', 'Held by A', '`.partial.a1`', 'Working'],
          ['Run B starts meanwhile', 'B cannot take it', '`.partial.a1`', 'B exits with an error and touches nothing'],
          ['A finishes tar and renames', 'Held until A exits', '`backup-0230.tar.gz`', 'Success'],
          ['Next night tar fails (disk full)', 'Held, then released', 'yesterday only', '`set -e` stops, `trap` removes the partial file'],
        ] },
        { t: 'p', text: 'The lock needs no cleanup. It belongs to the open file number 9, so the kernel releases it when the script ends, even if the script is killed. The `.lock` file staying on disk is normal.' },
        { t: 'h3', text: 'Trying it, including the restore' },
        { t: 'code', lang: 'bash', title: 'A backup you have not restored is not proven', code: `./backup.sh /srv/shop /var/backups/shop
ls /var/backups/shop
mkdir /tmp/restore-test
tar -xzf /var/backups/shop/backup-20261209-023000.tar.gz -C /tmp/restore-test
diff -r /srv/shop /tmp/restore-test && echo "restore matches"`, notes: [
          { line: 4, text: '-x extracts, -C chooses where. Use the name ls showed you.' },
          { line: 5, text: 'diff -r compares two folders. No differences means it prints nothing and succeeds.' },
        ] },
        { t: 'h', text: 'Safe to run twice' },
        { t: 'p', text: 'A step is **idempotent** if running it again changes nothing further. Automation gets retried, so aim for this everywhere.' },
        { t: 'table', title: 'Fragile and idempotent versions', head: ['Fragile', 'Idempotent'], rows: [
          ['`mkdir data`', '`mkdir -p data`'],
          ['`useradd shopapp`', '`id shopapp >/dev/null 2>&1 || useradd shopapp`'],
          ['`echo "$line" >> file`', '`grep -qxF "$line" file || echo "$line" >> file`'],
          ['`ln -s new current`', '`ln -sfn new current`'],
          ['`rm old.log`', '`rm -f old.log`'],
        ] },
        { t: 'diagram', kind: 'seq', title: 'Two runs at the same time', caption: 'The lock is what stops a slow backup from being trampled by the next one.', actors: ['run A', 'lock file', 'run B'], messages: [
          { from: 0, to: 1, text: 'flock: take the lock' },
          { from: 1, to: 0, text: 'granted', dashed: true },
          { from: 2, to: 1, text: 'flock -n: take the lock' },
          { from: 1, to: 2, text: 'busy: B exits with an error', dashed: true },
          { from: 0, to: 1, text: 'script ends, lock released' },
        ] },
        { t: 'h', text: 'Arrays, options and dry runs' },
        { t: 'p', text: 'An **array** is a variable holding a list. It is the correct way to build a command with a changing set of arguments, because each item stays whole even with spaces. A **dry run** mode, which prints what would happen without doing it, earns trust quickly.' },
        { t: 'code', lang: 'bash', title: 'clean.sh with options', code: `#!/usr/bin/env bash
set -euo pipefail

dry_run=false
days=14
while getopts "nd:" opt; do
  case "$opt" in
    n) dry_run=true ;;
    d) days="$OPTARG" ;;
    *) echo "usage: $0 [-n] [-d days]" >&2; exit 2 ;;
  esac
done

args=(/var/tmp/shop -type f -mtime "+$days")
if [[ "$dry_run" == true ]]; then
  find "\${args[@]}" -print
else
  find "\${args[@]}" -delete
fi`,
          notes: [
            { line: 6, text: 'getopts reads options. A colon after d means -d expects a value.' },
            { line: 9, text: '$OPTARG is that value.' },
            { line: 14, text: 'The array holds the shared search arguments once.' },
            { line: 16, text: '"\${args[@]}" expands each item as its own word.' },
          ] },
        { t: 'hand', text: 'Anything that deletes gets a -n flag from me. Run it dry, read the list, then run it for real.' },
        { t: 'h3', text: 'Reading -x output' },
        { t: 'code', lang: 'bash', title: 'What a trace looks like', code: 'bash -x clean.sh -n -d 30', output: `+ set -euo pipefail
+ dry_run=false
+ days=14
+ getopts nd: opt
+ case "$opt" in
+ dry_run=true
+ getopts nd: opt
+ case "$opt" in
+ days=30
+ getopts nd: opt
+ args=(/var/tmp/shop -type f -mtime "+$days")
+ [[ true == true ]]
+ find /var/tmp/shop -type f -mtime +30 -print` },
        { t: 'p', text: 'Each `+` line is a command with its values already filled in. When a script does something strange, this shows the exact words each program received. Add `set -x` and `set +x` around a section to trace only that part.' },
        { t: 'h', text: 'Check and debug' },
        { t: 'code', lang: 'bash', title: 'Tools before you trust it', code: `bash -n backup.sh
shellcheck backup.sh
bash -x backup.sh /srv/shop /var/backups/shop`,
          notes: [
            { line: 1, text: 'Reads the script and reports syntax errors without running it.' },
            { line: 2, text: 'ShellCheck is a free checker that spots quoting mistakes and traps. Install it with your package manager.' },
            { line: 3, text: '-x prints each command with its values as it runs.' },
          ] },
        { t: 'callout', kind: 'tip', title: 'Know when to leave bash', text: 'Bash is great for gluing commands together. Once you need nested data, real error handling or more than a hundred or so lines, a language such as Python will be easier to read and test.' },
        { t: 'callout', kind: 'mistake', title: 'Secrets in scripts', text: 'Never write passwords into a script. Files get copied and shared. Read them from a file with mode `600` or from a secret manager (a service that stores passwords and hands them to approved programs), and do not run `-x` on lines that contain them.' },
        { t: 'quiz', q: 'What is `trap \'rm -f "$tmp"\' EXIT` for?', options: ['It stops the user from pressing Ctrl + C', 'It removes the temporary file whenever the script ends, even after an error', 'It deletes the script after running', 'It prevents two copies from running'], answer: 1, why: 'An EXIT trap runs on normal completion and on failures, so cleanup is not skipped.' },
        { t: 'table', title: 'Script failures: symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['The script stops with no message', '`-e` ended it at a failing command', 'Run with `bash -x` to see which one'],
          ['It stops at `grep` when nothing matches', '`grep` returns 1 for "no match"', '`grep pattern file || true`, or test it with `if`'],
          ['`unbound variable` for `$1`', '`-u` and no argument given', 'Use `"${1:-}"` or `"${1:?usage...}"`'],
          ['It stops at `((count++))` when count is 0', 'The expression is 0, which counts as failure', 'Use `count=$((count + 1))`'],
          ['Two copies corrupt the output', 'No lock', '`flock -n`'],
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Write `safe-clean.sh` that deletes `*.tmp` files in a folder given as the first argument, with a `-n` dry-run option. Test it on a scratch folder containing `a.tmp`, `my notes.tmp` and `keep.txt`. A correct dry run lists both `.tmp` files, including the one with a space, as two lines and deletes nothing. A real run leaves only `keep.txt`.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'What does `set -euo pipefail` do?', a: '`-e` exits on a failing command, `-u` treats unset variables as errors and `pipefail` makes a pipeline fail if any stage fails. `-e` has exceptions, such as commands used as conditions, so important steps still need explicit checks.' },
          { q: 'How do you stop a cron job from overlapping with itself?', a: 'Take a lock, for example with `flock -n`, so a second run exits at once while the first still holds it. The lock is released automatically when the process ends.' },
          { q: 'What makes a deployment script idempotent?', a: 'Each step checks or declares the desired state, so a second run does no harm: `mkdir -p`, `ln -sfn`, adding a line only if absent, creating a user only if missing.' },
        ] },
        { t: 'keypoints', items: [
          'Start scripts with `set -euo pipefail`, and know its limits.',
          'Validate arguments early and print a usage message.',
          'Use `mktemp`, `trap` and `flock` for clean, single runs.',
          'Make every step safe to repeat.',
          'Run `shellcheck` and a dry run before the real thing.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 9
    {
      id: 'cron-and-logs', title: 'Scheduling with cron and reading logs', minutes: 19, part: 'Part 3 · Automation',
      summary: 'Run jobs while you sleep, and make sure they leave a trail you can read in the morning.',
      blocks: [
        { t: 'h', text: 'cron: the clock that runs commands' },
        { t: 'p', text: '**cron** is a service that runs commands at set times. Each user has a table of jobs called a **crontab**. Ubuntu ships it ready to use. Some distributions, including Amazon Linux 2023, do not install it by default; there the package is `cronie`, or you use systemd timers.' },
        { t: 'diagram', kind: 'cells', title: 'The five time fields', caption: 'This one reads: 02:30, every Monday.', rows: [
          { label: 'Field', cells: ['minute', 'hour', 'day of month', 'month', 'day of week'] },
          { label: 'Range', cells: ['0-59', '0-23', '1-31', '1-12', '0-7'] },
          { label: 'Example', cells: ['30', '2', '*', '*', '1'], highlight: [0, 1, 4] },
        ] },
        { t: 'table', title: 'Schedules you can copy', head: ['Expression', 'Runs'], rows: [
          ['`*/5 * * * *`', 'Every 5 minutes'],
          ['`0 * * * *`', 'At the start of every hour'],
          ['`30 2 * * *`', 'Every day at 02:30'],
          ['`0 9 * * 1-5`', '09:00 on Monday to Friday'],
          ['`0 0 1 * *`', 'Midnight on the first of each month'],
          ['`@reboot`', 'Once after the machine starts'],
        ] },
        { t: 'code', lang: 'bash', title: 'Manage your jobs', code: `crontab -l
crontab -e
sudo crontab -u shopapp -l
timedatectl`,
          notes: [
            { line: 1, text: 'List your jobs.' },
            { line: 2, text: 'Edit them. Careful: crontab -r, one key away, deletes them all without asking.' },
            { line: 3, text: 'See another user\'s jobs.' },
            { line: 4, text: 'Which time zone is this machine in? cron follows it, and servers are often set to UTC, the world reference time.' },
          ] },
        { t: 'analogy', title: 'An alarm clock with no memory of you', text: 'cron is an alarm clock that wakes a stranger and hands them a note. The stranger does not know where you keep things, has not read your settings and starts in the hallway. So the note must say exactly where everything is and where to write down what happened.' },
        { t: 'h3', text: 'What cron does every minute' },
        { t: 'diagram', kind: 'flow', title: 'The cron loop', steps: [
          { label: 'minute ticks', sub: 'for example 02:30', tone: 'violet' },
          { label: 'read every crontab', sub: 'compare the five fields', tone: 'cyan' },
          { label: 'match?', sub: 'all fields must fit', tone: 'amber' },
          { label: 'start /bin/sh', sub: 'runs your command line', tone: 'green' },
          { label: 'collect output', sub: 'mail it, or drop it', tone: 'pink' },
        ] },
        { t: 'p', text: 'Note that the line is run by `/bin/sh`, not bash. A bash-only feature such as `[[` fails there unless it lives inside a script with its own bash shebang. One more rule catches people: if **both** day of month and day of week are restricted, the job runs when **either** matches. `0 0 1 * 1` means the 1st of the month and also every Monday.' },
        { t: 'code', lang: 'bash', title: 'Capture what cron really gives your job', code: '* * * * * env > /tmp/cron-env.txt 2>&1', output: `HOME=/home/asha
LOGNAME=asha
PATH=/usr/bin:/bin
SHELL=/bin/sh
PWD=/home/asha`, notes: [{ line: 1, text: 'A temporary crontab line. Wait a minute, read the file, then remove the line.' }] },
        { t: 'h', text: 'Why "it works by hand but not in cron"' },
        { t: 'p', text: 'cron runs your job with a very small **environment**, the set of named settings a program inherits. `PATH`, the list of places searched for programs, is short. Your login settings are not loaded and the working directory is your home.' },
        { t: 'code', lang: 'bash', title: 'A crontab that behaves', code: `PATH=/usr/local/bin:/usr/bin:/bin
MAILTO=""

# nightly backup at 02:30
30 2 * * * /usr/local/bin/backup.sh /srv/shop /var/backups/shop >> /var/log/shop/backup.log 2>&1

# cache cleanup, never two at once
*/15 * * * * flock -n /tmp/clean.lock /usr/local/bin/clean.sh -d 2
0 3 * * * tar -czf /var/backups/etc-$(date +\\%F).tar.gz /etc/shop`,
          notes: [
            { line: 1, text: 'Say where programs are instead of hoping.' },
            { line: 2, text: 'cron mails output by default. Empty turns that off, so you must log.' },
            { line: 5, text: 'Full paths everywhere, and both output streams appended to a log. Create /var/log/shop first and give the job\'s user write access.' },
            { line: 8, text: 'flock skips this run if the previous one is still going.' },
            { line: 9, text: 'In a crontab a bare % means newline, so write it as \\%.' },
          ] },
        { t: 'hand', text: 'A cron job with no log is a rumour. When someone asks whether last night\'s backup ran, you want a line with a time on it.' },
        { t: 'quiz', q: 'When does the schedule `0 */6 * * *` run?', options: ['Every 6 minutes', 'Once a day at 06:00', 'At minute 0 of every sixth hour: 00:00, 06:00, 12:00, 18:00', 'On the sixth day of each month'], answer: 2, why: 'The minute is fixed at 0 and the hour field steps through every sixth value.' },
        { t: 'h', text: 'systemd timers: the modern alternative' },
        { t: 'p', text: 'A **timer** is a systemd unit that starts a service on a schedule. It takes two small files, and in return you get logs in the journal, no overlapping runs and the option to catch up after downtime.' },
        { t: 'codetabs', tabs: [
          { label: 'backup.service', lang: 'ini', code: `[Unit]
Description=Nightly shop backup

[Service]
Type=oneshot
User=shopapp
ExecStart=/usr/local/bin/backup.sh /srv/shop /var/backups/shop` },
          { label: 'backup.timer', lang: 'ini', code: `[Unit]
Description=Run the backup every night

[Timer]
OnCalendar=*-*-* 02:30:00
Persistent=true

[Install]
WantedBy=timers.target` },
        ] },
        { t: 'p', text: 'Put both in `/etc/systemd/system/`, run `sudo systemctl daemon-reload`, then `sudo systemctl enable --now backup.timer`. `systemctl list-timers` shows when each runs next.' },
        { t: 'h3', text: 'How a timer fires' },
        { t: 'diagram', kind: 'seq', title: 'systemd timer to journal', actors: ['systemd', 'backup.timer', 'backup.service', 'journal'], messages: [
          { from: 0, to: 1, text: 'enable: start waiting' },
          { from: 1, to: 1, text: 'the clock reaches 02:30' },
          { from: 1, to: 2, text: 'start the service with the same name' },
          { from: 2, to: 3, text: 'everything it prints is stored' },
          { from: 2, to: 0, text: 'exit code 0 or failed', dashed: true },
        ] },
        { t: 'table', title: 'cron or systemd timer?', head: ['Question', 'cron', 'systemd timer'], rows: [
          ['Setup', 'One line', 'Two files'],
          ['Output', 'You redirect it yourself', 'Goes to the journal automatically'],
          ['Machine was off at the time', 'Run is skipped', '`Persistent=true` runs it at next boot'],
          ['Previous run still going', 'Starts another', 'Does not start a second copy'],
          ['See next run', 'Work it out', '`systemctl list-timers`'],
        ] },
        { t: 'h', text: 'Where logs live' },
        { t: 'table', title: 'The usual places', head: ['Source', 'Where', 'Notes'], rows: [
          ['Services', '`journalctl -u name`', 'The systemd journal'],
          ['General messages', '`/var/log/syslog` or the journal', 'Depends on the distribution'],
          ['Logins and sudo', '`/var/log/auth.log` (Debian family)', '`/var/log/secure` on RHEL family, or the journal'],
          ['Web server', '`/var/log/nginx/`', '`access.log` and `error.log`'],
          ['Kernel', '`journalctl -k` or `dmesg`', 'Disk errors, out of memory kills'],
        ] },
        { t: 'code', lang: 'bash', title: 'Ask the journal precise questions', code: `journalctl -u shop --since "1 hour ago"
journalctl -u shop --since "2026-12-07 02:00" --until "2026-12-07 03:00"
journalctl -p err -b
journalctl -k | grep -i "out of memory"
journalctl --disk-usage`,
          notes: [
            { line: 1, text: 'Relative times work.' },
            { line: 2, text: 'A window around an incident.' },
            { line: 3, text: '-p err shows errors and worse; -b limits to the current boot.' },
            { line: 4, text: 'When memory runs out, the kernel kills a process and says so here.' },
          ] },
        { t: 'h', text: 'Log rotation' },
        { t: 'p', text: 'Logs grow forever unless something trims them. **Log rotation** renames the current file, starts a new one, compresses old ones and deletes the oldest. The tool is `logrotate`, configured in `/etc/logrotate.d/`.' },
        { t: 'code', lang: 'text', title: '/etc/logrotate.d/shop', code: `/var/log/shop/*.log {
    daily
    rotate 14
    compress
    delaycompress
    missingok
    notifempty
    copytruncate
}`,
          notes: [
            { line: 3, text: 'Keep 14 old files, then delete.' },
            { line: 5, text: 'Leave the newest old file uncompressed for easy reading.' },
            { line: 8, text: 'Copy then empty the file, so a program that keeps it open carries on writing. A few lines can be lost in between.' },
          ] },
        { t: 'diagram', kind: 'flow', title: 'Life of a log file', direction: 'row', steps: [
          { label: 'app.log', sub: 'being written', tone: 'green' },
          { label: 'app.log.1', sub: 'yesterday', tone: 'amber' },
          { label: 'app.log.2.gz', sub: 'compressed', tone: 'gray' },
          { label: 'deleted', sub: 'after 14', tone: 'red' },
        ] },
        { t: 'hand', text: 'Test with logrotate -d on your config file. It explains what it would do and touches nothing.' },
        { t: 'quiz', q: 'A script runs fine in your terminal but cron reports "command not found" for one program it calls. What is the likeliest reason?', options: ['cron uses a much shorter PATH than your login shell', 'cron cannot run programs written by other people', 'The program only works during the day', 'cron removes the execute permission'], answer: 0, why: 'cron does not load your login settings. Use full paths or set PATH in the crontab.' },
        { t: 'h3', text: 'Walkthrough: "did the backup run last night?"' },
        { t: 'steps', items: [
          { title: 'Is it scheduled?', text: '`sudo crontab -u shopapp -l` shows the line `30 2 * * *`.' },
          { title: 'Did cron start it?', text: '`journalctl -u cron --since "02:29" --until "02:35"` shows a `CMD (...)` line at 02:30. On the RHEL family the unit is `crond`.' },
          { title: 'What did it say?', text: '`tail -n 5 /var/log/shop/backup.log` ends with `ERROR: no such directory: /srv/shop`.' },
          { title: 'Why?', text: 'A deploy moved the folder. The schedule was fine; the command was not.' },
          { title: 'Prevent it', text: 'Update the path and add a check that alerts when the newest backup is older than a day.' },
        ] },
        { t: 'code', lang: 'bash', title: 'A heartbeat in one line', code: '30 2 * * * /usr/local/bin/backup.sh /srv/shop /var/backups/shop >> /var/log/shop/backup.log 2>&1 && curl -fsS --max-time 10 https://monitor.example.com/ping/backup > /dev/null', notes: [
          { line: 1, text: '&& pings the monitor only when the backup succeeded. The address is a placeholder: use the one your monitoring service gives you. It alerts when no ping arrives.' },
        ] },
        { t: 'h', text: 'Knowing that a job failed' },
        { t: 'p', text: 'The worst scheduled job is the one that stopped working months ago without anyone noticing. A log helps only if somebody reads it. Have the job report success somewhere that complains when the report does not arrive: this is often called a **heartbeat** or dead man\'s switch. At the very least, check the age of the newest backup from a separate monitor, and practise restoring from it now and then. An untested backup is only a hope.' },
        { t: 'table', title: 'Scheduled job problems', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['Never runs', 'cron service stopped or not installed', '`systemctl status cron`'],
          ['Runs at the wrong hour', 'Server clock is UTC', '`timedatectl`, convert the time'],
          ['Works by hand only', 'Short PATH, other folder, other shell', 'Full paths; put logic in a script with a shebang'],
          ['Command is cut off', 'A bare `%`', 'Write `\\%`'],
          ['The last line is ignored', 'No newline at the end of a file in `/etc/cron.d`', 'Add one'],
          ['`/etc/cron.d` line does nothing', 'Those files need a user name after the five fields', '`30 2 * * * shopapp /usr/local/bin/job.sh`'],
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Write schedules for: every 10 minutes during office hours on weekdays, and 23:45 on Sundays. Correct answers are `*/10 9-17 * * 1-5` (which includes 17:50) and `45 23 * * 0`. Then add a one-minute test job that appends `date` to a file in your home folder, watch two lines appear, and remove it with `crontab -e`.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'A scheduled job did not run. How do you investigate?', a: 'Check the cron service is running, the entry is in the right user\'s crontab, the schedule and time zone, and cron\'s own messages in the journal or syslog. Then run the command with a minimal environment and read the job\'s log.' },
          { q: 'When would you choose a systemd timer over cron?', a: 'When you want logs in the journal, dependencies on other services, resource limits, no overlapping runs, or catching up a missed run with `Persistent=true`.' },
          { q: 'Why does a server need log rotation?', a: 'Without it log files grow until the disk is full, which can stop databases and applications from writing and take the service down.' },
        ] },
        { t: 'keypoints', items: [
          'Cron fields: minute, hour, day, month, weekday.',
          'Use full paths and redirect both streams to a log.',
          'Check the time zone before choosing a schedule.',
          'systemd timers add journal logs and catch-up runs.',
          'Rotate logs before they fill the disk.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 10
    {
      id: 'troubleshooting', title: 'Troubleshooting a sick server', minutes: 21, part: 'Part 4 · On the job',
      summary: 'A calm, repeatable method for "the site is down", with the commands for disk, memory, CPU and network.',
      blocks: [
        { t: 'h', text: 'Method beats memory' },
        { t: 'p', text: 'When something breaks, the urge is to restart things and hope. That often destroys the evidence. Work like a doctor: ask what the symptom is, what changed, gather facts, form one guess, test it, and only then act.' },
        { t: 'diagram', kind: 'flow', title: 'The loop', direction: 'col', steps: [
          { label: 'Define the symptom', sub: 'who is affected, since when', tone: 'gray' },
          { label: 'Ask what changed', sub: 'deploys, settings, traffic, expiry dates', tone: 'amber' },
          { label: 'Check resources and logs', sub: 'disk, memory, CPU, network', tone: 'amber' },
          { label: 'Test one idea', sub: 'change one thing', tone: 'amber' },
          { label: 'Confirm and write it down', sub: 'so it does not repeat', tone: 'green' },
        ] },
        { t: 'analogy', title: 'A doctor in an emergency room', text: 'A good doctor does not hand out medicine at the door. First vital signs, then "what changed?", then one test at a time. `uptime`, `df` and `free` are pulse, temperature and blood pressure.' },
        { t: 'diagram', kind: 'layers', title: 'Where a server can be sick', layers: [
          { label: 'Application', sub: 'crashes, bugs, bad settings: app logs', tone: 'violet' },
          { label: 'Services', sub: 'not running, wrong order: systemctl', tone: 'cyan' },
          { label: 'Resources', sub: 'CPU, memory, disk: uptime, free, df', tone: 'amber' },
          { label: 'Network', sub: 'names, ports, firewall: dig, ss, curl', tone: 'green' },
          { label: 'Kernel and hardware', sub: 'OOM kills, disk errors: journalctl -k', tone: 'gray' },
        ] },
        { t: 'code', lang: 'bash', title: 'Reading the sweep', code: `uptime
df -h /
free -h`, output: ` 09:14:02 up 41 days,  3:12,  1 user,  load average: 0.42, 0.61, 0.55
Filesystem      Size  Used Avail Use% Mounted on
/dev/root        39G   38G  210M 100% /
               total        used        free      shared  buff/cache   available
Mem:           3.8Gi       1.9Gi       180Mi        12Mi       1.7Gi       1.6Gi
Swap:             0B          0B          0B` },
        { t: 'table', title: 'What that output says', head: ['Reading', 'Verdict', 'Reason'], rows: [
          ['Load 0.42, 0.61, 0.55', 'Healthy', 'Well below the number of cores'],
          ['`/` at 100%', 'This is the problem', 'Programs cannot write'],
          ['`free` is only 180Mi', 'Fine', '`available` is 1.6Gi; the cache is given back when needed'],
        ] },
        { t: 'h', text: 'The first minute' },
        { t: 'code', lang: 'bash', title: 'A quick health sweep', code: `uptime
df -h
free -h
systemctl --failed
journalctl -p err --since "30 min ago"`,
          notes: [
            { line: 1, text: 'How long since boot, plus load averages for 1, 5 and 15 minutes.' },
            { line: 2, text: 'Space left on each filesystem. Look for 100 percent.' },
            { line: 3, text: 'Memory. Read the "available" column, not "free".' },
            { line: 4, text: 'Services that systemd marks as failed.' },
            { line: 5, text: 'Recent errors across the system.' },
          ] },
        { t: 'p', text: '**Load average** is roughly how many tasks are running or waiting. Compare it with the number of processor cores, shown by `nproc`. A load of 4 is comfortable on 8 cores and a queue on 1. Because Linux also counts tasks waiting on disk, a high load with an idle processor points to slow storage.' },
        { t: 'hand', text: 'Linux uses spare memory to cache files, so "free" looks tiny on a healthy box. Do not panic until "available" is low.' },
        { t: 'h', text: 'Disk full' },
        { t: 'p', text: 'A full disk produces strange errors: databases refuse writes, logins fail, services will not start.' },
        { t: 'code', lang: 'bash', title: 'Hunt the space', code: `df -h
sudo du -xh --max-depth=1 /var | sort -h
df -i
sudo lsof +L1`,
          notes: [
            { line: 2, text: 'du measures directories. -x stays on one filesystem; sort -h understands K, M and G. Dig into the biggest and repeat.' },
            { line: 3, text: 'Inodes: each file uses one record. Millions of tiny files can use them all while space remains.' },
            { line: 4, text: 'Files already deleted but still held open by a process. Their space is freed only when that process closes them. Install lsof if missing.' },
          ] },
        { t: 'quiz', q: 'You deleted a 20 GB log file, but `df` still shows the disk full. What is the most likely reason?', options: ['The disk needs to be formatted', 'df only updates once a day', 'The file moved to a recycle bin', 'A running process still has the deleted file open'], answer: 3, why: 'The space stays reserved until the last process holding the file closes it, usually by restarting or reloading the service.' },
        { t: 'h3', text: 'Walkthrough: clearing the full disk' },
        { t: 'steps', items: [
          { title: 'Confirm', text: '`df -h /` shows 100 percent.' },
          { title: 'Descend', text: '`sudo du -xh --max-depth=1 / | sort -h` shows `/var` at 31G. Repeat inside `/var`, then inside `/var/log`.' },
          { title: 'Find the file', text: '`/var/log/shop/app.log` is 29G. Nobody set up rotation.' },
          { title: 'Free space safely', text: '`sudo truncate -s 0 /var/log/shop/app.log` empties it without deleting it, so the running app keeps a valid file. Copy the tail elsewhere first if you need the evidence.' },
          { title: 'Prevent', text: 'Add a logrotate file and a disk alert at 80 percent.' },
        ] },
        { t: 'diagram', kind: 'flow', title: 'Why truncate and not rm', steps: [
          { label: 'app holds the file open', sub: '29 GB', tone: 'violet' },
          { label: 'rm', sub: 'name gone, space still used', tone: 'red' },
          { label: 'truncate', sub: 'same file, size 0, space back', tone: 'green' },
        ] },
        { t: 'h', text: 'Memory and CPU' },
        { t: 'table', title: 'Symptoms to causes', head: ['What you see', 'Command', 'Likely cause'], rows: [
          ['A process vanished with no error', '`journalctl -k | grep -i "killed process"`', 'The **OOM killer**: the kernel ends a process when memory runs out'],
          ['Everything is slow, disk busy', '`vmstat 1`', 'Swapping: memory pages pushed to disk'],
          ['One core pinned at 100 percent', '`top`, then press P', 'A busy loop or heavy job'],
          ['High load, low CPU use', '`vmstat 1`, high `wa`', 'Waiting on slow disk or network storage'],
          ['"Too many open files"', '`cat /proc/PID/limits`', 'A leak, or a limit set too low'],
        ] },
        { t: 'p', text: 'In `vmstat 1`, which prints a line every second, watch `si` and `so` (data swapped in and out) and `wa` (processor time spent waiting for input or output). Press `Ctrl + C` to stop.' },
        { t: 'h', text: 'The site returns an error' },
        { t: 'p', text: 'Many servers put a **reverse proxy**, a front program such as nginx, before the application. It receives visitors and passes requests along. Its status codes tell you which side failed.' },
        { t: 'diagram', kind: 'seq', title: 'Where a 502 comes from', actors: ['Browser', 'nginx', 'App on :3000'], messages: [
          { from: 0, to: 1, text: 'GET /orders' },
          { from: 1, to: 2, text: 'forward the request' },
          { from: 2, to: 1, text: 'no answer or connection refused', dashed: true },
          { from: 1, to: 0, text: '502 Bad Gateway', dashed: true },
        ] },
        { t: 'code', lang: 'bash', title: 'Narrow down a 502', code: `systemctl status shop
sudo ss -tlnp | grep 3000
curl -i http://127.0.0.1:3000/health
sudo tail -n 30 /var/log/nginx/error.log
sudo nginx -t`,
          notes: [
            { line: 1, text: 'Is the app running at all?' },
            { line: 2, text: 'Is it listening where the proxy expects?' },
            { line: 3, text: 'Talk to the app directly, skipping the proxy.' },
            { line: 4, text: 'The proxy writes why it could not reach the app.' },
            { line: 5, text: 'Check the proxy configuration before reloading it.' },
          ] },
        { t: 'table', title: 'Status codes as clues', head: ['Code', 'Think about'], rows: [
          ['403', 'File permissions or access rules'],
          ['404', 'Wrong path or missing file'],
          ['500', 'The app crashed while handling the request: read its logs'],
          ['502', 'The proxy could not get a good answer from the app'],
          ['503', 'Service unavailable: overloaded or in maintenance'],
          ['504', 'The app took too long to answer'],
        ] },
        { t: 'h3', text: '504, 502 or 500?' },
        { t: 'table', title: 'One test per suspect', head: ['Test', 'Result', 'Conclusion'], rows: [
          ['`curl -i http://127.0.0.1:3000/health`', 'Connection refused', 'The app is down or on another port'],
          ['The same', '200, but the site still 502s', 'The proxy points to the wrong place'],
          ['`curl -w "%{time_total}\\n" http://127.0.0.1:3000/orders`', 'Takes 75 seconds', '504: the app is slow, often a database query'],
          ['App log', 'Stack trace for each request', '500: a bug or missing setting'],
        ] },
        { t: 'h', text: 'Looking deeper' },
        { t: 'p', text: 'Sometimes logs are silent. `lsof -p PID` lists what a process has open. `strace -p PID` shows each request it makes to the kernel, which reveals a missing file or a hung connection. It slows the process down, so use it briefly. `last` shows recent logins, useful for asking who was here just before things broke.' },
        { t: 'hand', text: 'Write down every change you make during an incident, with the time. Half an hour later you will not remember, and your team will ask.' },
        { t: 'callout', kind: 'remember', title: 'Capture before you restart', text: 'A restart often hides the problem for a while and erases the clues. Save the status output and recent logs first. If users are suffering, restore service, but keep the evidence.' },
        { t: 'quiz', q: 'A server has 2 processor cores and a 15-minute load average of 12. What does that suggest?', options: ['The machine is mostly idle', 'Work is queuing: far more tasks want to run or are waiting on disk than the machine can handle', 'Twelve users are logged in', 'The disk is 12 percent full'], answer: 1, why: 'A sustained load well above the core count means tasks are waiting. Check CPU use and disk waiting next.' },
        { t: 'h', text: 'The quiet culprits' },
        { t: 'p', text: 'Some failures arrive on a calendar and not with a change. An expired HTTPS certificate breaks every visitor at once: `curl -vI https://yoursite` prints its expiry date. A wrong system clock makes valid certificates and login tokens look invalid, so check `timedatectl`. And a DNS record that was changed hours ago may still be remembered, or **cached**, by some visitors, which explains "it works for me but not for them".' },
        { t: 'callout', kind: 'mistake', title: 'Changing three things at once', text: 'If the site recovers, you do not know which change did it, and one of the other two may cause the next outage. Change one thing, test, and undo it if it made no difference.' },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'On any Linux machine you may use, collect a one-screen health report: cores (`nproc`), load (`uptime`), the fullest filesystem (`df -h`), available memory (`free -h`) and failed services. A correct report ends with one sentence such as "healthy: load 0.3 on 2 cores, disk 41 percent, 2.1 GiB available, no failed units". Writing that sentence is the skill.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'The server is slow. What do you check first?', a: '`uptime` against `nproc` for load, `top` for CPU and memory hogs, `free -h` for available memory, `df -h` for disk space, `vmstat 1` for swapping and disk waits, then recent errors and recent changes.' },
          { q: 'What is the OOM killer?', a: 'When the system cannot free enough memory, the kernel picks a process, usually a large one, and kills it to stay alive. The kernel log records it. Fix the leak, limit the process or add memory.' },
          { q: 'What is an inode?', a: 'A record holding a file\'s metadata: owner, permissions, times and where the data is. The name lives in the directory. A filesystem can run out of inodes before running out of space.' },
        ] },
        { t: 'keypoints', items: [
          'Define the symptom and ask what changed before touching anything.',
          'Sweep with `uptime`, `df -h`, `free -h`, `systemctl --failed`.',
          'Check inodes and deleted-but-open files when disk numbers are odd.',
          'A 502 means look behind the proxy.',
          'Keep evidence and a timeline.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 11
    {
      id: 'linux-interview', title: 'Linux and shell interview practice', minutes: 21, part: 'Part 4 · On the job',
      summary: 'How interviewers test Linux, with worked scenarios, one-liners and the traps that catch beginners.',
      blocks: [
        { t: 'h', text: 'What they are really testing' },
        { t: 'p', text: 'Few interviewers care whether you remember every option. They want to see that you can reason about a machine you cannot see. Say what you would check, which command shows it, and what each result would tell you.' },
        { t: 'diagram', kind: 'flow', title: 'A shape for every scenario answer', direction: 'row', steps: [
          { label: 'Clarify', sub: 'what exactly fails?', tone: 'gray' },
          { label: 'Hypothesis', sub: 'likely causes', tone: 'amber' },
          { label: 'Evidence', sub: 'command and what it shows', tone: 'amber' },
          { label: 'Fix and prevent', sub: 'alert, automate, document', tone: 'green' },
        ] },
        { t: 'hand', text: 'It is fine to say "I would check the manual for the exact flag." It is not fine to guess a destructive command with confidence.' },
        { t: 'analogy', title: 'Showing your working in a maths exam', text: 'An examiner gives marks for the method even when the last number is off. An interviewer does the same. A silent correct command earns less than "I suspect X, this command would show it, and if it does not I will look at Y".' },
        { t: 'table', title: 'Areas and the question behind them', head: ['Area', 'Typical question', 'What they want to hear'], rows: [
          ['Files and text', '"Find errors in a large log"', 'Pipelines, not opening it in an editor'],
          ['Permissions', '"Why is this denied?"', 'Owner, group, others, and every folder on the path'],
          ['Processes', '"How do you stop it?"', 'SIGTERM before SIGKILL, and why'],
          ['Networking', '"It will not connect"', 'Layered checks, refused versus timeout'],
          ['Scripting', '"Automate this"', 'Quoting, exit codes, safety options'],
        ] },
        { t: 'h', text: 'Scenario 1: users cannot reach the app' },
        { t: 'steps', items: [
          { title: 'Clarify', text: 'Everyone or some users? An error code, a timeout or a name error?' },
          { title: 'Outside in', text: '`dig` the name, then `curl -v` the address and read where it stops.' },
          { title: 'On the server', text: '`systemctl status`, `ss -tlnp`, firewall rules, then the proxy and app logs.' },
          { title: 'Resources', text: '`df -h` and `free -h`, because a full disk or a memory kill often hides underneath.' },
          { title: 'Close the loop', text: 'Fix, confirm from outside, and add an alert so a machine tells you next time.' },
        ] },
        { t: 'h', text: 'Scenario 2: write it on the whiteboard' },
        { t: 'p', text: 'A very common task: "Alert if any filesystem is more than 80 percent full." Talk while you write.' },
        { t: 'code', lang: 'bash', title: 'disk-check.sh', code: `#!/usr/bin/env bash
set -euo pipefail

LIMIT="\${LIMIT:-80}"
status=0

while read -r used mount; do
  used="\${used%\\%}"
  if (( used > LIMIT )); then
    echo "WARNING: $mount is \${used}% full" >&2
    status=1
  fi
done < <(df -P | awk 'NR > 1 {print $5, $6}')

exit "$status"`,
          notes: [
            { line: 4, text: 'Make the threshold adjustable and say why.' },
            { line: 7, text: 'Read two values per line.' },
            { line: 8, text: 'Strip the trailing percent sign.' },
            { line: 9, text: '(( )) compares numbers.' },
            { line: 13, text: 'df -P gives one stable line per filesystem; awk skips the header. < <( ) feeds the output into the loop without a subshell, so status survives.' },
            { line: 15, text: 'A non-zero exit lets a scheduler or monitor notice.' },
          ] },
        { t: 'callout', kind: 'interview', title: 'The follow-up you should expect', text: '"Why not pipe df into while?" In bash each part of a pipeline runs in a **subshell**, a child copy of the shell. Variables changed there, such as `status`, are lost when it ends.' },
        { t: 'quiz', q: 'In bash, `count=0; cat list.txt | while read -r l; do count=$((count+1)); done; echo "$count"` prints 0 for a file with 5 lines. Why?', options: ['read cannot count lines', 'cat removes the newlines', 'count must be declared as a number first', 'The loop runs in a subshell, so its changes to count are lost'], answer: 3, why: 'The right side of a pipe runs in a child process. Redirect the file into the loop instead: done < list.txt.' },
        { t: 'h3', text: 'Dry run of the disk check' },
        { t: 'p', text: 'Say `df -P` reports two filesystems, `/` at 63 percent and `/data` at 91 percent. Walk the interviewer through it.' },
        { t: 'table', title: 'Trace with LIMIT=80', head: ['Pass', 'Line read', 'used after stripping %', 'used > 80?', 'status'], rows: [['1', '`63% /`', '63', 'No', '0'], ['2', '`91% /data`', '91', 'Yes, print a warning', '1'], ['End', 'No more lines', '-', '-', '`exit 1`']] },
        { t: 'h', text: 'One-liners worth practising' },
        { t: 'table', title: 'Question to command', head: ['Task', 'Command'], rows: [
          ['10 largest files under /var', '`sudo find /var -type f -printf "%s %p\\n" | sort -nr | head`'],
          ['Most frequent status codes in a web log', '`awk \'{print $9}\' access.log | sort | uniq -c | sort -nr`'],
          ['Replace a word in all config files, keeping backups', '`sed -i.bak \'s/old/new/g\' *.conf`'],
          ['Processes using the most memory', '`ps aux --sort=-%mem | head`'],
          ['Files changed in the last 10 minutes', '`find /etc -type f -mmin -10`'],
          ['Failed SSH logins', '`journalctl -u ssh | grep "Failed password"`'],
        ] },
        { t: 'h3', text: 'xargs: turn output into arguments' },
        { t: 'p', text: 'A pipe feeds a program its **input**. Many commands, such as `rm` and `chmod`, want **arguments** instead. `xargs` reads lines or words from input and puts them on a command line. File names with spaces would be split, so pair `find -print0` with `xargs -0`, which separate names by an invisible zero byte.' },
        { t: 'code', lang: 'bash', title: 'Delete old temporary files, safely', code: `find . -name "*.tmp" -mtime +7 -print0 | xargs -0 ls -l
find . -name "*.tmp" -mtime +7 -print0 | xargs -0 rm -f`, notes: [
          { line: 1, text: 'First list what would be affected.' },
          { line: 2, text: 'The same search, now deleting. find has -delete too; xargs works with any command.' },
        ] },
        { t: 'h', text: 'Concept questions with a twist' },
        { t: 'p', text: 'Links come up often. A **hard link** is a second name for the same file data. A **symbolic link** is a small file that stores a path to another name.' },
        { t: 'code', lang: 'bash', title: 'See the difference', code: `echo "v1" > config.txt
ln config.txt hard.txt
ln -s config.txt soft.txt
ls -li
rm config.txt
cat hard.txt
cat soft.txt`,
          notes: [
            { line: 2, text: 'A hard link: same inode number, same data.' },
            { line: 3, text: 'A symbolic link pointing at the name config.txt.' },
            { line: 4, text: '-i shows inode numbers, so you can see the match.' },
            { line: 6, text: 'Still prints v1. The data lives while any hard link remains.' },
            { line: 7, text: 'Fails: the name it points to is gone. This is a dangling link.' },
          ] },
        { t: 'diagram', kind: 'graph', title: 'Names and data', nodes: [
          { id: 'a', label: 'config.txt', x: 15, y: 20, tone: 'amber' },
          { id: 'b', label: 'hard.txt', x: 15, y: 80, tone: 'amber' },
          { id: 's', label: 'soft.txt', x: 50, y: 5, tone: 'gray' },
          { id: 'i', label: 'inode and data', x: 80, y: 50, tone: 'green' },
        ], edges: [
          { from: 'a', to: 'i', directed: true },
          { from: 'b', to: 'i', directed: true },
          { from: 's', to: 'a', label: 'path', directed: true },
        ] },
        { t: 'hand', text: 'Practise on a throwaway virtual machine, which is a pretend computer inside your computer. Break it, fix it, delete it. That is where confidence comes from.' },
        { t: 'quiz', q: 'You delete the original file that both a hard link and a symbolic link referred to. Which still gives you the data?', options: ['The symbolic link only', 'Both of them', 'The hard link only', 'Neither of them'], answer: 2, why: 'A hard link is another name for the same data. A symbolic link only stored the old path.' },
        { t: 'h3', text: 'Scenario 3: a process keeps dying' },
        { t: 'diagram', kind: 'flow', title: 'Narrow it down', caption: 'Each answer picks the next command.', steps: [
          { label: 'dies every few hours', sub: 'no crash message', tone: 'violet' },
          { label: 'journalctl -k', sub: '"Killed process"?', tone: 'cyan' },
          { label: 'yes: out of memory', sub: 'find the growth with ps over time', tone: 'amber' },
          { label: 'no: journalctl -u', sub: 'read the exit status and last lines', tone: 'green' },
        ] },
        { t: 'p', text: 'A strong close: "If it is a memory leak I would restart it on a limit with `MemoryMax=` to protect the machine, and still fix the leak, because the limit only contains the damage."' },
        { t: 'h', text: 'Boot, in four sentences' },
        { t: 'p', text: 'Firmware built into the machine starts and finds a **boot loader**, usually GRUB. The boot loader loads the Linux kernel into memory. The kernel detects hardware, mounts the root filesystem and starts the first process, systemd. systemd then starts services in dependency order until the machine reaches its target state, where you can log in.' },
        { t: 'callout', kind: 'tip', title: 'A study plan that works', text: 'For one week, do everything you can from the terminal. Write three scripts you would really use: a backup, a health check and a log summary. Then explain each line aloud, as you would to an interviewer.' },
        { t: 'table', title: 'Quick contrasts to have ready', head: ['Pair', 'One-line difference'], rows: [
          ['Process and thread', 'Processes have separate memory; threads of one process share it'],
          ['`>` and `>>`', 'Replace; append'],
          ['Hard and symbolic link', 'Second name for the data; pointer to a name'],
          ['`su` and `sudo`', 'Become another user; run one command as that user'],
          ['`apt update` and `apt upgrade`', 'Refresh the list; install newer versions'],
          ['`.` and `source`', 'The same thing: run a file in the current shell'],
        ] },
        { t: 'callout', kind: 'mistake', title: 'Jumping to a restart or chmod 777', text: 'Both answers end the interview badly. One destroys evidence, the other opens a hole. Name what you would look at first.' },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Set a timer for three minutes and answer aloud: "A script works for me but fails under cron." A good answer names the short PATH, the different working directory and shell, permissions of the job user, and says you would redirect both streams to a log and read it.' },
        { t: 'qa', title: 'Rapid fire', items: [
          { q: 'What happens between typing `ls` and seeing output?', a: 'The shell parses the line and expands patterns and variables, finds `ls` using PATH (or an alias or built-in), creates a child process, which replaces itself with the ls program. ls asks the kernel for the directory entries, writes to standard output, and exits with a code that the shell records.' },
          { q: 'What is the difference between `kill`, `pkill` and `killall`?', a: '`kill` signals a PID. `pkill` signals processes matching a pattern. `killall` signals processes with an exact name on Linux.' },
          { q: 'What does `chmod 4755` set?', a: 'The setuid bit plus rwx for the owner and r-x for group and others. The program runs with the owner\'s identity.' },
          { q: 'How do you make a variable available to child processes?', a: 'Export it: `export PORT=3000`. Without export it exists only in the current shell.' },
          { q: 'How do you find your way on a server you have never seen?', a: 'Check `/etc/os-release`, `uptime`, `df -h`, `ss -tlnp`, `systemctl list-units --type=service --state=running`, scheduled jobs, and any documentation. Look before changing anything.' },
        ] },
        { t: 'keypoints', items: [
          'Explain your reasoning, not just commands.',
          'Work outside in: name, network, service, logs, resources.',
          'Practise small scripts until quoting and exit codes are automatic.',
          'Know hard versus symbolic links, signals, permissions and streams.',
          'Next steps: containers, a cloud provider, and automation tools.',
        ] },
      ],
    },
  ],
};
