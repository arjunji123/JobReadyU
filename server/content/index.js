import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { categories, plannedTopics, fields } from './catalog.js';

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), 'topics');
const loaded = new Map();

for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.js'))) {
  try {
    const mod = await import(pathToFileURL(path.join(dir, f)).href);
    const t = mod.default;
    if (t?.id && Array.isArray(t.lectures)) loaded.set(t.id, t);
    else console.warn(`[content] ${f}: invalid shape, skipped`);
  } catch (e) {
    console.error(`[content] ${f} failed to load:`, e.message);
  }
}

// Titles are shown as plain text in lists, so drop the inline code marks authors may type in them.
for (const t of loaded.values()) for (const l of t.lectures) l.title = l.title.replace(/`/g, '');

// Authors tend to put the right answer second. Move it to a place picked from the question text, so it
// cannot be guessed by position. The place is the same on every run. Quizzes whose wording depends on
// the order of the options are left as written.
const ORDER_MATTERS = /\bthe above\b|\boptions? [1-5A-E]\b|\b(first|second|third|fourth|last) (one|option|choice|answer)\b/i;
const spread = (text) => [...text].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7);

for (const t of loaded.values()) for (const l of t.lectures) for (const b of l.blocks) {
  if (b.t !== 'quiz' || ORDER_MATTERS.test([b.q, b.why, ...b.options].join(' '))) continue;
  const at = spread(b.q) % b.options.length;
  const options = b.options.filter((_, i) => i !== b.answer);
  options.splice(at, 0, b.options[b.answer]);
  Object.assign(b, { options, answer: at });
}

const topics = plannedTopics.map((p) => {
  const t = loaded.get(p.id);
  return { ...p, level: t?.level, available: !!t, lectures: t?.lectures || [] };
});

const meta = (t) => ({
  id: t.id, title: t.title, category: t.category, order: t.order, icon: t.icon, color: t.color,
  desc: t.desc, level: t.level, available: t.available,
  lectures: t.lectures.map((l, i) => ({ id: l.id, n: i + 1, title: l.title, minutes: l.minutes, summary: l.summary, part: l.part })),
});

export const catalog = () => ({ categories, fields, topics: topics.map(meta) });
export const getTopic = (id) => topics.find((t) => t.id === id && t.available);
export const getLecture = (tid, lid) => {
  const t = getTopic(tid);
  const idx = t ? t.lectures.findIndex((l) => l.id === lid) : -1;
  if (idx < 0) return null;
  const prev = t.lectures[idx - 1], next = t.lectures[idx + 1];
  return {
    topic: { id: t.id, title: t.title, color: t.color, icon: t.icon },
    lecture: { ...t.lectures[idx], n: idx + 1, total: t.lectures.length },
    prev: prev && { id: prev.id, title: prev.title },
    next: next && { id: next.id, title: next.title },
  };
};
export const lectureKeys = () => topics.flatMap((t) => t.lectures.map((l) => `${t.id}/${l.id}`));
