import { query } from './db.js';

// A "study day" is any local calendar day on which the person finished a lecture, a quiz or a project step,
// or marked an interview question as nailed or for revision, or reviewed a question that came back for revision, or finished a mock interview round.
// Every Monday to Sunday week has one Rest day pass: the first missed day of that week does not break the
// streak (it just does not add to it). A second miss in the same week does.

export const DEFAULT_TZ = 'Asia/Kolkata';
const fmts = new Map();
const fmt = (tz) => {
  if (!fmts.has(tz)) fmts.set(tz, new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hourCycle: 'h23' }));
  return fmts.get(tz);
};

export function validTz(tz) {
  if (typeof tz !== 'string' || tz.length > 64) return false;
  try { fmt(tz); return true; } catch { return false; }
}
export const tzOf = (tz) => (validTz(tz) ? tz : DEFAULT_TZ);

function parts(date, tz) {
  const p = {};
  for (const { type, value } of fmt(tz).formatToParts(date)) p[type] = value;
  return p;
}
export const localDay = (date, tz) => { const p = parts(date, tz); return `${p.year}-${p.month}-${p.day}`; };
export const localHour = (date, tz) => Number(parts(date, tz).hour) % 24;

const addDays = (s, n) => { const d = new Date(`${s}T00:00:00Z`); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const dow = (s) => (new Date(`${s}T00:00:00Z`).getUTCDay() + 6) % 7; // Monday = 0
const weekStart = (s) => addDays(s, -dow(s));
const gap = (a, b) => Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 864e5);
export const isSunday = (date, tz) => dow(localDay(date, tz)) === 6;

const LETTERS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

/** timestamps: Date[] of activity. Returns everything the app and the emails need to know about the habit. */
export function summarize(timestamps, tz, now = new Date(), goal = 4) {
  tz = tzOf(tz);
  const days = new Set(timestamps.map((t) => localDay(new Date(t), tz)));
  const today = localDay(now, tz);
  const monday = weekStart(today);

  let cur = 0, best = 0, restWeek = null, rests = new Set();
  if (days.size) {
    const first = [...days].sort()[0];
    for (let d = first; d < today; d = addDays(d, 1)) {
      if (days.has(d)) { cur++; best = Math.max(best, cur); continue; }
      const wk = weekStart(d);
      if (cur > 0 && restWeek !== wk) { restWeek = wk; rests.add(d); } // the Rest day pass covers this miss
      else { cur = 0; rests = new Set(); }
    }
  }
  const todayDone = days.has(today);
  if (todayDone) { cur++; best = Math.max(best, cur); }

  const week = LETTERS.map((letter, i) => {
    const date = addDays(monday, i);
    const state = days.has(date) ? 'done' : date === today ? 'today' : date > today ? 'future' : rests.has(date) && cur > 0 ? 'rest' : 'missed';
    return { date, letter, state };
  });
  const weekCount = week.filter((d) => d.state === 'done').length;
  const lastActive = days.size ? [...days].sort().at(-1) : null;

  return {
    today, tz, streak: cur, best, todayDone,
    atRisk: !todayDone && cur > 0,
    week, weekCount, goal, goalMet: weekCount >= goal,
    restReady: cur > 0 && restWeek !== monday,
    totalDays: days.size,
    lastActive,
    daysSince: lastActive ? gap(lastActive, today) : null,
    isSunday: dow(today) === 6,
  };
}

const SQL = `SELECT user_id AS u, completed_at AS t FROM progress
  UNION ALL SELECT user_id, created_at FROM quiz_attempts
  UNION ALL SELECT user_id, completed_at FROM project_steps
  UNION ALL SELECT user_id, created_at FROM interview_events
  UNION ALL SELECT user_id, created_at FROM revision_events
  UNION ALL SELECT user_id, created_at FROM mock_rounds`;

/** Map of userId -> Date[] for the given users (one query, however many users). */
export async function activityFor(ids) {
  const out = new Map(ids.map((id) => [id, []]));
  if (!ids.length) return out;
  const rows = await query(`SELECT u, t FROM (${SQL}) a WHERE u IN (${ids.map((_, i) => `$${i + 1}`).join(',')})`, ids);
  for (const r of rows) out.get(r.u)?.push(new Date(r.t));
  return out;
}

export async function habitFor(user, now = new Date()) {
  const times = (await activityFor([user.id])).get(user.id);
  return summarize(times, user.tz, now, user.weekly_goal || 4);
}
