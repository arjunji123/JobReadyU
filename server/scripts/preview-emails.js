// Writes every email to an HTML file so it can be opened in a browser: node scripts/preview-emails.js [folder]
import fs from 'node:fs';
import path from 'node:path';
import { summarize } from '../streak.js';
import { reminderEmail, otpEmail, profileLaunchEmail } from '../mailTemplate.js';

const out = path.resolve(process.argv[2] || 'email-preview');
fs.mkdirSync(out, { recursive: true });
const at = (iso) => new Date(`${iso}T12:00:00Z`);
const now = at('2026-12-09'); // a Wednesday
const mk = (days, goal = 4, when = now) => summarize(days.map(at), 'Asia/Kolkata', when, goal);
const next = { title: 'Closures, finally explained', topic: 'JavaScript', minutes: 12, resume: true, url: 'https://jobreadyu.vercel.app/read/javascript/closures' };
const tip = { title: 'Explain it out loud', body: 'If you can teach a lecture to a friend in two minutes, you have really learned it.' };
const base = { name: 'Arjun Singh', next, tip, unsubUrl: 'https://jobreadyu.vercel.app/api/unsubscribe?t=x', seed: 0 };

const cases = {
  streak: ['streak', mk(['2026-11-30', '2026-12-01', '2026-12-02', '2026-12-03', '2026-12-05', '2026-12-06', '2026-12-07', '2026-12-08'])],
  nudge: ['nudge', mk(['2026-12-08'])],
  comeback: ['comeback', mk(['2026-12-02'])],
  first: ['first', mk([])],
  'weekly-goal-met': ['weekly', mk(['2026-12-07', '2026-12-08', '2026-12-09', '2026-12-10'], 4, at('2026-12-13'))],
  'weekly-quiet': ['weekly', mk(['2026-12-03'], 4, at('2026-12-13'))],
};
for (const [name, [kind, h]] of Object.entries(cases)) {
  const m = reminderEmail(kind, { ...base, h });
  fs.writeFileSync(path.join(out, `${name}.html`), m.html);
  console.log(`${name.padEnd(16)} ${m.subject}`);
}
fs.writeFileSync(path.join(out, 'otp.html'), otpEmail('482915', 0).html);
fs.writeFileSync(path.join(out, 'profile-launch.html'), profileLaunchEmail({ name: 'Arjun Singh', link: 'jobreadyu.vercel.app/u/arjun-singh', unsubUrl: base.unsubUrl }).html);
console.log('files in', out);
