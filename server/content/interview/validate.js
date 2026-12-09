// Checks interview question files. Usage (from the repo root):  node server/content/interview/validate.js [file-name ...]
// With no names it checks every file in ./questions.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { catalog } from '../index.js';
import { checkBlocks } from '../blockcheck.js';
import { companies, byId, tierOf, ROUNDS, KINDS, LEVELS, EXTRA_TOPICS } from './companies.js';

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), 'questions');
const names = process.argv.slice(2).map((n) => n.replace(/\.js$/, ''));
const files = (names.length ? names : fs.readdirSync(dir).filter((f) => f.endsWith('.js') && !f.startsWith('_')).map((f) => f.replace('.js', '')));

const WORDS = 'yaar bhai dhyan karo karna karte karke kijiye hai hain nahi nhi toh aise kuch samajh samjho samjha padh padhna padhte galti wala wali wale sabse kyun kyu kaise kaisa matlab bilkul bahut bohot yeh woh isse usse lekin magar agar mein hum tum aap apna apni apne mat abhi jaisa jaise jahan wahan sirf thoda zyada jyada accha acha chalo dekho dekh sunlo yaad ruko soch dena lena hoga hogi honge nikal banao bana banta chahiye chahte milta milega jata jaata jaati raha rahi rahe lagta lagti lagega seekho sikho rakho rakhna bolo bolna'.split(' ');
const HINGLISH = new RegExp(`\\b(${WORDS.join('|')})\\b`, 'i');
const EMOJI = /\p{Extended_Pictographic}/u;

const cat = catalog();
const topics = new Map([...cat.topics, ...EXTRA_TOPICS].map((t) => [t.id, t]));
let errors = 0, warns = 0;
const ids = new Map();
const stat = { tier: {}, topic: {}, level: {}, kind: {} };
const bump = (o, k) => { o[k] = (o[k] || 0) + 1; };

const prose = (v, out = []) => {
  if (typeof v === 'string') out.push(v); else if (Array.isArray(v)) v.forEach((x) => prose(x, out));
  else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) if (k !== 'code' && k !== 'lang') prose(x, out);
  return out;
};

for (const f of files) {
  const file = path.join(dir, f + '.js');
  if (!fs.existsSync(file)) { console.log(`${f}: file missing`); errors++; continue; }
  let list;
  try { list = (await import(pathToFileURL(file).href + '?' + Date.now())).default; } catch (e) { console.log(`${f}: LOAD ERROR ${e.message}`); errors++; continue; }
  if (!Array.isArray(list)) { console.log(`${f}: default export must be an array`); errors++; continue; }
  console.log(`\n${f}: ${list.length} questions`);
  for (const q of list) {
    const at = `[${q.id}]`;
    const err = (m) => { errors++; console.log('  ✗ ' + m); };
    const warn = (m) => { warns++; console.log('  ! ' + m); };
    if (!q.id || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(q.id)) { err(`${at} id must be kebab-case`); continue; }
    if (ids.has(q.id)) err(`${at} duplicate id (also in ${ids.get(q.id)})`); ids.set(q.id, f);
    if (!topics.has(q.topic)) err(`${at} unknown topic "${q.topic}"`);
    else if (q.lecture) { const l = topics.get(q.topic).lectures?.find((x) => x.id === q.lecture); if (!l) err(`${at} lecture "${q.lecture}" not found in topic ${q.topic}`); }
    if (!q.q || q.q.length < 12) err(`${at} q is missing or too short`);
    if (q.q && q.q.length > 220) warn(`${at} q is very long (${q.q.length}); keep the title short and put detail in the answer`);
    if (!LEVELS.includes(q.level)) err(`${at} level=${q.level}`);
    if (!KINDS.some(([k]) => k === q.kind)) err(`${at} kind=${q.kind}`);
    if (!ROUNDS.some(([k]) => k === q.round)) err(`${at} round=${q.round}`);
    if (!Array.isArray(q.companies) || q.companies.length < 2) err(`${at} needs at least 2 companies`);
    else {
      q.companies.forEach((c) => { if (!byId.has(c)) err(`${at} unknown company "${c}"`); });
      if (new Set(q.companies).size !== q.companies.length) err(`${at} duplicate company`);
      if (q.companies.length > 9) warn(`${at} ${q.companies.length} companies; tag only where it is really common`);
      for (const t of new Set(q.companies.map(tierOf))) bump(stat.tier, t);
    }
    if (!Number.isInteger(q.mins) || q.mins < 1 || q.mins > 30) err(`${at} mins must be an integer 1-30`);
    if (!q.short || q.short.length < 60) err(`${at} short (30-second answer) is missing or too short`);
    else if (q.short.length > 600) warn(`${at} short is ${q.short.length} chars; keep it to about 2-4 sentences`);
    if (q.followups !== undefined && (!Array.isArray(q.followups) || q.followups.some((x) => typeof x !== 'string' || x.length < 8))) err(`${at} followups must be an array of strings`);
    else if (!q.followups?.length) warn(`${at} no followups`);
    if (q.complexity && !(q.complexity.time && q.complexity.space)) err(`${at} complexity needs time and space`);
    if (q.kind === 'coding' && !q.complexity) warn(`${at} coding question without complexity`);
    if (!Array.isArray(q.answer) || !q.answer.length) { err(`${at} answer must be a non-empty array of blocks`); continue; }
    if (q.answer.some((b) => b.t === 'h')) warn(`${at} avoid "h" headings in answers; use h3`);
    checkBlocks(q.answer, at, err, warn);
    const text = prose([q.q, q.short, q.followups, q.answer]).join(' ');
    const words = text.split(/\s+/).length;
    if (words < 80) warn(`${at} answer is thin (${words} words)`);
    const hm = text.match(HINGLISH), em = text.match(EMOJI);
    if (hm) err(`${at} Hinglish word "${hm[0]}"`);
    if (em) err(`${at} emoji ${em[0]}`);
    bump(stat.topic, q.topic); bump(stat.level, q.level); bump(stat.kind, q.kind);
  }
}
const line = (o) => Object.entries(o).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k}:${v}`).join('  ');
console.log(`\ntiers   ${line(stat.tier)}\nlevels  ${line(stat.level)}\nkinds   ${line(stat.kind)}\ntopics  ${line(stat.topic)}`);
console.log(`\n${ids.size} questions, ${errors} errors, ${warns} warnings`);
process.exit(errors ? 1 : 0);
