// One-off announcement emails. Each person is sent a given campaign once: the id is saved on their row, so running it again is safe.
// People who unsubscribed (remind = FALSE) are left out, and so is anyone who has not finished sign-up.
import { query } from './db.js';
import { sendMail } from './mail.js';
import { profileLaunchEmail, APP_URL } from './mailTemplate.js';
import { unsubUrl, unsubHeaders } from './reminders.js';
import { slug } from './profile.js';

export const CAMPAIGNS = {
  'profile-launch-2026-12': (u) => profileLaunchEmail({ name: u.name, link: u.handle ? '' : `${APP_URL.replace(/^https?:\/\//, '')}/u/${slug(u.name) || 'your-name'}`, unsubUrl: unsubUrl(u.id) }),
};

async function pool(items, size, fn) {
  let i = 0;
  await Promise.all(Array.from({ length: Math.min(size, items.length) }, async () => { while (i < items.length) await fn(items[i++]); }));
}

/** dry: only report. only: one email address. limit: how many to send in this run (run again for the rest). */
export async function runAnnouncement(campaign, { dry = false, only = null, limit = 100, send = sendMail } = {}) {
  const build = CAMPAIGNS[campaign];
  if (!build) throw new Error(`Unknown campaign "${campaign}". Known: ${Object.keys(CAMPAIGNS).join(', ')}`);
  const where = only ? 'email=$2' : 'remind=TRUE AND onboarded=TRUE';
  const people = await query(`SELECT id,email,name,handle FROM users WHERE announced IS DISTINCT FROM $1 AND ${where} ORDER BY id`, only ? [campaign, only] : [campaign]);
  const batch = people.slice(0, limit);
  const report = { campaign, waiting: people.length, thisRun: batch.length, sent: 0, failed: 0, remaining: people.length - batch.length };
  if (dry) return { ...report, list: batch.map((u) => u.email) };
  await pool(batch, 5, async (u) => {
    try {
      const r = await send({ to: u.email, ...build(u), headers: unsubHeaders(u.id) });
      if (r.dev) return; // nothing really went out (no mail provider set), so do not mark them as done
      report.sent++;
      if (!only) await query('UPDATE users SET announced=$1 WHERE id=$2', [campaign, u.id]); // a test to one address does not use up their turn
    } catch (e) {
      report.failed++;
      console.error(`[announce] ${u.email}: ${e.message}`);
    }
  });
  report.remaining = people.length - report.sent - report.failed;
  return report;
}
