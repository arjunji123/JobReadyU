// Checks the HR guide. Usage (repo root):  node server/content/hr/validate.js [part-name ...]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { checkBlocks } from '../blockcheck.js';
import { THEMES } from './themes.js';

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), 'parts');
const names = process.argv.slice(2).map((n) => n.replace(/\.js$/, ''));
const files = names.length ? names : fs.readdirSync(dir).filter((f) => f.endsWith('.js') && !f.startsWith('_')).map((f) => f.replace('.js', ''));
const WORDS = 'yaar bhai dhyan karo karna karte karke kijiye hai hain nahi nhi toh aise kuch samajh samjho padh padhna galti wala wali wale sabse kyun kaise kaisa matlab bilkul bahut yeh woh isse lekin magar agar mein hum tum aap apna apni apne mat abhi jaisa jaise sirf thoda zyada accha acha chalo dekho sunlo yaad hoga honge banao chahiye milta milega'.split(' ');
const HINGLISH = new RegExp(`\\b(${WORDS.join('|')})\\b`, 'i');
const EMOJI = /\p{Extended_Pictographic}/u;
const ICONS = ['user', 'briefcase', 'target', 'bulb', 'flag', 'mail', 'lock', 'clock', 'compass', 'check', 'star', 'code'];
const GROUPS = ['referral', 'salary', 'interview', 'career'];
const themeIds = new Set(THEMES.map((t) => t.id));
let errors = 0, warns = 0;
const ids = new Set(), orders = new Set();
const prose = (v, out = []) => {
  if (typeof v === 'string') out.push(v); else if (Array.isArray(v)) v.forEach((x) => prose(x, out));
  else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) if (k !== 'lang') prose(x, out);
  return out;
};

for (const f of files) {
  const file = path.join(dir, f + '.js');
  if (!fs.existsSync(file)) { console.log(`${f}: file missing`); errors++; continue; }
  let part;
  try { part = (await import(pathToFileURL(file).href + '?' + Date.now())).default; } catch (e) { console.log(`${f}: LOAD ERROR ${e.message}`); errors++; continue; }
  console.log(`\n${f}: ${part?.chapters?.length || 0} chapters, ${part?.templates?.length || 0} templates`);
  for (const c of part?.chapters || []) {
    const at = `[${c.id}]`;
    const err = (m) => { errors++; console.log('  ✗ ' + m); };
    const warn = (m) => { warns++; console.log('  ! ' + m); };
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(c.id || '')) { err(`${at} id must be kebab-case`); continue; }
    if (ids.has(c.id)) err(`${at} duplicate id`); ids.add(c.id);
    if (!Number.isFinite(c.order)) err(`${at} order must be a number`); else { if (orders.has(c.order)) err(`${at} duplicate order ${c.order}`); orders.add(c.order); }
    if (!c.title || c.title.length < 6 || c.title.length > 60) err(`${at} title length`);
    if (!c.summary || c.summary.length < 50 || c.summary.length > 180) err(`${at} summary must be 50-180 chars (${c.summary?.length})`);
    if (!Number.isInteger(c.minutes) || c.minutes < 3 || c.minutes > 16) err(`${at} minutes 3-16`);
    if (!ICONS.includes(c.icon)) err(`${at} icon must be one of ${ICONS.join(', ')}`);
    if (!Array.isArray(c.themes) || !c.themes.length || c.themes.some((t) => !themeIds.has(t))) err(`${at} themes must be known theme ids`);
    if (!Array.isArray(c.blocks) || c.blocks.length < 8) { err(`${at} needs at least 8 blocks`); continue; }
    if (c.blocks.some((b) => b.t === 'quiz')) err(`${at} no quiz blocks`);
    if (!c.blocks.some((b) => b.t === 'diagram' || b.t === 'table')) warn(`${at} add a diagram or a table`);
    if (!c.blocks.some((b) => b.t === 'compare' || b.t === 'steps')) warn(`${at} add a compare or steps block`);
    if (!c.blocks.some((b) => b.t === 'keypoints')) warn(`${at} end with keypoints`);
    if (!c.blocks.some((b) => b.t === 'callout')) warn(`${at} add a callout`);
    checkBlocks(c.blocks, at, err, warn);
    const text = prose([c.title, c.summary, c.blocks]).join(' ');
    const words = text.split(/\s+/).length;
    if (words < 550) warn(`${at} only ${words} words`);
    const hm = text.match(HINGLISH), em = text.match(EMOJI);
    if (hm) err(`${at} Hinglish word "${hm[0]}"`);
    if (em) err(`${at} emoji ${em[0]}`);
  }
  for (const t of part?.templates || []) {
    const at = `[${t.id}]`;
    const err = (m) => { errors++; console.log('  ✗ ' + m); };
    const warn = (m) => { warns++; console.log('  ! ' + m); };
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(t.id || '')) { err(`${at} id must be kebab-case`); continue; }
    if (ids.has(t.id)) err(`${at} duplicate id`); ids.add(t.id);
    if (!GROUPS.includes(t.group)) err(`${at} group must be one of ${GROUPS.join(', ')}`);
    if (!t.title || !t.when || t.when.length < 20) err(`${at} needs title and when`);
    if (!t.body || t.body.length < 80) err(`${at} body too short`);
    else {
      const words = t.body.split(/\s+/).length;
      const limit = t.subject ? 200 : 130;
      if (words > limit) warn(`${at} body is ${words} words, keep it under ${limit}`);
      if (!/\[[^\]]+\]/.test(t.body)) warn(`${at} body has no [placeholders]`);
    }
    if (!Array.isArray(t.tips) || !t.tips.length) warn(`${at} add 1-3 tips`);
    const text = prose([t.title, t.when, t.subject, t.body, t.tips]).join(' ');
    const hm = text.match(HINGLISH), em = text.match(EMOJI);
    if (hm) err(`${at} Hinglish word "${hm[0]}"`);
    if (em) err(`${at} emoji ${em[0]}`);
  }
}
console.log(`\n${ids.size} items, ${errors} errors, ${warns} warnings`);
process.exit(errors ? 1 : 0);
