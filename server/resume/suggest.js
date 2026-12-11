// What a learner can honestly add to a resume from their JobReadyU progress: skills from topics they have worked through,
// and projects they have built, each with the one-line resume bullet already written in the project.
import { SKILLS } from './lexicon.js';

// Topic id -> the skills it teaches, named exactly as the resume lexicon names them.
const TOPIC_SKILLS = {
  'html-css': ['HTML', 'CSS', 'Responsive Design'], javascript: ['JavaScript'], 'git-github': ['Git', 'GitHub'], typescript: ['TypeScript'],
  react: ['React'], nextjs: ['Next.js'], angular: ['Angular', 'RxJS'], nodejs: ['Node.js', 'Express'], nestjs: ['NestJS'], 'python-web': ['Python', 'Flask', 'FastAPI'],
  'java-spring': ['Spring Boot', 'Hibernate', 'JPA'], 'api-auth': ['REST API', 'JWT', 'OAuth', 'Authentication'], 'sql-postgres': ['SQL', 'PostgreSQL'], mysql: ['SQL', 'MySQL'],
  mongodb: ['MongoDB', 'NoSQL'], 'dsa-essentials': ['Data Structures', 'Algorithms'], 'cs-fundamentals': ['Operating Systems', 'Computer Networks', 'DBMS', 'OOP'],
  'linux-shell': ['Linux', 'Bash'], 'docker-deploy': ['Docker'], 'cloud-aws': ['AWS'], 'devops-tools': ['CI/CD', 'GitHub Actions'], 'system-design': ['System Design'],
  'llm-basics': ['LLM', 'Prompt Engineering'], 'ai-apps': ['RAG', 'OpenAI API'], python: ['Python'], java: ['Java'], cpp: ['C++'],
};
const BY_NAME = new Map(SKILLS.map((s) => [s.name, s]));
const MIN_SHARE = 0.4; // a topic counts once you have finished about two fifths of it

export function suggest({ topics, done, projects, steps }) {
  const doneSet = new Set(done);
  const learned = new Map(); // skill name -> topic title
  const topicTitle = new Map(topics.map((t) => [t.id, t.title]));
  for (const t of topics) {
    if (!t.lectures?.length) continue;
    const n = t.lectures.filter((l) => doneSet.has(`${t.id}/${l.id}`)).length;
    if (n / t.lectures.length < MIN_SHARE && n < 5) continue;
    for (const name of TOPIC_SKILLS[t.id] || []) if (BY_NAME.has(name) && !learned.has(name)) learned.set(name, t.title);
  }
  const skills = [...learned].map(([name, from]) => ({ name, category: BY_NAME.get(name).category, from }));

  const stack = (p) => [...new Set(p.skills.flatMap((id) => TOPIC_SKILLS[id] || []).filter((n) => BY_NAME.has(n) && BY_NAME.get(n).category !== 'Computer Science' && !['Responsive Design', 'Authentication', 'Prompt Engineering'].includes(n)))].slice(0, 5);
  const out = [];
  for (const p of projects) {
    const d = (steps[p.id] || []).length;
    if (!d) continue;
    out.push({
      id: p.id, title: p.title, status: d >= p.steps.length ? 'done' : 'started', progress: `${d}/${p.steps.length}`,
      entry: { title: [p.title, stack(p).join(', ')].filter(Boolean).join(' - '), dates: '', bullets: [p.resume] },
    });
  }
  out.sort((a, b) => (a.status === b.status ? 0 : a.status === 'done' ? -1 : 1));
  return { skills, projects: out, topics: topicTitle.size };
}
