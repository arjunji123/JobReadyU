// Loads every question file in ./questions and exposes the interview catalog.
// A question file is `export default [ { id, topic, q, ... }, ... ]`. Format: see FORMAT.md.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { catalog } from '../index.js';
import { tiers, companies, byId, ROUNDS, KINDS, LEVELS, EXTRA_TOPICS } from './companies.js';

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), 'questions');
const all = [];
for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.js') && !f.startsWith('_'))) {
  try {
    const list = (await import(pathToFileURL(path.join(dir, f)).href)).default;
    if (Array.isArray(list)) all.push(...list);
    else console.warn(`[interview] ${f}: default export is not an array, skipped`);
  } catch (e) {
    console.error(`[interview] ${f} failed to load:`, e.message);
  }
}

const topicIds = new Set([...catalog().topics.map((t) => t.id), ...EXTRA_TOPICS.map((t) => t.id)]);
const seen = new Set();
export const questions = new Map();
for (const q of all) {
  const ok = q?.id && !seen.has(q.id) && q.q && q.short && Array.isArray(q.answer) && q.answer.length && topicIds.has(q.topic)
    && LEVELS.includes(q.level) && KINDS.some(([k]) => k === q.kind) && ROUNDS.some(([k]) => k === q.round)
    && Array.isArray(q.companies) && q.companies.length && q.companies.every((c) => byId.has(c));
  if (!ok) { console.warn(`[interview] skipped invalid question ${q?.id}`); continue; }
  seen.add(q.id);
  questions.set(q.id, q);
}

const has = (q, t) => q.answer.some((b) => b.t === t || (t === 'code' && b.t === 'codetabs'));
const meta = (q) => ({
  id: q.id, q: q.q, topic: q.topic, lecture: q.lecture || null, level: q.level, kind: q.kind, round: q.round,
  companies: q.companies, mins: q.mins || 5, code: has(q, 'code'), diagram: has(q, 'diagram'),
});

export function interviewIndex() {
  const count = {};
  const bump = (k, id) => { (count[k] ||= {})[id] = (count[k][id] || 0) + 1; };
  for (const q of questions.values()) {
    bump('topic', q.topic);
    for (const c of q.companies) bump('company', c);
    for (const t of new Set(q.companies.map((c) => byId.get(c).tier))) bump('tier', t);
  }
  const topics = [...catalog().topics, ...EXTRA_TOPICS]
    .filter((t) => count.topic?.[t.id])
    .map((t) => ({ id: t.id, title: t.title, icon: t.icon, category: t.category, count: count.topic[t.id] }));
  return {
    tiers: tiers.map((t) => ({ ...t, count: count.tier?.[t.id] || 0 })),
    companies: companies.map((c) => ({ ...c, count: count.company?.[c.id] || 0 })),
    topics, rounds: ROUNDS, kinds: KINDS,
    categories: [...catalog().categories, { id: 'hr', label: 'Behavioural', hint: 'Talking about yourself' }],
    questions: [...questions.values()].map(meta),
  };
}
export const getQuestion = (id) => questions.get(id) || null;
