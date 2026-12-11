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

// Remembers where each quiz was moved from, so the Hinglish version of the options can be moved the same way.
const quizMove = new WeakMap();
for (const t of loaded.values()) for (const l of t.lectures) for (const b of l.blocks) {
  if (b.t !== 'quiz' || ORDER_MATTERS.test([b.q, b.why, ...b.options].join(' '))) continue;
  const at = spread(b.q) % b.options.length;
  quizMove.set(b, { from: b.answer, at });
  const options = b.options.filter((_, i) => i !== b.answer);
  options.splice(at, 0, b.options[b.answer]);
  Object.assign(b, { options, answer: at });
}

// ---- Hinglish notes ----
// One optional JSON file per lecture in ./hinglish/<topic-id>/<lecture-id>.json (see hinglish/FORMAT.md). It holds only
// the words, never the code, and a lecture without a file simply stays English. The English files are never touched.
const hiDir = path.join(path.dirname(fileURLToPath(import.meta.url)), 'hinglish');
const hindi = new Map();
if (fs.existsSync(hiDir)) {
  for (const t of fs.readdirSync(hiDir, { withFileTypes: true }).filter((d) => d.isDirectory())) {
    const lectures = {};
    for (const f of fs.readdirSync(path.join(hiDir, t.name)).filter((f) => f.endsWith('.json'))) {
      try { lectures[f.slice(0, -5)] = JSON.parse(fs.readFileSync(path.join(hiDir, t.name, f), 'utf8')); }
      catch (e) { console.error(`[hinglish] ${t.name}/${f} failed to load:`, e.message); }
    }
    hindi.set(t.name, lectures);
  }
}

// Keys that are structure or code, never words. A translation cannot change them.
const KEEP = new Set(['t', 'lang', 'code', 'answer', 'kind', 'tone', 'icon', 'line', 'from', 'to', 'x', 'y', 'id', 'highlight', 'index', 'directed', 'dashed', 'direction', 'ordered', 'output', 'pointers', 'cells', 'nodes', 'actors']);
// Lays the translated words over a copy of the English block. Anything that does not fit the English shape is ignored.
export function overlay(en, hi) {
  if (typeof en === 'string') return typeof hi === 'string' && hi.trim() ? hi : en;
  if (Array.isArray(en)) return en.map((v, i) => (Array.isArray(hi) ? overlay(v, hi[i]) : v));
  if (en && typeof en === 'object') {
    const out = {};
    for (const k of Object.keys(en)) out[k] = KEEP.has(k) || !hi || typeof hi !== 'object' ? en[k] : overlay(en[k], hi[k]);
    return out;
  }
  return en;
}
const hiBlock = (b, h) => {
  if (!h) return b;
  const out = overlay(b, h);
  const move = quizMove.get(b);
  if (b.t === 'quiz' && move && Array.isArray(h.options) && h.options.length === b.options.length) {
    const rest = h.options.filter((_, i) => i !== move.from);
    rest.splice(move.at, 0, h.options[move.from]);
    out.options = rest.map((o, i) => (typeof o === 'string' && o.trim() ? o : b.options[i]));
  } else if (b.t === 'quiz') out.options = b.options;
  return out;
};
const hiLecture = (tid, l) => {
  const h = hindi.get(tid)?.[l.id];
  if (!h) return null;
  return {
    ...l,
    title: overlay(l.title, h.title), summary: overlay(l.summary, h.summary), part: overlay(l.part, h.part),
    blocks: l.blocks.map((b, i) => hiBlock(b, h.blocks?.[i])),
  };
};
export const hasHinglish = (tid, lid) => !!hindi.get(tid)?.[lid];

const topics = plannedTopics.map((p) => {
  const t = loaded.get(p.id);
  return { ...p, level: t?.level, available: !!t, lectures: t?.lectures || [] };
});

const meta = (t) => ({
  id: t.id, title: t.title, category: t.category, order: t.order, icon: t.icon, color: t.color,
  desc: t.desc, level: t.level, available: t.available,
  lectures: t.lectures.map((l, i) => ({ id: l.id, n: i + 1, title: l.title, minutes: l.minutes, summary: l.summary, part: l.part, ...(hasHinglish(t.id, l.id) && { hinglish: true }) })),
});

export const catalog = () => ({ categories, fields, topics: topics.map(meta) });
export const getTopic = (id) => topics.find((t) => t.id === id && t.available);
export const getLecture = (tid, lid, lang) => {
  const t = getTopic(tid);
  const idx = t ? t.lectures.findIndex((l) => l.id === lid) : -1;
  if (idx < 0) return null;
  const prev = t.lectures[idx - 1], next = t.lectures[idx + 1];
  return {
    topic: { id: t.id, title: t.title, color: t.color, icon: t.icon },
    lecture: { ...((lang === 'hi' && hiLecture(t.id, t.lectures[idx])) || t.lectures[idx]), n: idx + 1, total: t.lectures.length },
    hinglish: hasHinglish(t.id, lid),
    lang: lang === 'hi' && hasHinglish(t.id, lid) ? 'hi' : 'en',
    prev: prev && { id: prev.id, title: prev.title },
    next: next && { id: next.id, title: next.title },
  };
};
export const lectureKeys = () => topics.flatMap((t) => t.lectures.map((l) => `${t.id}/${l.id}`));
