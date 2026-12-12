import { Router } from 'express';
import { query } from './db.js';
import { requireAuth } from './auth.js';
import { interviewIndex, getQuestion, questions } from './content/interview/index.js';

const router = Router();
const STATES = ['nailed', 'revise'];

// Public: counts only, for the landing page.
router.get('/overview', (req, res) => {
  const ix = interviewIndex();
  res.set('Cache-Control', 'public, max-age=300');
  res.json({
    total: ix.questions.length,
    tiers: ix.tiers.map((t) => ({ id: t.id, title: t.title, short: t.short, count: t.count, companies: ix.companies.filter((c) => c.tier === t.id).map((c) => c.name) })),
  });
});

const statusOf = async (uid) => {
  const rows = await query('SELECT qid, state, saved FROM interview_status WHERE user_id=$1', [uid]);
  return Object.fromEntries(rows.filter((r) => questions.has(r.qid)).map((r) => [r.qid, { state: r.state, saved: r.saved }]));
};

router.get('/', requireAuth, async (req, res) => {
  res.set('Cache-Control', 'private, no-store');
  res.json({ ...interviewIndex(), status: await statusOf(req.user.id) });
});

router.get('/q/:id', requireAuth, (req, res) => {
  const q = getQuestion(req.params.id);
  if (!q) return res.status(404).json({ error: 'Question not found' });
  res.set('Cache-Control', 'private, no-store');
  res.json({ short: q.short, answer: q.answer, followups: q.followups || [], complexity: q.complexity || null, tags: q.tags || [], mins: q.mins });
});

router.put('/q/:id', requireAuth, async (req, res) => {
  const q = getQuestion(req.params.id);
  if (!q) return res.status(404).json({ error: 'Question not found' });
  const b = req.body || {};
  const [cur] = await query('SELECT state, saved FROM interview_status WHERE user_id=$1 AND qid=$2', [req.user.id, q.id]);
  const state = b.state === undefined ? cur?.state ?? null : STATES.includes(b.state) ? b.state : null;
  const saved = typeof b.saved === 'boolean' ? b.saved : cur?.saved ?? false;
  await query(
    `INSERT INTO interview_status (user_id,qid,state,saved,updated_at) VALUES ($1,$2,$3,$4,NOW())
     ON CONFLICT (user_id,qid) DO UPDATE SET state=$3, saved=$4, updated_at=NOW()`,
    [req.user.id, q.id, state, saved]);
  if (state && state !== (cur?.state ?? null)) await query('INSERT INTO interview_events (user_id,qid,state) VALUES ($1,$2,$3)', [req.user.id, q.id, state]);
  res.json({ ok: true, state, saved });
});

// A finished mock round: how many were nailed and how long it took. It counts as a study day.
router.post('/mock', requireAuth, async (req, res) => {
  const { total, nailed, answered, secs, label } = req.body || {};
  const int = (n, max) => Number.isInteger(n) && n >= 0 && n <= max;
  if (!int(total, 50) || total < 1 || !int(nailed, total) || !int(answered, total) || !int(secs, 36000)) return res.status(400).json({ error: 'Invalid round' });
  await query('INSERT INTO mock_rounds (user_id,total,nailed,answered,secs,label) VALUES ($1,$2,$3,$4,$5,$6)', [req.user.id, total, nailed, answered, secs, String(label || '').slice(0, 80) || null]);
  res.json({ ok: true });
});

router.get('/mock', requireAuth, async (req, res) => {
  const rows = await query('SELECT total, nailed, answered, secs, label, created_at FROM mock_rounds WHERE user_id=$1 ORDER BY created_at DESC LIMIT 8', [req.user.id]);
  res.set('Cache-Control', 'private, no-store');
  res.json({ rounds: rows.map((r) => ({ total: r.total, nailed: r.nailed, answered: r.answered, secs: r.secs, label: r.label, at: r.created_at })) });
});

export default router;
