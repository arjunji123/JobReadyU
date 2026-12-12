import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { initDb, query } from './db.js';
import { authRouter, requireAuth, publicUser } from './auth.js';
import { catalog, getLecture, lectureKeys } from './content/index.js';
import { bank } from './practice.js';
import { search } from './search.js';
import projects, { roleProjects } from './content/projects.js';
import adminRouter from './admin.js';
import habitRouter from './habit.js';
import interviewRouter from './interview.js';
import certRouter, { certPage } from './certificate.js';
import hrRouter from './hr.js';
import resumeRouter from './resumeRoutes.js';
import revisionRouter, { recordQuiz } from './revision.js';
import planRouter from './plan.js';
import journeyRouter from './journey.js';
import searchAllRouter from './globalSearch.js';
import profileRouter, { profilePage } from './profile.js';
import { habitFor } from './streak.js';

// Express 4 does not catch a rejected promise in an async route, so a database hiccup would leave the request hanging.
// Hand it to the error handler below instead.
import Layer from 'express/lib/router/layer.js';
Layer.prototype.handle_request = function (req, res, next) {
  const fn = this.handle;
  if (fn.length > 3) return next();
  try { const out = fn(req, res, next); if (out && typeof out.catch === 'function') out.catch(next); } catch (e) { next(e); }
};

const app = express();
const here = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 4000;

app.set('trust proxy', 1);
app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173', credentials: true }));
const smallJson = express.json({ limit: '200kb' });
app.use((req, res, next) => (req.path.startsWith('/api/resume') ? next() : smallJson(req, res, next))); // the resume routes read their own, larger body
app.use(cookieParser());

let ready;
app.use((req, res, next) => { ready ||= initDb(); ready.then(() => next(), (e) => { ready = null; console.error('[db init]', e.message); res.status(500).json({ error: 'Database unavailable' }); }); });

app.use('/api/auth', authRouter);
app.use('/api/admin', adminRouter);
app.use('/api', habitRouter);
app.use('/api/interview', interviewRouter);
app.use('/api/certificates', certRouter);
app.use('/api/hr', hrRouter);
app.use('/api/resume', resumeRouter);
app.use('/api/revision', revisionRouter);
app.use('/api/plan', planRouter);
app.use('/api/journey', journeyRouter);
app.use('/api/search-all', searchAllRouter);
app.use('/api/profile', profileRouter);
app.get(['/c/:id', '/api/c/:id'], certPage);
app.get(['/u/:handle', '/api/u/:handle'], profilePage);

// ---- profile ----
app.get('/api/me', requireAuth, (req, res) => res.json({ user: publicUser(req.user) }));

const STATUSES = ['student', 'fresher', 'professional', 'switcher'];
const DETAIL_KEYS = ['college', 'course', 'gradYear', 'company', 'jobTitle', 'experience', 'previousField'];
const clean = (v, max) => String(v ?? '').trim().slice(0, max);

// Returns '' for empty, the normalised profile URL, or null when it is not a LinkedIn profile link.
function linkedinUrl(v) {
  const raw = clean(v, 200);
  if (!raw) return '';
  const m = raw.match(/^(?:https?:\/\/)?(?:[a-z]{2,3}\.)?linkedin\.com\/in\/([^/?#\s]+)\/?(?:[?#].*)?$/i);
  return m ? `https://www.linkedin.com/in/${m[1]}` : null;
}

app.put('/api/me', requireAuth, async (req, res) => {
  const b = req.body || {};
  const u = req.user;
  const next = {
    name: b.name !== undefined ? clean(b.name, 60) : u.name,
    status: STATUSES.includes(b.status) ? b.status : u.status,
    city: b.city !== undefined ? clean(b.city, 80) : u.city,
    goal: b.goal !== undefined ? clean(b.goal, 40) : u.goal,
    phone: b.phone !== undefined ? clean(b.phone, 20) : u.phone,
    linkedin: u.linkedin,
    details: u.details || {},
    skipped: u.skipped || [],
  };
  if (b.name !== undefined && !next.name) return res.status(400).json({ error: 'Please enter your name.' });
  if (b.city !== undefined && !next.city) return res.status(400).json({ error: 'Please enter your city.' });
  if (b.phone !== undefined && next.phone && !/^\+?[\d\s-]{7,18}$/.test(next.phone)) return res.status(400).json({ error: 'Enter a valid phone number.' });
  if (b.linkedin !== undefined) {
    next.linkedin = linkedinUrl(b.linkedin);
    if (next.linkedin === null) return res.status(400).json({ error: 'Enter your LinkedIn profile link, like linkedin.com/in/your-name.' });
  }
  if (b.details && typeof b.details === 'object') {
    next.details = { ...next.details };
    for (const k of DETAIL_KEYS) if (b.details[k] !== undefined) next.details[k] = clean(b.details[k], 100);
  }
  if (Array.isArray(b.skipped)) next.skipped = [...new Set(b.skipped.map((x) => clean(x, 40)).filter(Boolean))].slice(0, 60);
  const onboarded = !!(next.name && next.status && next.city);
  const [row] = await query(
    'UPDATE users SET name=$1,status=$2,city=$3,goal=$4,onboarded=$5,phone=$6,linkedin=$7,details=$8,skipped=$9 WHERE id=$10 RETURNING *',
    [next.name, next.status, next.city, next.goal, onboarded, next.phone, next.linkedin, JSON.stringify(next.details), JSON.stringify(next.skipped), u.id]
  );
  res.json({ user: publicUser(row) });
});

// ---- feedback ----
const FEEDBACK_KINDS = ['topic', 'language', 'role', 'problem', 'idea'];
app.post('/api/feedback', requireAuth, async (req, res) => {
  const kind = FEEDBACK_KINDS.includes(req.body?.kind) ? req.body.kind : 'idea';
  const message = clean(req.body?.message, 2000);
  if (message.length < 5) return res.status(400).json({ error: 'Please write a little more so we can act on it.' });
  const [{ n }] = await query(`SELECT COUNT(*)::int AS n FROM feedback WHERE user_id=$1 AND created_at > NOW() - INTERVAL '1 hour'`, [req.user.id]);
  if (n >= 10) return res.status(429).json({ error: 'That is a lot of feedback at once. Please try again in a while.' });
  await query('INSERT INTO feedback (user_id,kind,message) VALUES ($1,$2,$3)', [req.user.id, kind, message]);
  res.json({ ok: true });
});

// ---- content ----
app.get('/api/catalog', (req, res) => res.json(catalog()));

app.get('/api/topics/:tid/lectures/:lid', requireAuth, async (req, res) => {
  const data = getLecture(req.params.tid, req.params.lid, req.query.lang);
  if (!data) return res.status(404).json({ error: 'Not found' });
  await query('UPDATE users SET last_topic=$1,last_lecture=$2 WHERE id=$3', [req.params.tid, req.params.lid, req.user.id]);
  res.set('Cache-Control', 'private, no-store');
  res.json(data);
});

// ---- daily thought and tip: changes at the user's local midnight (the client sends its calendar date) ----
app.get('/api/thought', requireAuth, async (req, res) => {
  const date = /^\d{4}-\d{2}-\d{2}$/.test(req.query.date) ? req.query.date : new Date().toISOString().slice(0, 10);
  const day = Math.floor(Date.parse(`${date}T00:00:00Z`) / 864e5) || 0;
  const pick = async (table, cols) => {
    const [{ n }] = await query(`SELECT COUNT(*)::int AS n FROM ${table}`);
    const [row] = await query(`SELECT ${cols} FROM ${table} WHERE day_no=$1`, [(((day % n) + n) % n) + 1]);
    return row;
  };
  const [thought, tip] = await Promise.all([pick('daily_thoughts', 'body'), pick('daily_tips', 'title, body')]);
  res.json({ date, thought: thought?.body || null, tip: tip || null });
});

// ---- progress / bookmarks / personal notes ----
app.get('/api/progress', requireAuth, async (req, res) => {
  const id = req.user.id;
  const [done, marks] = await Promise.all([
    query('SELECT topic_id,lecture_id,completed_at FROM progress WHERE user_id=$1 ORDER BY completed_at DESC', [id]),
    query('SELECT topic_id,lecture_id FROM bookmarks WHERE user_id=$1 ORDER BY created_at DESC', [id]),
  ]);
  const valid = new Set(lectureKeys());
  const doneKeys = done.map((r) => `${r.topic_id}/${r.lecture_id}`).filter((k) => valid.has(k));
  const { streak } = await habitFor(req.user); // study days in the person's own time zone, with the weekly Rest day pass
  res.json({
    done: doneKeys,
    bookmarks: marks.map((r) => `${r.topic_id}/${r.lecture_id}`),
    last: req.user.last_topic ? { topic: req.user.last_topic, lecture: req.user.last_lecture } : null,
    streak,
  });
});

const validKey = (t, l) => lectureKeys().includes(`${t}/${l}`);

app.post('/api/progress', requireAuth, async (req, res) => {
  const { topicId, lectureId, done } = req.body;
  if (!validKey(topicId, lectureId)) return res.status(400).json({ error: 'Invalid lecture' });
  if (done) await query('INSERT INTO progress (user_id,topic_id,lecture_id) VALUES ($1,$2,$3) ON CONFLICT DO NOTHING', [req.user.id, topicId, lectureId]);
  else await query('DELETE FROM progress WHERE user_id=$1 AND topic_id=$2 AND lecture_id=$3', [req.user.id, topicId, lectureId]);
  res.json({ ok: true });
});

app.post('/api/bookmarks', requireAuth, async (req, res) => {
  const { topicId, lectureId, on } = req.body;
  if (!validKey(topicId, lectureId)) return res.status(400).json({ error: 'Invalid lecture' });
  if (on) await query('INSERT INTO bookmarks (user_id,topic_id,lecture_id) VALUES ($1,$2,$3) ON CONFLICT DO NOTHING', [req.user.id, topicId, lectureId]);
  else await query('DELETE FROM bookmarks WHERE user_id=$1 AND topic_id=$2 AND lecture_id=$3', [req.user.id, topicId, lectureId]);
  res.json({ ok: true });
});

app.get('/api/my-notes/:tid/:lid', requireAuth, async (req, res) => {
  const [r] = await query('SELECT body FROM user_notes WHERE user_id=$1 AND topic_id=$2 AND lecture_id=$3', [req.user.id, req.params.tid, req.params.lid]);
  res.json({ body: r?.body || '' });
});
app.put('/api/my-notes/:tid/:lid', requireAuth, async (req, res) => {
  const { tid, lid } = req.params;
  if (!validKey(tid, lid)) return res.status(400).json({ error: 'Invalid lecture' });
  const body = String(req.body.body || '').slice(0, 10000);
  await query(
    `INSERT INTO user_notes (user_id,topic_id,lecture_id,body,updated_at) VALUES ($1,$2,$3,$4,NOW())
     ON CONFLICT (user_id,topic_id,lecture_id) DO UPDATE SET body=$4, updated_at=NOW()`,
    [req.user.id, tid, lid, body]
  );
  res.json({ ok: true });
});

// ---- search inside lectures ----
app.get('/api/search', requireAuth, (req, res) => {
  const q = typeof req.query.q === 'string' ? req.query.q : '';
  res.json({ q, results: search(q) });
});

// ---- practice ----
app.get('/api/practice', requireAuth, async (req, res) => {
  const rows = await query('SELECT topic_id,score,total,weak,created_at FROM quiz_attempts WHERE user_id=$1 ORDER BY created_at DESC LIMIT 500', [req.user.id]);
  const results = {};
  for (const r of rows) {
    const pct = Math.round((r.score / r.total) * 100);
    const t = (results[r.topic_id] ||= { best: 0, attempts: 0, weak: r.weak }); // newest row first, so `weak` is the latest
    t.best = Math.max(t.best, pct);
    t.attempts++;
  }
  res.json({ topics: [...bank].map(([id, b]) => ({ id, quiz: b.quiz.length, interview: b.interview.length })), results });
});

app.get('/api/practice/:tid', requireAuth, (req, res) => {
  const data = bank.get(req.params.tid);
  if (!data) return res.status(404).json({ error: 'There are no practice questions for this topic yet.' });
  res.set('Cache-Control', 'private, no-store');
  res.json(data);
});

app.post('/api/practice/:tid', requireAuth, async (req, res) => {
  const data = bank.get(req.params.tid);
  const { score, total, weak, wrong, right } = req.body || {};
  if (!data || !Number.isInteger(score) || !Number.isInteger(total) || total < 1 || total > data.quiz.length || score < 0 || score > total) {
    return res.status(400).json({ error: 'Invalid result' });
  }
  const known = new Set(data.quiz.map((q) => q.lecture));
  const list = [...new Set(Array.isArray(weak) ? weak.filter((x) => known.has(x)) : [])];
  await query('INSERT INTO quiz_attempts (user_id,topic_id,score,total,weak) VALUES ($1,$2,$3,$4,$5)', [req.user.id, req.params.tid, score, total, JSON.stringify(list)]);
  // Wrong answers go onto the revision list (they come back after 1, 3 and 7 days); right ones that were due move along.
  await recordQuiz(req.user.id, req.params.tid, Array.isArray(wrong) ? wrong.slice(0, 100) : [], Array.isArray(right) ? right.slice(0, 100) : []);
  res.json({ ok: true });
});

// ---- guided projects ----
const projectById = new Map(projects.map((p) => [p.id, p]));

app.get('/api/projects', requireAuth, async (req, res) => {
  const rows = await query('SELECT project_id,step FROM project_steps WHERE user_id=$1', [req.user.id]);
  const done = {};
  for (const r of rows) if (r.step < (projectById.get(r.project_id)?.steps.length || 0)) (done[r.project_id] ||= []).push(r.step);
  res.json({
    roles: roleProjects,
    projects: projects.map(({ id, title, level, hours, summary, steps }) => ({ id, title, level, hours, summary, steps: steps.length })),
    done,
  });
});

app.get('/api/projects/:pid', requireAuth, async (req, res) => {
  const project = projectById.get(req.params.pid);
  if (!project) return res.status(404).json({ error: 'Project not found' });
  const rows = await query('SELECT step FROM project_steps WHERE user_id=$1 AND project_id=$2', [req.user.id, project.id]);
  res.json({ project, done: rows.map((r) => r.step).filter((n) => n < project.steps.length) });
});

app.post('/api/projects/:pid', requireAuth, async (req, res) => {
  const project = projectById.get(req.params.pid);
  const { step, done } = req.body || {};
  if (!project || !Number.isInteger(step) || step < 0 || step >= project.steps.length) return res.status(400).json({ error: 'Invalid step' });
  if (done) await query('INSERT INTO project_steps (user_id,project_id,step) VALUES ($1,$2,$3) ON CONFLICT DO NOTHING', [req.user.id, project.id, step]);
  else await query('DELETE FROM project_steps WHERE user_id=$1 AND project_id=$2 AND step=$3', [req.user.id, project.id, step]);
  res.json({ ok: true });
});

// ---- serve built client in production ----
const dist = path.join(here, '..', 'client', 'dist');
if (fs.existsSync(dist)) {
  app.use(express.static(dist));
  app.get('*', (req, res) => res.sendFile(path.join(dist, 'index.html')));
}

app.use((err, req, res, next) => { // eslint-disable-line no-unused-vars
  console.error('[api] error', req.method, req.path, err?.message || err);
  if (res.headersSent) return;
  res.status(err?.status || 500).json({ error: err?.status && err.status < 500 ? err.message : 'Something went wrong on our side. Please try again.' });
});

export default app;

if (!process.env.VERCEL && !process.env.NO_LISTEN) { // NO_LISTEN: tests import the app and start it themselves
  await initDb();
  app.listen(PORT, () => console.log(`[api] JobReadyU server on http://localhost:${PORT}`));
}
