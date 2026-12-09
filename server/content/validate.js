import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import fs from 'node:fs';

const here = path.dirname(fileURLToPath(import.meta.url));
const ids = process.argv.slice(2);
if (!ids.length) { console.log('usage: node server/content/validate.js <topic-id> [...]'); process.exit(1); }

import { checkBlocks } from './blockcheck.js';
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
    checkBlocks(bl, at, err, warn);
    const words = JSON.stringify(bl).split(/\s+/).length;
    console.log(`  ${l.id}: ${bl.length} blocks, ~${words} words, ${Object.entries(count).map(([k, v]) => k + ':' + v).join(' ')}`);
  }
}
console.log(`\n${errors} errors, ${warns} warnings`);
process.exit(errors ? 1 : 0);
