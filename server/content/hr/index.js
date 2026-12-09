// The HR round and referral guide: chapters (read in order) and copy-ready message templates.
// Each file in ./parts is `export default { chapters: [...], templates: [...] }` (either list may be missing). Format: FORMAT.md.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), 'parts');
const chapters = [], templates = [];
for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.js') && !f.startsWith('_')).sort()) {
  try {
    const part = (await import(pathToFileURL(path.join(dir, f)).href)).default || {};
    chapters.push(...(part.chapters || []));
    templates.push(...(part.templates || []));
  } catch (e) {
    console.error(`[hr] ${f} failed to load:`, e.message);
  }
}
chapters.sort((a, b) => a.order - b.order);

export const GROUPS = [
  { id: 'referral', label: 'Asking for a referral' },
  { id: 'salary', label: 'Salary and offers' },
  { id: 'interview', label: 'Before and after interviews' },
  { id: 'career', label: 'Notice, resignation and joining' },
];
export const hrChapters = chapters;
export const hrTemplates = templates.filter((t) => GROUPS.some((g) => g.id === t.group));
export const getChapter = (id) => chapters.find((c) => c.id === id);
export const chapterMeta = (c) => ({ id: c.id, order: c.order, title: c.title, summary: c.summary, minutes: c.minutes, icon: c.icon || 'briefcase', themes: c.themes || [] });
