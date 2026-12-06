// Master catalog: categories, topic ordering (incl. "coming soon" topics) and career fields.
// Real note content lives in content/topics/<id>.js  (see content/FORMAT.md)

export const categories = [
  { id: 'frontend', label: 'Frontend', hint: 'Jo user ko dikhta hai' },
  { id: 'backend', label: 'Backend', hint: 'Server, APIs, auth' },
  { id: 'database', label: 'Database', hint: 'Data store & query' },
  { id: 'tools', label: 'Tools & DevOps', hint: 'Git, Docker, deploy' },
  { id: 'core', label: 'CS Core', hint: 'Fundamentals jo interview me puchte hain' },
  { id: 'dsa', label: 'DSA', hint: 'Problem solving' },
  { id: 'design', label: 'System Design', hint: 'Scale karna seekho' },
  { id: 'ai', label: 'AI Engineering', hint: 'LLMs, RAG, agents' },
  { id: 'lang', label: 'Languages', hint: 'Language-wise notes' },
];

// order = position in master roadmap. Topics without a content file are shown as "coming soon".
export const plannedTopics = [
  { id: 'html-css',        order: 1,  category: 'frontend', title: 'HTML & CSS',          icon: '🧱', color: '#fb923c', desc: 'Web ki neev: semantic HTML, Flexbox, Grid, responsive design.' },
  { id: 'javascript',      order: 2,  category: 'lang',     title: 'JavaScript',          icon: '⚡', color: '#facc15', desc: 'Language ki gehraai: closures, async, event loop, ES6+.' },
  { id: 'git-github',      order: 3,  category: 'tools',    title: 'Git & GitHub',        icon: '🌿', color: '#4ade80', desc: 'Version control, branching, PRs aur team workflow.' },
  { id: 'typescript',      order: 4,  category: 'lang',     title: 'TypeScript',          icon: '🔷', color: '#60a5fa', desc: 'JavaScript + types: bugs compile time pe pakdo.' },
  { id: 'react',           order: 5,  category: 'frontend', title: 'React',               icon: '⚛️', color: '#22d3ee', desc: 'Components, hooks, state, performance aur patterns.' },
  { id: 'nextjs',          order: 6,  category: 'frontend', title: 'Next.js',             icon: '▲',  color: '#e5e7eb', desc: 'Production React: routing, SSR, server components.' },
  { id: 'nodejs',          order: 7,  category: 'backend',  title: 'Node.js & Express',   icon: '🟢', color: '#34d399', desc: 'JavaScript backend: event loop, Express, middleware.' },
  { id: 'api-auth',        order: 8,  category: 'backend',  title: 'REST APIs & Auth',    icon: '🔐', color: '#f472b6', desc: 'API design, JWT, sessions, OAuth, security basics.' },
  { id: 'sql-postgres',    order: 9,  category: 'database', title: 'SQL & PostgreSQL',    icon: '🐘', color: '#818cf8', desc: 'Queries, joins, indexes, transactions — real Postgres.' },
  { id: 'mongodb',         order: 10, category: 'database', title: 'MongoDB',             icon: '🍃', color: '#4ade80', desc: 'Document database, aggregation, schema design.' },
  { id: 'dsa-essentials',  order: 11, category: 'dsa',      title: 'DSA Essentials',      icon: '🧩', color: '#c084fc', desc: 'Complexity, arrays, hashing, recursion, trees, graphs, DP.' },
  { id: 'cs-fundamentals', order: 12, category: 'core',     title: 'CS Fundamentals',     icon: '🧠', color: '#f87171', desc: 'OS, Networks, DBMS aur OOP — interview ka core.' },
  { id: 'docker-deploy',   order: 13, category: 'tools',    title: 'Docker & Deployment', icon: '🐳', color: '#38bdf8', desc: 'Containers, CI/CD, cloud deploy.' },
  { id: 'system-design',   order: 14, category: 'design',   title: 'System Design',       icon: '🏗️', color: '#fbbf24', desc: 'Scalable systems: caching, queues, DB scaling, HLD cases.' },
  { id: 'llm-basics',      order: 15, category: 'ai',       title: 'LLMs & Prompting',    icon: '🤖', color: '#a78bfa', desc: 'LLMs andar se kaise chalte hain + prompt engineering.' },
  { id: 'ai-apps',         order: 16, category: 'ai',       title: 'Building AI Apps',    icon: '✨', color: '#f0abfc', desc: 'LLM APIs, streaming, RAG, tools, agents, evals.' },
  { id: 'python',          order: 17, category: 'lang',     title: 'Python',              icon: '🐍', color: '#fde047', desc: 'AI aur automation ki favourite language.' },
  { id: 'java',            order: 18, category: 'lang',     title: 'Java',                icon: '☕', color: '#fb7185', desc: 'Enterprise backend aur placement favourite.' },
  { id: 'cpp',             order: 19, category: 'lang',     title: 'C++',                 icon: '⚙️', color: '#93c5fd', desc: 'Speed + competitive programming.' },
];

// A field = subset of the master roadmap. `topics` are required, `bonus` are nice-to-have.
export const fields = [
  {
    id: 'fullstack', title: 'Full Stack Developer', icon: '🧑‍💻', color: '#8b5cf6', active: true,
    tagline: 'Frontend + Backend + DB — poora product akele bana lo.',
    topics: ['html-css', 'javascript', 'git-github', 'typescript', 'react', 'nodejs', 'api-auth', 'sql-postgres', 'dsa-essentials'],
    bonus: ['nextjs', 'mongodb', 'docker-deploy', 'cs-fundamentals'],
    readyNote: 'Yahan tak complete kiya toh junior/fresher Full Stack roles ke liye ready ho.',
  },
  {
    id: 'ai-fullstack', title: 'AI Full Stack Developer', icon: '🧠', color: '#ec4899', active: true,
    tagline: 'Full Stack + LLMs, RAG aur agents — sabse hot role abhi.',
    topics: ['html-css', 'javascript', 'git-github', 'typescript', 'react', 'nodejs', 'api-auth', 'sql-postgres', 'dsa-essentials', 'llm-basics', 'ai-apps'],
    bonus: ['nextjs', 'python', 'docker-deploy', 'system-design'],
    readyNote: 'Full Stack ke upar AI layer — LLM apps ship kar sakte ho.',
  },
  {
    id: 'software-developer', title: 'Software Developer', icon: '💻', color: '#06b6d4', active: true,
    tagline: 'Strong coding + DSA + backend — product companies ki neev.',
    topics: ['javascript', 'git-github', 'dsa-essentials', 'nodejs', 'sql-postgres', 'api-auth', 'cs-fundamentals'],
    bonus: ['typescript', 'java', 'python', 'docker-deploy'],
    readyNote: 'Coding rounds + backend basics dono cover.',
  },
  {
    id: 'software-engineer', title: 'Software Engineer', icon: '🛠️', color: '#f59e0b', active: true,
    tagline: 'CS fundamentals + DSA + System Design — SDE interview ka full syllabus.',
    topics: ['git-github', 'dsa-essentials', 'cs-fundamentals', 'sql-postgres', 'nodejs', 'api-auth', 'system-design'],
    bonus: ['docker-deploy', 'java', 'cpp', 'python'],
    readyNote: 'SDE-1 interviews ke liye complete syllabus.',
  },
  // ---- coming soon ----
  { id: 'data-analyst',   title: 'Data Analyst',        icon: '📊', color: '#22c55e', active: false, tagline: 'SQL, Excel, Power BI, storytelling.' },
  { id: 'data-scientist', title: 'Data Scientist',      icon: '🔬', color: '#14b8a6', active: false, tagline: 'Stats, ML, experiments.' },
  { id: 'ml-engineer',    title: 'ML Engineer',         icon: '🤖', color: '#a855f7', active: false, tagline: 'Models ko production tak le jao.' },
  { id: 'devops',         title: 'DevOps Engineer',     icon: '♾️', color: '#0ea5e9', active: false, tagline: 'CI/CD, Kubernetes, cloud.' },
  { id: 'mobile',         title: 'Mobile App Developer',icon: '📱', color: '#f43f5e', active: false, tagline: 'React Native, Flutter, Android.' },
  { id: 'cyber',          title: 'Cybersecurity',       icon: '🛡️', color: '#ef4444', active: false, tagline: 'Pentesting, SOC, secure coding.' },
  { id: 'uiux',           title: 'UI/UX Designer',      icon: '🎨', color: '#f472b6', active: false, tagline: 'Figma, research, design systems.' },
  { id: 'qa',             title: 'QA / SDET',           icon: '🧪', color: '#84cc16', active: false, tagline: 'Automation testing & quality.' },
  { id: 'product',        title: 'Product Manager',     icon: '🧭', color: '#fb923c', active: false, tagline: 'Strategy, metrics, roadmaps.' },
  { id: 'cloud',          title: 'Cloud Engineer',      icon: '☁️', color: '#38bdf8', active: false, tagline: 'AWS, Azure, GCP architecture.' },
];
