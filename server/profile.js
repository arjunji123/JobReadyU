// The public profile: one short link a person can put on a resume or send to a recruiter. It is off until they switch it on,
// and it only ever shows what was earned here: verified certificates, finished projects and the skills of topics they worked through.
// No email, phone, city or anything typed into the profile form is shown.
import { Router } from 'express';
import { query } from './db.js';
import { requireAuth } from './auth.js';
import { catalog, lectureKeys } from './content/index.js';
import projects from './content/projects.js';
import { suggest } from './resume/suggest.js';
import { habitFor } from './streak.js';
import { APP_URL, esc } from './mailTemplate.js';

const router = Router();
const HANDLE = /^[a-z0-9][a-z0-9-]{1,28}[a-z0-9]$/;
const RESERVED = new Set(['admin', 'api', 'app', 'login', 'logout', 'verify', 'privacy', 'terms', 'ats-check', 'onboarding', 'read', 'resume', 'c', 'u', 'p', 'assets', 'www', 'jobreadyu', 'support', 'help', 'about', 'me', 'profile', 'static', 'logos']);

export const slug = (name) => String(name || '').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 26);

const problem = (h) => (!HANDLE.test(h) ? 'Use 3 to 30 letters, numbers or hyphens. It must start and end with a letter or number.' : RESERVED.has(h) ? 'That link is reserved. Try another.' : /--/.test(h) ? 'No double hyphens, please.' : null);
const taken = async (h, uid) => !!(await query('SELECT 1 FROM users WHERE LOWER(handle)=$1 AND id<>$2', [h, uid]))[0];

router.get('/me', requireAuth, async (req, res) => {
  const u = req.user;
  res.set('Cache-Control', 'private, no-store');
  res.json({ handle: u.handle || '', public: !!u.profile_public, headline: u.headline || '', suggestion: slug(u.name) });
});

router.get('/check', requireAuth, async (req, res) => {
  const h = String(req.query.handle || '').trim().toLowerCase();
  const bad = problem(h);
  if (bad) return res.json({ ok: false, reason: bad });
  res.json(await taken(h, req.user.id) ? { ok: false, reason: 'That link is taken. Try adding your surname or a number.' } : { ok: true });
});

router.put('/me', requireAuth, async (req, res) => {
  const u = req.user, b = req.body || {};
  const handle = b.handle === undefined ? u.handle || '' : String(b.handle).trim().toLowerCase();
  const headline = b.headline === undefined ? u.headline || '' : String(b.headline).replace(/\s+/g, ' ').trim().slice(0, 120);
  const on = typeof b.public === 'boolean' ? b.public : !!u.profile_public;
  if (on && !handle) return res.status(400).json({ error: 'Choose a link for your profile first.' });
  if (handle) {
    const bad = problem(handle);
    if (bad) return res.status(400).json({ error: bad });
    if (await taken(handle, u.id)) return res.status(409).json({ error: 'That link is taken. Try adding your surname or a number.' });
  }
  const [row] = await query('UPDATE users SET handle=$1, headline=$2, profile_public=$3 WHERE id=$4 RETURNING handle, headline, profile_public', [handle || null, headline || null, on, u.id]);
  res.json({ handle: row.handle || '', public: row.profile_public, headline: row.headline || '' });
});

const projectById = new Map(projects.map((p) => [p.id, p]));

async function build(user) {
  const [prog, st, certs, habit] = await Promise.all([
    query('SELECT topic_id, lecture_id FROM progress WHERE user_id=$1', [user.id]),
    query('SELECT project_id, step, completed_at FROM project_steps WHERE user_id=$1', [user.id]),
    query('SELECT id, field_id, lectures, topics, issued_at FROM certificates WHERE user_id=$1 ORDER BY issued_at DESC', [user.id]),
    habitFor(user),
  ]);
  const valid = new Set(lectureKeys());
  const done = prog.map((r) => `${r.topic_id}/${r.lecture_id}`).filter((k) => valid.has(k));
  const steps = {};
  for (const r of st) (steps[r.project_id] ||= []).push(r.step);
  const s = suggest({ topics: catalog().topics, done, projects, steps });
  const when = {};
  for (const r of st) when[r.project_id] = Math.max(when[r.project_id] || 0, +new Date(r.completed_at));
  const field = catalog().fields.find((f) => f.id === user.goal);
  return {
    name: user.name, headline: user.headline || '', goal: field?.title || null, joined: user.created_at,
    stats: { lectures: done.length, daysStudied: habit.totalDays, bestStreak: habit.best },
    certificates: certs.map((c) => ({ id: c.id, role: catalog().fields.find((f) => f.id === c.field_id)?.title || 'Roadmap', lectures: c.lectures, topics: c.topics, issuedAt: c.issued_at })).filter((c) => c.role),
    projects: s.projects.filter((p) => p.status === 'done').map((p) => { const full = projectById.get(p.id); return { id: p.id, title: full.title, level: full.level, summary: full.summary, stack: p.entry.title.split(' - ')[1] || '', at: when[p.id] || 0 }; }).sort((a, b) => b.at - a.at),
    skills: s.skills.map(({ name, category }) => ({ name, category })),
  };
}

const find = async (handle) => {
  const h = String(handle || '').toLowerCase();
  if (!HANDLE.test(h)) return null;
  const [u] = await query('SELECT * FROM users WHERE LOWER(handle)=$1 AND profile_public=TRUE', [h]);
  return u || null;
};

router.get('/u/:handle', async (req, res) => {
  const u = await find(req.params.handle);
  if (!u) return res.status(404).json({ error: 'This profile does not exist, or it is private.' });
  res.set('Cache-Control', 'public, max-age=60');
  res.json({ handle: u.handle, ...(await build(u)) });
});

// The link people share. Crawlers (LinkedIn, WhatsApp) read these tags for the preview card; people are sent on to the real page.
export async function profilePage(req, res) {
  const u = await find(req.params.handle);
  const origin = APP_URL || `${req.protocol}://${req.get('host')}`;
  const to = `${origin}/p/${esc(String(req.params.handle).toLowerCase())}`;
  let title = 'JobReadyU profile', desc = 'Roadmaps, in-depth notes and interview practice for tech roles.';
  if (u) {
    const p = await build(u);
    title = `${p.name} on JobReadyU`;
    desc = [p.headline, p.certificates.length && `${p.certificates.length} verified certificate${p.certificates.length === 1 ? '' : 's'}`, p.projects.length && `${p.projects.length} finished project${p.projects.length === 1 ? '' : 's'}`, `${p.stats.daysStudied} days of study`].filter(Boolean).join(' · ');
  }
  res.status(u ? 200 : 404).type('html').send(`<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}"><meta property="og:type" content="profile"><meta property="og:site_name" content="JobReadyU">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${to}">
<meta property="og:image" content="${origin}/og-certificate.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image"><meta http-equiv="refresh" content="0;url=${to}"><link rel="canonical" href="${to}"></head>
<body><p><a href="${to}">View the profile</a></p></body></html>`);
}

export default router;
