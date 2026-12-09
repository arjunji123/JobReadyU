// Prints lecture ids so a question can link to the lecture that teaches it:  node server/content/interview/lectures.js javascript react
import { catalog } from '../index.js';
const want = process.argv.slice(2);
for (const t of catalog().topics.filter((t) => t.available && (!want.length || want.includes(t.id)))) {
  console.log(`\n${t.id}  (${t.title})`);
  for (const l of t.lectures) console.log(`  ${l.id}  -  ${l.title}`);
}
