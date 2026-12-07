// Master catalog: categories, topic ordering (incl. "coming soon" topics) and career fields.
// Real note content lives in content/topics/<id>.js  (see content/FORMAT.md)
// `icon` is a key understood by the client's <Icon/> (tech brand icons or generic line icons).

export const categories = [
  { id: 'guide', label: 'Start here', hint: 'Decide what to learn' },
  { id: 'frontend', label: 'Frontend', hint: 'What users see and touch' },
  { id: 'backend', label: 'Backend', hint: 'Servers, APIs and auth' },
  { id: 'database', label: 'Databases', hint: 'Where data lives' },
  { id: 'lang', label: 'Languages', hint: 'Core programming languages' },
  { id: 'tools', label: 'Tools & DevOps', hint: 'Ship and collaborate' },
  { id: 'core', label: 'CS Core', hint: 'Interview fundamentals' },
  { id: 'dsa', label: 'DSA', hint: 'Problem solving' },
  { id: 'design', label: 'System Design', hint: 'Build for scale' },
  { id: 'ai', label: 'AI Engineering', hint: 'LLMs, RAG, agents' },
];

// order = position in the master roadmap. Topics without a content file show as "Coming soon".
export const plannedTopics = [
  { id: 'computer-basics', order: -2, category: 'guide',    title: 'Computer Basics',         icon: 'cpu',        desc: 'What a computer is, how it works and what happens when you run something.' },
  { id: 'career-guide',    order: -1, category: 'guide',    title: 'Tech Careers Explained',  icon: 'compass',    desc: 'What each role does, what it does not, and how to choose.' },
  { id: 'choose-stack',    order: 0,  category: 'guide',    title: 'Choose Your Stack',       icon: 'compass',    desc: 'How to pick frontend, backend and database — with who actually uses what.' },
  { id: 'html-css',        order: 1,  category: 'frontend', title: 'HTML & CSS',              icon: 'html5',      desc: 'Semantic HTML, Flexbox, Grid and responsive design.' },
  { id: 'javascript',      order: 2,  category: 'lang',     title: 'JavaScript',              icon: 'javascript', desc: 'Closures, async, the event loop and modern ES6+.' },
  { id: 'git-github',      order: 3,  category: 'tools',    title: 'Git & GitHub',            icon: 'git',        desc: 'Version control, branching, pull requests and team workflow.' },
  { id: 'typescript',      order: 4,  category: 'lang',     title: 'TypeScript',              icon: 'typescript', desc: 'JavaScript with types — catch bugs before they ship.' },
  { id: 'react',           order: 5,  category: 'frontend', title: 'React',                   icon: 'react',      desc: 'Components, hooks, state, performance and patterns.' },
  { id: 'nextjs',          order: 6,  category: 'frontend', title: 'Next.js',                 icon: 'nextdotjs',  desc: 'Production React: routing, rendering and server components.' },
  { id: 'angular',         order: 7,  category: 'frontend', title: 'Angular',                 icon: 'angular',    desc: 'The batteries-included framework used across enterprises.' },
  { id: 'nodejs',          order: 8,  category: 'backend',  title: 'Node.js & Express',       icon: 'nodedotjs',  desc: 'JavaScript on the server: event loop, Express, middleware.' },
  { id: 'nestjs',          order: 9,  category: 'backend',  title: 'NestJS',                  icon: 'nestjs',     desc: 'Structured, TypeScript-first Node backends.' },
  { id: 'python-web',      order: 10, category: 'backend',  title: 'FastAPI & Django',        icon: 'python',     desc: 'Python backends for APIs, data and AI products.' },
  { id: 'java-spring',     order: 11, category: 'backend',  title: 'Java & Spring Boot',      icon: 'spring',     desc: 'The enterprise standard for large-scale services.' },
  { id: 'api-auth',        order: 12, category: 'backend',  title: 'REST APIs & Auth',        icon: 'lock',       desc: 'API design, JWT, sessions, OAuth and security basics.' },
  { id: 'sql-postgres',    order: 13, category: 'database', title: 'SQL & PostgreSQL',        icon: 'postgresql', desc: 'Queries, joins, indexes and transactions on real Postgres.' },
  { id: 'mysql',           order: 14, category: 'database', title: 'MySQL',                   icon: 'mysql',      desc: 'The most widely deployed open-source relational database.' },
  { id: 'mongodb',         order: 15, category: 'database', title: 'MongoDB',                 icon: 'mongodb',    desc: 'Document database, aggregation and schema design.' },
  { id: 'dsa-essentials',  order: 16, category: 'dsa',      title: 'DSA Essentials',          icon: 'dsa',        desc: 'Complexity, arrays, hashing, recursion, trees, graphs and DP.' },
  { id: 'cs-fundamentals', order: 17, category: 'core',     title: 'CS Fundamentals',         icon: 'cpu',        desc: 'Operating systems, networks, DBMS and OOP.' },
  { id: 'docker-deploy',   order: 18, category: 'tools',    title: 'Docker & Deployment',     icon: 'docker',     desc: 'Containers, CI/CD and cloud deployment.' },
  { id: 'system-design',   order: 19, category: 'design',   title: 'System Design',           icon: 'layers',     desc: 'Caching, queues, scaling databases and classic design cases.' },
  { id: 'llm-basics',      order: 20, category: 'ai',       title: 'LLMs & Prompting',        icon: 'sparkles',   desc: 'How LLMs work under the hood, plus prompt engineering.' },
  { id: 'ai-apps',         order: 21, category: 'ai',       title: 'Building AI Apps',        icon: 'bot',        desc: 'LLM APIs, streaming, RAG, tools, agents and evals.' },
  { id: 'python',          order: 22, category: 'lang',     title: 'Python',                  icon: 'python',     desc: 'The favourite language for AI, data and automation.' },
  { id: 'java',            order: 23, category: 'lang',     title: 'Java',                    icon: 'openjdk',    desc: 'Strongly typed OOP for enterprise and placements.' },
  { id: 'cpp',             order: 24, category: 'lang',     title: 'C++',                     icon: 'cplusplus',  desc: 'Speed, memory control and competitive programming.' },
];

// A field = subset of the master roadmap. `topics` are required, `bonus` are nice-to-have.
export const fields = [
  {
    id: 'fullstack', title: 'Full Stack Developer', icon: 'layers', active: true,
    tagline: 'Frontend, backend and database — build a whole product on your own.',
    about: {
      does: ['Builds the screens people use, in the browser', 'Writes the server code and APIs behind those screens', 'Designs database tables and reads or writes data', 'Puts the app online and fixes it when it breaks'],
      doesNot: ['Usually does not design the brand or visuals from scratch', 'Is not expected to be a deep expert in every layer', 'Does not usually train machine learning models'],
      types: [['MERN', 'MongoDB, Express, React, Node.js'], ['Next.js with PostgreSQL', 'One JavaScript framework for screens and server'], ['Java full stack', 'React or Angular with Spring Boot'], ['Python full stack', 'React with Django or FastAPI']],
    },
    topics: ['computer-basics', 'career-guide', 'choose-stack', 'html-css', 'javascript', 'git-github', 'typescript', 'react', 'nodejs', 'api-auth', 'sql-postgres', 'dsa-essentials'],
    bonus: ['nextjs', 'mongodb', 'mysql', 'docker-deploy', 'cs-fundamentals'],
    readyNote: 'Finish up to here and you are ready for junior and fresher Full Stack roles.',
  },
  {
    id: 'ai-fullstack', title: 'AI Full Stack Developer', icon: 'sparkles', active: true,
    tagline: 'Full Stack plus LLMs, RAG and agents — the hottest role right now.',
    about: {
      does: ['Builds complete web apps, like a full stack developer', 'Connects apps to large language models through APIs', 'Builds search over documents (RAG), chat and AI agents', 'Tests AI answers and controls their cost and safety'],
      doesNot: ['Usually does not train large models from scratch', 'Is not the same as a data scientist or researcher', 'Does not treat model answers as always correct'],
      types: [['AI product builder', 'Chat, assistants and writing tools'], ['RAG developer', 'Answers from a company\'s own documents'], ['Agent developer', 'Models that use tools to finish tasks']],
    },
    topics: ['computer-basics', 'career-guide', 'choose-stack', 'html-css', 'javascript', 'git-github', 'typescript', 'react', 'nodejs', 'api-auth', 'sql-postgres', 'dsa-essentials', 'llm-basics', 'ai-apps'],
    bonus: ['nextjs', 'python', 'docker-deploy', 'system-design'],
    readyNote: 'The Full Stack base plus an AI layer: you can ship LLM-powered apps.',
  },
  {
    id: 'software-developer', title: 'Software Developer', icon: 'code', active: true,
    tagline: 'Strong coding, DSA and backend skills — the base of product companies.',
    about: {
      does: ['Writes, tests and maintains application code', 'Turns requirements into working features', 'Fixes bugs and reviews teammates\' code', 'Works with databases and APIs'],
      doesNot: ['Is not only about typing code: reading and discussing take real time', 'Usually does not decide product strategy alone', 'Does not need to know every language'],
      types: [['Backend developer', 'Servers, APIs and data'], ['Frontend developer', 'Screens and user experience'], ['Application developer', 'Desktop or mobile software'], ['Product company developer', 'Strong problem solving is tested']],
    },
    topics: ['computer-basics', 'career-guide', 'choose-stack', 'javascript', 'git-github', 'dsa-essentials', 'nodejs', 'sql-postgres', 'api-auth', 'cs-fundamentals'],
    bonus: ['html-css', 'typescript', 'java', 'python', 'docker-deploy'],
    readyNote: 'Covers coding rounds plus backend fundamentals.',
  },
  {
    id: 'software-engineer', title: 'Software Engineer', icon: 'cpu', active: true,
    tagline: 'CS fundamentals, DSA and system design — the full SDE interview syllabus.',
    about: {
      does: ['Does what a developer does, with extra focus on design', 'Chooses data structures and algorithms that scale', 'Designs systems that stay reliable under load', 'Thinks about testing, monitoring and long term upkeep'],
      doesNot: ['The title is not a separate job everywhere: many companies use it for any developer', 'Does not require a particular degree at every company', 'Is not only system design: coding stays central'],
      types: [['SDE-1', 'Entry level: coding and fundamentals'], ['Backend or platform', 'Services other teams build on'], ['Infrastructure and reliability', 'Keeping systems running']],
    },
    topics: ['computer-basics', 'career-guide', 'choose-stack', 'javascript', 'git-github', 'dsa-essentials', 'cs-fundamentals', 'sql-postgres', 'nodejs', 'api-auth', 'system-design'],
    bonus: ['docker-deploy', 'java', 'cpp', 'python'],
    readyNote: 'The complete syllabus for SDE-1 interviews.',
  },
  // ---- coming soon ----
  { id: 'data-analyst',   title: 'Data Analyst',         icon: 'chart',   active: false, tagline: 'SQL, spreadsheets, BI tools and storytelling.' },
  { id: 'data-scientist', title: 'Data Scientist',       icon: 'flask',   active: false, tagline: 'Statistics, machine learning and experiments.' },
  { id: 'ml-engineer',    title: 'ML Engineer',          icon: 'brain',   active: false, tagline: 'Take models all the way to production.' },
  { id: 'devops',         title: 'DevOps Engineer',      icon: 'infinity',active: false, tagline: 'CI/CD, Kubernetes and cloud infrastructure.' },
  { id: 'mobile',         title: 'Mobile App Developer', icon: 'phone',   active: false, tagline: 'React Native, Flutter and Android.' },
  { id: 'cyber',          title: 'Cybersecurity',        icon: 'shield',  active: false, tagline: 'Pentesting, SOC work and secure coding.' },
  { id: 'uiux',           title: 'UI/UX Designer',       icon: 'pen',     active: false, tagline: 'Figma, research and design systems.' },
  { id: 'qa',             title: 'QA / SDET',            icon: 'check',   active: false, tagline: 'Test automation and quality engineering.' },
  { id: 'product',        title: 'Product Manager',      icon: 'compass', active: false, tagline: 'Strategy, metrics and roadmaps.' },
  { id: 'cloud',          title: 'Cloud Engineer',       icon: 'cloud',   active: false, tagline: 'AWS, Azure and GCP architecture.' },
];
