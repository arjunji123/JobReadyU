// One search box for everything: lectures, topics, company interview questions, the HR guide and projects.
// The indexes are small, so they are built once when the server starts.
import { Router } from 'express';
import { requireAuth } from './auth.js';
import { catalog } from './content/index.js';
import { search as searchLectures } from './search.js';
import { questions } from './content/interview/index.js';
import { byId as companyById } from './content/interview/companies.js';
import { hrChapters } from './content/hr/index.js';
import projects from './content/projects.js';

const router = Router();
const plain = (s) => String(s || '').replace(/[`*_=]{1,2}/g, '').replace(/\s+/g, ' ').trim();
const norm = (s) => plain(s).toLowerCase();

const topics = catalog().topics.filter((t) => t.available).map((t) => ({ id: t.id, title: t.title, icon: t.icon, desc: t.desc, text: norm(`${t.title} ${t.desc}`), count: t.lectures.length }));
const topicTitle = Object.fromEntries(catalog().topics.map((t) => [t.id, t.title]));
const qs = [...questions.values()].map((q) => ({ id: q.id, q: q.q, topic: q.topic, level: q.level, title: norm(q.q), text: norm(`${q.q} ${topicTitle[q.topic] || ''} ${q.companies.map((c) => companyById.get(c)?.name || '').join(' ')} ${(q.tags || []).join(' ')}`), companies: q.companies.slice(0, 3).map((c) => companyById.get(c)?.name).filter(Boolean) }));
const hr = hrChapters.map((c) => ({ id: c.id, title: c.title, summary: plain(c.summary), minutes: c.minutes, icon: c.icon || 'briefcase', title_: norm(c.title), text: norm(`${c.title} ${c.summary}`) }));
const projs = projects.map((p) => ({ id: p.id, title: p.title, level: p.level, hours: p.hours, summary: plain(p.summary), title_: norm(p.title), text: norm(`${p.title} ${p.summary}`) }));

// Every word must start a word somewhere in the text. A title hit beats a hit in the body.
const rank = (words, title, text) => {
  let score = 0;
  for (const w of words) {
    const re = new RegExp(`(^|[^a-z0-9])${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`);
    if (!re.test(text)) return 0;
    score += re.test(title) ? 10 : 3;
    if (title.startsWith(w)) score += 6;
  }
  return score;
};
const top = (list, words, limit, titleKey = 'title') => list
  .map((x) => ({ x, s: rank(words, x[titleKey], x.text) }))
  .filter((r) => r.s > 0).sort((a, b) => b.s - a.s).slice(0, limit).map((r) => r.x);

router.get('/', requireAuth, (req, res) => {
  const q = norm(String(req.query.q || '').slice(0, 60));
  const words = [...new Set(q.split(' ').filter(Boolean))].slice(0, 5);
  res.set('Cache-Control', 'private, no-store');
  if (q.length < 2) return res.json({ q, groups: [] });
  let groups = [
    ['topics', top(topics, words, 4).map((t) => ({ id: t.id, title: t.title, sub: `${t.count} lectures`, icon: t.icon, to: `/app/topic/${t.id}` }))],
    ['lectures', searchLectures(q, 5).map((r) => ({ id: `${r.topic}/${r.lecture}`, title: r.title, sub: `${r.topicTitle}${r.heading ? ` · ${plain(r.heading)}` : ''}`, snippet: r.snippet, icon: r.icon, to: `/read/${r.topic}/${r.lecture}` }))],
    ['interview', top(qs, words, 6).map((x) => ({ id: x.id, title: x.q, sub: [topicTitle[x.topic], x.level, x.companies.join(', ')].filter(Boolean).join(' · '), to: `/app/interview?q=${x.id}` }))],
    ['hr', top(hr, words, 4, 'title_').map((c) => ({ id: c.id, title: c.title, sub: `HR guide · ${c.minutes} min`, icon: c.icon, to: `/app/hr/${c.id}` }))],
    ['projects', top(projs, words, 4, 'title_').map((p) => ({ id: p.id, title: p.title, sub: `${p.level} · about ${p.hours} hours`, to: `/app/projects/${p.id}` }))],
  ].filter(([, items]) => items.length).map(([kind, items]) => ({ kind, items }));
  // A group whose title contains what was typed comes first. Long, loose lecture matches on common words are dropped.
  const exact = (g) => g.items.some((i) => norm(i.title).includes(q));
  for (const g of groups) if (g.kind === 'lectures' && words.length > 1) g.items = g.items.filter((i) => norm(`${i.title} ${i.sub} ${i.snippet}`).includes(q));
  // Loose body matches in lectures (a company name mentioned in passing) rank below real question or topic hits.
  const weight = (g) => (exact(g) ? 2 : g.kind === 'lectures' ? 0 : 1);
  const shown = groups.filter((g) => g.items.length).sort((a, b) => weight(b) - weight(a));
  res.json({ q, groups: shown, total: shown.reduce((n, g) => n + g.items.length, 0) });
});

export default router;
