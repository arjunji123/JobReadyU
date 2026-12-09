import crypto from 'node:crypto';
import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { query } from './db.js';
import { requireAuth } from './auth.js';
import { mailConfigured, sendMail } from './mail.js';
import { APP_URL, esc } from './mailTemplate.js';
import { habitFor, validTz } from './streak.js';
import { compose, pickKind, readUnsubToken, runReminders, tipFor, unsubHeaders } from './reminders.js';

const router = Router();
const isProd = process.env.NODE_ENV === 'production' || !!process.env.VERCEL;

const settings = (u, h) => ({ ...h, remind: u.remind !== false, weeklyGoal: u.weekly_goal || 4 });

// The browser tells us its time zone on every visit, so "today" and the evening reminder follow the person.
router.get('/streak', requireAuth, async (req, res) => {
  const u = req.user;
  if (validTz(req.query.tz) && req.query.tz !== u.tz) { await query('UPDATE users SET tz=$1 WHERE id=$2', [req.query.tz, u.id]); u.tz = req.query.tz; }
  res.set('Cache-Control', 'private, no-store');
  res.json(settings(u, await habitFor(u)));
});

router.put('/habit', requireAuth, async (req, res) => {
  const u = req.user, b = req.body || {};
  const remind = typeof b.remind === 'boolean' ? b.remind : u.remind !== false;
  const goal = b.weeklyGoal === undefined ? u.weekly_goal || 4 : Number(b.weeklyGoal);
  if (!Number.isInteger(goal) || goal < 1 || goal > 7) return res.status(400).json({ error: 'Choose between 1 and 7 study days a week.' });
  const [row] = await query('UPDATE users SET remind=$1, weekly_goal=$2 WHERE id=$3 RETURNING *', [remind, goal, u.id]);
  res.json(settings(row, await habitFor(row)));
});

// "Send me a sample": the same email the person would get, built from their real streak, sent to their own address.
const testLimit = rateLimit({ windowMs: 60 * 60 * 1000, limit: 4, keyGenerator: (req) => `u${req.user.id}`, message: { error: 'That is enough samples for now. Try again in an hour.' } });
router.post('/habit/test', requireAuth, testLimit, async (req, res) => {
  try {
    if (isProd && !mailConfigured) return res.status(503).json({ error: 'Email is not set up on the server yet.' });
    const u = req.user;
    const h = await habitFor(u);
    const kind = pickKind(h, 99) || (h.totalDays === 0 ? 'first' : h.streak >= 2 ? 'streak' : 'nudge');
    const done = new Set((await query('SELECT topic_id,lecture_id FROM progress WHERE user_id=$1', [u.id])).map((r) => `${r.topic_id}/${r.lecture_id}`));
    const msg = compose(u, h, kind, done, await tipFor(h.today));
    const r = await sendMail({ to: u.email, ...msg, headers: unsubHeaders(u.id) });
    res.json({ ok: true, dev: r.dev && !isProd, kind });
  } catch (e) {
    console.error('[habit/test]', e.message);
    res.status(502).json({ error: 'We could not send the sample email. Please try again later.' });
  }
});

// ---- one-click unsubscribe (linked from every reminder, and used by mail apps' own Unsubscribe button) ----
const page = (title, text) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)} | JobReadyU</title>
<style>*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px;background:#060807;color:#eaf5ef;font:16px/1.6 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;background-image:radial-gradient(700px 420px at 80% -10%,rgba(62,207,142,.22),transparent 70%)}
.c{max-width:440px;text-align:center;padding:38px 30px;border:1px solid rgba(126,226,180,.22);border-radius:24px;background:rgba(255,255,255,.04)}
.l{display:inline-flex;align-items:center;gap:12px;font-weight:800;font-size:22px;letter-spacing:-.04em}.l svg{width:38px;height:38px}
h1{font-size:28px;line-height:1.2;letter-spacing:-.03em;margin:26px 0 10px}p{color:#a9bcb3;margin:0 0 22px}
a.b{display:inline-block;padding:13px 26px;border-radius:13px;background:linear-gradient(135deg,#6fe7b0,#1e9e72);color:#04150e;font-weight:700;text-decoration:none}
a.t{display:block;margin-top:16px;color:#7ee2b4;font-size:14px}</style></head><body><main class="c">
<div class="l"><svg viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6fe7b0"/><stop offset="1" stop-color="#1e9e72"/></linearGradient></defs><rect width="64" height="64" rx="15" fill="url(#g)"/><path d="M39 16v25a11.5 11.5 0 0 1-23 0v-1.5M28 25l11-11 11 11" fill="none" stroke="#04150e" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>JobReadyU</div>
${text}</main></body></html>`;

async function unsubscribe(req, res) {
  const uid = readUnsubToken(req.query.t);
  if (!uid) return res.status(400).type('html').send(page('Link not valid', `<h1>This link is not valid</h1><p>It may be incomplete. You can switch reminders off any time from your profile.</p><a class="b" href="${APP_URL}/app/profile#reminders">Open my profile</a>`));
  await query('UPDATE users SET remind=FALSE WHERE id=$1', [uid]);
  if (req.method === 'POST') return res.type('text').send('Unsubscribed');
  res.type('html').send(page('Unsubscribed', `<h1>You are unsubscribed</h1><p>No more study reminders from us. Your streak and progress are safe, and the login code emails still work.</p><a class="b" href="${APP_URL}/app">Back to JobReadyU</a><a class="t" href="${APP_URL}/app/profile#reminders">Changed your mind? Turn reminders back on</a>`));
}
router.get('/unsubscribe', unsubscribe);
router.post('/unsubscribe', unsubscribe);

// ---- daily cron (vercel.json). Vercel sends "Authorization: Bearer <CRON_SECRET>" automatically ----
router.get('/cron/reminders', async (req, res) => {
  try {
    const secret = process.env.CRON_SECRET;
    if (isProd || secret) {
      if (!secret) return res.status(503).json({ error: 'CRON_SECRET is not set' });
      const a = Buffer.from(req.get('authorization') || ''), b = Buffer.from(`Bearer ${secret}`);
      if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return res.status(401).json({ error: 'Unauthorized' });
    }
    const report = await runReminders({ dry: req.query.dry === '1', force: !isProd && req.query.force === '1', only: !isProd && req.query.only ? String(req.query.only).toLowerCase() : null });
    console.log('[reminders]', JSON.stringify({ ...report, list: undefined }));
    res.json(report);
  } catch (e) {
    console.error('[cron/reminders]', e.message);
    res.status(500).json({ error: 'Reminder run failed' });
  }
});

export default router;
