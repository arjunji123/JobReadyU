// Full-text search over every lecture. The index lives in memory and is built when the server starts.
import { catalog, getLecture } from './content/index.js';

const SKIP_KEYS = new Set(['t', 'kind', 'tone', 'lang', 'direction', 'id', 'icon', 'from', 'to', 'x', 'y', 'line', 'answer', 'index']);
const plain = (s) => s.replace(/[`*_=]{1,2}/g, '').replace(/\s+/g, ' ').trim();

function collect(value, out) {
  if (typeof value === 'string') out.push(value);
  else if (Array.isArray(value)) value.forEach((v) => collect(v, out));
  else if (value && typeof value === 'object') for (const [k, v] of Object.entries(value)) if (!SKIP_KEYS.has(k)) collect(v, out);
}

const index = [];
for (const t of catalog().topics.filter((t) => t.available)) {
  for (const meta of t.lectures) {
    const sections = [{ heading: '', parts: [] }];
    for (const b of getLecture(t.id, meta.id).lecture.blocks) {
      if (b.t === 'h') sections.push({ heading: b.text, parts: [] });
      else collect(b, sections[sections.length - 1].parts);
    }
    index.push({
      topic: t.id, topicTitle: t.title, icon: t.icon, lecture: meta.id, title: meta.title, summary: meta.summary,
      sections: sections.map((s) => ({ heading: s.heading, text: plain(s.parts.join(' ')) })),
    });
  }
}

// Words match from their start, so "closure" finds "closures" but "api" does not find "rapid".
const matcher = (word) => new RegExp(`${/^\w/.test(word) ? '\\b' : ''}${word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`, 'gi');
const count = (text, re) => Math.min((text.match(re) || []).length, 12);

export function search(raw, limit = 20) {
  const phrase = String(raw || '').trim().toLowerCase().slice(0, 60);
  const words = [...new Set(phrase.split(/\s+/).filter(Boolean))].slice(0, 6);
  if (phrase.length < 2) return [];
  const res = words.map(matcher);
  const found = [];

  for (const doc of index) {
    let score = 0;
    const everything = `${doc.title} ${doc.summary} ${doc.sections.map((s) => `${s.heading} ${s.text}`).join(' ')}`;
    if (!res.every((re) => everything.search(re) >= 0)) continue;
    let best = { value: 0, section: doc.sections[0] };
    for (const re of res) score += count(doc.title, re) * 60 + count(doc.summary, re) * 15;
    if (doc.title.toLowerCase().includes(phrase)) score += 80;
    for (const section of doc.sections) {
      let value = 0;
      for (const re of res) value += count(section.heading, re) * 25 + count(section.text, re);
      if (section.text.toLowerCase().includes(phrase)) value += 8;
      score += value;
      if (value > best.value) best = { value, section };
    }
    const { text, heading } = best.section;
    const hit = text.toLowerCase().indexOf(phrase);
    const at = hit >= 0 ? hit : Math.max(0, text.search(res[0]));
    const start = Math.max(0, text.lastIndexOf(' ', Math.max(0, at - 50)) + 1);
    const snippet = best.value ? `${start ? '... ' : ''}${text.slice(start, start + 150).trim()}${text.length > start + 150 ? ' ...' : ''}` : doc.summary;
    found.push({ score, topic: doc.topic, topicTitle: doc.topicTitle, icon: doc.icon, lecture: doc.lecture, title: doc.title, heading, snippet: plain(snippet) });
  }
  return found.sort((a, b) => b.score - a.score).slice(0, limit).map(({ score, ...r }) => r);
}
