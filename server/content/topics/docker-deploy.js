export default {
  id: 'docker-deploy', title: 'Docker & Deployment', icon: 'docker', color: '#10b981', desc: 'Containers, CI/CD and cloud deployment.', level: 'Intermediate',
  lectures: [
    // ───────────────────────────────────────── 1
    {
      id: 'what-is-deployment', title: 'What deployment means, and how a request reaches your app', minutes: 18, part: 'Part 1 · Start here',
      summary: 'Your app works on your laptop. Here is what it takes for a stranger on the other side of the world to open it.',
      blocks: [
        { t: 'h', text: 'It works on my laptop. Now what?' },
        { t: 'p', text: 'You built an app. You start it, open your browser, and there it is. Then a friend asks for the link, and you realise there is no link to give. The app lives on your machine. Close the lid and it is gone.' },
        { t: 'p', text: '**Deployment** is everything you do to put your app on a computer that stays on, can be reached over the internet, and keeps running when something goes wrong. That computer is usually called a **server**. A server is not a magic box. It is a computer, often in a large building called a **data centre**, that runs programs which wait for others to ask them things.' },
        { t: 'table', title: 'Your laptop and a server', head: ['Question', 'Your laptop', 'A server'], rows: [
          ['Is it always on?', 'No, it sleeps', 'Yes, day and night'],
          ['Can strangers reach it?', 'Normally no', 'Yes, it has a public address'],
          ['Screen and mouse?', 'Yes', 'Usually none: you control it by typing commands'],
          ['Who watches it?', 'You, while you work', 'Tools that alert you when it fails'],
        ] },
        { t: 'h', text: 'Client, server, request, response' },
        { t: 'p', text: 'The program that asks is the **client** (a browser or a mobile app). The program that answers is also called a server, because it serves. The question is a **request** and the answer is a **response**. The rules for writing both are called **HTTP**. **HTTPS** is the same thing, encrypted, so people in between cannot read or change it.' },
        { t: 'analogy', title: 'In real life', text: 'A food stall. Your recipe at home is your code on your laptop. Deployment is renting a stall on a busy street, getting power and water, putting up a signboard, and making sure someone notices when the stove goes out.' },
        { t: 'h', text: 'Three things needed to find your app' },
        { t: 'p', text: 'Every computer on a network has a number called an **IP address**, such as `203.0.113.10`. One computer runs many programs, so each program that accepts connections takes a numbered door called a **port**. And because people cannot remember numbers, we use names such as `notes.example.com`, called **domain names**.' },
        { t: 'p', text: 'Something has to translate the name into the number. That is **DNS**, the Domain Name System. Think of it as the contact list of the internet. One entry in that list is called a **record**, and an **A record** says "this name lives at this IP address".' },
        { t: 'table', title: 'Ports you will meet again and again', head: ['Port', 'Used by', 'Open to the public?'], rows: [
          ['`22`', 'SSH: the secure way to type commands on a remote computer', 'Yes, but locked down with keys'],
          ['`80`', 'HTTP', 'Yes'],
          ['`443`', 'HTTPS', 'Yes'],
          ['`3000`', 'A common choice for a Node.js app while developing', 'No, keep it private'],
          ['`5432`', 'PostgreSQL, a popular database (a program that stores data safely)', 'No, never'],
        ] },
        { t: 'hand', text: 'The IP address gets you to the building. The port gets you to the right door. Mix them up and you will knock on the wall for an hour.' },
        { t: 'h', text: 'The journey of one request' },
        { t: 'diagram', kind: 'seq', title: 'From typing a name to seeing the page', actors: ['Browser', 'DNS', 'Reverse proxy', 'Your app', 'Database'], messages: [
          { from: 0, to: 1, text: 'Where is notes.example.com?' },
          { from: 1, to: 0, text: '203.0.113.10', dashed: true },
          { from: 0, to: 2, text: 'HTTPS GET /notes (port 443)' },
          { from: 2, to: 3, text: 'HTTP GET /notes (port 3000)' },
          { from: 3, to: 4, text: 'give me the notes' },
          { from: 4, to: 3, text: 'rows', dashed: true },
          { from: 3, to: 2, text: '200 OK + data', dashed: true },
          { from: 2, to: 0, text: 'same response, encrypted', dashed: true },
        ] },
        { t: 'p', text: 'One new face there. A **reverse proxy** is a program that stands in front of your app. It receives every visitor on ports 80 and 443, handles the encryption, and passes the request to your app on a private port. Nginx and Caddy are two popular ones, and we set one up later.' },
        { t: 'h', text: 'A tiny app we can deploy' },
        { t: 'p', text: 'Throughout this topic we ship a small notes service written in JavaScript. **Node.js** is the program that runs JavaScript outside a browser. Here is the smallest version, in a file called `server.js`.' },
        { t: 'code', lang: 'js', title: 'server.js', code: `import { createServer } from 'node:http';

const PORT = process.env.PORT || 3000;

const server = createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ message: 'Notes service is up', path: req.url }));
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(\`Listening on port \${PORT}\`);
});`,
          notes: [
            { line: 1, text: 'The built-in Node toolbox for speaking HTTP. Nothing to install.' },
            { line: 3, text: 'An environment variable is a named setting given to a program from outside. The hosting machine can choose the port without any code change.' },
            { line: 5, text: 'This function runs once for every request.' },
            { line: 7, text: 'JSON is a common text format for data. Here we send some back.' },
            { line: 10, text: '0.0.0.0 means "accept connections arriving on any network connection of this machine", not only from the machine itself.' },
          ] },
        { t: 'p', text: 'Save it, create a file called `package.json` next to it containing `{ "type": "module" }` (this allows the `import` syntax), and start it with `node server.js`. A **terminal** is a window where you type commands (the next lecture covers it). In a second terminal window, ask it something with `curl`, a small command that sends a request and prints the response.' },
        { t: 'code', lang: 'bash', title: 'Talk to your app', code: `node server.js

# in a second terminal window
curl http://localhost:3000/notes`,
          notes: [
            { line: 1, text: 'Starts the program. It keeps running until you press Ctrl + C.' },
            { line: 4, text: 'localhost is the name every computer uses for itself.' },
          ],
          output: `{"message":"Notes service is up","path":"/notes"}` },
        { t: 'callout', kind: 'mistake', title: 'localhost is not a link you can share', text: 'If you send a friend `http://localhost:3000`, their browser looks for the app on **their own** computer. The word always means "me".' },
        { t: 'quiz', q: 'A friend on another network opens http://localhost:3000, which you sent them. What happens?', options: ['They see your app through the internet', 'Their browser looks for a program on their own computer', 'DNS forwards the request to your laptop', 'The request is sent to your router'], answer: 1, why: 'localhost always refers to the machine making the request.' },
        { t: 'h3', text: 'Walkthrough: follow one request with real values' },
        { t: 'p', text: 'A reader opens `https://notes.example.com/notes`. Here is what each participant knows and does.' },
        { t: 'table', title: 'One request, hop by hop', head: ['Hop', 'Who acts', 'What it uses', 'What comes out'], rows: [
          ['1', 'Browser', 'The name `notes.example.com`', 'A question to DNS'],
          ['2', 'DNS', 'The A record', '`203.0.113.10`'],
          ['3', 'Browser', 'IP plus port 443 (implied by `https`)', 'An encrypted connection'],
          ['4', 'Reverse proxy', 'Path `/notes` and its settings', 'A forwarded request to `127.0.0.1:3000`'],
          ['5', 'Your app', '`req.url` is `/notes`', 'Status 200 and JSON'],
          ['6', 'Proxy, then browser', 'The same response', 'Text on the screen'],
        ] },
        { t: 'code', lang: 'bash', title: 'See hops 2, 3 and 5 yourself', code: `dig +short example.com
curl -v https://example.com -o /dev/null`, notes: [
          { line: 1, text: 'dig asks DNS for the address. On Windows without WSL, use nslookup.' },
          { line: 2, text: '-v narrates the connection. -o /dev/null throws the page itself away so you see only the conversation.' },
        ] },
        { t: 'p', text: 'In the `curl -v` output, lines starting with `*` are notes about the connection (the address it chose, the certificate it checked), lines starting with `>` are your request, and lines starting with `<` are the response.' },
        { t: 'diagram', kind: 'layers', title: 'What sits on one small server', layers: [
          { label: 'Reverse proxy', sub: 'public, ports 80 and 443', tone: 'violet' },
          { label: 'Your app', sub: 'private, port 3000', tone: 'cyan' },
          { label: 'Database', sub: 'private, port 5432', tone: 'amber' },
          { label: 'Linux', sub: 'runs and isolates all three', tone: 'green' },
          { label: 'Machine in a data centre', sub: 'always on, public IP', tone: 'gray' },
        ] },
        { t: 'h3', text: 'Ways to get that server' },
        { t: 'table', title: 'Who looks after what', head: ['Option', 'You manage', 'Good first choice when'], rows: [
          ['A virtual server (a rented Linux machine)', 'Operating system, proxy, app, updates', 'You want to learn how it all works'],
          ['A platform that runs your code or container', 'Your app and its settings', 'You want a link today'],
          ['Static hosting', 'Only files: HTML, CSS, JavaScript', 'There is no server program at all'],
          ['Serverless functions (code run only when a request arrives)', 'One function at a time', 'Traffic is small or comes in bursts'],
        ] },
        { t: 'h', text: 'Environments: the same app in different places' },
        { t: 'p', text: 'Teams run more than one copy of an app. Each copy and its settings is called an **environment**. The code stays the same and the settings differ.' },
        { t: 'diagram', kind: 'flow', title: 'The usual path of a change', direction: 'row', steps: [
          { label: 'Development', sub: 'your laptop, fake data', tone: 'gray' },
          { label: 'Staging', sub: 'a rehearsal copy of the real thing', tone: 'amber' },
          { label: 'Production', sub: 'real users, real data', tone: 'green' },
        ], edges: ['looks right', 'tested'] },
        { t: 'hand', text: 'When a colleague says "it is broken in prod", they mean production. Drop whatever you are doing and read the logs, the written record of what the app did.' },
        { t: 'h', text: 'When a request fails, where did it stop?' },
        { t: 'table', head: ['What you see', 'Where to look'], rows: [
          ['"Server not found"', 'The name: DNS'],
          ['The page spins, then times out', 'The network: a blocked port or a machine that is off'],
          ['"Connection refused"', 'The machine answered, but nothing listens on that port'],
          ['An error page with a number', 'The proxy or the app did receive you'],
        ] },
        { t: 'h3', text: 'Settings come from outside the code' },
        { t: 'p', text: 'Environments only work if the code reads its settings from around it. The app above already does this for `PORT`.' },
        { t: 'code', lang: 'bash', title: 'One program, three behaviours', code: `node server.js
PORT=4000 node server.js
PORT=8080 node server.js`, output: `Listening on port 3000
Listening on port 4000
Listening on port 8080`, notes: [
          { line: 1, text: 'No PORT given, so the code falls back to 3000.' },
          { line: 2, text: 'Written before the command, the variable exists for that run only.' },
          { line: 3, text: 'Same file, another setting. Nothing was edited.' },
        ] },
        { t: 'p', text: 'Stop each run with `Ctrl + C` before starting the next.' },
        { t: 'h', text: 'What a good deployment gives you' },
        { t: 'cards', items: [
          { title: 'Reachable', text: 'A name, an address and open ports, with HTTPS.' },
          { title: 'Repeatable', text: 'The same steps produce the same result every time. This is where Docker, a packaging tool we meet soon, helps.' },
          { title: 'Observable', text: 'You can see what the app is doing and when it fails.' },
          { title: 'Reversible', text: 'A bad release can be undone quickly.' },
        ] },
        { t: 'p', text: 'The rest of this topic fills in those four boxes: first the Linux basics, then containers, then automation, hosting, and keeping things healthy.' },
        { t: 'quiz', q: 'What is the main job of a DNS A record?', options: ['Encrypting traffic', 'Choosing which port the app uses', 'Mapping a domain name to an IP address', 'Restarting a crashed app'], answer: 2, why: 'An A record answers "which IP address does this name point to?".' },
        { t: 'table', title: 'First-deploy problems', head: ['Symptom', 'Cause', 'Fix'], rows: [
          [
            'Works with `localhost` on the server, not from outside',
            'The app listens on `127.0.0.1` only, or a firewall blocks the port',
            'Listen on `0.0.0.0` behind a proxy; open 80 and 443',
          ],
          ['`EADDRINUSE`', 'Another copy still holds the port', 'Stop it, or choose another port'],
          ['The name still shows the old server', 'DNS answers are cached for a while', 'Wait for the record lifetime (TTL) to pass'],
          ['It stops when you log out', 'You started it by hand', 'Run it as a service or a container with a restart policy'],
          ['`Cannot use import statement outside a module`', '`package.json` lacks `"type": "module"`', 'Add it'],
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Run `server.js` on port 4000 and request `/hello` with `curl -i`. A correct result has `HTTP/1.1 200 OK`, a `Content-Type: application/json` header and a body containing `"path":"/hello"`. Then stop the server and run the same `curl` again: you should see a connection failure, which is what "nothing is listening" looks like.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'What happens when you type a URL and press Enter? Give the short version.', a: 'The browser asks DNS for the IP address, opens a connection to that address on port 443, sets up encryption, and sends an HTTP request. A server, often a reverse proxy first, forwards it to the application, which may query a database. The response travels back and the browser draws it.' },
          { q: 'What is the difference between an IP address and a port?', a: 'The IP address identifies a machine on a network. The port identifies which program on that machine should receive the connection.' },
          { q: 'Why have a staging environment?', a: 'To try a release in conditions close to production, including real-like settings and data shapes, before users are affected.' },
        ] },
        { t: 'keypoints', items: [
          'Deployment means running your app where others can reach it, reliably.',
          'DNS turns a name into an IP address; a port picks the program.',
          'A reverse proxy receives public traffic and passes it to your app.',
          '`localhost` always means the computer you are on.',
          'Development, staging and production run the same code with different settings.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 2
    {
      id: 'linux-terminal', title: 'Linux and terminal essentials', minutes: 21, part: 'Part 1 · Start here',
      summary: 'Most servers run Linux and have no screen. Learn to move around, read files, manage processes and log in from afar.',
      blocks: [
        { t: 'h', text: 'Why Linux?' },
        { t: 'p', text: '**Linux** is a free operating system, like Windows or macOS, and it runs most servers and almost all containers (packaged apps, explained in the next lecture). It comes in packaged flavours called **distributions**. **Ubuntu** and **Debian** are common choices for servers, and the commands here work on both.' },
        { t: 'p', text: 'You control a server through a **terminal**, a window where you type commands. The program that reads your line and runs it is the **shell** (usually `bash`). On macOS use the Terminal app. On Windows, install **WSL** (Windows Subsystem for Linux) by running `wsl --install` in an administrator PowerShell, and you get a real Ubuntu terminal.' },
        { t: 'analogy', title: 'Remote control of a machine in another room', text: 'A server is a computer in a locked room with no screen. SSH is a speaking tube into that room, the shell is the assistant at the other end, and every command is one clear sentence you say to them. They do exactly what you said, not what you meant.' },
        { t: 'diagram', kind: 'flow', title: 'What happens to one line you type', steps: [
          { label: 'you press Enter', sub: 'ls -la /srv', tone: 'violet' },
          { label: 'shell splits it', sub: 'program, options, path', tone: 'cyan' },
          { label: 'finds ls on PATH', sub: 'the list of program folders', tone: 'amber' },
          { label: 'kernel runs it', sub: 'checks your permissions', tone: 'green' },
          { label: 'output and exit code', sub: '0 means success', tone: 'pink' },
        ] },
        { t: 'h', text: 'The map of the disk' },
        { t: 'p', text: 'Linux has one tree of folders (called **directories**) starting at `/`, the **root** of the tree. There are no drive letters.' },
        { t: 'diagram', kind: 'tree', title: 'The folders you will actually visit', caption: 'A path such as /var/log/nginx reads from the top of the tree downwards.', root: { label: '/', sub: 'the root', children: [
          { label: 'home', sub: 'personal folders', children: [{ label: 'asha' }] },
          { label: 'etc', sub: 'settings files', tone: 'amber' },
          { label: 'var', sub: 'data that changes', children: [{ label: 'log', sub: 'log files', tone: 'green' }] },
          { label: 'srv', sub: 'a tidy place for your apps' },
          { label: 'tmp', sub: 'temporary files' },
        ] } },
        { t: 'code', lang: 'bash', title: 'Moving around and handling files', code: `pwd
ls -la
cd /var/log
cd ~
mkdir -p notes-app/data
cp .env.example .env
mv old.txt new.txt
rm -r scratch-folder`,
          notes: [
            { line: 1, text: 'Print working directory: where am I?' },
            { line: 2, text: 'List everything, including hidden files (names starting with a dot), with details.' },
            { line: 4, text: '~ is your own home folder.' },
            { line: 5, text: '-p creates the parent folders too and does not complain if they exist.' },
            { line: 6, text: 'Copy a file. The first name is the source.' },
            { line: 8, text: 'Delete a folder and everything in it. There is no recycle bin.' },
          ] },
        { t: 'hand', text: 'Before any rm, run pwd. I mean it. Deleting the right folder in the wrong place is a classic story, and nobody tells it with a smile.' },
        { t: 'h', text: 'Reading files and searching' },
        { t: 'p', text: 'A **log** is a text file where a program writes what happened. Reading logs is half of server work. The `|` sign, called a **pipe**, feeds the output of one command into the next.' },
        { t: 'code', lang: 'bash', title: 'Look inside', code: `cat /etc/os-release
less /var/log/syslog
tail -n 50 app.log
tail -f app.log
grep -i "error" app.log
grep -i "error" app.log | tail -n 20
nano .env`,
          notes: [
            { line: 1, text: 'Print a whole file. This one tells you which Linux you are on.' },
            { line: 2, text: 'Scroll through a long file. Press q to leave.' },
            { line: 4, text: 'Follow: keeps printing new lines as they arrive. Ctrl + C stops it.' },
            { line: 5, text: 'Show only lines containing "error", ignoring capital letters.' },
            { line: 7, text: 'A simple editor in the terminal. Ctrl + O saves, Ctrl + X exits.' },
          ] },
        { t: 'h3', text: 'Redirecting output' },
        { t: 'table', title: 'Where the output goes', head: ['You type', 'Effect'], rows: [
          ['`node server.js > app.log`', 'Normal output goes to the file, replacing it'],
          ['`node server.js >> app.log`', 'Adds to the end'],
          ['`node server.js >> app.log 2>&1`', 'Errors go to the file too'],
          ['`env | sort`', 'A pipe: the output becomes input for `sort`'],
        ] },
        { t: 'h', text: 'Users, root and permissions' },
        { t: 'p', text: 'Linux separates users. The all-powerful one is also called **root**. You normally work as an ordinary user and put `sudo` in front of a command that needs administrator rights.' },
        { t: 'p', text: 'Every file has three sets of permissions: for its **owner**, its **group** (a named set of users) and **everyone else**. Each set can allow **r**ead (4), **w**rite (2) and e**x**ecute (1). Add the numbers to get one digit per set.' },
        { t: 'diagram', kind: 'cells', title: 'Reading rwx r-x r-- (that is 754)', rows: [
          { label: 'Who', cells: ['owner', 'group', 'others'] },
          { label: 'Letters', cells: ['rwx', 'r-x', 'r--'] },
          { label: 'Number', cells: ['7 = 4+2+1', '5 = 4+1', '4'] },
        ] },
        { t: 'table', title: 'Permission numbers worth memorising', head: ['Command', 'Meaning', 'Typical use'], rows: [
          ['`chmod 600 file`', 'Owner reads and writes, nobody else', 'Secret keys, and `.env` files that hold passwords'],
          ['`chmod 644 file`', 'Owner writes, all can read', 'Ordinary files'],
          ['`chmod 755 file`', 'Owner writes, all can read and run', 'Scripts and folders'],
          ['`chmod +x deploy.sh`', 'Adds the right to run it', 'A new script'],
          ['`sudo chown asha:asha file`', 'Changes the owner and group', 'Fixing "permission denied"'],
        ] },
        { t: 'callout', kind: 'mistake', title: 'chmod 777 is not a fix', text: 'It lets every user and every program change the file. Find out who needs access, then give only that.' },
        { t: 'quiz', q: 'A file has permission 640. Who can read it?', options: ['Only the owner', 'Everyone on the machine', 'The owner and members of its group', 'Nobody until chmod +x is run'], answer: 2, why: '6 is read and write for the owner, 4 is read for the group, 0 is nothing for others.' },
        { t: 'h', text: 'Processes, ports and services' },
        { t: 'p', text: 'A running program is a **process**, and each has a number called its **PID**. You stop a process by sending it a **signal**. `SIGTERM` politely asks it to finish. `SIGKILL` ends it immediately, with no chance to tidy up.' },
        { t: 'code', lang: 'bash', title: 'What is running?', code: `ps aux | grep node
top
sudo ss -tlnp
kill 4821
kill -9 4821
df -h
free -h`,
          notes: [
            { line: 1, text: 'List all processes, then keep the lines mentioning node.' },
            { line: 2, text: 'A live view of CPU and memory use. Press q to leave.' },
            { line: 3, text: 'Which programs are listening on which ports. The first command to run when a port is "already in use".' },
            { line: 4, text: 'Sends SIGTERM to PID 4821. Try this first.' },
            { line: 5, text: 'Sends SIGKILL. The last resort.' },
            { line: 6, text: 'Free disk space. A full disk breaks surprising things.' },
          ] },
        { t: 'p', text: 'A program that should always run in the background is a **service**. On Ubuntu a manager called **systemd** starts services at boot and restarts them. You talk to it with `systemctl`.' },
        { t: 'table', title: 'Services and packages', head: ['Command', 'What it does'], rows: [
          ['`sudo systemctl status nginx`', 'Is it running? Shows recent messages'],
          ['`sudo systemctl restart nginx`', 'Stop and start it'],
          ['`sudo systemctl enable nginx`', 'Start it automatically after a reboot'],
          ['`sudo journalctl -u nginx -f`', 'Follow the logs of that service'],
          ['`sudo apt update`', 'Refresh the list of available software'],
          ['`sudo apt install nginx`', 'Install a program. A packaged program is called a **package**'],
        ] },
        { t: 'h', text: 'Walkthrough: the app is unreachable' },
        { t: 'p', text: 'You are on the server and the notes app does not answer. Follow the evidence.' },
        { t: 'code', lang: 'bash', title: 'Four questions, four commands', code: `sudo ss -tlnp | grep 3000
ps aux | grep "[s]erver.js"
tail -n 3 app.log
df -h /`, output: `Error: ENOSPC: no space left on device, write
Filesystem      Size  Used Avail Use% Mounted on
/dev/root        39G   39G     0 100% /`, notes: [
          { line: 1, text: 'Is anything listening on port 3000? No output means no.' },
          { line: 2, text: 'Is the process alive? The [s] trick stops grep from matching its own line.' },
          { line: 3, text: 'What did it say last?' },
          { line: 4, text: 'Is there room to write?' },
        ] },
        { t: 'table', title: 'Reading the answers in order', head: ['Command', 'Output here', 'Meaning'], rows: [
          ['`ss`', 'Nothing', 'No program holds port 3000'],
          ['`ps`', 'Nothing', 'The app is not running at all'],
          ['`tail`', '`ENOSPC`', 'It died because it could not write'],
          ['`df`', '100%', 'The disk is the root cause: free space, then restart'],
        ] },
        { t: 'h3', text: 'Keeping your app running' },
        { t: 'p', text: 'A program started by hand ends when your session ends. To make it a service you describe it in a short file that systemd reads.' },
        { t: 'code', lang: 'ini', title: '/etc/systemd/system/notes.service', code: `[Unit]
Description=Notes service

[Service]
User=asha
WorkingDirectory=/srv/notes
ExecStart=/usr/bin/node server.js
Restart=on-failure

[Install]
WantedBy=multi-user.target`, notes: [
          { line: 5, text: 'Run as an ordinary user, never root.' },
          { line: 7, text: 'Full path to node. Check yours with: command -v node' },
          { line: 8, text: 'Start it again if it crashes.' },
          { line: 11, text: 'Needed so "enable" can start it at boot.' },
        ] },
        { t: 'p', text: 'Then run `sudo systemctl daemon-reload` to make systemd read it, and `sudo systemctl enable --now notes` to start it now and at every boot.' },
        { t: 'diagram', kind: 'flow', title: 'From file to a running service', steps: [
          { label: 'write the unit file', tone: 'violet' },
          { label: 'daemon-reload', sub: 'systemd reads it', tone: 'cyan' },
          { label: 'enable --now', sub: 'start now and at boot', tone: 'amber' },
          { label: 'status', sub: 'is it active?', tone: 'green' },
          { label: 'journalctl -u notes', sub: 'what did it print?', tone: 'pink' },
        ] },
        { t: 'h', text: 'SSH: logging in from far away' },
        { t: 'p', text: '**SSH** (Secure Shell) gives you a terminal on another computer, encrypted. Instead of a password you should use a **key pair**: a **private key** that never leaves your laptop, and a **public key** that you copy to the server.' },
        { t: 'code', lang: 'bash', title: 'Create a key and log in', code: `ssh-keygen -t ed25519 -C "asha laptop"
ssh-copy-id asha@203.0.113.10
ssh asha@203.0.113.10
scp notes.txt asha@203.0.113.10:/home/asha/
exit`,
          notes: [
            { line: 1, text: 'Makes the pair. ed25519 is a modern, compact key type. Set a passphrase when asked.' },
            { line: 2, text: 'Adds your public key to the server. It asks for the password one last time.' },
            { line: 3, text: 'user@address. You are now typing on the server.' },
            { line: 4, text: 'Copy a file over the same secure channel.' },
          ] },
        { t: 'diagram', kind: 'seq', title: 'Why a key is safer than a password', actors: ['Your laptop', 'Server'], messages: [
          { from: 0, to: 1, text: 'I am asha, here is my public key' },
          { from: 1, to: 0, text: 'prove you hold the private half', dashed: true },
          { from: 0, to: 1, text: 'signature made with the private key' },
          { from: 1, to: 0, text: 'signature checks out, welcome', dashed: true },
        ] },
        { t: 'hand', text: 'The public key is a padlock you can hand to anyone. The private key is the only thing that opens it. Never paste the private one into a chat, ever.' },
        { t: 'callout', kind: 'tip', title: 'Help is built in', text: 'Add `--help` to most commands, or run `man ls` to read the manual (press `q` to leave). Press the Tab key to complete names, and the up arrow to bring back the last command.' },
        { t: 'quiz', q: 'Your app fails to start with "address already in use" on port 3000. Which command helps most?', options: ['`df -h`', '`chmod 755 server.js`', '`ssh-keygen`', '`sudo ss -tlnp`'], answer: 3, why: '`ss -tlnp` lists listening ports and the process holding each one.' },
        { t: 'table', title: 'Terminal problems: symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['`command not found`', 'Not installed or a typo', '`sudo apt install ...`, check spelling'],
          ['`Permission denied`', 'Wrong owner or missing right', '`ls -l`, then `chown` or `chmod` narrowly'],
          ['`Permission denied (publickey)`', 'Wrong user or key', '`ssh -v` shows which keys were offered'],
          ['`UNPROTECTED PRIVATE KEY FILE`', 'Others can read the key', '`chmod 600 ~/.ssh/id_ed25519`'],
          ['The terminal seems frozen', 'A program is waiting, or you pressed `Ctrl + S`', '`Ctrl + C`, or `Ctrl + Q`'],
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Create `~/practice/app.log` with three lines, one containing the word ERROR (use `echo "..." >> app.log`). Then print only the error line, count all lines, and make the file readable by you alone. Correct results: `grep ERROR app.log` shows one line, `wc -l app.log` shows `3`, and `ls -l` starts with `-rw-------`.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'What is the difference between SIGTERM and SIGKILL?', a: 'SIGTERM can be caught, so the program can finish requests and close files. SIGKILL cannot be caught or ignored and ends the process at once. Always try SIGTERM first.' },
          { q: 'How would you find what is filling a server disk?', a: 'Start with `df -h` to see which disk is full, then `sudo du -sh /var/* | sort -h` to see which folders are largest. Logs and old downloads kept by tools are frequent causes.' },
          { q: 'Why prefer SSH keys to passwords?', a: 'The private key is never sent, it cannot realistically be guessed, and you can then turn password login off completely.' },
        ] },
        { t: 'keypoints', items: [
          'Linux has one folder tree starting at `/`.',
          '`ls`, `cd`, `tail -f` and `grep` cover most daily work.',
          'Permissions are owner, group, others; keep secrets at `600`.',
          '`ss -tlnp` shows ports, `systemctl` manages services.',
          'Log in with SSH keys and never share the private key.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 3
    {
      id: 'containers-images-commands', title: 'Containers, virtual machines, images and core commands', minutes: 22, part: 'Part 2 · Docker',
      summary: 'What a container really is, how it differs from a virtual machine, and the dozen commands you will use every day.',
      blocks: [
        { t: 'h', text: 'The problem: it works on my machine' },
        { t: 'p', text: 'Your app needs a certain version of Node, certain libraries (ready-made code written by others) and certain settings. Your laptop has them. Your teammate has an older Node. The server has none of them. Every difference is a bug waiting to happen.' },
        { t: 'p', text: 'A **container** solves this by packing your app together with everything it needs, and running it walled off from the rest of the machine. **Docker** is the most widely known tool for building and running containers.' },
        { t: 'analogy', title: 'In real life', text: 'Shipping containers. A crane does not care whether the box holds shoes or mangoes. The box has a standard shape, so any ship, truck or port can handle it. Software containers give your app that standard shape.' },
        { t: 'h', text: 'Containers and virtual machines' },
        { t: 'p', text: 'A **virtual machine (VM)** is a whole pretend computer. A program called a **hypervisor** divides the real hardware, and each VM installs its own operating system. A **container** is lighter: all containers share the **kernel** (the core of the operating system, which talks to the hardware) of the machine they run on.' },
        { t: 'diagram', kind: 'layers', title: 'A virtual machine stack', layers: [
          { label: 'App + libraries', sub: 'inside each VM', tone: 'green' },
          { label: 'Full guest operating system', sub: 'one per VM, with its own kernel', tone: 'amber' },
          { label: 'Hypervisor', tone: 'violet' },
          { label: 'Physical hardware', tone: 'gray' },
        ] },
        { t: 'diagram', kind: 'layers', title: 'A container stack', layers: [
          { label: 'App + libraries', sub: 'inside each container', tone: 'green' },
          { label: 'Container engine', sub: 'Docker', tone: 'violet' },
          { label: 'One shared Linux kernel', tone: 'amber' },
          { label: 'Hardware (or a VM)', tone: 'gray' },
        ] },
        { t: 'table', title: 'Side by side', head: ['Question', 'Virtual machine', 'Container'], rows: [
          ['Own kernel?', 'Yes', 'No, shares the host kernel'],
          ['Start time', 'Tens of seconds or more', 'Usually around a second or less'],
          ['Size', 'Often several gigabytes', 'Often tens or hundreds of megabytes'],
          ['Isolation', 'Stronger', 'Good, but a thinner wall'],
          ['Typical use', 'Renting a server, running a different operating system', 'Packaging and running an app'],
        ] },
        { t: 'p', text: 'How does the wall work? The Linux kernel offers **namespaces**, which limit what a process can *see* (its own process list, network and files), and **cgroups**, which limit what it can *use* (memory and CPU). A container is an ordinary Linux process wearing those two restrictions.' },
        { t: 'hand', text: 'Say it out loud: a container is a process, not a small computer. Half of all container confusion disappears once this sinks in.' },
        { t: 'h', text: 'Image, container, registry' },
        { t: 'p', text: 'An **image** is a read-only package: files plus instructions on what to run. A **container** is a running (or stopped) instance of an image. A **registry** is an online store of images. **Docker Hub** is the default one.' },
        { t: 'diagram', kind: 'flow', title: 'How the three relate', direction: 'row', steps: [
          { label: 'Registry', sub: 'stores images', tone: 'violet' },
          { label: 'Image', sub: 'a frozen template on your disk', tone: 'amber' },
          { label: 'Container', sub: 'a live copy of the template', tone: 'green' },
        ], edges: ['docker pull', 'docker run'] },
        { t: 'p', text: 'An image name such as `nginx:1.29-alpine` has two parts: the name, and after the colon a **tag** that labels a version or variant. With no tag Docker assumes `latest`, which is only a default label and does not promise the newest version.' },
        { t: 'h', text: 'Installing Docker' },
        { t: 'table', title: 'Which Docker do I install?', head: ['System', 'Install', 'Note'], rows: [
          ['macOS and Windows', '**Docker Desktop**', 'Runs a small Linux VM for you. Free for personal use, education and small businesses; larger companies pay'],
          ['Linux server', '**Docker Engine**', 'Follow the official page at docs.docker.com/engine/install'],
        ] },
        { t: 'p', text: 'The `docker` command you type is a **client**. It sends your wishes to a background service called the **Docker daemon**, which does the real work. If you see "Cannot connect to the Docker daemon", the service is not running or you lack permission to reach it.' },
        { t: 'code', lang: 'bash', title: 'Your first containers', code: `docker version
docker run hello-world

docker run -d --name web -p 8080:80 nginx:alpine
curl http://localhost:8080`,
          notes: [
            { line: 1, text: 'Shows both client and daemon versions, so it also proves they can talk.' },
            { line: 2, text: 'Downloads a tiny test image, runs it, prints a greeting and exits.' },
            { line: 4, text: 'Start nginx (a web server) in the background and call it web.' },
            { line: 5, text: 'Your request to port 8080 on your machine is forwarded to port 80 inside the container.' },
          ] },
        { t: 'diagram', kind: 'cells', title: 'Reading -p 8080:80', caption: 'Left is the outside, right is the inside.', rows: [
          { label: 'Value', cells: ['8080', ':', '80'] },
          { label: 'Side', cells: ['your machine', '', 'container'] },
        ] },
        { t: 'quiz', q: 'You run docker run -p 5000:3000 myapp, and the app listens on port 3000. Which address works on your machine?', options: ['http://localhost:5000', 'http://localhost:3000', 'http://myapp:3000', 'http://localhost:80'], answer: 0, why: 'The number on the left is the port on your machine. It forwards to 3000 inside.' },
        { t: 'h3', text: 'What docker run does, step by step' },
        { t: 'diagram', kind: 'seq', title: 'docker run -d -p 8080:80 nginx:alpine', actors: ['docker CLI', 'daemon', 'registry', 'container'], messages: [
          { from: 0, to: 1, text: 'run this image' },
          { from: 1, to: 1, text: 'is the image on disk?' },
          { from: 1, to: 2, text: 'no: pull nginx:alpine' },
          { from: 2, to: 1, text: 'layers', dashed: true },
          { from: 1, to: 3, text: 'create: writable layer, network, port rule' },
          { from: 1, to: 3, text: 'start the main process (nginx)' },
          { from: 1, to: 0, text: 'prints the container ID', dashed: true },
        ] },
        { t: 'p', text: 'Two things follow from this. The first run is slow because of the download, and later runs are quick. And `docker run` always **creates a new** container, while `docker start` wakes an existing one with its files and settings.' },
        { t: 'h', text: 'The daily commands' },
        { t: 'code', lang: 'bash', title: 'Look, enter, stop, remove', code: `docker ps
docker ps -a
docker logs -f web
docker exec -it web sh
docker inspect web
docker stop web
docker start web
docker rm -f web`,
          notes: [
            { line: 1, text: 'Running containers only.' },
            { line: 2, text: 'All of them, including stopped ones. Look here when a container "vanished".' },
            { line: 3, text: 'What the app printed. -f keeps following.' },
            { line: 4, text: 'Open a shell inside the running container. -it makes it interactive. Type exit to leave.' },
            { line: 5, text: 'Every detail as JSON: ports, environment, state, exit code.' },
            { line: 6, text: 'Sends SIGTERM, waits (10 seconds by default), then SIGKILL.' },
            { line: 8, text: 'Delete the container. -f stops it first.' },
          ] },
        { t: 'diagram', kind: 'graph', title: 'Life of a container', nodes: [
          { id: 'img', label: 'image', x: 8, y: 50, tone: 'amber' },
          { id: 'run', label: 'running', x: 45, y: 20, tone: 'green' },
          { id: 'stop', label: 'stopped', x: 45, y: 80, tone: 'gray' },
          { id: 'gone', label: 'removed', x: 90, y: 80, tone: 'red' },
        ], edges: [
          { from: 'img', to: 'run', label: 'run', directed: true },
          { from: 'run', to: 'stop', label: 'stop or crash', directed: true },
          { from: 'stop', to: 'run', label: 'start', directed: true },
          { from: 'stop', to: 'gone', label: 'rm', directed: true },
        ] },
        { t: 'p', text: 'A container lives exactly as long as its main process. If that process finishes or crashes, the container stops. Files written inside it stay while it exists and are lost when it is removed.' },
        { t: 'table', title: 'Flags and clean-up cheat sheet', head: ['Command or flag', 'Meaning'], rows: [
          ['`-d`', 'Detached: run in the background'],
          ['`--rm`', 'Delete the container when it exits'],
          ['`-e KEY=value`', 'Set an environment variable'],
          ['`--restart unless-stopped`', 'Start again after a crash or reboot'],
          ['`docker images`', 'List images on your disk'],
          ['`docker rmi nginx:alpine`', 'Remove an image'],
          ['`docker system df`', 'How much disk Docker is using'],
          ['`docker system prune`', 'Remove stopped containers, unused networks, dangling (unnamed) images and build cache. It asks first'],
        ] },
        { t: 'hand', text: 'Treat containers like paper cups, not like your favourite mug. If one misbehaves, throw it away and pour a fresh one from the image.' },
        { t: 'h3', text: 'Walkthrough: why did my container stop?' },
        { t: 'code', lang: 'bash', title: 'A container that exits at once', code: `docker run -d --name job alpine echo "done"
docker ps
docker ps -a --filter name=job
docker logs job
docker inspect -f '{{.State.ExitCode}}' job`, output: `done
0`, notes: [
          { line: 1, text: 'The main process is echo. It prints one word and ends.' },
          { line: 2, text: 'job is not listed: it is not running.' },
          { line: 3, text: 'Here it is, with status Exited (0).' },
          { line: 4, text: 'What it printed is kept.' },
          { line: 5, text: '-f picks one value out of the JSON.' },
        ] },
        { t: 'table', title: 'Exit codes you will see', head: ['Code', 'Usually means', 'First check'], rows: [
          ['0', 'The program finished normally', 'Was it meant to keep running?'],
          ['1', 'The app reported an error', '`docker logs`'],
          ['125', 'Docker itself could not run it', 'The error message and your flags'],
          ['126 / 127', 'Command cannot be executed / not found', 'Spelling and the image contents'],
          ['137', 'Killed with SIGKILL, often out of memory', '`inspect` for `OOMKilled`'],
          ['143', 'Ended by SIGTERM', 'Someone or something stopped it'],
        ] },
        { t: 'h', text: 'Try it: change something inside' },
        { t: 'code', lang: 'bash', title: 'Prove that containers forget', code: `docker run -d --name demo -p 8081:80 nginx:alpine
docker exec demo sh -c 'echo "Hello from me" > /usr/share/nginx/html/index.html'
curl http://localhost:8081

docker rm -f demo
docker run -d --name demo -p 8081:80 nginx:alpine
curl http://localhost:8081
docker rm -f demo`,
          notes: [
            { line: 2, text: 'Run one command inside the container: overwrite the home page nginx serves.' },
            { line: 3, text: 'You get your own text back.' },
            { line: 6, text: 'A new container from the same image.' },
            { line: 7, text: 'The default nginx page is back. The image never changed.' },
          ] },
        { t: 'p', text: 'This is a feature. Because every container starts from the same image, you never inherit yesterday\'s manual fixes. When you want a change to last, you put it into the image (next lecture) or into storage outside the container.' },
        { t: 'quiz', q: 'A container stopped a moment after you started it and docker ps shows nothing. What should you do first?', options: ['Reinstall Docker', 'Run docker ps -a, then docker logs on that container', 'Pull the image again', 'Restart your computer'], answer: 1, why: 'Stopped containers still exist and keep their logs, which usually explain why the main process ended.' },
        { t: 'table', title: 'Container problems: symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['`port is already allocated`', 'Another container or program uses the host port', 'Change the left number, or stop the other'],
          ['`name is already in use`', 'A stopped container still has the name', '`docker rm name`'],
          [
            'The page does not load though the container runs',
            '`-p` missing, reversed, or the app listens on 127.0.0.1 inside',
            '`docker ps` shows the mapping; listen on 0.0.0.0',
          ],
          ['My change disappeared', 'The container was replaced', 'Put it in the image or a volume'],
          [
            '`permission denied` on the Docker socket (Linux)',
            'Your user cannot reach the daemon',
            'Use `sudo`, or join the `docker` group knowing it equals root access',
          ],
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Run two nginx containers at once on ports 8081 and 8082, change the home page of only one, and `curl` both. A correct result shows your text on one port and the standard "Welcome to nginx" page on the other, which proves each container has its own writable layer. Remove both with `docker rm -f`.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'How is a container different from a virtual machine?', a: 'A VM runs a full guest operating system on a hypervisor. A container is an isolated process that shares the host kernel, using namespaces for visibility and cgroups for resource limits. Containers start faster and are smaller; VMs isolate more strongly.' },
          { q: 'What is the difference between an image and a container?', a: 'An image is a read-only template. A container is an instance of it with its own writable layer and process. One image can start many containers.' },
          { q: 'What is the difference between docker run and docker start?', a: '`run` creates a new container from an image and starts it. `start` starts an existing stopped container again.' },
        ] },
        { t: 'keypoints', items: [
          'A container is an isolated process sharing the host kernel.',
          'Image is the template, container is the instance, registry is the store.',
          '`-p host:container` publishes a port.',
          '`ps -a`, `logs` and `exec` are your first debugging tools.',
          'Containers are disposable; do not keep precious data inside them.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 4
    {
      id: 'dockerfile-layers', title: 'Writing Dockerfiles: layers and caching', minutes: 21, part: 'Part 2 · Docker',
      summary: 'Turn your own app into an image, understand why builds are slow, and make them fast by ordering lines well.',
      blocks: [
        { t: 'h', text: 'A Dockerfile is a recipe' },
        { t: 'p', text: 'So far you ran images other people made. A **Dockerfile** is a plain text file, named exactly `Dockerfile`, that lists the steps to build your own. Each line starts with an **instruction** in capitals.' },
        { t: 'p', text: 'Our app now has some outside code to install. **npm** is the installer that comes with Node, and a **dependency** is a library your app needs. `package.json` lists dependencies, and `package-lock.json` (the **lock file**) records the exact versions that were installed. Running `npm install` once creates both the lock file and the `node_modules` folder.' },
        { t: 'diagram', kind: 'tree', title: 'The project folder', root: { label: 'notes-api', children: [
          { label: 'Dockerfile', tone: 'green' },
          { label: '.dockerignore', tone: 'amber' },
          { label: 'package.json' },
          { label: 'package-lock.json' },
          { label: 'server.js' },
          { label: 'node_modules', sub: 'installed libraries, not copied', tone: 'red' },
        ] } },
        { t: 'code', lang: 'dockerfile', title: 'Dockerfile', code: `# syntax=docker/dockerfile:1
FROM node:26-alpine
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY . .
ENV NODE_ENV=production
EXPOSE 3000
USER node
CMD ["node", "server.js"]`,
          notes: [
            { line: 2, text: 'The starting image: Node 26 on Alpine, a very small Linux. Every Dockerfile starts from some base.' },
            { line: 3, text: 'The folder inside the image where later lines work. It is created if missing.' },
            { line: 4, text: 'Copy only the two dependency files first. The reason is the whole caching story below.' },
            { line: 5, text: 'RUN executes during the build. npm ci installs exactly what the lock file says; --omit=dev skips tools needed only while developing.' },
            { line: 6, text: 'Now copy the rest of the source code.' },
            { line: 8, text: 'A note for readers and tools. It does NOT open the port; -p does that.' },
            { line: 9, text: 'Stop being root. The official Node images include a user called node.' },
            { line: 10, text: 'The command run when a container starts.' },
          ] },
        { t: 'code', lang: 'bash', title: 'Build it and run it', code: `docker build -t notes-api:1.0 .
docker run -d --name notes -p 3000:3000 notes-api:1.0
curl http://localhost:3000/health
docker logs notes`,
          notes: [
            { line: 1, text: '-t gives the image a name and tag. The final dot is the build context: the folder sent to the builder.' },
            { line: 2, text: 'A new container from your own image.' },
            { line: 3, text: 'Any path works with the tiny server from the first lecture. Real apps keep a /health address for checks.' },
          ] },
        { t: 'hand', text: 'That lonely dot at the end of docker build is not decoration. Forget it and the command fails; run it from your home folder and Docker may try to send your entire life to the builder.' },
        { t: 'analogy', title: 'A layer cake with a recipe card', text: 'Each instruction adds one layer to the cake. If you want to change the filling in the middle, you must bake everything above it again, but the layers below stay as they are. So put the filling you keep changing near the top.' },
        { t: 'h3', text: 'What the builder does with each line' },
        { t: 'diagram', kind: 'flow', title: 'For every instruction, in order', steps: [
          { label: 'read the line', tone: 'violet' },
          { label: 'seen before?', sub: 'same line, same input files, same parent', tone: 'cyan' },
          { label: 'yes: reuse', sub: 'marked CACHED', tone: 'green' },
          { label: 'no: run it', sub: 'in a temporary container', tone: 'amber' },
          { label: 'save the changes', sub: 'as a new layer', tone: 'pink' },
        ] },
        { t: 'p', text: 'So `RUN` happens once, while building. `CMD` is only written down in the image and happens later, each time a container starts.' },
        { t: 'diagram', kind: 'seq', title: 'Build time and run time', actors: ['you', 'builder', 'image', 'container'], messages: [
          { from: 0, to: 1, text: 'docker build' },
          { from: 1, to: 1, text: 'FROM, COPY, RUN npm ci' },
          { from: 1, to: 2, text: 'save layers and the CMD note' },
          { from: 0, to: 2, text: 'docker run' },
          { from: 2, to: 3, text: 'new writable layer, execute CMD' },
        ] },
        { t: 'h', text: 'The build context and .dockerignore' },
        { t: 'p', text: 'The **build context** is the set of files the builder can copy from. A `.dockerignore` file lists what to leave out. This keeps builds fast and, more importantly, keeps secrets out of your image.' },
        { t: 'code', lang: 'text', title: '.dockerignore', code: `node_modules
.git
.env
.env.*
*.log
coverage
secrets
Dockerfile
compose.yaml`,
          notes: [
            { line: 1, text: 'Libraries from your laptop may be built for the wrong system. Install them inside the image instead.' },
            { line: 2, text: 'Project history is large and not needed to run the app.' },
            { line: 3, text: 'Passwords must never be baked into an image.' },
          ] },
        { t: 'h', text: 'Layers' },
        { t: 'p', text: 'An image is a stack of **layers**. A layer is the set of file changes made by one step. Layers are read-only and shared: if ten images start from the same base, the base is stored once. When a container runs, Docker adds one thin **writable layer** on top.' },
        { t: 'diagram', kind: 'layers', title: 'Our image, top to bottom', layers: [
          { label: 'Writable container layer', sub: 'only while a container exists', tone: 'red' },
          { label: 'COPY . .', sub: 'your source code, changes often', tone: 'amber' },
          { label: 'RUN npm ci', sub: 'libraries, changes rarely', tone: 'green' },
          { label: 'COPY package files', tone: 'green' },
          { label: 'FROM node:26-alpine', sub: 'base layers, shared between images', tone: 'gray' },
        ] },
        { t: 'h', text: 'The build cache' },
        { t: 'p', text: 'To save time, the builder reuses a previous layer if the instruction and its input files are unchanged. This is the **cache**. The catch: once one step changes, **every step after it runs again**.' },
        { t: 'compare', left: { title: 'Slow: copy everything first', tone: 'bad', lang: 'dockerfile', code: `COPY . .
RUN npm ci` }, right: { title: 'Fast: dependencies first', tone: 'good', lang: 'dockerfile', code: `COPY package*.json ./
RUN npm ci
COPY . .` } },
        { t: 'table', title: 'You change one line in server.js. What runs again?', head: ['Step', 'Slow version', 'Fast version'], rows: [
          ['Copy dependency files', 'Part of `COPY . .`', 'Cached'],
          ['`npm ci`', '**Runs again**', 'Cached'],
          ['Copy source', 'Runs again', 'Runs again (quick)'],
        ] },
        { t: 'hand', text: 'Rule of thumb: put what changes least at the top, what changes most at the bottom. Like packing a bag: the thing you need every five minutes goes on top.' },
        { t: 'quiz', q: 'A Dockerfile copies the two package files, runs npm ci, then copies the rest of the source. Which change forces npm ci to run again?', options: ['Editing server.js', 'Adding a comment to a README', 'Adding a library, which changes package-lock.json', 'Running a new container'], answer: 2, why: 'The cache for `npm ci` depends on the files copied before it, which are the two package files.' },
        { t: 'h3', text: 'Walkthrough: read a second build' },
        { t: 'p', text: 'You edit one line in `server.js` and build again. This is the shape of the output, shortened.' },
        { t: 'code', lang: 'bash', title: 'Rebuild after a code change', code: 'docker build -t notes-api:1.1 .', output: ` => [1/5] FROM docker.io/library/node:26-alpine
 => CACHED [2/5] WORKDIR /app
 => CACHED [3/5] COPY package.json package-lock.json ./
 => CACHED [4/5] RUN npm ci --omit=dev
 => [5/5] COPY . .
 => exporting to image` },
        { t: 'p', text: '`CACHED` appears on every step above the change. Only the copy of your source runs again, so the build takes seconds and the library layer is not stored twice.' },
        { t: 'h', text: 'Instructions worth knowing' },
        { t: 'table', head: ['Instruction', 'When it acts', 'Purpose'], rows: [
          ['`FROM`', 'Build', 'Choose the base image'],
          ['`RUN`', 'Build', 'Execute a command and save the result as a layer'],
          ['`COPY`', 'Build', 'Copy files from the context (prefer it to `ADD`)'],
          ['`ARG`', 'Build only', 'A value you can pass with `--build-arg`'],
          ['`ENV`', 'Build and run', 'An environment variable stored in the image'],
          ['`EXPOSE`', 'Documentation', 'Which port the app uses'],
          ['`USER`', 'Build and run', 'Which user runs later steps and the app'],
          ['`ENTRYPOINT`', 'Run', 'The fixed program to start'],
          ['`CMD`', 'Run', 'Default command or default arguments'],
        ] },
        { t: 'h', text: 'CMD, ENTRYPOINT and the two forms' },
        { t: 'p', text: 'The bracket style `["node", "server.js"]` is the **exec form**: Docker starts the program directly. The plain style `CMD node server.js` is the **shell form**: a shell starts first and your app may run underneath it. Then the stop signal can fail to reach your app, and every stop takes the full 10 second wait.' },
        { t: 'codetabs', tabs: [
          { label: 'CMD only', lang: 'dockerfile', code: `CMD ["node", "server.js"]
# docker run img            -> node server.js
# docker run img sh         -> sh (CMD is replaced)` },
          { label: 'ENTRYPOINT + CMD', lang: 'dockerfile', code: `ENTRYPOINT ["node", "cli.js"]
CMD ["--help"]
# docker run img            -> node cli.js --help
# docker run img export     -> node cli.js export` },
        ] },
        { t: 'callout', kind: 'tip', title: 'Combine related RUN steps', text: 'Files deleted in a later layer still take space in the earlier one. Install and clean up in the **same** `RUN`, for example `apt-get update && apt-get install -y --no-install-recommends curl && rm -rf /var/lib/apt/lists/*`.' },
        { t: 'h', text: 'When the cache surprises you' },
        { t: 'table', title: 'Cache questions', head: ['Situation', 'What happens', 'What to do'], rows: [
          ['A `RUN` downloads "the newest" of something', 'The text of the line is unchanged, so the old result is reused', 'Ask for a specific version'],
          ['You want to rebuild everything', 'Cache is normally used', '`docker build --no-cache .`'],
          ['The base image got a security fix', 'You may still build on the old local copy', '`docker build --pull .`'],
          ['You want to see each step in full', 'Output is folded by default', '`docker build --progress=plain .`'],
        ] },
        { t: 'quiz', q: 'Why prefer CMD ["node", "server.js"] over CMD node server.js?', options: ['It makes the image much smaller', 'It opens the port automatically', 'It enables the build cache', 'The app receives stop signals directly'], answer: 3, why: 'Exec form starts the program itself, without a shell in between that may swallow signals.' },
        { t: 'table', title: 'Build failures: symptom, cause, fix', head: ['Message', 'Cause', 'Fix'], rows: [
          [
            '`npm ci` can only install with an existing lock file',
            '`package-lock.json` is missing or ignored',
            'Run `npm install` once and commit the lock file',
          ],
          [
            '`COPY failed` or "not found"',
            'The file is outside the build context or listed in `.dockerignore`',
            'Build from the project folder; check the ignore file',
          ],
          [
            '`EACCES` when the app writes a file',
            '`/app` is owned by root and the app runs as `node`',
            'Create a data folder and `chown` it to `node` before `USER node`',
          ],
          ['Container exits with `Cannot find module`', 'Source or libraries never reached the image', '`docker run --rm -it image sh` and look'],
        ] },
        { t: 'code', lang: 'docker', title: 'A writable folder for a non-root app', code: `RUN mkdir -p /app/data && chown node:node /app/data
USER node`, notes: [
          { line: 1, text: 'Create and hand over the folder while the build is still root.' },
          { line: 2, text: 'From here on, and when the container runs, the user is node.' },
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Add a `.dockerignore` containing `.env`, create a file `.env` with `SECRET=test`, build, and run `docker run --rm notes-api:1.0 ls -a`. A correct result lists `server.js` and `node_modules` but no `.env`. Then remove the line from `.dockerignore`, rebuild, and watch the secret appear. Put the line back.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'How does Docker layer caching work?', a: 'Each step is reused if its instruction and inputs match a previous build. The first step that differs, and all steps after it, are rebuilt. So order from least to most frequently changing.' },
          { q: 'What is the difference between RUN, CMD and ENTRYPOINT?', a: '`RUN` executes while building and creates a layer. `CMD` and `ENTRYPOINT` describe what runs when a container starts: `ENTRYPOINT` is the fixed program, `CMD` supplies a default command or arguments that can be overridden.' },
          { q: 'Why use npm ci rather than npm install in a Dockerfile?', a: '`npm ci` installs exactly what the lock file records and fails if it disagrees with `package.json`, so builds are repeatable.' },
        ] },
        { t: 'keypoints', items: [
          'A Dockerfile is the recipe; `docker build -t name:tag .` cooks it.',
          'Use `.dockerignore` to keep junk and secrets out.',
          'Images are stacks of layers; a change rebuilds everything after it.',
          'Copy dependency files and install before copying source.',
          'Use exec form for `CMD`.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 5
    {
      id: 'multi-stage-secure-images', title: 'Multi-stage builds: small and secure images', minutes: 21, part: 'Part 2 · Docker',
      summary: 'Ship only what you need, run without root, stop leaking secrets and shut down politely.',
      blocks: [
        { t: 'h', text: 'Why size and contents matter' },
        { t: 'p', text: 'Every file in your image has to be stored, downloaded on each new server, and kept free of security holes. A compiler sitting in a production image does nothing for your users and helps an intruder.' },
        { t: 'p', text: 'Many apps have a **build step**: a command that turns source code into the files that actually run. For example, **TypeScript** (JavaScript with type checks) is converted into plain JavaScript in a folder such as `dist`. The converting tools are needed during the build, not afterwards.' },
        { t: 'analogy', title: 'A workshop and a showroom', text: 'The workshop has saws, glue and offcuts. Customers only see the showroom, where the finished chair stands. A multi-stage build does the work in the workshop and carries only the chair into a clean showroom.' },
        { t: 'h', text: 'Multi-stage builds' },
        { t: 'p', text: 'A Dockerfile can have several `FROM` lines. Each starts a new **stage**. You do the heavy work in one stage and copy only the results into a clean final one. Everything else is left behind.' },
        { t: 'diagram', kind: 'flow', title: 'Only the last stage becomes your image', direction: 'row', steps: [
          { label: 'deps', sub: 'production libraries', tone: 'amber' },
          { label: 'build', sub: 'all libraries + compiler', tone: 'violet' },
          { label: 'runtime', sub: 'libraries + built files', tone: 'green' },
        ], edges: ['', 'copy dist'], caption: 'The runtime stage takes node_modules from deps and dist from build.' },
        { t: 'code', lang: 'dockerfile', title: 'A production Dockerfile', code: `# syntax=docker/dockerfile:1
FROM node:26-alpine AS base
WORKDIR /app
COPY package.json package-lock.json ./

FROM base AS deps
RUN npm ci --omit=dev

FROM base AS build
RUN npm ci
COPY . .
RUN npm run build

FROM node:26-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production
COPY --from=deps /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY package.json ./
USER node
EXPOSE 3000
CMD ["node", "dist/server.js"]`,
          notes: [
            { line: 2, text: 'AS gives the stage a name so later lines can refer to it.' },
            { line: 6, text: 'A stage that holds only the libraries needed to run.' },
            { line: 10, text: 'The build stage installs everything, including the compiler.' },
            { line: 12, text: 'Runs the build script defined in package.json.' },
            { line: 14, text: 'A fresh start. Nothing from earlier stages comes along unless you copy it.' },
            { line: 17, text: '--from copies out of another stage instead of out of your folder.' },
            { line: 20, text: 'Files above are owned by root, so the app can read but not rewrite them. That is a good thing.' },
          ] },
        { t: 'hand', text: 'Think of it as cooking: the kitchen is full of pans and peels, but only the plate goes to the table. The runtime stage is the plate.' },
        { t: 'code', lang: 'bash', title: 'Inspect what you built', code: `docker build -t notes-api:2.0 .
docker images notes-api
docker history notes-api:2.0
docker build --target build -t notes-api:debug .`,
          notes: [
            { line: 2, text: 'Compare the sizes of your tags.' },
            { line: 3, text: 'Shows each layer, its size and the instruction that made it.' },
            { line: 4, text: 'Stop at a named stage. Handy when the build step itself is failing.' },
          ] },
        { t: 'h3', text: 'What moves between stages' },
        { t: 'diagram', kind: 'tree', title: 'Where each folder is born, and which survive', root: { label: 'runtime', sub: 'a fresh base plus the two copies' } },
        { t: 'p', text: 'The stages do not run in a fixed top-to-bottom order. The builder works out what the final stage needs and builds only those, running `deps` and `build` at the same time when it can. A stage that nothing refers to is skipped.' },
        { t: 'table', title: 'Walkthrough: what each stage holds', head: ['Stage', '`node_modules`', 'Source', '`dist`', 'In the final image?'], rows: [
          ['`base`', 'none', 'no', 'no', 'Only as the parent of the next two'],
          ['`deps`', 'production only', 'no', 'no', 'Its `node_modules` is copied'],
          ['`build`', 'everything', 'yes', 'yes', 'Only `dist` is copied'],
          ['`runtime`', 'production only', 'no', 'yes', 'This is the image'],
        ] },
        { t: 'h', text: 'Choosing a base image' },
        { t: 'table', head: ['Base', 'What is inside', 'Pick it when', 'Watch out'], rows: [
          ['`node:26`', 'Debian with many tools', 'You need compilers and want no surprises', 'Large'],
          ['`node:26-slim`', 'Debian with the bare minimum', 'A safe default for most apps', 'Fewer tools for debugging'],
          ['`node:26-alpine`', 'Alpine Linux, very small', 'Size matters and your libraries work on it', 'Uses a different C library (musl), which can break some native add-ons'],
          ['Distroless or hardened images', 'Only what the app needs, often no shell', 'Security matters a lot', '`docker exec ... sh` may not work'],
        ] },
        { t: 'p', text: 'Pick a specific version. `FROM node:latest` can change under your feet. For fully repeatable builds you can pin a **digest**, a fingerprint of the exact image written as `node:26-alpine@sha256:...`, and let a tool such as Dependabot (a GitHub helper) propose updates.' },
        { t: 'quiz', q: 'In a multi-stage build, what ends up in the final image by default?', options: ['The last stage and whatever was copied into it', 'All stages combined', 'Only the first stage', 'Only the files in .dockerignore'], answer: 0, why: 'Earlier stages are used for building and then left out unless you copy files from them.' },
        { t: 'h', text: 'Security basics' },
        { t: 'cards', items: [
          { title: 'Do not run as root', text: 'If an attacker breaks into your app, root inside the container gives them far more to work with.' },
          { title: 'Keep the base fresh', text: 'Rebuild regularly so security fixes in the base image reach you.' },
          { title: 'Scan', text: '`docker scout cves notes-api:2.0` lists known vulnerabilities (published security holes) in an image.' },
          { title: 'Keep secrets out', text: 'Anything copied or set during a build can be recovered from the image.' },
        ] },
        { t: 'p', text: 'Sometimes the build itself needs a password, for instance to download a private library. `ARG` and `ENV` leave traces. Use a **build secret**, which is available to one step only and is not saved in a layer.' },
        { t: 'code', lang: 'bash', title: 'A build secret, in two halves', code: `# In the Dockerfile:
#   RUN --mount=type=secret,id=npmrc,target=/root/.npmrc npm ci

# On the command line:
docker build --secret id=npmrc,src=$HOME/.npmrc -t notes-api:2.0 .`,
          notes: [
            { line: 2, text: 'The file appears only while this RUN executes. .npmrc is the file where npm keeps its access token.' },
            { line: 5, text: 'Hands your local file to the build under the id npmrc.' },
          ] },
        { t: 'h3', text: 'What survives in a layer' },
        { t: 'diagram', kind: 'layers', title: 'Deleting later does not remove', caption: 'Anyone with the image can unpack layer 2 and read the key.', layers: [
          { label: 'Layer 3: RUN rm key.pem', sub: 'only marks the file as hidden', tone: 'amber' },
          { label: 'Layer 2: COPY key.pem .', sub: 'the file is still stored here', tone: 'red' },
          { label: 'Layer 1: base image', tone: 'gray' },
        ] },
        { t: 'h', text: 'Shut down politely' },
        { t: 'p', text: 'When a new version is released, the old container receives SIGTERM. A good app stops taking new work, finishes what it has, closes its database connections and exits. Inside a container your app is **PID 1**, the first process, and Linux does not apply default signal behaviour to PID 1. So handle the signal yourself.' },
        { t: 'code', lang: 'js', title: 'Graceful shutdown', code: `const server = app.listen(PORT, '0.0.0.0');

process.on('SIGTERM', () => {
  console.log('SIGTERM received, finishing open requests');
  server.close(async () => {
    await pool.end();
    process.exit(0);
  });
});`,
          notes: [
            { line: 1, text: 'app is an Express app (Express is a popular Node library for web servers). listen returns the server object.' },
            { line: 3, text: 'Runs when docker stop, or a deployment, asks the app to end.' },
            { line: 5, text: 'Stop accepting new connections and wait for current ones.' },
            { line: 6, text: 'pool is the set of open database connections. Close them cleanly.' },
          ] },
        { t: 'hand', text: 'If docker stop always takes ten seconds, your app is not hearing the knock on the door. Docker is waiting, then breaking it down.' },
        { t: 'callout', kind: 'warn', title: 'Apple Silicon and Intel servers', text: 'Processors come in different designs. A recent Mac builds **arm64** images, while many servers are **amd64**. A mismatch often shows up as `exec format error`. Build for the target with `docker build --platform linux/amd64 ...`, or let your build server do it.' },
        { t: 'h3', text: 'What docker stop does' },
        { t: 'diagram', kind: 'seq', title: 'A polite stop, and a rude one', actors: ['docker', 'your app (PID 1)'], messages: [
          { from: 0, to: 1, text: 'SIGTERM' },
          { from: 1, to: 1, text: 'stop accepting, finish requests' },
          { from: 1, to: 0, text: 'exit 0, well inside 10 seconds', dashed: true },
          { from: 0, to: 1, text: '(if still running after 10s) SIGKILL' },
          { from: 1, to: 0, text: 'exit 137, requests cut off', dashed: true },
        ] },
        { t: 'p', text: 'One detail in the shutdown code: `server.close` waits for open connections to end. Add a safety timer, for example `setTimeout(() => process.exit(1), 8000).unref()`, so one stuck request cannot hold you past the limit. If you cannot change the app, `docker run --init` puts a tiny helper in as PID 1 that passes signals on.' },
        { t: 'h', text: 'Checklist before you ship an image' },
        { t: 'table', head: ['Check', 'How to verify'], rows: [
          ['Runs as a normal user', '`docker run --rm notes-api:2.0 id` should not show `uid=0`'],
          ['No secret files inside', '`docker run --rm notes-api:2.0 ls -a` shows no `.env`'],
          ['No surprise layers', '`docker history` has no unexpectedly large step'],
          ['Stops quickly', '`docker stop` returns well before the 10 second limit'],
          ['Known holes reviewed', 'Scan report read, base image rebuilt'],
        ] },
        { t: 'quiz', q: 'Where is it safe to put a private download token needed during a build?', options: ['ENV in the Dockerfile', 'A build secret mounted with --mount=type=secret', 'COPY it in, then delete it in a later RUN', 'ARG with a default value'], answer: 1, why: 'A secret mount is not written into any layer. Deleting a file later leaves it in the earlier layer.' },
        { t: 'table', title: 'Image problems: symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['Image is over 1 GB', 'Full base image, dev libraries, or junk copied in', 'Slim base, multi-stage, `.dockerignore`'],
          [
            '`Cannot find module` only in the final image',
            'Something was not copied from an earlier stage, or a runtime library is listed as a dev dependency',
            'Copy it; move it to `dependencies`',
          ],
          ['`exec format error`', 'Built for another processor', '`--platform linux/amd64`'],
          ['`docker stop` takes 10 seconds', 'Signal not handled, or shell form `CMD`', 'Handle SIGTERM, use exec form'],
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Build one image from a single-stage Dockerfile on `node:26`, and one from the multi-stage file on `node:26-alpine`. Compare with `docker images notes-api`. A correct result shows the multi-stage image several times smaller, and `docker run --rm notes-api:2.0 id` printing `uid=1000(node)`.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'How would you reduce the size of an image?', a: 'Use a smaller base, use a multi-stage build so only runtime files remain, install production dependencies only, add a `.dockerignore`, and clean package caches in the same `RUN` that created them.' },
          { q: 'Why run containers as a non-root user?', a: 'It limits damage if the app is compromised, and reduces what a container escape could do on the host.' },
          { q: 'What does it mean that your app is PID 1?', a: 'It is the first process in the container, so it receives the stop signal and gets no default signal handling. It should handle SIGTERM, or be started with `docker run --init`, which adds a tiny supervisor process.' },
        ] },
        { t: 'keypoints', items: [
          'Multi-stage builds leave build tools behind.',
          'Choose a specific, small base and rebuild it regularly.',
          'Run as a non-root user and scan images.',
          'Never bake secrets into layers; use build secrets.',
          'Handle SIGTERM and build for the right processor.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 6
    {
      id: 'volumes-networking', title: 'Volumes and networking', minutes: 21, part: 'Part 3 · Real applications',
      summary: 'Keep your data when containers die, and let containers find and talk to each other safely.',
      blocks: [
        { t: 'h', text: 'Containers forget' },
        { t: 'p', text: 'Anything a container writes goes into its writable layer. Remove the container and the layer goes with it. That is fine for temporary files and a disaster for a **database**, the program that keeps the data of your users.' },
        { t: 'p', text: 'The answer is to store important files **outside** the container, and plug that storage in at a folder inside it. This is called **mounting**.' },
        { t: 'table', title: 'Three kinds of mount', head: ['Kind', 'Where the data lives', 'Best for'], rows: [
          ['**Named volume**', 'A storage area that Docker manages', 'Databases and uploaded files'],
          ['**Bind mount**', 'A folder you choose on the host machine', 'Live source code during development, settings files'],
          ['**tmpfs mount**', 'Memory only, gone when the container stops (Linux)', 'Sensitive temporary data'],
        ] },
        { t: 'diagram', kind: 'graph', title: 'The container can die, the volume stays', nodes: [
          { id: 'old', label: 'db container (old)', x: 20, y: 20, tone: 'red' },
          { id: 'new', label: 'db container (new)', x: 80, y: 20, tone: 'green' },
          { id: 'vol', label: 'volume pgdata', x: 50, y: 80, tone: 'amber' },
        ], edges: [
          { from: 'old', to: 'vol', label: 'wrote data' },
          { from: 'new', to: 'vol', label: 'reads same data' },
        ] },
        { t: 'code', lang: 'bash', title: 'A database that survives', code: `docker volume create pgdata

docker run -d --name db \\
  -e POSTGRES_PASSWORD=devonly \\
  -v pgdata:/var/lib/postgresql \\
  postgres:18-alpine

docker volume ls
docker volume inspect pgdata`,
          notes: [
            { line: 3, text: 'A backslash at the end of a line means "the command continues below".' },
            { line: 4, text: 'The official PostgreSQL image refuses to start without a password. This one is for local practice only.' },
            { line: 5, text: 'volume-name:path-inside. Since PostgreSQL 18 the image keeps data under /var/lib/postgresql. Version 17 and older used /var/lib/postgresql/data.' },
            { line: 6, text: 'Pin the major version. Moving a database to a new major version needs an upgrade procedure, not only a new tag.' },
          ] },
        { t: 'hand', text: 'Check the image documentation for the data folder every time. Mount the wrong path and everything looks fine, right up to the day you recreate the container.' },
        { t: 'code', lang: 'bash', title: 'Bind mounts for development', code: `docker run --rm -it -p 3000:3000 \\
  -v "$(pwd)":/app -w /app \\
  node:26-alpine node --watch server.js`,
          notes: [
            { line: 2, text: '$(pwd) is your current folder. Edit a file on your laptop and the container sees it at once. -w sets the working folder.' },
            { line: 3, text: '--watch makes Node restart when files change.' },
          ] },
        { t: 'callout', kind: 'warn', title: 'A volume is not a backup', text: 'It protects against a removed container, not against a deleted volume, a broken disk or a bad `DELETE` query. Back databases up with their own tool, for example `docker exec db pg_dump -U postgres postgres > backup.sql`, keep copies somewhere else, and practise restoring.' },
        { t: 'quiz', q: 'Which choice keeps database files when the container is removed and recreated?', options: ['Writing them to the container writable layer', 'Setting an environment variable', 'A named volume mounted at the data folder', 'Adding EXPOSE 5432 to the Dockerfile'], answer: 2, why: 'A named volume lives outside any single container.' },
        { t: 'analogy', title: 'A hotel room and a locker', text: 'A container is a hotel room: clean on arrival, cleared when you leave. A volume is a locker at the station. You can change hotels as often as you like and your things are still in the locker, but nobody has made a second copy of what is inside.' },
        { t: 'h3', text: 'What mounting does inside' },
        { t: 'p', text: 'At the mount point, the container stops seeing its own folder and sees the storage you plugged in. Writes there go straight to that storage and skip the writable layer. One rule differs between the two kinds.' },
        { t: 'table', title: 'Mounting over a folder that already has files', head: ['Mount', 'Storage is empty', 'Storage has files'], rows: [
          ['Named volume', 'Docker copies the image files into the volume once', 'The volume content hides the image files'],
          ['Bind mount', 'The folder appears empty inside the container', 'Your folder hides the image files'],
        ] },
        { t: 'diagram', kind: 'layers', title: 'Where a write lands', layers: [
          { label: 'Path /var/lib/postgresql', sub: 'goes to the volume on the host disk', tone: 'green' },
          { label: 'Any other path', sub: 'goes to the writable layer, lost on removal', tone: 'amber' },
          { label: 'Image layers', sub: 'read-only', tone: 'gray' },
        ] },
        { t: 'h3', text: 'Walkthrough: prove the data survives' },
        { t: 'code', lang: 'bash', title: 'Write, destroy, read again', code: `docker exec db psql -U postgres -c "CREATE TABLE note (body text); INSERT INTO note VALUES ('keep me');"
docker rm -f db
docker run -d --name db -e POSTGRES_PASSWORD=devonly -v pgdata:/var/lib/postgresql postgres:18-alpine
docker exec db pg_isready
docker exec db psql -U postgres -c "SELECT * FROM note;"`, output: `   body
---------
 keep me
(1 row)`, notes: [
          { line: 1, text: 'psql is the PostgreSQL command tool. This creates a table (a grid of rows) with one row.' },
          { line: 2, text: 'The container is gone. The volume is not.' },
          { line: 3, text: 'A brand new container, same volume.' },
          { line: 4, text: 'Wait until it says it accepts connections.' },
        ] },
        { t: 'h', text: 'Backing up and restoring' },
        { t: 'code', lang: 'bash', title: 'Dump, then prove the dump works', code: `docker exec db pg_dump -U postgres -d postgres > backup.sql

docker run -d --name restore-test \\
  -e POSTGRES_PASSWORD=devonly postgres:18-alpine
docker exec restore-test pg_isready -h 127.0.0.1
docker exec -i restore-test psql -U postgres -d postgres < backup.sql
docker rm -f -v restore-test`,
          notes: [
            { line: 1, text: 'pg_dump writes the database out as SQL, the language of databases. The > saves it on your machine.' },
            { line: 3, text: 'A scratch database, so the real one is never at risk.' },
            { line: 5, text: 'Repeat until it says it is accepting connections. A new database needs a few seconds.' },
            { line: 6, text: '-i keeps input open so the file can be fed in.' },
            { line: 7, text: '-v also removes the unnamed volume this scratch container created.' },
          ] },
        { t: 'p', text: 'A backup you have never restored is only a hope. Schedule the dump, copy it to a different machine or a storage service, keep several days of copies, and rehearse the restore now and then.' },
        { t: 'h', text: 'Networking: how containers talk' },
        { t: 'p', text: 'Each container gets its own private network space with its own `localhost` and its own IP address. A Docker **network** is a private virtual cable that joins containers together.' },
        { t: 'code', lang: 'bash', title: 'Put the app and database on one network', code: `docker network create notes-net

docker network connect notes-net db

docker run -d --name api --network notes-net \\
  -p 3000:3000 \\
  -e DATABASE_URL=postgres://postgres:devonly@db:5432/postgres \\
  notes-api:2.0`,
          notes: [
            { line: 1, text: 'A user-defined network. On it, containers can find each other by name.' },
            { line: 3, text: 'Attach the database container that is already running.' },
            { line: 6, text: 'Only the API is published to your machine.' },
            { line: 7, text: 'The host part is db, the container name. A DATABASE_URL packs user, password, host, port and database name into one line.' },
          ] },
        { t: 'diagram', kind: 'graph', title: 'One public door, private rooms inside', nodes: [
          { id: 'user', label: 'Browser', x: 8, y: 40, tone: 'gray' },
          { id: 'api', label: 'api :3000', x: 45, y: 40, tone: 'green' },
          { id: 'db', label: 'db :5432', x: 85, y: 40, tone: 'amber' },
          { id: 'vol', label: 'pgdata', x: 85, y: 85, tone: 'violet' },
        ], edges: [
          { from: 'user', to: 'api', label: 'published port', directed: true },
          { from: 'api', to: 'db', label: 'name: db', directed: true },
          { from: 'db', to: 'vol', label: 'mounted' },
        ] },
        { t: 'hand', text: 'Inside a container, localhost means that container and nothing else. I have watched very smart people lose an afternoon to this one word.' },
        { t: 'table', title: 'What address do I use?', head: ['From', 'To', 'Address'], rows: [
          ['Your machine', 'A published container port', '`localhost:3000`'],
          ['A container', 'Another container on the same network', 'Its name, such as `db:5432`'],
          ['A container', 'Itself', '`localhost`'],
          ['A container', 'A program on your machine (Docker Desktop)', '`host.docker.internal`'],
          ['A container on Linux', 'A program on the host', 'Run with `--add-host=host.docker.internal:host-gateway`'],
        ] },
        { t: 'h3', text: 'What happens when api looks up db' },
        { t: 'diagram', kind: 'seq', title: 'Name lookup on a user-defined network', actors: ['api', 'Docker DNS', 'db'], messages: [
          { from: 0, to: 1, text: 'where is "db"?' },
          { from: 1, to: 0, text: '172.18.0.2', dashed: true },
          { from: 0, to: 2, text: 'connect to 172.18.0.2:5432' },
          { from: 2, to: 0, text: 'connection accepted', dashed: true },
        ] },
        { t: 'p', text: 'Docker runs a small DNS service for each user-defined network, so you never write an IP address in your settings. Addresses can change when a container is recreated, and the name still finds it. The built-in default network does not offer this, which is why you create your own. The address shown is only an example.' },
        { t: 'h', text: 'Publishing ports carefully' },
        { t: 'p', text: '`-p 5432:5432` listens on **every** network connection of the host, which on a cloud server includes the public internet. Containers on the same network do not need a published port at all.' },
        { t: 'compare', left: { title: 'Exposed to the world', tone: 'bad', lang: 'bash', code: `docker run -p 5432:5432 postgres:18-alpine` }, right: { title: 'Only from this machine', tone: 'good', lang: 'bash', code: `docker run -p 127.0.0.1:5432:5432 postgres:18-alpine` } },
        { t: 'callout', kind: 'warn', title: 'Your firewall may not save you', text: 'A **firewall** is a filter that blocks unwanted connections. Ports published by Docker bypass the rules of `ufw`, the usual Ubuntu firewall tool. Bind to `127.0.0.1`, or do not publish the port at all.' },
        { t: 'h', text: 'When two containers cannot talk' },
        { t: 'steps', items: [
          { title: 'Are both running?', text: '`docker ps` shows them. A crashed container has no name to look up.' },
          { title: 'Same network?', text: '`docker network inspect notes-net` lists the containers attached to it.' },
          { title: 'Right name and inside port?', text: 'Use the container name and the port the program listens on **inside**, not the published one.' },
          { title: 'Is the program listening on all interfaces?', text: 'A server bound to `127.0.0.1` inside its container refuses its neighbours. It should use `0.0.0.0`.' },
        ] },
        { t: 'code', lang: 'bash', title: 'Test from inside', code: `docker exec api getent hosts db
docker exec api nc -zv db 5432`,
          notes: [
            { line: 1, text: 'Does the name db resolve to an address from inside the api container?' },
            { line: 2, text: 'Can a connection be opened to that port? nc is included in Alpine images.' },
          ] },
        { t: 'table', title: 'Volume housekeeping', head: ['Command', 'Careful because'], rows: [
          ['`docker volume ls`', 'Safe: only lists'],
          ['`docker volume rm pgdata`', 'Erases that data for good. Refused while a container uses it'],
          ['`docker volume prune`', 'Removes unused unnamed volumes. With `--all`, unused named ones too'],
        ] },
        { t: 'quiz', q: 'An API container tries to reach a database container using localhost:5432 and gets "connection refused". Why?', options: ['PostgreSQL cannot run in a container', 'The volume is missing', 'The image needs EXPOSE', 'localhost refers to the API container itself'], answer: 3, why: 'Use the database container name on a shared network.' },
        { t: 'table', title: 'Volume and network problems', head: ['Symptom', 'Cause', 'Fix'], rows: [
          [
            'Data vanished after recreating the database',
            'No volume, or mounted at the wrong path',
            'Check the image documentation and `docker inspect` the mounts',
          ],
          ['`could not translate host name "db"`', 'Not on the same user-defined network', '`docker network connect`'],
          [
            'Password change has no effect',
            'The variable is used only when the volume is first set up',
            'Change it inside the database, or start with an empty volume if the data is disposable',
          ],
          ['`node_modules` missing with a bind mount', 'Your folder hides the one in the image', 'Add an unnamed volume at `/app/node_modules`'],
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Create a network and two containers from `alpine` named `a` and `b`, each running `sleep 300`. Run `docker exec a ping -c 1 b`. A correct result is one reply with `0% packet loss`. Then remove both, start them again without `--network`, and the same command fails with `bad address`, because the default network has no name lookup.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'What is the difference between a volume and a bind mount?', a: 'A volume is created and managed by Docker and is portable between machines in how you declare it. A bind mount maps a specific host path, so it depends on the host folder layout. Use volumes for data, bind mounts mainly for development.' },
          { q: 'How do containers discover each other?', a: 'On a user-defined network, Docker runs an internal DNS so a container name (or Compose service name) resolves to its IP. The default bridge network does not offer name lookup.' },
          { q: 'Does EXPOSE publish a port?', a: 'No. It documents the port. Publishing happens with `-p` or the `ports` setting.' },
        ] },
        { t: 'keypoints', items: [
          'Container files disappear with the container; mount a volume for data.',
          'Bind mounts are great for live code in development.',
          'Containers on one network talk by name.',
          '`localhost` in a container is the container itself.',
          'Publish as little as possible, and back up your database.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 7
    {
      id: 'docker-compose', title: 'Docker Compose: your app and database together', minutes: 21, part: 'Part 3 · Real applications',
      summary: 'Replace a pile of long commands with one file and one command that starts the whole stack.',
      blocks: [
        { t: 'h', text: 'Too many commands' },
        { t: 'p', text: 'In the last lecture you typed a network, a volume and two long `docker run` lines. Miss one flag and things break. **Docker Compose** lets you write all of that down in one file, then start everything with one command.' },
        { t: 'p', text: 'The file is written in **YAML**, a format for settings that uses `name: value` lines, with indentation (spaces, never tabs) to show what belongs to what, and a leading `-` for each item of a list.' },
        { t: 'table', title: 'The words of Compose', head: ['Word', 'Meaning'], rows: [
          ['**Service**', 'One part of your app, such as `api` or `db`, run as one or more containers'],
          ['**Project**', 'All services in one file, named after the folder by default'],
          ['**Stack**', 'Everyday word for the whole set working together'],
        ] },
        { t: 'analogy', title: 'A stage manager with a running order', text: 'Starting containers by hand is calling each performer on stage yourself. A compose file is the running order: who is in the show, what each needs, and who must be ready before the next walks on. The stage manager follows it the same way every night.' },
        { t: 'diagram', kind: 'tree', title: 'How to read a compose file by indentation', root: { label: 'compose.yaml', children: [
          { label: 'services', children: [{ label: 'api', sub: 'build, ports, environment, depends_on' }, { label: 'db', sub: 'image, environment, volumes, healthcheck' }] },
          { label: 'volumes', children: [{ label: 'pgdata' }] },
        ] } },
        { t: 'h', text: 'The compose file' },
        { t: 'code', lang: 'yaml', title: 'compose.yaml', code: `services:
  api:
    build: .
    ports:
      - "3000:3000"
    environment:
      DATABASE_URL: postgres://notes:devonly@db:5432/notes
    depends_on:
      db:
        condition: service_healthy
    restart: unless-stopped

  db:
    image: postgres:18-alpine
    environment:
      POSTGRES_USER: notes
      POSTGRES_PASSWORD: devonly
      POSTGRES_DB: notes
    volumes:
      - pgdata:/var/lib/postgresql
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U notes -d notes"]
      interval: 5s
      timeout: 3s
      retries: 10
    restart: unless-stopped

volumes:
  pgdata:`,
          notes: [
            { line: 3, text: 'Build an image from the Dockerfile in this folder.' },
            { line: 5, text: 'Quote port pairs so YAML never reads them as something else.' },
            { line: 7, text: 'The host is db, the service name. Compose creates a shared network for you.' },
            { line: 10, text: 'Wait until the database reports healthy, not merely started.' },
            { line: 14, text: 'Use a ready-made image instead of building.' },
            { line: 22, text: 'pg_isready asks PostgreSQL whether it accepts connections.' },
            { line: 28, text: 'Declare the named volume used above.' },
          ] },
        { t: 'hand', text: 'Notice the database has no ports section. The api reaches it over the private network, and the outside world cannot. Less is safer.' },
        { t: 'diagram', kind: 'graph', title: 'What that file creates', nodes: [
          { id: 'you', label: 'localhost:3000', x: 8, y: 30, tone: 'gray' },
          { id: 'api', label: 'api', x: 45, y: 30, tone: 'green' },
          { id: 'db', label: 'db', x: 85, y: 30, tone: 'amber' },
          { id: 'vol', label: 'volume pgdata', x: 85, y: 82, tone: 'violet' },
        ], edges: [
          { from: 'you', to: 'api', label: 'published', directed: true },
          { from: 'api', to: 'db', label: 'private network', directed: true },
          { from: 'db', to: 'vol' },
        ] },
        { t: 'callout', kind: 'info', title: 'Old tutorials', text: 'You may see `docker-compose` with a hyphen and a `version:` line at the top of the file. The old tool is retired. Use `docker compose` (a space) and leave `version` out.' },
        { t: 'h', text: 'Running it' },
        { t: 'code', lang: 'bash', title: 'The everyday Compose commands', code: `docker compose up -d --build
docker compose ps
docker compose logs -f api
docker compose exec db psql -U notes -d notes
docker compose restart api
docker compose down
docker compose down -v`,
          notes: [
            { line: 1, text: 'Build if needed, create and start everything in the background.' },
            { line: 2, text: 'The state of each service, including health.' },
            { line: 4, text: 'Open the PostgreSQL command prompt inside the running database. Type \\q to leave.' },
            { line: 6, text: 'Stop and remove containers and the network. Volumes are kept.' },
            { line: 7, text: 'Also delete volumes. Your database is erased.' },
          ] },
        { t: 'callout', kind: 'mistake', title: 'The expensive letter', text: '`down -v` deletes the data. It is handy for a clean start on your laptop and a very bad day on a server.' },
        { t: 'quiz', q: 'You run docker compose down and then docker compose up -d. What happens to the database rows stored in the pgdata volume?', options: ['They are still there', 'They are deleted by down', 'They move into the api container', 'They remain only until the next build'], answer: 0, why: '`down` keeps named volumes unless you add `-v`.' },
        { t: 'h3', text: 'What up does, in order' },
        { t: 'diagram', kind: 'flow', title: 'docker compose up -d --build', steps: [
          { label: 'read the files', sub: 'compose.yaml plus override', tone: 'violet' },
          { label: 'build or pull', sub: 'one image per service', tone: 'cyan' },
          { label: 'create network and volumes', sub: 'named after the project', tone: 'amber' },
          { label: 'create containers', sub: 'in dependency order', tone: 'green' },
          { label: 'start and wait', sub: 'healthchecks gate dependants', tone: 'pink' },
        ] },
        { t: 'code', lang: 'bash', title: 'What you see for a folder called notes', code: `docker compose up -d --build
docker compose ps`, output: `NAME          SERVICE   STATUS                    PORTS
notes-api-1   api       Up 8 seconds              0.0.0.0:3000->3000/tcp
notes-db-1    db        Up 15 seconds (healthy)   5432/tcp`, notes: [{ line: 2, text: 'The project name prefixes everything: container notes-api-1, network notes_default, volume notes_pgdata.' }] },
        { t: 'p', text: 'The output is shortened. `db` shows `5432/tcp` with no arrow, which means the port is known but not published to your machine.' },
        { t: 'h', text: 'Start order and readiness' },
        { t: 'p', text: 'A plain `depends_on: [db]` only means "start the database container first". The database inside may still need a few seconds. A **healthcheck** is a command Docker repeats to ask "are you ready?", and `service_healthy` waits for a yes.' },
        { t: 'diagram', kind: 'seq', title: 'Start-up with a health condition', actors: ['Compose', 'db', 'api'], messages: [
          { from: 0, to: 1, text: 'start container' },
          { from: 0, to: 1, text: 'pg_isready?' },
          { from: 1, to: 0, text: 'not yet', dashed: true },
          { from: 0, to: 1, text: 'pg_isready?' },
          { from: 1, to: 0, text: 'ready', dashed: true },
          { from: 0, to: 2, text: 'start container' },
        ] },
        { t: 'p', text: 'This helps at start-up only. A database can restart later, so your app should still retry a lost connection.' },
        { t: 'h', text: 'Creating tables' },
        { t: 'p', text: 'A new database is empty. A **migration** is a versioned script that changes the database structure, such as creating a table (a grid of rows and columns). Run migrations as a deliberate step, with whatever tool your project uses.' },
        { t: 'code', lang: 'yaml', title: 'A one-off migration service', code: `services:
  migrate:
    build: .
    command: ["node", "migrate.js"]
    environment:
      DATABASE_URL: postgres://notes:devonly@db:5432/notes
    depends_on:
      db:
        condition: service_healthy

  api:
    depends_on:
      migrate:
        condition: service_completed_successfully`,
          notes: [
            { line: 4, text: 'Replace the image default command. migrate.js is your own script.' },
            { line: 14, text: 'The api starts only after the migration exits without error. Merge these keys into the file above.' },
          ] },
        { t: 'hand', text: 'Keeping migrations separate from app start-up saves you later, when three copies of the app boot at once and all try to change the same table.' },
        { t: 'h3', text: 'Healthcheck states' },
        { t: 'diagram', kind: 'graph', title: 'The life of a health status', nodes: [
          { id: 's', label: 'starting', x: 12, y: 50, tone: 'violet' },
          { id: 'h', label: 'healthy', x: 55, y: 20, tone: 'cyan' },
          { id: 'u', label: 'unhealthy', x: 55, y: 80, tone: 'amber' },
        ], edges: [
          { from: 's', to: 'h', label: 'first success', directed: true },
          { from: 's', to: 'u', label: 'failed retries times', directed: true },
          { from: 'h', to: 'u', label: 'fails repeatedly', directed: true },
          { from: 'u', to: 'h', label: 'succeeds again', directed: true },
        ] },
        { t: 'table', title: 'Healthcheck settings', head: ['Key', 'Meaning', 'Example'], rows: [
          ['`test`', 'The command; exit 0 means healthy', '`pg_isready`'],
          ['`interval`', 'Time between checks', '`5s`'],
          ['`timeout`', 'Longer than this counts as a failure', '`3s`'],
          ['`retries`', 'Failures in a row before unhealthy', '`10`'],
          ['`start_period`', 'Grace time in which failures are not counted', '`30s`'],
        ] },
        { t: 'h', text: 'Development comforts' },
        { t: 'p', text: 'Compose automatically merges a second file called `compose.override.yaml` if it exists. Put laptop-only settings there and keep the main file close to production.' },
        { t: 'code', lang: 'yaml', title: 'compose.override.yaml', code: `services:
  api:
    command: ["node", "--watch", "server.js"]
    volumes:
      - .:/app
      - /app/node_modules
  db:
    ports:
      - "127.0.0.1:5432:5432"`,
          notes: [
            { line: 3, text: 'Restart on every save.' },
            { line: 5, text: 'Bind mount your project folder over /app, so edits show up inside.' },
            { line: 6, text: 'An unnamed volume that keeps the libraries installed in the image from being hidden by your folder. Rebuild with up --build -V after adding a library.' },
            { line: 9, text: 'Let a database tool on your laptop connect, and nobody else on the network.' },
          ] },
        { t: 'table', title: 'Compose cheat sheet', head: ['Key', 'Does'], rows: [
          ['`build` / `image`', 'Make the image yourself, or download one'],
          ['`ports`', 'Publish to the host'],
          ['`environment` / `env_file`', 'Settings for the container'],
          ['`volumes`', 'Mount data or code'],
          ['`depends_on`', 'Start order, optionally waiting for health'],
          ['`restart`', 'What to do after a crash or reboot'],
          ['`command`', 'Override the image `CMD`'],
        ] },
        { t: 'h', text: 'Changing a running stack' },
        { t: 'p', text: 'Run `docker compose up -d` again after any edit. Compose compares the file with what is running and recreates only the services that differ. You do not need `down` first.' },
        { t: 'table', title: 'I changed something. What do I run?', head: ['You changed', 'Run'], rows: [
          ['Source code or the Dockerfile', '`docker compose up -d --build`'],
          ['`compose.yaml` or `.env`', '`docker compose up -d`'],
          ['The image tag in a registry', '`docker compose pull`, then `up -d`'],
          ['Nothing, the app is only stuck', '`docker compose restart api`'],
        ] },
        { t: 'callout', kind: 'mistake', title: 'restart does not reread settings', text: '`docker compose restart` stops and starts the **same** container, with the old environment. After editing settings, use `up -d` so the container is recreated.' },
        { t: 'h3', text: 'When the stack will not start' },
        { t: 'list', ordered: true, items: [
          'Run `docker compose config` to catch indentation mistakes and missing variables.',
          'Run `docker compose ps -a` to see which service exited or is unhealthy.',
          'Read that service with `docker compose logs`. The first error matters more than the last.',
          'Check that no other program already uses a published port.',
        ] },
        { t: 'quiz', q: 'What does condition: service_healthy add to depends_on?', options: ['It restarts the api every five seconds', 'It waits for the healthcheck to pass before starting the dependent service', 'It backs up the database', 'It publishes the database port'], answer: 1, why: 'Without the condition, Compose only controls the order in which containers start.' },
        { t: 'table', title: 'Compose problems: symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['`yaml: line 7: ...`', 'A tab or wrong indentation', 'Use spaces; check with `docker compose config`'],
          ['Code change does not appear', 'Old image reused', '`up -d --build`'],
          ['`dependency failed to start: container is unhealthy`', 'The healthcheck never passed', '`docker compose logs db`; test the command by hand'],
          [
            'Renaming the folder "lost" the database',
            'A new project name made a new volume',
            'Set `name:` at the top of the file, or reuse the old name with `-p`',
          ],
          ['API says `ECONNREFUSED 127.0.0.1:5432`', 'It uses localhost', 'Use the service name `db`'],
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Add a third service `cache` using the image `redis:8-alpine` (an in-memory data store) with no ports. Run `docker compose up -d`, then `docker compose exec cache redis-cli ping`. A correct result prints `PONG`, `docker compose ps` lists three services, and nothing new is reachable from your laptop.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'When would you use Docker Compose?', a: 'To define and run several related containers from one file: local development, automated tests, and small single-server deployments. It does not spread work across many machines.' },
          { q: 'How does the api service find the database?', a: 'Compose puts services on a shared network with built-in DNS, so the service name `db` resolves to the database container.' },
          { q: 'Why is depends_on alone not enough?', a: 'Started is not the same as ready. Add a healthcheck with `service_healthy`, and still handle reconnects in the app.' },
        ] },
        { t: 'keypoints', items: [
          '`compose.yaml` describes services, networks and volumes.',
          '`docker compose up -d --build` starts the stack; `down` stops it.',
          '`down -v` deletes data.',
          'Use healthchecks for readiness and run migrations as their own step.',
          'Keep development extras in an override file.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 8
    {
      id: 'env-and-secrets', title: 'Environment variables and secrets', minutes: 20, part: 'Part 3 · Real applications',
      summary: 'One image, many environments: pass settings from outside and keep passwords out of code and images.',
      blocks: [
        { t: 'h', text: 'Config does not belong in code' },
        { t: 'p', text: 'Your laptop uses a practice database. Production uses the real one. If the address is typed into your code, you need different code for each place. Instead, the program reads its **configuration** (the settings that differ between places) from **environment variables** when it starts.' },
        { t: 'diagram', kind: 'flow', title: 'Build once, run anywhere', direction: 'row', steps: [
          { label: 'One image', sub: 'no settings inside', tone: 'violet' },
          { label: '+ staging settings', sub: 'staging app', tone: 'amber' },
          { label: '+ production settings', sub: 'production app', tone: 'green' },
        ], edges: ['run', 'same image'] },
        { t: 'p', text: 'Some settings are harmless (`PORT`, `LOG_LEVEL`). Others are **secrets**: anything that grants access, such as database passwords and **API keys** (long codes that let your program use another service). Secrets need extra care.' },
        { t: 'table', title: 'Setting or secret?', head: ['Value', 'Kind', 'If it leaks'], rows: [
          ['`PORT=3000`', 'Setting', 'Nothing'],
          ['`NODE_ENV=production`', 'Setting', 'Nothing'],
          ['`DATABASE_URL` with a password', '**Secret**', 'Your data can be read or destroyed'],
          ['Payment provider secret key', '**Secret**', 'Money can move'],
          ['Anything sent to the browser', '**Public**', 'Everyone can already read it'],
        ] },
        { t: 'analogy', title: 'A house key and the house plan', text: 'The code is the plan of a house and can be shown to anyone who helps build it. Settings are the street number, different for each copy. Secrets are the keys. You would never print a key onto the plan and photocopy it for everyone.' },
        { t: 'h3', text: 'How a variable reaches your program' },
        { t: 'p', text: 'Every process carries its own small table of `NAME=value` pairs. A child gets a **copy** of its parent table when it starts. So a container reads the values it was given at creation, and changing a file afterwards does nothing until the container is created again.' },
        { t: 'diagram', kind: 'flow', title: 'From file to process.env', steps: [
          { label: '.env or secret store', tone: 'violet' },
          { label: 'compose or platform', sub: 'builds the container settings', tone: 'cyan' },
          { label: 'container starts', sub: 'gets a copy', tone: 'amber' },
          { label: 'process.env.DATABASE_URL', sub: 'your code reads it', tone: 'green' },
        ] },
        { t: 'h', text: 'Reading and checking settings' },
        { t: 'code', lang: 'js', title: 'config.js: fail early and loudly', code: `const required = ['DATABASE_URL', 'SESSION_SECRET'];
const missing = required.filter((name) => !process.env[name]);

if (missing.length > 0) {
  console.error(\`Missing settings: \${missing.join(', ')}\`);
  process.exit(1);
}

export const config = {
  port: Number(process.env.PORT ?? 3000),
  databaseUrl: process.env.DATABASE_URL,
  sessionSecret: process.env.SESSION_SECRET,
};`,
          notes: [
            { line: 2, text: 'Collect the names that have no value.' },
            { line: 5, text: 'Print the NAMES only. Never print secret values into logs.' },
            { line: 6, text: 'A non-zero exit code means failure, so the deployment notices at once.' },
            { line: 10, text: 'Environment variables are always text. Convert numbers yourself.' },
          ] },
        { t: 'hand', text: 'An app that refuses to start with a clear message is a gift. An app that starts and fails at 2 a.m. when someone first logs in is not.' },
        { t: 'h', text: 'The .env file' },
        { t: 'p', text: 'Typing variables every time is tiring, so projects keep them in a file called `.env`. It must stay out of **Git** (the tool that records the history of your code) and out of your image. Commit a `.env.example` with the names and fake values so teammates know what to fill in.' },
        { t: 'codetabs', tabs: [
          { label: '.env (private)', lang: 'bash', code: `POSTGRES_PASSWORD=k7Qm2vXr9sLp4TzB
SESSION_SECRET=paste-a-long-random-string-here` },
          { label: '.env.example (committed)', lang: 'bash', code: `POSTGRES_PASSWORD=change-me
SESSION_SECRET=change-me` },
          { label: '.gitignore', lang: 'text', code: `.env
.env.*
!.env.example
secrets/` },
        ] },
        { t: 'h', text: 'How Compose uses variables' },
        { t: 'p', text: 'This part confuses almost everyone. Compose does two separate things.' },
        { t: 'table', title: 'Two jobs that look alike', head: ['Feature', 'What it does', 'Reaches the container?'], rows: [
          ['`.env` next to `compose.yaml`', 'Fills `${NAME}` placeholders inside the compose file', 'Not by itself'],
          ['`env_file:` on a service', 'Loads every line of a file into that container', 'Yes'],
          ['`environment:` on a service', 'Sets named variables, and wins over `env_file`', 'Yes'],
        ] },
        { t: 'code', lang: 'yaml', title: 'compose.yaml using placeholders', code: `services:
  api:
    build: .
    environment:
      DATABASE_URL: postgres://notes:\${POSTGRES_PASSWORD}@db:5432/notes
      SESSION_SECRET: \${SESSION_SECRET:?SESSION_SECRET is not set}
      LOG_LEVEL: \${LOG_LEVEL:-info}`,
          notes: [
            { line: 5, text: 'Filled from your shell or the .env file. Characters such as @ or # in the password must be URL-encoded inside an address like this.' },
            { line: 6, text: ':? stops with your message if the value is missing.' },
            { line: 7, text: ':- supplies a default value.' },
          ] },
        { t: 'hand', text: 'When a value looks wrong, run docker compose config. It prints the file with every placeholder filled in. It prints secrets too, so mind who is looking at your screen.' },
        { t: 'quiz', q: 'A variable is in .env next to compose.yaml but the compose file never mentions it and has no env_file. Does the container receive it?', options: ['Yes, all .env values are injected', 'Only if the app is written in Node', 'No, that file only fills placeholders in the compose file', 'Only after docker compose down'], answer: 2, why: 'Use `environment` or `env_file` to pass values into the container.' },
        { t: 'h3', text: 'Walkthrough: trace one compose file' },
        { t: 'p', text: '`.env` contains `POSTGRES_PASSWORD=s3cret` and `SESSION_SECRET=abc`. `LOG_LEVEL` is set nowhere.' },
        { t: 'table', title: 'What the container receives', head: ['In the compose file', 'Compose finds', 'Inside the container'], rows: [
          ['`postgres://notes:${POSTGRES_PASSWORD}@db:5432/notes`', '`s3cret` from `.env`', '`DATABASE_URL=postgres://notes:s3cret@db:5432/notes`'],
          ['`${SESSION_SECRET:?SESSION_SECRET is not set}`', '`abc`', '`SESSION_SECRET=abc`'],
          ['`${LOG_LEVEL:-info}`', 'Nothing', '`LOG_LEVEL=info`'],
        ] },
        { t: 'callout', kind: 'info', title: 'Shell beats .env', text: 'If a placeholder name is also exported in your shell, the shell value is used instead of the one in `.env`. This explains many "but the file says otherwise" moments.' },
        { t: 'code', lang: 'bash', title: 'Watch the checker refuse to start', code: `node --input-type=module -e "const missing = ['DATABASE_URL','SESSION_SECRET'].filter((n) => !process.env[n]); if (missing.length) { console.error('Missing settings: ' + missing.join(', ')); process.exit(1); }"
echo "exit code $?"`, output: `Missing settings: DATABASE_URL, SESSION_SECRET
exit code 1`, notes: [{ line: 1, text: 'The same check as config.js, typed on one line so you can try it anywhere Node is installed.' }] },
        { t: 'h', text: 'Where a value comes from' },
        { t: 'p', text: 'The same name can be set in several places. Knowing who wins saves a lot of staring.' },
        { t: 'table', title: 'For a Compose service, strongest first', head: ['Source', 'Typical use'], rows: [
          ['`docker compose run -e NAME=value`', 'A one-off command'],
          ['`environment:` in the compose file', 'Values this service must have'],
          ['`env_file:`', 'A bundle of settings'],
          ['`ENV` in the Dockerfile', 'Harmless defaults baked into the image'],
        ] },
        { t: 'code', lang: 'bash', title: 'Handy commands', code: `openssl rand -base64 32
chmod 600 .env
node --env-file=.env server.js
docker compose exec api printenv LOG_LEVEL
git check-ignore -v .env`,
          notes: [
            { line: 1, text: 'Generates a long random secret. Never invent one by tapping the keyboard.' },
            { line: 2, text: 'Only you can read the file.' },
            { line: 3, text: 'Node can load a .env file itself, useful when running without Docker.' },
            { line: 4, text: 'See what one variable really is inside the container. Name it, so you do not print every secret.' },
            { line: 5, text: 'Confirms Git ignores the file. No reply means it is NOT ignored.' },
          ] },
        { t: 'h', text: 'Safer secrets: files instead of variables' },
        { t: 'p', text: 'Environment variables can show up in `docker inspect`, crash reports and child processes. Compose **secrets** mount each secret as a small file under `/run/secrets/`, only into the services that ask.' },
        { t: 'code', lang: 'yaml', title: 'A file-based secret', code: `services:
  db:
    image: postgres:18-alpine
    environment:
      POSTGRES_PASSWORD_FILE: /run/secrets/db_password
    secrets:
      - db_password

secrets:
  db_password:
    file: ./secrets/db_password.txt`,
          notes: [
            { line: 5, text: 'The official PostgreSQL image can read the password from a file.' },
            { line: 7, text: 'Grant this secret to this service only.' },
            { line: 11, text: 'The source file on the host. Restrict its permissions and never commit it.' },
          ] },
        { t: 'diagram', kind: 'layers', title: 'Where to keep secrets, weakest to strongest', layers: [
          { label: 'Written in code or Dockerfile', sub: 'never', tone: 'red' },
          { label: '.env file on the server', sub: 'acceptable if permissions are 600', tone: 'amber' },
          { label: 'Platform or CI secret settings', sub: 'encrypted, access controlled', tone: 'green' },
          { label: 'A secret manager', sub: 'audit log, rotation, fine-grained access', tone: 'green' },
        ] },
        { t: 'callout', kind: 'warn', title: 'Frontend variables are public', text: 'Build tools put variables with prefixes such as `VITE_` or `NEXT_PUBLIC_` into the JavaScript that every visitor downloads. Never put a secret there.' },
        { t: 'callout', kind: 'mistake', title: 'You committed a secret. Now what?', text: 'First **rotate** it: create a new secret and cancel the old one. Deleting the line in a later commit does not remove it from history. Cleaning history comes second, and does not replace rotation.' },
        { t: 'h', text: 'Rotating a secret without an outage' },
        { t: 'steps', items: [
          { title: 'Create the new one', text: 'Many services allow two valid keys at once.' },
          { title: 'Deploy it', text: 'Update the secret store and recreate the containers.' },
          { title: 'Verify', text: 'Watch logs and error rates.' },
          { title: 'Revoke the old one', text: 'Only after nothing uses it.' },
        ] },
        { t: 'quiz', q: 'You pushed an API key to a public repository an hour ago. What matters most?', options: ['Delete the line and commit again', 'Make the repository private', 'Rename the variable', 'Revoke the key and issue a new one'], answer: 3, why: 'Assume it has already been copied. Only revoking it stops the misuse.' },
        { t: 'table', title: 'Settings problems: symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
          [
            'The value is `undefined` in the app',
            'The file only filled placeholders, or the name differs',
            'Add it under `environment` or `env_file`; check with `printenv NAME`',
          ],
          ['Edited `.env`, nothing changed', 'The old container still runs', '`docker compose up -d`'],
          ['Password is rejected only through the URL', 'Special characters such as `@` or `/`', 'URL-encode them, or use a password without them'],
          ['`"false"` behaves as true', 'Every variable is text, and non-empty text is truthy in JavaScript', 'Compare with the string: `=== "true"`'],
          ['A secret shows up in `docker history`', 'It was passed as `ARG` or `ENV` in the build', 'Use a build secret, then rotate'],
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Create `.env` with `GREETING=hello` and run `node --env-file=.env -e "console.log(process.env.GREETING)"`. A correct result prints `hello`. Then run `GREETING=bye node --env-file=.env -e "console.log(process.env.GREETING)"` and it prints `bye`: a variable already in the environment wins over the file.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'Why keep configuration in the environment?', a: 'The same built artifact can run in every environment, config changes need no rebuild, and secrets stay out of the codebase.' },
          { q: 'What is the difference between ARG and ENV?', a: '`ARG` exists only during the build. `ENV` is stored in the image and present at run time. Neither is safe for secrets, because both can leave traces in the image.' },
          { q: 'How would you manage production secrets?', a: 'Keep them in the platform secret store or a secret manager, give each app only what it needs, never log them, and have a way to rotate them.' },
        ] },
        { t: 'keypoints', items: [
          'Build one image and pass settings at run time.',
          'Validate settings at start-up; log names, never values.',
          'Ignore `.env` in Git and Docker, commit `.env.example`.',
          'The Compose `.env` file fills placeholders; it does not inject by itself.',
          'A leaked secret must be rotated.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 9
    {
      id: 'ci-cd-github-actions', title: 'CI/CD with GitHub Actions', minutes: 23, part: 'Part 4 · Ship it',
      summary: 'Let a robot test, build and release your code every time you push, the same way each time.',
      blocks: [
        { t: 'h', text: 'Releasing by hand goes wrong' },
        { t: 'p', text: 'Manual releases depend on memory: run tests, build, copy, restart. One tired evening you skip a step. Automation does the same steps in the same order every time.' },
        { t: 'p', text: 'A **repository** is your project as stored by Git, and GitHub is a website that hosts repositories. A **commit** is one saved change, and a **push** sends your commits to GitHub. A **branch** is a separate line of work, with `main` usually the one that goes live. A **pull request** asks to merge one branch into another after review.' },
        { t: 'table', title: 'Three phrases that sound the same', head: ['Phrase', 'Meaning', 'Who presses the button?'], rows: [
          ['**Continuous Integration** (CI)', 'Every change is merged often and checked automatically', 'Nobody'],
          ['**Continuous Delivery** (CD)', 'Every good change is packaged and ready to release', 'A person approves'],
          ['**Continuous Deployment** (CD)', 'Every good change goes live automatically', 'Nobody'],
        ] },
        { t: 'diagram', kind: 'flow', title: 'The pipeline we will build', direction: 'row', steps: [
          { label: 'Push', tone: 'gray' },
          { label: 'Test', sub: 'does it still work?', tone: 'amber' },
          { label: 'Build image', sub: 'tag it with the commit', tone: 'violet' },
          { label: 'Publish', sub: 'to a registry', tone: 'violet' },
          { label: 'Deploy', sub: 'server pulls it', tone: 'green' },
        ] },
        { t: 'analogy', title: 'A factory inspection line', text: 'Every part passes the same stations in the same order: check, pack, ship. A faulty part stops at its station and never reaches the truck. The workflow file is the layout of that line, and a runner is a clean workbench set up for each job and cleared afterwards.' },
        { t: 'h', text: 'The pieces of GitHub Actions' },
        { t: 'p', text: '**GitHub Actions** is the automation built into GitHub. It often uses a **token**, a temporary password for a program. You describe it in YAML files inside `.github/workflows/`.' },
        { t: 'diagram', kind: 'tree', title: 'Workflow, jobs, steps', root: { label: 'workflow', sub: 'one YAML file', tone: 'violet', children: [
          { label: 'job: test', sub: 'runs on its own fresh machine', children: [{ label: 'step: get code' }, { label: 'step: run tests' }] },
          { label: 'job: publish', sub: 'needs: test', children: [{ label: 'step: build and push' }] },
        ] } },
        { t: 'table', head: ['Word', 'Meaning'], rows: [
          ['**Event** (`on`)', 'What starts the workflow, such as a push'],
          ['**Job**', 'A group of steps. Jobs run in parallel unless one `needs` another'],
          ['**Runner**', 'The temporary machine that runs a job'],
          ['**Step**', 'One command (`run`) or one reusable action (`uses`)'],
          ['**Action**', 'A ready-made step published by someone, such as `actions/checkout`'],
        ] },
        { t: 'h3', text: 'What happens between your push and the green tick' },
        { t: 'diagram', kind: 'seq', title: 'One workflow run', actors: ['you', 'GitHub', 'runner'], messages: [
          { from: 0, to: 1, text: 'git push' },
          { from: 1, to: 1, text: 'read .github/workflows, match "on"' },
          { from: 1, to: 2, text: 'start a fresh machine for the job' },
          { from: 2, to: 2, text: 'checkout, set up Node, npm ci, npm test' },
          { from: 2, to: 1, text: 'each step reports its exit code', dashed: true },
          { from: 1, to: 0, text: 'green tick or red cross on the commit', dashed: true },
        ] },
        { t: 'p', text: 'The rule inside a step is the one from any shell: exit code 0 passes, anything else fails. That is why `npm test` must exit with an error when a test fails, which test runners do by default.' },
        { t: 'h3', text: 'Something to test' },
        { t: 'p', text: 'The workflow runs `npm test`, so `package.json` needs a `test` script. Node has a test runner built in.' },
        { t: 'code', lang: 'js', title: 'health.test.js', code: `import { test } from 'node:test';
import assert from 'node:assert/strict';

const buildHealth = () => ({ status: 'ok' });

test('health reports ok', () => {
  assert.deepEqual(buildHealth(), { status: 'ok' });
});`, notes: [
          { line: 1, text: 'Built into Node: nothing to install.' },
          { line: 4, text: 'In a real project you would import this from your app.' },
          { line: 7, text: 'The test fails, and so does the job, if the values differ.' },
        ] },
        { t: 'p', text: 'Add `"scripts": { "test": "node --test" }` to `package.json`. Run `npm test` on your laptop first. The runner only repeats what you can do yourself.' },
        { t: 'h', text: 'Step 1: test every change' },
        { t: 'code', lang: 'yaml', title: '.github/workflows/ci.yml', code: `name: CI
on:
  pull_request:
  push:
    branches: [main]

permissions:
  contents: read

jobs:
  test:
    runs-on: ubuntu-latest
    services:
      db:
        image: postgres:18-alpine
        env:
          POSTGRES_PASSWORD: testonly
        ports: ["5432:5432"]
        options: >-
          --health-cmd pg_isready
          --health-interval 5s
          --health-timeout 3s
          --health-retries 10
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: 26
          cache: npm
      - run: npm ci
      - run: npm test
        env:
          DATABASE_URL: postgres://postgres:testonly@localhost:5432/postgres`,
          notes: [
            { line: 3, text: 'Run for proposed changes, before they are merged.' },
            { line: 8, text: 'The automatic access token for this run may only read the code.' },
            { line: 12, text: 'A fresh Ubuntu machine, thrown away afterwards.' },
            { line: 15, text: 'A throwaway database that lives only for this job.' },
            { line: 25, text: 'The runner starts empty. This downloads your repository.' },
            { line: 29, text: 'Keep downloaded packages between runs to save time.' },
            { line: 31, text: 'If any step fails, the job fails and the later steps are skipped.' },
          ] },
        { t: 'hand', text: 'A red cross on a pull request is not the robot being rude. It caught something before your users did. Say thank you and read the log.' },
        { t: 'quiz', q: 'Two jobs in a workflow have no needs setting. How do they run?', options: ['In parallel, on separate runners', 'One after the other, in file order', 'In the same folder, sharing files', 'Only one of them runs'], answer: 0, why: 'Jobs are independent by default. Use `needs` to put one after another.' },
        { t: 'h', text: 'Step 2: build and publish the image' },
        { t: 'p', text: 'The server needs a place to download your image from. **GitHub Container Registry** (`ghcr.io`) is a registry tied to your repository. Tag each image with the commit identifier (a unique code called the **SHA**), so you always know which code is running.' },
        { t: 'code', lang: 'yaml', title: 'Add under jobs:', code: `  publish:
    needs: test
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    permissions:
      contents: read
      packages: write
    steps:
      - uses: actions/checkout@v7
      - uses: docker/setup-buildx-action@v4
      - uses: docker/login-action@v4
        with:
          registry: ghcr.io
          username: \${{ github.actor }}
          password: \${{ secrets.GITHUB_TOKEN }}
      - uses: docker/build-push-action@v7
        with:
          context: .
          push: true
          tags: ghcr.io/asha/notes-api:\${{ github.sha }}
          cache-from: type=gha
          cache-to: type=gha,mode=max`,
          notes: [
            { line: 2, text: 'Publish only if the tests passed.' },
            { line: 3, text: 'Only for the main branch, never for pull requests.' },
            { line: 7, text: 'This job alone may upload images.' },
            { line: 15, text: 'A token GitHub creates for each run. You do not make or store it.' },
            { line: 20, text: 'Replace asha with your account name. Image names must be lowercase.' },
            { line: 21, text: 'Reuse layers from earlier runs, since every runner starts empty.' },
          ] },
        { t: 'h', text: 'Step 3: deploy' },
        { t: 'p', text: 'For a single server, the runner can log in over SSH and tell it to pull the new image. The server keeps a compose file with `image: ghcr.io/asha/notes-api:${IMAGE_TAG}` and a `.env` file containing an `IMAGE_TAG=` line. The next lecture prepares that server.' },
        { t: 'code', lang: 'yaml', title: 'Add under jobs:', code: `  deploy:
    needs: publish
    runs-on: ubuntu-latest
    environment: production
    concurrency: production
    steps:
      - name: Deploy over SSH
        env:
          SSH_KEY: \${{ secrets.SSH_KEY }}
          KNOWN_HOSTS: \${{ secrets.SSH_KNOWN_HOSTS }}
          HOST: \${{ vars.SERVER_HOST }}
          TAG: \${{ github.sha }}
        run: |
          install -m 700 -d ~/.ssh
          printf '%s\\n' "$SSH_KEY" > ~/.ssh/id_ed25519
          chmod 600 ~/.ssh/id_ed25519
          printf '%s\\n' "$KNOWN_HOSTS" > ~/.ssh/known_hosts
          ssh "deploy@$HOST" "cd /srv/notes && sed -i 's/^IMAGE_TAG=.*/IMAGE_TAG=$TAG/' .env && docker compose pull && docker compose up -d --wait"`,
          notes: [
            { line: 4, text: 'A GitHub environment can hold its own secrets and require a person to approve. Availability of approvals depends on your plan and repository visibility.' },
            { line: 5, text: 'Never run two production deploys at the same time.' },
            { line: 9, text: 'The private key of a dedicated deploy user, stored as an encrypted secret.' },
            { line: 10, text: 'The server fingerprint, so you cannot be tricked into talking to an impostor.' },
            { line: 18, text: 'Update the tag line, download the image, restart, and wait until services are running and healthy.' },
          ] },
        { t: 'diagram', kind: 'seq', title: 'What happens after you merge', actors: ['GitHub', 'Runner', 'Registry', 'Server'], messages: [
          { from: 0, to: 1, text: 'start workflow' },
          { from: 1, to: 1, text: 'test' },
          { from: 1, to: 2, text: 'push image:sha' },
          { from: 1, to: 3, text: 'ssh: update tag' },
          { from: 3, to: 2, text: 'pull image:sha' },
          { from: 3, to: 1, text: 'healthy', dashed: true },
        ] },
        { t: 'callout', kind: 'warn', title: 'Code from strangers runs with your secrets', text: 'An action is code you did not write. Use well-known ones, give the token the least permission needed, and for third-party actions pin the full commit SHA instead of a movable tag such as `@v4`.' },
        { t: 'hand', text: 'Secrets are masked in logs, but do not rely on it. Print one in a clever disguise and the mask will not recognise it.' },
        { t: 'h3', text: 'Walkthrough: follow commit a1b2c3d to production' },
        { t: 'table', title: 'One merge, three jobs (the SHA is shortened)', head: ['Job', 'Input', 'What it produces', 'If it fails'], rows: [
          ['`test`', 'The code at `a1b2c3d`', 'A pass or a fail', 'Nothing else runs'],
          ['`publish`', 'The same code', '`ghcr.io/asha/notes-api:a1b2c3d`', 'No deploy; the old version keeps serving'],
          ['`deploy`', 'That tag', '`.env` says `IMAGE_TAG=a1b2c3d`, containers recreated', 'Read the log; set the previous tag back'],
        ] },
        { t: 'diagram', kind: 'flow', title: 'The same artefact all the way', caption: 'Rebuilding for production would mean shipping something you never tested.', steps: [
          { label: 'commit a1b2c3d', tone: 'violet' },
          { label: 'image :a1b2c3d', sub: 'built once', tone: 'cyan' },
          { label: 'staging', sub: 'runs :a1b2c3d', tone: 'amber' },
          { label: 'production', sub: 'runs the very same image', tone: 'green' },
        ] },
        { t: 'h', text: 'When the pipeline fails' },
        { t: 'table', head: ['Symptom', 'Likely cause'], rows: [
          ['Workflow never starts', 'File not in `.github/workflows/`, YAML indentation error, or the branch does not match `on`'],
          ['Tests pass on your laptop, fail on the runner', 'A missing setting, a file never committed, or capital letters in a file name'],
          ['`denied` when pushing the image', '`packages: write` is missing, or the package belongs to another repository'],
          ['`Host key verification failed`', 'The saved server fingerprint is wrong or empty'],
        ] },
        { t: 'p', text: 'Open the **Actions** tab, click the failed run, then the red step. Read from the first error downwards. To protect `main`, add a rule in the repository settings that requires the `test` job to pass before a pull request can be merged.' },
        { t: 'quiz', q: 'Why tag images with the commit SHA instead of only latest?', options: ['SHA tags make images smaller', 'You know exactly which code runs and can go back to an earlier one', 'The registry rejects latest', 'It removes the need for tests'], answer: 1, why: 'A unique tag per commit makes releases traceable and rollbacks simple.' },
        { t: 'callout', kind: 'mistake', title: 'Putting a secret straight into a run line', text: 'Writing `${{ secrets.TOKEN }}` or, worse, `${{ github.event.pull_request.title }}` inside `run` pastes the text into the script before the shell sees it. A crafted title can then run commands. Pass such values through `env` and use `"$NAME"` in the script, as the deploy job above does.' },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Add the `ci.yml` workflow to a repository with the test above (you can remove the database service for this). Push, then deliberately change the expected status to `"bad"` and push again. A correct result is a green run followed by a red one whose log points to `health reports ok`.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'What is the difference between continuous delivery and continuous deployment?', a: 'In delivery, every passing change is ready to release but a person decides when. In deployment, it goes to production automatically.' },
          { q: 'Why build the image once and promote it?', a: 'Staging then tests the exact bytes production will run. Rebuilding for each environment can pull different versions of things.' },
          { q: 'How do you keep a pipeline secure?', a: 'Least-privilege permissions, encrypted secrets, pinned third-party actions, protected branches, approvals for production, and short-lived cloud credentials (OIDC) in place of long-lived keys where the provider supports it.' },
        ] },
        { t: 'keypoints', items: [
          'CI checks every change; CD gets good changes released.',
          'A workflow has events, jobs and steps, and runs on fresh runners.',
          'Order jobs with `needs`: test, publish, deploy.',
          'Tag images with the commit SHA.',
          'Give tokens little power and keep secrets in GitHub settings.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 10
    {
      id: 'deploy-to-cloud', title: 'Deploying to the cloud: managed platform or your own server', minutes: 23, part: 'Part 4 · Ship it',
      summary: 'Go live twice: the easy way on a managed platform, and the instructive way on a Linux server with a reverse proxy and HTTPS.',
      blocks: [
        { t: 'h', text: 'What "the cloud" is' },
        { t: 'p', text: 'The **cloud** means renting computers, and services running on them, from a company that owns data centres. You pay for what you use instead of buying hardware.' },
        { t: 'diagram', kind: 'layers', title: 'How much do you manage yourself?', layers: [
          { label: 'Serverless functions', sub: 'you give code; it runs when called', tone: 'green' },
          { label: 'Managed platform (PaaS)', sub: 'you give code or an image; they run it', tone: 'green' },
          { label: 'Managed Kubernetes', sub: 'for many apps on many machines, covered later', tone: 'amber' },
          { label: 'Virtual server (IaaS)', sub: 'you get an empty Linux machine', tone: 'red' },
        ], caption: 'Top: least work and least control. Bottom: most of both.' },
        { t: 'table', title: 'Examples, not endorsements', head: ['Style', 'Examples', 'Good for'], rows: [
          ['Managed platform', 'Render, Railway, Fly.io, Google Cloud Run, Azure Container Apps', 'Most first projects and many companies'],
          ['Frontend-focused platform', 'Vercel, Netlify, Cloudflare', 'Websites and frontend frameworks'],
          ['Virtual server', 'AWS EC2, DigitalOcean, Hetzner, Azure VMs', 'Learning, control, predictable bills'],
        ] },
        { t: 'callout', kind: 'info', title: 'Check prices on the day', text: 'Free plans and prices change often. Some free services sleep when idle, so the first visit is slow. Set a spending limit or billing alert before you experiment.' },
        { t: 'analogy', title: 'Taxi, hire car, your own car', text: 'Serverless is a taxi: you say where to go and pay per ride. A managed platform is a hire car with servicing included: you drive, someone else maintains it. Your own server is owning the car: cheapest per mile and the most to learn, and the flat tyre is yours.' },
        { t: 'table', title: 'Who does what', head: ['Job', 'Managed platform', 'Your own server'], rows: [
          ['Operating system updates', 'Provider', 'You'],
          ['Restarting a crashed app', 'Provider', 'Docker restart policy, set by you'],
          ['Certificates', 'Provider', 'Caddy or Certbot, set by you'],
          ['Your code, settings and data', 'You', 'You'],
        ] },
        { t: 'h', text: 'Path A: a managed platform' },
        { t: 'steps', items: [
          { title: 'Push your code to GitHub', text: 'Include the Dockerfile and `.dockerignore`.' },
          { title: 'Create a web service', text: 'Connect the repository. The platform finds the Dockerfile, builds it and runs it.' },
          { title: 'Add a managed database', text: 'A database the provider operates for you, including backups on most paid plans. Copy its connection address.' },
          { title: 'Set environment variables', text: 'Enter `DATABASE_URL` and other secrets in the dashboard, not in the code.' },
          { title: 'Set the health check path', text: 'For example `/health`. The platform sends traffic only when it answers well.' },
          { title: 'Deploy and read the logs', text: 'You get a temporary web address with HTTPS. Add your own domain when it works.' },
        ] },
        { t: 'code', lang: 'js', title: 'Two things every platform expects', code: `const PORT = process.env.PORT || 3000;

app.set('trust proxy', 1);

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, '0.0.0.0');`,
          notes: [
            { line: 1, text: 'Many platforms tell your app which port to use through PORT.' },
            { line: 3, text: 'An Express setting: believe the one proxy in front about the visitor address and whether HTTPS was used.' },
            { line: 5, text: 'A cheap address that says "I am alive".' },
            { line: 9, text: 'Listening on 127.0.0.1 inside a container would make the app unreachable.' },
          ] },
        { t: 'hand', text: 'If a platform says "no open ports detected" or times out at start, check these two lines first: the port from PORT, and the address 0.0.0.0.' },
        { t: 'quiz', q: 'Your app works locally but the platform reports it never became reachable. It listens on 127.0.0.1:3000. What is the likely fix?', options: ['Use a bigger server', 'Add EXPOSE to the compose file', 'Listen on 0.0.0.0 and on the port given in PORT', 'Switch from HTTPS to HTTP'], answer: 2, why: '127.0.0.1 accepts connections only from inside the same container.' },
        { t: 'h', text: 'Path B: your own Linux server' },
        { t: 'diagram', kind: 'graph', title: 'What we are building', nodes: [
          { id: 'u', label: 'Visitor', x: 6, y: 35, tone: 'gray' },
          { id: 'p', label: 'Caddy :443', x: 35, y: 35, tone: 'violet' },
          { id: 'a', label: 'api 127.0.0.1:3000', x: 66, y: 35, tone: 'green' },
          { id: 'd', label: 'db (private)', x: 92, y: 80, tone: 'amber' },
        ], edges: [
          { from: 'u', to: 'p', label: 'HTTPS', directed: true },
          { from: 'p', to: 'a', label: 'HTTP', directed: true },
          { from: 'a', to: 'd', directed: true },
        ] },
        { t: 'p', text: 'Rent a small Ubuntu LTS server and add your SSH key while creating it. Log in as `root` once, then create an ordinary user and close the doors you do not need.' },
        { t: 'code', lang: 'bash', title: 'First ten minutes on a new server', code: `adduser deploy
usermod -aG sudo deploy
rsync --archive --chown=deploy:deploy ~/.ssh /home/deploy

ufw allow OpenSSH
ufw allow 80/tcp
ufw allow 443/tcp
ufw enable

apt update && apt upgrade -y`,
          notes: [
            { line: 1, text: 'Create the user you will work as. It asks for a password.' },
            { line: 2, text: 'Allow this user to use sudo.' },
            { line: 3, text: 'Copy your allowed SSH key to the new user. rsync copies files while keeping their settings.' },
            { line: 5, text: 'Allow SSH BEFORE enabling the firewall, or you lock yourself out.' },
            { line: 8, text: 'Everything not listed is now blocked from outside (Docker published ports are the exception).' },
          ] },
        { t: 'p', text: 'Check that `ssh deploy@your-server` works in a **second** window. Then turn off password and root login by setting `PasswordAuthentication no` and `PermitRootLogin no` for the SSH server (in a file under `/etc/ssh/sshd_config.d/`), and run `sudo systemctl restart ssh`. The first value found wins, so give your file an early name such as `00-hardening.conf`. Keep the first window open until a new login succeeds.' },
        { t: 'hand', text: 'Never close your only working session while changing SSH settings. That open window is your spare key.' },
        { t: 'h3', text: 'Install Docker and start the app' },
        { t: 'p', text: 'Install Docker Engine and the Compose plugin by following the official Ubuntu page at `docs.docker.com/engine/install/ubuntu`. Then `sudo usermod -aG docker deploy` and log in again, so this user can run `docker` without `sudo`. Create the app folder with `sudo mkdir -p /srv/notes` and hand it over with `sudo chown deploy:deploy /srv/notes`. Be aware that membership of the `docker` group is effectively root access.' },
        { t: 'code', lang: 'yaml', title: '/srv/notes/compose.yaml on the server', code: `services:
  api:
    image: ghcr.io/asha/notes-api:\${IMAGE_TAG:?set IMAGE_TAG}
    ports:
      - "127.0.0.1:3000:3000"
    environment:
      DATABASE_URL: postgres://notes:\${POSTGRES_PASSWORD}@db:5432/notes
    depends_on:
      db:
        condition: service_healthy
    restart: unless-stopped

  db:
    image: postgres:18-alpine
    environment:
      POSTGRES_USER: notes
      POSTGRES_PASSWORD: \${POSTGRES_PASSWORD:?set POSTGRES_PASSWORD}
      POSTGRES_DB: notes
    volumes:
      - pgdata:/var/lib/postgresql
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U notes -d notes"]
      interval: 5s
      retries: 10
    restart: unless-stopped

volumes:
  pgdata:`,
          notes: [
            { line: 3, text: 'The server downloads a built image. It does not build from source.' },
            { line: 5, text: 'Reachable only from the server itself, which is where the proxy runs.' },
            { line: 11, text: 'Come back after crashes and reboots.' },
            { line: 17, text: 'Read from a .env file beside this one, with permission 600.' },
          ] },
        { t: 'p', text: 'Put `IMAGE_TAG` and `POSTGRES_PASSWORD` in `/srv/notes/.env`, then run `docker compose up -d`. If your image is private, first run `docker login ghcr.io` with a token that can only read packages. `curl http://127.0.0.1:3000/health` on the server confirms the app answers.' },
        { t: 'h3', text: 'Walkthrough: first deploy on the server' },
        { t: 'code', lang: 'bash', title: 'Start, check, read', code: `cd /srv/notes
chmod 600 .env
docker compose config --quiet && echo "file is valid"
docker compose up -d --wait
docker compose ps
curl -i http://127.0.0.1:3000/health`, notes: [
          { line: 2, text: 'The file holds a password.' },
          { line: 3, text: '--quiet only reports problems, so no secrets are printed.' },
          { line: 4, text: '--wait returns when services are running and healthy.' },
          { line: 6, text: 'Test on the server first, before DNS and the proxy are involved.' },
        ] },
        { t: 'diagram', kind: 'flow', title: 'Test from the inside out', caption: 'When something fails you know exactly which new layer caused it.', steps: [
          { label: 'app', sub: 'curl 127.0.0.1:3000', tone: 'violet' },
          { label: 'proxy config', sub: 'nginx -t or caddy validate', tone: 'cyan' },
          { label: 'DNS', sub: 'dig +short your name', tone: 'amber' },
          { label: 'outside', sub: 'curl -i https://your name', tone: 'green' },
        ] },
        { t: 'h', text: 'The reverse proxy and HTTPS' },
        { t: 'p', text: 'HTTPS uses a protocol called **TLS** for encryption, and a **certificate**: a signed file proving that the server really is allowed to speak for your domain. **Let\'s Encrypt** is a free, automated authority that issues them. First create an A record pointing your domain to the server IP.' },
        { t: 'p', text: '**Caddy** is a web server that gets and renews certificates by itself. Install it from the official instructions at `caddyserver.com/docs/install`, then give it this file.' },
        { t: 'code', lang: 'text', title: '/etc/caddy/Caddyfile', code: `notes.example.com {
    encode gzip
    reverse_proxy 127.0.0.1:3000
}`,
          notes: [
            { line: 1, text: 'Your domain. Because a real name is given, Caddy turns on HTTPS automatically.' },
            { line: 2, text: 'Compress responses so they travel faster.' },
            { line: 3, text: 'Pass every request to the app.' },
          ] },
        { t: 'p', text: 'Apply it with `sudo systemctl reload caddy`. For the certificate to be issued, the domain must point at this server and ports 80 and 443 must be reachable.' },
        { t: 'h3', text: 'The same with Nginx' },
        { t: 'p', text: 'Run **one** of the two proxies, not both: only one program can listen on ports 80 and 443. If you tried Caddy first, stop it with `sudo systemctl disable --now caddy`.' },
        { t: 'p', text: '**Nginx** is the other very common choice, and interviewers like it. A tool called **Certbot** obtains the certificate and edits the config for you.' },
        { t: 'code', lang: 'nginx', title: '/etc/nginx/sites-available/notes', code: `server {
    listen 80;
    server_name notes.example.com;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}`,
          notes: [
            { line: 3, text: 'This block answers only for this name.' },
            { line: 6, text: 'Forward to the app.' },
            { line: 7, text: 'Headers are extra lines of information on a request. These tell the app the original host, visitor and scheme.' },
          ] },
        { t: 'code', lang: 'bash', title: 'Enable the site and add HTTPS', code: `sudo apt install nginx certbot python3-certbot-nginx
sudo ln -s /etc/nginx/sites-available/notes /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
sudo certbot --nginx -d notes.example.com
sudo certbot renew --dry-run`,
          notes: [
            { line: 2, text: 'A link in sites-enabled switches the site on.' },
            { line: 3, text: 'Test the configuration. Never reload without this.' },
            { line: 5, text: 'Gets a certificate and configures HTTPS.' },
            { line: 6, text: 'Rehearses renewal. Certificates are short lived, so renewal must be automatic.' },
          ] },
        { t: 'hand', text: 'Certificate lifetimes are getting shorter: Let\'s Encrypt has announced a move from 90 days towards 45. Anyone renewing by calendar reminder is in for a surprise.' },
        { t: 'quiz', q: 'On a server with a reverse proxy, why publish the app as 127.0.0.1:3000:3000?', options: ['It makes requests faster', 'It is required for volumes', 'It enables HTTPS', 'So the app cannot be reached directly from the internet, only through the proxy'], answer: 3, why: 'Visitors must come through the proxy, which handles HTTPS. Binding to 127.0.0.1 keeps the app port private.' },
        { t: 'table', title: 'Which path should you pick?', head: ['', 'Managed platform', 'Own server'], rows: [
          ['Time to first deploy', 'Minutes', 'An hour or more'],
          ['Updates and security patches', 'Mostly theirs', 'Yours'],
          ['HTTPS', 'Built in', 'You set it up'],
          ['Database backups', 'Often included on paid plans', 'Yours'],
          ['Control and learning', 'Limited', 'Full'],
        ] },
        { t: 'h3', text: 'How a certificate is issued' },
        { t: 'diagram', kind: 'seq', title: 'The HTTP challenge', actors: ['Caddy or Certbot', 'Let\'s Encrypt', 'DNS'], messages: [
          { from: 0, to: 1, text: 'I want a certificate for notes.example.com' },
          { from: 1, to: 0, text: 'publish this token at a special path', dashed: true },
          { from: 1, to: 2, text: 'where is notes.example.com?' },
          { from: 2, to: 1, text: 'your server IP', dashed: true },
          { from: 1, to: 0, text: 'fetch the token over port 80' },
          { from: 1, to: 0, text: 'it matched: here is the certificate', dashed: true },
        ] },
        { t: 'table', title: 'Server deploy problems', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['Certificate is not issued', 'DNS points elsewhere, or port 80 is closed', '`dig +short`, open 80 and 443'],
          ['502 from the proxy', 'The app is down or on another port', '`docker compose ps` and `logs api`'],
          ['`denied` or `unauthorized` on pull', 'The image is private', '`docker login ghcr.io`'],
          ['Disk fills over weeks', 'Old images and unlimited logs', '`docker image prune` and log rotation'],
          ['Locked out after enabling the firewall', 'SSH was not allowed first', 'Use the provider web console to add the rule'],
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Without renting anything, run your compose file locally with `image:` replaced by `build: .`, then `docker compose up -d --wait` and `curl -i http://127.0.0.1:3000/health`. A correct result is `HTTP/1.1 200 OK`. If your app has no `/health` route, add the one shown in Path A.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'What does a reverse proxy do?', a: 'It receives client requests and forwards them to backend apps. It commonly handles TLS, serves several domains from one address, compresses, limits request rates and balances load across copies.' },
          { q: 'PaaS or a virtual server: how do you decide?', a: 'A platform trades money and flexibility for less operational work. A server gives control and can be cheaper at steady load, but patching, backups, monitoring and recovery become your job.' },
          { q: 'How does Let\'s Encrypt know you own the domain?', a: 'It sends a challenge: for example, your server must answer at a particular path on port 80, or you must add a particular DNS record.' },
        ] },
        { t: 'keypoints', items: [
          'Managed platforms are the fastest route; a server teaches the most.',
          'Listen on `0.0.0.0` and respect `PORT`.',
          'Harden a new server: normal user, SSH keys only, firewall.',
          'The proxy faces the internet; the app and database stay private.',
          'Automate certificates and test renewal.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 11
    {
      id: 'domains-dns', title: 'Domains and DNS', minutes: 20, part: 'Part 4 · Ship it',
      summary: 'Buy a name, point it at your app, and stop being mystified when a change takes a while to appear.',
      blocks: [
        { t: 'h', text: 'Reading a domain name' },
        { t: 'p', text: 'Names are read from right to left, from the broadest part to the most specific.' },
        { t: 'diagram', kind: 'cells', title: 'api.example.com', rows: [
          { label: 'Part', cells: ['api', 'example', 'com'] },
          { label: 'Name', cells: ['subdomain', 'your domain', 'top-level domain'] },
          { label: 'Chosen by', cells: ['you, free', 'you, rented', 'the registry'] },
        ] },
        { t: 'p', text: '`example.com` on its own is called the **apex** or **root domain**. You can create as many **subdomains** under it as you like, such as `www`, `api` or `staging`, at no extra cost.' },
        { t: 'table', title: 'Who does what', head: ['Role', 'Job', 'Note'], rows: [
          ['**Registrar**', 'The shop where you rent the domain, yearly', 'Turn on auto-renew'],
          ['**DNS provider**', 'Stores your records and answers questions about them', 'Often the registrar, but it can be another company'],
          ['**Name servers**', 'The computers that give the official answers', 'Set at the registrar'],
          ['**Hosting**', 'Where your app actually runs', 'A separate thing from the domain'],
        ] },
        { t: 'analogy', title: 'In real life', text: 'The domain is your shop name, DNS is the directory that lists its street address, and hosting is the building. Moving shop means updating the directory, not changing the name.' },
        { t: 'hand', text: 'A lapsed domain takes your website and your email with it, and somebody else may grab it. Auto-renew is the cheapest insurance you will ever buy.' },
        { t: 'h', text: 'The record types' },
        { t: 'table', title: 'DNS records you will use', head: ['Type', 'Maps', 'Example value'], rows: [
          ['`A`', 'Name to an IPv4 address', '`203.0.113.10`'],
          ['`AAAA`', 'Name to an IPv6 address (the newer, longer form)', '`2001:db8::10`'],
          ['`CNAME`', 'Name to another name', '`notes.onrender.com`'],
          ['`MX`', 'Which servers receive email', '`10 mail.example.net`'],
          ['`TXT`', 'Free text, used to prove ownership and protect email', '`v=spf1 include:...`'],
          ['`NS`', 'Which name servers are in charge', '`ns1.example.net`'],
          ['`CAA`', 'Which authorities may issue certificates', '`0 issue "letsencrypt.org"`'],
        ] },
        { t: 'code', lang: 'text', title: 'A typical set of records', code: `; name      type    value                      ttl
@           A       203.0.113.10               300
www         CNAME   example.com.               3600
api         A       203.0.113.10               300
docs        CNAME   my-docs.platform.example.  3600
@           CAA     0 issue "letsencrypt.org"  3600`,
          notes: [
            { line: 2, text: '@ means the apex itself.' },
            { line: 3, text: 'www is an alias of the apex. The trailing dot marks a complete name.' },
            { line: 4, text: 'Two names can share one address. The reverse proxy tells them apart by name.' },
            { line: 5, text: 'Managed platforms usually ask for a CNAME like this.' },
          ] },
        { t: 'callout', kind: 'warn', title: 'No CNAME on the apex', text: 'The DNS rules do not allow a `CNAME` at `example.com` itself, because the apex must also hold other records. Many providers offer a workaround called `ALIAS`, `ANAME` or CNAME flattening. Otherwise use an `A` record.' },
        { t: 'quiz', q: 'A platform asks you to point app.example.com at the name myapp.host.example. Which record do you create?', options: ['CNAME', 'A', 'MX', 'AAAA'], answer: 0, why: 'A CNAME points one name at another name. A and AAAA point at IP addresses.' },
        { t: 'h', text: 'How a name is looked up' },
        { t: 'diagram', kind: 'seq', title: 'A first-time lookup', actors: ['Your computer', 'Resolver', 'Root', '.com servers', 'Your DNS provider'], messages: [
          { from: 0, to: 1, text: 'A record for api.example.com?' },
          { from: 1, to: 2, text: 'who handles .com?' },
          { from: 2, to: 1, text: 'ask these', dashed: true },
          { from: 1, to: 3, text: 'who handles example.com?' },
          { from: 3, to: 1, text: 'these name servers', dashed: true },
          { from: 1, to: 4, text: 'A record for api?' },
          { from: 4, to: 1, text: '203.0.113.10, TTL 300', dashed: true },
          { from: 1, to: 0, text: '203.0.113.10', dashed: true },
        ] },
        { t: 'p', text: 'The **resolver** is the server that does the legwork for you, run by your internet provider or a public service such as `1.1.1.1` or `8.8.8.8`.' },
        { t: 'diagram', kind: 'tree', title: 'Who is in charge of what', root: { label: '.', sub: 'the root', children: [
          { label: 'com', sub: 'top-level domain', children: [{ label: 'example.com', sub: 'your name servers answer from here down', children: [{ label: 'www' }, { label: 'api' }] }] },
        ] } },
        { t: 'h3', text: 'Walkthrough: reading dig output' },
        { t: 'code', lang: 'bash', title: 'The full answer, not just the short one', code: 'dig api.example.com', output: `;; ANSWER SECTION:
api.example.com.    217    IN    A    203.0.113.10

;; SERVER: 192.168.1.1#53(192.168.1.1)`, notes: [{ line: 1, text: 'Without +short you also see how long the answer may be cached.' }] },
        { t: 'table', title: 'Taking the answer line apart', head: ['Part', 'Value', 'Meaning'], rows: [
          ['Name', '`api.example.com.`', 'What was asked; the final dot is the root'],
          ['TTL', '`217`', 'Seconds this cached copy has left; ask again and it counts down'],
          ['Class', '`IN`', 'Internet, almost always'],
          ['Type', '`A`', 'An IPv4 address record'],
          ['Value', '`203.0.113.10`', 'The answer'],
          ['SERVER line', '`192.168.1.1`', 'The resolver that answered you, often your router'],
        ] },
        { t: 'h', text: 'TTL and the waiting game' },
        { t: 'p', text: 'Every answer carries a **TTL** (time to live): how many seconds it may be remembered. Remembering an answer is called **caching**. This is why a change seems to "spread slowly": people are still holding the old answer until their copy expires.' },
        { t: 'steps', items: [
          { title: 'A day before a move', text: 'Lower the TTL to 300 seconds, and wait for the old, longer TTL to run out.' },
          { title: 'Move', text: 'Start the app on the new server, then change the record.' },
          { title: 'Keep the old server up', text: 'Some visitors will reach it for a while.' },
          { title: 'Afterwards', text: 'Raise the TTL again.' },
        ] },
        { t: 'hand', text: '"I changed it and nothing happened" usually means "an old answer is still cached". Check what the authority says before you change it five more times.' },
        { t: 'h', text: 'Checking DNS yourself' },
        { t: 'code', lang: 'bash', title: 'Ask questions directly', code: `dig +short api.example.com A
dig +short www.example.com CNAME
dig @1.1.1.1 api.example.com
dig +short NS example.com
dig +trace api.example.com
nslookup api.example.com`,
          notes: [
            { line: 1, text: 'dig is the standard DNS question tool. +short prints only the answer.' },
            { line: 3, text: '@ chooses which resolver to ask, handy to compare cached answers.' },
            { line: 4, text: 'Find the name servers in charge, then ask one of them directly for the truth.' },
            { line: 5, text: 'Walk the whole chain from the root.' },
            { line: 6, text: 'A simpler tool, also available on Windows.' },
          ] },
        { t: 'table', title: 'Symptoms and causes', head: ['Symptom', 'Likely cause'], rows: [
          ['Name does not resolve at all', 'Record missing, typo, or wrong name servers at the registrar'],
          ['Old site still shows', 'Cached answer; wait out the TTL'],
          ['Certificate cannot be issued', 'Name points elsewhere, a stray `AAAA` record, port 80 blocked, or a `CAA` record forbids it'],
          ['Works with `www` but not without', 'The apex record is missing'],
          ['Resolves correctly but nothing loads', 'Not a DNS problem: check the firewall, proxy and app'],
        ] },
        { t: 'h3', text: 'One address, many sites' },
        { t: 'p', text: 'DNS can point several names at the same IP address. The browser then says which name it wants, in the `Host` header of the request (and during the TLS handshake), and the reverse proxy uses that to choose the app.' },
        { t: 'diagram', kind: 'graph', title: 'The proxy picks by name', nodes: [
          { id: 'u', label: 'visitor', x: 8, y: 50, tone: 'violet' },
          { id: 'p', label: 'proxy 203.0.113.10', x: 42, y: 50, tone: 'cyan' },
          { id: 'a', label: 'notes app :3000', x: 86, y: 20, tone: 'amber' },
          { id: 'b', label: 'docs app :4000', x: 86, y: 80, tone: 'green' },
        ], edges: [
          { from: 'u', to: 'p', label: 'Host header', directed: true },
          { from: 'p', to: 'a', label: 'notes.example.com', directed: true },
          { from: 'p', to: 'b', label: 'docs.example.com', directed: true },
        ] },
        { t: 'code', lang: 'bash', title: 'Test a new server before changing DNS', code: 'curl --resolve notes.example.com:443:203.0.113.10 https://notes.example.com/health', notes: [
          { line: 1, text: '--resolve makes curl use that IP for this name, for this one command. Nobody else is affected. The certificate must already be valid on the new server.' },
        ] },
        { t: 'h3', text: 'The records that protect your email' },
        { t: 'p', text: 'Anyone can write your domain in the "From" line of a message. Three `TXT` based records let receiving servers check it. Your email provider gives you the exact values.' },
        { t: 'table', title: 'Email authentication', head: ['Record', 'Lives at', 'Answers'], rows: [
          ['SPF', 'The domain itself', 'Which servers may send mail for us?'],
          ['DKIM', 'A `selector._domainkey` subdomain', 'Is this message signed with our key and unchanged?'],
          ['DMARC', '`_dmarc` subdomain', 'What to do when the checks fail, and where to send reports'],
        ] },
        { t: 'code', lang: 'text', title: 'What they look like', code: `@       TXT  "v=spf1 include:_spf.mailprovider.example -all"
_dmarc  TXT  "v=DMARC1; p=quarantine; rua=mailto:dmarc@example.com"`, notes: [
          { line: 1, text: '-all means: no server outside this list may send. A domain has only one SPF record.' },
          { line: 2, text: 'quarantine sends failures to spam. Teams often start with p=none and watch the reports first.' },
        ] },
        { t: 'h', text: 'Connecting a new domain, start to finish' },
        { t: 'steps', items: [
          { title: 'Buy the name', text: 'At any registrar. Turn on auto-renew and two-step login, because whoever controls the domain controls your site and email.' },
          { title: 'Find where records live', text: 'Check which name servers the domain uses. Editing records anywhere else has no effect.' },
          { title: 'Add the record', text: 'An `A` record to your server IP, or the `CNAME` your platform gives you.' },
          { title: 'Verify', text: 'Run `dig +short` until the expected value appears.' },
          { title: 'Turn on HTTPS', text: 'The platform or your proxy requests the certificate.' },
          { title: 'Choose one main address', text: 'Pick either `example.com` or `www.example.com` and redirect the other to it.' },
        ] },
        { t: 'code', lang: 'text', title: 'Redirect www to the apex in a Caddyfile', code: `www.example.com {
    redir https://example.com{uri} permanent
}

example.com {
    reverse_proxy 127.0.0.1:3000
}`,
          notes: [
            { line: 2, text: 'A redirect tells the browser to go elsewhere. {uri} keeps the path and query.' },
            { line: 6, text: 'The one address that serves the app.' },
          ] },
        { t: 'callout', kind: 'tip', title: 'Do not break email', text: 'Moving a website means changing `A` or `CNAME` records only. Leave `MX` and email `TXT` records alone. If you switch DNS providers, copy **every** record across before changing the name servers.' },
        { t: 'quiz', q: 'You changed an A record whose TTL was 86400. Some users still reach the old server two hours later. Why?', options: ['A records cannot be changed', 'Resolvers may keep the old answer for up to 24 hours', 'HTTPS blocks DNS updates', 'The domain must be bought again'], answer: 1, why: '86400 seconds is 24 hours, and caches may hold the old value until it expires.' },
        { t: 'callout', kind: 'mistake', title: 'Editing records in the wrong place', text: 'The registrar shows a DNS page even when the name servers point to another company. Edits there are saved and ignored. Run `dig +short NS yourdomain` first and edit at whichever company that names.' },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Pick any well-known domain and run `dig +short A`, `dig +short MX` and `dig +short NS` for it. Then run `dig` twice, a few seconds apart. A correct result shows at least one address and name server, and on the second full run the TTL number is usually smaller, which is caching in action.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'What is the difference between an A record and a CNAME?', a: 'An A record gives an IPv4 address. A CNAME says "this name is an alias of that name", and the resolver then looks the other name up. A CNAME cannot sit beside other records on the same name.' },
          { q: 'What does TTL control?', a: 'How long resolvers may cache an answer. A low TTL makes changes take effect sooner at the cost of more lookups.' },
          { q: 'Can one IP address serve several websites?', a: 'Yes. The browser sends the host name, both during the TLS setup (called SNI) and in the HTTP `Host` header, and the reverse proxy picks the right site.' },
        ] },
        { t: 'keypoints', items: [
          'Registrar rents the name; DNS provider answers for it; hosting runs the app.',
          '`A` and `AAAA` point to addresses, `CNAME` points to a name.',
          'The apex cannot be a plain CNAME.',
          'TTL explains delays; lower it before a planned move.',
          'Use `dig` to see the truth.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 12
    {
      id: 'logs-health-rollbacks', title: 'Logs, health checks, monitoring and rollbacks', minutes: 23, part: 'Part 5 · Run it well',
      summary: 'Going live is the start. Learn to notice trouble before your users do, and to undo a bad release calmly.',
      blocks: [
        { t: 'h', text: 'You cannot fix what you cannot see' },
        { t: 'p', text: 'On your laptop you watch the app fail. On a server nobody is watching. **Observability** is the practice of making a running system tell you what it is doing.' },
        { t: 'table', title: 'Three kinds of signal', head: ['Signal', 'Answers', 'Example'], rows: [
          ['**Logs**', 'What happened?', '"payment failed for order 812"'],
          ['**Metrics**', 'How much, how fast?', 'Requests per second, memory used'],
          ['**Traces**', 'Where did the time go?', 'One request: 20 ms in the app, 900 ms in the database'],
        ] },
        { t: 'analogy', title: 'A car dashboard and a flight recorder', text: 'Metrics are the dials: speed, fuel, temperature, readable at a glance. Logs are the flight recorder: what happened, in order. A health check is the warning lamp. A rollback is the reverse gear.' },
        { t: 'diagram', kind: 'seq', title: 'How signals reach you', caption: 'On one server you are the collector, using docker compose logs.', actors: ['your app', 'Docker', 'collector', 'you'], messages: [
          { from: 0, to: 1, text: 'writes a line to standard output' },
          { from: 1, to: 1, text: 'stores it in a log file' },
          { from: 2, to: 1, text: 'reads new lines' },
          { from: 3, to: 2, text: 'search: level is error' },
          { from: 2, to: 3, text: 'matching lines with request ids', dashed: true },
        ] },
        { t: 'h', text: 'Good logs' },
        { t: 'p', text: 'In a container, write logs to **standard output**, the normal printing channel (`console.log` in Node). Docker collects it. Files hidden inside a container are lost with it. A **structured log** is one JSON object per line, which tools can search and filter.' },
        { t: 'code', lang: 'js', title: 'A small structured logger', code: `import { randomUUID } from 'node:crypto';

function log(level, message, fields = {}) {
  const entry = { time: new Date().toISOString(), level, message, ...fields };
  console.log(JSON.stringify(entry));
}

app.use((req, res, next) => {
  const requestId = randomUUID();
  const started = Date.now();
  res.on('finish', () => {
    log('info', 'request', {
      requestId, method: req.method, path: req.path,
      status: res.statusCode, ms: Date.now() - started,
    });
  });
  next();
});`,
          notes: [
            { line: 4, text: 'A time, a level (how serious), a message and any extra facts.' },
            { line: 8, text: 'Middleware: a function Express runs for every request.' },
            { line: 9, text: 'One unique id per request lets you gather all its lines.' },
            { line: 11, text: 'Runs after the response is sent, so the status and duration are known.' },
          ] },
        { t: 'callout', kind: 'warn', title: 'Never log these', text: 'Passwords, tokens, card numbers, full request bodies with personal data. Logs are copied, searched and kept far longer than you expect.' },
        { t: 'code', lang: 'bash', title: 'Reading logs on the server', code: `docker compose logs --tail 100 api
docker compose logs -f --since 15m api
docker compose logs api | grep '"level":"error"'
docker stats --no-stream`,
          notes: [
            { line: 1, text: 'The last 100 lines only.' },
            { line: 2, text: 'Follow, starting from 15 minutes ago.' },
            { line: 4, text: 'A snapshot of CPU and memory for each container.' },
          ] },
        { t: 'code', lang: 'yaml', title: 'Stop logs from filling the disk', code: `services:
  api:
    logging:
      driver: json-file
      options:
        max-size: "10m"
        max-file: "3"`,
          notes: [
            { line: 4, text: 'The default way Docker stores logs. On Docker Engine it does not rotate unless told to.' },
            { line: 7, text: 'Keep three files of 10 MB, deleting the oldest. This is called rotation.' },
          ] },
        { t: 'hand', text: 'A server that died because its own diary filled the disk. It happens far more than anyone admits. Set rotation on day one.' },
        { t: 'h3', text: 'Walkthrough: from complaint to cause with one id' },
        { t: 'code', lang: 'bash', title: 'Find slow or failing requests', code: `docker compose logs --no-log-prefix api | grep '"status":500' | tail -n 1
docker compose logs --no-log-prefix api | grep '7f3a'`, output: `{"time":"2026-12-09T09:14:02.114Z","level":"info","message":"request","requestId":"7f3a","method":"POST","path":"/orders","status":500,"ms":5021}
{"time":"2026-12-09T09:14:02.101Z","level":"error","message":"db timeout","requestId":"7f3a"}
{"time":"2026-12-09T09:14:02.114Z","level":"info","message":"request","requestId":"7f3a","method":"POST","path":"/orders","status":500,"ms":5021}`, notes: [
          { line: 1, text: '--no-log-prefix removes the service name so each line is pure JSON.' },
          { line: 2, text: 'Search for the id from the first result to collect everything about that one request. The id is shortened here.' },
        ] },
        { t: 'p', text: 'To get that second line, the code that catches errors must log the same `requestId`. Store it on the request (`req.id = requestId`) so every later log call can include it.' },
        { t: 'h', text: 'Health checks' },
        { t: 'p', text: 'A process can be running and still be useless, for instance frozen or cut off from its database. A **health check** asks the app a question on a schedule.' },
        { t: 'table', title: 'Two different questions', head: ['Check', 'Question', 'If it fails'], rows: [
          ['**Liveness**', 'Is the process stuck?', 'Restart it'],
          ['**Readiness**', 'Can it serve requests right now?', 'Stop sending it traffic, but do not restart'],
        ] },
        { t: 'code', lang: 'js', title: 'Two endpoints', code: `app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.get('/ready', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ready' });
  } catch {
    res.status(503).json({ status: 'not ready' });
  }
});`,
          notes: [
            { line: 1, text: 'Liveness: answer without touching anything else.' },
            { line: 5, text: 'The cheapest possible database question.' },
            { line: 8, text: '503 means "service unavailable".' },
          ] },
        { t: 'code', lang: 'dockerfile', title: 'Tell Docker how to check', code: `HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \\
  CMD wget -qO- http://127.0.0.1:3000/health || exit 1`,
          notes: [
            { line: 1, text: 'Check every 30 seconds; after 3 failures the container is marked unhealthy. The start period forgives slow start-up.' },
            { line: 2, text: 'Alpine images include wget but not curl.' },
          ] },
        { t: 'callout', kind: 'remember', title: 'Unhealthy does not mean restarted', text: 'Plain Docker and Compose only **mark** a container unhealthy. A `restart` policy reacts to a process that exits, not to a failed check. Platforms and Kubernetes do act on failed checks.' },
        { t: 'quiz', q: 'The database goes down for a minute. Which check should fail for your API?', options: ['Liveness, so every copy restarts', 'Neither, ever', 'Readiness, so traffic pauses without restarting the app', 'The image build'], answer: 2, why: 'Restarting a healthy app cannot repair the database and may make recovery worse.' },
        { t: 'h', text: 'Monitoring and alerts' },
        { t: 'cards', items: [
          { title: 'Latency', text: 'How long requests take.' },
          { title: 'Traffic', text: 'How many are arriving.' },
          { title: 'Errors', text: 'What share is failing.' },
          { title: 'Saturation', text: 'How full the machine is: CPU, memory, disk.' },
        ] },
        { t: 'p', text: 'Those four are often called the **golden signals**. Start small: an outside **uptime monitor** that visits `/health` every minute and messages you, plus an error tracker such as Sentry. Later, Prometheus (collects metrics) with Grafana (draws charts), or a hosted service.' },
        { t: 'hand', text: 'Alert only on things that need a human now. Fifty noisy messages a day teach everyone to ignore the one that matters.' },
        { t: 'h3', text: 'Percentiles, not averages' },
        { t: 'p', text: 'If 99 requests take 100 ms and one takes 10 seconds, the average is about 200 ms and hides the suffering user. Teams therefore report **percentiles**: `p95` is the time that 95 percent of requests are faster than.' },
        { t: 'table', title: 'A first set of alerts', head: ['Signal', 'Example rule', 'Why a human is needed'], rows: [
          ['Uptime', '`/health` fails 3 times in a row', 'Users cannot reach you'],
          ['Errors', 'More than 2% of requests are 5xx for 5 minutes', 'A release or a dependency broke'],
          ['Latency', 'p95 above 2 s for 10 minutes', 'Something is saturated'],
          ['Disk', 'Above 80% full', 'You still have time to act'],
        ] },
        { t: 'h', text: 'Rollbacks' },
        { t: 'p', text: 'A **rollback** is returning to the last good version. Because every image is tagged with its commit, you do not rebuild anything.' },
        { t: 'diagram', kind: 'flow', title: 'When a release goes wrong', direction: 'col', steps: [
          { label: 'Errors rise after deploy', tone: 'red' },
          { label: 'Roll back first', sub: 'restore service', tone: 'amber' },
          { label: 'Investigate calmly', sub: 'logs from the bad version', tone: 'violet' },
          { label: 'Fix, test, release again', tone: 'green' },
        ] },
        { t: 'code', lang: 'bash', title: 'Roll back a Compose deployment', code: `cd /srv/notes
grep IMAGE_TAG .env
nano .env
docker compose pull api
docker compose up -d --wait api
curl -fsS http://127.0.0.1:3000/health`,
          notes: [
            { line: 2, text: 'See which version is running now.' },
            { line: 3, text: 'Set IMAGE_TAG to the previous good commit SHA.' },
            { line: 5, text: 'Recreate only the api and wait until it is healthy.' },
            { line: 6, text: '-f makes curl fail on an error status, so scripts notice.' },
          ] },
        { t: 'table', title: 'Ways to release with less risk', head: ['Strategy', 'How it works', 'Trade-off'], rows: [
          ['**Recreate**', 'Stop old, start new', 'Simple, short outage'],
          ['**Rolling**', 'Replace copies a few at a time', 'Old and new run together'],
          ['**Blue-green**', 'Run a full second set, then switch traffic', 'Fast to undo, double resources'],
          ['**Canary**', 'Send a small share of users to the new version first', 'Needs good metrics'],
        ] },
        { t: 'callout', kind: 'warn', title: 'Databases do not roll back so easily', text: 'Old code must still work with the new structure. Use **expand, then contract**: first add the new column, release code that uses it, and only in a later release remove the old one. Take a backup before risky changes.' },
        { t: 'h3', text: 'Blue-green in pictures' },
        { t: 'diagram', kind: 'seq', title: 'Switch, then keep the old one ready', actors: ['proxy', 'blue (old)', 'green (new)'], messages: [
          { from: 0, to: 1, text: 'all traffic' },
          { from: 2, to: 2, text: 'start and pass health checks' },
          { from: 0, to: 2, text: 'switch traffic' },
          { from: 0, to: 1, text: 'if errors rise: switch back', dashed: true },
        ] },
        { t: 'table', title: 'Expand, then contract: renaming `name` to `full_name`', head: ['Release', 'Database', 'Code', 'Safe to roll back?'], rows: [
          ['1', 'Add `full_name`', 'Writes both, reads `name`', 'Yes'],
          ['2', 'Copy old rows across', 'Writes both, reads `full_name`', 'Yes'],
          ['3', 'Nothing', 'Writes and reads only `full_name`', 'Yes, to release 2'],
          ['4', 'Drop `name`', 'Unchanged', 'Yes, because release 3 no longer uses it'],
        ] },
        { t: 'h', text: 'Backups and incidents' },
        { t: 'table', title: 'Decide these before you need them', head: ['Question', 'Meaning'], rows: [
          ['How much data may we lose?', 'Called the recovery point objective. It decides how often you back up'],
          ['How long may we be down?', 'Called the recovery time objective. It decides how practised the restore must be'],
          ['Who gets the alert?', 'One named person on duty, not "the team"'],
          ['Where are the steps written?', 'A short runbook: how to check, roll back and restore'],
        ] },
        { t: 'quiz', q: 'Why is renaming a database column in the same release as the code change risky?', options: ['Databases cannot rename columns', 'It makes the image larger', 'It disables health checks', 'Rolling back the code would leave it looking for a column that no longer exists'], answer: 3, why: 'Make structure changes backward compatible so both versions can run.' },
        { t: 'table', title: 'Operational problems', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['`docker compose logs` shows nothing', 'The app writes to a file inside the container', 'Log to standard output'],
          ['Containers restart in a loop after adding a check', 'Liveness depends on the database', 'Move the database test to readiness'],
          ['Healthcheck always unhealthy on Alpine', 'It calls `curl`, which is absent', 'Use `wget` or a Node one-liner'],
          ['Rollback fails to start', 'The old code cannot read the new schema', 'Expand then contract; restore only as a last resort'],
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Add the `HEALTHCHECK` to your image but point it at `/nope` on an app that returns 404 there. After about two minutes `docker ps` should show `(unhealthy)` while the container keeps running. Fix the path, rebuild, and it becomes `(healthy)`. The tiny server from the first lecture answers 200 to every path, so use an Express app or add a 404 branch.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'What is the difference between liveness and readiness?', a: 'Liveness decides whether to restart. Readiness decides whether to send traffic.' },
          { q: 'Production is failing after a release. What do you do first?', a: 'Restore service by rolling back, tell the team, then investigate using logs and metrics from the bad version. Write down what happened without blaming people.' },
          { q: 'Where should a containerised app write logs?', a: 'To standard output and standard error, so the platform can collect, rotate and ship them.' },
        ] },
        { t: 'keypoints', items: [
          'Log structured lines to standard output, without secrets, and rotate them.',
          'Separate liveness from readiness.',
          'Watch latency, traffic, errors and saturation.',
          'Tagged images make rollback quick.',
          'Keep database changes backward compatible.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 13
    {
      id: 'kubernetes-intro', title: 'An introduction to Kubernetes', minutes: 22, part: 'Part 6 · Scale and interview',
      summary: 'What changes when one server is not enough, and the handful of objects that explain most of Kubernetes.',
      blocks: [
        { t: 'h', text: 'The problem it solves' },
        { t: 'p', text: 'Compose runs containers on **one** machine. If that machine dies, everything is gone. With many machines you need something to decide where each container runs, restart the failed ones, spread traffic and roll out new versions. A tool that does this is an **orchestrator**, and **Kubernetes** (often written K8s) is the best known.' },
        { t: 'analogy', title: 'In real life', text: 'A restaurant manager. You do not tell each cook which pan to pick up. You say "there must always be three cooks on the grill". If one goes home sick, the manager finds a replacement without asking you.' },
        { t: 'p', text: 'That is the central idea: you declare the **desired state** ("three copies of this image"), and Kubernetes keeps working to make the actual state match.' },
        { t: 'diagram', kind: 'flow', title: 'The control loop', direction: 'row', steps: [
          { label: 'You declare', sub: '3 copies', tone: 'violet' },
          { label: 'Observe', sub: 'only 2 running', tone: 'amber' },
          { label: 'Act', sub: 'start 1 more', tone: 'green' },
        ], edges: ['', ''], caption: 'The loop never ends: observe, compare, act.' },
        { t: 'hand', text: 'In Kubernetes you rarely say "do this". You say "this is how things should be" and let it argue with reality on your behalf.' },
        { t: 'h', text: 'The cluster' },
        { t: 'diagram', kind: 'tree', title: 'Parts of a cluster', root: { label: 'Cluster', tone: 'violet', children: [
          { label: 'Control plane', sub: 'the brain', tone: 'amber', children: [{ label: 'API server', sub: 'front door' }, { label: 'Scheduler', sub: 'picks a node' }, { label: 'etcd', sub: 'stores the state' }, { label: 'Controllers', sub: 'run the loops' }] },
          { label: 'Worker node', sub: 'a machine', tone: 'green', children: [{ label: 'kubelet', sub: 'local agent' }, { label: 'Pods' }] },
          { label: 'Worker node', tone: 'green', children: [{ label: 'kubelet' }, { label: 'Pods' }] },
        ] } },
        { t: 'table', title: 'The objects to learn first', head: ['Object', 'Plain meaning'], rows: [
          ['**Pod**', 'The smallest unit: one container, or a few that must live together. Temporary'],
          ['**Deployment**', 'Keeps a chosen number of identical pods running and handles updates'],
          ['**Service**', 'A stable name and address in front of changing pods'],
          ['**ConfigMap**', 'Non-secret settings'],
          ['**Secret**', 'Sensitive settings'],
          ['**Namespace**', 'A folder-like way to separate groups of objects'],
          ['**Gateway** / **Ingress**', 'Rules for letting outside web traffic in'],
        ] },
        { t: 'h', text: 'A Deployment and a Service' },
        { t: 'p', text: 'You describe objects in YAML files called **manifests**. A **label** is a small `key: value` tag on an object, and a **selector** picks objects by their labels. That is how the pieces find each other.' },
        { t: 'code', lang: 'yaml', title: 'notes.yaml', code: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: notes-api
spec:
  replicas: 3
  selector:
    matchLabels:
      app: notes-api
  template:
    metadata:
      labels:
        app: notes-api
    spec:
      containers:
        - name: api
          image: ghcr.io/asha/notes-api:4f2c9ab
          ports:
            - containerPort: 3000
          envFrom:
            - secretRef:
                name: notes-secrets
          resources:
            requests: { cpu: 100m, memory: 128Mi }
            limits: { memory: 256Mi }
          readinessProbe:
            httpGet: { path: /ready, port: 3000 }
          livenessProbe:
            httpGet: { path: /health, port: 3000 }
          securityContext:
            runAsNonRoot: true
            runAsUser: 1000
            allowPrivilegeEscalation: false
---
apiVersion: v1
kind: Service
metadata:
  name: notes-api
spec:
  selector:
    app: notes-api
  ports:
    - port: 80
      targetPort: 3000`,
          notes: [
            { line: 6, text: 'Three identical copies, called replicas.' },
            { line: 13, text: 'Pods get this label. It must match the selector above.' },
            { line: 17, text: 'A specific tag; this one is a made-up short commit id. A private registry also needs a login secret listed under imagePullSecrets.' },
            { line: 24, text: 'requests is what the scheduler reserves. 100m is a tenth of one CPU core.' },
            { line: 25, text: 'A container going over its memory limit is killed.' },
            { line: 26, text: 'No traffic until this succeeds.' },
            { line: 28, text: 'Repeated failure restarts the container.' },
            { line: 32, text: 'The node user in official Node images has id 1000. A numeric id lets Kubernetes verify it is not root.' },
            { line: 43, text: 'Other pods call http://notes-api and reach one of the three.' },
          ] },
        { t: 'diagram', kind: 'graph', title: 'A Service spreads traffic over pods', nodes: [
          { id: 's', label: 'Service notes-api', x: 15, y: 50, tone: 'violet' },
          { id: 'a', label: 'pod 1', x: 75, y: 12, tone: 'green' },
          { id: 'b', label: 'pod 2', x: 75, y: 50, tone: 'green' },
          { id: 'c', label: 'pod 3', x: 75, y: 88, tone: 'green' },
        ], edges: [
          { from: 's', to: 'a', directed: true },
          { from: 's', to: 'b', directed: true },
          { from: 's', to: 'c', directed: true },
        ] },
        { t: 'hand', text: 'Pods come and go and their addresses change with them. Never write a pod IP into anything. Talk to the Service.' },
        { t: 'quiz', q: 'Why do you need a Service when you already have a Deployment?', options: ['It gives a stable address and spreads traffic across pods that get replaced', 'It builds the image', 'It stores database files', 'It encrypts Secrets'], answer: 0, why: 'The Deployment keeps pods running; the Service lets others find them.' },
        { t: 'h3', text: 'What happens after kubectl apply' },
        { t: 'diagram', kind: 'seq', title: 'From file to running pods', actors: ['kubectl', 'API server', 'controllers', 'scheduler', 'kubelet'], messages: [
          { from: 0, to: 1, text: 'apply notes.yaml' },
          { from: 1, to: 1, text: 'check and store in etcd' },
          { from: 2, to: 1, text: 'want 3 pods, see 0: create 3' },
          { from: 3, to: 1, text: 'assign each pod to a node' },
          { from: 4, to: 1, text: 'which pods are mine?' },
          { from: 4, to: 4, text: 'pull image, start containers' },
          { from: 4, to: 1, text: 'running, probes passing', dashed: true },
        ] },
        { t: 'p', text: 'Every part talks to the API server and not to each other. Each one watches for objects it cares about and does its own small job. That is why a crashed pod is replaced with nobody issuing a command.' },
        { t: 'table', title: 'How the labels connect', head: ['Object', 'Field', 'Value', 'Finds'], rows: [
          ['Deployment', '`selector.matchLabels`', '`app: notes-api`', 'The pods it manages'],
          ['Pod template', '`metadata.labels`', '`app: notes-api`', 'Puts the tag on each pod'],
          ['Service', '`selector`', '`app: notes-api`', 'The pods that receive traffic'],
        ] },
        { t: 'h', text: 'Trying it with kubectl' },
        { t: 'p', text: '`kubectl` is the command-line tool that talks to a cluster. For practice on your laptop, use **kind**, **minikube** or the Kubernetes option in Docker Desktop. For real use, most teams rent a managed cluster (GKE, EKS, AKS).' },
        { t: 'code', lang: 'bash', title: 'Everyday kubectl', code: `kubectl create secret generic notes-secrets --from-env-file=prod.env
kubectl apply -f notes.yaml
kubectl get pods
kubectl describe pod <pod-name>
kubectl logs -f deployment/notes-api
kubectl port-forward service/notes-api 8080:80
kubectl set image deployment/notes-api api=ghcr.io/asha/notes-api:9b1d7e2
kubectl rollout status deployment/notes-api
kubectl rollout undo deployment/notes-api`,
          notes: [
            { line: 1, text: 'Create the Secret the manifest refers to, from a local file you never commit.' },
            { line: 2, text: 'Make the cluster match the file.' },
            { line: 4, text: 'Replace <pod-name> with a real one. The Events section at the bottom usually explains problems.' },
            { line: 6, text: 'Reach the service from your laptop on port 8080.' },
            { line: 7, text: 'Start a rolling update to a new image.' },
            { line: 9, text: 'Go back to the previous version. Also update your file, or the next apply brings the new one back.' },
          ] },
        { t: 'callout', kind: 'warn', title: 'A Secret is not encrypted by magic', text: 'Values in a Secret are only **base64** encoded, a reversible way of writing bytes as text. Restrict who can read Secrets, turn on encryption at rest, or use an external secret manager.' },
        { t: 'table', title: 'Pod states you will see', head: ['Status', 'Usually means', 'Look at'], rows: [
          ['`Pending`', 'No node has room, or storage is missing', '`describe` events'],
          ['`ImagePullBackOff`', 'Wrong image name, tag or registry login', '`describe` events'],
          ['`CrashLoopBackOff`', 'The app starts and exits again and again', '`kubectl logs --previous`'],
          ['`OOMKilled`', 'Used more memory than its limit', 'Limits and memory use'],
          ['`Running` but not ready', 'Readiness probe is failing', 'The probe path and app logs'],
        ] },
        { t: 'h3', text: 'Scaling' },
        { t: 'p', text: '`kubectl scale deployment/notes-api --replicas=5` changes the number of copies by hand. A **HorizontalPodAutoscaler** can do it for you, adding pods when a measure such as CPU use rises. More copies only help if the app keeps its data in a database or other shared store, not in its own memory.' },
        { t: 'h3', text: 'Walkthrough: a rolling update with 3 replicas' },
        { t: 'p', text: 'By default a Deployment may run a little above and below the wanted number during an update (25 percent each, rounded up for extra pods and down for missing ones). With 3 replicas that means one extra pod and none missing.' },
        { t: 'table', title: 'Old and new pods during the update', head: ['Step', 'Old running', 'New', 'Ready pods serving'], rows: [
          ['Start', '3', '0', '3'],
          ['Create one new pod', '3', '1 starting', '3'],
          ['It passes readiness', '3', '1 ready', '4'],
          ['Remove an old one', '2', '1 ready, 1 starting', '3'],
          ['Repeat twice', '0', '3 ready', '3'],
        ] },
        { t: 'p', text: 'If the new image is broken, the first new pod never becomes ready, so the old three keep serving and the rollout stalls instead of taking the site down. That protection depends entirely on having a readiness probe.' },
        { t: 'code', lang: 'bash', title: 'What a stuck rollout looks like', code: 'kubectl get pods', output: `NAME                         READY   STATUS             RESTARTS   AGE
notes-api-6c9d8f7b5-4kq2m    1/1     Running            0          2d
notes-api-6c9d8f7b5-8htzn    1/1     Running            0          2d
notes-api-6c9d8f7b5-w9v6p    1/1     Running            0          2d
notes-api-75f4b8c9d-xk7rl    0/1     CrashLoopBackOff   4          3m` },
        { t: 'h', text: 'Letting visitors in' },
        { t: 'p', text: 'For outside web traffic, the older object is **Ingress**. It still works but is no longer gaining features, and the Kubernetes project recommends the newer **Gateway API** instead. Also note that the once very popular `ingress-nginx` controller was retired in March 2026, so avoid tutorials that install it.' },
        { t: 'h', text: 'Do you need it?' },
        { t: 'compare', left: { title: 'Probably not yet', tone: 'neutral', items: ['One or a few services', 'A small team', 'A managed platform already copes', 'Nobody has time to operate a cluster'] }, right: { title: 'It starts to pay off', tone: 'good', items: ['Many services and teams', 'Several machines and high availability needs', 'Frequent releases that must not interrupt', 'People who can own the platform'] } },
        { t: 'hand', text: 'Knowing when NOT to use Kubernetes is a very good interview answer. It sounds like someone who has paid a cloud bill.' },
        { t: 'quiz', q: 'A pod shows CrashLoopBackOff. What is the most useful next step?', options: ['Delete the cluster', 'Read the logs of the previous, crashed container', 'Increase the replicas', 'Change the Service port'], answer: 1, why: '`kubectl logs --previous` shows what the app printed before it exited.' },
        { t: 'table', title: 'Manifest mistakes: symptom, cause, fix', head: ['Symptom', 'Cause', 'Fix'], rows: [
          ['`selector does not match template labels`', 'The two label sets differ', 'Make them identical'],
          ['Service gives no answer', 'Its selector matches no pods, or `targetPort` is wrong', '`kubectl get endpointslices` shows the addresses behind it'],
          ['`CreateContainerConfigError`', 'The Secret or ConfigMap does not exist', 'Create it in the same namespace'],
          ['Pods are killed under load', 'Memory limit too low', 'Measure real use and raise it'],
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'With kind, minikube or Docker Desktop, run `kubectl create deployment web --image=nginx:alpine --replicas=3`, then delete one pod with `kubectl delete pod NAME` and run `kubectl get pods` at once. A correct result shows three pods again within seconds, one with a new name and a young age. Clean up with `kubectl delete deployment web`.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'What is a pod?', a: 'The smallest deployable unit: one or more containers sharing a network address and optionally storage, scheduled together on one node.' },
          { q: 'What happens if a node fails?', a: 'The control plane notices it is unreachable, and the Deployment controller creates replacement pods that the scheduler places on healthy nodes, provided there is spare capacity.' },
          { q: 'Docker Compose or Kubernetes?', a: 'Compose is excellent for development and single-host deployments. Kubernetes coordinates many hosts with self-healing, rolling updates and scaling, at the price of much more complexity.' },
        ] },
        { t: 'keypoints', items: [
          'Kubernetes keeps the actual state matching your declared state.',
          'Deployment runs pods; Service gives them a stable address.',
          'Probes, resource requests and limits matter from the start.',
          '`get`, `describe`, `logs` and `rollout undo` cover most needs.',
          'Use it when the problem is big enough to justify it.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 14
    {
      id: 'interview-troubleshooting', title: 'Interview and troubleshooting', minutes: 22, part: 'Part 6 · Scale and interview',
      summary: 'A calm method for broken deployments, the errors you will actually meet, and the questions interviewers like.',
      blocks: [
        { t: 'h', text: 'A method beats guessing' },
        { t: 'p', text: 'When something is down, it is tempting to restart things at random. Instead, follow the request from the outside in, and find the **first** step that fails.' },
        { t: 'diagram', kind: 'flow', title: 'Walk the path of the request', direction: 'col', steps: [
          { label: '1. DNS', sub: 'does the name point to the right IP?', tone: 'violet' },
          { label: '2. Network', sub: 'are ports 80 and 443 open?', tone: 'violet' },
          { label: '3. Proxy', sub: 'running, configured, certificate valid?', tone: 'amber' },
          { label: '4. Container', sub: 'up, healthy, listening?', tone: 'amber' },
          { label: '5. App', sub: 'what do the logs say?', tone: 'green' },
          { label: '6. Database and others', sub: 'reachable, credentials right?', tone: 'green' },
        ] },
        { t: 'code', lang: 'bash', title: 'One check per layer', code: `dig +short notes.example.com
curl -vI https://notes.example.com
sudo systemctl status caddy
sudo journalctl -u caddy --since "10 min ago"
docker compose ps
docker compose logs --tail 100 api
curl -i http://127.0.0.1:3000/health
docker compose exec db pg_isready -U notes
df -h && free -h`,
          notes: [
            { line: 1, text: 'Step 1: is the address what you expect?' },
            { line: 2, text: '-v shows the connection and certificate details, -I asks for headers only.' },
            { line: 4, text: 'What the proxy complained about recently.' },
            { line: 7, text: 'Skip the proxy and ask the app directly. This splits the problem in half.' },
            { line: 8, text: 'Is the database accepting connections?' },
            { line: 9, text: 'A full disk or no free memory causes strange failures everywhere.' },
          ] },
        { t: 'hand', text: 'Ask "what changed?" before anything else. A deploy, an edited setting, an expired certificate. Systems rarely break out of pure boredom.' },
        { t: 'analogy', title: 'Tracing a leak', text: 'You do not replace every pipe in the house. You start at the meter and follow the water until you reach the first dry spot. The fault is between the last wet point and that one.' },
        { t: 'table', title: 'What each check proves when it passes', head: ['Check', 'Passing proves', 'So skip'], rows: [
          ['`dig` shows your IP', 'The name is right', 'DNS'],
          ['`curl` gets any HTTP status', 'Network, port and certificate work', 'Firewall'],
          ['Local `/health` is 200', 'The app runs and listens', 'Container and `CMD`'],
          ['`pg_isready` accepts', 'The database is up', 'Database process (not the password)'],
        ] },
        { t: 'h', text: 'Exit codes' },
        { t: 'p', text: 'When a program ends it leaves a number, the **exit code**. Zero means success. Find it with `docker ps -a`, or `docker inspect` for the details.' },
        { t: 'table', title: 'Container exit codes', head: ['Code', 'Meaning', 'Typical cause'], rows: [
          ['`0`', 'Finished normally', 'The command had nothing left to do'],
          ['`1`', 'The app failed', 'An unhandled error, a missing setting'],
          ['`125`', '`docker run` itself failed', 'A bad option'],
          ['`126`', 'Command cannot be run', 'Missing execute permission'],
          ['`127`', 'Command not found', 'Typo, or a program missing from the image'],
          ['`137`', 'Killed (SIGKILL)', 'Out of memory, or it ignored `docker stop`'],
          ['`143`', 'Ended by SIGTERM', 'A normal stop, if the app does not turn it into `0`'],
        ] },
        { t: 'p', text: 'Code 137 does not prove a memory problem by itself. `docker inspect --format "{{.State.OOMKilled}}" notes` tells you whether the kernel killed it for running out of memory.' },
        { t: 'quiz', q: 'A container exits with code 127. What does that usually point to?', options: ['The app ran out of memory', 'The port is taken', 'The command to run was not found in the image', 'A successful run'], answer: 2, why: '127 is the shell convention for "command not found".' },
        { t: 'h', text: 'Symptoms and cures' },
        { t: 'table', title: 'Building and running', head: ['You see', 'Likely cause', 'Try'], rows: [
          ['`port is already allocated`', 'Another container or program holds the host port', '`docker ps`, `sudo ss -tlnp`, or use another port'],
          ['Container exits at once', 'Main process ended or crashed', '`docker logs`, check `CMD`'],
          ['`COPY` fails: file not found', 'File is outside the build context or listed in `.dockerignore`', 'Check both'],
          ['`exec format error`', 'Image built for another processor, or a script lacks its first `#!` line', 'Build with `--platform`'],
          ['`permission denied` writing a file', 'Non-root user does not own that folder', '`chown` in the Dockerfile before `USER`'],
          ['`no space left on device`', 'Old images, build cache or logs', '`docker system df`, then prune carefully'],
          ['Code change has no effect', 'Old image still running', '`docker compose up -d --build`'],
        ] },
        { t: 'table', title: 'In production', head: ['You see', 'It means', 'Check'], rows: [
          ['`502 Bad Gateway`', 'The proxy got no valid answer from the app', 'Is the app up, on the port the proxy expects?'],
          ['`503 Service Unavailable`', 'No healthy backend, or overload', 'Health checks and capacity'],
          ['`504 Gateway Timeout`', 'The app took too long', 'Slow queries, stuck outside calls'],
          ['`500`', 'The app raised an error', 'App logs'],
          ['`ECONNREFUSED` to database', 'Wrong host or port, or database down', 'Use the service name, not `localhost`'],
          ['`password authentication failed`', 'Wrong credentials, or the password variable changed after the volume was first created', 'Change it inside the database; the variable applies only to an empty volume'],
          ['Browser certificate warning', 'Expired or wrong-name certificate', 'Renewal logs, DNS'],
        ] },
        { t: 'hand', text: 'The password one bites everybody once. You edit .env, restart, and the database shrugs. It read that variable only on its very first day.' },
        { t: 'quiz', q: 'Your site returns 502 Bad Gateway. The proxy is running. What should you check next?', options: ['The domain registrar invoice', 'The CSS files', 'Your Git history only', 'Whether the app is running and listening where the proxy forwards'], answer: 3, why: '502 means the proxy could not get a good response from the backend.' },
        { t: 'h3', text: 'A second case: slow, not down' },
        { t: 'diagram', kind: 'flow', title: 'Pages take 8 seconds', caption: 'An index is a lookup structure that spares the database from reading every row.', steps: [
          { label: 'measure', sub: 'curl -w time_total', tone: 'violet' },
          { label: 'split', sub: 'local /health fast, /orders slow', tone: 'cyan' },
          { label: 'look', sub: 'logs show ms: 7900 on /orders', tone: 'amber' },
          { label: 'database', sub: 'a query scans every row', tone: 'green' },
          { label: 'fix and verify', sub: 'add an index, measure again', tone: 'pink' },
        ] },
        { t: 'code', lang: 'bash', title: 'Time a request from the server itself', code: `curl -s -o /dev/null -w "status %{http_code} in %{time_total}s\\n" http://127.0.0.1:3000/health
curl -s -o /dev/null -w "status %{http_code} in %{time_total}s\\n" http://127.0.0.1:3000/orders`, output: `status 200 in 0.003s
status 200 in 7.912s` },
        { t: 'h', text: 'Walk through a real case' },
        { t: 'steps', items: [
          { title: 'Report', text: '"The site shows 502 since the last release."' },
          { title: 'Narrow it', text: 'DNS is right and the proxy runs. `curl http://127.0.0.1:3000/health` fails.' },
          { title: 'Look', text: '`docker compose ps` shows the api restarting. Its logs say `Missing settings: SESSION_SECRET`.' },
          { title: 'Restore', text: 'The new release needs a setting nobody added. Add it, or roll back to the previous tag.' },
          { title: 'Prevent', text: 'Add the name to `.env.example` and the release checklist, and make the pipeline wait for healthy services so a failure turns the build red.' },
        ] },
        { t: 'diagram', kind: 'layers', title: 'The whole topic on one page', layers: [
          { label: 'Domain and DNS', sub: 'name to address', tone: 'violet' },
          { label: 'Reverse proxy with HTTPS', tone: 'violet' },
          { label: 'Containers from tagged images', sub: 'Compose, a platform or Kubernetes', tone: 'green' },
          { label: 'Database with a volume and backups', tone: 'amber' },
          { label: 'CI/CD, logs, health checks, rollbacks', sub: 'around everything', tone: 'gray' },
        ] },
        { t: 'h3', text: 'Model answer: deploy a web app with a database' },
        { t: 'steps', items: [
          { title: 'Package', text: 'A multi-stage Dockerfile, running as a normal user, settings from the environment.' },
          { title: 'Describe', text: 'A compose file or platform settings: the app, a database with a volume, health checks.' },
          { title: 'Expose', text: 'A domain with an A record, a reverse proxy with HTTPS, only ports 80, 443 and SSH open.' },
          { title: 'Automate', text: 'CI that tests, builds one image tagged with the commit, and deploys it.' },
          { title: 'Operate', text: 'Logs, an uptime check, backups you have restored, and a rollback by tag.' },
        ] },
        { t: 'table', title: 'Short answers worth rehearsing', head: ['Question', 'Core of the answer'], rows: [
          ['Why can two containers both listen on 3000?', 'Each has its own network namespace; only published host ports must differ'],
          ['Horizontal or vertical scaling?', 'More copies, or a bigger machine. Copies need state kept outside the app'],
          ['Zero downtime release?', 'Start new, wait for readiness, move traffic, then stop old'],
          ['Image or container?', 'A read-only template, and a running instance of it'],
        ] },
        { t: 'h', text: 'Interview practice' },
        { t: 'callout', kind: 'interview', title: 'How to answer', text: 'Give a one-sentence definition, then explain why it matters, then mention something you did yourself. "I cut my build time by copying the package files first" beats a memorised paragraph.' },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Break your own compose stack on purpose in three ways: a wrong password in the API settings, a typo in `CMD`, and a published port already in use. For each, write one line: what you saw, which command showed the cause, and the fix. A correct set names `password authentication failed` from the logs, exit code 127 or `Cannot find module`, and `port is already allocated`.' },
        { t: 'qa', title: 'Interview questions', items: [
          { q: 'Explain how you would deploy a web app with a database from scratch.', a: 'Write a multi-stage Dockerfile and a Compose file for local use. In CI run tests, build an image tagged with the commit and push it. Run it on a platform or a hardened server behind a reverse proxy with HTTPS, with secrets kept outside the image, a managed or backed-up database, health checks, logs and a rollback plan.' },
          { q: 'A container keeps restarting. How do you debug it?', a: 'Check `docker ps -a` and the exit code, read `docker logs`, inspect the state for an out-of-memory kill, and run the image with a shell (`docker run --rm -it --entrypoint sh image`) to look at files and settings.' },
          { q: 'Why can two containers both listen on port 3000?', a: 'Each has its own network namespace. They clash only if both are published to the same host port.' },
          { q: 'What is the difference between horizontal and vertical scaling?', a: 'Vertical means a bigger machine. Horizontal means more copies behind a load balancer (which shares requests among them). Horizontal scaling needs the app to keep no important state in its own memory or disk.' },
          { q: 'How do you release without downtime?', a: 'Run at least two copies or a second set, start the new version, wait for readiness, move traffic, let the old one finish its requests after SIGTERM, and keep database changes backward compatible.' },
          { q: 'What makes an image production ready?', a: 'A pinned small base, multi-stage build, non-root user, no secrets, a `.dockerignore`, exec-form start command, signal handling and regular rebuilds with scanning.' },
        ] },
        { t: 'table', title: 'A project that proves the skills', head: ['Do this', 'It shows'], rows: [
          ['Containerise your own app', 'Dockerfile and caching'],
          ['Add a Compose file with a database', 'Networks, volumes, configuration'],
          ['Add a GitHub Actions workflow', 'CI/CD'],
          ['Put it online with a domain and HTTPS', 'Deployment and DNS'],
          ['Break it on purpose, then roll back and write it up', 'Operations thinking'],
        ] },
        { t: 'hand', text: 'The last row is the one that gets people hired. Anyone can say it deployed. Few can calmly explain what they did when it did not.' },
        { t: 'keypoints', items: [
          'Debug from the outside in and find the first failing layer.',
          'Exit codes and logs tell you why a container died.',
          '502 points between the proxy and the app.',
          'Restore service first, understand second, prevent third.',
          'Build one real project end to end and be ready to talk about it.',
        ] },
      ],
    },
  ],
};
