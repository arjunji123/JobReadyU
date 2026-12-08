export default {
  id: 'git-github', title: 'Git & GitHub', icon: 'git', color: '#4ade80', desc: 'Version control, branching, pull requests and team workflow.', level: 'Beginner',
  lectures: [
    // ───────────────────────────────────────── 1
    {
      id: 'terminal-basics', title: 'Before Git: your first steps in the terminal', minutes: 14, part: 'Part 1 · Start here',
      summary: 'Never typed a command? Start here. Open a terminal, move between folders, create files and stop being nervous about the black window.',
      blocks: [
        { t: 'h', text: 'What is a terminal?' },
        { t: 'p', text: 'Normally you control your computer by clicking. A **terminal** is a window where you control it by **typing commands** instead. You type one line, press **Enter**, the computer does it and prints a reply. Git is mostly used this way, so ten quiet minutes here will make every later lecture easier.' },
        { t: 'table', title: 'Four words you will see everywhere', head: ['Word', 'Plain meaning'], rows: [
          ['**Terminal**', 'The window you type into'],
          ['**Shell**', 'The program inside the window that reads your line and runs it (`bash` and `zsh` are common ones)'],
          ['**Command**', 'One instruction, such as `pwd`'],
          ['**Directory**', 'Another word for a folder'],
        ] },
        { t: 'analogy', title: 'In real life', text: 'Clicking is pointing at items on a menu card. The terminal is telling the waiter exactly what you want in words. It feels slower on day one, and much faster once you know a dozen phrases.' },
        { t: 'h', text: 'Open your terminal' },
        { t: 'table', title: 'Where to find it', head: ['Computer', 'What to open', 'How'], rows: [
          ['macOS', 'Terminal', 'Press Cmd + Space, type "Terminal", press Enter'],
          ['Windows', '**Git Bash**', 'Install Git for Windows first (steps below), then open "Git Bash" from the Start menu'],
          ['Linux (Ubuntu)', 'Terminal', 'Press Ctrl + Alt + T'],
        ] },
        { t: 'p', text: 'Windows has its own terminals (PowerShell and Command Prompt), but some commands differ there. **Git Bash** understands the same commands as macOS and Linux, so every example in this course will work for you.' },
        { t: 'steps', items: [
          { title: 'Windows only: download', text: 'Go to `git-scm.com`, choose the Windows download and run the installer. This installs **Git** and **Git Bash** together.' },
          { title: 'Accept the defaults', text: 'The installer asks many questions. The suggested answers are fine for learning.' },
          { title: 'Open Git Bash', text: 'Find it in the Start menu. A window with a blinking cursor means you are ready.' },
        ] },
        { t: 'h', text: 'Reading the screen' },
        { t: 'code', lang: 'bash', title: 'A prompt, a command and a reply', code: `asha@laptop ~ $ pwd
/Users/asha`,
          notes: [
            { line: 1, text: 'Everything up to $ (or %) is the PROMPT: the shell saying "your turn". You type only what comes after it.' },
            { line: 2, text: 'The reply: your home folder. Git Bash shows it as /c/Users/asha, Linux as /home/asha.' },
          ] },
        { t: 'p', text: 'From now on, code boxes show only the commands, without the prompt. Replies appear in a separate output area. Anything after a `#` on a line is a **comment**: a note for humans that the shell ignores.' },
        { t: 'diagram', kind: 'cells', title: 'Anatomy of a command', caption: 'Pieces are separated by spaces. Quotes keep several words together as one piece.',
          rows: [
            { label: 'You type', cells: ['git', 'commit', '-m', '"Add menu"'] },
            { label: 'It is', cells: ['program', 'action', 'option', 'value'] },
          ] },
        { t: 'p', text: 'An **option** (also called a flag) changes how a command behaves. Short options have one dash (`-m`), long ones have two (`--help`). Do not worry about what `git commit` does yet. Only notice the shape.' },
        { t: 'hand', text: 'Read a command like a sentence: the **command** is the verb ("list"), **options** are how to do it ("including hidden things") and **arguments** are what to do it to ("this folder"). Spaces separate the words, so a file name containing a space needs quotes around it.' },
        { t: 'h', text: 'Where am I? Moving around' },
        { t: 'p', text: 'A terminal is always "standing" inside one folder, called the **current directory**. Commands act on that folder, so check where you are before doing anything important.' },
        { t: 'code', lang: 'bash', title: 'Look around and move', code: `pwd
ls
ls -a
cd Desktop
cd ..
cd ~`,
          notes: [
            { line: 1, text: 'Print Working Directory: shows the folder you are in.' },
            { line: 2, text: 'List the files and folders here.' },
            { line: 3, text: '-a shows hidden items too. Names starting with a dot are hidden.' },
            { line: 4, text: 'Change Directory: step into the Desktop folder.' },
            { line: 5, text: 'Two dots mean "the folder above this one".' },
            { line: 6, text: 'The ~ sign is your home folder. A fast way back.' },
          ] },
        { t: 'diagram', kind: 'tree', title: 'A folder tree', caption: 'If you are in projects, then "cd todo-app" goes down and "cd .." goes up to asha.',
          root: { label: 'asha', sub: '~ (home)', children: [
            { label: 'Desktop' },
            { label: 'projects', tone: 'violet', children: [
              { label: 'todo-app', children: [{ label: 'app.js' }] },
            ] },
          ] } },
        { t: 'table', title: 'Writing paths', head: ['You write', 'It means', 'Example'], rows: [
          ['`~`', 'Your home folder', '`cd ~/projects`'],
          ['`.`', 'The current folder', '`ls .`'],
          ['`..`', 'One folder up', '`cd ../..` goes up two'],
          ['`name/inner`', 'A path from where you are (relative)', '`cd projects/todo-app`'],
          ['`/...`', 'A full path from the very top (absolute)', '`cd /Users/asha/projects`'],
        ] },
        { t: 'h', text: 'Creating, reading and removing files' },
        { t: 'code', lang: 'bash', title: 'Your first little project folder', code: `mkdir practice
cd practice
echo "Buy milk" > list.txt
echo "Call Ravi" >> list.txt
cat list.txt
mv list.txt todo.txt
rm todo.txt`,
          notes: [
            { line: 1, text: 'Make Directory: creates a new folder.' },
            { line: 3, text: 'echo prints text. The > sends it into a file, REPLACING anything already there.' },
            { line: 4, text: 'Two arrows >> ADD to the end of the file.' },
            { line: 5, text: 'Show the contents of the file.' },
            { line: 6, text: 'Move or rename.' },
            { line: 7, text: 'Remove. There is no recycle bin here.' },
          ],
          output: `Buy milk
Call Ravi` },
        { t: 'hand', text: '`>` and `>>` look alike and behave very differently. One arrow means "wipe the page and write this". Two arrows mean "add this at the bottom". Neither asks before doing it.' },
        { t: 'callout', kind: 'warn', title: 'Be careful with rm', text: '`rm` deletes immediately, with no undo. `rm -r folder` deletes a folder and everything inside. Never run an `rm -rf` command you found online unless you understand every part of it.' },
        { t: 'h', text: 'Copying, and trying things safely' },
        { t: 'p', text: 'Two more commands complete the set. `cp` makes a copy, and `mv` (which you saw renaming a file) can also move a file into a folder.' },
        { t: 'code', lang: 'bash', title: 'Copy and move', code: `mkdir practice
cd practice
echo "Buy milk" > list.txt
cp list.txt backup.txt
mkdir archive
mv backup.txt archive/
ls
ls archive`, notes: [
          { line: 1, text: 'If you already made this folder above, skip this line.' },
          { line: 4, text: 'First the file to copy, then the name of the copy. An existing file with that name is replaced without asking.' },
          { line: 6, text: 'The slash at the end says "into this folder".' },
        ], output: `archive
list.txt
backup.txt` },
        { t: 'table', title: 'What each file command does', head: ['Command', 'Meaning', 'Can it destroy something?'], rows: [
          ['`mkdir name`', 'Make a folder', 'No'],
          ['`cp a b`', 'Copy file `a` to `b`', 'Yes, if `b` already exists'],
          ['`cp -r dir copy`', 'Copy a folder and its contents', 'Can overwrite files inside'],
          ['`mv a b`', 'Move or rename', 'Yes, if `b` already exists'],
          ['`rm file`', 'Delete a file', 'Yes, no undo'],
        ] },
        { t: 'diagram', kind: 'flow', title: 'What the shell does with one line you type', direction: 'col', steps: [{ label: 'You press Enter on: cp list.txt backup.txt', sub: 'cyan' }, { label: 'Shell splits it at the spaces', sub: 'three words', tone: 'violet' }, { label: 'First word: find a program called cp', sub: 'amber' }, { label: 'Run it, handing over the other two words', sub: 'violet' }, { label: 'Program prints a reply, or nothing', sub: 'green' }, { label: 'Prompt returns', sub: 'gray' }] },
        { t: 'p', text: 'This explains the common errors. If the first word is not a program the shell can find, you get `command not found`. If the program runs but cannot find a file you named, **the program** complains with `No such file or directory`.' },
        { t: 'h', text: 'A code editor' },
        { t: 'p', text: 'You will edit real files in a **code editor**. Install **Visual Studio Code** (free, from `code.visualstudio.com`). Then `code .` opens the current folder in it. On macOS, if the terminal says `command not found: code`, open VS Code, press Cmd + Shift + P and run **Shell Command: Install \'code\' command in PATH**.' },
        { t: 'h', text: 'Walkthrough: where am I after each line?' },
        { t: 'table', title: 'Follow the current directory (you start at home, `/Users/asha`)', head: ['Command', 'Current directory afterwards', 'Why'], rows: [
          ['`cd projects`', '`/Users/asha/projects`', 'stepped down'],
          ['`mkdir todo-app`', '`/Users/asha/projects`', 'making a folder does not enter it'],
          ['`cd todo-app`', '`/Users/asha/projects/todo-app`', 'stepped down'],
          ['`cd ../..`', '`/Users/asha`', 'up two levels'],
          ['`cd projects/todo-app`', '`/Users/asha/projects/todo-app`', 'two steps down at once'],
          ['`cd`', '`/Users/asha`', '`cd` with nothing after it goes home'],
          ['`cd -`', '`/Users/asha/projects/todo-app`', 'back to the previous folder (bash also prints its name)'],
        ] },
        { t: 'h', text: 'Keys that save you' },
        { t: 'table', title: 'Survival kit', head: ['Key or command', 'What it does'], rows: [
          ['Up arrow', 'Brings back your previous command'],
          ['Tab', 'Completes a half-typed file or folder name'],
          ['Ctrl + C', 'Stops a running command, or clears a half-typed line'],
          ['`q`', 'Leaves a full-screen text viewer (you will meet one with `git log`)'],
          ['`clear`', 'Wipes the screen (your files are untouched)'],
          ['`a && b`', 'Runs `b` only if `a` succeeded'],
        ] },
        { t: 'callout', kind: 'mistake', title: 'The three usual errors', text: '`command not found`: a spelling mistake, or the program is not installed. `No such file or directory`: you are in a different folder than you think, so run `pwd` and `ls`. A name with spaces needs quotes: `cd "My Projects"`. Capital letters can matter too.' },
        { t: 'hand', text: 'No message after a command usually means it worked. The terminal is quiet when it is happy.' },
        { t: 'quiz', q: 'You are in ~/projects/todo-app and run cd .. Where are you now?', options: ['~/projects', 'Your home folder', '~/projects/todo-app', 'The top of the disk'], answer: 0, why: 'Two dots mean one folder up from the current one.' },
        { t: 'quiz', q: 'list.txt contains two lines. What does echo "Eggs" > list.txt do?', options: ['Adds Eggs as a third line', 'Replaces the whole file with Eggs', 'Prints Eggs only on screen', 'Shows an error'], answer: 1, why: 'A single > overwrites the file. Use >> to add to the end.' },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Inside your home folder, make `git-practice`, go into it, create `notes.txt` with two lines using `echo`, copy it to `notes-copy.txt`, and rename the copy to `old.txt`. A correct result: `ls` prints `notes.txt` and `old.txt`, and `cat old.txt` shows your two lines.' },
        { t: 'qa', title: 'Check yourself', items: [
          { q: 'How do you find out which folder you are in?', a: 'Run `pwd`. Then `ls` shows what is inside it.' },
          { q: 'What is the difference between a relative and an absolute path?', a: 'A relative path starts from the current folder (`projects/todo-app`). An absolute path starts from the top of the disk (`/Users/asha/projects/todo-app`) and works from anywhere.' },
        ] },
        { t: 'keypoints', items: [
          'A terminal runs typed commands; on Windows use Git Bash for this course.',
          '`pwd` shows where you are, `ls` lists, `cd` moves.',
          '`mkdir` makes folders; `echo` with `>` or `>>` writes files; `cat` reads them.',
          '`rm` has no undo.',
          'Up arrow, Tab, Ctrl + C and `q` are your survival keys.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 2
    {
      id: 'install-first-repo', title: 'Install Git and make your first repository', minutes: 17, part: 'Part 1 · Start here',
      summary: 'Why version control exists, installing Git, telling it who you are, and saving your very first commits.',
      blocks: [
        { t: 'h', text: 'Why version control exists' },
        { t: 'p', text: 'Every one of us has done it: `project_final.zip`, `project_final_v2.zip`, `project_final_v2_REAL.zip`. It works until two people edit the same file, or until you break something and cannot remember what the working version looked like.' },
        { t: 'p', text: 'A **version control system (VCS)** solves three problems at once. It keeps the **history** of every change (who, when, why). It lets many people **collaborate** on the same code without overwriting each other. And it gives you a **safety net**: you can go back. **Git** is by far the most widely used one.' },
        { t: 'table', title: 'Two words to learn first', head: ['Word', 'Plain meaning'], rows: [
          ['**Repository** (repo)', 'A project folder whose history Git is recording'],
          ['**Commit**', 'One saved checkpoint of the project, with your name, the time and a short message'],
        ] },
        { t: 'analogy', title: 'In real life', text: 'Think of save points in a video game. You play, reach a good moment and save. If things go badly later, you can look back at, or return to, any earlier save. A commit is a save point with a label you write yourself.' },
        { t: 'callout', kind: 'info', title: 'Git is not GitHub', text: "**Git** is the program on your computer (created by Linus Torvalds in 2005 for the Linux kernel). **GitHub** is a website that stores copies of Git repositories online so you can share them. GitLab and Bitbucket are similar websites. You can use Git with no account and no internet, which is exactly what we do until the GitHub lecture." },
        { t: 'h', text: 'Install Git' },
        { t: 'table', title: 'One line per system', head: ['System', 'How to install'], rows: [
          ['Windows', 'Done already if you installed Git for Windows in the previous lecture'],
          ['macOS', 'Run `xcode-select --install`, or `brew install git` if you use Homebrew'],
          ['Ubuntu / Debian', 'Run `sudo apt update`, then `sudo apt install git` (`sudo` means "run as administrator" and asks for your password)'],
        ] },
        { t: 'code', lang: 'bash', title: 'Check that it worked', code: `git --version`,
          notes: [{ line: 1, text: 'Any recent 2.x number is fine. "command not found" means the install did not finish.' }],
          output: `git version 2.56.1` },
        { t: 'h', text: 'Tell Git who you are' },
        { t: 'p', text: 'Every commit is stamped with a name and an email. Set them once per computer. `git config` reads and writes Git settings, and `--global` means "for all my projects on this computer".' },
        { t: 'code', lang: 'bash', title: 'One-time setup', code: `git config --global user.name "Asha Rao"
git config --global user.email "asha@example.com"
git config --global init.defaultBranch main
git config --global core.editor "code --wait"
git config --global --list`,
          notes: [
            { line: 1, text: 'Use your real name. It appears in the history.' },
            { line: 2, text: 'Use an email linked to your GitHub account (if you have or plan one).' },
            { line: 3, text: 'A branch is a named line of history (explained later). This names the first one main, which GitHub also uses.' },
            { line: 4, text: 'The editor Git opens when it needs a message. --wait makes Git pause until you close the file.' },
            { line: 5, text: 'Shows your settings so you can check for typos.' },
          ],
          output: `user.name=Asha Rao
user.email=asha@example.com
init.defaultbranch=main
core.editor=code --wait` },
        { t: 'callout', kind: 'tip', title: 'Keeping your email private', text: 'Emails in commits are visible to anyone who can see the repository. GitHub offers a private `...@users.noreply.github.com` address under **Settings > Emails**. Use that as `user.email` if you prefer.' },
        { t: 'h', text: 'Your first repository' },
        { t: 'p', text: 'Saving in Git takes two moves. First `git add` picks which changes go into the next checkpoint (this is called **staging**). Then `git commit` saves them.' },
        { t: 'diagram', kind: 'flow', title: 'The loop you will repeat forever', direction: 'row',
          steps: [
            { label: 'Edit', sub: 'change files', tone: 'amber' },
            { label: 'git add', sub: 'choose changes', tone: 'cyan' },
            { label: 'git commit', sub: 'save checkpoint', tone: 'violet' },
          ] },
        { t: 'hand', text: '`git add` is putting items in a box, `git commit` is sealing the box and writing a label on it. Only what is in the box gets saved. If you edit a file again after adding it, that newer edit is still outside the box until you add it again.' },
        { t: 'code', lang: 'bash', title: 'Create a repo and commit once', code: `mkdir my-first-repo
cd my-first-repo
git init
echo "My name is Asha" > about.txt
git status
git add about.txt
git commit -m "Add about file"`,
          notes: [
            { line: 3, text: 'Turns this folder into a repository by creating a hidden .git folder inside it.' },
            { line: 5, text: 'Your best friend. It tells you what Git sees right now.' },
            { line: 6, text: 'Stage the file: "include this in the next commit".' },
            { line: 7, text: 'Save the checkpoint. -m supplies the message.' },
          ],
          output: `Initialized empty Git repository in /Users/asha/my-first-repo/.git/
On branch main

No commits yet

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	about.txt

nothing added to commit but untracked files present (use "git add" to track)
[main (root-commit) 3261574] Add about file
 1 file changed, 1 insertion(+)
 create mode 100644 about.txt` },
        { t: 'table', title: 'Reading that reply', head: ['Text', 'Meaning'], rows: [
          ['`Untracked files`', 'Git can see the file but is not recording it yet'],
          ['`root-commit`', 'The very first commit of this repository'],
          ['`3261574`', 'The ID of this commit. Yours will differ'],
          ['`1 insertion(+)`', 'One line was added'],
          ['`mode 100644`', 'Git\'s code for "an ordinary file". Safe to ignore'],
        ] },
        { t: 'h', text: 'Change something and commit again' },
        { t: 'code', lang: 'bash', title: 'Second commit', code: `echo "I am learning Git" >> about.txt
git diff
git add about.txt
git commit -m "Add learning note"
git log --oneline`,
          notes: [
            { line: 2, text: 'Shows what changed but is not staged. Lines starting with + are new.' },
            { line: 5, text: 'The history, newest first, one commit per line.' },
          ],
          output: `diff --git a/about.txt b/about.txt
index aef4181..f4cf1c3 100644
--- a/about.txt
+++ b/about.txt
@@ -1 +1,2 @@
 My name is Asha
+I am learning Git
[main 269463b] Add learning note
 1 file changed, 1 insertion(+)
269463b Add learning note
3261574 Add about file` },
        { t: 'quiz', q: 'You run `git add about.txt`, then edit the file again, then `git commit`. What is saved?', options: ['The newest version with both edits', 'The version from the moment you ran `git add`', 'Nothing, the commit fails', 'An empty file'], answer: 1, why: 'Staging takes a copy of the content as it is at that moment. Later edits need another git add.' },
        { t: 'hand', text: 'Run git status between every step while you are learning. It even suggests the next command.' },
        { t: 'h', text: 'What is on disk now' },
        { t: 'p', text: 'Your repository is an ordinary folder with one extra, hidden folder inside. You edit the ordinary files. Git keeps the history in `.git`.' },
        { t: 'diagram', kind: 'tree', title: 'The repository after two commits', root: { label: 'my-first-repo', sub: 'your project folder', children: [{ label: '.git', sub: 'hidden: the whole history lives here', children: [{ label: 'HEAD', sub: 'which branch you are on' }, { label: 'config', sub: 'settings for this repo only' }, { label: 'objects', sub: 'the saved file versions and commits' }] }, { label: 'about.txt', sub: 'the file you edit' }] } },
        { t: 'h', text: 'Walkthrough: one file through two commits' },
        { t: 'table', title: 'What each place holds, step by step', head: ['Step', 'Your folder', 'Staged for next commit', 'History'], rows: [
          ['After `echo` (first line)', '1 line', 'nothing', 'empty'],
          ['After `git add`', '1 line', '1 line version', 'empty'],
          ['After first `git commit`', '1 line', 'same as last commit', 'commit 1'],
          ['After the second `echo`', '2 lines', 'still the 1 line version', 'commit 1'],
          ['After `git add`', '2 lines', '2 line version', 'commit 1'],
          ['After second `git commit`', '2 lines', 'same as last commit', 'commit 1, commit 2'],
        ] },
        { t: 'p', text: '"Staged" is a real saved copy of the file as it was at the moment you ran `git add`, not a reminder to include whatever the file says later. That single fact answers most "why is my change not in the commit?" questions.' },
        { t: 'diagram', kind: 'seq', title: 'Who does what in your first commit', actors: ['You', 'Working folder', 'Staging area', 'History'], messages: [
          { from: 0, to: 1, text: 'echo writes about.txt' },
          { from: 1, to: 2, text: 'git add copies it' },
          { from: 2, to: 3, text: 'git commit records it with name, time and message' },
          { from: 3, to: 0, text: 'prints the new commit ID', dashed: true },
        ] },
        { t: 'h', text: 'When something odd happens' },
        { t: 'table', title: 'Beginner traps', head: ['You see', 'What it means', 'Do this'], rows: [
          ['`not a git repository`', 'You are outside the repo folder', '`cd` into it (check with `pwd`)'],
          ['A full screen ending with `:` or `(END)`', 'Git is showing long output in a viewer', 'Arrow keys to scroll, `q` to quit'],
          ['A strange editor with `~` lines (Vim)', 'Git wants a message and no other editor is set', 'Press Esc, type `:wq`, press Enter (`:q!` quits without saving)'],
          ['An editor at the bottom shows `^X Exit` (Nano)', 'Same reason', 'Ctrl + O, Enter, then Ctrl + X'],
          ['`nothing to commit`', 'No change since the last commit', 'Save your file in the editor first'],
        ] },
        { t: 'callout', kind: 'warn', title: 'One folder, one project', text: 'Never run `git init` in your home folder or Desktop, or Git will try to track everything there. Make a folder per project. `git help commit` opens the manual for any command, and `git commit -h` prints a short summary.' },
        { t: 'quiz', q: 'You created notes.txt in a repo and immediately ran git commit -m "Add notes". What happens?', options: ['The file is committed', 'Nothing is committed, because the file was never added', 'Git deletes the file', 'Git uploads it to GitHub'], answer: 1, why: 'A new file is untracked until you git add it. Commit only saves what is staged.' },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Make a new folder `recipe-book`, run `git init`, add a file `tea.txt`, and commit it. Then add a second line, run `git diff`, and commit again. A correct result: `git log --oneline` shows exactly two lines with your messages, newest on top, and `git status` says `nothing to commit, working tree clean`.' },
        { t: 'qa', title: 'Interview corner', items: [
          { q: 'What is the difference between Git and GitHub?', a: 'Git is version control software that runs on your computer. GitHub is a web platform that hosts Git repositories and adds collaboration features such as code review and issue tracking.' },
          { q: 'What does git init do?', a: 'It creates a `.git` folder in the current directory, which turns the folder into a repository. Your existing files are not committed until you add and commit them.' },
        ] },
        { t: 'keypoints', items: [
          'A repository is a project with history; a commit is one saved checkpoint.',
          'Set `user.name` and `user.email` once with `git config --global`.',
          '`git init` starts a repo; `git add` stages; `git commit -m` saves.',
          '`git status`, `git diff` and `git log --oneline` show you what is going on.',
          'Git works fully offline; GitHub is a separate website.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 3
    {
      id: 'daily-workflow', title: 'The daily workflow: stage, commit, inspect', minutes: 21, part: 'Part 2 · Foundations',
      summary: 'Working directory, staging area, repository. Learn the three-zone mental model and the commands you will type 50 times a day.',
      blocks: [
        { t: 'h', text: 'The three zones' },
        { t: 'p', text: 'You have already used `git add` and `git commit`. Now let us understand them properly. Most Git confusion disappears once you picture three places where your files can live. Your editor changes the **working directory**. `git add` copies chosen changes to the **staging area** (also called the index). `git commit` takes what is staged and records it in the **repository**. The fourth box below, a **remote**, is a copy of the repository on a server such as GitHub. You will set one up in the GitHub lecture.' },
        { t: 'diagram', kind: 'flow', title: 'Where does a change travel?', direction: 'row',
          steps: [
            { label: 'Working directory', sub: 'files you edit', tone: 'amber' },
            { label: 'Staging area', sub: 'the next commit, drafted', tone: 'cyan' },
            { label: 'Local repository', sub: '.git history', tone: 'violet' },
            { label: 'Remote (GitHub)', sub: 'shared copy', tone: 'green' },
          ], edges: ['git add', 'git commit', 'git push'] },
        { t: 'hand', text: 'Why a middle step at all? Because you often change three things but want them saved as separate, tidy checkpoints. The **staging area** is the tray where you choose what goes into this one. `git status` is simply a report of what sits where.' },
        { t: 'analogy', title: "In real life", text: "You are packing a parcel. All your stuff is spread out on the table (working directory). The things you want to ship go into the box (staging). You seal the box and put a label on it (commit). Handing it to the courier = push. Staging exists so you send only the **chosen** items, not the whole table." },
        { t: 'h', text: 'File states' },
        { t: 'table', title: 'Life of a file', head: ['State', 'Meaning', 'Shown in status as', 'Move on with'], rows: [
          ['Untracked', 'New file Git has never seen', '`Untracked files`', '`git add file`'],
          ['Modified', 'Tracked, changed, not staged', '`Changes not staged for commit`', '`git add file`'],
          ['Staged', 'Will be in the next commit', '`Changes to be committed`', '`git commit`'],
          ['Committed', 'Safely stored in history', 'Not listed (clean)', 'Edit again to start over'],
        ] },
        { t: 'h', text: 'A complete session, annotated' },
        { t: 'p', text: 'Start in a folder that is not already a repository (run `cd ~` first). `git init todo-app` creates the folder and the repository in one step. If a commit ID in your output differs from ours, that is expected: it depends on your name and the time.' },
        { t: 'code', lang: 'bash', title: 'init, add, commit', code: `git init todo-app
cd todo-app
echo "# Todo App" > README.md
echo "console.log('todo');" > app.js
git status
git add README.md
git status -s
git commit -m "Add README"
git add app.js
git commit -m "Add app entry point"
git log --oneline`,
          notes: [
            { line: 5, text: 'Both files are untracked at this point.' },
            { line: 6, text: 'Stage only README. app.js stays out of this commit.' },
            { line: 7, text: '-s = short format. A in the first column = added to the index.' },
            { line: 8, text: '-m gives the message inline. Without it your editor opens.' },
            { line: 11, text: 'Newest commit first.' },
          ],
          output: `Initialized empty Git repository in /Users/asha/todo-app/.git/
On branch main

No commits yet

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	README.md
	app.js

nothing added to commit but untracked files present (use "git add" to track)
A  README.md
?? app.js
[main (root-commit) 2a20017] Add README
 1 file changed, 1 insertion(+)
 create mode 100644 README.md
[main a9bd9f9] Add app entry point
 1 file changed, 1 insertion(+)
 create mode 100644 app.js
a9bd9f9 Add app entry point
2a20017 Add README` },
        { t: 'h', text: 'Seeing what changed: diff' },
        { t: 'p', text: '`git diff` compares zones. Knowing which pair it compares is the entire trick, and a favourite beginner confusion. In the table, `HEAD` is Git\'s name for your latest commit.' },
        { t: 'table', title: 'Which diff compares what?', head: ['Command', 'Compares', 'Use it to'], rows: [
          ['`git diff`', 'working dir **vs** staging', 'See edits you have NOT staged yet'],
          ['`git diff --staged`', 'staging **vs** last commit', 'Review exactly what the next commit will contain'],
          ['`git diff HEAD`', 'working dir **vs** last commit', 'See all uncommitted changes together'],
          ['`git diff <id1> <id2>`', 'two commits', 'See what changed between two points'],
        ] },
        { t: 'code', lang: 'bash', title: 'Reading a diff', code: `echo "const tasks = [];" >> app.js
git diff
git add app.js
git diff
git diff --staged
git commit -m "Add task list array"`,
          notes: [
            { line: 2, text: 'Shows unstaged change: a + line for what was added.' },
            { line: 4, text: 'After add, plain diff is EMPTY. Staged changes moved zones.' },
            { line: 5, text: 'Now the change appears here instead. The output below is what this command prints.' },
            { line: 6, text: 'Commit it, so the history has three commits.' },
          ],
          output: `diff --git a/app.js b/app.js
index 30e0858..b0269ef 100644
--- a/app.js
+++ b/app.js
@@ -1 +1,2 @@
 console.log('todo');
+const tasks = [];` },
        { t: 'table', title: 'Decoding a diff', head: ['Line', 'Meaning'], rows: [
          ['`--- a/app.js` and `+++ b/app.js`', 'The old version and the new version'],
          ['`@@ -1 +1,2 @@`', 'Old file: from line 1. New file: from line 1, 2 lines'],
          ['Line starting with a space', 'Unchanged, shown for context'],
          ['Line starting with `+` or `-`', 'Added or removed (an edit shows as both)'],
        ] },
        { t: 'hand', text: "\"git diff shows nothing!\" In 90% of cases you have already staged the changes. Try `git diff --staged`." },
        { t: 'h', text: 'Walkthrough: one edit, watched through status' },
        { t: 'p', text: 'The short form `git status -s` shows two columns before each file name. The **left** column is the staging area, the **right** column is your working folder.' },
        { t: 'table', title: 'Reading the two columns', head: ['Shown', 'Staged?', 'Edited since?', 'Meaning'], rows: [
          ['`??`', 'no', '-', 'untracked, Git has never seen it'],
          ['`A` then a space', 'new file', 'no', 'new file, ready to commit'],
          ['space then `M`', 'no', 'yes', 'changed, not staged'],
          ['`M` then a space', 'yes', 'no', 'change staged, ready to commit'],
          ['`MM`', 'yes', 'yes', 'staged, then edited again'],
          ['`D` then a space', 'deletion', 'no', 'deletion is staged'],
          ['`UU`', '-', '-', 'both sides changed it: a merge conflict'],
        ] },
        { t: 'code', lang: 'bash', title: 'Make MM happen on purpose', code: `echo "line two" >> README.md
git add README.md
echo "line three" >> README.md
git status -s
git commit -m "Add line two"
git status -s`, notes: [
          { line: 2, text: 'The version with line two is copied into the staging area.' },
          { line: 3, text: 'This newer edit stays only in your folder.' },
          { line: 5, text: 'The commit contains line two, not line three.' },
        ], output: `MM README.md
[main 5f0c2aa] Add line two
 1 file changed, 1 insertion(+)
 M README.md` },
        { t: 'diagram', kind: 'cells', title: 'The three versions of README.md just before that commit', rows: [
          { label: 'last commit', cells: ['# Todo App', '-', '-'] },
          { label: 'staging area', cells: ['# Todo App', 'line two', '-'] },
          { label: 'your file', cells: ['# Todo App', 'line two', 'line three'] },
        ], caption: '`git diff --staged` compares the first two rows. `git diff` compares the last two.' },
        { t: 'h', text: 'Good commits and good messages' },
        { t: 'p', text: 'A commit is a unit of explanation to your future self and teammates. Make each commit **one logical change** that could be reverted on its own. Write the subject in the imperative mood ("Add login form", not "Added" or "adding"), keep it under about 50 characters, then a blank line, then a body explaining *why* if it is not obvious.' },
        { t: 'compare', left: { title: 'Bad history', tone: 'bad', items: ['"fix"', '"changes"', '"final final"', '"asdf"', 'One commit with 40 unrelated files'] }, right: { title: 'Useful history', tone: 'good', items: ['"Fix crash when cart is empty"', '"Add email validation to signup form"', '"Remove unused axios dependency"', 'Small, focused, reviewable commits'] } },
        { t: 'code', lang: 'bash', title: 'Staging parts of a file', code: `git add -p
git commit
git commit -am "Fix typo in header"`,
          notes: [
            { line: 1, text: 'Interactive: Git shows each changed block (a hunk) and asks: y = stage, n = skip, s = split, q = quit. Perfect when one file holds two unrelated changes.' },
            { line: 2, text: 'No -m opens your editor so you can write a subject plus body.' },
            { line: 3, text: '-a stages all modified TRACKED files automatically. It never adds new (untracked) files.' },
          ] },
        { t: 'h', text: 'Writing a message with a body' },
        { t: 'p', text: 'When the reason is not obvious from the title, run `git commit` without `-m`. Your editor opens. Write the subject, leave one empty line, then explain.' },
        { t: 'code', lang: 'text', title: 'A commit message worth reading six months later', code: `Fix double charge when Pay is tapped twice

The button stayed active while the request was in flight, so a
second tap created a second order. Disable it until the server
replies.`, notes: [
          { line: 1, text: 'Subject: what this commit does, in a few words.' },
          { line: 3, text: 'Body: why it was needed. The code already shows how.' },
        ] },
        { t: 'h', text: 'Looking at history' },
        { t: 'code', lang: 'bash', title: 'log in its useful forms', code: `git log --oneline --graph --decorate --all
git log -5 --stat
git log --author="Asha" --since="2 weeks ago"
git log -S"tasks" --oneline
git log -- app.js
git show a9bd9f9
git blame app.js`,
          notes: [
            { line: 1, text: 'The classic. Draws history as a text graph, including all branches. The output below is for this line.' },
            { line: 2, text: '--stat adds a files-changed summary per commit.' },
            { line: 4, text: '-S (pickaxe) finds commits that added or removed that string. Great for archaeology.' },
            { line: 5, text: 'Only commits that touched this file. The -- says "what follows is a file name".' },
            { line: 6, text: 'One commit in full: message plus its diff. Use an ID from your own log.' },
            { line: 7, text: 'Who last changed each line, and in which commit.' },
          ],
          output: `* ad4cf50 (HEAD -> main) Add task list array
* a9bd9f9 Add app entry point
* 2a20017 Add README` },
        { t: 'code', lang: 'bash', title: 'Make your own shortcut', code: `git config --global alias.lg "log --oneline --graph --decorate --all"
git config --global alias.st "status -sb"
git lg`,
          notes: [{ line: 1, text: 'Now git lg does the long command. Aliases live in ~/.gitconfig.' }] },
        { t: 'h', text: 'Ignoring files with .gitignore' },
        { t: 'p', text: 'Some files must never enter history: `node_modules/`, build output, `.env` files with secrets, OS junk like `.DS_Store`. A `.env` file holds secret settings such as passwords and API keys. `node_modules/` holds downloaded JavaScript libraries. List what Git should skip in a plain text file named `.gitignore` at the top folder of the repo (create it with `code .gitignore`), then commit that file.' },
        { t: 'quiz', q: 'Why should `node_modules/` be ignored?', options: ['Git cannot read JavaScript files', 'It contains your commit history', 'It can be recreated from the package files and is very large', 'Ignoring it makes the app run faster'], answer: 2, why: 'Anyone can rebuild it with the package manager from package.json and the lock file, so storing it only bloats the repository.' },
        { t: 'code', lang: 'text', title: '.gitignore for a Node project', code: `# dependencies
node_modules/

# build output
dist/
build/

# secrets and local config
.env
.env.*
!.env.example

# logs and OS files
*.log
.DS_Store
.vscode/`,
          notes: [
            { line: 2, text: 'Trailing slash = directory only.' },
            { line: 9, text: 'Wildcard: .env.local, .env.production, ...' },
            { line: 10, text: '! re-includes. Commit a safe template so teammates know the variables.' },
          ] },
        { t: 'table', title: 'Ignore pattern cheat sheet', head: ['Pattern', 'Ignores'], rows: [
          ['`notes.txt`', 'Any file or folder with that name'],
          ['`*.log`', 'Anything ending in `.log` (`*` matches any characters)'],
          ['`dist/`', 'Folders named `dist` and all their contents'],
          ['`/config.json`', 'Only the one at the top folder'],
          ['`!keep.log`', 'An exception: do not ignore this one'],
        ] },
        { t: 'callout', kind: 'mistake', title: 'Ignoring after committing does nothing', text: 'If `.env` is already tracked, adding it to `.gitignore` will NOT remove it. Run `git rm --cached .env` to untrack it (the file stays on disk), commit, and **replace (rotate) any secret that was ever shared**: older commits still contain it.' },
        { t: 'hand', text: '`.gitignore` is a "do not start watching" list. It has no say over files Git **already** watches. And untracking a file does not erase it from old commits, so a secret that was ever committed must be treated as leaked and replaced.' },
        { t: 'code', lang: 'bash', title: 'Untrack an already-committed file', code: `git rm --cached .env
git commit -m "Stop tracking .env"
git check-ignore -v .env`,
          notes: [
            { line: 1, text: '--cached removes from the index only, not from your disk.' },
            { line: 3, text: 'Debug tool: tells you WHICH rule is ignoring a file.' },
          ],
          output: `rm '.env'
[main b2c3d4e] Stop tracking .env
 1 file changed, 4 deletions(-)
 delete mode 100644 .env
.gitignore:9:.env	.env` },
        { t: 'h', text: 'Removing and renaming tracked files' },
        { t: 'table', title: 'Let Git know about it', head: ['Command', 'Effect'], rows: [
          ['`git rm old.js`', 'Deletes the file and stages the deletion'],
          ['`git mv a.js b.js`', 'Renames the file and stages the rename'],
          ['`git add -A`', 'Stages deletions and renames you made in your editor'],
        ] },
        { t: 'quiz', q: 'You edited app.js, ran git add app.js, then git diff. What does it show?', options: ['The staged change', 'Nothing (the change is already staged)', 'All changes since the first commit', 'An error'], answer: 1, why: 'Plain git diff compares working directory with staging. After add they are identical, so it is empty. Use git diff --staged.' },
        { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['My change is missing from the commit', 'It was edited after `git add`, or never added', 'Add it and commit again'],
          ['`git status` lists hundreds of files', '`node_modules` or build output is not ignored', 'Add a `.gitignore` before the first commit'],
          ['A file I ignored still shows as modified', 'It was already tracked', '`git rm --cached` it'],
          ['The editor opened and I want to cancel the commit', '`git commit` without `-m`', 'Close the editor with an empty message and Git aborts'],
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'In `todo-app`, change two unrelated things: add a line to `README.md` and a line to `app.js`. Commit them as two separate commits. A correct result: `git log --stat -2` shows two commits, each listing exactly one file.' },
        { t: 'qa', title: 'Interview corner', items: [
          { q: 'Why does Git have a staging area?', a: 'It lets you build a commit deliberately: stage only related changes (even specific hunks with add -p) and split a messy working tree into clean, logical commits.' },
          { q: 'Difference between git add . and git add -A?', a: 'In Git 2.x both stage new, modified, and deleted files; `git add .` is limited to the current directory and below, `-A` covers the whole repository.' },
          { q: 'How do you see who wrote a line and why?', a: '`git blame file` shows the commit per line; then `git show <hash>` reads the message and diff.' },
        ] },
        { t: 'keypoints', items: [
          'Three zones: working directory, staging area, repository.',
          '`add` stages, `commit` records, `status` tells you where things stand.',
          '`diff` = unstaged, `diff --staged` = about to be committed.',
          'One logical change per commit; imperative, specific messages.',
          '`.gitignore` only affects untracked files; use `git rm --cached` for already-tracked ones.',
          'Make `git log --oneline --graph --decorate --all` an alias.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 4
    {
      id: 'how-git-works', title: 'How Git stores your work: snapshots, history and HEAD', minutes: 17, part: 'Part 2 · Foundations',
      summary: 'Commits are snapshots, history is a graph, and HEAD is just a pointer. Get this and the rest of Git stops being scary.',
      blocks: [
        { t: 'p', text: 'You can now make commits. This lecture opens the lid and shows what Git actually saved. It is not needed for typing commands, but it is what makes branching, undoing and fixing mistakes easy to understand later.' },
        { t: 'table', title: 'How version control systems differ', head: ['Type', 'Example', 'Where is history?', 'Offline work?'], rows: [
          ['Local', 'RCS, copied folders', 'Only your machine', 'Yes, but no teamwork'],
          ['Centralized', 'SVN, Perforce', 'One central server', 'Very limited'],
          ['**Distributed**', '**Git**, Mercurial', '**Every copy has the full history**', '**Yes, almost everything**'],
        ] },
        { t: 'h', text: 'Snapshots, not diffs' },
        { t: 'p', text: "Many older systems stored each version as a list of *changes* (deltas). Git thinks differently: every commit is a **snapshot** of your whole project at that moment. If a file did not change, Git simply points to the previous identical copy instead of storing it again, so it stays small and fast." },
        { t: 'analogy', title: "In real life", text: "Imagine you are taking photos at a wedding. Each photo is a **snapshot** of the whole scene, not just \"what changed\". The photos sit in an album one after another, and on the back of each one is written who took it, when, and why. Git's history is exactly that kind of album." },
        { t: 'h', text: 'The object database: what lives inside .git' },
        { t: 'p', text: 'When you run `git init`, Git creates a hidden `.git` folder. That folder **is** the repository. Delete it and your project becomes a plain folder again. Inside is a simple key-value store. The value is some content (compressed). The key is a **hash** of it: a fingerprint calculated from the content, so the same content always gives the same key. Git uses **SHA-1** by default, written as 40 characters (a newer SHA-256 format also exists). The short IDs such as `3261574` that you saw in `git log` are the first few characters of these hashes.' },
        { t: 'p', text: 'There are four kinds of stored object:' },
        { t: 'cards', items: [
          { title: 'blob', text: 'The raw contents of one file. No filename, no permissions, just bytes. Two identical files share one blob.' },
          { title: 'tree', text: 'A directory listing: names, modes, and pointers to blobs or other trees.' },
          { title: 'commit', text: 'Points to one top-level tree (the snapshot), to its parent commit(s), plus author, date, and message.' },
          { title: 'tag (annotated)', text: 'A permanent, named pointer to a commit, with its own message. Used for releases like v1.2.0.' },
        ] },
        { t: 'diagram', kind: 'graph', title: 'One commit, as Git sees it', caption: 'A commit points to a tree; the tree points to blobs and sub-trees. Unchanged files are reused by later commits.',
          nodes: [
            { id: 'c', label: 'commit 07da164', x: 10, y: 50, tone: 'violet' },
            { id: 't', label: 'tree (root)', x: 38, y: 50, tone: 'cyan' },
            { id: 'b1', label: 'blob: README.md', x: 75, y: 15, tone: 'green' },
            { id: 't2', label: 'tree: src/', x: 62, y: 62, tone: 'cyan' },
            { id: 'b2', label: 'blob: app.js', x: 90, y: 50, tone: 'green' },
            { id: 'b3', label: 'blob: util.js', x: 90, y: 85, tone: 'green' },
          ],
          edges: [
            { from: 'c', to: 't', label: 'snapshot', directed: true },
            { from: 't', to: 'b1', directed: true },
            { from: 't', to: 't2', directed: true },
            { from: 't2', to: 'b2', directed: true },
            { from: 't2', to: 'b3', directed: true },
          ] },
        { t: 'code', lang: 'bash', title: 'Peek inside .git yourself', code: `mkdir demo && cd demo
git init
echo "hello git" > hello.txt
git add hello.txt
git commit -m "first commit"
git log --oneline
git cat-file -t HEAD
git cat-file -p HEAD
git cat-file -p "HEAD^{tree}"`,
          notes: [
            { line: 1, text: 'Make a throwaway folder and step into it. Run cd ~ first so you are not inside another repo.' },
            { line: 6, text: 'Short history: the ID and the message.' },
            { line: 7, text: 'HEAD means "the commit I am on now". -t prints its object TYPE.' },
            { line: 8, text: '-p pretty-prints the commit object: tree, author, time, message.' },
            { line: 9, text: 'Follow the commit to its tree. You will see the blob for hello.txt.' },
          ],
          output: `Initialized empty Git repository in /Users/asha/demo/.git/
[main (root-commit) 07da164] first commit
 1 file changed, 1 insertion(+)
 create mode 100644 hello.txt
07da164 first commit
commit
tree 07ed5a7aebb914e3a02edf6d622b82d364037e3c
author Asha Rao <asha@example.com> 1768192200 +0530
committer Asha Rao <asha@example.com> 1768192200 +0530

first commit
100644 blob 8d0e41234f24b6da002d962a26c2495ea16a425f	hello.txt` },
        { t: 'hand', text: "Change even one digit of a hash and the whole object changes. So nobody can quietly alter old history without the IDs changing. It is an integrity guarantee." },
        { t: 'h', text: 'What the second commit reuses' },
        { t: 'p', text: 'Suppose a project has three files and you change only `app.js`, then commit. Git creates a new blob for `app.js`, a new tree that lists it, and a new commit. The two untouched files are not copied: the new tree points to the same blobs as before.' },
        { t: 'diagram', kind: 'cells', title: 'Two snapshots, only one new file version', rows: [
          { label: 'file', cells: ['README.md', 'app.js', 'util.js'] },
          { label: 'commit 1 tree points to', cells: ['blob r1', 'blob a1', 'blob u1'] },
          { label: 'commit 2 tree points to', cells: ['blob r1', 'blob a2', 'blob u1'] },
        ], caption: 'Every commit describes the whole project, yet storage grows only by what changed. (Git later packs similar objects together to save even more space.)' },
        { t: 'diagram', kind: 'flow', title: 'What `git add` and `git commit` do inside', direction: 'col', steps: [{ label: 'git add app.js', sub: 'cyan' }, { label: 'Compress the contents, name it by its hash: a new blob', sub: 'violet' }, { label: 'Note in the index: app.js is now this blob', sub: 'amber' }, { label: 'git commit', sub: 'cyan' }, { label: 'Write trees from the index', sub: 'violet' }, { label: 'Write a commit: tree, parent, author, message', sub: 'violet' }, { label: 'Move the current branch to the new commit', sub: 'green' }] },
        { t: 'table', title: 'The four objects at a glance', head: ['Object', 'Contains', 'Does not contain'], rows: [
          ['blob', 'File bytes', 'The file name'],
          ['tree', 'Names, modes, hashes of blobs and trees', 'Who or when'],
          ['commit', 'One tree hash, parent hashes, author, time, message', 'The diff'],
          ['annotated tag', 'A commit hash, tagger, message', 'Files'],
        ] },
        { t: 'p', text: 'Since a commit stores its parent\'s hash inside its own contents, changing any old commit changes its hash, which changes every commit after it. Remember this when you meet `--amend` and rebase: they do not edit commits, they make new ones.' },
        { t: 'h', text: 'History is a graph (a DAG)' },
        { t: 'p', text: 'Each commit stores the hash of its **parent**. Follow the parents and you walk back through time. A normal commit has one parent and the first commit has none. History can also split into separate lines of work, called **branches**, and later join again. The commit that joins two lines is a **merge commit**, and it has two parents. A **graph** is just dots joined by lines. Here the lines have a direction (child to parent) and never form a loop, so it is called a **directed acyclic graph (DAG)**.' },
        { t: 'diagram', kind: 'graph', title: 'A small repo history', caption: 'Arrows point from child to parent. main and feature/login are two branch names; HEAD marks where you are. All three are explained just below.',
          nodes: [
            { id: 'c1', label: 'C1', x: 8, y: 50, tone: 'gray' },
            { id: 'c2', label: 'C2', x: 26, y: 50, tone: 'gray' },
            { id: 'c3', label: 'C3', x: 44, y: 50, tone: 'gray' },
            { id: 'c4', label: 'C4', x: 62, y: 50, tone: 'violet' },
            { id: 'f1', label: 'F1', x: 44, y: 18, tone: 'gray' },
            { id: 'f2', label: 'F2', x: 62, y: 18, tone: 'cyan' },
            { id: 'main', label: 'main', x: 82, y: 62, tone: 'green' },
            { id: 'feat', label: 'feature/login', x: 84, y: 8, tone: 'amber' },
            { id: 'head', label: 'HEAD', x: 94, y: 36, tone: 'pink' },
          ],
          edges: [
            { from: 'c2', to: 'c1', directed: true }, { from: 'c3', to: 'c2', directed: true }, { from: 'c4', to: 'c3', directed: true },
            { from: 'f1', to: 'c2', directed: true }, { from: 'f2', to: 'f1', directed: true },
            { from: 'main', to: 'c4', directed: true }, { from: 'feat', to: 'f2', directed: true },
            { from: 'head', to: 'main', label: 'points to', directed: true },
          ] },
        { t: 'h', text: 'Branches and HEAD are just pointers' },
        { t: 'p', text: 'This is the idea that makes Git feel simple later. A **branch** is a movable name that holds one commit hash. In the default storage format that is literally a tiny text file. Creating a branch costs almost nothing, which is why Git users branch freely.' },
        { t: 'hand', text: 'A branch is a sticky note on a commit, not a copy of your files. That is why creating one is instant. When you commit, the note you are on peels off and moves to the new commit. HEAD is the "you are here" arrow pointing at that note.' },
        { t: 'p', text: '**HEAD** is a pointer to "where you are now". Normally it points to a branch name (which points to a commit). When you commit, Git creates the new commit with the current commit as parent, then moves the *current branch* forward.' },
        { t: 'code', lang: 'bash', title: 'Branches are files', code: `cat .git/HEAD
cat .git/refs/heads/main
git branch feature/login
cat .git/refs/heads/feature/login`,
          notes: [
            { line: 1, text: 'HEAD usually holds the name of the branch you are on.' },
            { line: 2, text: 'The branch is nothing but a commit hash.' },
            { line: 3, text: 'git branch <name> creates a branch. One new tiny file, instantly.' },
          ],
          output: `ref: refs/heads/main
07da1649431bd8c2ec8c1db75b85d28e78d6cdb2
07da1649431bd8c2ec8c1db75b85d28e78d6cdb2` },
        { t: 'callout', kind: 'interview', title: 'Detached HEAD', text: 'You can visit an old commit with `git switch --detach 07da164` (older guides write `git checkout 07da164`). HEAD then points directly to a commit instead of a branch. That is a **detached HEAD**. New commits there belong to no branch and can be lost. To keep them, create a branch right there with `git switch -c rescue-branch`. To simply go back, run `git switch main`.' },
        { t: 'quiz', q: 'Where does HEAD normally point?', options: ['To the very first commit', 'To the remote server', 'To the file you last edited', 'To the branch you are currently on'], answer: 3, why: 'HEAD usually names a branch, and the branch names a commit. In detached HEAD state it points straight at a commit.' },
        { t: 'quiz', q: 'What exactly is a Git branch?', options: ['A full copy of the project folder', 'A pointer (name) to a commit', 'A list of changed files', 'A separate repository'], answer: 1, why: 'A branch is just a movable label that stores one commit hash. That is why branching is instant and cheap.' },
        { t: 'hand', text: "Config has 3 levels: system, global (the .gitconfig file in your home folder) and local (.git/config, this repo only). Need a work email in one project? Run git config user.email inside it, without --global." },
        { t: 'table', title: 'Common misunderstandings', head: ['Belief', 'What really happens'], rows: [
          ['A branch is a copy of the project', 'It is a pointer to one commit'],
          ['A commit stores only the changes', 'It points to a full snapshot. Diffs are worked out when you ask'],
          ['Renaming a file is recorded as a rename', 'Git stores the new tree, and detects the rename by comparing contents'],
          ['Deleting a branch deletes its commits at once', 'The commits stay for a while, which is why they can be rescued'],
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'In your `demo` repo, change `hello.txt`, commit, then run `git cat-file -p HEAD`. A correct result: the output now has a `parent` line holding the full ID of your first commit, and a `tree` ID different from before.' },
        { t: 'qa', title: 'Interview corner', items: [
          { q: 'Git stores snapshots or differences? Explain.', a: 'Conceptually snapshots. Each commit references a complete tree of the project. Git deduplicates unchanged files by pointing to the same blob, and later compresses objects into packfiles (which do use deltas internally for storage), but the logical model is snapshots.' },
          { q: 'What does distributed mean in distributed version control?', a: 'Every copy of the repository holds the full history, so you can commit, browse and branch offline, and any copy can serve as a backup.' },
          { q: 'What is a commit hash?', a: 'It is the SHA-1 (or, in newer-format repositories, SHA-256) of the commit contents including tree, parent hashes, author and message. Because parents are part of the hash, changing any old commit changes every commit after it, which protects integrity.' },
        ] },
        { t: 'keypoints', items: [
          'Git is a distributed VCS: every clone holds the full history.',
          'The repo is the `.git` folder: objects (blob, tree, commit, tag) addressed by SHA hash.',
          'A commit = snapshot + parent pointer(s) + author + message.',
          'History is a DAG; a merge commit has two parents.',
          'A branch is a movable pointer to a commit; HEAD points to the current branch (or a commit when detached).',
        ] },
      ],
    },

    // ───────────────────────────────────────── 5
    {
      id: 'branching-merging', title: 'Branching, merging and resolving conflicts', minutes: 22, part: 'Part 3 · Branches and GitHub',
      summary: 'Why branches are free, how fast-forward and 3-way merges differ, and a calm step-by-step method for conflicts.',
      blocks: [
        { t: 'h', text: 'Why branch at all?' },
        { t: 'p', text: 'A branch is a separate line of development. You build a feature or a bug fix on its own branch, so `main` stays stable and deployable. When the work is ready, you merge it back. Because a branch is just a pointer (see How Git stores your work), creating one takes milliseconds and no disk space to speak of.' },
        { t: 'code', lang: 'bash', title: 'A full branch round trip (in todo-app)', code: `git switch -c feature/add-search
echo "function search() {}" > search.js
git add search.js
git commit -m "Add search function"
git branch
git switch main
git merge feature/add-search
git branch -d feature/add-search`,
          notes: [
            { line: 1, text: 'Create a branch AND move to it. -c means create.' },
            { line: 4, text: 'This commit exists only on the feature branch.' },
            { line: 5, text: 'Lists branches. * marks the current one.' },
            { line: 6, text: 'Back to main. search.js disappears from the folder, because main does not have it yet.' },
            { line: 7, text: 'Bring the feature into the branch you are on.' },
            { line: 8, text: 'The label is no longer needed. The commit stays.' },
          ],
          output: `Switched to a new branch 'feature/add-search'
[feature/add-search af4ecd6] Add search function
 1 file changed, 1 insertion(+)
 create mode 100644 search.js
* feature/add-search
  main
Switched to branch 'main'
Updating ad4cf50..af4ecd6
Fast-forward
 search.js | 1 +
 1 file changed, 1 insertion(+)
 create mode 100644 search.js
Deleted branch feature/add-search (was af4ecd6).` },
        { t: 'table', title: 'Branch commands', head: ['Command', 'What it does'], rows: [
          ['`git switch name`', 'Move to an existing branch'],
          ['`git branch -vv`', 'List branches with their latest commit'],
          ['`git branch -m old new`', 'Rename a branch'],
          ['`git branch -d name`', 'Delete safely: refuses if the work is not merged'],
          ['`git branch -D name`', 'Force delete, even with unmerged work'],
        ] },
        { t: 'callout', kind: 'mistake', title: 'Switching with unfinished edits', text: 'Uncommitted changes travel with you to the other branch, or Git refuses to switch if they would be overwritten. While learning, commit before you switch. `git stash` (in Undoing things safely) is the other way out.' },
        { t: 'callout', kind: 'tip', title: 'switch and restore vs the old checkout', text: '`git checkout` did too many jobs (change branch, restore files, detach HEAD). Since Git 2.23 we have `git switch` for branches and `git restore` for files. Old tutorials still use checkout; you will see both, so know both.' },
        { t: 'analogy', title: 'In real life', text: 'A branch is like a draft copy of a chapter that you scribble on while the printed chapter stays clean. If the draft is good, you fold it back into the book. If not, you throw the draft away and the book never knew.' },
        { t: 'h', text: 'Walkthrough: watch the pointers move' },
        { t: 'table', title: 'The round trip above, one step at a time', head: ['Command', '`main` points to', '`feature/add-search` points to', 'HEAD is on'], rows: [
          ['start', 'ad4cf50', 'does not exist', 'main'],
          ['`git switch -c feature/add-search`', 'ad4cf50', 'ad4cf50', 'feature/add-search'],
          ['`git commit`', 'ad4cf50', 'af4ecd6', 'feature/add-search'],
          ['`git switch main`', 'ad4cf50', 'af4ecd6', 'main'],
          ['`git merge feature/add-search`', 'af4ecd6', 'af4ecd6', 'main'],
          ['`git branch -d feature/add-search`', 'af4ecd6', 'gone', 'main'],
        ] },
        { t: 'diagram', kind: 'cells', title: 'Two labels before and after the fast-forward', rows: [
          { label: 'before', cells: ['main at ad4cf50', 'feature at af4ecd6'] },
          { label: 'after', cells: ['main at af4ecd6', 'feature at af4ecd6'] },
        ], caption: 'No file was copied. One label moved forward.' },
        { t: 'h', text: 'Merging: bringing work together' },
        { t: 'p', text: 'You stand on the branch that should *receive* the work (usually `main`) and run `git merge <other>`. What Git does next depends on the shape of history.' },
        { t: 'h3', text: 'Case 1: fast-forward' },
        { t: 'p', text: 'If `main` has not moved since you branched, the feature branch is simply "ahead" of it. Git has nothing to combine, so it just slides the `main` pointer forward. No new commit is created.' },
        { t: 'diagram', kind: 'graph', title: 'Fast-forward merge', caption: 'main had no new commits, so the pointer just moves from C2 to C4.',
          nodes: [
            { id: 'c1', label: 'C1', x: 8, y: 55, tone: 'gray' },
            { id: 'c2', label: 'C2', x: 28, y: 55, tone: 'gray' },
            { id: 'c3', label: 'C3', x: 48, y: 55, tone: 'gray' },
            { id: 'c4', label: 'C4', x: 68, y: 55, tone: 'cyan' },
            { id: 'main', label: 'main (before)', x: 28, y: 15, tone: 'green' },
            { id: 'main2', label: 'main (after)', x: 68, y: 15, tone: 'green' },
            { id: 'feat', label: 'feature', x: 88, y: 80, tone: 'amber' },
          ],
          edges: [
            { from: 'c2', to: 'c1', directed: true }, { from: 'c3', to: 'c2', directed: true }, { from: 'c4', to: 'c3', directed: true },
            { from: 'main', to: 'c2', directed: true }, { from: 'main2', to: 'c4', label: 'moves', directed: true }, { from: 'feat', to: 'c4', directed: true },
          ] },
        { t: 'h3', text: 'Case 2: three-way merge' },
        { t: 'p', text: 'If both branches have new commits, they have **diverged**. Git finds their **merge base** (the latest common ancestor), compares both tips against it, combines the changes, and creates a **merge commit** with two parents.' },
        { t: 'hand', text: 'Git compares **three** versions, not two: how the file looked where the branches split, how it looks on yours, and on theirs. If only one side changed a line, that change wins silently. Only when both changed it differently does Git ask you.' },
        { t: 'diagram', kind: 'graph', title: 'Three-way merge', caption: 'M has two parents: C4 (main) and F2 (feature). The common ancestor C2 is the merge base.',
          nodes: [
            { id: 'c1', label: 'C1', x: 6, y: 50, tone: 'gray' },
            { id: 'c2', label: 'C2 (base)', x: 22, y: 50, tone: 'amber' },
            { id: 'c3', label: 'C3', x: 40, y: 78, tone: 'gray' },
            { id: 'c4', label: 'C4', x: 58, y: 78, tone: 'gray' },
            { id: 'f1', label: 'F1', x: 40, y: 22, tone: 'gray' },
            { id: 'f2', label: 'F2', x: 58, y: 22, tone: 'cyan' },
            { id: 'm', label: 'M (merge)', x: 80, y: 50, tone: 'violet' },
          ],
          edges: [
            { from: 'c2', to: 'c1', directed: true }, { from: 'c3', to: 'c2', directed: true }, { from: 'c4', to: 'c3', directed: true },
            { from: 'f1', to: 'c2', directed: true }, { from: 'f2', to: 'f1', directed: true },
            { from: 'm', to: 'c4', directed: true }, { from: 'm', to: 'f2', directed: true },
          ] },
        { t: 'code', lang: 'bash', title: 'Both kinds, side by side', code: `git switch main
git merge feature/add-search
git merge --no-ff feature/dark-mode
git merge --squash feature/tiny-fix
git merge --abort`,
          notes: [
            { line: 2, text: 'Fast-forwards when possible; otherwise creates a merge commit.' },
            { line: 3, text: '--no-ff always makes a merge commit, so the branch stays visible in history.' },
            { line: 4, text: '--squash stages the combined changes but makes NO commit and NO merge link. You commit once yourself.' },
            { line: 5, text: 'Bailout during a conflict: restores the state before the merge.' },
          ] },
        { t: 'table', title: 'Merge strategies at a glance', head: ['Style', 'Creates merge commit?', 'History shape', 'Good for'], rows: [
          ['Fast-forward', 'No', 'Straight line', 'Short branches, solo work'],
          ['`--no-ff`', 'Yes, always', 'Bubbles showing each feature', 'Teams who want feature boundaries visible'],
          ['`--squash`', 'No (you commit)', 'One commit per feature, no branch trail', 'Messy work-in-progress branches'],
        ] },
        { t: 'table', title: 'Which merge will happen?', head: ['Since the split, `main`', 'Since the split, `feature`', 'Result of merging feature into main'], rows: [
          ['no new commits', 'new commits', 'Fast-forward'],
          ['new commits', 'no new commits', '"Already up to date."'],
          ['new commits', 'new commits, different lines', 'Merge commit, no questions'],
          ['new commits', 'new commits, same lines', 'Conflict for you to resolve'],
        ] },
        { t: 'h', text: 'Merge conflicts: do not panic' },
        { t: 'p', text: 'A conflict occurs when both branches changed **the same lines** (or one deleted a file the other edited). Git cannot guess which version you want, so it stops and asks. It is a normal part of teamwork, not a sign you did something wrong.' },
        { t: 'code', lang: 'bash', title: 'Making a conflict happen', code: `echo "Hello" > greeting.txt
git add greeting.txt
git commit -m "Add greeting"
git switch -c feature/greeting
echo "Hello, world" > greeting.txt
git commit -am "Greet the world"
git switch main
echo "Hello, team" > greeting.txt
git commit -am "Greet the team"
git merge feature/greeting`,
          notes: [
            { line: 3, text: 'Both branches will start from this version of the file.' },
            { line: 5, text: 'Change the line on the feature branch...' },
            { line: 8, text: '...and change the same line differently on main.' },
            { line: 10, text: 'Git merges what it can, and halts on the overlap.' },
          ],
          output: `Auto-merging greeting.txt
CONFLICT (content): Merge conflict in greeting.txt
Automatic merge failed; fix conflicts and then commit the result.` },
        { t: 'p', text: 'Git has now put **conflict markers** inside the file. Everything between `<<<<<<<` and `=======` is your side (HEAD, the branch you are on); everything between `=======` and `>>>>>>>` is the incoming branch.' },
        { t: 'code', lang: 'text', title: 'greeting.txt while conflicted', code: `<<<<<<< HEAD
Hello, team
=======
Hello, world
>>>>>>> feature/greeting`,
          notes: [
            { line: 1, text: 'Start of YOUR current branch version (main).' },
            { line: 3, text: 'Divider between the two versions.' },
            { line: 5, text: 'End marker, labelled with the incoming branch.' },
          ] },
        { t: 'hand', text: 'The markers are not an error message, they are real text Git typed into your file. Above `=======` is what you had, below is what is coming in. Your job is to leave the file exactly as it should be, which may be one side, both, or something new, with all three marker lines deleted.' },
        { t: 'steps', items: [
          { title: 'Run git status', text: 'Look under "Unmerged paths". Those are the files you must fix.' },
          { title: 'Open each file and decide', text: 'Keep yours, keep theirs, or combine both. Then delete ALL marker lines (<<<<<<<, =======, >>>>>>>). VS Code shows "Accept Current / Incoming / Both" buttons.' },
          { title: 'Test it', text: 'Run the app or tests. A resolved file that does not compile is not resolved.' },
          { title: 'Stage the resolved files', text: '`git add greeting.txt` tells Git "this one is fixed".' },
          { title: 'Finish the merge', text: '`git commit` (the default message is fine) completes it. Or `git merge --continue`.' },
        ] },
        { t: 'code', lang: 'bash', title: 'Resolve and finish', code: `git status
echo "Hello, world and team" > greeting.txt
git add greeting.txt
git commit
git log --oneline --graph -4`,
          notes: [
            { line: 2, text: 'We write a combined line (normally you edit the file in your editor). Markers gone.' },
            { line: 3, text: 'Staging = "resolved".' },
            { line: 4, text: 'Opens your editor with a ready-made "Merge branch ..." message. Save and close.' },
          ],
          output: `On branch main
You have unmerged paths.
  (fix conflicts and run "git commit")
  (use "git merge --abort" to abort the merge)

Unmerged paths:
  (use "git add <file>..." to mark resolution)
	both modified:   greeting.txt

no changes added to commit (use "git add" and/or "git commit -a")
[main e3dd89d] Merge branch 'feature/greeting'
*   e3dd89d Merge branch 'feature/greeting'
|\\
| * c9021f5 Greet the world
* | 08fa04a Greet the team
|/
* f84e34c Add greeting` },
        { t: 'quiz', q: 'A merge has stopped with conflicts and you want to go back to how things were before it. What do you run?', options: ['`git merge --abort`', '`git branch -D main`', '`git init`', '`git push --force`'], answer: 0, why: 'merge --abort cancels the merge in progress and returns you to the state before it started. The branches themselves are untouched.' },
        { t: 'hand', text: "If you commit conflict markers, \"<<<<<<< HEAD\" will show up in your live app. `git grep -n \"<<<<<<<\"` searches your tracked files for leftovers. Run it before you share your work." },
        { t: 'callout', kind: 'tip', title: 'Reduce conflicts before they happen', text: 'Merge `main` into your branch often, keep branches short-lived, avoid reformatting whole files as part of unrelated work, and talk to the teammate editing the same area. Also useful: `git config --global merge.conflictStyle zdiff3` shows the common ancestor in the markers too, which makes decisions easier.' },
        { t: 'quiz', q: 'main and feature both have new commits since they split. What does git merge feature (on main) do?', options: ['Fast-forwards main', 'Creates a merge commit with two parents', 'Deletes feature', 'Rewrites feature commits'], answer: 1, why: 'Diverged history cannot fast-forward. Git does a three-way merge using the common ancestor and records a merge commit with two parents.' },
        { t: 'table', title: 'Kinds of conflict', head: ['Git says', 'What happened', 'How to resolve'], rows: [
          ['`CONFLICT (content)`', 'Both changed the same lines', 'Edit the file, remove markers, `git add`'],
          ['`CONFLICT (modify/delete)`', 'One side edited a file the other deleted', '`git add file` to keep it, or `git rm file` to drop it'],
          ['`CONFLICT (add/add)`', 'Both created a file with the same name', 'Combine into one version, `git add`'],
          ['Conflict in `package-lock.json`', 'Both changed dependencies', 'Resolve `package.json` first, then run `npm install` to rebuild the lock file'],
        ] },
        { t: 'p', text: 'For a whole file where you know one side is right, `git restore --ours file` or `git restore --theirs file` takes that version, then you `git add` it. During a merge, "ours" is the branch you are standing on.' },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Repeat the conflict above in a fresh repo, but this time resolve it by keeping both greetings on two lines. A correct result: `cat greeting.txt` shows two lines and no `<<<<<<<` markers, and `git log --graph --oneline` shows the two lines of history joining in a merge commit.' },
        { t: 'qa', title: 'Interview corner', items: [
          { q: 'What is a merge base?', a: 'The most recent commit that is an ancestor of both branches. A three-way merge diffs each tip against it to know who changed what. `git merge-base A B` prints it.' },
          { q: 'Can a merge conflict happen in a fast-forward?', a: 'No. Fast-forward means one branch contains the other, so nothing needs combining.' },
          { q: 'How do you abort a merge you started?', a: '`git merge --abort` returns to the pre-merge state. If the merge is already committed, you can undo it with `reset` or `revert`, both covered in Undoing things safely.' },
        ] },
        { t: 'keypoints', items: [
          'Branches are cheap pointers; use `git switch -c name` to start one.',
          'Fast-forward moves a pointer; a 3-way merge creates a commit with two parents.',
          '`--no-ff` keeps a branch visible, `--squash` collapses it into one commit.',
          'Conflicts: status, edit, remove markers, test, add, commit.',
          '`git merge --abort` is your emergency exit.',
          'Short-lived branches and frequent syncing mean fewer conflicts.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 6
    {
      id: 'remotes-github', title: 'Remotes and GitHub: push, clone, fork, PR', minutes: 25, part: 'Part 3 · Branches and GitHub',
      summary: 'Create a GitHub account, put your repo online, then master fetch vs pull, forks, pull requests, code review and issues.',
      blocks: [
        { t: 'h', text: 'What is a remote?' },
        { t: 'p', text: 'A **remote** is just a named address (URL) of another copy of your repository, usually on GitHub. By convention the one you cloned from is called `origin`. Git also keeps **remote-tracking branches** such as `origin/main`: your local bookmark of where `main` was on the remote the last time you talked to it.' },
        { t: 'diagram', kind: 'graph', title: 'Local and remote copies', caption: 'push sends commits up. fetch only updates your bookmark; merging (or rebasing) then updates your branch.',
          nodes: [
            { id: 'wd', label: 'Working dir', x: 10, y: 50, tone: 'amber' },
            { id: 'local', label: 'Local repo (main)', x: 42, y: 50, tone: 'violet' },
            { id: 'track', label: 'origin/main (bookmark)', x: 42, y: 15, tone: 'cyan' },
            { id: 'remote', label: 'GitHub (origin)', x: 85, y: 50, tone: 'green' },
          ],
          edges: [
            { from: 'wd', to: 'local', label: 'commit', directed: true },
            { from: 'local', to: 'remote', label: 'push', directed: true },
            { from: 'remote', to: 'track', label: 'fetch', directed: true },
            { from: 'track', to: 'local', label: 'merge / rebase', directed: true },
          ] },
        { t: 'hand', text: '`origin/main` is not the live GitHub branch. It is your **last photo** of it, taken the last time you talked to the server. `fetch` takes a new photo. `pull` takes the photo and then moves your own work to include it.' },
        { t: 'analogy', title: 'In real life', text: 'GitHub is a shared locker, and your computer is your own desk. You work at the desk. `push` puts a copy of your finished pages in the locker, `fetch` brings you copies of what others put there. Nothing moves between them until you ask.' },
        { t: 'h', text: 'Create your GitHub account' },
        { t: 'p', text: 'Sign up free at `github.com`, verify your email and turn on two-factor authentication. Pick a sensible username, because recruiters will see it. Make sure the email in your `git config` is added to the account, so your commits link to your profile.' },
        { t: 'h', text: 'Authenticating with GitHub' },
        { t: 'p', text: 'GitHub must know it is really you before accepting your code. Your account password does **not** work for this in the terminal. There are two kinds of repository address, and each has its own way of signing in.' },
        { t: 'table', title: 'HTTPS or SSH', head: ['', 'HTTPS', 'SSH'], rows: [
          ['Address looks like', '`https://github.com/...`', '`git@github.com:...`'],
          ['You prove identity with', 'A browser sign-in, or a token', 'A key pair'],
          ['Easiest setup', 'GitHub CLI: `gh auth login`', 'The commands below'],
        ] },
        { t: 'p', text: '**Easiest route:** install the **GitHub CLI** (the `gh` program, from `cli.github.com`), run `gh auth login`, choose GitHub.com and HTTPS, and sign in through the browser. Git for Windows also ships a credential manager that opens a browser sign-in on your first push. A **personal access token (PAT)** is a long generated string you can paste where a password is asked.' },
        { t: 'p', text: '**SSH** uses a pair of key files: a private key that stays on your machine and a public key you upload to GitHub. Set it up if you prefer it:' },
        { t: 'code', lang: 'bash', title: 'Set up SSH in five minutes', code: `ssh-keygen -t ed25519 -C "asha@example.com"
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519
cat ~/.ssh/id_ed25519.pub
ssh -T git@github.com
git remote set-url origin git@github.com:asha-rao/todo-app.git`,
          notes: [
            { line: 1, text: 'ed25519 is the modern default. Set a passphrase when asked.' },
            { line: 3, text: 'Loads the key so you are not asked for the passphrase every time.' },
            { line: 4, text: 'Copy THIS (public) into GitHub > Settings > SSH and GPG keys > New SSH key.' },
            { line: 5, text: 'Test it. The first time, type yes only if the ED25519 fingerprint shown is SHA256:+DiY3wvvV6TuJJhbpZisF/zLDA0zPMSvHdkr4UvCOqU' },
            { line: 6, text: 'Only if a repo already uses HTTPS: switch its address to SSH.' },
          ],
          output: `Hi asha-rao! You've successfully authenticated, but GitHub does not provide shell access.` },
        { t: 'callout', kind: 'warn', title: 'Never share or commit id_ed25519', text: 'Only the file ending in `.pub` is public. If a private key or token leaks into a repo, revoke it on GitHub immediately. Deleting the commit later does not help, because bots scan public repositories very quickly.' },
        { t: 'h', text: 'Put your project on GitHub' },
        { t: 'steps', items: [
          { title: 'Create an empty repository', text: 'On GitHub click **New repository**, name it `todo-app`, and do **not** tick README, .gitignore or licence (you already have local history).' },
          { title: 'Copy its address', text: 'GitHub shows an HTTPS and an SSH address. Copy the one that matches how you sign in.' },
          { title: 'Connect and push', text: 'Run the commands below inside your local `todo-app` folder.' },
        ] },
        { t: 'code', lang: 'bash', title: 'Publish an existing local repo', code: `git remote add origin https://github.com/asha-rao/todo-app.git
git remote -v
git push -u origin main`,
          notes: [
            { line: 1, text: 'Save the address under the nickname origin. Replace asha-rao with your username.' },
            { line: 2, text: 'Lists remotes with their fetch and push addresses.' },
            { line: 3, text: 'Upload main. -u remembers the pairing, so later a plain git push or git pull works.' },
          ] },
        { t: 'p', text: 'Refresh the GitHub page and your files and commits are there. A `README.md` file at the top is displayed as the front page. It is written in **Markdown**, where `#` makes a heading and `-` makes a bullet.' },
        { t: 'h', text: 'Clone: get a copy of an existing repo' },
        { t: 'code', lang: 'bash', title: 'On another computer, or joining a team', code: `git clone https://github.com/asha-rao/todo-app.git
cd todo-app
git switch -c feature/add-filter
git push -u origin feature/add-filter
git branch -vv`,
          notes: [
            { line: 1, text: 'Downloads the full history, sets up origin and checks out the default branch. No git init needed.' },
            { line: 4, text: 'A new branch lives only on your machine until you push it.' },
            { line: 5, text: 'Shows which remote branch each local branch is paired with, in [brackets].' },
          ] },
        { t: 'h', text: 'fetch vs pull vs push' },
        { t: 'table', title: 'The sync commands', head: ['Command', 'What it does', 'Changes my files?', 'Risk'], rows: [
          ['`git fetch`', 'Downloads new commits, updates `origin/*` bookmarks', '**No**', 'None. Safe to run any time'],
          ['`git pull`', '`fetch` + merge (or rebase) into current branch', 'Yes', 'May cause merge/conflicts'],
          ['`git pull --rebase`', '`fetch`, then move your local commits on top', 'Yes', 'Rewrites your unpushed commits only'],
          ['`git push`', 'Uploads your commits to the remote branch', 'No (remote changes)', 'Rejected if remote has commits you lack'],
        ] },
        { t: 'hand', text: "If you are confused, run `git fetch` first and look at `git log main..origin/main`. Look first, then decide. Pulling blind is walking in the dark." },
        { t: 'p', text: 'If you and a teammate both committed, `git pull` has two ways to combine the work. **Merge** adds a merge commit. **Rebase** lifts your unpushed commits and re-creates them on top of theirs, giving a straight line (the next lecture explains it fully). Git may stop and ask you to choose, so set a default once: `git config --global pull.rebase false` means merge.' },
        { t: 'code', lang: 'bash', title: 'A rejected push and the fix', code: `git push
git pull --rebase
git push`,
          notes: [
            { line: 1, text: 'Someone pushed before you.' },
            { line: 2, text: 'Download theirs and re-apply my local commits on top. Resolve conflicts if any.' },
            { line: 3, text: 'Now it is a fast-forward for the remote, so it is accepted.' },
          ],
          output: `To github.com:asha-rao/todo-app.git
 ! [rejected]        main -> main (fetch first)
error: failed to push some refs to 'github.com:asha-rao/todo-app.git'
hint: Updates were rejected because the remote contains work that you do
hint: not have locally. Integrate the remote changes (e.g. 'git pull ...')` },
        { t: 'quiz', q: 'Your push is rejected because the remote has commits you do not have. What is the right response?', options: ['Force push over them', 'Pull the new commits into your branch, then push again', 'Delete the repository and clone again, losing your work', 'Create a second GitHub account'], answer: 1, why: 'The rejection protects your teammate\'s work. Bring their commits in first, with pull or pull --rebase, then push.' },
        { t: 'h3', text: 'Working with branches on the remote' },
        { t: 'table', title: 'Remote branch commands', head: ['Command', 'What it does'], rows: [
          ['`git switch their-branch`', 'After a fetch, creates your local copy of a teammate\'s branch'],
          ['`git push origin --delete name`', 'Deletes a branch on GitHub'],
          ['`git fetch --prune`', 'Forgets bookmarks of branches deleted on GitHub'],
        ] },
        { t: 'h', text: 'Walkthrough: ahead and behind' },
        { t: 'p', text: 'After `git fetch`, `git status` tells you how your branch compares with its remote partner. Follow one morning.' },
        { t: 'table', title: 'Two people, one branch', head: ['Moment', 'Your `main`', '`origin/main` (your bookmark)', 'Real `main` on GitHub', 'status says'], rows: [
          ['You clone', 'A', 'A', 'A', 'up to date'],
          ['You commit B', 'A, B', 'A', 'A', 'ahead by 1'],
          ['Ravi pushes C', 'A, B', 'A', 'A, C', 'still "ahead by 1" (you have not asked)'],
          ['You `git fetch`', 'A, B', 'A, C', 'A, C', 'diverged, 1 and 1 different commits'],
          ['You `git pull --rebase`', 'A, C, B\'', 'A, C', 'A, C', 'ahead by 1'],
          ['You `git push`', 'A, C, B\'', 'A, C, B\'', 'A, C, B\'', 'up to date'],
        ] },
        { t: 'p', text: 'The third row is worth pausing on. `git status` never contacts the server. "Up to date" only means "up to date with what I knew last time I asked".' },
        { t: 'table', title: 'Symptom, cause, fix', head: ['Message', 'Cause', 'Fix'], rows: [
          ['`Permission denied (publickey)`', 'SSH key not added to GitHub or not loaded', 'Run `ssh -T git@github.com`, re-add the key'],
          ['`Authentication failed` over HTTPS', 'An account password or expired token was used', '`gh auth login`, or create a new token'],
          ['`remote origin already exists`', 'The nickname is taken', '`git remote set-url origin <url>`'],
          ['`refusing to merge unrelated histories`', 'The GitHub repo was created with its own README', 'Safest for beginners: create an empty repo and push into that'],
          ['`src refspec main does not match any`', 'No commit yet, or the branch has another name', 'Commit first, check `git branch`'],
          ['Commits do not show on your profile', 'The commit email is not on your account', 'Add the email in GitHub settings'],
        ] },
        { t: 'h', text: 'Fork and pull request: contributing to someone else\'s project' },
        { t: 'p', text: 'You usually cannot push to a project you do not own. So you **fork** it (your personal copy on GitHub), clone *your* fork, make a branch, push there, and open a **pull request (PR)** asking the owners to merge your branch into theirs. This is how almost all open source works.' },
        { t: 'hand', text: '**Fork** happens on GitHub: your own online copy of someone\'s project. **Clone** happens on your machine: a download of a repository. For open source you usually do both, in that order. `origin` is then your fork and `upstream` is the original.' },
        { t: 'diagram', kind: 'seq', title: 'Fork + PR flow', actors: ['Upstream repo', 'Your fork', 'Your laptop'],
          messages: [
            { from: 1, to: 0, text: '1. Fork (copy on GitHub)' },
            { from: 2, to: 1, text: '2. git clone your fork', dashed: true },
            { from: 2, to: 2, text: '3. branch, edit, commit' },
            { from: 2, to: 1, text: '4. git push origin fix-typo' },
            { from: 1, to: 0, text: '5. Open pull request' },
            { from: 0, to: 0, text: '6. Review + merge' },
            { from: 0, to: 2, text: '7. git pull upstream main', dashed: true },
          ] },
        { t: 'code', lang: 'bash', title: 'Keep your fork in sync', code: `git remote add upstream https://github.com/original-owner/todo-app.git
git fetch upstream
git switch main
git merge --ff-only upstream/main
git push origin main`,
          notes: [
            { line: 1, text: 'upstream is the usual nickname for the original project you forked from.' },
            { line: 4, text: '--ff-only refuses to create a merge commit. If it fails, your main has stray commits; better to know.' },
          ] },
        { t: 'h', text: 'Pull requests the way professionals do them' },
        { t: 'p', text: 'A pull request is not only for forks. In a team you push a branch to the shared repository and open a PR into `main`, so a teammate can review it first. Many projects also run automatic checks on every PR, called **CI** (continuous integration, covered in the last lecture).' },
        { t: 'steps', items: [
          { title: 'Branch from fresh main', text: 'One PR = one purpose. `git switch -c fix/empty-cart-crash`.' },
          { title: 'Push and open the PR', text: 'Title in the same style as a commit. Describe **what**, **why**, how to test, and add screenshots for UI. Link the issue with "Closes #42".' },
          { title: 'Self-review first', text: 'Read your own diff on GitHub before asking others. You will catch debug logs and stray files.' },
          { title: 'CI runs, reviewers comment', text: 'Fix failing checks. Push more commits to the same branch; the PR updates automatically.' },
          { title: 'Merge', text: 'Maintainer picks Merge commit, Squash, or Rebase. Then delete the branch.' },
        ] },
        { t: 'compare', left: { title: 'Reviewing like a jerk', tone: 'bad', items: ['"This is wrong."', 'Nitpicks without saying what matters', 'Demands rewrite style in your taste', 'Approves without reading'] }, right: { title: 'Reviewing like a teammate', tone: 'good', items: ['"Could this be null when cart is empty? A guard here would avoid the crash."', 'Marks optional notes as "nit:"', 'Asks questions before assuming', 'Praises good solutions'] } },
        { t: 'callout', kind: 'tip', title: 'As the author', text: 'Keep PRs small (a few hundred lines; huge diffs get rubber-stamped). Do not take comments personally: the review is about code, not you. Reply to each comment (done / disagree because ...), and re-request review after pushing changes.' },
        { t: 'table', title: 'GitHub merge button options', head: ['Option', 'Result on main', 'Pick when'], rows: [
          ['Create a merge commit', 'All commits + merge commit (`--no-ff`)', 'You want the full branch history'],
          ['Squash and merge', 'ONE commit with the PR title', 'Branch has noisy WIP commits (very common)'],
          ['Rebase and merge', 'Each commit replayed linearly, no merge commit', 'Commits are clean and meaningful'],
        ] },
        { t: 'h', text: 'Issues, labels and linking' },
        { t: 'p', text: '**Issues** are GitHub\'s tracker for bugs, tasks and ideas. Good issues have a clear title, steps to reproduce, expected vs actual behaviour. Use labels (`bug`, `good first issue`), assignees, and milestones. Writing "Closes #42" or "Fixes #42" in a PR description auto-closes the issue when merged. Also see `README.md`, `CONTRIBUTING.md`, `LICENSE` and `CODEOWNERS` as the project\'s front door. For your portfolio, a pinned repo with a clear README matters more than you think.' },
        { t: 'quiz', q: 'What is the safest way to see what teammates pushed without changing your local branch?', options: ['git pull', 'git fetch', 'git merge origin/main', 'git clone again'], answer: 1, why: 'fetch only updates remote-tracking branches like origin/main. Your own branch and files stay untouched.' },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Push a practice repo to GitHub. Edit `README.md` on the GitHub website and commit there. Back on your computer run `git fetch`, then `git status`, then `git pull`. A correct result: status reports your branch is behind `origin/main` by 1 commit, and after pulling your local README shows the web edit.' },
        { t: 'qa', title: 'Interview corner', items: [
          { q: 'Difference between fork and clone?', a: 'Clone copies a repo to your machine. Fork creates a new copy on GitHub under your account (server side) and links it to the original, enabling pull requests. You usually fork first and then clone your fork.' },
          { q: 'Why was my push rejected with "non-fast-forward"?', a: 'The remote branch has commits you do not have. Fetch and integrate (pull --rebase or merge), then push. Do not force push on shared branches.' },
          { q: 'SSH vs HTTPS for GitHub?', a: 'Both work. HTTPS needs a PAT or credential helper; SSH uses key pairs and is convenient once set up. Pick one per machine and stay consistent.' },
        ] },
        { t: 'keypoints', items: [
          '`origin` is the default remote; `origin/main` is your local bookmark of it.',
          '`fetch` is safe and read-only; `pull` = fetch + integrate; `push -u` publishes and sets tracking.',
          'Use SSH keys or a PAT. Never commit private keys or tokens.',
          'Contribute via fork, branch, push to your fork, open a PR; keep fork synced via `upstream`.',
          'Small PRs with a clear description; review the code, be kind, respond to every comment.',
          'Link issues with "Closes #N"; choose squash, merge or rebase on merge deliberately.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 7
    {
      id: 'rebase-vs-merge', title: 'Rebase vs merge: tidy history, safely', minutes: 18, part: 'Part 4 · Rewriting and repairing history',
      summary: 'What rebase actually does to your commits, interactive rebase for cleaning up, and the golden rule that keeps you out of trouble.',
      blocks: [
        { t: 'h', text: 'Two ways to integrate' },
        { t: 'p', text: 'Your feature branch is behind `main`. You want the latest `main` changes in your branch. **Merge** ties the two histories together with a new merge commit. **Rebase** *replays* your commits on top of the new tip of `main`, as if you had started your work today.' },
        { t: 'diagram', kind: 'graph', title: 'Before: feature has diverged', caption: 'main moved on (C3, C4) after feature branched from C2.',
          nodes: [
            { id: 'c1', label: 'C1', x: 6, y: 50, tone: 'gray' },
            { id: 'c2', label: 'C2', x: 22, y: 50, tone: 'gray' },
            { id: 'c3', label: 'C3', x: 40, y: 75, tone: 'gray' },
            { id: 'c4', label: 'C4', x: 58, y: 75, tone: 'green' },
            { id: 'f1', label: 'F1', x: 40, y: 25, tone: 'gray' },
            { id: 'f2', label: 'F2', x: 58, y: 25, tone: 'amber' },
          ],
          edges: [{ from: 'c2', to: 'c1', directed: true }, { from: 'c3', to: 'c2', directed: true }, { from: 'c4', to: 'c3', directed: true }, { from: 'f1', to: 'c2', directed: true }, { from: 'f2', to: 'f1', directed: true }] },
        { t: 'diagram', kind: 'graph', title: 'After git rebase main (on feature)', caption: 'F1 and F2 are COPIED as F1\' and F2\' on top of C4. Same changes, brand-new hashes. The originals are abandoned.',
          nodes: [
            { id: 'c1', label: 'C1', x: 6, y: 50, tone: 'gray' },
            { id: 'c2', label: 'C2', x: 20, y: 50, tone: 'gray' },
            { id: 'c3', label: 'C3', x: 34, y: 50, tone: 'gray' },
            { id: 'c4', label: 'C4', x: 48, y: 50, tone: 'green' },
            { id: 'f1', label: "F1'", x: 64, y: 50, tone: 'amber' },
            { id: 'f2', label: "F2'", x: 80, y: 50, tone: 'amber' },
            { id: 'old', label: 'old F1, F2 (orphaned)', x: 42, y: 15, tone: 'red' },
          ],
          edges: [{ from: 'c2', to: 'c1', directed: true }, { from: 'c3', to: 'c2', directed: true }, { from: 'c4', to: 'c3', directed: true }, { from: 'f1', to: 'c4', directed: true }, { from: 'f2', to: 'f1', directed: true }, { from: 'old', to: 'c2', directed: true }] },
        { t: 'hand', text: 'Rebase does not move your commits. It **re-makes** them: it takes each change you made and applies it again on top of the new base, producing new commits with new hashes. That is why anyone holding the old ones ends up confused.' },
        { t: 'code', lang: 'bash', title: 'Rebase your branch onto latest main', code: `git switch feature/add-search
git fetch origin
git rebase origin/main
git log --oneline --graph -5`,
          notes: [
            { line: 2, text: 'Get the newest remote state first (see the GitHub lecture). No remote? Skip this and run git rebase main.' },
            { line: 3, text: 'Replay my commits on top of origin/main. Conflicts are resolved one commit at a time.' },
            { line: 4, text: 'Result: one straight line.' },
          ],
          output: `Successfully rebased and updated refs/heads/feature/add-search.
* b14d00d Add search tests
* 9503260 Add search box
* ce53bb5 Fix navbar overflow
* ba1fa00 Update dependencies
* dd03042 Add README` },
        { t: 'table', title: 'Merge vs rebase', head: ['', 'Merge', 'Rebase'], rows: [
          ['History', 'Preserves exactly what happened, with merge commits', 'Linear and tidy, but rewritten'],
          ['Commit hashes', 'Unchanged', '**New hashes** for replayed commits'],
          ['Conflicts', 'Resolve once', 'May resolve per replayed commit'],
          ['Safe on shared branches?', '**Yes**', '**No**: it rewrites history'],
          ['Typical use', 'Merging a finished PR into main', 'Updating your own local feature branch; cleaning commits'],
          ['Undo (next lecture)', '`git revert -m 1 <merge>`', '`git reset --hard ORIG_HEAD` or reflog'],
        ] },
        { t: 'callout', kind: 'warn', title: 'The golden rule of rebase', text: '**Never rebase commits that other people already have** (pushed shared branches such as main or a teammate\'s branch). You would create duplicate, diverging versions of the same commits and make their lives miserable. Rewrite only history that is private to you.' },
        { t: 'hand', text: "Easy way to remember it: rebase = \"clean up your own house\", merge = \"visit someone else's house and combine\". Rebase on your private branch, merge on shared ones." },
        { t: 'h', text: 'Interactive rebase: edit your own story' },
        { t: 'p', text: 'Before opening a PR you often have commits like "wip", "typo", "fix again". `git rebase -i` lets you reorder, squash, reword or drop them. `HEAD~1` means "one commit before the current one", so `HEAD~4` is four back, and rebasing from there covers your last 4 commits. The list shows the **oldest first**.' },
        { t: 'code', lang: 'bash', title: 'Clean up the last four commits', code: `git rebase -i HEAD~4`,
          output: `pick 2b3c4d5 Add search box
pick 8e9f0a1 wip
pick 4c5d6e7 fix typo in search box
pick 3a4b5c6 Add search tests

# Commands:
# p, pick   = use commit
# r, reword = use commit, but edit the message
# e, edit   = use commit, but stop for amending
# s, squash = meld into previous commit
# f, fixup  = like squash, but discard this commit's message
# d, drop   = remove commit` },
        { t: 'p', text: 'Edit the list in your editor. Change the word at the start of a line, save, close. For example, fold the two small fixes into the first commit:' },
        { t: 'code', lang: 'text', title: 'The edited todo list', code: `pick 2b3c4d5 Add search box
fixup 8e9f0a1 wip
fixup 4c5d6e7 fix typo in search box
pick 3a4b5c6 Add search tests`,
          notes: [
            { line: 2, text: 'fixup melts this commit into the one above and throws away its message.' },
            { line: 3, text: 'Order matters: a commit can only squash into the line above it.' },
          ] },
        { t: 'callout', kind: 'tip', title: 'Autosquash workflow', text: 'While working, commit corrections with `git commit --fixup <hash>`. Later, `git rebase -i --autosquash main` arranges and marks them automatically. Very clean.' },
        { t: 'analogy', title: 'In real life', text: 'You wrote notes on page 10 of a shared report. Meanwhile pages 10 to 12 were added by others. **Merge** staples your pages and theirs together and records that they were joined. **Rebase** copies your notes out again, neatly, after their page 12, as if you had written them today.' },
        { t: 'h', text: 'Walkthrough: what the replay does' },
        { t: 'p', text: 'Your branch has F1 and F2. `main` gained C3 and C4. When you run `git rebase main` from the feature branch, this happens.' },
        { t: 'diagram', kind: 'flow', title: 'git rebase main, step by step', direction: 'col', steps: [{ label: 'Find where the branches split: C2', sub: 'amber' }, { label: 'Set your commits F1 and F2 aside', sub: 'gray' }, { label: 'Move the starting point to C4', sub: 'cyan' }, { label: 'Apply the change from F1: new commit F1\'', sub: 'violet' }, { label: 'Apply the change from F2: new commit F2\'', sub: 'violet' }, { label: 'Point your branch at F2\'', sub: 'green' }] },
        { t: 'table', title: 'Who has what afterwards', head: ['Item', 'Before', 'After'], rows: [
          ['`main`', 'C4', 'C4 (rebase never moved it)'],
          ['your branch', 'F2', 'F2\''],
          ['F1 and F2', 'on your branch', 'no branch points to them, still in the reflog for a while'],
          ['Parent of your first commit', 'C2', 'C4'],
        ] },
        { t: 'h', text: 'When a rebase goes wrong mid-way' },
        { t: 'steps', items: [
          { title: 'Conflict stops the rebase', text: 'Git says "CONFLICT" and "could not apply <hash>". You are in the middle of a rebase, with HEAD temporarily detached.' },
          { title: 'Fix, then continue', text: 'Edit files, `git add` them, then `git rebase --continue`. Do NOT run `git commit` here.' },
          { title: 'Skip or bail out', text: '`git rebase --skip` drops the troublesome commit. `git rebase --abort` returns everything to how it was before you started.' },
        ] },
        { t: 'callout', kind: 'info', title: 'In a conflict, "ours" and "theirs" flip', text: 'During a **rebase**, "ours" is the branch you are rebasing ONTO (e.g. main) and "theirs" is YOUR commit being replayed. In a merge it is the opposite. Do not trust the words; read the diff.' },
        { t: 'quiz', q: 'You are halfway through a rebase with conflicts and want your branch back as it was before. What do you run?', options: ['`git rebase --continue`', '`git commit --amend`', '`git rebase --abort`', '`git pull`'], answer: 2, why: 'abort cancels the whole rebase and restores the original branch. continue would carry on replaying the commits.' },
        { t: 'h', text: 'Pushing after a rebase' },
        { t: 'p', text: 'Since rebase created new commits, pushing a previously-pushed branch will be rejected. If (and only if) the branch is yours, force the push the careful way.' },
        { t: 'compare', left: { title: 'git push --force', tone: 'bad', items: ['Overwrites remote blindly', 'Destroys a teammate\'s new commits if they pushed in the meantime'] }, right: { title: 'git push --force-with-lease', tone: 'good', items: ['Refuses if the remote branch moved since your last fetch', 'Same result when you are truly alone on the branch', 'Make it your default habit'] } },
        { t: 'hand', text: 'Plain `--force` says "replace the remote with mine, whatever is there". `--force-with-lease` says "replace it only if it still looks like the last time I checked". If a teammate pushed meanwhile, the second one refuses.' },
        { t: 'quiz', q: 'You rebased a branch that you had already pushed and a teammate was also using. What is the likely outcome?', options: ['Nothing, rebase is invisible', 'Duplicate commits and painful conflicts for the teammate', 'Git blocks the rebase', 'The remote branch auto-updates'], answer: 1, why: 'Rebase created new commits with new hashes. Your teammate still has the old ones, so their history diverges from the rewritten branch.' },
        { t: 'table', title: 'Symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['The same commit appears twice in the log', 'Shared commits were rebased and both versions merged', 'Agree who rebased, reset to one version, re-apply the missing work'],
          ['Conflicts again and again', 'Many small commits touch the same lines', 'Squash them first, or use merge. `git config --global rerere.enabled true` remembers resolutions'],
          ['`cannot rebase: You have unstaged changes`', 'The working folder is not clean', 'Commit or stash, then rebase'],
          ['Push rejected after a rebase', 'History was rewritten', 'If the branch is yours alone, `git push --force-with-lease`'],
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'In a practice repo, make a branch with three commits (one of them called "wip"), add one commit on `main`, then rebase the branch onto `main` and fold "wip" into the commit before it with `git rebase -i main`. A correct result: `git log --oneline --graph --all` shows one straight line, your branch two commits above `main`, and no "wip".' },
        { t: 'qa', title: 'Interview corner', items: [
          { q: 'Merge or rebase: which do you prefer?', a: 'Rebase locally to keep my own feature branch current and tidy before review; merge (or squash-merge) via the PR into shared branches. Never rewrite public history. The honest answer is "it depends on team convention".' },
          { q: 'Why do rebased commits get new hashes?', a: 'A commit hash covers its parent hash, tree, and metadata. Moving a commit onto a new parent changes its content, so the hash changes.' },
          { q: 'Difference between squash and fixup in interactive rebase?', a: 'Both fuse a commit into the previous one. Squash lets you combine the messages; fixup discards the fused commit\'s message.' },
        ] },
        { t: 'keypoints', items: [
          'Rebase replays commits onto a new base: linear history, new hashes.',
          'Merge preserves history truthfully; rebase rewrites it.',
          'Golden rule: never rebase shared/public commits.',
          '`rebase -i` with pick/reword/squash/fixup/drop cleans a PR before review.',
          'Mid-rebase: fix, `add`, `rebase --continue` (or `--skip` / `--abort`).',
          'After rebasing pushed work use `--force-with-lease`, never plain `--force`.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 8
    {
      id: 'undoing-things', title: 'Undoing things safely', minutes: 24, part: 'Part 4 · Rewriting and repairing history',
      summary: 'restore, reset (soft, mixed, hard), revert, amend, stash, cherry-pick and the reflog that saves you when everything looks lost.',
      blocks: [
        { t: 'h', text: 'Pick the right undo for the situation' },
        { t: 'p', text: 'Git has many undo tools, and beginners panic because they cannot tell which one to use. The question to ask is: **where is the mistake?** In the working directory, in the staging area, in a local commit, or in a commit already pushed? "Rewrites history" below means that existing commits get replaced or removed from the branch, which is only safe while nobody else has them. `HEAD~1` means one commit before the current one.' },
        { t: 'table', title: 'Which undo do I need?', head: ['Situation', 'Command', 'Rewrites history?'], rows: [
          ['Discard edits to a file (unstaged)', '`git restore file`', 'No'],
          ['Unstage a file but keep edits', '`git restore --staged file`', 'No'],
          ['Fix the last commit message / add a forgotten file', '`git commit --amend`', 'Yes (last commit)'],
          ['Undo last local commit, keep the work', '`git reset --soft HEAD~1`', 'Yes'],
          ['Undo commits AND throw away the work', '`git reset --hard <hash>`', 'Yes'],
          ['Undo a commit that is already pushed/shared', '`git revert <hash>`', '**No** (adds a new commit)'],
          ['Park unfinished work for a moment', '`git stash`', 'No'],
          ['Copy one commit onto this branch', '`git cherry-pick <hash>`', 'No'],
          ['Recover "lost" commits or a deleted branch', '`git reflog`', 'No'],
        ] },
        { t: 'diagram', kind: 'flow', title: 'Choosing an undo: ask these in order', direction: 'col', steps: [{ label: 'Not committed yet?', sub: 'restore, or stash to keep it', tone: 'cyan' }, { label: 'Committed, but not pushed?', sub: 'amend or reset', tone: 'violet' }, { label: 'Already pushed or shared?', sub: 'revert', tone: 'amber' }, { label: 'Commits seem to have vanished?', sub: 'reflog', tone: 'red' }] },
        { t: 'h', text: 'restore: files in the working tree and index' },
        { t: 'code', lang: 'bash', title: 'Throwing away or unstaging changes', code: `git restore app.js
git restore --staged app.js
git restore --source=HEAD~2 app.js
git clean -n
git clean -fd`,
          notes: [
            { line: 1, text: 'DANGER: discards uncommitted edits to app.js permanently. Git cannot get them back.' },
            { line: 2, text: 'Safe: moves app.js out of staging, your edits remain.' },
            { line: 3, text: 'Bring back the version of the file from 2 commits ago.' },
            { line: 4, text: '-n is a dry run. ALWAYS preview before deleting untracked files.' },
            { line: 5, text: '-f force, -d directories. Deletes untracked files for good.' },
          ] },
        { t: 'callout', kind: 'mistake', title: 'Uncommitted work has no safety net', text: 'Git can recover anything that was **committed** (even if you deleted it). Edits that were never staged or committed are not in the object database. `restore`, `reset --hard` and `clean` on them are final. When unsure, commit or stash first.' },
        { t: 'h', text: 'amend: fix the last commit' },
        { t: 'code', lang: 'bash', title: 'Forgot a file, typo in message', code: `git commit -m "Add profile pagee"
git add profile.css
git commit --amend -m "Add profile page"
git commit --amend --no-edit`,
          notes: [
            { line: 3, text: 'Replaces the last commit with a new one (new hash) including newly staged files and the new message.' },
            { line: 4, text: 'Keep the message, just add what is staged.' },
          ] },
        { t: 'hand', text: "Amend only while the commit hasn't been pushed yet. If it has been pushed, amend = history rewrite = trouble with your teammates." },
        { t: 'h', text: 'reset: move the branch pointer' },
        { t: 'p', text: '`git reset <commit>` moves the current branch to that commit. The three flavours differ in what they do to the other two zones. This is **the** classic interview question.' },
        { t: 'diagram', kind: 'cells', title: 'What reset --soft / --mixed / --hard touch', caption: 'Reading left to right: branch pointer, staging area, working directory. Marked cells are reset to the target commit.',
          rows: [
            { label: '--soft', cells: ['branch moves', 'staging kept', 'files kept'], highlight: [0] },
            { label: '--mixed (default)', cells: ['branch moves', 'staging RESET', 'files kept'], highlight: [0, 1] },
            { label: '--hard', cells: ['branch moves', 'staging RESET', 'files RESET'], highlight: [0, 1, 2] },
          ] },
        { t: 'hand', text: 'Imagine three places holding your work: history, staging, and your files. `--soft` rewinds history only, so changes sit ready to commit. `--mixed` (the default) also empties staging, so changes sit in your files. `--hard` rewinds all three, and your edits are gone from view.' },
        { t: 'code', lang: 'bash', title: 'Three resets, one after another', code: `git log --oneline
git reset --soft HEAD~1
git status -s
git reset HEAD~1
git status -s
git reset --hard HEAD~1`,
          notes: [
            { line: 2, text: 'Last commit is undone, its changes remain STAGED. Ideal for "oops, combine these into one commit".' },
            { line: 4, text: 'Mixed: changes remain in files but are unstaged. Re-stage selectively.' },
            { line: 6, text: 'Hard: files are forced to match the target. Uncommitted edits to tracked files are lost.' },
          ],
          output: `96a051e Add search limit
82fc1e3 Add search box
7045dc6 Add search file
96ec523 Add README
M  search.js
Unstaged changes after reset:
M	search.js
 M search.js
HEAD is now at 96ec523 Add README` },
        { t: 'callout', kind: 'warn', title: 'Never reset published history', text: 'Resetting a branch that others have pulled forces everybody to untangle it. For anything pushed, use **revert**.' },
        { t: 'h', text: 'revert: the safe, public undo' },
        { t: 'p', text: '`git revert` leaves history alone and adds a **new commit that applies the opposite changes**. Everyone can pull it normally, and the record shows both the mistake and the fix.' },
        { t: 'hand', text: '**reset** is tearing pages out of a diary. **revert** is writing a new line that says "ignore what I wrote on Tuesday". If others already have a copy of your diary, only the second one keeps everyone consistent.' },
        { t: 'code', lang: 'bash', title: 'Revert a bad commit and a bad merge', code: `git revert 9d3f4a1
git revert --no-edit HEAD
git revert -m 1 5e6f7a8`,
          notes: [
            { line: 1, text: 'Creates "Revert ..." commit. Works on any commit in history, not just the latest.' },
            { line: 2, text: 'Revert the latest commit and accept the default message.' },
            { line: 3, text: 'Reverting a MERGE commit needs -m 1: choose which parent is the mainline to keep (usually 1 = the branch you merged into).' },
          ],
          output: `[main 8fbfee6] Revert "Add cache layer"
 1 file changed, 1 deletion(-)
 delete mode 100644 cache.js` },
        { t: 'callout', kind: 'info', title: 'Merging a reverted branch again', text: 'Git still considers a reverted merge as merged, so merging the same branch again will not bring the changes back. First revert the revert commit, then continue.' },
        { t: 'h', text: 'stash: put work on a shelf' },
        { t: 'p', text: 'Boss messages: "urgent bug on main". You are halfway through something and cannot commit. `git stash` saves your uncommitted changes on a stack and gives you a clean working tree.' },
        { t: 'code', lang: 'bash', title: 'Stash workflow', code: `git stash push -m "search box wip"
git switch -c hotfix/login-crash main
git switch feature/add-search
git stash list
git stash pop`,
          notes: [
            { line: 1, text: 'Saves tracked changes with a label. Add -u to include untracked (new) files.' },
            { line: 2, text: 'Create the fix branch from main. Fix, commit and share it here.' },
            { line: 4, text: 'A stack of shelves, newest is stash@{0}.' },
            { line: 5, text: 'pop = bring back the newest stash AND remove it from the list.' },
          ],
          output: `Saved working directory and index state On feature/add-search: search box wip
Switched to a new branch 'hotfix/login-crash'
Switched to branch 'feature/add-search'
stash@{0}: On feature/add-search: search box wip
... (pop then prints git status and "Dropped refs/stash@{0}")` },
        { t: 'table', title: 'More stash commands', head: ['Command', 'What it does'], rows: [
          ['`git stash apply stash@{1}`', 'Bring back a chosen stash but keep it in the list'],
          ['`git stash drop stash@{0}`', 'Throw one stash away'],
          ['`git stash show -p`', 'See the changes inside the newest stash'],
        ] },
        { t: 'h', text: 'cherry-pick: take just one commit' },
        { t: 'p', text: 'You fixed a bug on a feature branch, and `main` needs that fix right now without the rest of the feature. `cherry-pick` copies one commit onto your current branch (as a new commit with a new hash).' },
        { t: 'code', lang: 'bash', title: 'Cherry-pick', code: `git switch main
git cherry-pick 8e9f0a1
git cherry-pick A..B
git cherry-pick -x 8e9f0a1
git cherry-pick --abort`,
          notes: [
            { line: 2, text: 'Copies that commit here. Conflicts are possible and resolved like a merge.' },
            { line: 3, text: 'A range (excludes A, includes B).' },
            { line: 4, text: '-x appends "(cherry picked from ...)" to the message, useful for hotfix backports.' },
          ] },
        { t: 'h', text: 'reflog: the black box recorder' },
        { t: 'p', text: 'Git quietly records every time HEAD moves (commits, resets, checkouts, rebases) in the **reflog**. It is local to your machine. By default Git keeps entries for 90 days, but only 30 days for commits that are no longer part of the branch, which is exactly the "lost" kind. If you reset the wrong way or deleted a branch, the commits are usually still in the database; the reflog is how you find their hashes.' },
        { t: 'code', lang: 'bash', title: 'Oops: I did reset --hard too far', code: `git reset --hard HEAD~3
git reflog
git reset --hard 1bc758f
git switch -c rescued 1bc758f`,
          notes: [
            { line: 1, text: 'Three commits "vanish" from git log.' },
            { line: 2, text: 'HEAD@{n} entries: find the state BEFORE the mistake.' },
            { line: 3, text: 'Jump back. Committed work is restored fully.' },
            { line: 4, text: 'Safer alternative: just attach a new branch to the lost commit.' },
          ],
          output: `b3b1eef HEAD@{0}: reset: moving to HEAD~3
1bc758f HEAD@{1}: commit: Add search tests
32aede7 HEAD@{2}: commit: Add search box
75a7b41 HEAD@{3}: commit: Add search file
b3b1eef HEAD@{4}: commit (initial): Add README` },
        { t: 'analogy', title: "In real life", text: "The reflog is like CCTV footage. You hid something (reset), but the camera recorded when and what happened. By watching the footage you can tell where things used to be. Just remember the footage lives only on **your** laptop, not on the remote, and it expires after a few weeks or months." },
        { t: 'h', text: 'bisect: find the commit that broke it' },
        { t: 'p', text: 'It worked last week, it is broken today, and there are 100 commits in between. `git bisect` does a **binary search**: it checks out the middle commit, you say good or bad, and it halves the range. About 7 checks cover 100 commits.' },
        { t: 'code', lang: 'bash', title: 'Hunting a bug', code: `git bisect start
git bisect bad
git bisect good v1.1.0
git bisect good
git bisect reset`,
          notes: [
            { line: 2, text: 'The current commit is broken.' },
            { line: 3, text: 'This older point worked. A commit ID or a tag (a release name) both work.' },
            { line: 4, text: 'Test what Git checked out, then answer good or bad. Repeat until it names the culprit.' },
            { line: 5, text: 'Finish and return to where you started.' },
          ] },
        { t: 'quiz', q: 'A buggy commit is already on origin/main and teammates have pulled it. What should you do?', options: ['git reset --hard HEAD~1 then force push', 'git revert <hash> and push normally', 'git commit --amend', 'Delete the repo and re-clone'], answer: 1, why: 'Revert adds a new inverse commit, so shared history stays intact and everyone can just pull.' },
        { t: 'quiz', q: 'You ran git reset --hard and lost three COMMITTED changes. Best first move?', options: ['Re-write the code from memory', 'git reflog and reset back to the old hash', 'git stash pop', 'Nothing can be done'], answer: 1, why: 'Committed work stays in the object database; reflog lists where HEAD used to be.' },
        { t: 'analogy', title: 'Before you run anything risky', text: 'Make a bookmark. `git branch backup` costs nothing and points at your current commit. If the reset or rebase goes wrong, your committed work is still there under that name.' },
        { t: 'table', title: 'Check before you destroy', head: ['Before running', 'Look with', 'You are checking'], rows: [
          ['`git restore file`', '`git diff file`', 'What you are about to lose'],
          ['`git clean -fd`', '`git clean -n`', 'Which files would be deleted'],
          ['`git reset --hard`', '`git status` and `git log --oneline -5`', 'Uncommitted edits, and where you will land'],
          ['`git push --force-with-lease`', '`git log origin/main..HEAD` and `HEAD..origin/branch`', 'What will be added and what would be removed'],
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'In a practice repo make three commits. Run `git reset --hard HEAD~2`, confirm with `git log` that two commits are gone, then bring them back using only `git reflog`. A correct result: `git log --oneline` lists all three commits again with the same IDs as before.' },
        { t: 'qa', title: 'Interview corner', items: [
          { q: 'Reset vs revert?', a: 'Reset moves the branch pointer (rewrites history; fine locally). Revert creates a new commit that undoes an old one (history preserved; the right choice for pushed commits).' },
          { q: 'Explain soft, mixed and hard reset.', a: 'All three move the branch to the target commit. Soft leaves index and working tree alone, mixed (default) resets the index but keeps files, hard resets index and working tree, discarding uncommitted changes.' },
          { q: 'Can you recover a deleted branch?', a: 'Yes, if its commits were not garbage collected: find the tip hash in `git reflog` and run `git branch name <hash>`.' },
        ] },
        { t: 'keypoints', items: [
          '`restore` fixes files/staging; `amend` fixes the last commit; `reset` moves the branch; `revert` adds an inverse commit.',
          '`reset --soft/--mixed/--hard` differ only in how far down the three zones they reset.',
          'Pushed commits: revert. Local-only commits: reset or amend is fine.',
          '`stash` shelves uncommitted work; `cherry-pick` copies single commits.',
          '`reflog` rescues committed work after bad resets, rebases and deleted branches.',
          'Uncommitted changes destroyed by `restore`, `reset --hard` or `clean` cannot be recovered.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 9
    {
      id: 'team-workflows-interviews', title: 'Team workflows, CI and interview prep', minutes: 24, part: 'Part 5 · In the real world',
      summary: 'GitHub Flow, trunk-based development, Conventional Commits, branch protection, GitHub Actions, plus the disaster-recovery cheat sheet and interview Q&A.',
      blocks: [
        { t: 'h', text: 'Branching strategies in real teams' },
        { t: 'p', text: 'Git does not enforce a process. Teams choose one. You will meet these three most often, and an interviewer may ask which one you have used and why.' },
        { t: 'table', title: 'Workflow comparison', head: ['', 'GitHub Flow', 'Trunk-based', 'Git Flow'], rows: [
          ['Long-lived branches', '`main` only', '`main` only (trunk)', '`main` + `develop`'],
          ['Feature branches', 'Short, via PR', 'Very short (hours to 1-2 days) or none', 'Longer-lived'],
          ['Releases', 'Deploy `main` often', 'Deploy trunk continuously, feature flags hide unfinished work', 'Release and hotfix branches'],
          ['Best for', 'Web apps, most startups', 'High-performing CI/CD teams', 'Versioned software (mobile apps, libraries)'],
          ['Weakness', 'Needs good tests', 'Needs strong CI and discipline', 'Heavy, merge pain'],
        ] },
        { t: 'diagram', kind: 'flow', title: 'GitHub Flow in six steps', direction: 'row',
          steps: [
            { label: 'Branch', sub: 'from main', tone: 'cyan' },
            { label: 'Commit', sub: 'small and often', tone: 'violet' },
            { label: 'Open PR', sub: 'early, as draft ok', tone: 'amber' },
            { label: 'Review + CI', sub: 'checks pass', tone: 'pink' },
            { label: 'Merge', sub: 'squash or merge', tone: 'green' },
            { label: 'Deploy', sub: 'main is always shippable', tone: 'green' },
          ], edges: ['git switch -c', 'git push', 'discuss', 'approve', 'auto'] },
        { t: 'analogy', title: "In real life", text: "The main branch is a restaurant's **serving counter**: only finished, tasted food goes there. Feature branches are the separate kitchen stations where the food is made. A PR is the head chef's taste test. Only when it passes does the dish go to the counter." },
        { t: 'h', text: 'Conventional Commits' },
        { t: 'p', text: 'A light convention that gives commit messages a machine-readable shape: `type(scope): description`. Tools can then generate changelogs and decide version bumps automatically They follow **SemVer** (semantic versioning), where a version is `MAJOR.MINOR.PATCH`: a `fix` raises PATCH, a `feat` raises MINOR, a breaking change raises MAJOR.' },
        { t: 'table', title: 'Common types', head: ['Type', 'Meaning', 'Example'], rows: [
          ['`feat`', 'New feature', '`feat(cart): add coupon code field`'],
          ['`fix`', 'Bug fix', '`fix(auth): handle expired refresh token`'],
          ['`docs`', 'Documentation only', '`docs: explain env setup in README`'],
          ['`refactor`', 'Code change, no behaviour change', '`refactor(api): extract validation helper`'],
          ['`test`', 'Add or fix tests', '`test(cart): cover empty cart case`'],
          ['`chore` / `ci` / `build`', 'Tooling, pipelines, dependencies', '`ci: cache npm in workflow`'],
          ['`feat!` or `BREAKING CHANGE:` footer', 'Incompatible API change', '`feat(api)!: rename /users to /accounts`'],
        ] },
        { t: 'h', text: 'Protecting main' },
        { t: 'p', text: 'Nobody, including senior engineers, should push straight to `main`. In GitHub: **Settings > Branches** (or Rules > Rulesets) lets you require protections.' },
        { t: 'cards', items: [
          { title: 'Required reviews', text: 'At least 1 approving review before merge; optionally dismiss stale approvals on new pushes.' },
          { title: 'Required status checks', text: 'Tests, lint and build must pass in CI first.' },
          { title: 'Block force-push & deletion', text: 'Protects history from accidental rewrites.' },
          { title: 'CODEOWNERS', text: 'A file mapping paths to reviewers, e.g. /payments/ must be approved by the payments team.' },
        ] },
        { t: 'h', text: 'CI with GitHub Actions' },
        { t: 'p', text: '**Continuous Integration** means every push is automatically built and tested, so broken code is caught before it reaches `main`. GitHub Actions reads **YAML** files (a settings format that uses indentation) from `.github/workflows/`. A **workflow** is triggered by **events**, contains **jobs** that run on a fresh **runner** machine, and each job has ordered **steps**.' },
        { t: 'p', text: 'This example is for a JavaScript project, where `npm` is the tool that installs libraries and runs project scripts. In another language only the setup and `run` lines change.' },
        { t: 'code', lang: 'yaml', title: '.github/workflows/ci.yml', code: `name: CI

on:
  pull_request:
    branches: [main]
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: 24
          cache: npm
      - run: npm ci
      - run: npm run lint
      - run: npm test`,
          notes: [
            { line: 3, text: 'Triggers: run on every PR into main and on pushes to main.' },
            { line: 9, text: 'A job. Several jobs run in parallel unless you add needs:.' },
            { line: 10, text: 'GitHub gives you a clean Ubuntu VM each run.' },
            { line: 12, text: 'Reusable action that downloads your code onto the runner. Without it the machine is empty.' },
            { line: 17, text: 'npm cache speeds up installs.' },
            { line: 18, text: 'npm ci = clean, lockfile-exact install, built for CI.' },
            { line: 20, text: 'Non-zero exit code fails the job, and the PR gets a red cross.' },
          ] },
        { t: 'hand', text: 'Read the workflow file from the top: **when** to run (`on`), then **where** (a fresh, empty machine), then **what** (the steps). Because the machine starts empty every time, it must check out your code and install packages first. That also catches "works only on my laptop" problems.' },
        { t: 'callout', kind: 'warn', title: 'Secrets in CI', text: 'Store tokens and API keys under **Settings > Secrets and variables > Actions** and read them as `secrets.MY_KEY` in the workflow. Never write them in YAML. Also be careful: workflows from forked PRs do not get your secrets by default, and that is intentional.' },
        { t: 'h', text: 'What happens when you open a pull request' },
        { t: 'diagram', kind: 'seq', title: 'A PR from push to merge', actors: ['You', 'GitHub', 'CI runner', 'Reviewer'], messages: [
          { from: 0, to: 1, text: 'push branch, open PR' },
          { from: 1, to: 2, text: 'start the workflow' },
          { from: 2, to: 2, text: 'check out code, install, lint, test' },
          { from: 2, to: 1, text: 'pass or fail', dashed: true },
          { from: 1, to: 3, text: 'request review' },
          { from: 3, to: 0, text: 'comments', dashed: true },
          { from: 0, to: 1, text: 'push a fix' },
          { from: 1, to: 2, text: 'run the checks again' },
          { from: 3, to: 1, text: 'approve' },
          { from: 1, to: 1, text: 'merge allowed, branch protection satisfied' },
        ] },
        { t: 'table', title: 'When CI is red', head: ['Symptom', 'Likely cause', 'Fix'], rows: [
          ['Passes on your laptop, fails in CI', 'A file is not committed, or versions differ', 'Check `git status`, match the Node version, run `npm ci` locally'],
          ['`npm ci` fails at once', '`package.json` and the lock file disagree', 'Run `npm install`, commit the lock file'],
          ['`Missing script: "lint"`', 'The workflow runs a script you do not have', 'Add it to `package.json` or remove the step'],
          ['Works on Mac, fails on Ubuntu with "cannot find module"', 'File name capital letters do not match the import', 'Rename so they match exactly'],
          ['A secret is empty', 'The PR comes from a fork, or the name is misspelled', 'Check the name; do not hand secrets to untrusted forks'],
        ] },
        { t: 'h', text: 'Tags and releases' },
        { t: 'code', lang: 'bash', title: 'Mark a release', code: `git tag -a v1.2.0 -m "Release 1.2.0"
git push origin v1.2.0
git tag
git switch --detach v1.1.0`,
          notes: [
            { line: 1, text: 'Annotated tag: has author, date, message. Preferred for releases.' },
            { line: 2, text: 'Tags are NOT pushed by a normal git push. Push explicitly.' },
            { line: 4, text: 'Look around at the old release (detached HEAD, read-only exploring).' },
          ] },
        { t: 'p', text: 'Name release tags with SemVer. Here `v1.2.0` is a **tag**: a fixed name for one commit. GitHub can turn a tag into a **Release** page with notes and downloadable assets.' },
        { t: 'hand', text: 'A branch moves forward as you commit. A **tag** stays put. It is the label that says "this exact commit is what we shipped as 1.2.0", so you can return to it when a customer reports a bug in that version.' },
        { t: 'h', text: 'Disaster recovery cheat sheet' },
        { t: 'table', title: 'Screenshot this one', head: ['Disaster', 'Fix', 'Note'], rows: [
          ['Committed to the wrong branch (not pushed)', '`git switch correct-branch` then `git cherry-pick <hash>`; back on wrong branch `git reset --hard HEAD~1`', 'Or `git branch correct-branch` first, then reset the wrong one'],
          ['Typo in last commit message', '`git commit --amend -m "new msg"`', 'Only if not pushed'],
          ['Forgot to add a file to last commit', '`git add file && git commit --amend --no-edit`', 'Only if not pushed'],
          ['Want to undo last commit but keep work', '`git reset --soft HEAD~1`', 'Changes stay staged'],
          ['Bad commit already pushed to main', '`git revert <hash>` and push', 'Never reset shared history'],
          ['Ran `reset --hard`, lost commits', '`git reflog` then `git reset --hard <hash>`', 'Works for committed work only'],
          ['Deleted a branch by mistake', '`git reflog` then `git branch name <hash>`', 'Usually possible for at least 30 days'],
          ['Merge went sideways', '`git merge --abort` (in progress) or `git reset --hard ORIG_HEAD`', 'ORIG_HEAD = before the merge'],
          ['Rebase went sideways', '`git rebase --abort`, or reflog after finishing', ''],
          ['Pushed a secret (API key, .env)', '**Revoke/rotate it first**, then purge with `git filter-repo` (a separate install) or BFG, force push', 'Assume it is already compromised'],
          ['Committed huge file / node_modules', '`git rm -r --cached node_modules`, add to .gitignore; if pushed, purge with filter-repo', 'GitHub rejects files over 100 MB'],
          ['Push rejected (non-fast-forward)', '`git pull --rebase` then `git push`', 'Not `--force`'],
          ['Detached HEAD, made commits', '`git switch -c save-me`', 'Do it before switching away'],
          ['Need to switch branch with dirty tree', '`git stash push -u -m "wip"`', '`git stash pop` afterwards'],
          ['Wrong author email on commits', '`git commit --amend --reset-author` (last one) or interactive rebase', 'Fix config first'],
          ['Everything is a mess, want to match remote', '`git fetch && git reset --hard origin/main`', 'Throws away local work, last resort'],
        ] },
        { t: 'hand', text: "Pushed a secret? REVOKE the key first, clean the history later. Get the sequence wrong and the attacker is faster than you. This isn't a \"learning moment\" even for a fresher. It is an incident." },
        { t: 'h', text: 'A realistic end-to-end session' },
        { t: 'code', lang: 'bash', title: 'From ticket to merged PR', code: `git switch main && git pull
git switch -c feat/coupon-field
git add -p
git commit -m "feat(cart): add coupon code field"
git fetch origin && git rebase origin/main
git push -u origin feat/coupon-field
gh pr create --fill --reviewer ravi-k
git switch main && git pull
git branch -d feat/coupon-field`,
          notes: [
            { line: 1, text: 'Start from the freshest main.' },
            { line: 3, text: 'Stage deliberately; only related hunks.' },
            { line: 5, text: 'Sync with main before asking for review so CI tests the real combination.' },
            { line: 6, text: 'Publish the branch. If it was pushed before the rebase, add --force-with-lease.' },
            { line: 7, text: 'GitHub CLI (gh) opens the PR from the terminal; --fill reuses commit info.' },
            { line: 8, text: 'Run this and the next line only after the PR is merged.' },
            { line: 9, text: 'Delete the local branch (use the PR button for the remote one). After a squash merge Git may ask for -D.' },
          ],
          output: `Creating pull request for feat/coupon-field into main in acme/shop

https://github.com/acme/shop/pull/318` },
        { t: 'h', text: 'A repository that looks professional' },
        { t: 'diagram', kind: 'tree', title: 'What a team expects to find', root: { label: 'shop', children: [{ label: '.github', children: [{ label: 'workflows', sub: 'ci.yml' }, { label: 'pull_request_template.md', sub: 'checklist shown on every new PR' }, { label: 'CODEOWNERS', sub: 'who must review what' }] }, { label: 'src' }, { label: '.gitignore' }, { label: '.env.example', sub: 'variable names, no real values' }, { label: 'README.md', sub: 'what it is, how to run it, how to test it' }] }, caption: 'A reviewer or interviewer opening your portfolio project reads the README first, then the commit history.' },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Add the CI file above to a small JavaScript project on GitHub with a `test` script (and a `lint` script, or delete that step). Open a PR that deliberately breaks a test, then push a fix. A correct result: the PR shows a red cross first and a green tick after the fix, and with a rule requiring that check on `main` the merge button stays blocked while it is red.' },
        { t: 'h', text: 'Interview and practical Q&A' },
        { t: 'qa', title: 'Rapid fire (fresher level)', items: [
          { q: 'Explain git pull vs git fetch.', a: 'Fetch downloads remote changes and updates origin/* only. Pull is fetch followed by merge (or rebase) into the current branch, so it changes your files.' },
          { q: 'What does git stash do and when do you use it?', a: 'Saves uncommitted changes onto a stack and restores a clean tree, so you can switch context (hotfix, pull) and later `stash pop`.' },
          { q: 'How do you resolve a merge conflict?', a: 'Open conflicted files from `git status`, choose or combine the right code and delete markers, test, `git add`, then `git commit` (or `--continue`).' },
          { q: 'What is HEAD, and what is a detached HEAD?', a: 'HEAD is the pointer to your current position, normally a branch. Detached HEAD means it points straight at a commit; new commits are not on any branch until you create one.' },
          { q: 'git reset vs git revert?', a: 'Reset moves the branch pointer and rewrites history (private use). Revert adds a new commit undoing an older one (safe for shared branches).' },
          { q: 'What is cherry-pick?', a: 'Applying the change of one specific commit onto the current branch as a new commit. Used for hotfix backports.' },
          { q: '.gitignore: why is my ignored file still tracked?', a: 'Ignore rules only affect untracked files. Untrack with `git rm --cached <file>`, commit, and the rule starts working.' },
          { q: 'Squash and merge vs rebase and merge?', a: 'Squash combines the PR into one commit on main (simple history, loses granular commits). Rebase-and-merge replays each commit individually, linear without a merge commit.' },
          { q: 'How would you remove a password committed by mistake?', a: 'Rotate the credential immediately. Then rewrite history with git filter-repo or BFG, force push, and ask collaborators to re-clone. Also add the file to .gitignore and use env variables or a secrets manager.' },
          { q: 'What is the staging area?', a: 'An intermediate zone (the index) holding what will go into the next commit, allowing partial and well-organised commits.' },
        ] },
        { t: 'callout', kind: 'interview', title: 'Scenario they love', text: '"You pushed to main and the build is red for everyone. What do you do?" Good answer: tell the team, **revert** the bad commit (or the merge with `-m 1`) and push to restore main quickly, then fix forward on a branch and reopen a PR. Prefer revert over force-push, communicate, and add the missing test or CI check afterwards.' },
        { t: 'quiz', q: 'Which setting stops people from merging a PR whose tests are failing?', options: ['.gitignore', 'Required status checks in branch protection', 'git config user.name', 'A longer commit message'], answer: 1, why: 'Branch protection with required status checks blocks merge until the CI jobs succeed.' },
        { t: 'quiz', q: 'Which commit message follows Conventional Commits?', options: ['fixed stuff', 'Bug fix.', 'fix(auth): handle expired refresh token', 'FIX!!! login'], answer: 2, why: 'type(scope): description, imperative and specific.' },
        { t: 'keypoints', items: [
          'GitHub Flow (short branches + PRs + deploy main) fits most teams; trunk-based goes even shorter; Git Flow suits versioned releases.',
          'Conventional Commits (`feat`, `fix`, `docs`...) make history readable and tooling-friendly.',
          'Protect `main`: required reviews, required CI checks, no force-push.',
          'GitHub Actions: events trigger workflows, jobs run on runners, steps run in order; keep secrets in the secrets store.',
          'Know the rescue kit: `reflog`, `revert`, `reset --soft/--hard`, `stash`, `--abort` commands.',
          'Secret leaked: revoke first, clean history second.',
        ] },
      ],
    },
  ],
};
