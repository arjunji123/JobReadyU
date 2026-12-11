// Helpers for Hinglish notes. Usage (from the repo root):
//   node server/content/hinglish/tools.js skeleton <topic-id> <lecture-id>   prints the words to translate, as JSON
//   (save the translated copy as server/content/hinglish/<topic-id>/<lecture-id>.json)
//   node server/content/hinglish/tools.js check [topic-id ...]               checks the translation files
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const topicsDir = path.join(here, '..', 'topics');
const KEEP = new Set(['t', 'lang', 'code', 'answer', 'kind', 'tone', 'icon', 'line', 'from', 'to', 'x', 'y', 'id', 'highlight', 'index', 'directed', 'dashed', 'direction', 'ordered', 'output', 'pointers', 'cells', 'nodes', 'actors']);

const load = async (dir, id) => (await import(pathToFileURL(path.join(dir, id + '.js')).href + '?' + Date.now())).default;

// The English block with every non-word value replaced by null, so a translator sees exactly what to fill in.
export const words = (v) => {
  if (typeof v === 'string') return v;
  if (Array.isArray(v)) { const a = v.map(words); return a.some((x) => x !== null) ? a : null; }
  if (v && typeof v === 'object') {
    const o = {};
    for (const k of Object.keys(v)) { if (KEEP.has(k)) continue; const w = words(v[k]); if (w !== null) o[k] = w; }
    return Object.keys(o).length ? o : null;
  }
  return null;
};

// Inline marks that must survive translation untouched: `code` and the numbers of **, ==, __ pairs.
const codes = (s) => (s.match(/`[^`]*`/g) || []).sort().join('|');
const marks = (s) => ['**', '==', '__'].map((m) => s.split(m).length).join(',');
const URLS = /https?:\/\/\S+/g;

const compare = (en, hi, where, out) => {
  if (hi === null || hi === undefined) return;
  if (typeof en === 'string') {
    if (typeof hi !== 'string') return out.push(`${where}: expected text`);
    if (codes(en) !== codes(hi)) out.push(`${where}: \`code\` spans changed → ${hi.slice(0, 70)}`);
    if (marks(en) !== marks(hi)) out.push(`${where}: ** == __ marks do not match → ${hi.slice(0, 70)}`);
    if ((en.match(URLS) || []).join() !== (hi.match(URLS) || []).join()) out.push(`${where}: links changed`);
    if (/[ऀ-ॿ]/.test(hi)) out.push(`${where}: Devanagari script used (write Hinglish in English letters)`);
    if (/\p{Extended_Pictographic}/u.test(hi) && !/\p{Extended_Pictographic}/u.test(en)) out.push(`${where}: emoji added`);
  } else if (Array.isArray(en)) {
    if (!Array.isArray(hi)) return out.push(`${where}: expected a list`);
    if (hi.length > en.length) out.push(`${where}: ${hi.length} items but English has ${en.length}`);
    en.forEach((v, i) => compare(v, hi[i], `${where}[${i}]`, out));
  } else if (en && typeof en === 'object') {
    if (typeof hi !== 'object' || Array.isArray(hi)) return out.push(`${where}: expected an object`);
    for (const k of Object.keys(hi)) {
      if (KEEP.has(k)) out.push(`${where}.${k}: not translatable, remove it`);
      else if (!(k in en)) out.push(`${where}.${k}: not in the English block`);
      else compare(en[k], hi[k], `${where}.${k}`, out);
    }
  } else out.push(`${where}: not translatable`);
};

export async function check(ids) {
  const dir = path.join(here);
  ids = ids.length ? ids : fs.readdirSync(dir, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
  let bad = 0;
  for (const id of ids) {
    const en = await load(topicsDir, id), hi = {};
    for (const f of fs.readdirSync(path.join(dir, id)).filter((f) => f.endsWith('.json'))) {
      try { hi[f.slice(0, -5)] = JSON.parse(fs.readFileSync(path.join(dir, id, f), 'utf8')); } catch (e) { hi[f.slice(0, -5)] = {}; bad++; console.log(`  - ${f}: invalid JSON (${e.message})`); }
    }
    const out = [];
    for (const [lid, h] of Object.entries(hi)) {
      const l = en.lectures.find((x) => x.id === lid);
      if (!l) { out.push(`${lid}: no such lecture`); continue; }
      for (const k of ['title', 'summary', 'part']) if (h[k] !== undefined) compare(l[k], h[k], `${lid}.${k}`, out);
      if (h.blocks) {
        if (h.blocks.length !== l.blocks.length) out.push(`${lid}: ${h.blocks.length} blocks but English has ${l.blocks.length} (use null for blocks you skip)`);
        l.blocks.forEach((b, i) => compare(b, h.blocks[i], `${lid}.blocks[${i}]`, out));
        l.blocks.forEach((b, i) => { const h2 = h.blocks[i]; if (b.t === 'quiz' && h2?.options && h2.options.length !== b.options.length) out.push(`${lid}.blocks[${i}]: quiz needs all ${b.options.length} options`); });
      }
    }
    console.log(`${id}: ${Object.keys(hi).length} lecture(s), ${out.length} problem(s)`);
    out.slice(0, 20).forEach((x) => console.log('  - ' + x));
    bad += out.length;
  }
  return bad;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [cmd, a, b] = process.argv.slice(2);
  if (cmd === 'skeleton') {
    const t = await load(topicsDir, a), l = t.lectures.find((x) => x.id === b);
    if (!l) { console.error('no such lecture; ids: ' + t.lectures.map((x) => x.id).join(', ')); process.exit(1); }
    console.log(JSON.stringify({ title: l.title, summary: l.summary, ...(l.part && { part: l.part }), blocks: l.blocks.map(words) }, null, 1));
  } else if (cmd === 'check') process.exit((await check(process.argv.slice(3))) ? 1 : 0);
  else console.log('usage: skeleton <topic> <lecture> | check [topic ...]');
}
