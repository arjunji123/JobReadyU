export default {
  id: 'choose-stack', title: 'Choose Your Stack', icon: 'compass', color: '', desc: 'How to pick frontend, backend and database — with who actually uses what.', level: 'Start here',
  lectures: [
    // ───────────────────────────────────────── 1
    {
      id: 'how-to-choose', title: 'How to choose a stack', minutes: 16, part: 'Part 1 · The framework',
      summary: 'A simple decision framework: look at the jobs you want, pick one boring path, learn fundamentals first, and stop hopping between tutorials.',
      blocks: [
        { t: 'h', text: 'Why this decision feels so heavy' },
        { t: 'p', text: "Before you write a single line of code, you are asked to pick: React or Angular? Node or Java? MongoDB or PostgreSQL? Every video says something different, and every senior person you ask has a favourite. It is normal to feel stuck." },
        { t: 'p', text: "Here is the calming truth. Your first stack is **not a marriage**. It is a vehicle for learning how software works. A person who learns one stack well can move to another in a few weeks, because the ideas (components, HTTP, tables, authentication) are the same everywhere." },
        { t: 'hand', text: 'The best stack is the one you actually finish learning. A good choice you follow for 6 months beats a perfect choice you abandon in week 3.' },
        { t: 'h', text: 'A stack in one picture' },
        { t: 'p', text: 'A **stack** is the set of technologies that together make one product work. When someone says "MERN" or "Java + Spring + MySQL", they are naming the layers below.' },
        { t: 'diagram', kind: 'layers', title: 'The layers of a typical web product', caption: 'You do not need to master every layer on day one. You need to understand how they talk to each other.', layers: [
          { label: 'Frontend', sub: 'What the user sees: HTML, CSS, JavaScript, a framework like React', tone: 'cyan' },
          { label: 'API layer', sub: 'REST or GraphQL endpoints; JSON over HTTP', tone: 'violet' },
          { label: 'Backend', sub: 'Business logic, authentication, validation: Node.js, Python, Java, Go, .NET', tone: 'green' },
          { label: 'Database', sub: 'Permanent storage: PostgreSQL, MySQL, MongoDB; plus Redis for caching', tone: 'amber' },
          { label: 'Infrastructure', sub: 'Cloud, containers, CI/CD, monitoring (learn this later)', tone: 'gray' },
        ] },
        { t: 'hand', text: 'Follow one tap through the layers: the screen (frontend) sends a message, the server (backend) checks it and applies the rules, the database remembers. A "stack" is just your choice of tool for each of these jobs. The jobs themselves never change.' },
        { t: 'h', text: 'The five questions that decide your stack' },
        { t: 'steps', items: [
          { title: 'Where do I want to work?', text: 'Start-ups, product companies, IT-services firms, banks, agencies, or freelancing? Different companies hire for different technologies. This single question removes half the options.' },
          { title: 'What does job demand look like in my city or target market?', text: 'Open a job portal and search for the role you want. Count how many listings mention each technology. Do this for your city and for remote roles. Use the real market, not opinions.' },
          { title: 'How good are the learning resources?', text: 'A technology with great free documentation, active communities, and many projects to copy is much easier for a beginner. Popularity also means more answers to your questions.' },
          { title: 'Can I get unstuck quickly?', text: 'Having a friend, mentor or community that uses the same stack is a huge advantage. Ask who around you can review your code.' },
          { title: 'Will the fundamentals transfer?', text: 'Prefer choices that teach concepts reusable elsewhere: JavaScript teaches the web itself, SQL teaches data modelling, HTTP teaches every backend.' },
        ] },
        { t: 'quiz', q: 'A friend says "Framework X is dying, pick Y instead." What is the most sensible first move?', options: ['Switch immediately to Y', 'Check real job listings and your target companies before deciding', 'Wait a year for things to settle', 'Learn both at once'], answer: 1, why: 'Opinions change every month, listings do not lie. Real demand in your target market is the best tie-breaker, and fundamentals carry over anyway.' },
        { t: 'h', text: 'Who hires for what: company types' },
        { t: 'p', text: "Technology choice is partly a hiring choice. Here is a realistic map of company types you will meet in India and globally. These are general tendencies, not rules; any company can be an exception." },
        { t: 'table', title: 'Company types and what they commonly use', head: ['Company type', 'Typical frontend', 'Typical backend', 'Typical database', 'What they care about'], rows: [
          ['**Product start-ups** (seed to Series B)', 'React, Next.js', 'Node.js, Python, sometimes Go', 'PostgreSQL, MongoDB, Redis', 'Speed of shipping; people who can own a feature end to end'],
          ['**Funded SaaS and scale-ups**', 'React, TypeScript, Next.js', 'Node.js (NestJS), Java, Go, Python', 'PostgreSQL, MySQL, Redis', 'Code quality, tests, system design basics'],
          ['**Big tech and large product companies**', 'React, internal frameworks', 'Java, C++, Go, Python, internal tools', 'Many, including custom stores', 'Data structures, algorithms, system design; stack is secondary'],
          ['**IT-services firms** (TCS, Infosys, Wipro style)', 'Angular, React', 'Java (Spring Boot), .NET', 'Oracle, SQL Server, MySQL, PostgreSQL', 'Strong fundamentals, aptitude, ability to learn client stacks; hiring in large batches'],
          ['**Enterprises and banks**', 'Angular, React', 'Java, .NET', 'Oracle, SQL Server, PostgreSQL', 'Stability, security, long-term maintainability'],
          ['**Agencies and freelancing**', 'WordPress, React, Next.js, Vue', 'Node.js, PHP, Python', 'MySQL, PostgreSQL, MongoDB', 'Delivery speed, communication, finished portfolio'],
          ['**AI-first start-ups**', 'React, Next.js, TypeScript', 'Python and Node.js together', 'PostgreSQL plus a vector store, Redis', 'Building around LLM APIs, streaming UI, evaluation'],
        ] },
        { t: 'hand', text: 'This table is a tendency map. Read the job description for the exact company you are applying to. They always list the real stack.' },
        { t: 'callout', kind: 'info', title: 'Honest note on numbers', text: 'The Stack Overflow Developer Survey (2025) shows JavaScript, Node.js and React near the top of web technology usage, and PostgreSQL as the most used database for several years running. Exact percentages vary by how the data is cut, so treat them as a direction, not a promise about jobs in your city.' },
        { t: 'h', text: 'Walkthrough: turning job posts into a decision' },
        { t: 'p', text: '"Check real job listings" is easy to say. Here is a way to do it that stops you seeing only what you hoped to see. Copy the skills from each post into a list, then count. The five posts below are invented to show the method.' },
        { t: 'code', lang: 'javascript', title: 'Count what repeats', code: `const posts = [
  ['react', 'node', 'postgresql', 'git'],
  ['react', 'typescript', 'node', 'git'],
  ['angular', 'java', 'spring', 'sql', 'git'],
  ['react', 'node', 'mongodb'],
  ['java', 'spring', 'sql', 'git'],
];

const count = {};
for (const post of posts) {
  for (const skill of new Set(post)) {
    count[skill] = (count[skill] ?? 0) + 1;
  }
}

const top = Object.entries(count).sort((a, b) => b[1] - a[1]).slice(0, 5);
for (const [skill, n] of top) console.log(skill.padEnd(8), \`\${n} of \${posts.length}\`);`, notes: [
          { line: 11, text: 'A Set counts a skill once per post, even if the post repeats it.' },
          { line: 12, text: '`??` gives 0 the first time a skill is seen.' },
          { line: 16, text: 'Most frequent first. Ties keep the order in which they were first seen.' },
        ], output: `git      4 of 5
react    3 of 5
node     3 of 5
java     2 of 5
spring   2 of 5` },
        { t: 'p', text: 'You have not learned JavaScript yet if this is your first topic. Doing the same tally on paper works just as well. Read the result like this: Git is expected almost everywhere, React with Node forms one cluster, Java with Spring another. Pick a cluster, not a single word.' },
        { t: 'table', title: 'Reading the posts well', head: ['In a post', 'Treat it as'], rows: [
          ['"Required" or "must have"', 'What they will test'],
          ['"Good to have"', 'A bonus, do not delay applying for it'],
          ['A very long list of tools', 'A wish list. Match the core of it'],
          ['Years of experience you do not have', 'Note it. Look for entry-level and intern openings too'],
        ] },
        { t: 'h', text: 'Fundamentals first, framework second' },
        { t: 'p', text: "Frameworks change. HTTP, the DOM, SQL, and basic data structures have barely changed in decades. If you learn a framework without the layer underneath, you can follow tutorials but you cannot debug anything." },
        { t: 'compare', left: { title: 'Framework-first path', tone: 'bad', items: ['Starts React on day 2', 'Copies code without knowing why it works', 'Breaks on the first unfamiliar error', 'Struggles in interviews when asked plain JavaScript questions'] }, right: { title: 'Fundamentals-first path', tone: 'good', items: ['HTML, CSS and JavaScript for the first 4 to 6 weeks', 'Understands what React is actually abstracting', 'Reads errors and fixes them', 'Can switch frameworks later in weeks, not months'] } },
        { t: 'analogy', title: 'In real life', text: 'Learning a framework before the basics is like learning to use a power drill without knowing what a screw is. It looks fast at first. Then something does not fit and you have no idea why.' },
        { t: 'h', text: 'How much should you specialise?' },
        { t: 'p', text: 'Early on, go **narrow and deep**: one frontend path, one backend path, one database. Later, as you gain experience, you become **T-shaped**: broad awareness of many tools, deep skill in a few.' },
        { t: 'table', title: 'Specialisation stages', head: ['Stage', 'What to do', 'What to avoid'], rows: [
          ['Months 0 to 3', 'One language, one frontend path, one database, Git', 'Learning three frameworks "to compare"'],
          ['Months 3 to 9', 'Build 2 to 3 full projects; add TypeScript, auth, deployment', 'Restarting from scratch with a new stack'],
          ['Year 1 and beyond', 'Go deep on one area (backend, frontend, AI); learn a second language', 'Chasing every new release'],
        ] },
        { t: 'h', text: 'Avoiding tutorial hell' },
        { t: 'p', text: "Tutorial hell is when you finish course after course, feel productive, and still cannot build anything alone. The cure is simple but uncomfortable: **build before you feel ready**." },
        { t: 'list', items: [
          'Follow a tutorial once, then rebuild the same app from memory with your own twist.',
          'Set a rule: for every hour of watching, spend two hours building.',
          'When you get stuck, read the error and the official docs first. Ask for help second.',
          'Ship small things publicly: a deployed page and a GitHub repo beat a notebook full of notes.',
          'Do not start a new course until your current project is deployed.',
        ] },
        { t: 'callout', kind: 'mistake', title: 'The stack-hopping trap', text: 'Switching to a new stack every time you hit a hard problem feels like progress but resets you to zero. The hard part is the same in every stack. Push through it once and it stays solved.' },
        { t: 'h', text: 'The decision flow' },
        { t: 'diagram', kind: 'flow', title: 'From "where do I start?" to a stack', caption: 'Follow it top to bottom. Each step narrows the list.', direction: 'col', steps: [
          { label: 'Pick a target role and company type', sub: 'Full stack, backend, AI engineer; start-up, services, product', tone: 'violet' },
          { label: 'Check 20 real job listings', sub: 'Note the technologies that repeat', tone: 'cyan' },
          { label: 'Choose ONE frontend, ONE backend, ONE database', sub: 'Prefer popular, well documented choices', tone: 'green' },
          { label: 'Learn fundamentals first', sub: 'HTML, CSS, JavaScript, Git, SQL, HTTP', tone: 'amber' },
          { label: 'Build and deploy projects', sub: 'Rebuild from memory, add your own features', tone: 'pink' },
          { label: 'Review after 3 months', sub: 'Adjust only if the market data changed, not your mood', tone: 'gray' },
        ] },
        { t: 'quiz', q: 'You want to join a large IT-services company straight after college. Which preparation gives the best return?', options: ['Only the newest JavaScript framework', 'Strong programming fundamentals, one language such as Java or JavaScript, SQL, and aptitude practice', 'Only DevOps tools', 'Only design tools'], answer: 1, why: 'Services companies hire in large batches and test fundamentals and aptitude. They then train you on the client stack.' },
        { t: 'table', title: 'Symptom, cause, fix', head: ['If you find yourself', 'The likely cause', 'Do this'], rows: [
          ['Still comparing after two weeks', 'Looking for certainty that does not exist', 'Set a deadline, choose, review in three months'],
          ['Changing after each video', 'Opinions with no target', 'Go back to your list of posts'],
          ['Unable to start a project alone', 'Only following along', 'Rebuild the last tutorial with the screen closed'],
          ['Learning tools nobody asks for', 'Choosing by excitement', 'Keep them for weekends'],
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Collect ten current posts for one role in your target place and tally the skills as above. A correct result: a ranked list from your own data, a chosen frontend, backend and database with one sentence of reason each, and a date three months ahead to look again.' },
        { t: 'qa', title: 'Interview angle', items: [
          { q: 'Why did you choose this stack for your project?', a: "A strong answer names the constraint, not the hype. For example: \"I wanted one language across the whole product, so I used JavaScript with React and Node. For data I used PostgreSQL because my data is relational. I also checked job listings in my city and this stack appeared most often.\" Mention one trade-off you accepted." },
          { q: 'Would you be able to work in a different stack?', a: 'Yes. Say that you learned the concepts (HTTP, state, data modelling, auth) and that the stack is the syntax. Give an example of picking up a new library quickly and shipping something with it.' },
          { q: 'What would you change about your stack for a bigger system?', a: 'Name realistic changes: add TypeScript for safety, add a cache like Redis, move heavy work to background jobs, add monitoring. It shows you think about growth without throwing everything away.' },
        ] },
        { t: 'keypoints', items: [
          'Your first stack is a learning vehicle, not a lifetime contract.',
          'Choose using real job listings in your target market and the company type you want.',
          'Pick ONE frontend, ONE backend, ONE database and stay with it for at least 3 months.',
          'Fundamentals (HTML, CSS, JavaScript, HTTP, SQL, Git) matter more than any framework.',
          'Beat tutorial hell by building and deploying, then rebuilding from memory.',
          'Market statistics are directions, not guarantees. Verify with live listings.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 2
    {
      id: 'choosing-frontend', title: 'Choosing a frontend', minutes: 20, part: 'Part 2 · Pick your layers',
      summary: 'HTML, CSS and JavaScript are non-negotiable. Then React, Next.js, Angular, Vue or Svelte: what each is, who uses it, and which one to pick.',
      blocks: [
        { t: 'h', text: 'The non-negotiable base' },
        { t: 'p', text: "Every frontend framework compiles down to HTML, CSS and JavaScript in the browser. Skip these and every framework becomes magic you cannot debug. This is the one part of the stack with no alternatives." },
        { t: 'cards', items: [
          { icon: 'HTML', title: 'HTML', text: 'The structure and meaning of a page: headings, forms, links, accessibility landmarks.' },
          { icon: 'CSS', title: 'CSS', text: 'Layout (Flexbox, Grid), responsive design, spacing, colour, animation.' },
          { icon: 'JS', title: 'JavaScript', text: 'The language of the browser: variables, functions, arrays, objects, async code, the DOM, fetch.' },
          { icon: 'TS', title: 'TypeScript (after JS)', text: 'Adds types on top of JavaScript. Most modern teams expect it, but learn it after JavaScript feels comfortable.' },
        ] },
        { t: 'callout', kind: 'remember', text: 'Spend 4 to 6 weeks on HTML, CSS and JavaScript before touching any framework. JobReadyU has topics for HTML & CSS, JavaScript and TypeScript to follow in that order.' },
        { t: 'h', text: 'The contenders at a glance' },
        { t: 'table', title: 'Frontend cheat-sheet', head: ['Option', 'What it is', 'Learning curve', 'Job demand', 'Best for', 'Think twice if'], rows: [
          ['**React**', 'A UI library from Meta based on components and hooks', 'Moderate', 'Highest among frameworks in most markets', 'Almost everything: start-ups, SaaS, dashboards, mobile via React Native', 'You want an all-in-one opinionated framework'],
          ['**Next.js**', 'A full-stack framework built on React: routing, server rendering, API routes', 'Moderate to steep (needs React first)', 'High and growing, especially in start-ups', 'SEO sites, marketing plus app, AI apps, e-commerce', 'You have not learned React yet'],
          ['**Angular**', 'A complete framework by Google using TypeScript, with routing, forms and DI built in', 'Steep', 'Strong in enterprises, banks and IT-services projects', 'Large teams, long-lived enterprise apps', 'You want to ship small projects fast'],
          ['**Vue**', 'A progressive framework with gentle templates and a friendly API', 'Gentle', 'Moderate; lower in India than React, solid in some regions and agencies', 'Small to mid products, agencies, quick prototypes', 'Your target companies ask only for React'],
          ['**Svelte**', 'A compiler-based framework with very little boilerplate', 'Gentle', 'Small but loved by developers', 'Performance-focused sites, personal projects, small teams', 'Your goal is the largest number of job openings'],
        ] },
        { t: 'hand', text: 'Notice that "best" and "most jobs" are different columns. A beginner needs jobs and learning resources first. Elegance can come later.' },
        { t: 'h', text: 'React' },
        { t: 'p', text: "React is a JavaScript library for building user interfaces from small reusable pieces called components. It was created at Meta (Facebook). It is widely adopted: Meta products, Netflix, Airbnb and Atlassian are commonly cited users, and a large share of start-ups build on it." },
        { t: 'list', items: [
          '**Why people pick it:** the largest ecosystem, endless tutorials, many libraries, and the most job listings among frontend frameworks in most markets.',
          '**Learning curve:** you need solid JavaScript first (arrays, destructuring, closures, async). Then hooks (`useState`, `useEffect`) take a week or two to feel natural.',
          '**What it does not give you:** routing, data fetching and project structure are choices you make. That freedom is also why many teams use a framework on top, like Next.js.',
        ] },
        { t: 'h', text: 'Next.js' },
        { t: 'p', text: "Next.js is a framework built on React, maintained by Vercel. It adds file-based routing, server-side rendering, server components, API routes and good defaults for performance and SEO. Many start-ups and AI products use it as their main web app framework." },
        { t: 'hand', text: '**Server-side rendering** in plain words: with plain React, the browser usually gets a nearly empty page plus JavaScript, and builds the screen itself. With server rendering, the page arrives already filled in, like a printed form instead of a blank one with instructions. People see content sooner and search engines can read it.' },
        { t: 'callout', kind: 'warn', title: 'Order matters', text: 'Next.js is not an alternative to React. It is React plus extra features. Learn plain React first, then move to Next.js. People who start with Next.js often cannot tell which behaviour belongs to React and which to Next.js.' },
        { t: 'diagram', kind: 'layers', title: 'What sits on what', layers: [{ label: 'Next.js, Nuxt, SvelteKit', sub: 'app framework: routing, server rendering, data loading', tone: 'violet' }, { label: 'React, Vue, Svelte', sub: 'UI layer: components and state', tone: 'cyan' }, { label: 'HTML, CSS, JavaScript', sub: 'what the browser actually runs', tone: 'amber' }], caption: 'Each layer is built on the one below. Angular covers both upper layers in a single framework.' },
        { t: 'h', text: 'Angular' },
        { t: 'p', text: "Angular is a complete, opinionated framework from Google. It comes with TypeScript, routing, forms, HTTP client, dependency injection and a standard project structure. Because teams like predictability, it is common in large enterprise, banking and IT-services projects, and Google uses it for some of its own products." },
        { t: 'list', items: [
          '**Why people pick it:** one official way to do things, which suits big teams and long-lived applications.',
          '**Learning curve:** steeper. You meet modules or standalone components, decorators, RxJS observables and dependency injection early.',
          '**Reality check:** the number of Angular openings is smaller than React overall, but it is steady, especially in services and enterprise hiring.',
        ] },
        { t: 'h', text: 'Vue and Svelte' },
        { t: 'p', text: "**Vue** is loved for its gentle learning curve and clear documentation. It is used by well-known companies such as GitLab, and has a large community in parts of Asia and Europe. **Svelte** compiles your components into small, fast JavaScript and has very little boilerplate. Teams such as The New York Times have used it for interactive pieces. Both are pleasant to learn." },
        { t: 'p', text: "The honest downside for a fresher: fewer job openings than React in most Indian cities, and fewer interview-focused resources. They are great second frameworks once you are employed or building your own products." },
        { t: 'codetabs', tabs: [
          { label: 'React', lang: 'jsx', code: `import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>Clicked {count} times</button>;
}`, notes: [{ line: 4, text: 'State lives in a hook. Updating it re-renders the component.' }, { line: 5, text: 'JSX: HTML-like syntax written inside JavaScript.' }] },
          { label: 'Vue', lang: 'html', code: `<script setup>
import { ref } from 'vue';
const count = ref(0);
</script>

<template>
  <button @click="count++">Clicked {{ count }} times</button>
</template>`, notes: [{ line: 3, text: 'ref() makes a reactive value.' }, { line: 7, text: 'Template syntax stays close to plain HTML.' }] },
          { label: 'Svelte', lang: 'html', code: `<script>
  let count = $state(0);
</script>

<button onclick={() => count++}>Clicked {count} times</button>`, notes: [{ line: 2, text: 'In Svelte 5, $state marks reactive state. No hooks, no imports.' }] },
        ] },
        { t: 'hand', text: 'Same button, three styles. If all three look readable to you, the concepts are what matter, not the syntax.' },
        { t: 'h', text: 'Walkthrough: what happens on one click' },
        { t: 'p', text: 'The three buttons look different, yet each framework does the same job: keep the screen matching the data. Follow the React version.' },
        { t: 'diagram', kind: 'flow', title: 'One click in the React counter', direction: 'col', steps: [{ label: 'Screen shows "Clicked 0 times"', sub: 'cyan' }, { label: 'You click: onClick runs', sub: 'amber' }, { label: 'setCount(1) stores the new value', sub: 'violet' }, { label: 'React calls Counter again', sub: 'violet' }, { label: 'It compares the new result with the old one', sub: 'gray' }, { label: 'Only the changed text is updated on screen', sub: 'green' }] },
        { t: 'table', title: 'Who notices that the value changed?', head: ['Option', 'How you change a value', 'How the screen learns of it'], rows: [
          ['Plain JavaScript', 'Assign the variable', 'It does not. You update the page yourself'],
          ['React', 'Call the setter, `setCount`', 'The setter schedules a new render'],
          ['Vue', 'Change the `ref`', 'Vue tracks which parts used it'],
          ['Svelte', 'Assign the `$state` value', 'The compiler wires the update'],
        ] },
        { t: 'analogy', title: 'In real life', text: 'Plain JavaScript is a notice board you rewrite by hand each time something changes. A framework is a board connected to the register: change the number in the register and the board updates itself.' },
        { t: 'h', text: 'Who commonly uses what' },
        { t: 'table', title: 'Frontend by company type', head: ['Company type', 'First choice', 'Also common', 'What to learn alongside'], rows: [
          ['Product start-ups, SaaS', 'React, Next.js', 'Vue', 'TypeScript, Tailwind CSS, data fetching'],
          ['IT-services and enterprises', 'Angular, React', 'Vue (rare)', 'TypeScript, RxJS (for Angular), REST APIs'],
          ['Big tech', 'React and internal frameworks', 'Angular at Google', 'Strong JavaScript, DSA, browser internals'],
          ['AI-first start-ups', 'Next.js, React', 'Svelte (rare)', 'Streaming responses, TypeScript, server actions'],
          ['Agencies and freelancers', 'React, Next.js, WordPress', 'Vue, plain HTML/CSS', 'Performance, SEO, accessibility'],
        ] },
        { t: 'quiz', q: 'Which statement about Next.js is correct?', options: ['It replaces React entirely', 'It is a framework built on top of React, so learn React first', 'It is a database', 'It only works with Angular'], answer: 1, why: 'Next.js uses React for components and adds routing, server rendering and more. Understanding React first makes Next.js far easier.' },
        { t: 'h', text: 'The recommendation' },
        { t: 'callout', kind: 'tip', title: 'If you are unsure, pick React', text: 'React (with TypeScript, then Next.js) is the safest default for most students and career switchers: the largest number of listings, the best learning resources, and it transfers to React Native, Next.js and AI-app work. Choose Angular only if you are targeting IT-services or enterprise roles and have seen Angular in the listings you collected.' },
        { t: 'steps', items: [
          { title: 'HTML and CSS', text: 'Build 3 static pages that look good on mobile and desktop.' },
          { title: 'JavaScript', text: 'Functions, arrays, objects, promises, fetch. Build a small to-do app without a framework.' },
          { title: 'Git and GitHub', text: 'Commit daily. Push everything.' },
          { title: 'React', text: 'Components, props, state, hooks, forms, fetching data from an API.' },
          { title: 'TypeScript', text: 'Add types to a React project you already finished.' },
          { title: 'Next.js', text: 'Routing and server rendering, once React feels easy.' },
        ] },
        { t: 'h', text: 'When NOT to pick each' },
        { t: 'table', head: ['Option', 'Skip it for now if...'], rows: [
          ['React', 'Every job you want clearly asks for Angular, such as a specific bank or services account'],
          ['Next.js', 'You have not built at least two React projects'],
          ['Angular', 'You are a complete beginner without TypeScript or OOP knowledge and you want quick wins'],
          ['Vue', 'You need maximum job count in a city where listings are dominated by React'],
          ['Svelte', 'You are optimising for first-job odds rather than developer joy'],
        ] },
        { t: 'quiz', q: 'You open a React project and cannot tell why a list is not updating. Which knowledge helps most?', options: ['Knowing three other frameworks', 'Solid JavaScript, especially arrays and objects', 'Memorising Next.js settings', 'A different code editor'], answer: 1, why: 'The UI libraries are thin layers over JavaScript. Most "framework bugs" a beginner meets are really bugs in how arrays, objects or async code are used.' },
        { t: 'table', title: 'Symptom, cause, fix', head: ['Beginner problem in React', 'Cause', 'Fix'], rows: [
          ['Value changed but screen did not', 'Edited an array or object in place', 'Create a new one and set it'],
          ['The page loops or freezes', 'A setter is called during rendering, or an effect updates what it depends on', 'Move it into an event handler or fix the dependencies'],
          ['"Each child should have a unique key" warning', 'List items have no stable id', 'Give each a `key` from your data'],
          ['Click handler runs immediately', 'Wrote `onClick={save()}`', 'Write `onClick={save}` or `onClick={() => save(id)}`'],
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Build a counter with plain HTML and JavaScript first: a button and a number. Only then rebuild it in the framework you chose. A correct result: both count up on click, and you can say which line in the plain version updates the page and why the framework version needs no such line.' },
        { t: 'qa', title: 'Interview angle', items: [
          { q: 'Why React and not Angular?', a: 'React is a library focused on UI with a huge ecosystem, so I can choose tools per project, and listings in my target market asked for it most often. Angular is excellent for large, structured teams, and I know the core ideas (components, services, routing) carry across both.' },
          { q: 'What is the difference between React and Next.js?', a: 'React builds the UI with components. Next.js is a framework on top of React that adds routing, server-side rendering, server components, API routes and build optimisations. React alone runs mostly in the browser unless you add those pieces yourself.' },
          { q: 'What does a framework give you that plain JavaScript does not?', a: 'A structured way to keep the UI in sync with state, reusable components, routing, and a large ecosystem. The price is bundle size and a learning curve, which is why understanding plain JavaScript first matters.' },
        ] },
        { t: 'keypoints', items: [
          'HTML, CSS and JavaScript come first, with no exceptions.',
          'React is the safest default: most listings and the biggest ecosystem.',
          'Next.js is React plus routing, rendering and more. Learn React first.',
          'Angular fits enterprise and IT-services hiring; steeper but structured.',
          'Vue and Svelte are friendly and good, with fewer entry-level openings.',
          'If you are unsure, pick React, add TypeScript, then Next.js.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 3
    {
      id: 'choosing-backend', title: 'Choosing a backend', minutes: 20, part: 'Part 2 · Pick your layers',
      summary: 'Node.js, NestJS, Python, Java Spring Boot, with a short look at Go and .NET. Who uses each, and why many AI products run Python and Node together.',
      blocks: [
        { t: 'h', text: 'What the backend actually does' },
        { t: 'p', text: "The backend receives requests from the frontend, checks who is asking, applies business rules, talks to the database, and sends back a response. The language is a detail. The skills are the same everywhere: HTTP, REST design, authentication, validation, data modelling, error handling." },
        { t: 'diagram', kind: 'seq', title: 'One request through a backend', caption: 'Whatever language you pick, this conversation is the same.', actors: ['Browser', 'API server', 'Database'], messages: [
          { from: 0, to: 1, text: 'POST /orders (JSON + token)' },
          { from: 1, to: 1, text: 'Verify token, validate input' },
          { from: 1, to: 2, text: 'INSERT order' },
          { from: 2, to: 1, text: 'Saved (id 42)', dashed: true },
          { from: 1, to: 0, text: '201 Created + JSON', dashed: true },
        ] },
        { t: 'h', text: 'The main options' },
        { t: 'table', title: 'Backend cheat-sheet', head: ['Option', 'What it is', 'Learning curve', 'Job demand', 'Best for', 'Think twice if'], rows: [
          ['**Node.js + Express**', 'JavaScript on the server; Express is a minimal web framework', 'Gentle if you know JS', 'High, especially start-ups and product teams', 'APIs, real-time apps, full-stack JavaScript, quick MVPs', 'You need heavy CPU computation or strict structure by default'],
          ['**NestJS**', 'A structured Node.js framework in TypeScript with modules and dependency injection', 'Moderate', 'Growing in funded SaaS and mid-size teams', 'Larger APIs, teams that like convention', 'You are a JavaScript beginner'],
          ['**Python: FastAPI**', 'Modern, fast async API framework with automatic docs', 'Gentle', 'Growing quickly, tied to AI and data work', 'AI backends, ML serving, clean APIs', 'You want server-rendered pages with many built-ins'],
          ['**Python: Django**', 'Batteries-included framework: ORM, admin, auth', 'Moderate', 'Steady', 'Content products, internal tools, fast full apps', 'You want maximum flexibility'],
          ['**Python: Flask**', 'Small, flexible micro-framework', 'Gentle', 'Lower for new projects, still seen in older codebases', 'Small services, learning', 'You want modern async and built-in validation'],
          ['**Java + Spring Boot**', 'The standard enterprise Java stack', 'Steep', 'Very high in IT-services, banks, large enterprises', 'Large, long-lived, high-reliability systems', 'You want to ship a prototype this weekend'],
          ['**Go**', 'Compiled, simple, fast language by Google', 'Moderate', 'Smaller, mostly infrastructure and scale-ups', 'High-throughput services, cloud tooling', 'You are a first-time programmer'],
          ['**.NET (C#)**', 'Microsoft ecosystem, ASP.NET Core', 'Moderate to steep', 'Strong in enterprises and some services firms', 'Windows-centric enterprises, large business apps', 'Your target market uses almost no Microsoft stack'],
        ] },
        { t: 'hand', text: 'Do not try to read this whole table as a to-do list. You are picking one row.' },
        { t: 'h', text: 'Node.js with Express' },
        { t: 'p', text: "Node.js runs JavaScript outside the browser. Netflix, LinkedIn and PayPal are among the well-known companies that have publicly talked about using Node.js in parts of their systems. For a student who already writes JavaScript for the frontend, Node removes a whole language switch: one language, one set of tools, easy sharing of types and validation logic." },
        { t: 'code', lang: 'js', title: 'A minimal Express API', code: `import express from 'express';

const app = express();
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(3000, () => console.log('Listening on 3000'));`, notes: [{ line: 4, text: 'Middleware that parses JSON request bodies.' }, { line: 6, text: 'A route: method, path, handler.' }, { line: 7, text: 'Respond with JSON; status 200 by default.' }, { line: 10, text: 'Start the HTTP server.' }] },
        { t: 'hand', text: 'Read it as: "when someone asks for `/health`, run this function and send back this answer". `app.listen(3000)` means "stay awake and wait at door number 3000". Nearly every backend, in any language, is a longer version of this: an address, a function, a reply.' },
        { t: 'h', text: 'NestJS' },
        { t: 'p', text: "NestJS adds structure to Node: modules, controllers, services and dependency injection, all in TypeScript. It feels familiar to people from Angular or Spring. Teams adopt it when an Express codebase starts to sprawl. As a beginner, learn Express first so you understand what Nest is organising for you." },
        { t: 'h', text: 'Python: FastAPI, Django, Flask' },
        { t: 'p', text: "Python is beginner friendly and the main language of data science and machine learning. Instagram and Pinterest are commonly cited Django users, and Dropbox and Spotify have long used Python heavily. **FastAPI** has become popular for new APIs because it uses type hints for validation and generates interactive docs automatically." },
        { t: 'code', lang: 'python', title: 'The same health endpoint in FastAPI', code: `from fastapi import FastAPI

app = FastAPI()

@app.get("/health")
def health():
    return {"status": "ok"}`, notes: [{ line: 5, text: 'Decorator registers the route.' }, { line: 7, text: 'Returned dicts become JSON automatically.' }] },
        { t: 'h', text: 'Java with Spring Boot' },
        { t: 'p', text: "Java is the backbone of enterprise software. Banks, insurance, telecom and e-commerce giants run large Java systems, and Netflix has publicly described heavy use of Spring Boot. In India, IT-services companies and enterprise product teams hire Java developers in large numbers, which makes it a very practical path for campus placements." },
        { t: 'callout', kind: 'info', title: 'The trade-off', text: 'Java has a steeper start (types, OOP, build tools, annotations) and more boilerplate. In return you get a huge job market, mature tooling and long career stability. It is a strong choice if services and enterprise hiring is your target.' },
        { t: 'h', text: 'Go and .NET in brief' },
        { t: 'list', items: [
          '**Go:** Docker and Kubernetes are written in Go, and Google and Uber use it for services. It is simple and fast, but entry-level openings are fewer. A good second language for backend and cloud work.',
          '**.NET (C#):** Strong in enterprises that run on Microsoft products. Stack Overflow itself is a well-known .NET user. Common in some IT-services accounts and corporate teams.',
        ] },
        { t: 'h', text: 'Why many AI products use Python and Node together' },
        { t: 'p', text: "It is common for an AI product to have two backend layers. A **Node.js (or TypeScript) service** handles the web app: authentication, billing, streaming responses to the browser, and talking to the database. A **Python service** handles the AI work: calling models, building retrieval pipelines, processing documents, and using libraries that exist mainly in Python." },
        { t: 'diagram', kind: 'graph', title: 'A common AI product architecture', caption: 'Each language does what its ecosystem is best at. Not every product needs both.', nodes: [
          { id: 'ui', label: 'Next.js UI', x: 10, y: 50, tone: 'cyan' },
          { id: 'node', label: 'Node/TS API', sub: 'auth, billing', x: 40, y: 25, tone: 'green' },
          { id: 'py', label: 'Python AI service', x: 40, y: 78, tone: 'violet' },
          { id: 'db', label: 'PostgreSQL', x: 75, y: 25, tone: 'amber' },
          { id: 'vec', label: 'Vector store', x: 75, y: 78, tone: 'pink' },
          { id: 'llm', label: 'LLM API', x: 92, y: 52, tone: 'gray' },
        ], edges: [
          { from: 'ui', to: 'node', directed: true },
          { from: 'node', to: 'py', label: 'tasks', directed: true },
          { from: 'node', to: 'db', directed: true },
          { from: 'py', to: 'vec', directed: true },
          { from: 'py', to: 'llm', directed: true },
        ] },
        { t: 'hand', text: 'Why two services and not one? Each language keeps the job it is comfortable with. The web service talks to people and must answer quickly. The Python service does the slower AI work. They talk over HTTP, so neither needs to know what the other is written in.' },
        { t: 'quiz', q: 'Why might an AI start-up use both Node.js and Python?', options: ['Because one language cannot handle HTTP', 'Node suits the web app layer and streaming, Python suits the AI and data libraries', 'It is required by PostgreSQL', 'Python cannot call external APIs'], answer: 1, why: 'Each language is strong in a different area. Many teams also start with just one and add the second only when the product needs it.' },
        { t: 'h', text: 'Mapping backends to company types' },
        { t: 'table', title: 'Who commonly hires for which backend', head: ['Company type', 'Most common', 'Next most common', 'Typical first role'], rows: [
          ['Product start-ups', 'Node.js (Express, NestJS)', 'Python (FastAPI, Django), Go', 'Full stack or backend developer'],
          ['Funded SaaS', 'Node.js with TypeScript, Java, Go', 'Python', 'Software engineer'],
          ['Big tech', 'Java, C++, Go, Python', 'Node.js for some web tooling', 'SDE (algorithm-heavy interviews)'],
          ['IT-services and enterprises', 'Java (Spring Boot), .NET', 'Python, Node.js', 'Associate engineer, trainee'],
          ['AI-first', 'Python plus Node.js/TypeScript', 'Go', 'AI full stack developer'],
          ['Agencies and freelancing', 'Node.js, PHP', 'Python, Laravel, WordPress', 'Freelance full stack'],
        ] },
        { t: 'analogy', title: 'In real life', text: 'Backend languages are like different banks\' counters. The forms and the staff look different, but each one checks who you are, checks the request, updates the ledger and hands you a receipt.' },
        { t: 'h', text: 'Walkthrough: the same request, with failures' },
        { t: 'p', text: 'The diagram at the top showed the happy path. Interviewers care about the others, and they are the same in every language.' },
        { t: 'table', title: '`POST /orders` under different conditions', head: ['Condition', 'What the server does', 'Reply'], rows: [
          ['No login token', 'Stops before reading the order', '`401`'],
          ['Logged in, quantity is -3', 'Rejects the input', '`400`'],
          ['Product does not exist', 'Looks it up, finds nothing', '`404` or `400`, be consistent'],
          ['Last item just sold', 'The database refuses to go below zero', '`409`'],
          ['Database is down', 'Logs the error, hides the details', '`500` or `503`'],
          ['All fine', 'Saves and returns the new order', '`201`'],
        ] },
        { t: 'table', title: 'Signs you chose by habit, not need', head: ['Need', 'Usually fine with any of these', 'Where the choice starts to matter'], rows: [
          ['A small CRUD app (create, read, update, delete)', 'Express, FastAPI, Spring Boot', 'Rarely'],
          ['Heavy number crunching per request', '-', 'Plain Node blocks other requests; move the work out or use another tool'],
          ['Many AI and data libraries', '-', 'Python has the widest choice'],
          ['Joining an existing company system', '-', 'Use what the team uses'],
        ] },
        { t: 'h', text: 'The recommendation' },
        { t: 'callout', kind: 'tip', title: 'If you are unsure, pick Node.js with TypeScript', text: 'If you are going with React, Node.js gives you one language across the stack, a fast path to a deployed full-stack project, and strong start-up demand. Choose **Java + Spring Boot** if services, enterprise or campus placements are your target. Choose **Python + FastAPI** if AI or data work excites you most. All three are good; the mistake is trying to learn all three at once.' },
        { t: 'quiz', q: 'Your target is campus placements with IT-services and enterprise companies. Which backend is the most sensible focus?', options: ['Whatever was released most recently', 'Go, because it is fast', 'Java with Spring Boot', 'No backend, only CSS'], answer: 2, why: 'Services and enterprise teams hire Java developers in large numbers, so it matches where you want to be hired. Fast or new does not help if few openings ask for it.' },
        { t: 'compare', left: { title: 'Pick Node.js when', tone: 'good', items: ['You already learned JavaScript', 'You want to build full-stack projects quickly', 'You target start-ups and product teams'] }, right: { title: 'Pick Java or Python when', tone: 'neutral', items: ['Java: services, banks, enterprise, campus drives', 'Python: AI, data, automation, ML-serving APIs', 'You already enjoy that language more'] } },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Write the health endpoint in the backend you chose, run it, and open `http://localhost:3000/health` (FastAPI uses port 8000 by default when started with `fastapi dev`). A correct result: the browser shows `{"status":"ok"}`, and asking for `/nothing` gives a not-found reply.' },
        { t: 'qa', title: 'Interview angle', items: [
          { q: 'Why did you choose Node.js for your backend?', a: 'I was already using JavaScript on the frontend, so one language meant faster learning and shared knowledge. Node handles many concurrent I/O-bound requests well, which suits APIs. For CPU-heavy work I would use a worker or a separate service.' },
          { q: 'When would you not use Node.js?', a: 'For heavy CPU-bound computation on the main thread, or in an organisation that has standardised on another platform with strong internal tooling. Then I would follow the team standard.' },
          { q: 'FastAPI, Django or Flask?', a: 'FastAPI for modern APIs and AI backends with automatic validation and docs. Django when I want a full framework with ORM, admin and auth built in. Flask for tiny services or learning.' },
          { q: 'Why is Java still so widely used?', a: 'Mature ecosystem, strong typing, excellent tooling, performance, and a huge existing codebase in banks and enterprises. Rewriting working systems is costly, so Java hiring continues.' },
        ] },
        { t: 'keypoints', items: [
          'The backend skills (HTTP, REST, auth, data modelling) transfer across languages.',
          'Node.js with TypeScript is the best default if you are going with React.',
          'Java + Spring Boot is the strongest path for services, banks and enterprise hiring.',
          'Python + FastAPI fits AI and data-heavy products.',
          'Many AI products use Python for the AI layer and Node/TypeScript for the web layer.',
          'Go and .NET are valid, but not the best first pick for most freshers.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 4
    {
      id: 'choosing-database', title: 'Choosing a database', minutes: 18, part: 'Part 2 · Pick your layers',
      summary: 'PostgreSQL, MySQL or MongoDB, plus Redis, SQLite and vector databases. Learn SQL first, and choose by how your data is shaped.',
      blocks: [
        { t: 'h', text: 'What the database decides for you' },
        { t: 'p', text: "The database is where your product's memory lives: users, orders, messages, payments. Code can be rewritten in a weekend. Data cannot. That is why choosing a database deserves a little more thought than choosing a CSS library." },
        { t: 'callout', kind: 'remember', title: 'SQL always', text: 'Whatever else you learn, learn SQL. It is asked in nearly every full stack, backend and software interview, and it works across PostgreSQL, MySQL, SQL Server, Oracle and even SQLite. Learning SQL first makes every other database easier to understand.' },
        { t: 'h', text: 'Relational vs document: two ways to model data' },
        { t: 'compare', left: { title: 'Relational (PostgreSQL, MySQL)', tone: 'good', items: ['Data lives in tables with rows and columns', 'Relationships through foreign keys and joins', 'Strict schema, strong constraints', 'Transactions (ACID) protect money-like data'] }, right: { title: 'Document (MongoDB)', tone: 'neutral', items: ['Data lives in JSON-like documents', 'Related data is often nested inside one document', 'Flexible schema, quick to change early on', 'Great when each record is self-contained'] } },
        { t: 'diagram', kind: 'tree', title: 'The same order stored two ways', caption: 'Relational splits data across tables joined by ids. A document store keeps the whole order together.', root: { label: 'Order #42', sub: 'what we want to store', children: [
          { label: 'Relational', sub: 'tables', children: [
            { label: 'orders', sub: 'id, user_id, total' },
            { label: 'order_items', sub: 'order_id, product_id, qty' },
            { label: 'users', sub: 'id, name, email' },
          ] },
          { label: 'Document', sub: 'one JSON document', children: [
            { label: 'order', sub: '{ user, items: [...], total }' },
          ] },
        ] } },
        { t: 'hand', text: 'The picture to keep: a **relational** database is a set of linked spreadsheets, where each fact is written once and others point to it. A **document** database keeps one folder per thing with everything inside. Folders are quick to grab. But if a fact is copied into 500 folders, changing it means changing 500.' },
        { t: 'h', text: 'Walkthrough: changing one customer\'s address' },
        { t: 'table', title: 'One customer with three orders', head: ['Step', 'Relational', 'Document with the address copied into each order'], rows: [
          ['Stored as', '1 user row, 3 order rows pointing to it', '3 order documents, each holding the address'],
          ['Address changes', 'Update 1 row', 'Update 3 documents, or accept differences'],
          ['Want the old address on old invoices', 'You must copy it on purpose', 'You already have it'],
        ] },
        { t: 'p', text: 'The last row matters: copying is not always a mistake. An invoice should keep the address used at the time. Good design asks of every fact: should it follow later changes, or be frozen?' },
        { t: 'code', lang: 'javascript', title: 'The document version of one order', code: `{
  _id: 101,
  userId: 1,
  status: 'paid',
  shipTo: { city: 'Pune', pin: '411001' },
  items: [ { sku: 'MUG', qty: 2, priceEach: 250 } ],
  total: 500,
}`, notes: [
          { line: 3, text: 'A reference: the user lives in another collection.' },
          { line: 5, text: 'A snapshot, frozen with the order on purpose.' },
          { line: 6, text: 'Items are embedded because they are always read with the order.' },
        ] },
        { t: 'h', text: 'The big three compared' },
        { t: 'table', title: 'Database cheat-sheet', head: ['', 'PostgreSQL', 'MySQL', 'MongoDB'], rows: [
          ['**Type**', 'Relational (SQL)', 'Relational (SQL)', 'Document (NoSQL)'],
          ['**Strengths**', 'Rich features, JSON support, extensions, strong standards compliance', 'Simple, fast reads, enormous existing usage', 'Flexible schema, natural fit for JSON, easy horizontal scaling options'],
          ['**Consistency**', 'Full ACID transactions', 'Full ACID with the InnoDB engine', 'Multi-document transactions supported, but data model encourages denormalising'],
          ['**Best for**', 'Most new products, SaaS, analytics, anything with relations', 'Web apps, content sites, legacy and WordPress-based systems', 'Content, catalogues, event data, quick prototypes'],
          ['**Commonly used by**', 'Many start-ups and modern SaaS; Instagram has talked publicly about Postgres', 'Meta, Uber, Shopify and a huge share of the web (WordPress)', 'Many start-ups and product teams, often in Node.js stacks'],
          ['**Learning curve**', 'Gentle for basics, deep for advanced', 'Gentle', 'Gentle at first, tricky for modelling and queries at scale'],
          ['**Think twice if**', 'You only need a tiny local file store', 'You need advanced SQL features and extensions', 'Your data is highly relational (users, orders, payments, inventory)'],
        ] },
        { t: 'hand', text: 'MongoDB is easy to start and easy to model badly. Relational data in a document store gets painful when you need reports across collections.' },
        { t: 'callout', kind: 'info', title: 'Popularity check', text: 'In the Stack Overflow Developer Survey 2025, PostgreSQL ranks as the most used database (about 56 percent of all respondents and 58 percent of professional developers), ahead of MySQL and SQLite. MongoDB is also widely used. Numbers differ slightly between reports, so treat them as a direction.' },
        { t: 'h', text: 'Short notes on the others' },
        { t: 'cards', items: [
          { icon: 'Redis', title: 'Redis', text: 'An in-memory store used for caching, sessions, rate limiting and queues. You add it to a stack; you rarely use it as the main database.' },
          { icon: 'SQLite', title: 'SQLite', text: 'A tiny database in a single file. Perfect for learning, prototypes, mobile apps and local tools. Not meant for many concurrent writers.' },
          { icon: 'Vector', title: 'Vector databases', text: 'Store embeddings for similarity search in AI apps. Options include dedicated stores and the pgvector extension for PostgreSQL. Learn them after you know normal databases.' },
          { icon: 'Cloud', title: 'Managed services', text: 'Hosted PostgreSQL or MongoDB from cloud providers lets you skip server setup and focus on your product.' },
        ] },
        { t: 'h', text: 'How to decide, step by step' },
        { t: 'diagram', kind: 'flow', title: 'Database decision flow', caption: 'When in doubt, the left path wins: start with PostgreSQL.', direction: 'col', steps: [
          { label: 'Is your data connected? (users, orders, payments)', sub: 'Yes for most products', tone: 'violet' },
          { label: 'Need strict correctness and reports?', sub: 'Money, inventory, bookings', tone: 'cyan' },
          { label: 'Choose PostgreSQL (or MySQL if your company uses it)', sub: 'Learn SQL and joins', tone: 'green' },
          { label: 'Add Redis for caching or sessions if needed', sub: 'Later, when you feel the slowness', tone: 'amber' },
          { label: 'Add a vector store only for AI search', sub: 'pgvector is a good first step', tone: 'pink' },
        ] },
        { t: 'quiz', q: 'You are building an e-commerce app with users, orders, products and payments. Which database is the best default?', options: ['MongoDB, because JSON is easy', 'PostgreSQL, because the data is relational and needs transactions', 'Redis, because it is fast', 'A text file'], answer: 1, why: 'Orders, payments and inventory are related and need transactional guarantees. A relational database fits naturally.' },
        { t: 'h', text: 'What to learn first' },
        { t: 'steps', items: [
          { title: 'SQL basics', text: '`SELECT`, `WHERE`, `ORDER BY`, `GROUP BY`, `JOIN`, `INSERT`, `UPDATE`, `DELETE`.' },
          { title: 'Data modelling', text: 'Tables, primary keys, foreign keys, one-to-many and many-to-many, normalisation basics.' },
          { title: 'Indexes and transactions', text: 'Why queries are slow, what an index does, and what ACID means in practice.' },
          { title: 'Use it from code', text: 'Connect from Node.js with a query builder or ORM. Understand the SQL it generates.' },
          { title: 'Then explore', text: 'Try MongoDB for one small project to compare. Add Redis for caching.' },
        ] },
        { t: 'code', lang: 'sql', title: 'A first useful query: top customers by spend', code: `SELECT u.name, SUM(o.total) AS spent
FROM users u
JOIN orders o ON o.user_id = u.id
WHERE o.status = 'paid'
GROUP BY u.name
ORDER BY spent DESC
LIMIT 5;`, notes: [{ line: 3, text: 'JOIN connects rows through the foreign key.' }, { line: 4, text: 'Filter before grouping.' }, { line: 5, text: 'One result row per customer.' }, { line: 7, text: 'LIMIT keeps the result small.' }] },
        { t: 'hand', text: '**ACID** and "transaction" will come up soon, so here is the idea: a **transaction** groups several changes so that all of them happen or none do. Money leaves one account and reaches the other, or nothing moves. It never stops halfway.' },
        { t: 'quiz', q: 'In the query above, what does `JOIN orders o ON o.user_id = u.id` do?', options: ['Copies all orders into the users table permanently', 'Deletes users without orders', 'Sorts the orders by date', 'Matches each order to the user who placed it'], answer: 3, why: 'A join lines up rows from two tables for this query only, using the matching id. Nothing in the stored tables changes.' },
        { t: 'h', text: 'Trace the query with real values' },
        { t: 'diagram', kind: 'cells', title: 'The orders table', rows: [
          { label: 'id', cells: ['101', '102', '103', '104', '105'] },
          { label: 'user', cells: ['Asha', 'Asha', 'Ravi', 'Ravi', 'Meena'] },
          { label: 'total', cells: ['500', '300', '900', '200', '400'] },
          { label: 'status', cells: ['paid', 'paid', 'paid', 'cancelled', 'pending'] },
        ] },
        { t: 'table', title: 'What each clause leaves behind', head: ['Clause', 'Rows left'], rows: [
          ['`JOIN`', '5 rows, each now with the user\'s name'],
          ['`WHERE o.status = \'paid\'`', 'orders 101, 102, 103'],
          ['`GROUP BY u.name`', 'Asha (500, 300), Ravi (900)'],
          ['`SUM` and `ORDER BY spent DESC`', 'Ravi 900, then Asha 800'],
        ] },
        { t: 'p', text: 'Meena does not appear at all, because she has no paid order. If you needed every customer, including those with zero, you would use a `LEFT JOIN` and put the status condition in the `ON` part. Interviewers love that follow-up.' },
        { t: 'h', text: 'Company-type mapping' },
        { t: 'table', head: ['Company type', 'Likely database', 'Interview emphasis'], rows: [
          ['Start-ups and SaaS', 'PostgreSQL, MongoDB, Redis', 'Schema design, joins, basic indexing'],
          ['IT-services and enterprises', 'Oracle, SQL Server, MySQL, PostgreSQL', 'SQL queries, normalisation, joins, stored procedures'],
          ['Big tech', 'Varies, many internal systems', 'Data structures; SQL for screening'],
          ['AI-first', 'PostgreSQL plus vector search', 'Embeddings, retrieval, plain SQL'],
          ['Agencies', 'MySQL, PostgreSQL, MongoDB', 'Getting a working product shipped'],
        ] },
        { t: 'analogy', title: 'In real life', text: 'A relational database is a library with a catalogue: each book is listed once and loans point to it. A document store is a set of ready packed lunch boxes: grab one and everything is inside, but changing the recipe means repacking every box.' },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'On paper, design tables for a college library: students, books and loans. A correct result: loans holds `student_id` and `book_id`, no student name is copied into it, and you can describe the query that lists books not yet returned.' },
        { t: 'qa', title: 'Interview angle', items: [
          { q: 'Why did you choose PostgreSQL over MongoDB?', a: 'My data is relational: users, orders and items with clear relationships and a need for transactions. PostgreSQL gives constraints and joins, and it also supports JSON columns when I need flexible fields.' },
          { q: 'What is ACID?', a: 'Atomicity (all or nothing), Consistency (valid state to valid state), Isolation (concurrent transactions do not corrupt each other), Durability (committed data survives a crash).' },
          { q: 'When would you pick a document database?', a: 'When records are self-contained and shaped differently, such as a content catalogue or event logs, and when I want to iterate on the schema quickly. I would still think about how I will query and report on the data later.' },
          { q: 'What does an index do and what does it cost?', a: 'It speeds up lookups on a column by keeping a sorted structure, usually a B-tree. The cost is extra storage and slower writes, so index what you query often.' },
        ] },
        { t: 'keypoints', items: [
          'Learn SQL first; it is useful in almost every interview.',
          'PostgreSQL is the best default for new products; MySQL is common in legacy and large-scale web systems.',
          'MongoDB suits flexible, self-contained documents, not highly relational data.',
          'Redis is an add-on for caching and sessions, SQLite is for small local use.',
          'Vector databases or pgvector come later, for AI similarity search.',
          'Choose by data shape and consistency needs, not by hype.',
        ] },
      ],
    },

    // ───────────────────────────────────────── Full stack combinations
    {
      id: 'full-stack-combinations', title: "MERN, MEAN, Java or Python full stack", minutes: 13, part: 'Part 2 · Pick your layers',
      summary: "The four combinations you will see most in job posts, compared side by side, with a way to pick one.",
      blocks: [
        { t: 'h', text: "Same job, four sets of tools" },
        { t: 'p', text: "All four build the same kind of thing: a screen, a server and a database. A user taps, the server checks the request, the database remembers. What changes is the language and the tools at each layer." },
        { t: 'diagram', kind: 'tree', title: "The four combinations layer by layer", root: { label: "Full stack", children: [
          { label: "MERN", children: [{ label: "React" }, { label: "Express" }, { label: "MongoDB" }] },
          { label: "MEAN", children: [{ label: "Angular" }, { label: "Express" }, { label: "MongoDB" }] },
          { label: "Java", children: [{ label: "React" }, { label: "Spring" }, { label: "SQL" }] },
          { label: "Python", children: [{ label: "React" }, { label: "FastAPI" }, { label: "SQL" }] },
        ] } },
        { t: 'p', text: "MERN and MEAN both run the server on **Node.js**, which is why the N is in their names. Java full stack may use Angular in place of React, and Python full stack may use Django in place of FastAPI. **SQL** here means a relational database such as PostgreSQL or MySQL." },
        { t: 'hand', text: "Look at what repeats: a screen, requests, a server, stored data, login. Learn those well once and a second combination is mostly new spelling." },
        { t: 'h', text: "Side by side" },
        { t: 'table', title: "MERN, MEAN, Java and Python full stack", head: ['', 'MERN', 'MEAN', 'Java full stack', 'Python full stack'], rows: [
          ["**Screens**", "React", "Angular", "React or Angular", "React (or Django pages)"],
          ["**Server**", "Node.js with Express", "Node.js with Express", "Java with Spring Boot", "Python with FastAPI or Django"],
          ["**Usual database**", "MongoDB", "MongoDB", "PostgreSQL, MySQL or Oracle", "PostgreSQL"],
          ["**Languages to learn**", "JavaScript", "TypeScript and JavaScript", "Java and JavaScript", "Python and JavaScript"],
          ["**Start for a beginner**", "Gentle: one language", "Steeper: TypeScript and framework rules", "Steeper: types, OOP, build tools", "Gentle server language, plus JavaScript for screens"],
          ["**Often seen in**", "Startups, products, freelance work", "Enterprise dashboards and internal tools", "Banks, enterprises, service and product companies", "AI and data heavy products, startups"],
          ["**Strength**", "Quick to build with", "Consistent structure for big teams", "Mature tooling for large systems", "Close to the AI and data libraries"],
          ["**Watch out**", "SQL is still expected in many jobs", "Fewer openings than React in many markets", "More setup before you see results", "You still need frontend skills"],
        ] },
        { t: 'callout', kind: 'info', title: "Tendencies, not rules", text: "\"Often seen in\" describes common patterns. Demand differs by city and year. Count the job posts for your own target before deciding." },
        { t: 'analogy', title: "In real life", text: "Four kitchens can cook the same meal. One uses gas, one induction, one a wood oven. A good cook moves between them, but should learn on one." },
        { t: 'quiz', q: "Which two combinations share the same server and database tools and differ only in how screens are built?", options: ["Java and Python full stack", "MERN and Python full stack", "MERN and MEAN", "MEAN and Java full stack"], answer: 2, why: "MERN and MEAN both use Node.js, Express and MongoDB. MERN builds screens with React, MEAN with Angular." },
        { t: 'h', text: "The same endpoint in three server tools" },
        { t: 'p', text: "Here is one small job, \"give me order number 5\", in each server style. You do not need to understand every symbol. Notice how alike the idea is." },
        { t: 'codetabs', tabs: [
          { label: "Express (MERN, MEAN)", lang: 'javascript', code: `app.get('/orders/:id', async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) return res.sendStatus(404);
  res.json(order);
});`, notes: [{ line: 1, text: "The address, with a changing id." }, { line: 3, text: "404 means not found." }] },
          { label: "Spring Boot (Java)", lang: 'java', code: `@GetMapping("/orders/{id}")
public ResponseEntity<Order> get(@PathVariable Long id) {
    return orders.findById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
}`, notes: [{ line: 1, text: "The same address, written as an annotation." }, { line: 5, text: "The same 404." }] },
          { label: "FastAPI (Python)", lang: 'python', code: `@app.get("/orders/{order_id}")
def get_order(order_id: int):
    order = orders.get(order_id)
    if order is None:
        raise HTTPException(status_code=404)
    return order`, notes: [{ line: 1, text: "The same address again." }, { line: 2, text: "The type hint rejects an id that is not a number." }] },
        ] },
        { t: 'hand', text: "Real apps also check who is asking before returning an order. Without that, anyone could read order 6 by changing the number, in any of the three." },
        { t: 'h', text: 'Walkthrough: one tap in each combination' },
        { t: 'diagram', kind: 'seq', title: '"Show order 5" in a Java full stack app', actors: ['Browser', 'React', 'Spring controller', 'Repository', 'PostgreSQL'], messages: [
          { from: 0, to: 1, text: 'open /orders/5' },
          { from: 1, to: 2, text: 'GET /api/orders/5 with login token' },
          { from: 2, to: 2, text: 'who is asking? is it their order?' },
          { from: 2, to: 3, text: 'findById(5)' },
          { from: 3, to: 4, text: 'SELECT ...' },
          { from: 4, to: 3, text: 'one row', dashed: true },
          { from: 2, to: 1, text: 'JSON', dashed: true },
          { from: 1, to: 0, text: 'draw it', dashed: true },
        ] },
        { t: 'p', text: 'Swap the middle three actors and you have the others. In MERN they become an Express handler, a Mongoose model and MongoDB. In Python they become a FastAPI function, a database layer and PostgreSQL. The first and last arrows do not change at all.' },
        { t: 'table', title: 'What moves with you', head: ['Skill', 'Carries over to another combination?', 'New things to learn'], rows: [
          ['HTML, CSS, React', 'Fully', 'Nothing, unless moving to Angular'],
          ['HTTP, REST, status codes', 'Fully', 'New syntax for routes'],
          ['Login and permissions', 'Ideas fully', 'The library'],
          ['SQL', 'Between Java and Python', 'Moving from MongoDB: tables and joins'],
          ['Server language', 'Little', 'Syntax, tooling, testing habits'],
        ] },
        { t: 'code', lang: 'text', title: 'A command sheet for starting each one', code: `React screen          npm create vite@latest
Angular screen        ng new            (after installing the Angular CLI)
Express server        npm init -y, then npm install express
Spring Boot server    generate a project at start.spring.io
FastAPI server        pip install "fastapi[standard]" inside a virtual environment`, notes: [
          { line: 1, text: 'Vite asks a few questions and creates the project folder.' },
          { line: 4, text: 'A web page where you tick what you need and download a ready project.' },
          { line: 5, text: 'A virtual environment keeps one project\'s Python packages separate from others.' },
        ] },
        { t: 'table', title: 'Symptom, cause, fix', head: ['Problem', 'Cause', 'Fix'], rows: [
          ['The screen cannot call the API during development', 'Different ports, so the browser blocks it', 'Use a development proxy or configure CORS'],
          ['"MERN or Java?" argued for weeks', 'No target role', 'Count posts and decide'],
          ['Half-finished projects in two stacks', 'Switching when stuck', 'Finish and deploy one'],
        ] },
        { t: 'analogy', title: 'In real life', text: 'Learning a second stack is like moving to a country that drives on the other side. Steering and braking are the same skills. A few habits need care for a couple of weeks.' },
        { t: 'h', text: "How to pick" },
        { t: 'diagram', kind: 'flow', direction: 'col', title: "A decision path", caption: "Job posts in your target market come first.", steps: [
          { label: "Do your target jobs name one?", sub: "Yes: learn that one", tone: 'amber' },
          { label: "Campus or enterprise hiring?", sub: "Java full stack is a strong choice", tone: 'violet' },
          { label: "AI or data products?", sub: "Python full stack", tone: 'pink' },
          { label: "Want to ship quickly in one language?", sub: "MERN", tone: 'cyan' },
          { label: "Angular openings near you?", sub: "MEAN", tone: 'green' },
        ] },
        { t: 'table', title: "Topics to study for each", head: ['Combination', 'Main topics in this app', 'Career goal to choose'], rows: [
          ["MERN", "HTML & CSS, JavaScript, React, Node.js & Express, MongoDB, REST APIs & Auth", "MERN Stack Developer"],
          ["MEAN", "HTML & CSS, JavaScript, TypeScript, Angular, Node.js & Express, MongoDB, REST APIs & Auth", "MEAN Stack Developer"],
          ["Java full stack", "HTML & CSS, JavaScript, Java, Java & Spring Boot, SQL & PostgreSQL, REST APIs & Auth, React", "Java Full Stack Developer"],
          ["Python full stack", "HTML & CSS, JavaScript, React, Python, FastAPI & Django, SQL & PostgreSQL, REST APIs & Auth", "Full Stack Developer, then add the Python topics yourself"],
        ] },
        { t: 'p', text: "All four also need **Git & GitHub** and **DSA Essentials**. Some topics may still show \"Coming soon\"." },
        { t: 'hand', text: "There is no separate Python full stack goal in this app today. The Full Stack roadmap teaches the web base, and you swap Node.js practice for Python." },
        { t: 'quiz', q: "A student's target companies mostly advertise Spring Boot roles, but a video says MERN is easier. What is the most sensible choice?", options: ["Learn Java full stack, because it matches the jobs they want", "Learn MERN and hope the companies change", "Learn all four at once", "Wait until one stack wins"], answer: 0, why: "The jobs you are aiming for matter more than which stack feels easiest in a video." },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Pick one combination and write the name of the tool for each layer, the language of each, and where login is checked. A correct result puts the permission check on the server, never only on the screen.' },
        { t: 'qa', title: "Interview angle", items: [
          { q: "What do MERN and MEAN stand for?", a: "MongoDB, Express, React, Node.js and MongoDB, Express, Angular, Node.js." },
          { q: "When would you choose a relational database over MongoDB?", a: "When data has clear relationships and needs joins, constraints and transactions across records, such as orders, payments and stock." },
          { q: "You built with MERN. How would you approach a Python backend?", a: "The HTTP, API design, login and data ideas carry over. I would learn Python basics, then rebuild one of my APIs in FastAPI to compare." },
        ] },
        { t: 'keypoints', items: [
          "All four are **full stack**: screen, server, database.",
          "MERN and MEAN differ in the screen tool: React or Angular.",
          "Java full stack is common in enterprise hiring. Python full stack sits close to AI and data.",
          "Choose by the jobs you want, then by what you enjoy.",
          "Learn one well before touching a second.",
        ] },
      ],
    },

    // ───────────────────────────────────────── 5
    {
      id: 'role-stack-maps', title: 'Role-wise stack maps', minutes: 17, part: 'Part 3 · Your plan',
      summary: 'Recommended stacks and what interviewers test for every role, with skip lists and portfolio ideas for Full Stack, AI Full Stack, Software Developer and SDE.',
      blocks: [
        { t: 'h', text: 'Job titles are fuzzy, skills are not' },
        { t: 'p', text: "Titles vary between companies. A Software Engineer at one firm does the same work as a Full Stack Developer at another. Use the titles below as **starting profiles**, then confirm with the actual job description." },
        { t: 'table', title: 'The master map', head: ['Role', 'Recommended stack', 'What interviewers test', 'Skip early'], rows: [
          ['**Full Stack Developer**', 'HTML, CSS, JavaScript, TypeScript, React, Node.js (Express), PostgreSQL, Git, REST and auth', 'Build a small feature live, React and JavaScript fundamentals, API design, SQL, a project walkthrough', 'Microservices, Kubernetes, many frameworks, advanced DevOps'],
          ['**AI Full Stack Developer**', 'Everything above plus Next.js, Python basics, LLM APIs, streaming responses, vector search (pgvector)', 'Full stack skills plus prompt design, retrieval basics, handling latency and failures, cost awareness', 'Training models from scratch, advanced maths, fine-tuning'],
          ['**Software Developer**', 'One main language (Java, JavaScript or Python), SQL, Git, OOP, REST, basic testing', 'Language depth, OOP, SQL, debugging, small coding problems', 'Chasing every new framework, deep cloud certifications'],
          ['**Software Engineer (SDE)**', 'One language for DSA (Java, C++, Python or JavaScript), CS fundamentals, system design basics, SQL', 'Data structures and algorithms, problem solving, OS and networking basics, design discussions', 'Big UI frameworks, fancy tooling, too many side projects'],
          ['**MERN Stack Developer**', 'HTML, CSS, JavaScript, React, Node.js (Express), MongoDB, REST and auth, Git', 'JavaScript, React, API design, MongoDB schema design', 'Angular, a second backend language'],
          ['**MEAN Stack Developer**', 'HTML, CSS, TypeScript, Angular, Node.js (Express), MongoDB, REST and auth, Git', 'TypeScript, Angular internals, Node.js, MongoDB', 'React, extra UI libraries'],
          ['**Java Full Stack Developer**', 'Java, Spring Boot, SQL database, REST and auth, React or Angular, Git', 'Core Java, Spring, SQL, DSA, basic frontend', 'Learning both React and Angular, microservices'],
          ['**DevOps Engineer**', 'Linux, Git, Python, Docker, one cloud, Kubernetes, Terraform, monitoring', 'Linux, networking, CI/CD, troubleshooting', 'Frontend frameworks, several clouds at once'],
          ['**Forward Deployed Engineer**', 'Python, SQL, FastAPI, REST and auth, LLM APIs and RAG, Git', 'Coding, data, AI quality, a customer case study', 'Training models from scratch, UI polish'],
        ] },
        { t: 'hand', text: 'Notice what is on the "skip" list. Saying no to things is how you finish the rest.' },
        { t: 'h', text: 'Full Stack Developer' },
        { t: 'p', text: 'This is the most common first target for people who like building visible products. You own the screen, the API and the data.' },
        { t: 'list', items: [
          '**Core stack:** React, TypeScript, Node.js with Express, PostgreSQL.',
          '**Also needed:** Git and GitHub, REST design, authentication (sessions or JWT), deployment on a free or low-cost platform.',
          '**Interview focus:** explain how data flows from button click to database and back. Write a small API. Fix a bug in React state.',
        ] },
        { t: 'callout', kind: 'tip', title: 'What to build (Full Stack)', text: '1) A task manager with login, projects and due dates. 2) A small marketplace with listings, cart and an order history. 3) A booking app (slots, conflicts, confirmation emails). Each one should be deployed with a README that explains your choices.' },
        { t: 'h', text: 'AI Full Stack Developer' },
        { t: 'p', text: 'This role builds products around language models: chat interfaces, document question-answering, workflow automation. The surprising part: **it is mostly full stack work with an AI layer**. A weak foundation shows up quickly, however impressive the demo.' },
        { t: 'diagram', kind: 'flow', title: 'Skill path for AI full stack', caption: 'Build the base before the AI layer. The AI layer is easier on a strong base.', steps: [
          { label: 'Full stack base', sub: 'React, Node, PostgreSQL', tone: 'cyan' },
          { label: 'Python and LLM APIs', sub: 'Call models, handle errors', tone: 'violet' },
          { label: 'Streaming UI', sub: 'Show tokens as they arrive', tone: 'green' },
          { label: 'Retrieval (RAG)', sub: 'Embeddings, pgvector', tone: 'amber' },
          { label: 'Evaluate and ship', sub: 'Costs, latency, safety', tone: 'pink' },
        ], edges: ['then', 'then', 'then', 'then'] },
        { t: 'hand', text: 'An AI feature is an ordinary web feature with one unusual part in the middle: a model whose answer can differ each time and can be wrong. Everything around it (login, saving data, handling errors) is the full stack work you already know, which is why the base comes first.' },
        { t: 'callout', kind: 'tip', title: 'What to build (AI Full Stack)', text: '1) A chat app over your own PDFs with citations. 2) A support assistant that answers from a small knowledge base and shows its sources. 3) An AI-assisted notes app that summarises and tags entries. Show how you handle failures, cost and slow responses.' },
        { t: 'quiz', q: 'What do hiring teams usually want from an AI full stack candidate first?', options: ['A custom-trained model', 'Solid full stack skills plus the ability to build reliable features around LLM APIs', 'Only prompt writing', 'Only a research paper'], answer: 1, why: 'Most AI products use existing models through APIs. The hard parts are the product, reliability, data handling and user experience.' },
        { t: 'h', text: 'Software Developer' },
        { t: 'p', text: 'This is the classic broad role in IT-services firms, enterprises and many product teams. Depth in one language and clean fundamentals matter more than a specific frontend framework.' },
        { t: 'list', items: [
          '**Stack:** pick one language (Java is common in services and enterprise, JavaScript or Python elsewhere), plus SQL, Git and REST.',
          '**Interview focus:** OOP, collections, exceptions, SQL queries, small coding problems, project explanation.',
          '**Skip early:** microservices, container orchestration, advanced cloud.',
        ] },
        { t: 'callout', kind: 'tip', title: 'What to build (Software Developer)', text: '1) A library or inventory management system with a REST API and a relational database. 2) An expense tracker with reports. 3) A CLI or web tool that solves a real small problem for your college or family business.' },
        { t: 'h', text: 'Software Engineer (SDE)' },
        { t: 'p', text: 'Big tech and many top product companies hire SDEs mostly on problem solving. The stack matters less than your ability to reason about data structures, complexity and design.' },
        { t: 'hand', text: '**Complexity** here means how the work grows as the data grows. Finding a name by checking every entry takes ten times longer with ten times more names. Looking it up in a hash map takes about the same time. Interviewers want you to notice that difference.' },
        { t: 'list', items: [
          '**Stack:** one language you know deeply (Java, C++, Python or JavaScript), plus SQL and basic networking and OS ideas.',
          '**Interview focus:** arrays, strings, hash maps, trees, graphs, recursion, dynamic programming, then system design at the right level for your experience.',
          '**Skip early:** polishing UI, learning many frameworks.',
        ] },
        { t: 'callout', kind: 'tip', title: 'What to build (SDE)', text: '1) A URL shortener with a clean API. 2) A rate limiter or an in-memory cache with eviction. 3) A small search or autocomplete service. These show design thinking, not just screens.' },
        { t: 'diagram', kind: 'flow', title: 'How to use a profile', steps: [{ label: 'Pick the profile', sub: 'from the table', tone: 'violet' }, { label: 'Compare with five real posts', sub: 'cyan' }, { label: 'Mark what you already have', sub: 'green' }, { label: 'Learn the biggest gap', sub: 'amber' }, { label: 'Prove it with a project', sub: 'pink' }] },
        { t: 'analogy', title: 'In real life', text: 'A role profile is a packing list for a trip. It tells you what to bring and, just as usefully, what to leave at home. You still check the weather, which here means the job post.' },
        { t: 'h', text: 'Walkthrough: finding your gap' },
        { t: 'table', title: 'An invented example: aiming at Full Stack', head: ['Profile item', 'Evidence you have', 'Gap', 'Next step'], rows: [
          ['HTML, CSS', 'A deployed page', 'None', 'Move on'],
          ['JavaScript', 'Followed a course', 'Cannot write it alone', 'Build a to-do app from memory'],
          ['React', 'Nothing', 'Large', 'After JavaScript'],
          ['SQL', 'College lab queries', 'Never used from code', 'Connect it to your API'],
          ['Git', 'Uploads zip files', 'Real use', 'Commit and push daily'],
        ] },
        { t: 'p', text: 'The rule for the second column: only things you could show someone today. "I watched it" is not evidence.' },
        { t: 'diagram', kind: 'layers', title: 'What the full stack profiles share', layers: [
          { label: 'The role\'s own tools', sub: 'Angular, Spring, LLM APIs and so on', tone: 'pink' },
          { label: 'A server language and a database', sub: 'violet' },
          { label: 'HTML, CSS and JavaScript', sub: 'cyan' },
          { label: 'Git and problem solving', sub: 'gray' },
        ] },
        { t: 'h', text: 'Which stack fits which scenario?' },
        { t: 'table', title: 'Scenario cheat-sheet', head: ['Your situation', 'Pick', 'Why'], rows: [
          ['Final-year student, campus drives from IT-services firms', 'Java or JavaScript, SQL, DSA basics, aptitude', 'Fundamentals and aptitude are tested before any stack'],
          ['Career switcher wanting a start-up job in 6 to 9 months', 'React, Node.js, PostgreSQL, TypeScript', 'Fast to a full-stack portfolio, high start-up demand'],
          ['Interested in AI products', 'React or Next.js, Node, Python, PostgreSQL with pgvector', 'Web base plus the AI layer'],
          ['Targeting big tech', 'One language for DSA, CS fundamentals, system design', 'Interviews are algorithm-heavy'],
          ['Freelancing for small businesses', 'HTML, CSS, JavaScript, React or WordPress, Node or PHP, MySQL', 'Fast delivery and clear communication win clients'],
        ] },
        { t: 'quiz', q: 'A career switcher wants a start-up full stack job within about 9 months. Which stack is the most practical?', options: ['Angular, Java, Oracle', 'React, TypeScript, Node.js, PostgreSQL', 'Svelte, Go, Cassandra', 'Only Python scripts'], answer: 1, why: 'It is a single-language, high-demand combination that reaches a deployable full-stack portfolio quickly.' },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Make the four-column table for the role you want. A correct result: every row has evidence or the word "nothing", exactly one gap is marked as next, and it has a task you could finish within two weeks.' },
        { t: 'qa', title: 'Interview angle', items: [
          { q: 'Walk me through your project and your tech choices.', a: 'Start with the problem and user. Then the architecture in one breath (React frontend, Node API, PostgreSQL). Then one choice and trade-off, one bug you debugged, and one thing you would improve.' },
          { q: 'What would you do differently if this project had 100x more users?', a: 'Add caching with Redis, indexes and query tuning, background jobs, pagination, rate limiting, monitoring and horizontal scaling behind a load balancer. Be specific about the first bottleneck you expect.' },
          { q: 'What are your strengths as a full stack developer?', a: 'Choose true ones: I can take a feature from UI to database, I write tests for critical paths, and I am comfortable reading unfamiliar code. Back each one with a project example.' },
        ] },
        { t: 'keypoints', items: [
          'Titles overlap. Read the job description, then map it to a profile.',
          'Full stack: React, TypeScript, Node.js, PostgreSQL, Git, REST and auth.',
          'AI full stack: a full stack base plus Python, LLM APIs, streaming and retrieval.',
          'Software developer: depth in one language, OOP, SQL.',
          'SDE: DSA, CS fundamentals and design; the stack is secondary.',
          'MERN, MEAN and Java full stack are full stack with named tools. DevOps and Forward Deployed follow different paths.',
          'Every profile has a skip list. Use it to protect your time.',
        ] },
      ],
    },

    // ───────────────────────────────────────── 6
    {
      id: 'first-90-days', title: 'Your first 90 days', minutes: 18, part: 'Part 3 · Your plan',
      summary: 'A realistic 13-week plan using JobReadyU topics, with projects, interview prep and the mistakes to avoid.',
      blocks: [
        { t: 'h', text: 'A plan you can actually follow' },
        { t: 'p', text: "Ninety days will not make you an expert. They can make you someone who understands the full journey of a web request, has two or three deployed projects, and can talk about them with confidence. That is enough to start applying." },
        { t: 'callout', kind: 'info', title: 'Assumption', text: 'This plan assumes about 2 to 3 focused hours on weekdays and 4 to 5 on weekends. If you study full time, compress it. If you have less time, stretch it. The order matters more than the speed.' },
        { t: 'diagram', kind: 'flow', title: '90 days at a glance', caption: 'Each phase has one clear output you can show someone.', steps: [
          { label: 'Weeks 1-3', sub: 'HTML, CSS, JavaScript start', tone: 'cyan' },
          { label: 'Weeks 4-5', sub: 'JavaScript depth, Git', tone: 'violet' },
          { label: 'Weeks 6-8', sub: 'TypeScript and React', tone: 'green' },
          { label: 'Weeks 9-10', sub: 'Node.js, REST APIs and auth', tone: 'amber' },
          { label: 'Weeks 11-12', sub: 'SQL and PostgreSQL, full stack project', tone: 'pink' },
          { label: 'Week 13', sub: 'Polish, DSA, resume, apply', tone: 'gray' },
        ] },
        { t: 'callout', kind: 'info', title: 'Following MEAN, Java or Python?', text: 'This plan uses React, Node.js and PostgreSQL. Keep the same rhythm and swap in your own tools, following the order on your roadmap. Allow extra weeks if you are learning Java or Angular, since there is more to take in at the start. DevOps and Forward Deployed goals have different topics, so use their roadmaps instead.' },
        { t: 'h', text: 'The week-by-week table' },
        { t: 'table', title: '13-week plan', head: ['Weeks', 'Study (JobReadyU topics)', 'Build', 'Output'], rows: [
          ['1 to 2', '**HTML & CSS**: semantic HTML, Flexbox, Grid, responsive design', 'A personal page and a landing page', 'Two deployed static pages'],
          ['3 to 4', '**JavaScript**: functions, arrays, objects, async, DOM, fetch; **Git**: commits, branches, GitHub', 'A to-do app and a weather app using a public API', 'Two repositories with clean commit history'],
          ['5', '**JavaScript** deep dive: closures, promises, modules; start **DSA Essentials** (arrays, strings)', 'Small utility functions with tests', 'Comfort with async code'],
          ['6 to 7', '**TypeScript** basics; **React**: components, props, state, hooks, forms', 'A React app that lists and filters data from an API', 'A deployed React app'],
          ['8', '**React** patterns: routing, data fetching, state sharing', 'Refactor the app with types and better structure', 'A cleaner second version'],
          ['9 to 10', '**Node.js** with Express; **REST APIs & Auth**: routes, validation, errors, login with sessions or JWT', 'An API with signup, login and protected routes', 'A working backend'],
          ['11', '**SQL & PostgreSQL**: tables, joins, indexes, transactions', 'Move your API from in-memory data to PostgreSQL', 'Real persistence'],
          ['12', 'Connect everything', 'A full stack app (React, Node, PostgreSQL) with login and deployment', 'Your flagship project'],
          ['13', 'DSA practice, resume, portfolio, mock interviews', 'Write READMEs; record a short demo', 'Ready to apply'],
        ] },
        { t: 'hand', text: 'If a week slips, do not add a week of panic. Cut scope in the next one and keep the order.' },
        { t: 'diagram', kind: 'flow', title: 'What each phase unlocks', steps: [{ label: 'A page people can see', sub: 'HTML, CSS', tone: 'cyan' }, { label: 'A page that reacts', sub: 'JavaScript', tone: 'violet' }, { label: 'A larger app you can manage', sub: 'React, TypeScript', tone: 'green' }, { label: 'Data that others share', sub: 'Node, APIs', tone: 'amber' }, { label: 'Data that survives', sub: 'PostgreSQL', tone: 'pink' }] },
        { t: 'h', text: 'One week in detail' },
        { t: 'table', title: 'Week 9, as an example (about 18 hours)', head: ['Day', 'Study', 'Do'], rows: [
          ['Monday', 'What a server and a route are', 'Run a health endpoint'],
          ['Tuesday', 'Reading request data', '`GET` and `POST` for notes, kept in memory'],
          ['Wednesday', 'Validation and status codes', 'Reject an empty note with `400`'],
          ['Thursday', 'Error handling', 'One error handler for the whole app'],
          ['Friday', 'Review', 'Rebuild Tuesday\'s routes without looking'],
          ['Saturday', 'Testing by hand', 'Try every route, including wrong input'],
          ['Sunday', 'Share', 'Write the README, push, list what confused you'],
        ] },
        { t: 'code', lang: 'text', title: 'A weekly check-in you can copy', code: `Week:            9
Finished:        notes API with validation
Stuck on:        why the body was undefined (missing express.json)
Now able to:     explain what a route is
Next week:       login
Hours, roughly:  16`, notes: [
          { line: 3, text: 'Your stuck log. It becomes interview material.' },
          { line: 4, text: 'If you cannot fill this line, repeat part of the week before moving on.' },
        ] },
        { t: 'diagram', kind: 'layers', title: 'The flagship project you are working towards', layers: [
          { label: 'React screens', sub: 'weeks 6 to 8', tone: 'green' },
          { label: 'Node API with login', sub: 'weeks 9 to 10', tone: 'amber' },
          { label: 'PostgreSQL', sub: 'week 11', tone: 'pink' },
          { label: 'Deployment and README', sub: 'weeks 12 to 13', tone: 'gray' },
        ] },
        { t: 'h', text: 'A typical week' },
        { t: 'steps', items: [
          { title: 'Learn (about 30 percent)', text: 'Read or watch one focused topic. Take short notes in your own words.' },
          { title: 'Build (about 50 percent)', text: 'Apply it immediately to your project. Break something. Fix it.' },
          { title: 'Review (about 10 percent)', text: 'On weekends, redo one thing from memory without looking.' },
          { title: 'Share (about 10 percent)', text: 'Push to GitHub, deploy, or explain the concept to a friend or in a short post.' },
        ] },
        { t: 'hand', text: 'Building gets the biggest slice for a reason. While you watch or read, someone else has already made every decision. The moment you face an empty file, you find out what you really know. That uncomfortable moment is where the learning happens.' },
        { t: 'quiz', q: 'You are in week 7 and feel behind. What is the best response?', options: ['Restart from week 1 with a new stack', 'Reduce the scope of the next project, keep the order, and keep building', 'Watch five more tutorials first', 'Skip Git and SQL entirely'], answer: 1, why: 'Order and consistency matter more than speed. Cutting scope keeps the momentum without resetting your progress.' },
        { t: 'h', text: 'Projects: three that tell a story' },
        { t: 'cards', items: [
          { icon: '1', title: 'Project 1: Frontend only', text: 'A responsive, accessible site that fetches real data. Shows HTML, CSS, JavaScript and API use.' },
          { icon: '2', title: 'Project 2: React and TypeScript', text: 'Filters, forms, routing, loading and error states. Shows you understand component thinking.' },
          { icon: '3', title: 'Project 3: Full stack', text: 'Login, a database, a deployed URL, and a README with an architecture sketch. This is the one interviewers will ask about.' },
        ] },
        { t: 'callout', kind: 'tip', title: 'What makes a project interview-ready', text: 'A live link, a clear README (problem, stack, how to run, screenshots), a few meaningful commits, handled error states, and one honest section on "what I would improve". Depth beats count.' },
        { t: 'quiz', q: 'Which project is more useful to show in an interview?', options: ['One deployed app with error handling and a clear README that you can explain', 'Eight half-finished tutorial copies', 'A large app copied from a repository that you have not read', 'A list of project ideas you plan to build'], answer: 0, why: 'Interviewers dig into one project and ask why. A smaller app you understand fully gives better answers than a pile of unfinished or borrowed code.' },
        { t: 'h', text: 'Interview prep inside the 90 days' },
        { t: 'table', title: 'What to prepare and when', head: ['When', 'Prepare', 'How'], rows: [
          ['From week 3', 'DSA Essentials: arrays, strings, hash maps', '3 easy problems a week; explain your approach aloud'],
          ['From week 6', 'JavaScript and React questions', 'Write short answers in your own words'],
          ['From week 10', 'API, auth and SQL questions', 'Draw your own request flow on paper'],
          ['Week 13', 'Project walkthrough and mock interviews', 'Practise a 3-minute story of your flagship project'],
        ] },
        { t: 'list', items: [
          'Keep a "stuck log": every problem you solved, with the cause and the fix. It becomes great interview material.',
          'Practise saying "I do not know, but here is how I would find out." It is a strong answer.',
          'Apply before you feel ready. Interviews are the best teacher of what is missing.',
        ] },
        { t: 'h', text: 'Common mistakes and how to avoid them' },
        { t: 'table', head: ['Mistake', 'What it looks like', 'Fix'], rows: [
          ['Tutorial hell', 'Ten courses, zero deployed projects', 'Build first, watch second; rebuild from memory'],
          ['Stack hopping', 'New framework every two weeks', 'Commit to one stack for 3 months'],
          ['Skipping fundamentals', 'React before JavaScript, ORM before SQL', 'Follow the order in the plan'],
          ['Perfectionism', 'Endless polishing, nothing published', 'Deploy a rough version in week one of each project'],
          ['No Git habit', 'Code only on one laptop', 'Commit and push daily'],
          ['Ignoring DSA entirely', 'Cannot clear online assessments', 'Short regular practice from week 3'],
          ['Studying alone for months', 'No feedback, hidden bad habits', 'Share code, join a study group, ask for reviews'],
        ] },
        { t: 'callout', kind: 'mistake', title: 'The comparison trap', text: 'Watching others on social media who claim to have learned everything in 30 days will make you feel slow. Most of that is edited. Compare yourself with last month, not with a highlight reel.' },
        { t: 'analogy', title: 'In real life', text: 'Learning to cook is not memorising 100 recipes. It is knowing heat, salt and timing, then making one dish repeatedly until it is good. Your first stack is that one dish.' },
        { t: 'table', title: 'Falling behind: what to cut and what to keep', head: ['Cut first', 'Keep'], rows: [
          ['Extra styling', 'A working login'],
          ['A fourth project', 'One deployed flagship'],
          ['Optional topics', 'JavaScript, SQL and Git'],
          ['Perfect tests', 'Handling the obvious errors'],
        ] },
        { t: 'callout', kind: 'tip', title: 'Try it yourself', text: 'Put the 13 weeks into a calendar with real dates, and write the check-in for week 1 in advance as a target. A correct result: each week has one thing you will be able to show, and exam or work weeks are marked as lighter instead of ignored.' },
        { t: 'qa', title: 'Interview angle', items: [
          { q: 'Tell me how you learned web development.', a: 'Describe a structured path: fundamentals first, then React and TypeScript, then Node and PostgreSQL, with a project at each stage. Mention a bug that taught you something. It shows discipline and honesty.' },
          { q: 'Which project are you most proud of and why?', a: 'Pick the full stack one. Explain the problem, one technical decision, one hard bug, and what you would improve with more time.' },
          { q: 'What will you learn next?', a: 'Choose a realistic next step tied to the role: testing and CI, system design basics, or deeper PostgreSQL. It shows a growth plan, not a random list.' },
        ] },
        { t: 'keypoints', items: [
          'Follow the order: HTML and CSS, JavaScript, Git, TypeScript, React, Node.js, REST and auth, SQL, then DSA practice alongside.',
          'Every phase ends with something deployed or pushed.',
          'Three projects tell a clear story; the full stack one is your flagship.',
          'Start DSA practice from week 3 in small regular doses.',
          'Cut scope when behind, not the order.',
          'Apply before you feel ready, and review your stack choice only after 3 months.',
        ] },
      ],
    },
  ],
};
