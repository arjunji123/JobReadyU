import jwt from 'jsonwebtoken';
import { query } from './db.js';
import { SECRET } from './auth.js';
import { sendMail } from './mail.js';
import { reminderEmail, APP_URL } from './mailTemplate.js';
import { catalog } from './content/index.js';
import { activityFor, summarize, tzOf, localDay, localHour } from './streak.js';

// Emails go out in this window of the person's own evening, once a day at most.
const WINDOW = [17, 22];
const FIRST_NUDGES = [1, 3, 6, 10, 14]; // days after sign-up, for people who have not studied yet
const COMEBACKS = [2, 4, 7, 14];        // days of silence; after 14 days we stop writing

export const unsubToken = (uid) => jwt.sign({ uid, p: 'unsub' }, SECRET);
export const readUnsubToken = (t) => { try { const d = jwt.verify(String(t || ''), SECRET); return d.p === 'unsub' ? d.uid : null; } catch { return null; } };
export const unsubUrl = (uid) => `${APP_URL}/api/unsubscribe?t=${unsubToken(uid)}`;

const gap = (a, b) => Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 864e5);

/** Which email (if any) this person should get today. h is the habit summary, age is days since sign-up. */
export function pickKind(h, age) {
  if (h.isSunday && h.totalDays > 0 && h.daysSince <= 14) return 'weekly';
  if (h.todayDone) return null;
  if (h.totalDays === 0) return FIRST_NUDGES.includes(age) ? 'first' : null;
  if (h.daysSince === 1) return h.streak >= 2 ? 'streak' : 'nudge';
  if (h.daysSince === 2 && h.streak >= 2) return 'streak'; // the Rest day pass was spent yesterday
  return COMEBACKS.includes(h.daysSince) ? 'comeback' : null;
}

// Same idea as the dashboard: carry on where they stopped, otherwise the first unfinished lecture on their path.
function nextLecture(user, done) {
  const cat = catalog();
  const byId = new Map(cat.topics.map((t) => [t.id, t]));
  const skipped = new Set(user.skipped || []);
  const mk = (t, l, resume) => ({ title: l.title, topic: t.title, minutes: l.minutes, resume, url: `${APP_URL}/read/${t.id}/${l.id}` });
  const lt = byId.get(user.last_topic), ll = lt?.lectures.find((l) => l.id === user.last_lecture);
  if (lt && ll && !skipped.has(lt.id) && !done.has(`${lt.id}/${ll.id}`)) return mk(lt, ll, true);
  const field = cat.fields.find((f) => f.id === user.goal);
  const path = (field?.topics || []).map((id) => byId.get(id)).filter((t) => t?.available && !skipped.has(t.id));
  for (const t of path) { const l = t.lectures.find((x) => !done.has(`${t.id}/${x.id}`)); if (l) return mk(t, l, false); }
  const t = cat.topics.find((x) => x.available && x.lectures.length);
  return t ? mk(t, t.lectures[0], false) : null;
}

export async function tipFor(today) {
  const tips = await query('SELECT day_no, title, body FROM daily_tips ORDER BY day_no');
  if (!tips.length) return null;
  const day = Math.floor(Date.parse(`${today}T00:00:00Z`) / 864e5) || 0;
  const t = tips[((day % tips.length) + tips.length) % tips.length];
  return { title: t.title, body: t.body };
}

async function doneFor(ids) {
  const out = new Map(ids.map((id) => [id, new Set()]));
  if (!ids.length) return out;
  const rows = await query(`SELECT user_id, topic_id, lecture_id FROM progress WHERE user_id IN (${ids.map((_, i) => `$${i + 1}`).join(',')})`, ids);
  for (const r of rows) out.get(r.user_id).add(`${r.topic_id}/${r.lecture_id}`);
  return out;
}

export function compose(user, h, kind, done, tip) {
  return reminderEmail(kind, { name: user.name, h, next: nextLecture(user, done), tip, unsubUrl: unsubUrl(user.id), seed: user.id + Number(h.today.slice(-2)) });
}

export const unsubHeaders = (uid) => ({ 'List-Unsubscribe': `<${unsubUrl(uid)}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' });

async function pool(items, size, fn) {
  const out = [];
  let i = 0;
  await Promise.all(Array.from({ length: Math.min(size, items.length) }, async () => {
    while (i < items.length) { const k = i++; out[k] = await fn(items[k]); }
  }));
  return out;
}

/**
 * Called by the daily cron. `force` ignores the evening window and the "already sent today" check (development only),
 * `dry` only reports who would get what, `only` limits the run to one email address.
 */
export async function runReminders({ now = new Date(), force = false, dry = false, only = null, limit = 120, send = sendMail } = {}) {
  const users = await query(
    `SELECT id,email,name,tz,goal,weekly_goal,created_at,last_topic,last_lecture,last_reminder_on,skipped
     FROM users WHERE remind=TRUE AND onboarded=TRUE ${only ? 'AND email=$1' : ''} ORDER BY id`, only ? [only] : []);

  const due = [];
  for (const u of users) {
    const tz = tzOf(u.tz), today = localDay(now, tz), hour = localHour(now, tz);
    if (!force && (hour < WINDOW[0] || hour > WINDOW[1])) continue;
    if (!force && u.last_reminder_on === today) continue;
    due.push({ u, tz, today });
  }

  const ids = due.map((d) => d.u.id);
  const tipCache = new Map();
  const [acts, dones] = await Promise.all([activityFor(ids), doneFor(ids)]);
  const plan = [];
  for (const { u, tz, today } of due) {
    const h = summarize(acts.get(u.id), tz, now, u.weekly_goal);
    const kind = pickKind(h, gap(localDay(new Date(u.created_at), tz), today));
    if (kind) plan.push({ u, h, kind, today });
  }
  const batch = plan.slice(0, limit);
  const report = { users: users.length, inWindow: due.length, planned: plan.length, sent: 0, failed: 0, skippedForLimit: plan.length - batch.length, list: batch.map((p) => `${p.u.email}:${p.kind}`) };
  if (dry) return report;

  await pool(batch, 6, async ({ u, h, kind, today }) => {
    try {
      if (!tipCache.has(today)) tipCache.set(today, await tipFor(today));
      const msg = compose(u, h, kind, dones.get(u.id), tipCache.get(today));
      const r = await send({ to: u.email, ...msg, headers: unsubHeaders(u.id) });
      if (r.dev && !force) return; // nothing really went out, so leave it for the next run
      if (!r.dev) report.sent++;
      await query('UPDATE users SET last_reminder_on=$1, last_reminder_kind=$2 WHERE id=$3', [today, kind, u.id]);
    } catch (e) {
      report.failed++;
      console.error(`[reminders] ${u.email}: ${e.message}`);
    }
  });
  return report;
}
