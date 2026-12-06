import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { initDb, query } from './db.js';
import { authRouter, requireAuth, publicUser } from './auth.js';
import { catalog, getLecture, lectureKeys } from './content/index.js';

const app = express();
const here = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 4000;

app.set('trust proxy', 1);
app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173', credentials: true }));
app.use(express.json({ limit: '200kb' }));
app.use(cookieParser());

let ready;
app.use((req, res, next) => { ready ||= initDb(); ready.then(() => next(), (e) => { ready = null; console.error('[db init]', e.message); res.status(500).json({ error: 'Database unavailable' }); }); });

app.use('/api/auth', authRouter);

// ---- profile ----
app.get('/api/me', requireAuth, (req, res) => res.json({ user: publicUser(req.user) }));

const STATUSES = ['student', 'fresher', 'professional', 'switcher'];
app.put('/api/me', requireAuth, async (req, res) => {
  const { name, status, city, goal } = req.body;
  const u = req.user;
  const next = {
    name: name !== undefined ? String(name).trim().slice(0, 60) : u.name,
    status: status !== undefined ? (STATUSES.includes(status) ? status : u.status) : u.status,
    city: city !== undefined ? String(city).trim().slice(0, 80) : u.city,
    goal: goal !== undefined ? String(goal).slice(0, 40) : u.goal,
  };
  const onboarded = !!(next.name && next.status && next.city);
  const [row] = await query(
    'UPDATE users SET name=$1,status=$2,city=$3,goal=$4,onboarded=$5 WHERE id=$6 RETURNING *',
    [next.name, next.status, next.city, next.goal, onboarded, u.id]
  );
  res.json({ user: publicUser(row) });
});

// ---- content ----
app.get('/api/catalog', (req, res) => res.json(catalog()));

app.get('/api/topics/:tid/lectures/:lid', requireAuth, async (req, res) => {
  const data = getLecture(req.params.tid, req.params.lid);
  if (!data) return res.status(404).json({ error: 'Not found' });
  await query('UPDATE users SET last_topic=$1,last_lecture=$2 WHERE id=$3', [req.params.tid, req.params.lid, req.user.id]);
  res.set('Cache-Control', 'private, no-store');
  res.json(data);
});

// ---- daily thought: changes at the user's local midnight (the client sends its calendar date) ----
app.get('/api/thought', requireAuth, async (req, res) => {
  const date = /^\d{4}-\d{2}-\d{2}$/.test(req.query.date) ? req.query.date : new Date().toISOString().slice(0, 10);
  const day = Math.floor(Date.parse(`${date}T00:00:00Z`) / 864e5) || 0;
  const [{ n }] = await query('SELECT COUNT(*)::int AS n FROM daily_thoughts');
  const [row] = await query('SELECT body FROM daily_thoughts WHERE day_no=$1', [(((day % n) + n) % n) + 1]);
  res.json({ date, thought: row?.body || null });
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
  // streak: consecutive days with completion (UTC-day based, ends today or yesterday)
  const days = new Set(done.map((r) => new Date(r.completed_at).toISOString().slice(0, 10)));
  let streak = 0; const d = new Date();
  if (!days.has(d.toISOString().slice(0, 10))) d.setUTCDate(d.getUTCDate() - 1);
  while (days.has(d.toISOString().slice(0, 10))) { streak++; d.setUTCDate(d.getUTCDate() - 1); }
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

// ---- serve built client in production ----
const dist = path.join(here, '..', 'client', 'dist');
if (fs.existsSync(dist)) {
  app.use(express.static(dist));
  app.get('*', (req, res) => res.sendFile(path.join(dist, 'index.html')));
}

export default app;

if (!process.env.VERCEL) {
  await initDb();
  app.listen(PORT, () => console.log(`[api] JobReadyU server on http://localhost:${PORT}`));
}
