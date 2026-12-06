export default {
  id: 'git-github', title: 'Git & GitHub', icon: '🌿', color: '#4ade80', desc: 'Version control, branching, PRs aur team workflow.', level: 'Beginner',
  lectures: [
    // ───────────────────────────────────────── 1
    {
      id: 'how-git-works', title: 'What Git is and how it stores your work', minutes: 18, part: 'Part 1 · Foundations',
      summary: 'Commits are snapshots, history is a graph, and HEAD is just a pointer. Get this and the rest of Git stops being scary.',
      blocks: [
        { t: 'h', text: 'Why version control exists' },
        { t: 'p', text: 'Every one of us has done it: `project_final.zip`, `project_final_v2.zip`, `project_final_v2_REAL.zip`. It works until two people edit the same file, or until you break something and cannot remember what the working version looked like.' },
        { t: 'p', text: 'A **version control system (VCS)** solves three problems at once. It keeps the **history** of every change (who, when, why). It lets many people **collaborate** on the same code without overwriting each other. And it gives you a **safety net**: you can always go back.' },
        { t: 'table', title: 'Local vs centralized vs distributed VCS', head: ['Type', 'Example', 'Where is history?', 'Offline work?', 'Weak point'], rows: [
          ['Local', 'RCS, copy-paste folders', 'Only your machine', 'Yes', 'No collaboration at all'],
          ['Centralized', 'SVN, Perforce', 'One central server', 'Very limited', 'Server down = nobody can commit'],
          ['**Distributed**', '**Git**, Mercurial', '**Every clone has the full history**', '**Yes, almost everything**', 'Steeper learning curve'],
        ] },
        { t: 'callout', kind: 'info', title: 'Git is not GitHub', text: "**Git** is the tool on your laptop (made by Linus Torvalds in 2005 for the Linux kernel). **GitHub** is a website that hosts Git repositories and adds pull requests, issues, and CI on top. GitLab, Bitbucket and Azure DevOps are GitHub's cousins. Interviewers love to check that you know the difference." },
        { t: 'h', text: 'Snapshots, not diffs' },
        { t: 'p', text: "Older systems stored each version as a list of *changes* (deltas). Git thinks differently: every commit is a **snapshot** of your whole project at that moment. If a file did not change, Git simply points to the previous identical copy instead of storing it again, so it stays small and fast." },
        { t: 'analogy', title: 'Real life me aise samjho', text: 'Socho tum shaadi ki photos kheench rahe ho. Har photo poore scene ka **snapshot** hai, sirf "kya badla" nahi. Album me photos ek ke baad ek lagi hain, aur har photo ke peeche likha hai kisne, kab, kyun khichi. Git ka history bilkul aisa album hai.' },
        { t: 'h', text: 'The object database: what lives inside .git' },
        { t: 'p', text: 'When you run `git init`, Git creates a hidden `.git` folder. That folder **is** the repository. Delete it and your project becomes a plain folder again. Inside is a simple key-value store: the key is a 40-character **SHA-1 hash** of the content, the value is the content (compressed).' },
        { t: 'cards', items: [
          { icon: '📄', title: 'blob', text: 'The raw contents of one file. No filename, no permissions, just bytes. Two identical files share one blob.' },
          { icon: '📁', title: 'tree', text: 'A directory listing: names, modes, and pointers to blobs or other trees.' },
          { icon: '📸', title: 'commit', text: 'Points to one top-level tree (the snapshot), to its parent commit(s), plus author, date, and message.' },
          { icon: '🏷️', title: 'tag (annotated)', text: 'A permanent, named pointer to a commit, with its own message. Used for releases like v1.2.0.' },
        ] },
        { t: 'diagram', kind: 'graph', title: 'One commit, as Git sees it', caption: 'A commit points to a tree; the tree points to blobs and sub-trees. Unchanged files are reused by later commits.',
          nodes: [
            { id: 'c', label: 'commit a1b2c3d', x: 10, y: 50, tone: 'violet' },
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
git cat-file -p HEAD^{tree}`,
          notes: [
            { line: 2, text: 'Creates the hidden .git folder. This IS the repo.' },
            { line: 6, text: 'Short form of history: 7-char hash + message.' },
            { line: 7, text: '-t prints the object TYPE of HEAD.' },
            { line: 8, text: '-p pretty-prints the commit object: tree, author, message.' },
            { line: 9, text: 'Follow the commit to its tree. You will see the blob for hello.txt.' },
          ],
          output: `Initialized empty Git repository in /home/asha/demo/.git/
[main (root-commit) 4f2a9c1] first commit
 1 file changed, 1 insertion(+)
 create mode 100644 hello.txt
4f2a9c1 first commit
commit
tree 8d1e0b7c5f0a3b6f2d9e4a1c7b8d0e2f3a4b5c6d
author Asha Rao <asha@example.com> 1733472000 +0530
committer Asha Rao <asha@example.com> 1733472000 +0530

first commit
100644 blob 5ab2f8a4323abf1c2e9d5b3f0a4c7d8e9f012345	hello.txt` },
        { t: 'hand', text: 'Hash ka koi bhi digit badlo toh poora object badal jata hai. Isiliye Git history ko chupke se tamper karna practically impossible hai. Ye integrity ki guarantee hai.', tone: 'violet' },
        { t: 'h', text: 'History is a graph (a DAG)' },
        { t: 'p', text: 'Each commit stores the hash of its **parent**. Follow the parents and you walk back through time. A normal commit has one parent, the first commit has none, and a **merge commit** has two. Arrows only go backwards and never form a loop, so the structure is a **directed acyclic graph (DAG)**.' },
        { t: 'diagram', kind: 'graph', title: 'A small repo history', caption: 'Arrows point from child to parent (Git only knows its parents). Branch names and HEAD are tiny labels stuck on commits.',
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
        { t: 'p', text: 'This is the idea that makes Git feel simple later. A **branch** is a 41-byte text file containing a commit hash. That is all. Creating a branch costs almost nothing, which is why Git users branch freely.' },
        { t: 'p', text: '**HEAD** is a pointer to "where you are now". Normally it points to a branch name (which points to a commit). When you commit, Git creates the new commit with the current commit as parent, then moves the *current branch* forward.' },
        { t: 'code', lang: 'bash', title: 'Branches are files', code: `cat .git/HEAD
cat .git/refs/heads/main
git branch feature/login
cat .git/refs/heads/feature/login`,
          notes: [
            { line: 1, text: 'HEAD usually holds a symbolic ref: which branch is checked out.' },
            { line: 2, text: 'The branch is nothing but a commit hash.' },
            { line: 3, text: 'New branch = one new tiny file. Instant.' },
          ],
          output: `ref: refs/heads/main
4f2a9c1e5d3b7a8c9f0e1d2c3b4a5968778695a4
4f2a9c1e5d3b7a8c9f0e1d2c3b4a5968778695a4` },
        { t: 'callout', kind: 'interview', title: 'Detached HEAD', text: 'If you checkout a commit hash or a tag (`git checkout 4f2a9c1`), HEAD points directly to a commit instead of a branch. That is a **detached HEAD**. New commits there belong to no branch and can be lost. If you want to keep them, run `git switch -c rescue-branch`.' },
        { t: 'quiz', q: 'What exactly is a Git branch?', options: ['A full copy of the project folder', 'A pointer (name) to a commit', 'A list of changed files', 'A separate repository'], answer: 1, why: 'A branch is just a movable label that stores one commit hash. That is why branching is instant and cheap.' },
        { t: 'h', text: 'First-time setup' },
        { t: 'code', lang: 'bash', title: 'One-time configuration', code: `git config --global user.name "Asha Rao"
git config --global user.email "asha@example.com"
git config --global init.defaultBranch main
git config --global core.editor "code --wait"
git config --global pull.rebase false
git config --list --show-origin`,
          notes: [
            { line: 1, text: 'Stamped on every commit you make. Use your real name.' },
            { line: 2, text: 'Use the SAME email as your GitHub account so commits link to your profile.' },
            { line: 3, text: 'New repos start on main instead of master.' },
            { line: 5, text: 'Explicit pull behaviour (merge). We will revisit this in the remotes lecture.' },
          ] },
        { t: 'hand', text: 'Config 3 levels ka hota hai: system, global (~/.gitconfig) aur local (.git/config, sirf is repo ke liye). Office laptop pe personal email ka commit chala gaya? Local config se fix karo.', tone: 'amber' },
        { t: 'qa', title: 'Interview corner', items: [
          { q: 'Git stores snapshots or differences? Explain.', a: 'Conceptually snapshots. Each commit references a complete tree of the project. Git deduplicates unchanged files by pointing to the same blob, and later compresses objects into packfiles (which do use deltas internally for storage), but the logical model is snapshots.' },
          { q: 'What is the difference between Git and GitHub?', a: 'Git is the open-source distributed version control software that runs locally. GitHub is a cloud platform that hosts Git repos and adds collaboration features such as pull requests, issues, Actions, and code review.' },
          { q: 'What is a commit hash and why is it a SHA?', a: 'It is the SHA-1 (moving to SHA-256) of the commit contents including tree, parent hashes, author and message. Because parents are part of the hash, changing any old commit changes every commit after it, which protects integrity.' },
        ] },
        { t: 'keypoints', items: [
          'Git is a distributed VCS: every clone holds the full history.',
          'The repo is the `.git` folder: objects (blob, tree, commit, tag) addressed by SHA hash.',
          'A commit = snapshot + parent pointer(s) + author + message.',
          'History is a DAG; a merge commit has two parents.',
          'A branch is a movable pointer to a commit; HEAD points to the current branch (or a commit when detached).',
          'Set `user.name`, `user.email` once with `git config --global`.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 2
    {
      id: 'daily-workflow', title: 'The daily workflow: stage, commit, inspect', minutes: 19, part: 'Part 1 · Foundations',
      summary: 'Working directory, staging area, repository. Learn the three-zone mental model and the commands you will type 50 times a day.',
      blocks: [
        { t: 'h', text: 'The three zones' },
        { t: 'p', text: 'Most Git confusion disappears once you picture three places where your files can live. Your editor changes the **working directory**. `git add` copies chosen changes to the **staging area** (also called the index). `git commit` takes what is staged and writes it permanently to the **repository**.' },
        { t: 'diagram', kind: 'flow', title: 'Where does a change travel?', direction: 'row',
          steps: [
            { label: 'Working directory', sub: 'files you edit', tone: 'amber' },
            { label: 'Staging area', sub: 'the next commit, drafted', tone: 'cyan' },
            { label: 'Local repository', sub: '.git history', tone: 'violet' },
            { label: 'Remote (GitHub)', sub: 'shared copy', tone: 'green' },
          ], edges: ['git add', 'git commit', 'git push'] },
        { t: 'analogy', title: 'Real life me aise samjho', text: 'Tum ek parcel pack kar rahe ho. Table pe saara saaman bikhra hai (working directory). Jo cheezein bhejni hain unhe box me rakhte ho (staging). Box seal karke label lagate ho (commit). Courier ko dena = push. Staging isliye hai ki tum **chuninda** cheezein hi bhejo, poori table nahi.' },
        { t: 'h', text: 'File states' },
        { t: 'table', title: 'Life of a file', head: ['State', 'Meaning', 'Shown in status as', 'Move on with'], rows: [
          ['Untracked', 'New file Git has never seen', '`Untracked files`', '`git add file`'],
          ['Modified', 'Tracked, changed, not staged', '`Changes not staged for commit`', '`git add file`'],
          ['Staged', 'Will be in the next commit', '`Changes to be committed`', '`git commit`'],
          ['Committed', 'Safely stored in history', 'Not listed (clean)', 'Edit again to start over'],
        ] },
        { t: 'h', text: 'A complete session, annotated' },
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
          output: `Initialized empty Git repository in /home/asha/todo-app/.git/
On branch main

No commits yet

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	README.md
	app.js

nothing added to commit but untracked files present (use "git add" to track)
A  README.md
?? app.js
[main (root-commit) 1c0d2e3] Add README
 1 file changed, 1 insertion(+)
 create mode 100644 README.md
[main 7a8b9c0] Add app entry point
 1 file changed, 1 insertion(+)
 create mode 100644 app.js
7a8b9c0 Add app entry point
1c0d2e3 Add README` },
        { t: 'h', text: 'Seeing what changed: diff' },
        { t: 'p', text: '`git diff` compares zones. Knowing which pair it compares is the entire trick, and a favourite beginner confusion.' },
        { t: 'table', title: 'Which diff compares what?', head: ['Command', 'Compares', 'Use it to'], rows: [
          ['`git diff`', 'working dir **vs** staging', 'See edits you have NOT staged yet'],
          ['`git diff --staged`', 'staging **vs** last commit', 'Review exactly what the next commit will contain'],
          ['`git diff HEAD`', 'working dir **vs** last commit', 'See all uncommitted changes together'],
          ['`git diff main..feature`', 'two commits or branches', 'Review what a branch adds'],
        ] },
        { t: 'code', lang: 'bash', title: 'Reading a diff', code: `echo "const tasks = [];" >> app.js
git diff
git add app.js
git diff
git diff --staged`,
          notes: [
            { line: 2, text: 'Shows unstaged change: a + line for what was added.' },
            { line: 4, text: 'After add, plain diff is EMPTY. Staged changes moved zones.' },
            { line: 5, text: 'Now the change appears here instead.' },
          ],
          output: `diff --git a/app.js b/app.js
index 3b1f2a4..9c8d7e6 100644
--- a/app.js
+++ b/app.js
@@ -1 +1,2 @@
 console.log('todo');
+const tasks = [];` },
        { t: 'hand', text: '"git diff kuch dikha hi nahi!" = 90% case me tumne pehle hi add kar diya hai. `git diff --staged` try karo.', tone: 'pink' },
        { t: 'h', text: 'Good commits and good messages' },
        { t: 'p', text: 'A commit is a unit of explanation to your future self and teammates. Make each commit **one logical change** that could be reverted on its own. Write the subject in the imperative mood ("Add login form", not "Added" or "adding"), keep it under about 50 characters, then a blank line, then a body explaining *why* if it is not obvious.' },
        { t: 'compare', left: { title: 'Bad history', tone: 'bad', items: ['"fix"', '"changes"', '"final final"', '"asdf"', 'One commit with 40 unrelated files'] }, right: { title: 'Useful history', tone: 'good', items: ['"Fix crash when cart is empty"', '"Add email validation to signup form"', '"Remove unused axios dependency"', 'Small, focused, reviewable commits'] } },
        { t: 'code', lang: 'bash', title: 'Staging parts of a file', code: `git add -p
git commit
git commit -am "Fix typo in header"`,
          notes: [
            { line: 1, text: 'Interactive: Git shows each hunk and asks y/n/s(split)/e(dit). Perfect when one file holds two unrelated changes.' },
            { line: 2, text: 'No -m opens your editor so you can write a subject plus body.' },
            { line: 3, text: '-a stages all modified TRACKED files automatically. It never adds new (untracked) files.' },
          ] },
        { t: 'h', text: 'Looking at history' },
        { t: 'code', lang: 'bash', title: 'log in its useful forms', code: `git log --oneline --graph --decorate --all
git log -5 --stat
git log --author="Asha" --since="2 weeks ago"
git log -S"tasks" --oneline
git log -- app.js
git show 7a8b9c0
git blame app.js`,
          notes: [
            { line: 1, text: 'The classic. Draws branches as ASCII art. Alias this!' },
            { line: 2, text: '--stat adds a files-changed summary per commit.' },
            { line: 4, text: '-S (pickaxe) finds commits that added or removed that string. Great for archaeology.' },
            { line: 5, text: 'Only commits that touched this file.' },
            { line: 7, text: 'Who last changed each line, and in which commit.' },
          ],
          output: `* 9d3f4a1 (HEAD -> main) Add task list array
* 7a8b9c0 Add app entry point
* 1c0d2e3 Add README` },
        { t: 'code', lang: 'bash', title: 'Make your own shortcut', code: `git config --global alias.lg "log --oneline --graph --decorate --all"
git config --global alias.st "status -sb"
git lg`,
          notes: [{ line: 1, text: 'Now git lg does the long command. Aliases live in ~/.gitconfig.' }] },
        { t: 'h', text: 'Ignoring files with .gitignore' },
        { t: 'p', text: 'Some files must never enter history: `node_modules/`, build output, `.env` files with secrets, OS junk like `.DS_Store`. Put patterns in a `.gitignore` file at the repo root and commit it.' },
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
        { t: 'callout', kind: 'mistake', title: 'Ignoring after committing does nothing', text: 'If `.env` is already tracked, adding it to `.gitignore` will NOT remove it. Run `git rm --cached .env` to untrack it (the file stays on disk), commit, and **rotate any secret that was ever pushed**: it lives in history forever.' },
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
.gitignore:8:.env	.env` },
        { t: 'quiz', q: 'You edited app.js, ran git add app.js, then git diff. What does it show?', options: ['The staged change', 'Nothing (the change is already staged)', 'All changes since the first commit', 'An error'], answer: 1, why: 'Plain git diff compares working directory with staging. After add they are identical, so it is empty. Use git diff --staged.' },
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

    // ───────────────────────────────────────── 3
    {
      id: 'branching-merging', title: 'Branching, merging and resolving conflicts', minutes: 21, part: 'Part 2 · Working with branches',
      summary: 'Why branches are free, how fast-forward and 3-way merges differ, and a calm step-by-step method for conflicts.',
      blocks: [
        { t: 'h', text: 'Why branch at all?' },
        { t: 'p', text: 'A branch is an isolated line of development. You build a feature or a bug fix on its own branch, so `main` stays stable and deployable. When the work is ready, you merge it back. Because a branch is just a pointer (lecture 1), creating one takes milliseconds and no disk space to speak of.' },
        { t: 'code', lang: 'bash', title: 'Everyday branch commands', code: `git branch
git switch -c feature/add-search
git branch -vv
git switch main
git branch -d feature/add-search
git branch -D feature/abandoned
git branch -m old-name new-name`,
          notes: [
            { line: 1, text: 'Lists local branches. * marks the current one.' },
            { line: 2, text: 'Create AND move to a new branch. Modern replacement for checkout -b.' },
            { line: 3, text: 'Verbose: shows last commit and which remote branch it tracks.' },
            { line: 5, text: '-d is SAFE: refuses if the branch has unmerged work.' },
            { line: 6, text: '-D forces deletion. Unmerged commits become hard to find (reflog can save you).' },
          ],
          output: `* main
  feature/add-search` },
        { t: 'callout', kind: 'tip', title: 'switch and restore vs the old checkout', text: '`git checkout` did too many jobs (change branch, restore files, detach HEAD). Since Git 2.23 we have `git switch` for branches and `git restore` for files. Old tutorials still use checkout; you will see both, so know both.' },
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
            { line: 5, text: 'Bailout: restores the pre-merge state if things get hairy.' },
          ],
          output: `Updating 7a8b9c0..e41f2d3
Fast-forward
 search.js | 12 ++++++++++++
 1 file changed, 12 insertions(+)` },
        { t: 'table', title: 'Merge strategies at a glance', head: ['Style', 'Creates merge commit?', 'History shape', 'Good for'], rows: [
          ['Fast-forward', 'No', 'Straight line', 'Short branches, solo work'],
          ['`--no-ff`', 'Yes, always', 'Bubbles showing each feature', 'Teams who want feature boundaries visible'],
          ['`--squash`', 'No (you commit)', 'One commit per feature, no branch trail', 'Messy WIP branches (GitHub "Squash and merge")'],
        ] },
        { t: 'h', text: 'Merge conflicts: do not panic' },
        { t: 'p', text: 'A conflict occurs when both branches changed **the same lines** (or one deleted a file the other edited). Git cannot guess which version you want, so it stops and asks. It is a normal part of teamwork, not a sign you did something wrong.' },
        { t: 'code', lang: 'bash', title: 'Making a conflict happen', code: `git switch -c feature/greeting
echo "Hello, world" > greeting.txt
git commit -am "Greet the world"
git switch main
echo "Namaste, duniya" > greeting.txt
git commit -am "Greet in Hindi"
git merge feature/greeting`,
          notes: [
            { line: 2, text: 'Same file, same line, on two branches.' },
            { line: 7, text: 'Git merges what it can, and halts on the overlap.' },
          ],
          output: `Auto-merging greeting.txt
CONFLICT (content): Merge conflict in greeting.txt
Automatic merge failed; fix conflicts and then commit the result.` },
        { t: 'p', text: 'Git has now put **conflict markers** inside the file. Everything between `<<<<<<<` and `=======` is your side (HEAD, the branch you are on); everything between `=======` and `>>>>>>>` is the incoming branch.' },
        { t: 'code', lang: 'text', title: 'greeting.txt while conflicted', code: `<<<<<<< HEAD
Namaste, duniya
=======
Hello, world
>>>>>>> feature/greeting`,
          notes: [
            { line: 1, text: 'Start of YOUR current branch version (main).' },
            { line: 3, text: 'Divider between the two versions.' },
            { line: 5, text: 'End marker, labelled with the incoming branch.' },
          ] },
        { t: 'steps', items: [
          { title: 'Run git status', text: 'Look under "Unmerged paths". Those are the files you must fix.' },
          { title: 'Open each file and decide', text: 'Keep yours, keep theirs, or combine both. Then delete ALL marker lines (<<<<<<<, =======, >>>>>>>). VS Code shows "Accept Current / Incoming / Both" buttons.' },
          { title: 'Test it', text: 'Run the app or tests. A resolved file that does not compile is not resolved.' },
          { title: 'Stage the resolved files', text: '`git add greeting.txt` tells Git "this one is fixed".' },
          { title: 'Finish the merge', text: '`git commit` (the default message is fine) completes it. Or `git merge --continue`.' },
        ] },
        { t: 'code', lang: 'bash', title: 'Resolve and finish', code: `git status
printf "Namaste, world\\n" > greeting.txt
git add greeting.txt
git commit
git log --oneline --graph`,
          notes: [
            { line: 2, text: 'We chose a combined line by hand. Markers gone.' },
            { line: 3, text: 'Staging = "resolved".' },
            { line: 4, text: 'Opens editor with a pre-filled "Merge branch ..." message.' },
          ],
          output: `On branch main
You have unmerged paths.
  (fix conflicts and run "git commit")

Unmerged paths:
  (use "git add <file>..." to mark resolution)
	both modified:   greeting.txt

*   5e6f7a8 Merge branch 'feature/greeting'
|\\
| * c0ffee1 Greet the world
* | d15ea5e Greet in Hindi
|/
* 7a8b9c0 Add app entry point` },
        { t: 'hand', text: 'Conflict markers commit kar diye toh production me "<<<<<<< HEAD" dikhega. Push se pehle `git grep -n "<<<<<<<"` chala lo. Sach me bachata hai.', tone: 'amber' },
        { t: 'callout', kind: 'tip', title: 'Reduce conflicts before they happen', text: 'Pull `main` into your branch often, keep branches short-lived, avoid reformatting whole files in unrelated PRs, and talk to the teammate editing the same area. Also useful: `git config --global merge.conflictStyle zdiff3` shows the common ancestor in the markers too, which makes decisions easier.' },
        { t: 'quiz', q: 'main and feature both have new commits since they split. What does git merge feature (on main) do?', options: ['Fast-forwards main', 'Creates a merge commit with two parents', 'Deletes feature', 'Rewrites feature commits'], answer: 1, why: 'Diverged history cannot fast-forward. Git does a three-way merge using the common ancestor and records a merge commit with two parents.' },
        { t: 'qa', title: 'Interview corner', items: [
          { q: 'What is a merge base?', a: 'The most recent commit that is an ancestor of both branches. A three-way merge diffs each tip against it to know who changed what. `git merge-base A B` prints it.' },
          { q: 'Can a merge conflict happen in a fast-forward?', a: 'No. Fast-forward means one branch contains the other, so nothing needs combining.' },
          { q: 'How do you abort a merge you started?', a: '`git merge --abort` returns to the pre-merge state. If you already committed, use `git reset --hard ORIG_HEAD` or revert the merge commit.' },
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

    // ───────────────────────────────────────── 4
    {
      id: 'rebase-vs-merge', title: 'Rebase vs merge: tidy history, safely', minutes: 17, part: 'Part 2 · Working with branches',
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
        { t: 'code', lang: 'bash', title: 'Rebase your branch onto latest main', code: `git switch feature/add-search
git fetch origin
git rebase origin/main
git log --oneline --graph -5`,
          notes: [
            { line: 2, text: 'Get the newest remote state first (more on fetch next lectures).' },
            { line: 3, text: 'Replay my commits on top of origin/main. Conflicts are resolved one commit at a time.' },
            { line: 4, text: 'Result: one straight line.' },
          ],
          output: `Successfully rebased and updated refs/heads/feature/add-search.
* 3a4b5c6 Add search tests
* 2b3c4d5 Add search box
* a9b8c7d Fix navbar overflow
* 6f5e4d3 Update dependencies
* 1c0d2e3 Add README` },
        { t: 'table', title: 'Merge vs rebase', head: ['', 'Merge', 'Rebase'], rows: [
          ['History', 'Preserves exactly what happened, with merge commits', 'Linear and tidy, but rewritten'],
          ['Commit hashes', 'Unchanged', '**New hashes** for replayed commits'],
          ['Conflicts', 'Resolve once', 'May resolve per replayed commit'],
          ['Safe on shared branches?', '**Yes**', '**No**: it rewrites history'],
          ['Typical use', 'Merging a finished PR into main', 'Updating your own local feature branch; cleaning commits'],
          ['Undo', '`git revert -m 1 <merge>`', '`git reset --hard ORIG_HEAD` or reflog'],
        ] },
        { t: 'callout', kind: 'warn', title: 'The golden rule of rebase', text: '**Never rebase commits that other people already have** (pushed shared branches such as main or a teammate\'s branch). You would create duplicate, diverging versions of the same commits and make their lives miserable. Rewrite only history that is private to you.' },
        { t: 'hand', text: 'Simple yaad rakho: rebase = "apna ghar saaf karo", merge = "doosre ke ghar jaakar milo". Apni private branch pe rebase, shared pe merge.', tone: 'green' },
        { t: 'h', text: 'Interactive rebase: edit your own story' },
        { t: 'p', text: 'Before opening a PR you often have commits like "wip", "typo", "fix again". `git rebase -i` lets you reorder, squash, reword or drop them. `HEAD~4` means "the last 4 commits".' },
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
        { t: 'h', text: 'When a rebase goes wrong mid-way' },
        { t: 'steps', items: [
          { title: 'Conflict stops the rebase', text: 'Git says "CONFLICT" and "could not apply <hash>". You are in the middle of a rebase on a temporary detached state.' },
          { title: 'Fix, then continue', text: 'Edit files, `git add` them, then `git rebase --continue`. Do NOT run `git commit` here.' },
          { title: 'Skip or bail out', text: '`git rebase --skip` drops the troublesome commit. `git rebase --abort` returns everything to how it was before you started.' },
        ] },
        { t: 'callout', kind: 'info', title: 'In a conflict, "ours" and "theirs" flip', text: 'During a **rebase**, "ours" is the branch you are rebasing ONTO (e.g. main) and "theirs" is YOUR commit being replayed. In a merge it is the opposite. Do not trust the words; read the diff.' },
        { t: 'h', text: 'Pushing after a rebase' },
        { t: 'p', text: 'Since rebase created new commits, pushing a previously-pushed branch will be rejected. If (and only if) the branch is yours, force the push the careful way.' },
        { t: 'compare', left: { title: 'git push --force', tone: 'bad', items: ['Overwrites remote blindly', 'Destroys a teammate\'s new commits if they pushed in the meantime'] }, right: { title: 'git push --force-with-lease', tone: 'good', items: ['Refuses if remote has commits you have not seen', 'Same result when you are truly alone on the branch', 'Make it your default habit'] } },
        { t: 'quiz', q: 'You rebased a branch that you had already pushed and a teammate was also using. What is the likely outcome?', options: ['Nothing, rebase is invisible', 'Duplicate commits and painful conflicts for the teammate', 'Git blocks the rebase', 'The remote branch auto-updates'], answer: 1, why: 'Rebase created new commits with new hashes. Your teammate still has the old ones, so their history diverges from the rewritten branch.' },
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

    // ───────────────────────────────────────── 5
    {
      id: 'undoing-things', title: 'Undoing things safely', minutes: 22, part: 'Part 3 · Fixing mistakes',
      summary: 'restore, reset (soft, mixed, hard), revert, amend, stash, cherry-pick and the reflog that saves you when everything looks lost.',
      blocks: [
        { t: 'h', text: 'Pick the right undo for the situation' },
        { t: 'p', text: 'Git has many undo tools, and beginners panic because they cannot tell which one to use. The question to ask is: **where is the mistake?** In the working directory, in the staging area, in a local commit, or in a commit already pushed?' },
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
        { t: 'hand', text: 'Amend sirf tab jab commit abhi push nahi hua. Push ho chuka ho toh amend = history rewrite = teammates ke saath jhanjhat.', tone: 'amber' },
        { t: 'h', text: 'reset: move the branch pointer' },
        { t: 'p', text: '`git reset <commit>` moves the current branch to that commit. The three flavours differ in what they do to the other two zones. This is **the** classic interview question.' },
        { t: 'diagram', kind: 'cells', title: 'What reset --soft / --mixed / --hard touch', caption: 'Reading left to right: branch pointer, staging area, working directory. Marked cells are reset to the target commit.',
          rows: [
            { label: '--soft', cells: ['branch moves', 'staging kept', 'files kept'], highlight: [0] },
            { label: '--mixed (default)', cells: ['branch moves', 'staging RESET', 'files kept'], highlight: [0, 1] },
            { label: '--hard', cells: ['branch moves', 'staging RESET', 'files RESET'], highlight: [0, 1, 2] },
          ] },
        { t: 'code', lang: 'bash', title: 'Three resets on the same history', code: `git log --oneline
git reset --soft HEAD~1
git status -s
git reset HEAD~1
git status -s
git reset --hard HEAD~1`,
          notes: [
            { line: 2, text: 'Last commit is undone, its changes remain STAGED. Ideal for "oops, combine these into one commit".' },
            { line: 4, text: 'Mixed: changes remain in files but are unstaged. Re-stage selectively.' },
            { line: 6, text: 'Hard: the work from those commits is deleted from disk. Use with eyes open.' },
          ],
          output: `5c6d7e8 Add search tests
2b3c4d5 Add search box
1c0d2e3 Add README
M  search.js
 M search.js` },
        { t: 'callout', kind: 'warn', title: 'Never reset published history', text: 'Resetting a branch that others have pulled forces everybody to untangle it. For anything pushed, use **revert**.' },
        { t: 'h', text: 'revert: the safe, public undo' },
        { t: 'p', text: '`git revert` leaves history alone and adds a **new commit that applies the opposite changes**. Everyone can pull it normally, and the record shows both the mistake and the fix.' },
        { t: 'code', lang: 'bash', title: 'Revert a bad commit and a bad merge', code: `git revert 9d3f4a1
git revert --no-edit HEAD
git revert -m 1 5e6f7a8`,
          notes: [
            { line: 1, text: 'Creates "Revert ..." commit. Works on any commit in history, not just the latest.' },
            { line: 3, text: 'Reverting a MERGE commit needs -m 1: choose which parent is the mainline to keep (usually 1 = the branch you merged into).' },
          ],
          output: `[main a1b2c3d] Revert "Add dangerous cache layer"
 1 file changed, 8 deletions(-)` },
        { t: 'h', text: 'stash: put work on a shelf' },
        { t: 'p', text: 'Boss messages: "urgent bug on main". You are halfway through something and cannot commit. `git stash` saves your uncommitted changes on a stack and gives you a clean working tree.' },
        { t: 'code', lang: 'bash', title: 'Stash workflow', code: `git stash push -m "search box wip"
git switch main
git switch -c hotfix/login-crash
git switch feature/add-search
git stash list
git stash pop
git stash apply stash@{1}
git stash drop stash@{0}`,
          notes: [
            { line: 1, text: 'Saves tracked changes with a label. Add -u to include untracked files.' },
            { line: 5, text: 'Stack of shelves, newest is stash@{0}.' },
            { line: 6, text: 'pop = apply the newest AND delete it from the stack.' },
            { line: 7, text: 'apply keeps the stash, handy for applying on multiple branches.' },
          ],
          output: `Saved working directory and index state On feature/add-search: search box wip
stash@{0}: On feature/add-search: search box wip` },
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
        { t: 'p', text: 'Git quietly records every time HEAD moves (commits, resets, checkouts, rebases) in the **reflog**, locally, for about 90 days by default. If you reset the wrong way or deleted a branch, the commits are usually still in the database; the reflog is how you find their hashes.' },
        { t: 'code', lang: 'bash', title: 'Oops: I did reset --hard too far', code: `git reset --hard HEAD~3
git reflog
git reset --hard 5c6d7e8
git switch -c rescued 5c6d7e8`,
          notes: [
            { line: 1, text: 'Three commits "vanish" from git log.' },
            { line: 2, text: 'HEAD@{n} entries: find the state BEFORE the mistake.' },
            { line: 3, text: 'Jump back. Committed work is restored fully.' },
            { line: 4, text: 'Safer alternative: just attach a new branch to the lost commit.' },
          ],
          output: `1c0d2e3 HEAD@{0}: reset: moving to HEAD~3
5c6d7e8 HEAD@{1}: commit: Add search tests
2b3c4d5 HEAD@{2}: commit: Add search box
9d3f4a1 HEAD@{3}: commit: Add task list array` },
        { t: 'analogy', title: 'Real life me aise samjho', text: 'Reflog CCTV footage jaisa hai. Tumne cheez chhupa di (reset), par camera ne record kiya ki kab kya hua. Footage dekh ke tum wapas bata sakte ho ki cheez kahan thi. Bas footage sirf **tumhare** laptop pe hai, remote pe nahi, aur kuch mahine baad purani ho jati hai.' },
        { t: 'quiz', q: 'A buggy commit is already on origin/main and teammates have pulled it. What should you do?', options: ['git reset --hard HEAD~1 then force push', 'git revert <hash> and push normally', 'git commit --amend', 'Delete the repo and re-clone'], answer: 1, why: 'Revert adds a new inverse commit, so shared history stays intact and everyone can just pull.' },
        { t: 'quiz', q: 'You ran git reset --hard and lost three COMMITTED changes. Best first move?', options: ['Re-write the code from memory', 'git reflog and reset back to the old hash', 'git stash pop', 'Nothing can be done'], answer: 1, why: 'Committed work stays in the object database; reflog lists where HEAD used to be.' },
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

    // ───────────────────────────────────────── 6
    {
      id: 'remotes-github', title: 'Remotes and GitHub: clone, push, fork, PR', minutes: 22, part: 'Part 4 · Collaboration',
      summary: 'How your laptop talks to GitHub: fetch vs pull, SSH keys, forks, pull requests, code review and issues.',
      blocks: [
        { t: 'h', text: 'What is a remote?' },
        { t: 'p', text: 'A **remote** is just a named URL of another copy of your repository, usually on GitHub. By convention the one you cloned from is called `origin`. Git also keeps **remote-tracking branches** such as `origin/main`: your local bookmark of where `main` was on the remote the last time you talked to it.' },
        { t: 'diagram', kind: 'graph', title: 'Local and remote copies', caption: 'Four commands move data between three places. fetch only updates your bookmarks; merge/rebase touches your branch.',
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
        { t: 'code', lang: 'bash', title: 'Connect, inspect, publish', code: `git clone https://github.com/asha-rao/todo-app.git
cd todo-app
git remote -v
git remote add upstream https://github.com/original-owner/todo-app.git
git push -u origin feature/add-search
git branch -vv`,
          notes: [
            { line: 1, text: 'Downloads the full history, creates origin, checks out the default branch.' },
            { line: 3, text: 'Lists remotes with their fetch and push URLs.' },
            { line: 4, text: 'Add a second remote. "upstream" is the convention for the original repo when you forked.' },
            { line: 5, text: '-u links local branch to origin/feature/add-search so later a plain git push or git pull just works.' },
          ],
          output: `origin	https://github.com/asha-rao/todo-app.git (fetch)
origin	https://github.com/asha-rao/todo-app.git (push)
* feature/add-search 3a4b5c6 [origin/feature/add-search] Add search tests
  main               1c0d2e3 [origin/main] Add README` },
        { t: 'h', text: 'fetch vs pull vs push' },
        { t: 'table', title: 'The sync commands', head: ['Command', 'What it does', 'Changes my files?', 'Risk'], rows: [
          ['`git fetch`', 'Downloads new commits, updates `origin/*` bookmarks', '**No**', 'None. Safe to run any time'],
          ['`git pull`', '`fetch` + merge (or rebase) into current branch', 'Yes', 'May cause merge/conflicts'],
          ['`git pull --rebase`', '`fetch` + rebase your local commits on top', 'Yes', 'Rewrites your unpushed commits only'],
          ['`git push`', 'Uploads your commits to the remote branch', 'No (remote changes)', 'Rejected if remote has commits you lack'],
        ] },
        { t: 'hand', text: 'Confused ho toh pehle `git fetch` chalao aur `git log main..origin/main` dekho. Pehle dekho phir decide karo. Pull andhera-tira hai.', tone: 'violet' },
        { t: 'code', lang: 'bash', title: 'A rejected push and the fix', code: `git push
git pull --rebase
git push`,
          notes: [
            { line: 1, text: 'Someone pushed before you.' },
            { line: 2, text: 'Replay my local commits on top of theirs. Resolve conflicts if any.' },
            { line: 3, text: 'Now it is a fast-forward for the remote, so it is accepted.' },
          ],
          output: `To github.com:asha-rao/todo-app.git
 ! [rejected]        main -> main (fetch first)
error: failed to push some refs to 'github.com:asha-rao/todo-app.git'
hint: Updates were rejected because the remote contains work that you do
hint: not have locally. Integrate the remote changes (e.g. 'git pull ...')` },
        { t: 'h', text: 'Authenticating with GitHub' },
        { t: 'p', text: 'HTTPS URLs need a credential: GitHub no longer accepts account passwords, only a **personal access token (PAT)** or a credential manager login. **SSH** uses a key pair: a private key stays on your machine, the public key is uploaded to GitHub. After setup, no more typing secrets.' },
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
            { line: 5, text: 'Test the connection.' },
            { line: 6, text: 'Switch an existing clone from HTTPS to SSH.' },
          ],
          output: `Hi asha-rao! You've successfully authenticated, but GitHub does not provide shell access.` },
        { t: 'callout', kind: 'warn', title: 'Never share or commit id_ed25519', text: 'Only the file ending in `.pub` is public. If a private key or token leaks into a repo, revoke it on GitHub immediately. Deleting the commit later does not help; bots scan public repos within minutes.' },
        { t: 'h', text: 'Fork and pull request: contributing to someone else\'s project' },
        { t: 'p', text: 'You usually cannot push to a project you do not own. So you **fork** it (your personal copy on GitHub), clone *your* fork, make a branch, push there, and open a **pull request (PR)** asking the owners to merge your branch into theirs. This is how almost all open source works.' },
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
            { line: 4, text: '--ff-only refuses to create a merge commit. If it fails, your main has stray commits; better to know.' },
          ] },
        { t: 'h', text: 'Pull requests the way professionals do them' },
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
        { t: 'analogy', title: 'Real life me aise samjho', text: 'Main branch ek restaurant ka **serving counter** hai: wahan sirf tayyar, chakha hua khana rakhte hain. Feature branches kitchen ke alag-alag stations hain jahan khana banta hai. PR matlab head chef ka taste test. Pass hua tabhi counter pe jata hai.' },
        { t: 'h', text: 'Conventional Commits' },
        { t: 'p', text: 'A light convention that gives commit messages a machine-readable shape: `type(scope): description`. Tools can then generate changelogs and decide version bumps automatically (feat = minor, fix = patch, breaking change = major in SemVer).' },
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
          { icon: '👥', title: 'Required reviews', text: 'At least 1 approving review before merge; optionally dismiss stale approvals on new pushes.' },
          { icon: '✅', title: 'Required status checks', text: 'Tests, lint and build must pass in CI first.' },
          { icon: '🚫', title: 'Block force-push & deletion', text: 'Protects history from accidental rewrites.' },
          { icon: '📋', title: 'CODEOWNERS', text: 'A file mapping paths to reviewers, e.g. /payments/ must be approved by the payments team.' },
        ] },
        { t: 'h', text: 'CI with GitHub Actions' },
        { t: 'p', text: '**Continuous Integration** means every push is automatically built and tested, so broken code is caught before it reaches `main`. GitHub Actions reads YAML files from `.github/workflows/`. A **workflow** is triggered by **events**, contains **jobs** that run on a fresh **runner** machine, and each job has ordered **steps**.' },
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
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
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
        { t: 'callout', kind: 'warn', title: 'Secrets in CI', text: 'Store tokens and API keys under **Settings > Secrets and variables > Actions** and read them as `secrets.MY_KEY` in the workflow. Never write them in YAML. Also be careful: workflows from forked PRs do not get your secrets by default, and that is intentional.' },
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
        { t: 'p', text: 'Follow **SemVer**: `MAJOR.MINOR.PATCH` (breaking, feature, fix). GitHub can turn a tag into a **Release** page with notes and downloadable assets.' },
        { t: 'h', text: 'Disaster recovery cheat sheet' },
        { t: 'table', title: 'Screenshot this one', head: ['Disaster', 'Fix', 'Note'], rows: [
          ['Committed to the wrong branch (not pushed)', '`git switch correct-branch` then `git cherry-pick <hash>`; back on wrong branch `git reset --hard HEAD~1`', 'Or `git branch correct-branch` first, then reset the wrong one'],
          ['Typo in last commit message', '`git commit --amend -m "new msg"`', 'Only if not pushed'],
          ['Forgot to add a file to last commit', '`git add file && git commit --amend --no-edit`', 'Only if not pushed'],
          ['Want to undo last commit but keep work', '`git reset --soft HEAD~1`', 'Changes stay staged'],
          ['Bad commit already pushed to main', '`git revert <hash>` and push', 'Never reset shared history'],
          ['Ran `reset --hard`, lost commits', '`git reflog` then `git reset --hard <hash>`', 'Works for committed work only'],
          ['Deleted a branch by mistake', '`git reflog` then `git branch name <hash>`', 'Within ~90 days'],
          ['Merge went sideways', '`git merge --abort` (in progress) or `git reset --hard ORIG_HEAD`', 'ORIG_HEAD = before the merge'],
          ['Rebase went sideways', '`git rebase --abort`, or reflog after finishing', ''],
          ['Pushed a secret (API key, .env)', '**Revoke/rotate it first**, then purge with `git filter-repo` or BFG, force push', 'Assume it is already compromised'],
          ['Committed huge file / node_modules', '`git rm -r --cached node_modules`, add to .gitignore; if pushed, purge with filter-repo', 'GitHub rejects files over 100 MB'],
          ['Push rejected (non-fast-forward)', '`git pull --rebase` then `git push`', 'Not `--force`'],
          ['Detached HEAD, made commits', '`git switch -c save-me`', 'Do it before switching away'],
          ['Need to switch branch with dirty tree', '`git stash push -u -m "wip"`', '`git stash pop` afterwards'],
          ['Wrong author email on commits', '`git commit --amend --reset-author` (last one) or interactive rebase', 'Fix config first'],
          ['Everything is a mess, want to match remote', '`git fetch && git reset --hard origin/main`', 'Throws away local work, last resort'],
        ] },
        { t: 'hand', text: 'Secret push ho gaya? Pehle key REVOKE karo, history baad me saaf karna. Sequence galat hua toh hacker tumse tez hai. Ye mistake fresher ke liye bhi "learning" nahi, incident hai.', tone: 'pink' },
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
            { line: 7, text: 'GitHub CLI (gh) opens the PR from the terminal; --fill reuses commit info.' },
            { line: 9, text: 'Tidy up after merge. Branch deleted locally (and remotely via PR button).' },
          ],
          output: `Creating pull request for feat/coupon-field into main in acme/shop

https://github.com/acme/shop/pull/318` },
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
