// Flags Hindi/Hinglish words and emojis in note content. Usage: node server/content/lint-language.js [topic-id ...]
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), 'topics');
const ids = process.argv.slice(2).length ? process.argv.slice(2) : fs.readdirSync(dir).filter((f) => f.endsWith('.js')).map((f) => f.replace('.js', ''));
const WORDS = 'yaar bhai dhyan karo karna karte karke kijiye hai hain nahi nhi toh aise kuch samajh samjho samjha padh padhna padhte galti wala wali wale sabse kyun kyu kaise kaisa matlab bilkul bahut bohot yeh woh isse usse lekin magar agar mein hum tum aap apna apni apne mat abhi jaisa jaise jahan wahan sirf thoda zyada jyada accha acha chalo dekho dekh sunlo yaad ruko soch dena lena hoga hogi honge nikal banao bana banta chahiye chahte milta milega jata jaata jaati raha rahi rahe lagta lagti lagega seekho sikho rakho rakhna bolo bolna'.split(' ');
const RE = new RegExp(`\\b(${WORDS.join('|')})\\b`, 'i');
const EMOJI = /\p{Extended_Pictographic}/u;
let total = 0;

const walk = (v, where, out) => {
  if (typeof v === 'string') {
    const m = v.match(RE), e = v.match(EMOJI);
    if (m || e) out.push(`${where}: ${m ? `"${m[0]}"` : `emoji ${e[0]}`} → ${v.replace(/\s+/g, ' ').slice(0, 110)}`);
  } else if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${where}[${i}]`, out));
  else if (v && typeof v === 'object') for (const k of Object.keys(v)) walk(v[k], `${where}.${k}`, out);
};

for (const id of ids) {
  const t = (await import(pathToFileURL(path.join(dir, id + '.js')).href + '?' + Date.now())).default;
  const out = [];
  t.lectures.forEach((l) => walk({ title: l.title, summary: l.summary, part: l.part, blocks: l.blocks }, l.id, out));
  console.log(`${id}: ${out.length} issue(s)`);
  out.slice(0, +process.env.SHOW || 12).forEach((x) => console.log('  - ' + x));
  total += out.length;
}
console.log(`\nTOTAL ${total}`);
process.exit(total ? 1 : 0);
