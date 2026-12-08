// Next.js notes. Written for Next.js 16 (App Router, Cache Components).

// Builds a code block. Each note is [text found on the target line, note].
function code(lang, title, source, notes = [], output) {
  const lines = source.split('\n');
  const block = {
    t: 'code',
    lang,
    title,
    code: source,
    notes: notes.map(([needle, text]) => {
      const index = lines.findIndex((line) => line.includes(needle));
      if (index === -1) throw new Error(`Note target not found: ${needle}`);
      return { line: index + 1, text };
    }),
  };
  if (output) block.output = output;
  return block;
}

const gettingStarted = {
  id: 'getting-started',
  title: 'Why Next.js and Your First Project',
  minutes: 15,
  part: 'Part 1 · Foundations',
  summary: 'What plain React leaves out, what Next.js adds, and how a project is laid out.',
  blocks: [
    { t: 'p', text: 'You already know React: you write components, hold state, and React updates the screen. But React is only a **UI library**. It does not decide how your URLs work, where your data comes from, or how the first page reaches the browser. On a real product you have to answer all of those.' },
    { t: 'p', text: '**Next.js** is a **framework** built on top of React. A framework is a library plus a set of decisions: where files go, how they are built, and how they run. You still write React components. Next.js handles the plumbing around them.' },
    { t: 'analogy', title: 'Engine vs car', text: 'React is a very good engine. Next.js is the car built around it, with the steering, brakes and doors already fitted. You can build your own car around an engine, but most teams would rather start driving.' },

    { t: 'h', text: 'The problem with a browser-only React app' },
    { t: 'p', text: 'A typical React app made with Vite uses **client-side rendering** (CSR). *Rendering* means turning your components into HTML or DOM elements. *Client* means the browser. So in CSR, the server sends an almost empty HTML file and the browser does all the work.' },
    { t: 'diagram', kind: 'seq', title: 'First visit to a client-rendered React app', actors: ['Browser', 'Web host', 'API'], messages: [
      { from: 0, to: 1, text: 'GET /products' },
      { from: 1, to: 0, text: 'Empty <div id="root">', dashed: true },
      { from: 0, to: 1, text: 'GET app.js (large)' },
      { from: 1, to: 0, text: 'JavaScript', dashed: true },
      { from: 0, to: 2, text: 'GET product data' },
      { from: 2, to: 0, text: 'JSON, now draw page', dashed: true },
    ], caption: 'The user sees nothing useful until the last arrow.' },
    { t: 'p', text: 'That causes two real problems. Users on slow phones stare at a blank screen or a spinner. And some search engines and link previewers read only the HTML they receive first, which is empty. Getting found by search engines is called **SEO** (search engine optimisation).' },
    { t: 'p', text: 'Next.js flips the order. It runs your components on the **server** first and sends real HTML. The browser can paint it immediately. Then JavaScript arrives and attaches event handlers to that HTML. This step is called **hydration**.' },
    { t: 'diagram', kind: 'flow', title: 'First visit with Next.js', direction: 'col', steps: [
      { label: 'Server renders', sub: 'components become HTML', tone: 'violet' },
      { label: 'Browser paints', sub: 'user can read the page', tone: 'cyan' },
      { label: 'JavaScript loads', sub: 'only what is interactive', tone: 'amber' },
      { label: 'Hydration', sub: 'buttons start working', tone: 'green' },
    ] },
    { t: 'hand', text: '**Hydration** in plain words: the server sends a finished-looking page, like a printed picture of your app. Then the JavaScript arrives and "wires up" that picture so buttons respond. You can see the page before you can use every button on it.' },

    { t: 'h', text: 'What you get on top of React' },
    { t: 'table', title: 'Plain React vs Next.js', head: ['Need', 'React + Vite', 'Next.js'], rows: [
      ['Pages and URLs', 'Add React Router', 'Folders become URLs'],
      ['First HTML', 'Empty by default', 'Rendered on the server'],
      ['Backend code', 'Separate project', 'Same project'],
      ['Images and fonts', 'Optimise yourself', 'Built-in components'],
      ['SEO tags', 'Extra setup', 'Built-in metadata API'],
      ['Code splitting', 'Mostly manual', 'Automatic per page'],
    ] },
    { t: 'p', text: '**Code splitting** means cutting your JavaScript into smaller files, so a visitor downloads only the code for the page they opened.' },
    { t: 'callout', kind: 'info', title: 'When plain React is enough', text: 'An internal admin tool behind a login, with no SEO needs and an existing backend, works perfectly well with Vite and React. Pick Next.js when first-load speed, search visibility or a single full-stack codebase matter. Saying this in an interview shows judgement.' },

    { t: 'h', text: 'Versions and the two routers' },
    { t: 'p', text: 'These notes use **Next.js 16**, the current major version (16.5 at the time of writing). A **router** is the part of a framework that decides which code runs for which URL. Next.js has two of them.' },
    { t: 'table', head: ['Router', 'Folder', 'Status'], rows: [
      ['**App Router**', '`app/`', 'The default. Learn this one.'],
      ['**Pages Router**', '`pages/`', 'Older. Still supported, seen in old code.'],
    ] },
    { t: 'callout', kind: 'warn', title: 'Old tutorials are everywhere', text: 'If a tutorial uses `getServerSideProps`, `getStaticProps` or `_app.js`, it is teaching the Pages Router. If it uses a file called `middleware.js` or reads `params` without `await`, it predates Next.js 16. Check the version before you copy.' },

    { t: 'h', text: 'Create your first project' },
    { t: 'p', text: 'You need **Node.js 20.9 or newer**. Node.js is the program that runs JavaScript outside the browser. Install the current LTS (long-term support) release from nodejs.org, then check it with `node -v`.' },
    code('bash', 'Terminal', `node -v
npx create-next-app@latest devblog --js
cd devblog
npm run dev`, [
      ['node -v', 'Must print v20.9.0 or higher.'],
      ['create-next-app', '`npx` downloads and runs a tool once. `--js` picks JavaScript.'],
      ['npm run dev', 'Starts the development server on http://localhost:3000.'],
    ]),
    { t: 'p', text: 'The tool asks a few questions. The recommended defaults include ESLint (finds mistakes in code), Tailwind CSS (utility classes for styling) and **Cache Components** (the current caching model, covered in lectures 4 and 5). TypeScript is also a default in the tool. We use plain JavaScript here, so you only need what you already know.' },
    { t: 'callout', kind: 'tip', text: 'Keep Cache Components **on**. Every example in these notes assumes it. If you choose to customise the settings, answer yes to it and no to the `src/` directory so your paths match ours.' },

    { t: 'h', text: 'The file structure' },
    { t: 'diagram', kind: 'tree', title: 'A fresh project (simplified)', root: { label: 'devblog/', children: [
      { label: 'app/', sub: 'your routes', tone: 'violet', children: [
        { label: 'layout.js', sub: 'shared shell' },
        { label: 'page.js', sub: 'the / page' },
      ] },
      { label: 'public/', sub: 'static files', tone: 'cyan' },
      { label: 'next.config.mjs', sub: 'settings', tone: 'amber' },
      { label: 'package.json', sub: 'scripts, deps', tone: 'gray' },
    ] } },
    { t: 'table', title: 'What each part is for', head: ['Path', 'Purpose'], rows: [
      ['`app/`', 'Pages, layouts and API endpoints'],
      ['`public/`', 'Files served as they are: `public/logo.png` is `/logo.png`'],
      ['`next.config.mjs`', 'Project settings'],
      ['`jsconfig.json`', 'Sets up `@/` so `@/lib/posts` means "from the project root"'],
      ['`.next/`', 'Generated build output. Never edit or commit it'],
      ['`node_modules/`', 'Installed packages. Never commit it'],
    ] },
    { t: 'p', text: 'You will usually add `components/` for reusable UI and `lib/` for data and helper code. These names are conventions, not rules.' },
    code('js', 'next.config.mjs', `const nextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;`, [
      ['cacheComponents', 'Turns on the current caching and rendering model.'],
      ['partialPrefetching', 'Lets links load the reusable part of the next page early.'],
    ]),

    { t: 'h', text: 'Your first page and layout' },
    { t: 'p', text: 'Two special file names matter on day one. `page.js` is the content of one URL. `layout.js` wraps pages with shared UI. The layout at `app/layout.js` is the **root layout**. It is required, and it must render the `<html>` and `<body>` tags.' },
    { t: 'hand', text: '`page.js` is the painting, `layout.js` is the frame around it. Move between pages and the frame stays on the wall while only the painting is swapped. Whatever sits in the layout, such as a header, is written once.' },
    code('jsx', 'app/layout.js', `import './globals.css';

export const metadata = {
  title: 'DevBlog',
  description: 'Notes from a learning developer',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header>DevBlog</header>
        {children}
      </body>
    </html>
  );
}`, [
      ['globals.css', 'CSS for the whole app, imported once here.'],
      ['export const metadata', 'Next.js turns this into the <title> and description tags.'],
      ['{children}', 'The current page is placed here.'],
    ]),
    code('jsx', 'app/page.js', `export default function HomePage() {
  console.log('Rendering the home page');

  return (
    <main>
      <h1>Welcome to DevBlog</h1>
    </main>
  );
}`, [
      ['export default function', 'A page must be the default export. The function name is up to you.'],
      ['console.log', 'Look in your terminal, not only in the browser console.'],
    ]),
    { t: 'p', text: 'That `console.log` is your first big clue. It prints in the **terminal**, because this component runs on the server. In the App Router every page and layout is a **Server Component** unless you say otherwise. Lecture 3 explains this fully.' },
    { t: 'hand', text: 'Nine times out of ten, "my console.log is not showing" just means you are looking in the wrong window.' },

    { t: 'h', text: 'Add a second page' },
    { t: 'p', text: 'Try the core rule yourself. Create a folder `app/about` and put a `page.js` inside it. Save, then visit `http://localhost:3000/about`. You did not register a route, restart anything or edit a config file.' },
    code('jsx', 'app/about/page.js', `import Author from '@/components/Author';

export default function AboutPage() {
  return (
    <main>
      <h1>About DevBlog</h1>
      <Author name="Asha" />
    </main>
  );
}`, [
      ["'@/components/Author'", '@/ means the project root, so no long ../../ paths.'],
      ['<main>', 'Placed into {children} of the root layout.'],
      ['<Author', 'Ordinary React components and props work as always.'],
    ]),
    code('jsx', 'components/Author.js', `export default function Author({ name }) {
  return <p>Written by {name}</p>;
}`, [['export default', 'A component outside app/ never becomes a URL.']]),
    { t: 'p', text: 'Visit the page and look at **View Source** in your browser. The heading and the author line are right there in the HTML. Do the same on a Vite React app and you would find only an empty `div`. That is the difference you read about at the start, seen with your own eyes.' },
    { t: 'h3', text: 'What is inside package.json' },
    code('json', 'package.json (shortened)', `{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint"
  },
  "dependencies": {
    "next": "16.5.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  }
}`, [
      ['"scripts"', 'npm run dev simply runs the command written here.'],
      ['"next"', 'Your numbers will reflect the day you created the project.'],
      ['"react-dom"', 'The part of React that works with web pages.'],
    ]),

    { t: 'h', text: 'The three commands you will use daily' },
    { t: 'table', head: ['Command', 'What it does', 'When'], rows: [
      ['`npm run dev`', 'Development server with instant updates', 'While coding'],
      ['`npm run build`', 'Creates an optimised production version', 'Before deploying'],
      ['`npm run start`', 'Serves the built version', 'In production, or to test it'],
    ] },
    { t: 'quiz', q: 'You want to check how the app will behave for real users before releasing it. What do you run?', options: ['`npm run build`, then `npm run start`', 'Only `npm run dev`', '`npm install` again', '`node app/page.js`'], answer: 0, why: 'The dev server is tuned for fast editing. build and start run the production version, where prerendering and caching behave as they will live.' },
    { t: 'p', text: 'When you save a file in development, only the changed part updates in the browser and component state is usually kept. This is called **Fast Refresh**. The tool that bundles your files is **Turbopack**, the default since Next.js 16. A *bundler* combines your many source files into the files a browser downloads.' },
    { t: 'callout', kind: 'remember', text: '`npm run dev` is deliberately not how production behaves. Pages are rendered again on each request and some errors only appear in `npm run build`. Always build once before you call a feature finished.' },
    { t: 'h', text: 'First-day problems and fixes' },
    { t: 'table', head: ['You see', 'Likely cause', 'Fix'], rows: [
      ['404 on a new page', 'File is not named `page.js`', 'Rename it'],
      ['"default export is not a React Component"', 'Missing `export default`', 'Add it'],
      ['"Port 3000 is in use"', 'Another server is running', 'Stop it, or use the port offered'],
      ['Hooks error in a page', 'Page runs on the server', "Move the stateful part to a `'use client'` file"],
      ['Install fails', 'Old Node.js', 'Upgrade to 20.9 or newer'],
    ] },
    { t: 'p', text: 'When something looks strange in development, read the **error overlay** that appears in the browser and the message in the terminal. Next.js messages usually name the file and suggest a fix. Stopping the server, deleting the `.next` folder and starting again clears stale build output.' },
    { t: 'callout', kind: 'tip', title: 'Docs that match your version', text: 'The `next` package ships its own documentation in `node_modules/next/dist/docs/`, so it always matches the version you installed. The `AGENTS.md` file the setup can create points AI coding assistants there too.' },

    { t: 'quiz', q: 'You add `console.log` inside `app/page.js` (no other changes to the setup). Where do you see it first?', options: ['Only in the browser console', 'In the terminal running the dev server', 'In public/log.txt', 'Nowhere, pages cannot log'], answer: 1, why: 'Pages are Server Components by default, so their code runs on the server. In development, Next.js may also replay server logs in the browser console, marked as coming from the server.' },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Create `app/about/page.js` and add a link to it in the root layout. Correct result: `/about` loads, clicking the link changes the page without a full reload, and the layout around it stays.' },
    { t: 'qa', title: 'Interview warm-up', items: [
      { q: 'What is Next.js, in one or two sentences?', a: 'A React framework that adds file-based routing, server rendering, data caching, backend endpoints and build optimisations. You write React components and it decides how and where they run.' },
      { q: 'What is hydration?', a: 'React attaching event handlers and state to HTML that was already rendered on the server, so the page becomes interactive without drawing it again from scratch.' },
      { q: 'App Router or Pages Router?', a: 'App Router for new work: nested layouts, Server Components, streaming and the current caching model live there. The Pages Router is still supported for existing projects.' },
    ] },
    { t: 'keypoints', items: [
      'React is a UI library. Next.js is the framework around it.',
      'Server rendering sends real HTML first, then hydration makes it interactive.',
      '`app/` holds routes. `page.js` is a URL, `layout.js` is the shared shell.',
      'Pages and layouts run on the server by default.',
      'Use `dev` while coding, and check with `build` and `start` before shipping.',
    ] },
  ],
};

const routing = {
  id: 'routing',
  title: 'Routing, Layouts and Navigation',
  minutes: 20,
  part: 'Part 1 · Foundations',
  summary: 'Folders become URLs, layouts stay put, and special files handle loading and errors.',
  blocks: [
    { t: 'p', text: 'In React Router you write a list of routes in code. In Next.js the **folder structure is the route list**. This is called **file-system routing**. Once the rule clicks, you can read any Next.js project and know its URLs at a glance.' },
    { t: 'h', text: 'Folders are URL segments' },
    { t: 'p', text: 'Each folder inside `app/` is one **segment**, the part of a URL between slashes. A folder becomes a visitable page only when it contains a `page.js` file.' },
    { t: 'table', title: 'File path to URL', head: ['File', 'URL'], rows: [
      ['`app/page.js`', '`/`'],
      ['`app/about/page.js`', '`/about`'],
      ['`app/blog/page.js`', '`/blog`'],
      ['`app/blog/new/page.js`', '`/blog/new`'],
      ['`app/blog/[slug]/page.js`', '`/blog/anything-here`'],
      ['`app/blog/helpers.js`', 'No URL. Only special files are routes'],
    ] },
    { t: 'hand', text: 'Two things are needed for a screen to have a URL: a **folder** (that gives the path) and a `page.js` inside it (that makes it visitable). A folder without a page is only a hallway. You can keep other files in there without them becoming public pages.' },

    { t: 'analogy', title: 'Folders in a filing cabinet', text: 'Each folder in `app` is one step of the address. A `page` file is the sheet you actually read. A `layout` file is the folder cover that stays around every sheet inside it.' },
    { t: 'h', text: 'Layouts and nesting' },
    { t: 'p', text: 'A `layout.js` wraps every page in its folder and in the folders below it. Layouts nest inside each other, so a blog section can have a sidebar while the rest of the site does not.' },
    code('jsx', 'app/blog/layout.js', `import Link from 'next/link';

export default function BlogLayout({ children }) {
  return (
    <section>
      <aside>
        <Link href="/blog">All posts</Link>
        <Link href="/blog/new">Write a post</Link>
      </aside>
      <main>{children}</main>
    </section>
  );
}`, [
      ["from 'next/link'", 'The Next.js link component, explained below.'],
      ['{ children }', 'Either a page or a deeper layout.'],
      ['<aside>', 'Stays on screen while the user moves between blog pages.'],
    ]),
    { t: 'diagram', kind: 'layers', title: 'What renders for /blog/new', layers: [
      { label: 'app/layout.js', sub: 'root: html, body, header', tone: 'violet' },
      { label: 'app/blog/layout.js', sub: 'sidebar', tone: 'cyan' },
      { label: 'app/blog/new/page.js', sub: 'the form', tone: 'green' },
    ], caption: 'Outer to inner. Each one places the next in {children}.' },
    { t: 'p', text: 'The important behaviour: when you move from `/blog` to `/blog/new`, the shared layouts **do not re-render and do not lose state**. Only the page part changes. A search box in a layout keeps its text. If you want a wrapper that is recreated on every navigation (to replay an animation, say), use `template.js` instead of `layout.js`.' },
    { t: 'hand', text: 'Layouts stay, templates restart. That one line answers a surprisingly common interview question.' },

    { t: 'h', text: 'Dynamic routes' },
    { t: 'p', text: 'You cannot create a folder for every blog post. A folder name in square brackets is a **dynamic segment**: it matches any value, and you receive that value in a prop called `params`. A readable URL value like `my-first-post` is called a **slug**.' },
    { t: 'p', text: 'In Next.js 15 and later, `params` is a **Promise** (a value that arrives later, as in the JavaScript topic). So the page is an `async` function and you `await` it. React allows this because the page runs on the server.' },
    code('jsx', 'app/blog/[slug]/page.js', `export default async function PostPage({ params }) {
  const { slug } = await params;

  return <h1>You are reading: {slug}</h1>;
}`, [
      ['async function', 'Server Components may be async. Browser components may not.'],
      ['await params', 'Required. Reading params.slug directly does not work.'],
    ]),
    { t: 'hand', text: '`[slug]` is a blank in the address. One file serves every post: whatever the visitor typed in that spot is handed to your page as `params.slug`. Treat it as user input, because anyone can type anything there, so handle "no such post".' },
    { t: 'p', text: 'Because the value of `slug` is only known when someone visits, Next.js wants something to show while it works. Add a `loading.js` next to the page. Without it (or a `<Suspense>` boundary, below) the build stops with an error about data accessed outside `<Suspense>`.' },
    code('jsx', 'app/blog/[slug]/loading.js', `export default function Loading() {
  return <p>Loading post...</p>;
}`, [['export default', 'Shown instantly while the page above is still working.']]),
    { t: 'table', title: 'Dynamic segment patterns', head: ['Folder', 'Matches', 'params'], rows: [
      ['`blog/[slug]`', '`/blog/hello`', "`{ slug: 'hello' }`"],
      ['`docs/[...path]`', '`/docs/a/b`', "`{ path: ['a','b'] }`"],
      ['`docs/[[...path]]`', '`/docs` and `/docs/a`', '`{}` or an array'],
    ] },
    { t: 'p', text: 'The **query string** (the part after `?`, as in `/search?q=react`) arrives in a second prop, `searchParams`. It is also a Promise.' },
    code('jsx', 'app/search/page.js', `import { Suspense } from 'react';

export default function SearchPage({ searchParams }) {
  return (
    <main>
      <h1>Search</h1>
      <Suspense fallback={<p>Searching...</p>}>
        <Results searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function Results({ searchParams }) {
  const { q = '' } = await searchParams;
  return <p>Results for: {q}</p>;
}`, [
      ['<Suspense', 'Shows the fallback while anything inside is still waiting.'],
      ['searchParams={searchParams}', 'Pass the Promise down without awaiting it here.'],
      ['await searchParams', 'Wait inside the boundary, so the heading shows at once.'],
    ]),
    { t: 'p', text: '`<Suspense>` is the React feature that shows a **fallback** (temporary UI) while its children wait for something. A `loading.js` file is simply Next.js wrapping your page in `<Suspense>` for you.' },

    { t: 'h', text: 'Moving between pages' },
    { t: 'p', text: 'Use `<Link>` for navigation. A plain `<a>` tag reloads the whole page and throws away all state. `<Link>` swaps only the part that changed, and **prefetches** (loads in advance) routes whose links are visible on screen, in production.' },
    { t: 'compare', left: { title: 'Full reload', tone: 'bad', lang: 'jsx', code: `<a href="/blog">Blog</a>` }, right: { title: 'Fast client navigation', tone: 'good', lang: 'jsx', code: `import Link from 'next/link';

<Link href="/blog">Blog</Link>` } },
    { t: 'p', text: 'Sometimes you navigate from code, or need to know the current URL to highlight a menu item. Those tools are React **hooks**, and hooks only work in components that run in the browser. You opt a file into that by writing `\'use client\'` as its first line. Lecture 3 covers what that really means.' },
    code('jsx', 'components/Nav.js', `'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

export default function Nav() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <nav>
      <Link
        href="/blog"
        className={pathname === '/blog' ? 'active' : ''}
      >
        Blog
      </Link>
      <button onClick={() => router.back()}>Back</button>
    </nav>
  );
}`, [
      ["'use client'", 'Needed because we use hooks and onClick.'],
      ["'next/navigation'", 'App Router hooks. Not next/router, which is the old one.'],
      ['usePathname()', 'The current path, for example /blog.'],
      ['router.back()', 'Also available: push, replace, refresh, prefetch.'],
    ]),
    { t: 'table', title: 'Which navigation tool?', head: ['Situation', 'Use'], rows: [
      ['User clicks to go somewhere', '`<Link href>`'],
      ['After a click handler finishes', '`router.push()` in a client component'],
      ['Server code must send the user away', '`redirect()` from `next/navigation`'],
      ['A URL moved for good', '`permanentRedirect()` or `redirects` in config'],
    ] },
    { t: 'callout', kind: 'tip', text: 'If a component calls `useSearchParams()` or `usePathname()` and the build complains about a missing boundary, wrap that component in `<Suspense>`. Their values depend on the URL, which may not be known when the page is built.' },

    { t: 'h', text: 'Loading, error and not-found files' },
    { t: 'p', text: 'Special files let each folder describe its own waiting and failure states.' },
    { t: 'table', head: ['File', 'Shown when'], rows: [
      ['`loading.js`', 'The page below is still waiting'],
      ['`error.js`', 'Something threw an error while rendering'],
      ['`not-found.js`', '`notFound()` was called'],
      ['`global-error.js`', 'The root layout itself failed'],
    ] },
    code('jsx', 'app/blog/error.js', `'use client';

export default function BlogError({ error, retry }) {
  return (
    <div role="alert">
      <h2>Something went wrong.</h2>
      <p>Reference: {error?.digest}</p>
      <button onClick={() => retry()}>Try again</button>
    </div>
  );
}`, [
      ["'use client'", 'Error boundaries must run in the browser.'],
      ['{ error, retry }', 'retry re-fetches and re-renders the failed part.'],
      ['error?.digest', 'In production, server error messages are hidden. This ID matches your server logs.'],
    ]),
    { t: 'p', text: 'An **error boundary** is a wrapper that catches errors from the components inside it, so one broken section does not blank the whole app. `error.js` catches errors from its own folder and below, but not from the `layout.js` beside it. Errors thrown in click handlers are not caught either, so handle those with `try`/`catch`.' },
    code('jsx', 'app/blog/[slug]/page.js', `import { notFound } from 'next/navigation';
import { getPost } from '@/lib/posts';

export default async function PostPage({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) notFound();

  return <h1>{post.title}</h1>;
}`, [
      ['getPost', 'Your own function. Lecture 4 writes it with caching.'],
      ['notFound()', 'Stops rendering and shows the nearest not-found.js.'],
    ]),
    { t: 'p', text: 'A `not-found.js` at the top of `app/` also handles URLs that match no route at all. Note one subtlety: if part of a page has already been sent to the browser before `notFound()` runs, the HTTP status code stays 200, and Next.js adds a tag telling search engines not to index it.' },
    { t: 'diagram', kind: 'layers', title: 'How the special files wrap each other', layers: [
      { label: 'layout.js', sub: 'outermost', tone: 'violet' },
      { label: 'template.js', tone: 'gray' },
      { label: 'error.js', sub: 'error boundary', tone: 'red' },
      { label: 'loading.js', sub: 'Suspense boundary', tone: 'amber' },
      { label: 'not-found.js', tone: 'pink' },
      { label: 'page.js', sub: 'innermost', tone: 'green' },
    ], caption: 'Because layout is outside error.js, error.js cannot catch layout errors.' },

    { t: 'h', text: 'Organising bigger apps' },
    { t: 'table', title: 'Folder name conventions', head: ['Syntax', 'Effect'], rows: [
      ['`(marketing)/`', '**Route group**: groups files, not part of the URL'],
      ['`_components/`', '**Private folder**: never routable'],
      ['`@modal/`', '**Parallel route**: a named slot a layout renders beside the page'],
      ['`(.)photo/`', '**Intercepting route**: show a route as a modal over the current page'],
    ] },
    { t: 'p', text: 'Route groups are the useful ones early on. `app/(marketing)/pricing/page.js` is still `/pricing`, but the group can have its own layout, separate from `app/(app)/dashboard`. The last two rows are advanced; know they exist for things like a photo that opens in a modal but has its own shareable URL. A parallel slot needs a `default.js` file as its fallback.' },
    { t: 'callout', kind: 'info', title: 'Your page state is remembered', text: 'With Cache Components on, Next.js hides a page you leave instead of destroying it (using React `<Activity>`). Go back and your half-typed input is still there. If a dropdown stays open after navigating, this is why: close it in an effect cleanup or on link click.' },
    { t: 'h3', text: 'More than one language' },
    { t: 'p', text: 'Showing the site in several languages is called **internationalisation** (i18n). In the App Router the usual design puts the language in the URL: move your routes under `app/[lang]/`, load that language’s text on the server, and let the proxy (a file you meet in lecture 7) send a visitor from `/about` to `/en/about` or `/hi/about`. Libraries such as `next-intl` handle plurals and date formats.' },
    { t: 'code', lang: 'js', title: 'app/[lang]/page.js', code: `import { notFound } from 'next/navigation';

const text = {
  en: { hello: 'Welcome' },
  fr: { hello: 'Bienvenue' },
};

export default async function Home({ params }) {
  const { lang } = await params;
  if (!(lang in text)) notFound();

  return <h1>{text[lang].hello}</h1>;
}`, notes: [
      { line: 9, text: 'The language is just a dynamic segment' },
      { line: 10, text: 'An unsupported code such as /xx gives a 404' },
    ] },
    { t: 'h', text: 'Putting it together: a blog index' },
    code('jsx', 'app/blog/page.js', `import Link from 'next/link';
import { getPosts } from '@/lib/posts';

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <ul>
      {posts.map((post) => (
        <li key={post.slug}>
          <Link href={\`/blog/\${post.slug}\`}>{post.title}</Link>
        </li>
      ))}
    </ul>
  );
}`, [
      ['getPosts()', 'Returns an array of { slug, title }. Written in lecture 4.'],
      ['key={post.slug}', 'The same key rule as any React list.'],
      ['href={`/blog/', 'Builds the URL that the [slug] folder will match.'],
    ]),
    { t: 'p', text: 'While you are still on early lectures, you can stand in for `lib/posts.js` with a few lines that return a hard-coded array. The routing behaves exactly the same.' },
    code('js', 'lib/posts.js (temporary version)', `const posts = [
  { slug: 'hello-next', title: 'Hello Next' },
  { slug: 'server-components', title: 'Server Components' },
];

export async function getPosts() {
  return posts;
}

export async function getPost(slug) {
  return posts.find((p) => p.slug === slug) ?? null;
}

export async function addPost(post) {
  posts.push(post);
  return post;
}`, [
      ['export async function getPosts', 'Async already, so swapping in a database later changes no callers.'],
      ['?? null', 'null is our signal for "not found".'],
    ]),
    { t: 'h3', text: 'A modal with its own URL' },
    { t: 'diagram', kind: 'tree', title: 'Parallel plus intercepting routes', root: { label: 'app/', children: [
      { label: 'layout.js', sub: 'renders modal' },
      { label: '@modal/', tone: 'amber', children: [
        { label: 'default.js', sub: 'returns null' },
        { label: '(.)photos/[id]', sub: 'modal view' },
      ] },
      { label: 'photos/[id]/', sub: 'full page', tone: 'green' },
    ] }, caption: 'Click a link: the modal shows. Open the URL directly: the full page shows.' },
    { t: 'p', text: 'The root layout receives the slot as a prop with the same name, `{ children, modal }`, and renders both. You will not need this often, but social feeds and shop galleries use it.' },

    { t: 'quiz', q: 'Which file path produces the URL `/pricing`?', options: ['app/(marketing)/pricing/page.js', 'app/pricing.js', 'app/_pricing/page.js', 'app/marketing/pricing/page.js'], answer: 0, why: 'Parentheses create a route group that is left out of the URL. A private folder (underscore) is not routable, and only page.js creates a page.' },
    { t: 'quiz', q: 'A user types in a search box inside `app/blog/layout.js`, then clicks to another blog page. What happens to the text?', options: ['It is cleared', 'It stays, because the layout is not recreated', 'The app reloads', 'It moves into the URL'], answer: 1, why: 'Shared layouts keep their state across navigations between the pages inside them.' },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Build `/blog` and `/blog/[slug]` with a `not-found.js`. Correct result: a known slug shows its post, an unknown slug that calls `notFound()` shows your not-found page, and `loading.js` appears if you add a one second delay to the data function.' },
    { t: 'qa', title: 'Routing questions', items: [
      { q: 'Layout vs template?', a: 'A layout persists across navigations and keeps state. A template gets a new instance on each navigation, so state resets and effects run again.' },
      { q: 'How do you build a dynamic route and read its value?', a: 'Name the folder `[id]`, then `const { id } = await params` inside the page. `params` is a Promise in current versions.' },
      { q: 'Why does error.js need to be a Client Component?', a: 'It is a React error boundary with an interactive recovery button, and error boundaries run in the browser.' },
      { q: 'What does prefetching do?', a: 'In production, Next.js loads parts of a linked route when the link appears on screen, so the click feels instant.' },
    ] },
    { t: 'keypoints', items: [
      'Folders are URL segments. `page.js` makes them visitable.',
      'Layouts nest and keep state. Templates reset.',
      '`[slug]` is dynamic. `await params` and `await searchParams`.',
      '`loading.js`, `error.js` and `not-found.js` handle states per folder.',
      '`<Link>` for clicks, `useRouter` in client code, `redirect()` on the server.',
    ] },
  ],
};

const serverClient = {
  id: 'server-client-components',
  title: 'Server and Client Components',
  minutes: 18,
  part: 'Part 2 · How Next.js Renders',
  summary: 'The most important idea in the App Router: which code runs where, and why.',
  blocks: [
    { t: 'p', text: 'In the React topic you met Server Components as a "big idea". In Next.js they are the daily default. If you understand this one lecture well, most confusing error messages will start to make sense.' },
    { t: 'h', text: 'Two kinds of component' },
    { t: 'p', text: 'A **Server Component** runs only on the server. Its code is never sent to the browser; only its *output* is. A **Client Component** is the React you already know: its code is sent to the browser, so it can use state and respond to clicks.' },
    { t: 'analogy', title: 'Kitchen and table', text: 'A restaurant kitchen (server) has the ingredients, the recipes and the sharp knives. Only the finished dish reaches your table. The salt shaker on your table (client) is there because you need to use it yourself.' },
    { t: 'table', title: 'What each kind can do', head: ['Task', 'Server', 'Client'], rows: [
      ['`async` component with `await`', 'Yes', 'No'],
      ['Read a database or secret keys', 'Yes', 'No'],
      ['`useState`, `useEffect`', 'No', 'Yes'],
      ['`onClick`, `onChange`', 'No', 'Yes'],
      ['`window`, `localStorage`', 'No', 'Yes'],
      ['Adds JavaScript to the download', 'No', 'Yes'],
    ] },
    { t: 'callout', kind: 'remember', title: 'The rule of thumb', text: 'Start with a Server Component. Switch to a Client Component only for the small piece that needs state, an event handler, an effect or a browser API.' },

    { t: 'h', text: 'A Server Component in action' },
    { t: 'p', text: 'There is nothing to write to make one. Every component in `app/` is a Server Component unless something marks it otherwise. It can talk to your data directly, with no `useEffect`, no loading state variable and no API in between.' },
    code('jsx', 'app/users/page.js', `import { db } from '@/lib/db';

export default async function UsersPage() {
  const { rows } = await db.query('SELECT id, name FROM users');

  return (
    <ul>
      {rows.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}`, [
      ["from '@/lib/db'", 'A database connection. Lecture 9 builds this file.'],
      ['await db.query', 'Runs on the server. The query never reaches the browser.'],
      ['rows.map', 'Only the resulting list is sent to the user.'],
    ]),
    { t: 'p', text: 'This page needs a `loading.js` or a `<Suspense>` boundary in a real build, because the data is fetched fresh. Lectures 4 and 5 explain that choice. Focus here on *where* the code runs.' },

    { t: 'h', text: "Opting into the browser with 'use client'" },
    code('jsx', 'components/LikeButton.js', `'use client';

import { useState } from 'react';

export default function LikeButton({ initialLikes }) {
  const [likes, setLikes] = useState(initialLikes);

  return (
    <button onClick={() => setLikes(likes + 1)}>
      {likes} likes
    </button>
  );
}`, [
      ["'use client'", 'A directive: a string at the very top that changes how the file is treated.'],
      ['{ initialLikes }', 'Data can arrive as props from a Server Component.'],
      ['onClick', 'Event handlers require a Client Component.'],
    ]),
    code('jsx', 'app/blog/[slug]/page.js', `import LikeButton from '@/components/LikeButton';
import { getPost } from '@/lib/posts';

export default async function PostPage({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);

  return (
    <article>
      <h1>{post.title}</h1>
      <p>{post.body}</p>
      <LikeButton initialLikes={post.likes} />
    </article>
  );
}`, [
      ['await getPost', 'Server work: fetch the post.'],
      ['<p>{post.body}</p>', 'Plain HTML. No JavaScript shipped for it.'],
      ['<LikeButton', 'The one interactive island on this page.'],
    ]),

    { t: 'h', text: "'use client' marks a boundary" },
    { t: 'p', text: 'The directive does not mean "this one component". It means "**from this file onward, we are in browser code**". Every module the file imports is pulled into the browser bundle too, so you do not repeat the directive in those files.' },
    { t: 'hand', text: 'Think of `\'use client\'` as a doorway. Walk through it and everything **imported** from that file is on the browser side too. You write it once at the doorway, not in every file behind it. What matters is who imports whom, not which folder a file is in.' },
    { t: 'diagram', kind: 'tree', title: 'Where the boundary falls', root: { label: 'PostPage', sub: 'server', tone: 'violet', children: [
      { label: 'Article', sub: 'server', tone: 'violet' },
      { label: 'CommentBox', sub: "'use client'", tone: 'amber', children: [
        { label: 'EmojiPicker', sub: 'client too', tone: 'amber' },
        { label: 'SendButton', sub: 'client too', tone: 'amber' },
      ] },
    ] }, caption: 'Everything imported below the boundary joins the browser bundle.' },
    { t: 'callout', kind: 'mistake', title: 'The most common mistake', text: 'Putting `\'use client\'` at the top of a page or layout because one button needed it. Now the whole subtree ships to the browser and cannot fetch data directly. Move the button into its own file and mark only that file.' },

    { t: 'h', text: 'What actually travels over the network' },
    { t: 'p', text: 'The server renders Server Components into a compact description of the UI called the **RSC payload** (React Server Component payload). It holds the rendered output, placeholders showing where Client Components go, and the props for them.' },
    { t: 'diagram', kind: 'seq', title: 'First visit, then a link click', actors: ['Browser', 'Next server'], messages: [
      { from: 0, to: 1, text: 'GET /blog/hello' },
      { from: 1, to: 0, text: 'HTML + RSC payload', dashed: true },
      { from: 0, to: 1, text: 'GET client JavaScript' },
      { from: 1, to: 0, text: 'Hydrate islands', dashed: true },
      { from: 0, to: 1, text: 'Click link: ask for payload' },
      { from: 1, to: 0, text: 'RSC payload only', dashed: true },
    ], caption: 'Later navigations update the page without a reload.' },
    { t: 'p', text: 'Here is a point that surprises many people: **Client Components are also rendered on the server** for the first HTML. "Client" means "also runs in the browser", not "only runs in the browser". So touching `window` during render breaks.' },
    { t: 'compare', left: { title: 'Crashes on the server', tone: 'bad', lang: 'jsx', code: `'use client';

export default function Theme() {
  const theme =
    localStorage.getItem('theme');
  return <p>{theme}</p>;
}` }, right: { title: 'Read after mount', tone: 'good', lang: 'jsx', code: `'use client';
import { useEffect, useState }
  from 'react';

export default function Theme() {
  const [theme, setTheme] =
    useState('light');
  useEffect(() => {
    setTheme(localStorage
      .getItem('theme') ?? 'light');
  }, []);
  return <p>{theme}</p>;
}` } },
    { t: 'p', text: 'Effects run only in the browser, so the fixed version is safe. The same thinking applies to a **hydration mismatch**: if the server renders one thing and the browser renders another (a random number, the local time, a value from `localStorage`), React reports an error. Make the first browser render match the server, then update in an effect.' },

    { t: 'h', text: 'Passing data across the boundary' },
    { t: 'p', text: 'Props sent from a Server Component to a Client Component travel over the network. They must be **serializable**: able to be turned into data and rebuilt on the other side.' },
    { t: 'table', head: ['Can pass', 'Cannot pass'], rows: [
      ['Strings, numbers, booleans, null', 'Ordinary functions'],
      ['Plain objects and arrays', 'Class instances'],
      ['`Date`, `Map`, `Set`, Promises', 'Database connections'],
      ['JSX elements, Server Functions', 'Symbols created with `Symbol()`'],
    ] },
    { t: 'p', text: 'A **Server Function** is the exception for functions: it stays on the server and the browser gets a reference that calls it. That is lecture 6. Also remember that every prop you pass is visible to the user in the page source.' },
    { t: 'callout', kind: 'warn', title: 'Pass fields, not whole records', text: '`<Profile user={user} />` sends every column, including a password hash if it is on the object. Send `<Profile name={user.name} />` instead.' },

    { t: 'h', text: 'Server content inside a Client Component' },
    { t: 'p', text: 'A client file cannot **import** a Server Component and keep it on the server. But a Server Component can **pass** one in as `children`. The server renders it first, and the client component just places the result.' },
    { t: 'hand', text: 'A client box can have a hole in it. The server fills the hole with already-rendered content and hands both over. The box (client) decides whether to show it, but never needs its code. Passing as `children` is allowed, importing inside the client file is not the same thing.' },
    code('jsx', 'components/Collapsible.js', `'use client';

import { useState } from 'react';

export default function Collapsible({ title, children }) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button onClick={() => setOpen(!open)}>{title}</button>
      {open && children}
    </div>
  );
}`, [
      ['children', 'A ready-made slot. This file never knows what is inside.'],
      ['setOpen', 'The client part only controls visibility.'],
    ]),
    code('jsx', 'app/faq/page.js', `import Collapsible from '@/components/Collapsible';
import Answers from '@/components/Answers';

export default function FaqPage() {
  return (
    <Collapsible title="Show answers">
      <Answers />
    </Collapsible>
  );
}`, [
      ['<Answers />', 'Stays a Server Component: it can read the database.'],
    ]),
    { t: 'p', text: 'The same pattern solves **context**. Server Components cannot use React context, so you write a provider as a Client Component that accepts `children`, and wrap your layout in it. Your pages stay on the server.' },
    code('jsx', 'components/ThemeProvider.js', `'use client';

import { createContext, useState } from 'react';

export const ThemeContext = createContext('light');

export default function ThemeProvider({ children }) {
  const [theme] = useState('light');

  return (
    <ThemeContext value={theme}>{children}</ThemeContext>
  );
}`, [
      ["'use client'", 'Context needs the browser side of React.'],
      ['<ThemeContext value', 'React 19 lets you render the context itself as the provider.'],
    ]),
    { t: 'p', text: 'If a library component uses hooks but its file lacks `\'use client\'`, re-export it from a small file of your own that starts with the directive, and import that one.' },
    { t: 'hand', text: 'Push the client boundary down to the leaves. Your users download less, and your pages stay simple.' },

    { t: 'h', text: 'Keeping server code on the server' },
    { t: 'p', text: '**Environment variables** are settings kept outside your code, such as passwords and API keys, usually in a `.env.local` file. Next.js sends one to the browser only if its name starts with `NEXT_PUBLIC_`.' },
    code('bash', '.env.local', `DATABASE_URL=postgres://app:secret@localhost:5432/devblog
NEXT_PUBLIC_SITE_NAME=DevBlog`, [
      ['DATABASE_URL', 'Server only. Empty if read in browser code.'],
      ['NEXT_PUBLIC_', 'Copied into the browser JavaScript. Never put secrets here.'],
    ]),
    { t: 'p', text: 'To make a mistake loud, add `import \'server-only\';` at the top of files that must never reach the browser. If a Client Component imports one, even indirectly, the build fails with a clear message.' },
    { t: 'h', text: 'Practice: split a product page' },
    { t: 'p', text: 'Before writing a screen, mark each piece. This five-minute habit prevents most boundary mistakes.' },
    { t: 'table', head: ['Piece', 'Kind', 'Why'], rows: [
      ['Product name and description', 'Server', 'Just data on screen'],
      ['Image gallery with thumbnails', 'Client', 'Remembers the selected image'],
      ['Price from database', 'Server', 'Needs data access'],
      ['Quantity stepper', 'Client', 'State and clicks'],
      ['Reviews list', 'Server', 'Read-only data'],
      ['"Show more" toggle on reviews', 'Client wrapper', 'Pass reviews in as `children`'],
    ] },
    { t: 'h3', text: 'Errors you will meet' },
    { t: 'table', head: ['Message mentions', 'Meaning', 'Fix'], rows: [
      ['`useState` only works in Client Components', 'Hook used in a server file', "Add `'use client'` to that component's file"],
      ['Event handlers cannot be passed', 'Server file passed `onClick` down', 'Define the handler inside the client file'],
      ['Only plain objects can be passed', 'Class instance as a prop', 'Convert to a plain object'],
      ['`window is not defined`', 'Browser API used during render', 'Move it into an effect or handler'],
      ['Hydration failed', 'Server and browser HTML differ', 'Make the first render identical'],
    ] },
    code('jsx', 'The handler mistake and its fix', `// app/page.js (Server Component) - this fails:
// <SaveButton onSave={() => console.log('saved')} />

// components/SaveButton.js
'use client';

export default function SaveButton({ label }) {
  return (
    <button onClick={() => console.log('saved ' + label)}>
      Save
    </button>
  );
}`, [
      ['this fails', 'A plain function cannot travel from server to browser.'],
      ['{ label }', 'Pass data instead.'],
      ['onClick', 'And define the behaviour on the client side.'],
    ]),

    { t: 'quiz', q: 'A page needs to list products from a database and each product has an "Add to cart" button. What is the best design?', options: ["Mark the whole page 'use client' and fetch in useEffect", 'Server Component page that fetches, with a small client AddToCart component', 'Put the database query inside the button', 'Use only Client Components with context'], answer: 1, why: 'The server fetches and renders the list; only the button needs browser code.' },
    { t: 'quiz', q: "Does a component marked 'use client' run on the server at all?", options: ['No, never', 'Yes, it is pre-rendered to HTML on first load', 'Only in development', 'Only if it is async'], answer: 1, why: 'Client Components are rendered on the server for the initial HTML and then hydrated in the browser.' },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'On a product page, keep the product details in a Server Component and make only an "Add to cart" button a Client Component. Add `console.log` to both. Correct result: the server log appears in the terminal, the button\'s click log appears in the browser, and the details file has no `use client`.' },
    { t: 'qa', title: 'The questions you will almost surely get', items: [
      { q: 'Server Components vs server-side rendering (SSR)?', a: 'SSR means producing HTML on the server; the component code still ships to the browser and hydrates. Server Components never ship their code and never hydrate. The two work together.' },
      { q: "What does 'use client' do?", a: 'It marks the boundary between server and client module graphs. That module and everything it imports go into the browser bundle.' },
      { q: 'Can a Client Component render a Server Component?', a: 'Not by importing it. It can receive one as `children` or another prop from a Server Component.' },
      { q: "Is 'use server' the opposite of 'use client'?", a: "No. Server Components need no directive. 'use server' marks functions the browser is allowed to call on the server." },
    ] },
    { t: 'keypoints', items: [
      'Server Components are the default and ship no JavaScript.',
      "Add 'use client' only for state, events, effects and browser APIs.",
      'The directive is a boundary: imports below it become client code.',
      'Props across the boundary must be serializable and are visible to users.',
      'Use `children` to keep server content inside client wrappers.',
    ] },
  ],
};

const dataCaching = {
  id: 'data-fetching-caching',
  title: 'Data Fetching and Caching',
  minutes: 21,
  part: 'Part 2 · How Next.js Renders',
  summary: 'Fetch on the server, avoid waterfalls, and decide what to reuse and for how long.',
  blocks: [
    { t: 'p', text: 'In a plain React app you fetch inside `useEffect` or with a library, and juggle loading and error flags. In a Server Component you just `await` the data and render it. The harder question is not *how* to fetch, but **how fresh the answer needs to be**.' },
    { t: 'h', text: 'Fetching in a Server Component' },
    code('jsx', 'app/repos/page.js', `async function getRepos() {
  const res = await fetch(
    'https://api.github.com/orgs/vercel/repos?per_page=5'
  );

  if (!res.ok) {
    throw new Error(\`GitHub request failed: \${res.status}\`);
  }
  return res.json();
}

export default async function ReposPage() {
  const repos = await getRepos();

  return (
    <ul>
      {repos.map((repo) => (
        <li key={repo.id}>{repo.name}</li>
      ))}
    </ul>
  );
}`, [
      ['await fetch', 'The standard web fetch, run on the server.'],
      ['!res.ok', 'fetch does not throw on 404 or 500. Check yourself.'],
      ['throw new Error', 'The nearest error.js will catch this.'],
      ['await getRepos', 'No useEffect, no isLoading state.'],
    ]),
    { t: 'p', text: 'Add a `loading.js` beside it, because by default `fetch` is **not cached**: the request happens again on every visit and the page has to wait for it.' },
    { t: 'callout', kind: 'tip', title: 'Skip the middleman', text: 'A Server Component should call the database or service directly. Do not call your own API endpoint from it. That adds a pointless network round trip and can fail during the build, when your server is not running yet.' },

    { t: 'analogy', title: 'A bakery', text: 'Uncached data is bread baked when you order. A cached result is the tray baked this morning. `cacheLife` says how long the tray may be sold, and throwing a tag away is binning it because the recipe changed.' },
    { t: 'h', text: 'Fetch where you need it' },
    { t: 'p', text: 'If the header and the page both need the current post, let both ask for it. Identical `fetch` calls during one render are automatically combined into one. This is **request memoization**. For database queries, wrap the function in React `cache()` to get the same effect.' },
    code('js', 'lib/posts.js', `import { cache } from 'react';
import { db } from './db';

export const getPostFresh = cache(async (slug) => {
  const { rows } = await db.query(
    'SELECT * FROM posts WHERE slug = $1',
    [slug]
  );
  return rows[0] ?? null;
});`, [
      ["from 'react'", 'cache() lasts for one request only. Nothing is shared between visitors.'],
      ['WHERE slug = $1', '$1 is a placeholder filled from the array. It blocks SQL injection.'],
      ['rows[0] ?? null', 'null when there is no such post.'],
    ]),

    { t: 'h', text: 'Avoid request waterfalls' },
    { t: 'p', text: 'A **waterfall** is when requests run one after another even though they did not need to. Two 1-second requests take 2 seconds in a row, but 1 second side by side.' },
    { t: 'compare', left: { title: 'Waterfall: about 2s', tone: 'bad', lang: 'js', code: `const user = await getUser(id);
const posts = await getPosts(id);` }, right: { title: 'Parallel: about 1s', tone: 'good', lang: 'js', code: `const [user, posts] =
  await Promise.all([
    getUser(id),
    getPosts(id),
  ]);` } },
    { t: 'quiz', q: 'Two independent requests each take 1 second. Why does starting both before awaiting help?', options: ['Each request itself becomes faster', 'They wait at the same time, so the total is about 1 second', 'The second one is skipped', 'The results are cached forever'], answer: 1, why: 'Awaiting one before starting the next adds the times together. Starting both lets the waiting overlap.' },
    { t: 'p', text: 'When one part is much slower than the rest, do not make everything wait for it. Give it its own component and `<Suspense>` boundary. The fast content appears first and the slow part **streams** in later, which means the server sends the page in pieces.' },
    code('jsx', 'app/dashboard/page.js', `import { Suspense } from 'react';

export default function DashboardPage() {
  return (
    <>
      <h1>Dashboard</h1>
      <Suspense fallback={<p>Loading stats...</p>}>
        <Stats />
      </Suspense>
      <Suspense fallback={<p>Loading activity...</p>}>
        <Activity />
      </Suspense>
    </>
  );
}

async function Stats() {
  const stats = await getStats();
  return <p>{stats.views} views</p>;
}

async function Activity() {
  const items = await getActivity();
  return <p>{items.length} recent events</p>;
}`, [
      ['<h1>Dashboard</h1>', 'Sent immediately.'],
      ['<Suspense fallback={<p>Loading stats', 'Each boundary fills in on its own schedule.'],
      ['async function Stats', 'The await lives inside the boundary, not above it.'],
    ]),

    { t: 'h', text: "Caching with 'use cache'" },
    { t: 'p', text: '**Caching** means saving a result and reusing it, so you do not repeat slow work. With Cache Components, nothing is cached until you ask. You ask with the `\'use cache\'` directive at the top of an async function or component.' },
    code('js', 'lib/posts.js', `import { cacheLife, cacheTag } from 'next/cache';
import { db } from './db';

export async function getPosts() {
  'use cache';
  cacheLife('hours');
  cacheTag('posts');

  const { rows } = await db.query(
    'SELECT slug, title FROM posts ORDER BY id DESC'
  );
  return rows;
}

export async function getPost(slug) {
  'use cache';
  cacheTag('posts', \`post-\${slug}\`);

  const { rows } = await db.query(
    'SELECT * FROM posts WHERE slug = $1',
    [slug]
  );
  return rows[0] ?? null;
}`, [
      ["'use cache'", 'The return value of this function is now saved and reused.'],
      ["cacheLife('hours')", 'How long the saved value stays good.'],
      ["cacheTag('posts')", 'A label, so you can throw this entry away later.'],
      ['getPost(slug)', 'Arguments are part of the cache key: one entry per slug.'],
    ]),
    { t: 'p', text: 'The **cache key** is the identity of a saved result. Next.js builds it from the function, its arguments and any outer variables it uses. Different slug, different entry.' },
    { t: 'hand', text: 'The **cache key** is the label on a stored jar. Same function, same arguments, same label, so you get the same jar. Anything that changes the answer must be part of the label, which in practice means passing it in as an argument.' },
    { t: 'h3', text: 'How long: cacheLife' },
    { t: 'p', text: 'Three timers describe freshness. **stale**: how long the browser reuses it without asking. **revalidate**: after this, the server refreshes it in the background. **expire**: after this with no visits, the old value is not served any more.' },
    { t: 'table', title: 'Built-in cacheLife profiles', head: ['Profile', 'stale', 'revalidate', 'expire'], rows: [
      ['`default`', '5 min', '15 min', 'never'],
      ['`seconds`', '30 s', '1 s', '60 s'],
      ['`minutes`', '5 min', '1 min', '1 hour'],
      ['`hours`', '5 min', '1 hour', '1 day'],
      ['`days`', '5 min', '1 day', '1 week'],
      ['`weeks`', '5 min', '1 week', '30 days'],
      ['`max`', '5 min', '30 days', '1 year'],
    ] },
    { t: 'p', text: 'You can also pass an object: `cacheLife({ stale: 60, revalidate: 600, expire: 3600 })`, with times in seconds. Write a `cacheLife` for every cache so the next reader does not have to remember the default.' },

    { t: 'h', text: 'Throwing a cached value away' },
    { t: 'p', text: 'Time limits are not enough when a user edits something and expects to see it. **Revalidation** means marking saved data as out of date. You call these from server code that changes data (lectures 6 and 7 show where).' },
    { t: 'table', title: 'The four tools', head: ['Call', 'Effect', 'Use when'], rows: [
      ['`updateTag(tag)`', 'Expires now, next read waits for fresh data', 'User must see their own change. Server Actions only'],
      ["`revalidateTag(tag, 'max')`", 'Serves the old value once more while refreshing', 'A short delay is fine, for example a CMS update'],
      ['`revalidatePath(path)`', 'Invalidates a whole route', 'You do not know the tags'],
      ['`refresh()`', 'Re-renders the page, keeps server caches', 'Only uncached data changed. Server Actions only'],
    ] },
    { t: 'hand', text: 'Two ways to replace stale bread. `updateTag` says "throw it out now, the next customer waits for a fresh loaf". `revalidateTag(tag, \'max\')` says "keep selling this one while a new loaf bakes". Use the first when a user must see their own edit.' },
    { t: 'diagram', kind: 'flow', title: "Stale-while-revalidate with revalidateTag(tag, 'max')", direction: 'col', steps: [
      { label: 'Data changes', sub: 'tag marked stale', tone: 'amber' },
      { label: 'Visitor 1', sub: 'gets old value fast', tone: 'gray' },
      { label: 'Background', sub: 'fresh value is built', tone: 'cyan' },
      { label: 'Visitor 2', sub: 'gets new value', tone: 'green' },
    ] },
    { t: 'callout', kind: 'warn', text: 'The one-argument form `revalidateTag(tag)` is deprecated in Next.js 16. Always pass the second argument.' },

    { t: 'h', text: 'Rules and traps' },
    { t: 'p', text: 'A cached function cannot read **request data** such as cookies or headers, because one saved result is shared by many requests. Read the value outside and pass it in as an argument.' },
    code('jsx', 'Reading a cookie, then caching by its value', `import { cookies } from 'next/headers';

async function Prices() {
  const store = await cookies();
  const currency = store.get('currency')?.value ?? 'INR';

  return <PriceList currency={currency} />;
}

async function PriceList({ currency }) {
  'use cache';
  const prices = await getPrices(currency);
  return <p>{prices.length} prices in {currency}</p>;
}`, [
      ['await cookies()', 'Cookies are small values the browser sends with each request.'],
      ['<PriceList currency', 'The value crosses into the cache as an argument.'],
      ["'use cache'", 'One entry per currency. Wrap <Prices /> in Suspense.'],
    ]),
    { t: 'callout', kind: 'mistake', title: 'Leaking one user to another', text: 'If a cached function returns user-specific data, the user ID **must** be an argument. A cached `getMyOrders()` that takes no arguments would serve one person\'s orders to everyone.' },
    { t: 'p', text: 'By default, entries made at runtime live in the memory of one server. On serverless hosting (servers that start and stop on demand) they may not survive between requests. `\'use cache: remote\'` stores them in a shared cache that your host provides, at the price of a network hop.' },

    { t: 'h3', text: 'Caching a component or a whole file' },
    { t: 'p', text: '`\'use cache\'` also works on a component, which saves its rendered output. At the top of a file, it applies to every export in that file, and all of them must be async.' },
    code('jsx', 'components/PopularPosts.js', `import { cacheLife, cacheTag } from 'next/cache';
import { getPopular } from '@/lib/posts';

export default async function PopularPosts({ limit }) {
  'use cache';
  cacheLife('days');
  cacheTag('posts');

  const posts = await getPopular(limit);

  return (
    <ol>
      {posts.map((p) => <li key={p.slug}>{p.title}</li>)}
    </ol>
  );
}`, [
      ['{ limit }', 'Props are part of the cache key.'],
      ["cacheLife('days')", 'A popularity list can be a day old.'],
      ["cacheTag('posts')", 'The same tag as the post queries, so one call refreshes all.'],
    ]),
    { t: 'table', title: 'Choosing a lifetime', head: ['Data', 'Reasonable choice'], rows: [
      ['Legal pages, docs', '`max` plus a tag'],
      ['Blog posts', '`hours` or `days` plus a tag'],
      ['Product catalogue', '`hours` plus a tag'],
      ['Live scores, stock count', 'No cache, stream it'],
      ['Personal inbox', 'No shared cache'],
    ] },

    { t: 'diagram', kind: 'seq', title: 'First request, repeat request, update', actors: ['Visitor', 'Next.js', 'Cache', 'Database'], messages: [
      { from: 0, to: 1, text: 'open /products' },
      { from: 1, to: 2, text: 'getProducts() cached?' },
      { from: 1, to: 3, text: 'no: run the query, then store the result' },
      { from: 0, to: 1, text: 'open /products again' },
      { from: 2, to: 1, text: 'yes: return it, no query', dashed: true },
      { from: 0, to: 1, text: 'Server Action saves a product' },
      { from: 1, to: 2, text: 'updateTag("products"): entry expired' },
    ] },
    { t: 'h', text: 'Projects without Cache Components' },
    { t: 'p', text: 'Many existing apps use the earlier model. You should recognise it.' },
    { t: 'table', title: 'Old model to new model', head: ['Without Cache Components', 'With Cache Components'], rows: [
      ["`fetch(url, { cache: 'force-cache' })`", "`'use cache'`"],
      ['`fetch(url, { next: { revalidate: 60 } })`', '`cacheLife(...)`'],
      ['`fetch(url, { next: { tags } })`', '`cacheTag(...)`'],
      ['`unstable_cache(fn)` for DB queries', "`'use cache'`"],
      ['`export const revalidate = 60`', '`cacheLife(...)`'],
      ["`export const dynamic = 'force-dynamic'`", 'Default for uncached data'],
    ] },
    { t: 'callout', kind: 'info', text: 'History matters in interviews. Next.js 13 and 14 cached `fetch` by default. Since Next.js 15 it is not cached by default.' },
    { t: 'h', text: 'Fetching in the browser' },
    { t: 'p', text: 'Browser-side fetching still has a place: live search, infinite scroll, data that refreshes every few seconds. Use SWR or TanStack Query (React topic) with a Route Handler. You can also start a fetch on the server, pass the un-awaited Promise to a Client Component, and read it there with React `use()` inside `<Suspense>`.' },
    code('jsx', 'Hand a Promise to the browser', `import { Suspense } from 'react';
import Comments from './Comments';
import { getComments } from '@/lib/comments';

export default function Page() {
  const commentsPromise = getComments();

  return (
    <Suspense fallback={<p>Loading comments...</p>}>
      <Comments commentsPromise={commentsPromise} />
    </Suspense>
  );
}`, [
      ['const commentsPromise', 'No await: the request starts and rendering continues.'],
      ['commentsPromise={', 'A Promise can cross to a Client Component.'],
    ]),
    code('jsx', 'app/post/Comments.js', `'use client';

import { use } from 'react';

export default function Comments({ commentsPromise }) {
  const comments = use(commentsPromise);

  return (
    <ul>
      {comments.map((c) => <li key={c.id}>{c.text}</li>)}
    </ul>
  );
}`, [
      ['use(commentsPromise)', 'Suspends until the value arrives.'],
    ]),

    { t: 'hand', text: 'Ask one question per piece of data: "how wrong is it to show a value from five minutes ago?"' },
    { t: 'quiz', q: 'An admin saves a new product in a Server Action and must see it in the list immediately. Which call fits best?', options: ["revalidateTag('products', 'max')", "updateTag('products')", 'cacheLife("seconds")', 'router.back()'], answer: 1, why: 'updateTag expires the entry at once, giving read-your-own-writes. revalidateTag with max may still show the old list.' },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Show the current time from a function marked `use cache` with `cacheLife("minutes")`, next to a second component inside `Suspense` that calls `await connection()` and then shows the time. Run `next build` then `next start` (with `cacheComponents` enabled). Correct result: refreshing changes the uncached time every time, while the cached one stays the same for a while.' },
    { t: 'qa', title: 'Caching questions', items: [
      { q: 'Is fetch cached by default in Next.js?', a: 'No, not since version 15. Cache with `use cache` (Cache Components) or `cache: "force-cache"` in the older model.' },
      { q: 'Request memoization vs caching?', a: 'Memoization removes duplicate calls within one request and is then forgotten. Caching keeps results across requests and users.' },
      { q: 'revalidateTag vs updateTag?', a: 'updateTag expires immediately and works only in Server Actions. revalidateTag with a profile serves stale data while refreshing, and also works in Route Handlers.' },
      { q: 'How do you fix a request waterfall?', a: 'Start independent requests together with Promise.all, or split them into separate Suspense boundaries.' },
    ] },
    { t: 'keypoints', items: [
      'Await data directly in Server Components and check `res.ok`.',
      'Run independent requests in parallel and stream slow parts.',
      "Nothing is cached until you write `'use cache'`.",
      '`cacheLife` sets the time, `cacheTag` names the entry.',
      '`updateTag` for instant updates, `revalidateTag(tag, \'max\')` for background ones.',
    ] },
  ],
};

const rendering = {
  id: 'rendering-strategies',
  title: 'Static, Dynamic, Streaming and ISR',
  minutes: 18,
  part: 'Part 2 · How Next.js Renders',
  summary: 'When HTML gets built, and how one page can mix ready-made and live content.',
  blocks: [
    { t: 'p', text: 'You now know *where* code runs and *what* is cached. This lecture answers *when*. A page can be built before anyone asks for it, or at the moment someone does, or partly each way.' },
    { t: 'h', text: 'The vocabulary' },
    { t: 'p', text: '**Build time** is when you run `npm run build`. **Request time** is when a visitor asks for a page. Producing HTML ahead of time is called **prerendering**.' },
    { t: 'table', title: 'Rendering strategies', head: ['Strategy', 'HTML is built', 'Good for'], rows: [
      ['**Static** (SSG)', 'At build time', 'Docs, marketing pages'],
      ['**Dynamic** (SSR)', 'On every request', 'Personal dashboards'],
      ['**ISR**', 'Ahead of time, refreshed later', 'Blogs, product catalogues'],
      ['**Streaming**', 'Sent in pieces', 'Pages with slow parts'],
      ['**Client** (CSR)', 'In the browser', 'Highly interactive widgets'],
    ] },
    { t: 'p', text: 'SSG is static site generation, SSR is server-side rendering, and **ISR** is **incremental static regeneration**: a static page that is rebuilt in the background without redeploying.' },
    { t: 'analogy', title: 'A food counter', text: 'Static is food packed in the morning: instant, but fixed. Dynamic is cooked to order: fresh, but you wait. ISR is a tray that is replaced every hour. Streaming brings your drink while the main dish is still cooking.' },

    { t: 'h', text: 'Partial Prerendering: one page, several speeds' },
    { t: 'p', text: 'Old Next.js chose static or dynamic **for a whole route**. Reading one cookie made the entire page dynamic. With Cache Components the choice is made **per component**. This is **Partial Prerendering** (PPR).' },
    { t: 'p', text: 'At build time Next.js renders as much as it can into a **static shell**: HTML that is ready to send instantly. Wherever it meets live data, it puts your Suspense fallback there and fills the hole at request time.' },
    { t: 'hand', text: 'Picture a newspaper page printed in advance with a few empty boxes. The printed part reaches you instantly. The boxes (your cart, live stock) are filled in as they become ready. `<Suspense>` is how you draw the border of a box and say what to show meanwhile.' },
    { t: 'diagram', kind: 'layers', title: 'A product page', layers: [
      { label: 'Header and nav', sub: 'plain JSX: in the shell', tone: 'green' },
      { label: 'Product details', sub: "'use cache': in the shell", tone: 'cyan' },
      { label: 'Cart count', sub: 'reads cookies: streams', tone: 'amber' },
      { label: 'Live stock', sub: 'uncached: streams', tone: 'amber' },
    ] },
    { t: 'table', title: 'What puts content where', head: ['You write', 'Result'], rows: [
      ['Plain components, no data', 'Static shell'],
      ["`'use cache'` data", 'Static shell, refreshed on its timer'],
      ['Uncached data in `<Suspense>`', 'Fallback in shell, content streams'],
      ['Uncached data with no boundary', 'Build error asking you to choose'],
    ] },
    code('jsx', 'app/products/page.js', `import { Suspense } from 'react';
import { cookies } from 'next/headers';

export default function ProductsPage() {
  return (
    <>
      <h1>Shop</h1>
      <ProductList />
      <Suspense fallback={<p>Loading your cart...</p>}>
        <CartSummary />
      </Suspense>
    </>
  );
}

async function ProductList() {
  'use cache';
  const products = await getProducts();
  return <p>{products.length} products</p>;
}

async function CartSummary() {
  const store = await cookies();
  const count = store.get('cartCount')?.value ?? '0';
  return <p>Items in cart: {count}</p>;
}`, [
      ['<h1>Shop</h1>', 'Static.'],
      ['<ProductList />', 'Cached, so it is part of the shell too.'],
      ['<Suspense', 'Required around the per-visitor part.'],
      ['await cookies()', 'Only this component runs at request time.'],
    ]),

    { t: 'h', text: 'Request data is always awaited' },
    { t: 'p', text: 'Some values exist only when a real request arrives. In current Next.js all of them are asynchronous. Version 15 introduced this and version 16 removed the old synchronous access.' },
    { t: 'table', title: 'Request-time APIs', head: ['Read', 'How', 'Contains'], rows: [
      ['Cookies', '`await cookies()`', 'Session and preferences'],
      ['Headers', '`await headers()`', 'Browser info, language'],
      ['Query string', '`await searchParams`', 'Filters, page number'],
      ['Route values', '`await params`', 'The dynamic segment'],
    ] },
    { t: 'p', text: 'The current time and random numbers need a decision too. Should every visitor see a new one, or the same saved one? For a new one, call `connection()` first, which means "wait for a real request".' },
    code('jsx', 'app/now/page.js', `import { Suspense } from 'react';
import { connection } from 'next/server';

async function Clock() {
  await connection();
  return <p>{new Date().toISOString()}</p>;
}

export default function NowPage() {
  return (
    <Suspense fallback={<p>...</p>}>
      <Clock />
    </Suspense>
  );
}`, [
      ['await connection()', 'Without this, the build refuses to guess what time to print.'],
      ['<Suspense', 'The shell ships with the fallback.'],
    ]),

    { t: 'h', text: 'Prerendering dynamic routes' },
    { t: 'p', text: 'For `/blog/[slug]`, Next.js cannot know your slugs unless you tell it. Export `generateStaticParams` and it builds those pages ahead of time.' },
    code('jsx', 'app/blog/[slug]/page.js', `import { notFound } from 'next/navigation';
import { getPost, getPosts } from '@/lib/posts';

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export default async function PostPage({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  return <h1>{post.title}</h1>;
}`, [
      ['generateStaticParams', 'Runs at build time.'],
      ['{ slug: post.slug }', 'The key must match the folder name [slug].'],
      ['getPost(slug)', "Cached with 'use cache', so it can be prerendered."],
    ]),
    code('bash', 'Reading the output of npm run build', `npm run build`, [], `Route (app)                    Revalidate  Expire
┌ ○ /
├ ○ /about
├ ○ /blog                              1h      1d
└   /blog/[slug]
  ├ ◐ /blog/[slug]
  ├ ○ /blog/hello-next                15m      1y
  └ ○ /blog/server-components         15m      1y

○  (Static)             prerendered as static content
◐  (Partial Prerender)  prerendered as static HTML with
                        dynamic server-streamed content`),
    { t: 'p', text: 'Read that table after every build. `○` is fully ready in advance. `◐` is a shell with streamed holes. `ƒ` means rendered on demand. The time columns come from `cacheLife`: `/blog` uses `hours`, and the posts use the default profile.' },
    { t: 'callout', kind: 'info', text: 'With Cache Components, `generateStaticParams` must return at least one entry. An empty array is a build error.' },

    { t: 'h', text: 'ISR: static speed, fresh content' },
    { t: 'p', text: 'What about a post published after the build? The first visitor gets the generic shell right away, the post streams in, and Next.js saves the finished page for the next visitor. Existing pages are refreshed on their `cacheLife` timer or when you invalidate their tag.' },
    { t: 'hand', text: '"Stale-while-revalidate" means the first visitor after the timer runs out still gets the **old** copy, instantly, and their visit starts the rebuild. The next visitor gets the new one. So after publishing, seeing the old page once is expected, not a bug.' },
    { t: 'diagram', kind: 'seq', title: 'Time-based refresh after revalidate time passes', actors: ['Visitor', 'Cache', 'Server'], messages: [
      { from: 0, to: 1, text: 'Request /blog' },
      { from: 1, to: 0, text: 'Old page, instantly', dashed: true },
      { from: 1, to: 2, text: 'Rebuild in background' },
      { from: 2, to: 1, text: 'New page saved', dashed: true },
      { from: 0, to: 1, text: 'Next request' },
      { from: 1, to: 0, text: 'New page', dashed: true },
    ] },
    { t: 'p', text: 'Nothing is rebuilt on a timer while nobody visits. A request is what triggers the refresh.' },

    { t: 'h', text: 'Follow one request through a partial page' },
    { t: 'diagram', kind: 'seq', title: 'Visiting the /products page', actors: ['Browser', 'Server or CDN', 'Data'], messages: [
      { from: 0, to: 1, text: 'GET /products' },
      { from: 1, to: 0, text: 'Static shell at once', dashed: true },
      { from: 1, to: 2, text: 'Run cart component' },
      { from: 2, to: 1, text: 'Result', dashed: true },
      { from: 1, to: 0, text: 'Stream the cart HTML', dashed: true },
    ], caption: 'One HTTP response, delivered in two parts.' },
    { t: 'p', text: 'A **CDN** (content delivery network) is a set of servers around the world that keep copies of files close to visitors. A static shell can be served from there. The browser swaps each fallback for real content as the chunks arrive, without any extra request from your code.' },
    { t: 'p', text: 'One consequence is worth remembering. The status code and headers are sent with the first part, so they cannot change afterwards. That is why `redirect()` or `notFound()` inside a streamed section is handled by the browser, with a 200 status already on the wire. Redirects that must be real HTTP redirects belong in proxy or config.' },
    { t: 'quiz', q: 'Why can a page that has already started streaming not change its status code to 404?', options: ['404 only works for images', 'Streaming turns off all status codes', 'The status and headers were sent with the first piece of the response', 'The browser ignores status codes'], answer: 2, why: 'HTTP sends the status line first. Once the shell is on its way, it is too late to change it, so check for missing data early when the status matters.' },
    { t: 'h3', text: 'Worked decisions' },
    { t: 'table', head: ['Page', 'In the shell', 'Streamed'], rows: [
      ['Landing page', 'Everything', 'Nothing'],
      ['Blog post', 'Article (cached)', 'Like count, comments'],
      ['Product page', 'Details (cached)', 'Stock, cart'],
      ['Search results', 'Heading, filters', 'Results from `searchParams`'],
      ['Bank dashboard', 'Menu, skeletons', 'All account data'],
    ] },
    { t: 'h3', text: 'Navigation uses the same split' },
    { t: 'p', text: 'When a user clicks a `<Link>`, the server is not asked for a full HTML page. With Partial Prefetching the router has usually already loaded the reusable **App Shell** of the target route (the shell without anything specific to that URL), so it appears immediately. The rest follows. For a link where you also want cached, URL-specific content fetched early, write `<Link prefetch={true}>`. It costs server work, so use it on a few important links.' },

    { t: 'h', text: 'Fixing the "outside Suspense" error' },
    code('bash', 'A build error you will meet', `npm run build`, [], `Error: Route "/blog/[slug]": Next.js encountered uncached or
runtime data during prerendering.

Ways to fix this:
  - [stream] Provide a placeholder with <Suspense fallback={...}>
  - [cache] For uncached data: cache the access with "use cache"
  - [block] Set export const instant = false`),
    { t: 'steps', items: [
      { title: 'Can everyone share this data?', text: "Cache it with `'use cache'` and pick a `cacheLife`." },
      { title: 'Must it be fresh or personal?', text: 'Wrap that component in `<Suspense>` (or add `loading.js`).' },
      { title: 'Must the whole page wait?', text: 'Rare. `export const instant = false` allows a blocking route.' },
    ] },
    { t: 'p', text: 'Then push the waiting **as deep as possible**. If a layout does `await params` at the top, nothing below it can be in the shell. Pass the Promise to a small child inside `<Suspense>` and let the child await it.' },
    { t: 'compare', left: { title: 'Everything waits', tone: 'bad', lang: 'jsx', code: `async function Page({ params }) {
  const { id } = await params;
  return (
    <>
      <Banner />
      <Details id={id} />
    </>
  );
}` }, right: { title: 'Banner is instant', tone: 'good', lang: 'jsx', code: `function Page({ params }) {
  return (
    <>
      <Banner />
      <Suspense fallback="...">
        <Details params={params} />
      </Suspense>
    </>
  );
}` } },
    { t: 'callout', kind: 'remember', text: 'In `npm run dev`, pages are rendered on each request. Test caching and static behaviour with `npm run build` followed by `npm run start`.' },
    { t: 'p', text: 'In older projects without Cache Components you will see route-level switches instead: `export const revalidate = 3600` for ISR and `export const dynamic = \'force-dynamic\'` for SSR. There, reading cookies or headers makes the whole route dynamic.' },
    { t: 'list', items: [
      '**Mistake**: caching a component that reads cookies. Read outside and pass the value in.',
      '**Mistake**: one `<Suspense>` around the whole page, so the shell is just a spinner. Wrap only the live parts.',
      '**Mistake**: a skeleton much smaller than the real content, which makes the page jump.',
      '**Mistake**: judging speed from the dev server.',
    ] },
    code('jsx', 'A skeleton that holds its space', `export default function PostsSkeleton() {
  return (
    <ul aria-busy="true">
      {[1, 2, 3].map((n) => (
        <li key={n} style={{ height: 48, background: '#eee' }} />
      ))}
    </ul>
  );
}`, [
      ['aria-busy', 'Tells assistive technology that content is on the way.'],
      ['height: 48', 'Match the real row height to avoid jumps.'],
    ]),

    { t: 'hand', text: 'Do not memorise acronyms. Ask "who sees this, and how fresh must it be?" and the strategy picks itself.' },
    { t: 'quiz', q: 'A blog post page changes a few times a month and gets heavy traffic. What fits best?', options: ['Render on every request', 'Client-side rendering', 'Cached and prerendered, invalidated by tag when edited', 'A new deploy for every edit only'], answer: 2, why: 'Visitors get static speed, and tag invalidation updates the page after an edit without a deploy.' },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Take a shop home page, a product page and an account page and write down which parts are static, cached or per request. Then check against the `next build` route summary. Correct result: nothing that reads cookies is in the static shell, and you can say why for each part.' },
    { t: 'qa', title: 'Rendering questions', items: [
      { q: 'SSR vs SSG vs ISR?', a: 'SSR renders per request. SSG renders once at build time. ISR serves a prerendered page and regenerates it in the background after a time limit or on demand.' },
      { q: 'What is Partial Prerendering?', a: 'One route with a prerendered static shell and Suspense holes that are streamed at request time. It is the default behaviour with Cache Components.' },
      { q: 'What is streaming and why does it help?', a: 'Sending HTML in chunks as parts finish. The user sees content sooner and a slow query does not block the whole page.' },
      { q: 'Which APIs depend on the request?', a: 'cookies(), headers(), searchParams, params for unlisted values, and connection(). All are awaited.' },
    ] },
    { t: 'keypoints', items: [
      'Static is built early, dynamic per request, ISR rebuilds in the background.',
      'With Cache Components the choice is per component, not per route.',
      'Cache shared data. Put live data behind `<Suspense>`.',
      '`generateStaticParams` lists dynamic pages to build ahead.',
      'Read the build output to confirm what you actually got.',
    ] },
  ],
};

const serverActions = {
  id: 'server-actions-forms',
  title: 'Server Actions and Forms',
  minutes: 20,
  part: 'Part 3 · Building a Full App',
  summary: 'Change data from a form without writing an API, with validation and safety.',
  blocks: [
    { t: 'p', text: 'So far you have only **read** data. Creating, editing and deleting are called **mutations**. In a classic setup you would build an API endpoint, then write `fetch` code, loading state and a refetch. Next.js lets you call a server function straight from a form.' },
    { t: 'h', text: 'What a Server Action is' },
    { t: 'p', text: 'A **Server Function** is an async function marked with `\'use server\'`. It runs on the server, but the browser is allowed to call it. When used to handle a form or a mutation it is called a **Server Action**.' },
    code('jsx', 'app/todos/page.js', `import { revalidatePath } from 'next/cache';
import { addTodo, getTodos } from '@/lib/todos';

export default async function TodosPage() {
  const todos = await getTodos();

  async function create(formData) {
    'use server';
    await addTodo(formData.get('title'));
    revalidatePath('/todos');
  }

  return (
    <>
      <form action={create}>
        <input name="title" required />
        <button>Add</button>
      </form>
      <ul>
        {todos.map((t) => <li key={t.id}>{t.title}</li>)}
      </ul>
    </>
  );
}`, [
      ["'use server'", 'This function runs on the server only.'],
      ["formData.get('title')", 'FormData is the standard object holding the form fields.'],
      ['revalidatePath(', 'Tell Next.js the page data changed.'],
      ['action={create}', 'Pass the function itself. No onSubmit, no preventDefault.'],
      ['name="title"', 'Without a name attribute the field is not sent.'],
    ]),
    { t: 'p', text: 'Because this is a real HTML form, it can submit even before JavaScript has loaded. That is called **progressive enhancement**. As in lecture 4, give this page a `loading.js` since the list is fetched fresh.' },
    { t: 'diagram', kind: 'seq', title: 'One round trip does it all', actors: ['Browser', 'Next server', 'Database'], messages: [
      { from: 0, to: 1, text: 'POST form data' },
      { from: 1, to: 2, text: 'INSERT row' },
      { from: 2, to: 1, text: 'Saved', dashed: true },
      { from: 1, to: 2, text: 'Read fresh list' },
      { from: 1, to: 0, text: 'Updated UI payload', dashed: true },
    ], caption: 'No second request from the browser to refresh the list.' },
    { t: 'hand', text: 'It looks like you call a function from the browser, but nothing of the function goes there. The browser holds a **ticket number**. Submitting sends the ticket and the form data to the server, which runs the real function and sends back the updated screen.' },

    { t: 'analogy', title: 'A drop box at the office', text: 'A Server Action is a labelled slot in the office wall. You post a form from outside and the work happens inside. Because the slot faces the street, anyone can push paper into it, so the clerk must check who sent it.' },
    { t: 'h', text: 'Actions in their own file' },
    { t: 'p', text: 'Putting `\'use server\'` at the top of a file marks **every export** as a Server Function. This is the usual layout, and the only way a Client Component can use them: it imports them, it cannot define them.' },
    { t: 'p', text: 'Input from users can never be trusted, so check it on the server. We use **Zod**, a small library for describing what valid data looks like. Install it with `npm install zod`.' },
    code('js', 'app/blog/new/actions.js', `'use server';

import { updateTag } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';
import { addPost } from '@/lib/posts';

const PostSchema = z.object({
  title: z.string().trim().min(3, 'Use at least 3 characters'),
  body: z.string().trim().min(1, 'Write something first'),
});

export async function createPost(prevState, formData) {
  const values = {
    title: formData.get('title'),
    body: formData.get('body'),
  };
  const result = PostSchema.safeParse(values);

  if (!result.success) {
    const { fieldErrors } = z.flattenError(result.error);
    return { errors: fieldErrors, values };
  }

  const slug = result.data.title.toLowerCase().replaceAll(' ', '-');
  await addPost({ slug, ...result.data });

  updateTag('posts');
  redirect(\`/blog/\${slug}\`);
}`, [
      ["'use server'", 'File-level: all exports are callable from the browser.'],
      ['prevState, formData', 'The first argument is the last result, needed by useActionState.'],
      ['safeParse', 'Checks the data without throwing.'],
      ['return { errors', 'Expected problems are returned, not thrown.'],
      ["updateTag('posts')", 'Expire the cached list so the new post shows.'],
      ['redirect(', 'Send the user to the new post. Nothing after this runs.'],
    ]),
    { t: 'p', text: '`addPost` saves one post: the temporary version from lecture 2 pushes it into an array, and a database version runs an `INSERT` (lecture 9). This action has no login check yet. The security section below shows what to add before real users arrive.' },
    { t: 'callout', kind: 'warn', title: 'redirect() and try/catch', text: '`redirect()` works by throwing a special signal. If you call it inside a `try` block, your `catch` swallows it and the redirect never happens. Call it after the `try`/`catch`.' },
    { t: 'quiz', q: 'Where should `redirect()` go when you also use `try/catch`?', options: ['Inside the `try`, so errors are caught', 'Inside the `catch` only', 'In the client component', 'After the `try/catch`, once the work has succeeded'], answer: 3, why: 'redirect works by throwing a signal. A surrounding catch would swallow it, so call it outside the block.' },

    { t: 'h', text: 'Pending state and error messages' },
    { t: 'p', text: '`useActionState` (React 19) wraps an action and gives you the last returned value, a new action to put on the form, and a `pending` flag.' },
    code('jsx', 'app/blog/new/page.js', `'use client';

import { useActionState } from 'react';
import { createPost } from './actions';

const initialState = { errors: {}, values: {} };

export default function NewPostPage() {
  const [state, formAction, pending] =
    useActionState(createPost, initialState);

  return (
    <form action={formAction}>
      <label htmlFor="title">Title</label>
      <input id="title" name="title"
        defaultValue={state.values.title} />
      {state.errors.title && <p>{state.errors.title[0]}</p>}

      <label htmlFor="body">Body</label>
      <textarea id="body" name="body"
        defaultValue={state.values.body} />
      {state.errors.body && <p>{state.errors.body[0]}</p>}

      <button disabled={pending}>
        {pending ? 'Saving...' : 'Publish'}
      </button>
    </form>
  );
}`, [
      ["'use client'", 'Hooks require a Client Component.'],
      ['useActionState(createPost', 'Returns [lastResult, formAction, isPending].'],
      ['defaultValue={state.values.title}', 'React resets the form after an action, so give the typed text back.'],
      ['disabled={pending}', 'Stops double submissions.'],
    ]),
    { t: 'p', text: 'If your submit button is its own component, it can read the pending state without props using `useFormStatus` from `react-dom`. It must be rendered **inside** the `<form>`.' },
    code('jsx', 'components/SubmitButton.js', `'use client';

import { useFormStatus } from 'react-dom';

export default function SubmitButton({ children }) {
  const { pending } = useFormStatus();

  return <button disabled={pending}>{children}</button>;
}`, [
      ['react-dom', 'Not from react.'],
      ['useFormStatus()', 'Reads the state of the surrounding form.'],
    ]),

    { t: 'h', text: 'Expected errors vs unexpected errors' },
    { t: 'table', head: ['Kind', 'Example', 'Handle by'], rows: [
      ['Expected', 'Title too short, email taken', 'Return a message from the action'],
      ['Unexpected', 'Database is down, code bug', 'Let it throw to `error.js`'],
    ] },

    { t: 'h', text: 'Passing extra values' },
    { t: 'p', text: 'To delete one particular item, bind its ID to the action. `bind` creates a new function with that argument already filled in.' },
    code('jsx', 'A delete button for each row', `import { deletePost } from './actions';

export default function DeleteButton({ id }) {
  const deleteThisPost = deletePost.bind(null, id);

  return (
    <form action={deleteThisPost}>
      <button>Delete</button>
    </form>
  );
}`, [
      ['bind(null, id)', 'deletePost will receive id first, then formData.'],
      ['<form action', 'Works in a Server Component too.'],
    ]),

    { t: 'h', text: 'Calling actions without a form' },
    { t: 'p', text: 'From a click handler, call the action inside a **transition**. A transition (React topic) marks an update as non-urgent and tracks whether it is still running. Pair it with `useOptimistic` to show the result before the server replies. That is an **optimistic update**.' },
    code('jsx', 'components/LikeButton.js', `'use client';

import { useOptimistic, useTransition } from 'react';
import { likePost } from '@/app/actions';

export default function LikeButton({ id, likes }) {
  const [shown, addLike] = useOptimistic(
    likes,
    (current) => current + 1
  );
  const [pending, startTransition] = useTransition();

  function handleClick() {
    startTransition(async () => {
      addLike();
      await likePost(id);
    });
  }

  return (
    <button onClick={handleClick} disabled={pending}>
      {shown} likes
    </button>
  );
}`, [
      ['useOptimistic(', 'A temporary value shown while the action runs.'],
      ['addLike()', 'The number goes up immediately.'],
      ['await likePost(id)', 'The action must call refresh() or updateTag so the real likes prop updates.'],
    ]),
    { t: 'hand', text: 'Inside `useTransition` and `useOptimistic` you are doing two different jobs. The transition tracks "is the server still busy?". The optimistic value is a temporary guess shown meanwhile. When the work ends, the guess is dropped and the real data takes over.' },
    { t: 'p', text: 'If the action fails, the optimistic value disappears and the real one returns. Also know that Next.js sends actions from one browser **one at a time**. Do not use them for loading data in parallel.' },

    { t: 'diagram', kind: 'flow', direction: 'row', title: 'Inside a safe action', steps: [
      { label: 'Check the user', sub: 'session', tone: 'red' },
      { label: 'Validate input', sub: 'schema', tone: 'amber' },
      { label: 'Check ownership and write', sub: 'database', tone: 'cyan' },
      { label: 'Refresh cached data', sub: 'updateTag or revalidatePath', tone: 'violet' },
      { label: 'Return or redirect', sub: 'errors as values', tone: 'green' },
    ] },
    { t: 'h', text: 'Editing existing data' },
    { t: 'p', text: 'An edit form is a create form with starting values. The Server Component loads the record, binds its ID to the action and fills `defaultValue`.' },
    code('jsx', 'app/blog/[slug]/edit/page.js', `import { notFound } from 'next/navigation';
import { getPost } from '@/lib/posts';
import { updatePost } from './actions';

export default async function EditPage({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const updateThisPost = updatePost.bind(null, post.id);

  return (
    <form action={updateThisPost}>
      <input name="title" defaultValue={post.title} required />
      <textarea name="body" defaultValue={post.body} required />
      <button>Save changes</button>
    </form>
  );
}`, [
      ['await getPost', 'Load what is being edited. Add a loading.js here.'],
      ['updatePost.bind', 'The action will receive the id, then the form data.'],
      ['defaultValue={post.title}', 'Pre-fill without making the input controlled.'],
    ]),
    { t: 'p', text: 'A hidden input (`<input type="hidden" name="id">`) also works, but its value sits in the HTML where anyone can edit it. With either method the action must check that the current user owns that record.' },
    { t: 'h3', text: 'Cookies inside actions' },
    { t: 'p', text: 'Actions and Route Handlers can write cookies; a page that is only rendering cannot. Setting a cookie in an action re-renders the current page, so the change is visible at once.' },
    code('js', 'app/theme-actions.js', `'use server';

import { cookies } from 'next/headers';

export async function setTheme(formData) {
  const theme = formData.get('theme') === 'dark'
    ? 'dark'
    : 'light';

  const store = await cookies();
  store.set('theme', theme, { path: '/', maxAge: 31536000 });
}`, [
      ["=== 'dark'", 'Accept only known values.'],
      ['store.set', 'Allowed here because this is an action.'],
    ]),

    { t: 'h', text: 'Security: an action is a public door' },
    { t: 'p', text: 'A Server Action is reachable by anyone who sends the right **POST** request (the HTTP method for sending data), even without your page. Hiding a button protects nothing.' },
    code('js', 'The checks every action needs', `'use server';

import { requireUser } from '@/lib/auth';
import { db } from '@/lib/db';
import { updateTag } from 'next/cache';

export async function deletePost(id) {
  const user = await requireUser();

  const result = await db.query(
    'DELETE FROM posts WHERE id = $1 AND author_id = $2',
    [Number(id), user.id]
  );
  if (result.rowCount === 0) {
    throw new Error('Not allowed');
  }

  updateTag('posts');
}`, [
      ['requireUser()', 'Authentication: who are you? Lecture 9 writes this.'],
      ['AND author_id = $2', 'Authorisation: is this yours? Checked inside the query.'],
      ['Number(id)', 'Arguments come from the browser. Treat them as untrusted.'],
      ['rowCount === 0', 'Nothing deleted: wrong ID or not the owner.'],
    ]),
    { t: 'list', items: [
      '**Authenticate and authorise** inside every action.',
      '**Validate** every input, including bound IDs and hidden fields.',
      '**Return only what the UI needs**, never a whole database row.',
      '**Rate limit** (cap how often someone may call) logins and anything that costs money.',
    ] },
    { t: 'p', text: 'Next.js helps by rejecting requests whose origin does not match your site (a defence against **CSRF**, where another website tricks your browser into sending a request) and by limiting the request body to 1 MB by default. Those are helpers, not a replacement for your checks.' },
    { t: 'callout', kind: 'tip', title: 'Search forms', text: 'A search form should change the URL, not mutate data. `<Form action="/search">` from `next/form` navigates to `/search?q=...` without a full reload.' },
    { t: 'table', title: 'Common action mistakes', head: ['Symptom', 'Cause'], rows: [
      ['Action receives nothing', 'Input has no `name`'],
      ['First argument is not the FormData', '`useActionState` or `bind` adds arguments before it'],
      ['Redirect never happens', '`redirect` called inside `try`'],
      ['List does not update', 'No revalidation call, or a wrong tag'],
      ['Form clears after an error', 'Typed values not returned to `defaultValue`'],
    ] },

    { t: 'hand', text: 'Read every action as if a stranger wrote the arguments by hand. Sometimes a stranger does.' },
    { t: 'quiz', q: 'Your delete button only appears for admins. Does the delete action still need an admin check?', options: ['No, hidden buttons cannot be clicked', 'Yes, the action can be called with a direct request', 'Only in development', 'Only if it uses GET'], answer: 1, why: 'The action is a public endpoint. UI visibility is not a security boundary.' },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Write a "new note" action that validates with zod, returns field errors and revalidates the list. Correct result: an empty title shows an error without losing the page, a valid one appears in the list, and the action refuses when no user is logged in, even if called without your form.' },
    { t: 'qa', title: 'Server Action questions', items: [
      { q: 'What is the difference between a Server Function and a Server Action?', a: 'Server Function is any function marked `use server`. It is called a Server Action when used for a form submission or mutation.' },
      { q: 'How do you show validation errors?', a: 'Return them from the action and read them through useActionState.' },
      { q: 'How does the UI update after a mutation?', a: 'Call updateTag, revalidatePath or refresh, or redirect. The response then carries the newly rendered UI in the same round trip.' },
      { q: 'Server Action or Route Handler?', a: 'Actions for mutations from your own UI. Route Handlers when something else needs an HTTP endpoint: a mobile app, a webhook, a third party.' },
    ] },
    { t: 'keypoints', items: [
      "`'use server'` makes a function callable from the browser.",
      'Forms pass a `FormData` object. Inputs need a `name`.',
      '`useActionState` gives the result and pending flag.',
      'Revalidate, then redirect. Keep `redirect` out of `try`.',
      'Authenticate, authorise and validate inside every action.',
    ] },
  ],
};

const routeHandlers = {
  id: 'route-handlers-proxy',
  title: 'Route Handlers and Proxy (Middleware)',
  minutes: 18,
  part: 'Part 3 · Building a Full App',
  summary: 'Build HTTP endpoints, receive webhooks, and run code before a request reaches a page.',
  blocks: [
    { t: 'p', text: 'Pages return screens for people. Sometimes you need to return **data** for programs: a mobile app, another company\'s server, or your own client-side search. That is what **Route Handlers** are for.' },
    { t: 'h', text: 'A thirty-second HTTP refresher' },
    { t: 'p', text: 'A client sends a **request** with a method, a URL, headers and sometimes a body. The server sends back a **response** with a status code and a body, usually **JSON** (a text format that looks like a JavaScript object). An address that programs call is an **endpoint**.' },
    { t: 'table', title: 'The parts you will use', head: ['Method', 'Meaning', 'Typical status'], rows: [
      ['`GET`', 'Read', '200 OK'],
      ['`POST`', 'Create', '201 Created'],
      ['`PUT` / `PATCH`', 'Replace / change', '200 OK'],
      ['`DELETE`', 'Remove', '204 No Content'],
      ['Bad input', '', '400 or 422'],
      ['Not logged in / not allowed', '', '401 / 403'],
      ['Missing thing', '', '404 Not Found'],
    ] },

    { t: 'analogy', title: 'A reception desk', text: 'The proxy is the guard at the building door who sees everyone first and can send them elsewhere. A Route Handler is a specific counter inside that takes a request and hands back data rather than a page.' },
    { t: 'h', text: 'Writing a Route Handler' },
    { t: 'p', text: 'Create a file named `route.js`. Export one function per HTTP method, named after it. The folder path is the URL. A folder cannot hold both `route.js` and `page.js`, so endpoints usually live under `app/api/`.' },
    { t: 'hand', text: 'A page and a handler are two kinds of shop window. `page.js` hands a person a screen. `route.js` hands a program raw data, usually JSON. The file name `route.js` plus the exported method name is the whole routing rule.' },
    code('js', 'app/api/posts/route.js', `import { getPosts, addPost } from '@/lib/posts';

export async function GET(request) {
  const q = request.nextUrl.searchParams.get('q') ?? '';
  const posts = await getPosts();

  return Response.json(
    posts.filter((p) =>
      p.title.toLowerCase().includes(q.toLowerCase())
    )
  );
}

export async function POST(request) {
  let data;
  try {
    data = await request.json();
  } catch {
    return Response.json(
      { error: 'Invalid JSON' }, { status: 400 });
  }

  if (!data?.title) {
    return Response.json(
      { error: 'title is required' }, { status: 422 });
  }

  const post = await addPost({
    slug: String(Date.now()),
    title: data.title,
    body: data.body ?? '',
  });
  return Response.json(post, { status: 201 });
}`, [
      ['export async function GET', 'The function name is the HTTP method.'],
      ['request.nextUrl.searchParams', 'Read ?q= from the URL.'],
      ['Response.json(', 'The standard web Response object.'],
      ['await request.json()', 'Read the body. Throws if it is not valid JSON.'],
      ['!data?.title', 'Validate before you save.'],
      ['status: 201', 'Say clearly what happened.'],
    ]),
    code('bash', 'Try it from a terminal', `curl "http://localhost:3000/api/posts?q=hello"

curl -i -X POST http://localhost:3000/api/posts -d 'oops'`, [
      ['?q=hello', 'curl is a command-line tool that sends requests.'],
    ], `[{"slug":"hello-next","title":"Hello Next","body":"First post"}]

HTTP/1.1 400 Bad Request
{"error":"Invalid JSON"}`),
    { t: 'p', text: 'A method you did not export, such as `PUT` here, automatically gets **405 Method Not Allowed**. The `POST` above has no login check to keep it short. A real one needs it, exactly like a Server Action.' },
    code('js', 'app/api/posts/[id]/route.js', `import { getPost } from '@/lib/posts';

export async function GET(request, { params }) {
  const { id } = await params;
  const post = await getPost(id);

  if (!post) {
    return Response.json(
      { error: 'Not found' }, { status: 404 });
  }
  return Response.json(post);
}`, [
      ['{ params }', 'The second argument holds dynamic segments.'],
      ['await params', 'A Promise here too.'],
    ]),
    { t: 'p', text: '`cookies()` and `headers()` work in handlers too. With Cache Components, a `GET` handler runs per request as soon as it reads the request or fetches data. To cache its data, move the query into a `\'use cache\'` helper, as `getPosts` does.' },

    { t: 'h3', text: 'Updating and deleting' },
    { t: 'p', text: 'Together with the two handlers above, these complete **CRUD** (create, read, update, delete). `requireUser` comes from lecture 9. In an API you answer with a status code instead of redirecting, so we read the session directly.' },
    code('js', 'app/api/todos/[id]/route.js', `import { getApiUser } from '@/lib/api-auth';
import { updateTodo, removeTodo } from '@/lib/todos';

export async function PATCH(request, { params }) {
  const user = await getApiUser();
  if (!user) {
    return Response.json({ error: 'Log in' }, { status: 401 });
  }
  const { id } = await params;
  const { done } = await request.json();

  const todo = await updateTodo(id, user.id, Boolean(done));
  if (!todo) {
    return Response.json({ error: 'Not found' }, { status: 404 });
  }
  return Response.json(todo);
}

export async function DELETE(request, { params }) {
  const user = await getApiUser();
  if (!user) {
    return Response.json({ error: 'Log in' }, { status: 401 });
  }
  const { id } = await params;
  await removeTodo(id, user.id);

  return new Response(null, { status: 204 });
}`, [
      ['getApiUser()', 'Your helper that returns the user or null.'],
      ['user.id', 'Passed into the query so people change only their own rows.'],
      ['status: 404', 'Same answer for missing and not yours, revealing nothing.'],
      ['status: 204', 'Success with an empty body.'],
    ]),
    code('js', 'lib/api-auth.js', `import 'server-only';
import { cookies } from 'next/headers';
import { readSession } from './session';

export async function getApiUser() {
  const store = await cookies();
  const session = await readSession(store.get('session')?.value);

  return session ? { id: session.userId } : null;
}`, [
      ['readSession', 'Verifies the signed cookie. Built in lecture 9.'],
      ['null', 'The handler decides which status code to send.'],
    ]),

    { t: 'h3', text: 'Headers and CORS' },
    code('js', 'A public endpoint another site may read', `const cors = {
  'Access-Control-Allow-Origin': 'https://partner.example.com',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

export async function GET() {
  return Response.json({ ok: true }, { headers: cors });
}

export async function OPTIONS() {
  return new Response(null, { status: 204, headers: cors });
}`, [
      ['Allow-Origin', 'Name the exact site instead of * when you can.'],
      ['function OPTIONS', 'Browsers send this check first for some requests.'],
    ]),

    { t: 'h', text: 'Which tool should I use?' },
    { t: 'table', head: ['You need', 'Use'], rows: [
      ['Show data on a page', 'Fetch in a Server Component'],
      ['Save a form in your own app', 'Server Action'],
      ['Data for a mobile app or partner', 'Route Handler'],
      ['Receive a webhook', 'Route Handler'],
      ['Redirect or rewrite before rendering', 'Proxy'],
    ] },
    { t: 'h3', text: 'Webhooks' },
    { t: 'p', text: 'A **webhook** is a request another system sends you when something happens: a payment succeeded, or an editor published an article in a **CMS** (content management system). Always confirm the sender before acting.' },
    code('js', 'app/api/revalidate/route.js', `import { revalidateTag } from 'next/cache';

export async function POST(request) {
  const secret = request.headers.get('x-webhook-secret');

  if (secret !== process.env.REVALIDATE_SECRET) {
    return Response.json(
      { error: 'Unauthorized' }, { status: 401 });
  }

  revalidateTag('posts', 'max');
  return Response.json({ revalidated: true });
}`, [
      ['x-webhook-secret', 'A shared secret only you and the sender know.'],
      ['status: 401', 'Reject strangers first.'],
      ["revalidateTag('posts', 'max')", 'updateTag is not allowed here. It works in Server Actions only.'],
    ]),
    { t: 'p', text: 'Payment providers usually sign the body instead. Use their library to verify the signature. If another website\'s browser code must call your endpoint, you also need **CORS** headers (the browser rule about which sites may read a response). Same-site calls need nothing.' },

    { t: 'h', text: 'Proxy: code that runs first' },
    { t: 'p', text: 'Sometimes you want to act on a request **before** any page or handler: redirect logged-out users, pick a language, add a header. This is traditionally called **middleware**. In Next.js 16 the file is `proxy.js` and the function is `proxy`. It sits in the project root, beside `app/`, and there is only one.' },
    { t: 'hand', text: 'Proxy is the guard at the building gate: quick to glance at your badge and point you elsewhere. It does not know who may open which drawer inside. The room that holds the data must still check, because a gate check can be misconfigured or bypassed.' },
    code('js', 'proxy.js', `import { NextResponse } from 'next/server';

export function proxy(request) {
  const hasSession = request.cookies.has('session');

  if (!hasSession) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('from', request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*'],
};`, [
      ['function proxy', 'Was named middleware before Next.js 16.'],
      ["cookies.has('session')", 'A quick check only. It does not prove the cookie is genuine.'],
      ["set('from'", 'Remember where the visitor wanted to go.'],
      ['NextResponse.next()', 'Carry on to the page.'],
      ['matcher', 'Run only for /dashboard and everything under it.'],
    ]),
    { t: 'diagram', kind: 'flow', title: 'Order of a request', direction: 'col', steps: [
      { label: 'Request arrives', tone: 'gray' },
      { label: 'Config rules', sub: 'headers, redirects', tone: 'violet' },
      { label: 'proxy.js', sub: 'if matcher fits', tone: 'amber' },
      { label: 'Route', sub: 'page or handler', tone: 'green' },
    ] },
    { t: 'table', title: 'What proxy can return', head: ['Return', 'Effect'], rows: [
      ['`NextResponse.next()`', 'Continue as normal'],
      ['`NextResponse.redirect(url)`', 'Browser goes to a new URL'],
      ['`NextResponse.rewrite(url)`', 'URL stays, other content is served'],
      ['`Response.json(...)`', 'Answer directly'],
    ] },
    { t: 'callout', kind: 'warn', title: 'Proxy is not your security layer', text: 'Use it for fast, cheap checks. Do not query the database there, since it can run for every request including prefetches. Real permission checks belong next to the data. A 2025 vulnerability (CVE-2025-29927) let attackers skip middleware entirely in unpatched apps, which shows why one layer is never enough.' },
    { t: 'p', text: 'Without a `matcher`, proxy runs for every request, including your CSS and images. For fixed redirects, prefer the `redirects()` option in `next.config.mjs`; no code needs to run.' },
    { t: 'h3', text: 'Rewrites, headers and matchers' },
    code('js', 'proxy.js: A/B test and a request ID', `import { NextResponse } from 'next/server';

export function proxy(request) {
  const variant = request.cookies.get('variant')?.value;

  if (request.nextUrl.pathname === '/pricing' && variant === 'b') {
    return NextResponse.rewrite(new URL('/pricing-b', request.url));
  }

  const response = NextResponse.next();
  response.headers.set('x-request-id', crypto.randomUUID());
  return response;
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};`, [
      ['NextResponse.rewrite', 'The address bar still says /pricing.'],
      ['headers.set', 'Adds a header to the response the browser receives.'],
      ['matcher:', 'A pattern meaning every path except the listed ones.'],
    ]),
    { t: 'table', head: ['matcher', 'Runs for'], rows: [
      ["`'/about'`", 'The about path'],
      ["`'/dashboard/:path*'`", 'Dashboard and everything below'],
      ["`'/blog/:slug'`", 'One level under blog'],
      ["`['/a', '/b']`", 'Either one'],
    ] },
    { t: 'p', text: 'Matcher values must be written directly in the file as constants, because Next.js reads them at build time. A variable will be ignored.' },

    { t: 'h3', text: 'Work after the response' },
    { t: 'p', text: 'Logging or sending analytics should not make the user wait. `after()` from `next/server` runs a function once the response has been sent. Use it in pages, actions and handlers. Heavy or must-not-fail jobs belong in a job queue.' },
    code('js', 'Respond first, log later', `import { after } from 'next/server';

export async function POST(request) {
  const order = await saveOrder(await request.json());

  after(() => writeAuditLog(order.id));

  return Response.json(order, { status: 201 });
}`, [
      ['after(', 'Scheduled now, runs after the response.'],
      ['status: 201', 'The client gets this without waiting for the log.'],
    ]),
    { t: 'hand', text: 'If you find yourself writing business logic in proxy.js, stop and move it closer to the data.' },
    { t: 'diagram', kind: 'seq', title: 'A payment webhook', actors: ['Payment company', 'Route Handler', 'Database'], messages: [
      { from: 0, to: 1, text: 'POST /api/webhooks/payment + signature' },
      { from: 1, to: 1, text: 'verify the signature over the raw body' },
      { from: 1, to: 2, text: 'event id already handled? if not, save it' },
      { from: 1, to: 0, text: '200 quickly', dashed: true },
      { from: 1, to: 2, text: 'after(): do the slow work' },
    ] },
    { t: 'h', text: 'Checklist for a solid endpoint' },
    { t: 'steps', items: [
      { title: 'Identify the caller', text: 'Session cookie for your own site, or an API key in a header for other programs.' },
      { title: 'Authorise', text: 'Is this caller allowed to touch this exact record?' },
      { title: 'Validate', text: 'Check types, lengths and ranges. A Zod schema works here too.' },
      { title: 'Do the work', text: 'Catch only the failures you can explain to the caller.' },
      { title: 'Answer clearly', text: 'Correct status code, small JSON body, no stack traces or secrets.' },
    ] },
    { t: 'p', text: 'Test endpoints on their own with curl or a tool such as Postman, including the unhappy paths: no cookie, wrong user, empty body, broken JSON. The REST APIs & Auth topic goes deeper into designing them.' },

    { t: 'quiz', q: 'In a Next.js 16 project, where do you write request-time redirect logic?', options: ['pages/_middleware.js', 'app/proxy/page.js', 'proxy.js in the project root', 'next.config.mjs only'], answer: 2, why: 'The middleware convention was renamed to proxy.js in Next.js 16.' },
    { t: 'quiz', q: 'A partner company needs to fetch your product list over HTTP. What do you build?', options: ['A Server Action', 'A Route Handler', 'A layout', 'A loading.js file'], answer: 1, why: 'Route Handlers give a stable HTTP endpoint for outside consumers.' },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Create `app/api/notes/route.js` with `GET` and `POST`, and test it with `curl -i`. Correct result: `GET` gives 200 with an array, a bad body gives 400, a good one 201, and `curl -X DELETE` gives 405 because you did not export that method.' },
    { t: 'qa', title: 'API and proxy questions', items: [
      { q: 'What are Route Handlers?', a: 'Functions in route.js files, named after HTTP methods, that take a web Request and return a Response.' },
      { q: 'What happened to middleware?', a: 'It was renamed to proxy in Next.js 16. The file is proxy.js, the export is proxy, and it runs on the Node.js runtime.' },
      { q: 'Rewrite vs redirect?', a: 'A redirect tells the browser to request another URL, and the address bar changes. A rewrite serves other content while the URL stays the same.' },
      { q: 'Why not do authorisation only in proxy?', a: 'It is easy to miss a path, it should stay fast, and actions or handlers can be reached in ways your matcher did not expect. Check again where the data is accessed.' },
    ] },
    { t: 'keypoints', items: [
      '`route.js` exports `GET`, `POST` and friends. Return a `Response`.',
      'Validate input and use accurate status codes.',
      'Verify every webhook before acting on it.',
      '`proxy.js` runs before routes. Limit it with `matcher`.',
      'Proxy checks are optimistic. Real checks live next to the data.',
    ] },
  ],
};

const stylingSeo = {
  id: 'styling-images-fonts-seo',
  title: 'Styling, Images, Fonts and SEO',
  minutes: 18,
  part: 'Part 3 · Building a Full App',
  summary: 'Make it look good, load fast and show up properly in search and link previews.',
  blocks: [
    { t: 'p', text: 'A working app that looks plain, jumps around while loading and shares as a bare link does not feel finished. Next.js has built-in tools for each of those.' },
    { t: 'h', text: 'Three ways to style' },
    { t: 'table', head: ['Option', 'How it works', 'Good for'], rows: [
      ['Global CSS', 'Normal CSS for the whole app', 'Resets, base fonts, variables'],
      ['CSS Modules', 'Class names private to one file', 'Component styles'],
      ['Tailwind CSS', 'Small utility classes in JSX', 'Fast UI work, design consistency'],
    ] },
    { t: 'p', text: 'Global CSS is imported once, in the root layout. A **CSS Module** is a file ending in `.module.css`. Next.js renames its classes to unique names, so two files can both use `.card` without clashing.' },
    code('css', 'components/Card.module.css', `.card {
  border: 1px solid #ddd;
  border-radius: 12px;
  padding: 16px;
}

.featured {
  border-color: rebeccapurple;
}`, [['.card', 'Private to whoever imports this file.']]),
    code('jsx', 'components/Card.js', `import styles from './Card.module.css';

export default function Card({ featured, children }) {
  const className = featured
    ? \`\${styles.card} \${styles.featured}\`
    : styles.card;

  return <div className={className}>{children}</div>;
}`, [
      ['import styles', 'An object mapping your names to the generated ones.'],
      ['styles.featured', 'Combine classes with a template string.'],
    ]),
    { t: 'p', text: 'With **Tailwind** you write classes such as `<div className="rounded-xl border p-4">`. `create-next-app` sets it up for you, with `@import \'tailwindcss\';` in `globals.css`. All three options work in Server Components. Some **CSS-in-JS** libraries (styles written in JavaScript at runtime) need extra setup and Client Components, so check before choosing one.' },

    { t: 'h3', text: 'Global styles and Tailwind in practice' },
    code('css', 'app/globals.css', `@import 'tailwindcss';

:root {
  --brand: rebeccapurple;
}

body {
  margin: 0;
  line-height: 1.6;
}

a {
  color: var(--brand);
}`, [
      ["@import 'tailwindcss'", 'Brings in Tailwind. Remove it if you do not use Tailwind.'],
      ['--brand', 'A CSS variable you can reuse in modules too.'],
    ]),
    code('jsx', 'The same card with Tailwind classes', `export default function PostCard({ title, featured }) {
  return (
    <article
      className={\`rounded-xl border p-4 md:p-6 \${
        featured ? 'border-purple-600' : 'border-gray-200'
      }\`}
    >
      <h2 className="text-lg font-semibold">{title}</h2>
    </article>
  );
}`, [
      ['md:p-6', 'A prefix applies the class from medium screens upward.'],
      ['featured ?', 'Write full class names. Tailwind cannot see names you build from pieces.'],
    ]),
    { t: 'callout', kind: 'tip', text: 'Pick one main approach per project. Mixing three styling systems is the quickest way to make a codebase hard to change.' },

    { t: 'analogy', title: 'A tailor', text: 'A plain `img` hands every visitor the same giant suit. `next/image` measures the visitor and sends one that fits, and reserves the space on the hanger so nothing jumps when it arrives.' },
    { t: 'h', text: 'Images' },
    { t: 'p', text: 'Images are usually the heaviest part of a page. The `<Image>` component from `next/image` resizes them per device, serves modern formats and **lazy loads** them (only when they are about to be seen). It also reserves space, so text does not jump. That jump is called **layout shift**.' },
    { t: 'hand', text: 'Why the fuss about width and height? The browser lays out the page before the picture arrives. If it knows the shape, it leaves a gap of the right size. If not, the text jumps down when the image lands, and the reader loses their place.' },
    code('jsx', 'Two kinds of image source', `import Image from 'next/image';
import team from './team.jpg';

export default function About() {
  return (
    <>
      <Image src={team} alt="Our team" placeholder="blur" />

      <Image
        src="/avatar.png"
        alt="Author portrait"
        width={96}
        height={96}
      />
    </>
  );
}`, [
      ["import team from './team.jpg'", 'A static import: Next.js knows the size already.'],
      ['placeholder="blur"', 'Shows a blurred preview while loading.'],
      ['alt="Author portrait"', 'Read by screen readers. Use alt="" for pure decoration.'],
      ['width={96}', 'Required for path or URL strings, to reserve space.'],
    ]),
    code('jsx', 'A large hero that fills its box', `<div style={{ position: 'relative', height: 360 }}>
  <Image
    src="/hero.jpg"
    alt="A developer at a desk"
    fill
    sizes="(max-width: 768px) 100vw, 50vw"
    style={{ objectFit: 'cover' }}
    preload
  />
</div>`, [
      ["position: 'relative'", 'fill needs a positioned parent with a size.'],
      ['sizes=', 'Tells the browser how wide it will be shown, so it picks a small enough file.'],
      ['preload', 'For the one main image at the top. Replaces the old priority prop.'],
    ]),
    { t: 'p', text: 'Images from another domain must be allowed in the config. This stops strangers using your image optimiser for their own files.' },
    code('js', 'next.config.mjs', `const nextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.example.com',
        pathname: '/uploads/**',
      },
    ],
  },
};

export default nextConfig;`, [
      ['remotePatterns', 'The allow list.'],
      ["pathname: '/uploads/**'", 'Be as narrow as you can.'],
    ]),

    { t: 'table', title: 'Image problems', head: ['Symptom', 'Cause and fix'], rows: [
      ['Error about unconfigured host', 'Add the domain to `remotePatterns`'],
      ['`fill` image is invisible', 'Parent has no height or no `position`'],
      ['Huge file on phones', '`sizes` is missing with `fill`'],
      ['Main image appears late', 'Add `preload` or `loading="eager"` to it'],
      ['Stretched picture', 'Use `objectFit` or the true aspect ratio'],
    ] },
    { t: 'p', text: 'Resizing happens on your server (or your host) the first time a size is requested, and the result is cached. Very small icons and logos are usually better as **SVG** files, which are drawings that stay sharp at any size.' },

    { t: 'h', text: 'Fonts and scripts' },
    { t: 'p', text: '`next/font` downloads the font at build time and serves it from your own site. Visitors make no request to Google, and a matched fallback keeps text from shifting.' },
    code('jsx', 'app/layout.js', `import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.className}>
      <body>{children}</body>
    </html>
  );
}`, [
      ["subsets: ['latin']", 'Download only the characters you need.'],
      ['inter.className', 'Apply it once and the whole page uses it.'],
    ]),
    { t: 'quiz', q: 'What does `next/font` do with a Google font?', options: ['Downloads it at build time and serves it from your own site', 'Loads it from Google on every visit', 'Converts the text into images', 'Uses only fonts already on the device'], answer: 0, why: 'Self-hosting at build time avoids a request to a third party from the visitor and helps prevent layout shift.' },
    { t: 'p', text: 'For your own font files use `next/font/local`. For third-party scripts such as analytics, use `<Script>` from `next/script` with `strategy="afterInteractive"` (the default) or `"lazyOnload"`, so they do not hold up your page.' },

    { t: 'diagram', kind: 'flow', direction: 'row', title: 'What happens to one image request', steps: [
      { label: 'Browser', sub: 'picks a width from srcset', tone: 'cyan' },
      { label: '/_next/image', sub: 'asks for that width and quality', tone: 'violet' },
      { label: 'Optimiser', sub: 'resizes and converts, once', tone: 'amber' },
      { label: 'Cache', sub: 'next visitor gets it at once', tone: 'green' },
    ] },
    { t: 'h', text: 'Metadata and SEO' },
    { t: 'p', text: '**Metadata** is information about a page held in its `<head>`: the tab title, the description under a search result, the picture in a shared link. Export a `metadata` object for fixed values.' },
    { t: 'diagram', kind: 'seq', title: 'What happens when someone shares your link', actors: ['Person', 'Chat app', 'Your site'], messages: [{ from: 0, to: 1, text: 'pastes the URL' }, { from: 1, to: 2, text: 'requests the page' }, { from: 2, to: 1, text: 'HTML with title and Open Graph tags', dashed: true }, { from: 1, to: 2, text: 'requests the og:image' }, { from: 1, to: 0, text: 'shows a preview card', dashed: true }], caption: 'The preview is built from tags in your HTML, not from how the page looks on screen.' },
    code('js', 'app/layout.js (metadata part)', `export const metadata = {
  metadataBase: new URL('https://devblog.example.com'),
  title: {
    default: 'DevBlog',
    template: '%s | DevBlog',
  },
  description: 'Notes from a learning developer',
};`, [
      ['metadataBase', 'Turns relative image paths into full URLs.'],
      ['default:', 'Used when a page sets no title.'],
      ['template:', "A child title 'About' becomes 'About | DevBlog'."],
    ]),
    { t: 'p', text: 'When the values depend on data, export an async `generateMetadata` function. Your cached `getPost` is reused, so this costs no extra query.' },
    code('js', 'app/blog/[slug]/page.js (metadata part)', `export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) return { title: 'Post not found' };

  return {
    title: post.title,
    description: post.body.slice(0, 150),
    openGraph: { title: post.title, type: 'article' },
  };
}`, [
      ['generateMetadata', 'Same params as the page. Server only.'],
      ['openGraph', 'Open Graph tags control link previews on social apps and chat.'],
    ]),
    { t: 'p', text: 'Some metadata is just a file with a special name in `app/`.' },
    { t: 'table', title: 'File conventions', head: ['File', 'Produces'], rows: [
      ['`favicon.ico`, `icon.png`', 'Tab and app icons'],
      ['`opengraph-image.png` or `.js`', 'Link preview picture'],
      ['`sitemap.js`', '`/sitemap.xml`, a list of your pages for search engines'],
      ['`robots.js`', '`/robots.txt`, which paths crawlers may visit'],
    ] },
    code('js', 'app/sitemap.js', `import { getPosts } from '@/lib/posts';

const site = 'https://devblog.example.com';

export default async function sitemap() {
  const posts = await getPosts();

  return [
    { url: site },
    ...posts.map((p) => ({ url: \`\${site}/blog/\${p.slug}\` })),
  ];
}`, [
      ['getPosts()', 'Built from the same data as your pages.'],
      ['url:', 'Always full URLs.'],
    ]),
    code('jsx', 'app/blog/[slug]/opengraph-image.js', `import { ImageResponse } from 'next/og';
import { getPost } from '@/lib/posts';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);

  return new ImageResponse(
    <div style={{ display: 'flex', width: '100%',
      height: '100%', alignItems: 'center',
      justifyContent: 'center', fontSize: 64,
      background: 'white' }}>
      {post?.title ?? 'DevBlog'}
    </div>,
    size
  );
}`, [
      ['ImageResponse', 'Turns simple JSX into a PNG.'],
      ["display: 'flex'", 'Only a subset of CSS works here, mainly flexbox.'],
    ]),
    { t: 'hand', text: 'A **JSON-LD** block, coming up shortly, and these metadata files are notes written for machines. Visitors never see them. Search engines and chat apps read them to understand what your page is, much like the label on a parcel.' },
    code('js', 'app/robots.js', `export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: '/dashboard',
    },
    sitemap: 'https://devblog.example.com/sitemap.xml',
  };
}`, [
      ["userAgent: '*'", 'Applies to all crawlers.'],
      ['disallow', 'A polite request, not protection. Private pages still need login.'],
    ], `User-Agent: *
Allow: /
Disallow: /dashboard

Sitemap: https://devblog.example.com/sitemap.xml`),
    { t: 'h3', text: 'Structured data and viewport' },
    code('jsx', 'JSON-LD inside a post page', `export default function ArticleData({ post }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\\\\u003c'),
      }}
    />
  );
}`, [
      ["'@type'", 'Tells search engines what kind of thing this is.'],
      ['dangerouslySetInnerHTML', 'Inserts raw text, so you must make it safe.'],
      ['.replace(/</g', 'Stops a title from closing the script tag and injecting code.'],
    ]),
    { t: 'p', text: 'Browser appearance settings such as the toolbar colour use a separate export, `export const viewport = { themeColor: \'#663399\' }`, not the `metadata` object.' },
    { t: 'table', title: 'What affects how a link looks', head: ['Where it shows', 'Comes from'], rows: [
      ['Browser tab', '`title` and the icon files'],
      ['Search result', '`title` and `description`'],
      ['Chat or social preview', '`openGraph` fields and the OG image'],
    ] },

    { t: 'callout', kind: 'tip', title: 'SEO checklist', text: 'Unique title and description per page, one clear `<h1>`, real `<Link>` anchors, descriptive `alt` text, a sitemap, and fast loading. For rich search results you can add **JSON-LD**, a structured data script describing the article or product; escape `<` characters when you build it from user data.' },
    { t: 'hand', text: 'Paste your link into a chat app before launch. A missing preview image is very easy to spot there.' },
    { t: 'h', text: 'Third-party scripts' },
    code('jsx', 'Loading analytics without blocking', `import Script from 'next/script';

export default function Analytics() {
  return (
    <Script
      src="https://analytics.example.com/script.js"
      strategy="lazyOnload"
    />
  );
}`, [
      ['next/script', 'Loads each script once, even across navigations.'],
      ['lazyOnload', 'Waits until the browser is idle after loading.'],
    ]),
    { t: 'table', title: 'Script strategies', head: ['strategy', 'Loads', 'Use for'], rows: [
      ['`beforeInteractive`', 'Before the app hydrates', 'Rare critical scripts, in the root layout'],
      ['`afterInteractive`', 'Soon after (default)', 'Analytics, tag managers'],
      ['`lazyOnload`', 'When idle', 'Chat widgets'],
    ] },
    { t: 'p', text: 'Every third-party script costs speed and can read what is on your page. Add only what you truly need, and check your Web Vitals (lecture 10) before and after.' },
    { t: 'h3', text: 'Accessibility is part of polish' },
    { t: 'list', items: [
      'Use real `<button>` and `<Link>` elements, so the keyboard works.',
      'Keep headings in order and set `lang` on `<html>`.',
      'Give every input a label and make focus visible.',
      'Check colour contrast in both light and dark designs.',
    ] },

    { t: 'h', text: 'A launch pass over one page' },
    { t: 'table', head: ['Check', 'How to test it'], rows: [
      ['Layout on a small screen', 'Device toolbar in DevTools, then a real phone'],
      ['Nothing jumps while loading', 'Throttle the network and watch'],
      ['Keyboard use', 'Tab through every link and button'],
      ['Tab title and description', 'View Source and look in the head'],
      ['Link preview', 'Share the deployed URL in a chat'],
      ['Sitemap and robots', 'Open `/sitemap.xml` and `/robots.txt`'],
    ] },
    { t: 'p', text: 'Run Lighthouse on the production build, not the dev server. Treat its score as a list of hints. A fast page that real people can read and use matters more than a perfect number.' },

    { t: 'quiz', q: 'Why does `<Image>` need width and height for a string source?', options: ['To rotate the image', 'To reserve space and prevent layout shift', 'Because CSS cannot size images', 'To pick the file name'], answer: 1, why: 'The browser can lay out the page before the image arrives, so nothing jumps.' },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Add a `next/image` hero, a `next/font` font and `generateMetadata` to one page. Correct result: the text does not jump while loading, the image request in the Network tab is resized for your screen, and "View source" shows the page\'s own title and description.' },
    { t: 'qa', title: 'Frontend polish questions', items: [
      { q: 'What does next/image optimise?', a: 'File size per device, modern formats, lazy loading and reserved space against layout shift.' },
      { q: 'How do you set a dynamic page title?', a: 'Export generateMetadata and return an object with title, using the route params.' },
      { q: 'Why next/font over a Google Fonts link tag?', a: 'The font is self-hosted, there is no extra third-party request, and fallback metrics reduce layout shift.' },
    ] },
    { t: 'keypoints', items: [
      'Global CSS for the base, CSS Modules or Tailwind for components.',
      'Use `<Image>` with real `alt` text and correct sizing.',
      '`next/font` self-hosts fonts.',
      '`metadata` for fixed values, `generateMetadata` for data.',
      '`sitemap.js`, `robots.js` and `opengraph-image` are file conventions.',
    ] },
  ],
};

const authDatabase = {
  id: 'auth-database',
  title: 'Database Access and Authentication',
  minutes: 23,
  part: 'Part 4 · Production',
  summary: 'Connect PostgreSQL safely, sign users up, keep them logged in and protect their data.',
  blocks: [
    { t: 'p', text: 'This is where your app becomes a real product. Because Server Components and Server Actions run on the server, you can talk to a database from the same project. The flip side: security is now your job.' },
    { t: 'h', text: 'Connecting to PostgreSQL' },
    { t: 'p', text: 'A **database** stores data permanently in tables of rows and columns. We use **PostgreSQL** and **SQL**, its query language (the SQL & PostgreSQL topic teaches both). Run it locally or use a hosted service, then put its address, the **connection string**, in `.env.local`.' },
    code('bash', 'Install and configure', `npm install pg bcryptjs jose

# .env.local
DATABASE_URL=postgres://app:secret@localhost:5432/devblog
SESSION_SECRET=paste-a-long-random-value-here`, [
      ['npm install', 'pg talks to Postgres, bcryptjs hashes passwords, jose signs sessions.'],
      ['SESSION_SECRET', 'Generate one with: openssl rand -base64 32'],
    ]),
    code('sql', 'schema.sql', `CREATE TABLE users (
  id            SERIAL PRIMARY KEY,
  email         TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL
);

CREATE TABLE posts (
  id        SERIAL PRIMARY KEY,
  slug      TEXT NOT NULL UNIQUE,
  title     TEXT NOT NULL,
  body      TEXT NOT NULL,
  author_id INTEGER NOT NULL REFERENCES users(id)
);`, [
      ['UNIQUE', 'The database itself refuses two accounts with one email.'],
      ['password_hash', 'Never a column that holds the real password.'],
      ['REFERENCES users(id)', 'Every post has an owner. We use this for permissions.'],
    ]),
    code('js', 'lib/db.js', `import 'server-only';
import { Pool } from 'pg';

export const db =
  globalThis.pgPool ??
  new Pool({ connectionString: process.env.DATABASE_URL });

if (process.env.NODE_ENV !== 'production') {
  globalThis.pgPool = db;
}`, [
      ["'server-only'", 'The build fails if browser code ever imports this.'],
      ['new Pool', 'A pool reuses a few connections instead of opening one per query.'],
      ['globalThis.pgPool', 'Stops hot reloading from creating a new pool on every save.'],
    ]),
    { t: 'callout', kind: 'warn', title: 'Never build SQL with string joining', text: 'Write `db.query(\'... WHERE email = $1\', [email])`. If you glue user text into the SQL, someone can type SQL of their own. That attack is **SQL injection**.' },
    { t: 'p', text: 'Many teams use an **ORM** (a library that lets you query with JavaScript objects) such as Prisma or Drizzle. The ideas here are the same. Serverless hosting can open many instances at once, so use your database provider\'s pooled connection string there.' },

    { t: 'h', text: 'Authentication and authorisation' },
    { t: 'table', head: ['Term', 'Question', 'Failure'], rows: [
      ['**Authentication**', 'Who are you?', '401 Unauthorized'],
      ['**Authorisation**', 'Are you allowed to do this?', '403 Forbidden'],
    ] },
    { t: 'p', text: 'We will build a small version so you understand the moving parts. A password is stored as a **hash**: a one-way scramble. At login you hash the attempt and compare. bcrypt is deliberately slow, which makes guessing expensive.' },
    { t: 'hand', text: 'A **hash** is a meat grinder: easy to go one way, no way back. At login you do not "decode" the stored value. You grind the password just typed the same way and check the results match. So even you cannot tell a user their password.' },
    { t: 'p', text: 'After login, the browser needs proof on later requests. We give it a **session** cookie containing a signed **token** (a **JWT**, JSON Web Token). *Signed* means nobody can change it without the secret. It is not encrypted, so anyone holding it can read it. Put only an ID inside.' },
    { t: 'diagram', kind: 'seq', title: 'Login and a later request', actors: ['Browser', 'Server', 'Database'], messages: [
      { from: 0, to: 1, text: 'Email + password' },
      { from: 1, to: 2, text: 'Find user by email' },
      { from: 2, to: 1, text: 'Row with hash', dashed: true },
      { from: 1, to: 0, text: 'Set signed cookie', dashed: true },
      { from: 0, to: 1, text: 'GET /dashboard + cookie' },
      { from: 1, to: 2, text: 'Query that user data' },
    ] },
    { t: 'hand', text: 'The signed cookie is a wristband with a tamper seal. Anyone can **read** what is written on it, but changing it breaks the seal and the server refuses it. So put a user id in it, never a secret.' },
    code('js', 'lib/session.js', `import 'server-only';
import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';

const key = new TextEncoder().encode(process.env.SESSION_SECRET);

export async function createSession(userId) {
  const token = await new SignJWT({ userId })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(key);

  const store = await cookies();
  store.set('session', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function readSession(token) {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, key, {
      algorithms: ['HS256'],
    });
    return payload;
  } catch {
    return null;
  }
}

export async function deleteSession() {
  const store = await cookies();
  store.delete('session');
}`, [
      ['new SignJWT', 'Creates the signed token.'],
      ['httpOnly', 'JavaScript in the page cannot read the cookie.'],
      ['secure:', 'Sent over HTTPS only in production.'],
      ['sameSite', 'Not sent with most requests started by other sites.'],
      ['await jwtVerify', 'Rejects edited or expired tokens.'],
    ]),
    code('js', 'app/(auth)/actions.js', `'use server';

import bcrypt from 'bcryptjs';
import { redirect } from 'next/navigation';
import { db } from '@/lib/db';
import { createSession, deleteSession } from '@/lib/session';

export async function signup(prevState, formData) {
  const email = String(formData.get('email')).toLowerCase();
  const password = String(formData.get('password'));

  if (password.length < 8) {
    return { message: 'Use at least 8 characters' };
  }

  const hash = await bcrypt.hash(password, 10);
  const { rows } = await db.query(
    \`INSERT INTO users (email, password_hash)
     VALUES ($1, $2)
     ON CONFLICT (email) DO NOTHING RETURNING id\`,
    [email, hash]
  );
  if (!rows[0]) return { message: 'Email already registered' };

  await createSession(rows[0].id);
  redirect('/dashboard');
}

export async function login(prevState, formData) {
  const email = String(formData.get('email')).toLowerCase();
  const password = String(formData.get('password'));

  const { rows } = await db.query(
    'SELECT id, password_hash FROM users WHERE email = $1',
    [email]
  );
  const user = rows[0];
  const ok =
    user && (await bcrypt.compare(password, user.password_hash));

  if (!ok) return { message: 'Wrong email or password' };

  await createSession(user.id);
  redirect('/dashboard');
}

export async function logout() {
  await deleteSession();
  redirect('/login');
}`, [
      ['bcrypt.hash', 'Only the hash is saved.'],
      ['ON CONFLICT', 'No row comes back if the email is taken.'],
      ['bcrypt.compare', 'Checks the attempt against the stored hash.'],
      ["'Wrong email or password'", 'Same message for both, so nobody can discover which emails exist.'],
    ]),
    { t: 'p', text: 'The login form is the same shape as the form in lecture 6: `useActionState(login, null)`, two inputs with `name="email"` and `name="password"`, and `state?.message` for errors.' },

    { t: 'diagram', kind: 'layers', title: 'Where the checks sit', layers: [
      { label: 'Proxy', sub: 'quick redirect if there is no cookie: convenience only', tone: 'gray' },
      { label: 'Page or action', sub: 'calls the shared check', tone: 'cyan' },
      { label: 'Data access function', sub: 'verifies the session and filters by owner: the real guard', tone: 'violet' },
      { label: 'Database', sub: 'returns only that user’s rows', tone: 'green' },
    ] },
    { t: 'h', text: 'One place that checks the user' },
    { t: 'p', text: 'Do not repeat cookie code everywhere. Write one function and call it wherever private data is touched. A folder of such functions is often called a **Data Access Layer** (DAL).' },
    code('js', 'lib/auth.js', `import 'server-only';
import { cache } from 'react';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { readSession } from './session';

export const requireUser = cache(async () => {
  const store = await cookies();
  const session = await readSession(store.get('session')?.value);

  if (!session) redirect('/login');

  return { id: session.userId };
});`, [
      ['cache(', 'Several components can call it, but it runs once per page render.'],
      ['await readSession', 'Verifies the signature, not just that a cookie exists.'],
      ["redirect('/login')", 'Code after this line only runs for signed-in users.'],
    ]),
    code('jsx', 'app/dashboard/page.js', `import { Suspense } from 'react';
import { requireUser } from '@/lib/auth';
import { db } from '@/lib/db';

export default function DashboardPage() {
  return (
    <>
      <h1>Dashboard</h1>
      <Suspense fallback={<p>Loading your posts...</p>}>
        <MyPosts />
      </Suspense>
    </>
  );
}

async function MyPosts() {
  const user = await requireUser();
  const { rows } = await db.query(
    'SELECT id, title FROM posts WHERE author_id = $1',
    [user.id]
  );

  return (
    <ul>
      {rows.map((p) => <li key={p.id}>{p.title}</li>)}
    </ul>
  );
}`, [
      ['<Suspense', 'Reading cookies is request-time work.'],
      ['requireUser()', 'Check before touching data.'],
      ['author_id = $1', 'Each user sees only their own rows.'],
    ]),
    { t: 'table', title: 'Where should checks live?', head: ['Place', 'Good for', 'Enough alone?'], rows: [
      ['Proxy', 'Early redirect', 'No'],
      ['Layout', 'Showing a user menu', 'No, it does not re-run on navigation'],
      ['Page / component', 'What to display', 'For that content'],
      ['Data functions', 'Every read', 'Yes, strongest place'],
      ['Actions and handlers', 'Every write', 'Required in each one'],
    ] },
    { t: 'p', text: 'For **ownership**, add the user ID to the query, as `deletePost` did in lecture 6. Without it, a user could change an ID and reach someone else\'s record. For **roles** such as admin, read the role from the database and check it in the same functions.' },
    { t: 'callout', kind: 'mistake', title: 'Leaking columns', text: '`SELECT *` followed by passing the row to a Client Component can send `password_hash` to the browser. Select only the columns you show. A trimmed object made for the UI is called a **DTO** (data transfer object).' },
    { t: 'h', text: 'The forms and the logout button' },
    code('jsx', 'app/(auth)/login/page.js', `'use client';

import { useActionState } from 'react';
import { login } from '../actions';

export default function LoginPage() {
  const [state, action, pending] = useActionState(login, null);

  return (
    <form action={action}>
      <label>
        Email
        <input name="email" type="email" required />
      </label>
      <label>
        Password
        <input name="password" type="password" required />
      </label>
      {state?.message && <p role="alert">{state.message}</p>}
      <button disabled={pending}>Log in</button>
    </form>
  );
}`, [
      ["from '../actions'", 'The (auth) group keeps these together without changing the URL.'],
      ['type="password"', 'Hides what is typed. The server still validates.'],
      ['role="alert"', 'Screen readers announce the error.'],
    ]),
    code('jsx', 'components/LogoutButton.js', `import { logout } from '@/app/(auth)/actions';

export default function LogoutButton() {
  return (
    <form action={logout}>
      <button>Log out</button>
    </form>
  );
}`, [['<form action={logout}>', 'A POST, not a link. Prefetching a logout link could sign people out.']]),
    { t: 'h3', text: 'Roles' },
    code('js', 'lib/auth.js (add below requireUser)', `export async function requireAdmin() {
  const user = await requireUser();
  const { rows } = await db.query(
    'SELECT role FROM users WHERE id = $1',
    [user.id]
  );

  if (rows[0]?.role !== 'admin') {
    throw new Error('Forbidden');
  }
  return user;
}`, [
      ['requireUser()', 'Authentication first.'],
      ['SELECT role', 'Read it fresh. Add a role column and import db for this.'],
      ["!== 'admin'", 'Deny unless clearly allowed.'],
    ]),
    { t: 'table', title: 'Threats and your defence', head: ['Threat', 'Defence'], rows: [
      ['SQL injection', 'Placeholders such as `$1`'],
      ['Password guessing', 'Rate limiting and slow hashing'],
      ['Stolen cookie via script', '`httpOnly`, and never render raw user HTML'],
      ['Forged requests from other sites', '`sameSite` and the action origin check'],
      ['Reading other people\'s data', 'Ownership filter in every query'],
    ] },

    { t: 'h', text: 'In real projects' },
    { t: 'p', text: 'Password reset, email verification, social login and rate limiting are a lot to get right. Most teams use an auth library or service such as Better Auth, Auth.js or Clerk. Signed cookies also cannot be cancelled before they expire. If you need "log out everywhere", store sessions in a database table and check them there.' },
    { t: 'analogy', title: 'Wristband at an event', text: 'Authentication is showing your ticket at the gate and getting a wristband. The session cookie is the wristband. Authorisation is the guard at the backstage door checking its colour. A wristband gets you in, not everywhere.' },
    { t: 'hand', text: 'Test with two accounts. Try to open and delete user A data while logged in as user B.' },
    { t: 'quiz', q: 'Why is checking auth only in `app/dashboard/layout.js` risky?', options: ['Layouts cannot read cookies', 'Layouts do not re-run on every navigation and do not guard actions or data', 'It makes CSS fail', 'Layouts run in the browser'], answer: 1, why: 'The check must sit next to the data and inside every action.' },
    { t: 'quiz', q: 'What does signing a JWT guarantee?', options: ['Nobody can read it', 'It cannot be changed without the secret', 'It never expires', 'It is stored in the database'], answer: 1, why: 'A signature protects integrity. The contents remain readable.' },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Protect `/dashboard` and a "delete note" action with the same session check. Correct result: logged out, the page redirects to login and the action fails; logged in as user A, deleting user B\'s note id changes nothing.' },
    { t: 'qa', title: 'Auth and data questions', items: [
      { q: 'Why hash passwords instead of encrypting them?', a: 'Encryption can be reversed with the key. A password hash cannot be reversed, so a leaked database does not reveal passwords directly.' },
      { q: 'Why HttpOnly cookies instead of localStorage?', a: 'Page scripts cannot read an HttpOnly cookie, so an injected script cannot steal the token.' },
      { q: 'Stateless vs database sessions?', a: 'Stateless keeps data in a signed cookie: fast, but hard to revoke. Database sessions store an ID in the cookie and can be cancelled at any time.' },
      { q: 'How do you avoid too many database connections?', a: 'Use one pool per server process, reuse it across hot reloads, and use a pooled endpoint on serverless hosts.' },
    ] },
    { t: 'keypoints', items: [
      'Keep database code in server-only files and use placeholders.',
      'Store password hashes, never passwords.',
      'Session cookies: HttpOnly, Secure, SameSite, with an expiry.',
      'Check the user next to the data and in every action.',
      'Prefer a proven auth library for production.',
    ] },
  ],
};

const deployment = {
  id: 'deployment-performance',
  title: 'Deployment and Performance',
  minutes: 19,
  part: 'Part 4 · Production',
  summary: 'Build, ship, configure secrets and keep the app fast for real users.',
  blocks: [
    { t: 'p', text: 'An app on your laptop helps nobody. **Deploying** means running it on a server that others can reach. Before that, make sure the production build is healthy.' },
    { t: 'steps', items: [
      { title: 'Lint', text: '`npm run lint`. Since Next.js 16 the build no longer runs the linter for you.' },
      { title: 'Build', text: '`npm run build`. Fix every error and read the route table.' },
      { title: 'Try it', text: '`npm run start` and click through the app as a user.' },
      { title: 'Commit', text: 'Push to GitHub. Confirm `.env` files are ignored.' },
    ] },
    { t: 'analogy', title: 'Opening a shop', text: 'Development is cooking in your own kitchen. The build is preparing and packing everything in advance. Hosting is the shop that stays open. Measuring is watching real customers to see where they wait.' },
    { t: 'h', text: 'Where to host' },
    { t: 'table', head: ['Option', 'Features', 'Choose it when'], rows: [
      ['Vercel', 'All', 'You want the least setup'],
      ['Node.js server', 'All', 'You manage a server or platform'],
      ['Docker container', 'All', 'Your company runs containers'],
      ['Static export', 'Limited', 'Pure static files, no server'],
    ] },
    { t: 'p', text: '**Vercel** is the company behind Next.js. Import your GitHub repository, add environment variables, and deploy. Every pull request gets its own **preview** URL. Other platforms such as Netlify, Cloudflare and Render also host Next.js, with feature support that varies, so check their documentation.' },
    { t: 'p', text: 'A **static export** (`output: \'export\'`) writes plain HTML files. There is no server, so features such as Server Actions, proxy, ISR and the default image optimisation are not available.' },
    { t: 'h', text: 'Self-hosting with Docker' },
    { t: 'p', text: '**Docker** packages an app with everything it needs into an **image**, which runs as a **container** on any machine. Setting `output: \'standalone\'` in your config makes the build collect only the files needed to run.' },
    code('dockerfile', 'Dockerfile', `FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production HOSTNAME=0.0.0.0 PORT=3000
COPY --from=build /app/public ./public
COPY --from=build /app/.next/standalone ./
COPY --from=build /app/.next/static ./.next/static
USER node
EXPOSE 3000
CMD ["node", "server.js"]`, [
      ['AS build', 'First stage: has all the tools needed to build.'],
      ['npm ci', 'Installs exactly what package-lock.json lists.'],
      ['.next/standalone', 'The minimal server produced by the build.'],
      ['.next/static', 'Not included in standalone, so copy it yourself.'],
      ['USER node', 'Do not run as the administrator account.'],
    ]),
    { t: 'p', text: 'Add a `.dockerignore` listing `node_modules`, `.next` and `.env*` so local files and secrets stay out of the image. Also note that anything prerendered runs during the build, so the data it needs must be reachable then.' },

    { t: 'h3', text: 'Deploying to Vercel, step by step' },
    { t: 'steps', items: [
      { title: 'Push to GitHub', text: 'Check that `node_modules`, `.next` and `.env.local` are not in the repository.' },
      { title: 'Create a hosted database', text: 'Run your `schema.sql` on it and copy the pooled connection string.' },
      { title: 'Import the repository', text: 'The platform detects Next.js and sets the build command.' },
      { title: 'Add variables', text: '`DATABASE_URL`, `SESSION_SECRET` and any public ones.' },
      { title: 'Deploy and test', text: 'Sign up, log in, create and delete on the live URL.' },
    ] },
    { t: 'p', text: 'If the build fails only on the host, compare the Node.js version, look for a missing environment variable, and check file name capitals. Your laptop may treat `Card.js` and `card.js` as the same file while a Linux server does not.' },
    { t: 'h3', text: 'Running on your own server' },
    { t: 'p', text: 'With a plain Node.js server, put a **reverse proxy** (a front server such as Nginx that receives traffic and forwards it) in front for HTTPS and request limits. Make sure it does not buffer responses, or streaming will arrive all at once. This is a different thing from `proxy.js`.' },

    { t: 'h3', text: 'Static export in practice' },
    code('js', 'next.config.mjs for a static site', `const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
};

export default nextConfig;`, [
      ["output: 'export'", 'npm run build now writes plain files into the out folder.'],
      ['unoptimized', 'There is no server to resize images, so serve them as they are.'],
    ]),
    { t: 'p', text: 'Upload the `out` folder to any static host, for example GitHub Pages or an object storage bucket. This config leaves out Cache Components on purpose, to keep the example small. Choose static export for documentation or a portfolio, not for an app with accounts handled by your Next.js server.' },

    { t: 'h', text: 'Environment variables in production' },
    { t: 'table', head: ['Variable', 'Read when', 'Change needs'], rows: [
      ['`DATABASE_URL`', 'At runtime, on the server', 'A restart'],
      ['`NEXT_PUBLIC_*`', 'Copied in during build', 'A new build'],
    ] },
    { t: 'hand', text: '`NEXT_PUBLIC_` values are **printed into** the JavaScript while building, like a date stamped on a package. Changing the server setting later does not re-stamp what was already shipped, so you must build again. And anything stamped there is public.' },
    { t: 'p', text: 'Set secrets in your host\'s settings, not in files you commit. Use different values for preview and production.' },
    { t: 'callout', kind: 'info', title: 'Running several servers', text: "The default caches live in each server's memory, so servers can disagree after an update. Configure a shared cache handler, and set `NEXT_SERVER_ACTIONS_ENCRYPTION_KEY` to the same value everywhere." },

    { t: 'h', text: 'Measuring performance' },
    { t: 'p', text: 'Do not guess. Google\'s **Core Web Vitals** are three measurements of how a page feels. Lighthouse in Chrome DevTools gives a lab report; real-user data matters most.' },
    { t: 'table', title: 'Core Web Vitals', head: ['Metric', 'Measures', 'Good'], rows: [
      ['**LCP**', 'When the largest content appears', '2.5 s or less'],
      ['**INP**', 'Delay after a user interaction', '200 ms or less'],
      ['**CLS**', 'How much the layout jumps', '0.1 or less'],
    ] },
    { t: 'hand', text: 'Three plain questions: **LCP**, "how soon do I see the main thing?". **INP**, "when I tap, how soon does it react?". **CLS**, "does stuff jump around while I am reading?". Fix whichever question gets the worst answer first.' },
    { t: 'table', title: 'Symptom to fix', head: ['Problem', 'First things to try'], rows: [
      ['Slow first byte', 'Cache data, add Suspense, put server near the database'],
      ['Poor LCP', '`preload` the hero image, set `sizes`'],
      ['Poor INP', "Less client JavaScript, smaller `'use client'` areas"],
      ['Poor CLS', 'Image sizes, `next/font`, skeletons that match'],
      ['Slow navigation', '`<Link>`, `loading.js`, cache shared data'],
    ] },
    { t: 'h', text: 'Shrinking the JavaScript' },
    { t: 'p', text: 'The cheapest code is the code you never send. Keep components on the server, and load heavy client widgets only when needed with `next/dynamic`.' },
    { t: 'quiz', q: 'Which change usually reduces the JavaScript a visitor downloads?', options: ['Adding `\'use client\'` to the root layout', 'Keeping components on the server and moving `\'use client\'` to small leaf parts', 'Using more third-party scripts', 'Disabling image optimisation'], answer: 1, why: 'Server Component code is not sent to the browser. A client boundary high in the tree drags everything it imports into the bundle.' },
    code('jsx', 'components/Report.js', `'use client';

import dynamic from 'next/dynamic';
import { useState } from 'react';

const Chart = dynamic(() => import('./Chart'), {
  loading: () => <p>Loading chart...</p>,
});

export default function Report({ data }) {
  const [show, setShow] = useState(false);

  return (
    <>
      <button onClick={() => setShow(true)}>Show chart</button>
      {show && <Chart data={data} />}
    </>
  );
}`, [
      ['dynamic(', 'The chart code is split into its own file.'],
      ['loading:', 'Shown while that file downloads.'],
      ['{show && <Chart', 'Nothing is downloaded until the user asks.'],
    ]),
    code('bash', 'See what is in your bundle', `npx next analyze`, [
      ['next analyze', 'Opens an interactive map of what each route ships.'],
    ]),
    { t: 'p', text: 'You can also turn on the **React Compiler** (`reactCompiler: true`, after installing `babel-plugin-react-compiler`), which adds memoization automatically so you write fewer `useMemo` calls.' },

    { t: 'h', text: 'Watching a live app' },
    code('js', 'instrumentation.js (project root)', `export function register() {
  console.log('Server instance started');
}

export async function onRequestError(error, request, context) {
  console.error('Request failed', {
    path: request.path,
    route: context.routePath,
    digest: error.digest,
  });
}`, [
      ['register', 'Runs once when a server instance starts. Set up monitoring here.'],
      ['onRequestError', 'Called for server errors. Send these to your error service.'],
      ['error.digest', 'The same ID your error page can show to users.'],
    ]),
    code('jsx', 'components/WebVitals.js', `'use client';

import { useReportWebVitals } from 'next/web-vitals';

function report(metric) {
  navigator.sendBeacon('/api/vitals', JSON.stringify(metric));
}

export default function WebVitals() {
  useReportWebVitals(report);
  return null;
}`, [
      ['function report', 'Defined outside the component so it is not recreated.'],
      ['sendBeacon', 'Sends data without delaying the page. Add a handler for /api/vitals.'],
      ['return null', 'Render it once in the root layout.'],
    ]),
    code('js', 'next.config.mjs: security headers', `const nextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'same-origin' },
          { key: 'X-Frame-Options', value: 'DENY' },
        ],
      },
    ];
  },
};

export default nextConfig;`, [
      ["source: '/(.*)'", 'Apply to every path.'],
      ['nosniff', 'The browser must not guess file types.'],
      ["value: 'DENY'", 'Other sites cannot place yours in a frame.'],
    ]),
    { t: 'h3', text: 'A basic automated check' },
    code('yaml', '.github/workflows/ci.yml', `name: CI
on: [pull_request]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - run: npm ci
      - run: npm run lint
      - run: npm run build`, [
      ['pull_request', 'Runs for every proposed change. See the Git & GitHub topic.'],
      ['npm run build', 'A broken build is caught before it is merged.'],
    ]),
    { t: 'p', text: 'This is **CI** (continuous integration): a service runs your checks automatically. If your build reads a database for prerendered pages, give the job a test database and the matching variables.' },

    { t: 'h3', text: 'Testing a Next.js app' },
    { t: 'p', text: 'A build proves the code compiles, not that it works. Two kinds of test are common. **Vitest** or Jest runs small checks on functions and on Client or synchronous Server Components. **Playwright** drives a real browser against the running app, which is the recommended way to check `async` Server Components and whole flows.' },
    { t: 'codetabs', tabs: [
      { label: 'Unit (Vitest)', lang: 'js', code: `// lib/slug.test.js
import { expect, test } from 'vitest';
import { slugify } from './slug';

test('makes a URL friendly slug', () => {
  expect(slugify('Hello, World!')).toBe('hello-world');
});` },
      { label: 'End to end (Playwright)', lang: 'js', code: `// e2e/notes.spec.js
import { expect, test } from '@playwright/test';

test('a visitor can add a note', async ({ page }) => {
  await page.goto('http://localhost:3000/notes');
  await page.getByLabel('Title').fill('Buy milk');
  await page.getByRole('button', { name: 'Add' }).click();
  await expect(page.getByText('Buy milk')).toBeVisible();
});` },
    ] },
    { t: 'diagram', kind: 'layers', title: 'How many of each', layers: [
      { label: 'A few end-to-end tests', sub: 'login, checkout: the flows that must never break', tone: 'red' },
      { label: 'Some component tests', sub: 'forms and interactive widgets', tone: 'amber' },
      { label: 'Many unit tests', sub: 'validation, prices, formatting', tone: 'green' },
    ] },
    { t: 'h', text: 'After launch' },
    { t: 'list', items: [
      '**Logs and errors**: use an error tracking service. Match the `digest` on the error screen with server logs.',
      '**Real users**: `useReportWebVitals` sends Web Vitals to your analytics.',
      '**Updates**: run `npx next upgrade` regularly. Security fixes arrive in patch releases, and some have been serious.',
      '**Security headers**: set them with `headers()` in the config, including a Content Security Policy that limits which scripts may run.',
    ] },
    { t: 'callout', kind: 'tip', title: 'Pre-launch checklist', text: 'Build passes. `error.js` and `not-found.js` exist. Every action checks the user. No secrets in `NEXT_PUBLIC_`. Titles, sitemap and preview image set. Tested on a real phone with a slow connection.' },
    { t: 'diagram', kind: 'flow', title: 'A simple release pipeline', direction: 'col', steps: [
      { label: 'Pull request', sub: 'lint and build run', tone: 'violet' },
      { label: 'Preview URL', sub: 'review and test', tone: 'cyan' },
      { label: 'Merge', sub: 'production deploy', tone: 'green' },
      { label: 'Monitor', sub: 'errors and vitals', tone: 'amber' },
    ] },
    { t: 'h', text: 'A worked performance fix' },
    { t: 'p', text: 'Say your blog post page feels slow. Work through it in order, and measure again after each change so you know what helped.' },
    { t: 'table', head: ['You find', 'Change', 'Why it helps'], rows: [
      ['Post query runs on every visit', "`'use cache'` with a tag", 'The article joins the static shell'],
      ['Comments block the article', 'Wrap them in `<Suspense>`', 'Reading starts sooner'],
      ['Three queries run in a row', '`Promise.all`', 'Total time becomes the slowest one'],
      ["Page marked `'use client'`", 'Move it down to the like button', 'Far less JavaScript'],
      ['Large cover image', '`<Image>` with `sizes` and `preload`', 'Better LCP'],
      ['Database in another region', 'Move server or database closer', 'Every query gets faster'],
    ] },
    { t: 'callout', kind: 'remember', text: 'Measure on a mid-range phone and a throttled network. Your fast laptop on office Wi-Fi hides most problems.' },
    { t: 'h3', text: 'Rolling back' },
    { t: 'p', text: 'Plan for a bad release. Keep the previous version ready to restore (Vercel and most container platforms offer this), and make database changes in steps that the old version can also live with. Adding a column is safe. Renaming one in a single step breaks the running app.' },

    { t: 'hand', text: 'Deploy on day one, even if the app only says hello. Fixing deployment problems early is far calmer.' },
    { t: 'quiz', q: 'You change `NEXT_PUBLIC_API_URL` on the server and restart, but the browser still uses the old value. Why?', options: ['Browser cache only', 'The value was inlined at build time', 'Restarting is not allowed', 'NEXT_PUBLIC_ variables are server-only'], answer: 1, why: 'Public variables are written into the JavaScript during next build, so you must rebuild.' },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Run `next build` and `next start` locally, then measure one page with Lighthouse. Fix the largest problem it reports and measure again. Correct result: you can name the metric that improved, by how much, and the change that did it. That sentence is a good interview answer.' },
    { t: 'qa', title: 'Production questions', items: [
      { q: 'Can you deploy Next.js outside Vercel?', a: 'Yes. A Node.js server or Docker container supports all features. Static export works for sites that need no server.' },
      { q: 'How would you debug a slow page?', a: 'Measure first: Web Vitals and server timings. Then check the build output, waterfalls, uncached queries, image sizes and client bundle size.' },
      { q: 'What does output standalone do?', a: 'It traces the files the server really needs and produces a small server.js folder, which keeps Docker images small.' },
    ] },
    { t: 'keypoints', items: [
      'Lint, build and run locally before shipping.',
      'Node and Docker support every feature; static export does not.',
      '`NEXT_PUBLIC_` values are fixed at build time.',
      'Measure LCP, INP and CLS, then fix the biggest problem.',
      'Keep Next.js updated and watch production errors.',
    ] },
  ],
};

const interview = {
  id: 'interview-qa',
  title: 'Next.js Interview Playbook',
  minutes: 23,
  part: 'Part 4 · Production',
  summary: 'The questions freshers actually get, scenario practice and a last-day revision sheet.',
  blocks: [
    { t: 'p', text: 'Next.js interviews rarely ask you to recite APIs. They check whether you know **where code runs, when HTML is made and what is cached**. Answer those three clearly and you stand out.' },
    { t: 'h', text: 'A shape for every answer' },
    { t: 'steps', items: [
      { title: 'Define it', text: 'One plain sentence.' },
      { title: 'Say why it exists', text: 'The problem it solves.' },
      { title: 'Give an example', text: 'Best from a project you built.' },
      { title: 'Name a trade-off', text: 'What it costs, or when not to use it.' },
    ] },
    { t: 'h', text: 'The one-page revision sheet' },
    { t: 'table', title: 'Special files', head: ['File', 'Job'], rows: [
      ['`page.js`', 'UI of a URL'],
      ['`layout.js` / `template.js`', 'Shared shell: persists / resets'],
      ['`loading.js`', 'Suspense fallback'],
      ['`error.js`', 'Error boundary (client)'],
      ['`not-found.js`', 'UI for `notFound()`'],
      ['`route.js`', 'HTTP endpoint'],
      ['`proxy.js`', 'Runs before routes'],
    ] },
    { t: 'table', title: 'Directives', head: ['Directive', 'Meaning'], rows: [
      ["`'use client'`", 'Boundary into browser code'],
      ["`'use server'`", 'Functions the browser may call on the server'],
      ["`'use cache'`", 'Save and reuse the result'],
    ] },
    { t: 'diagram', kind: 'flow', title: 'Choosing how to render a piece of UI', direction: 'col', steps: [
      { label: 'Needs clicks or state?', sub: 'client component', tone: 'amber' },
      { label: 'Same for everyone?', sub: "'use cache'", tone: 'cyan' },
      { label: 'Personal or live?', sub: 'Suspense and stream', tone: 'violet' },
      { label: 'No data at all?', sub: 'static automatically', tone: 'green' },
    ] },
    { t: 'diagram', kind: 'seq', title: '"What happens when a user opens a page?" in one picture', actors: ['Browser', 'Proxy', 'Next server', 'Data'], messages: [
      { from: 0, to: 1, text: 'GET /products' },
      { from: 1, to: 2, text: 'redirect, rewrite or continue' },
      { from: 2, to: 0, text: 'static shell, with fallbacks', dashed: true },
      { from: 2, to: 3, text: 'run the per-request parts' },
      { from: 3, to: 2, text: 'cart, stock', dashed: true },
      { from: 2, to: 0, text: 'stream the remaining HTML + RSC payload', dashed: true },
      { from: 0, to: 0, text: 'load client JavaScript and hydrate' },
    ] },
    { t: 'p', text: 'Say it in that order and add one sentence per arrow. The shell was made ahead of time, so it arrives at once. The slow parts stream into their `<Suspense>` holes in the same response. Only Client Components are hydrated, so only they cost browser JavaScript.' },
    { t: 'h', text: 'What changed in recent versions' },
    { t: 'p', text: 'Interviewers like this because it shows you are current. Learn the "then and now" pairs.' },
    { t: 'hand', text: 'When an old answer and a new one differ, say both: "in Next.js 14 `fetch` was cached by default, in current versions it is not". It shows you have worked with real codebases, which are often a version or two behind.' },
    { t: 'table', head: ['Topic', 'Before', 'Next.js 16'], rows: [
      ['Request APIs', 'Synchronous (before 15)', 'Always awaited'],
      ['fetch caching', 'Cached by default (13, 14)', 'Not cached by default'],
      ['Caching model', 'fetch options, segment config', "Cache Components, `'use cache'`"],
      ['Middleware', '`middleware.js`', '`proxy.js`'],
      ['Bundler', 'Webpack', 'Turbopack by default'],
      ['Linting', '`next lint`', 'Run ESLint or Biome yourself'],
    ] },
    { t: 'h', text: 'Core concepts, rapid fire' },
    { t: 'qa', title: 'Foundations', items: [
      { q: 'Why Next.js over React with Vite?', a: 'File-based routing, server rendering for speed and SEO, server-side data access and built-in optimisations. For a private dashboard with no SEO needs, Vite may be simpler.' },
      { q: 'What is hydration, and a hydration error?', a: 'Hydration attaches React to server-rendered HTML. The error appears when the first browser render differs from the server HTML, for example from the current time or localStorage.' },
      { q: 'What is the RSC payload?', a: 'A serialized description of the rendered Server Component tree, with placeholders and props for Client Components.' },
      { q: 'How is a client-side navigation different from a page load?', a: 'Only the changed segments are fetched and swapped. Shared layouts and their state stay.' },
      { q: 'What is a dynamic segment?', a: 'A bracketed folder such as [id] that matches any value, read with await params.' },
    ] },
    { t: 'qa', title: 'Rendering and data', items: [
      { q: 'Explain SSR, SSG, ISR and CSR.', a: 'SSR: HTML per request. SSG: HTML at build. ISR: prebuilt and refreshed in the background. CSR: the browser builds the UI from JavaScript.' },
      { q: 'What is Partial Prerendering?', a: 'A static shell served instantly, with Suspense holes streamed at request time, all in one route.' },
      { q: 'How do you refresh cached data after an update?', a: 'Tag it with cacheTag, then call updateTag in a Server Action or revalidateTag(tag, "max") from a handler.' },
      { q: 'How do you avoid prop drilling server data?', a: 'Fetch in the component that needs it. Identical fetches are memoized, and React cache() does the same for database calls.' },
      { q: 'Can you use useState in a Server Component?', a: 'No. It renders once on the server and has no browser lifecycle. Move that part into a Client Component.' },
    ] },
    { t: 'qa', title: 'Actions, APIs and security', items: [
      { q: 'What is a Server Action and how is it secured?', a: 'A server function the UI can call for mutations. It is a public POST endpoint, so authenticate, authorise and validate inside it.' },
      { q: 'How do you show a pending state on a form?', a: 'useActionState returns a pending flag, or useFormStatus inside a child of the form.' },
      { q: 'What is an optimistic update?', a: 'Showing the expected result immediately with useOptimistic, and falling back to the real value if the request fails.' },
      { q: 'Where would you keep a secret API key?', a: 'In a server environment variable without the NEXT_PUBLIC_ prefix, used only in server code.' },
      { q: 'How do you protect a dashboard?', a: 'Optionally an early redirect in proxy, and always a verified session check next to the data and in every action and handler.' },
    ] },
    { t: 'qa', title: 'Performance and tooling', items: [
      { q: 'Name the Core Web Vitals.', a: 'LCP for loading (2.5 s or less), INP for responsiveness (200 ms or less) and CLS for visual stability (0.1 or less).' },
      { q: 'How does Next.js reduce JavaScript?', a: 'Server Components ship none, code is split per route, and next/dynamic can delay heavy client parts.' },
      { q: 'What is Turbopack?', a: 'The bundler built for Next.js, written in Rust, and the default for dev and build since version 16.' },
      { q: 'Does the Pages Router still work?', a: 'Yes. Existing apps can run both and move route by route to the App Router.' },
    ] },

    { t: 'qa', title: 'Explain the difference', items: [
      { q: 'params vs searchParams?', a: 'params holds values from dynamic folder names in the path. searchParams holds the query string after the question mark. Both are awaited.' },
      { q: 'loading.js vs Suspense?', a: 'loading.js wraps the whole page of a segment in a boundary for you. Suspense in your JSX lets you choose exactly which part waits.' },
      { q: 'redirect vs router.push?', a: 'redirect is used while rendering or inside actions and handlers on the server. router.push is called from browser code after an event.' },
      { q: 'revalidate time vs expire time?', a: 'After revalidate, the cached value is still served while a new one is built. After expire, the old value is no longer served and the request waits.' },
    ] },

    { t: 'h', text: 'Spot the problem' },
    { t: 'p', text: 'Many rounds show code and ask what is wrong. Try each before reading the notes.' },
    code('jsx', 'Puzzle 1', `'use client';

export default async function Profile() {
  const user = await db.user.find();
  return <h1>{user.name}</h1>;
}`, [
      ["'use client'", 'Wrong for this job. A Client Component cannot be async or reach the database.'],
      ['await db.user.find', 'Remove the directive so this runs on the server.'],
    ]),
    code('jsx', 'Puzzle 2', `export default async function Page({ params }) {
  const post = await getPost(params.slug);
  return <h1>{post.title}</h1>;
}`, [
      ['params.slug', 'params is a Promise. Write: const { slug } = await params.'],
      ['post.title', 'Crashes for a missing post. Call notFound() first.'],
    ]),
    code('js', 'Puzzle 3', `'use server';

export async function save(formData) {
  try {
    await db.insert(formData.get('title'));
    redirect('/posts');
  } catch (e) {
    return { message: 'Failed' };
  }
}`, [
      ["'use server'", 'No authentication or validation: anyone can call this.'],
      ["redirect('/posts')", 'Inside try, so catch swallows the redirect signal. Move it after the block.'],
    ]),
    { t: 'h3', text: 'The puzzles, fixed' },
    { t: 'codetabs', tabs: [
      { label: '1: server page', lang: 'js', code: `import { db } from '@/lib/db';
import { requireUser } from '@/lib/auth';

export default async function Profile() {
  const { id } = await requireUser();
  const user = await db.user.find(id);
  return <h1>{user.name}</h1>;
}
// Add loading.js, because this is per-request data` },
      { label: '2: awaited params', lang: 'js', code: `import { notFound } from 'next/navigation';
import { getPost } from '@/lib/posts';

export default async function Page({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();
  return <h1>{post.title}</h1>;
}` },
      { label: '3: safe action', lang: 'js', code: `'use server';
import { redirect } from 'next/navigation';
import { requireUser } from '@/lib/auth';
import { db } from '@/lib/db';

export async function save(formData) {
  const user = await requireUser();
  const title = String(formData.get('title') ?? '').trim();
  if (!title) return { message: 'Title is required' };

  try {
    await db.insert({ title, authorId: user.id });
  } catch {
    return { message: 'Failed' };
  }
  redirect('/posts'); // outside try
}` },
    ] },
    { t: 'table', title: 'A method for any "what is wrong here?" question', head: ['Ask, in this order', 'Typical finding'], rows: [
      ['Where does this file run?', 'Database or secret used in client code'],
      ['Is every request value awaited?', '`params`, `searchParams`, `cookies()` read directly'],
      ['Who is allowed to call this?', 'Action or handler with no session check'],
      ['What if the data is missing or bad?', 'No `notFound()`, no validation'],
      ['What is cached, and for whom?', 'Personal data under a shared cache key'],
    ] },
    { t: 'h', text: 'Scenario questions' },
    { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Record yourself explaining, in two minutes, what happens from typing a URL to seeing a Next.js page that is partly static and partly per request. Correct result: you mention the prerendered shell, streaming of `Suspense` parts, the RSC payload and hydration of Client Components, in that order.' },
    { t: 'qa', title: 'Think out loud', items: [
      { q: 'Design the rendering for an e-commerce product page.', a: 'Name, images and description cached and prerendered with a product tag. Price and stock either cached briefly or streamed. Cart and recommendations personal, inside Suspense. generateStaticParams for popular products, and updateTag when an admin edits.' },
      { q: 'A page takes five seconds to appear. What do you do?', a: 'Find the slow part from server logs or timings. Run independent queries in parallel, cache shared data, wrap slow sections in Suspense, and add database indexes.' },
      { q: 'Users see stale data after editing. Why?', a: 'The cache was not invalidated, or revalidateTag with max served the old value once. Use updateTag in the action and check the tag names match.' },
      { q: 'One user sees another user data. What went wrong?', a: 'Most likely a cached function returned personal data without the user ID in its arguments, or a query lacked an ownership filter.' },
      { q: 'The build fails with uncached data outside Suspense. Fix it.', a: 'Decide whether the data can be shared. If yes, use cache. If no, put it behind Suspense or loading.js.' },
      { q: 'The browser bundle is huge. Where do you look?', a: 'Run next analyze, look for use client placed high in the tree and heavy libraries, push boundaries down and lazy load with next/dynamic.' },
    ] },
    { t: 'h', text: 'The machine-coding round' },
    { t: 'p', text: 'You may be asked to build something small, such as a notes app, in 60 to 90 minutes. Work in thin, working slices so you always have something to show.' },
    { t: 'steps', items: [
      { title: 'Clarify (5 min)', text: 'Ask what must work. Is a database required, or is in-memory data fine?' },
      { title: 'Routes (10 min)', text: 'Create `/notes` and `/notes/[id]` with a layout and links.' },
      { title: 'Read (15 min)', text: 'A data file, a list page and a detail page with `notFound()`.' },
      { title: 'Write (20 min)', text: 'A Server Action with validation and revalidation.' },
      { title: 'States (10 min)', text: '`loading.js`, `error.js`, empty list and a pending button.' },
      { title: 'Explain', text: 'Say what you would add: auth, tests, a real database.' },
    ] },
    code('js', 'app/notes/actions.js: a compact answer', `'use server';

import { refresh } from 'next/cache';
import { addNote } from '@/lib/notes';

export async function createNote(prevState, formData) {
  const text = String(formData.get('text') ?? '').trim();

  if (!text) return { error: 'Note cannot be empty' };
  if (text.length > 500) return { error: 'Maximum 500 characters' };

  await addNote(text);
  refresh();
  return { error: null };
}`, [
      ['.trim()', 'Spaces alone are not a note.'],
      ['return { error', 'Expected problems become values.'],
      ['refresh()', 'The list is not cached, so re-rendering is enough.'],
    ]),
    { t: 'callout', kind: 'warn', title: 'Practising with an in-memory array?', text: 'If `getNotes` only reads an array, Next.js sees nothing to wait for and prerenders the list once at build time. Put `await connection()` (from `next/server`) at the start of `getNotes` so it runs on every request.' },

    code('jsx', 'app/notes/page.js: the screen to go with it', `import { Suspense } from 'react';
import { getNotes } from '@/lib/notes';
import NoteForm from './NoteForm';

export default function NotesPage() {
  return (
    <>
      <h1>Notes</h1>
      <NoteForm />
      <Suspense fallback={<p>Loading notes...</p>}>
        <NoteList />
      </Suspense>
    </>
  );
}

async function NoteList() {
  const notes = await getNotes();
  if (notes.length === 0) return <p>No notes yet.</p>;

  return (
    <ul>
      {notes.map((n) => <li key={n.id}>{n.text}</li>)}
    </ul>
  );
}`, [
      ['<NoteForm />', 'The only Client Component: it uses useActionState.'],
      ['<Suspense', 'The heading and form appear before the list.'],
      ['length === 0', 'Interviewers notice when you handle the empty case.'],
    ]),
    { t: 'p', text: 'Say your reasoning as you go: "the list is a Server Component because it only reads data, and the form is a Client Component because it shows pending and error states". That commentary is often worth more than the code.' },

    { t: 'p', text: 'The screen above imports two files. Here they are, so the whole answer runs.' },
    { t: 'codetabs', tabs: [
      { label: 'lib/notes.js', lang: 'js', code: `import { connection } from 'next/server';

const notes = [];

export async function getNotes() {
  await connection(); // read on every request, not at build time
  return notes;
}

export async function addNote(text) {
  notes.push({ id: crypto.randomUUID(), text });
}` },
      { label: 'app/notes/NoteForm.js', lang: 'js', code: `'use client';

import { useActionState } from 'react';
import { createNote } from './actions';

export default function NoteForm() {
  const [state, formAction, pending] =
    useActionState(createNote, { error: null });

  return (
    <form action={formAction}>
      <input name="text" aria-label="New note" />
      <button disabled={pending}>{pending ? 'Adding...' : 'Add'}</button>
      {state.error && <p role="alert">{state.error}</p>}
    </form>
  );
}` },
    ] },
    { t: 'callout', kind: 'warn', title: 'Say the limits out loud', text: 'An array in memory is emptied on every restart and is not shared between servers, and this action has no login check. Naming both before the interviewer does is worth more than hiding them.' },
    { t: 'h', text: 'Show a project' },
    { t: 'p', text: 'A small finished app beats a long list of buzzwords. A blog or expense tracker is enough if you can explain every choice.' },
    { t: 'list', items: [
      'Login with protected pages and ownership checks.',
      'Create, edit and delete through Server Actions with validation.',
      'At least one cached page and one streamed section, and you can say why.',
      'Loading, error and not-found states.',
      'Deployed with a live URL and a clear README.',
    ] },
    { t: 'callout', kind: 'interview', title: 'When you do not know', text: 'Say what you do know and how you would check: "I have not used parallel routes in a project. I understand they render named slots in one layout, and I would confirm the details in the docs." Honest and specific beats confident guessing.' },
    { t: 'analogy', title: 'Explaining a route like a recipe', text: 'A good cook can say what is prepared in the morning, what is cooked to order and why. Do the same for one page of your own project and you are ready for most follow-ups.' },
    { t: 'hand', text: 'Practise by saying answers aloud. Knowing it and explaining it are two different skills.' },
    { t: 'quiz', q: 'Which statement is correct?', options: ["Server Components need the 'use server' directive", "'use server' marks functions callable from the browser", 'Client Components never render on the server', 'proxy.js replaces Route Handlers'], answer: 1, why: "Server Components are the default and need no directive. 'use server' exposes Server Functions." },
    { t: 'quiz', q: 'You need data that is personal and changes constantly. What is the sensible choice?', options: ["'use cache' with the max profile", 'Static export', 'Fetch uncached in a Server Component inside Suspense', 'generateStaticParams'], answer: 2, why: 'It stays fresh and private, while the rest of the page still appears at once.' },
    { t: 'keypoints', title: 'Before you walk in', items: [
      'Explain server vs client components with one example.',
      'Explain static, dynamic, ISR and streaming without jargon first.',
      'Know the four cache tools and when each fits.',
      'Treat every action and handler as a public entry point.',
      'Have one deployed project you can defend choice by choice.',
    ] },
  ],
};

export default {
  id: 'nextjs',
  title: 'Next.js',
  icon: 'nextdotjs',
  desc: 'Production React: routing, rendering and server components.',
  level: 'Intermediate',
  lectures: [
    gettingStarted,
    routing,
    serverClient,
    dataCaching,
    rendering,
    serverActions,
    routeHandlers,
    stylingSeo,
    authDatabase,
    deployment,
    interview,
  ],
};
