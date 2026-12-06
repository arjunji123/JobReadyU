import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import fs from 'node:fs';

const here = path.dirname(fileURLToPath(import.meta.url));
const ids = process.argv.slice(2);
if (!ids.length) { console.log('usage: node server/content/validate.js <topic-id> [...]'); process.exit(1); }

const TONES = ['violet', 'cyan', 'pink', 'amber', 'green', 'red', 'gray'];
const CALLOUT = ['tip', 'warn', 'info', 'interview', 'mistake', 'remember'];
const DIAG = ['flow', 'seq', 'layers', 'tree', 'cells', 'graph'];
let errors = 0, warns = 0;
const err = (m) => { errors++; console.log('  ✗ ' + m); };
const warn = (m) => { warns++; console.log('  ! ' + m); };

for (const id of ids) {
  const file = path.join(here, 'topics', id + '.js');
  if (!fs.existsSync(file)) { console.log(`${id}: file missing`); errors++; continue; }
  let t;
  try { t = (await import(pathToFileURL(file).href + '?' + Date.now())).default; } catch (e) { console.log(`${id}: LOAD ERROR ${e.message}`); errors++; continue; }
  console.log(`\n${id}: ${t.lectures?.length} lectures`);
  if (t.id !== id) err(`id mismatch (${t.id})`);
  const seen = new Set();
  for (const l of t.lectures || []) {
    const at = `[${l.id}]`;
    if (!l.id || seen.has(l.id)) err(`${at} missing/duplicate lecture id`); seen.add(l.id);
    if (!l.title || !l.summary || !l.minutes) err(`${at} needs title, summary, minutes`);
    if (/^lecture\s*\d/i.test(l.title)) warn(`${at} title shouldn't start with "Lecture N"`);
    const bl = l.blocks || [];
    const count = {}; bl.forEach((b) => (count[b.t] = (count[b.t] || 0) + 1));
    if (bl.length < 15) warn(`${at} only ${bl.length} blocks (looks thin)`);
    if (!count.keypoints) warn(`${at} no keypoints recap`);
    if (!count.diagram && !count.table) warn(`${at} no diagram/table`);
    if (!count.quiz) warn(`${at} no quiz`);
    let run = 0;
    bl.forEach((b, i) => {
      const w = `${at} block#${i}(${b.t})`;
      run = b.t === 'p' ? run + 1 : 0; if (run === 3) warn(`${w} 3+ consecutive paragraphs`);
      switch (b.t) {
        case 'h': case 'h3': case 'p': if (!b.text) err(`${w} text`); break;
        case 'list': case 'keypoints': if (!Array.isArray(b.items) || !b.items.length) err(`${w} items`); break;
        case 'callout': if (!CALLOUT.includes(b.kind)) err(`${w} kind=${b.kind}`); if (!b.text) err(`${w} text`); break;
        case 'hand': case 'analogy': if (!b.text) err(`${w} text`); break;
        case 'code': if (!b.code || !b.lang) err(`${w} code/lang`);
          (b.notes || []).forEach((n) => { if (!(n.line >= 1 && n.line <= b.code.split('\n').length) || !n.text) err(`${w} bad note line ${n.line}`); else if (!b.code.split('\n')[n.line - 1].trim()) warn(`${w} note on blank line ${n.line}`); }); break;
        case 'codetabs': if (!b.tabs?.length || b.tabs.some((x) => !x.label || !x.code || !x.lang)) err(`${w} tabs`); break;
        case 'compare': if (!b.left || !b.right) err(`${w} left/right`); break;
        case 'table': if (!b.head?.length || !b.rows?.length || b.rows.some((r) => r.length !== b.head.length)) err(`${w} head/rows mismatch`); break;
        case 'steps': if (!b.items?.every((x) => x.title && x.text)) err(`${w} items`); break;
        case 'cards': if (!b.items?.every((x) => x.title && x.text)) err(`${w} items`); break;
        case 'qa': if (!b.items?.every((x) => x.q && x.a)) err(`${w} items`); break;
        case 'quiz': if (!b.q || !Array.isArray(b.options) || !(b.answer >= 0 && b.answer < b.options.length) || !b.why) err(`${w} q/options/answer/why`); break;
        case 'diagram':
          if (!DIAG.includes(b.kind)) { err(`${w} kind=${b.kind}`); break; }
          if (b.kind === 'flow' && !b.steps?.length) err(`${w} steps`);
          if (b.kind === 'seq') { if (!b.actors?.length || !b.messages?.length) err(`${w} actors/messages`); else b.messages.forEach((m) => { if (!(m.from in b.actors) || !(m.to in b.actors)) err(`${w} message index out of range`); }); }
          if (b.kind === 'layers' && !b.layers?.length) err(`${w} layers`);
          if (b.kind === 'tree' && !b.root) err(`${w} root`);
          if (b.kind === 'cells' && !b.rows?.length) err(`${w} rows`);
          if (b.kind === 'graph') { const ids = new Set((b.nodes || []).map((n) => n.id)); if (!ids.size) err(`${w} nodes`); (b.edges || []).forEach((e) => { if (!ids.has(e.from) || !ids.has(e.to)) err(`${w} edge refs unknown node`); }); }
          break;
        default: err(`${w} unknown block type`);
      }
    });
    const words = JSON.stringify(bl).split(/\s+/).length;
    console.log(`  ${l.id}: ${bl.length} blocks, ~${words} words, ${Object.entries(count).map(([k, v]) => k + ':' + v).join(' ')}`);
  }
}
console.log(`\n${errors} errors, ${warns} warnings`);
process.exit(errors ? 1 : 0);
