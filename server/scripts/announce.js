// Usage (from the server folder, with the same env as production: DATABASE_URL plus GMAIL_* or RESEND_API_KEY):
//   node scripts/announce.js                       -> dry run: who would get it, nothing is sent
//   node scripts/announce.js --only you@mail.com   -> send it to one address (a test)
//   node scripts/announce.js --send [--limit 100]  -> send to everyone who has not had it yet; run again for the rest
import { initDb } from '../db.js';
import { runAnnouncement } from '../announce.js';

const a = process.argv.slice(2);
const val = (k) => (a.includes(k) ? a[a.indexOf(k) + 1] : null);
const campaign = val('--campaign') || 'profile-launch-2026-12';
await initDb();
const report = await runAnnouncement(campaign, { dry: !a.includes('--send') && !val('--only'), only: val('--only'), limit: Number(val('--limit')) || 100 });
console.log(JSON.stringify(report, null, 2));
process.exit(0);
