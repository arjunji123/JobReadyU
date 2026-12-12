// Spaced revision. A quiz question answered wrongly comes back after 1, 3 and 7 days. Each time it is answered right it
// moves one step along; answered wrong, it starts again from 1 day. After the 7 day step, one more right answer retires it.
import { Router } from 'express';
import { query } from './db.js';
import { requireAuth } from './auth.js';
import { quizById } from './practice.js';

const router = Router();
export const STEPS = [1, 3, 7]; // days until the next review, by box
const HOUR = 36e5;
// Due a few hours early, so a review does not slip a whole day because you studied at 11 pm yesterday.
const dueIn = (box) => new Date(Date.now() + STEPS[box] * 24 * HOUR - 4 * HOUR);

/** Called when a quiz is saved: wrong answers go onto the list, right answers that were due move along. */
export async function recordQuiz(uid, topic, wrong = [], right = []) {
  const ok = (id) => typeof id === 'string' && quizById.get(id)?.topic === topic;
  for (const id of new Set(wrong.filter(ok))) {
    await query(
      `INSERT INTO revision_items (user_id,qid,topic_id,box,due_at) VALUES ($1,$2,$3,0,$4)
       ON CONFLICT (user_id,qid) DO UPDATE SET box=0, due_at=$4, misses=revision_items.misses+1, updated_at=NOW()`,
      [uid, id, topic, dueIn(0)]);
  }
  for (const id of new Set(right.filter(ok))) await advance(uid, id, true, false);
}

async function advance(uid, id, correct, force) {
  const [it] = await query('SELECT box, due_at FROM revision_items WHERE user_id=$1 AND qid=$2', [uid, id]);
  if (!it || it.due_at === null) return null; // not on the list, or already retired
  if (!force && new Date(it.due_at) > new Date()) return null; // not due yet: a lucky guess early does not count
  const box = correct ? it.box + 1 : 0;
  const due = box >= STEPS.length ? null : dueIn(box);
  await query('UPDATE revision_items SET box=$3, due_at=$4, updated_at=NOW() WHERE user_id=$1 AND qid=$2', [uid, id, box, due]);
  return { box, due, retired: box >= STEPS.length };
}

export async function dueCount(uid) {
  const [r] = await query('SELECT COUNT(*)::int AS n FROM revision_items WHERE user_id=$1 AND due_at IS NOT NULL AND due_at <= NOW()', [uid]);
  return r.n;
}

const card = (id, box) => { const q = quizById.get(id); return q && { id, topic: q.topic, lecture: q.lecture, lectureTitle: q.lectureTitle, q: q.q, options: q.options, answer: q.answer, why: q.why, box }; };

router.get('/', requireAuth, async (req, res) => {
  const rows = await query('SELECT qid, box, due_at, topic_id FROM revision_items WHERE user_id=$1', [req.user.id]);
  const now = Date.now();
  const live = rows.filter((r) => r.due_at !== null && quizById.has(r.qid));
  const due = live.filter((r) => new Date(r.due_at) <= now).sort((a, b) => new Date(a.due_at) - new Date(b.due_at));
  const later = live.filter((r) => new Date(r.due_at) > now).sort((a, b) => new Date(a.due_at) - new Date(b.due_at));
  const byTopic = {};
  for (const r of live) byTopic[r.topic_id] = (byTopic[r.topic_id] || 0) + 1;
  res.set('Cache-Control', 'private, no-store');
  res.json({
    dueCount: due.length,
    due: due.slice(0, 10).map((r) => card(r.qid, r.box)),
    waiting: later.length, next: later[0] ? later[0].due_at : null,
    active: live.length, mastered: rows.filter((r) => r.due_at === null).length, byTopic,
  });
});

router.post('/answer', requireAuth, async (req, res) => {
  const { id, correct } = req.body || {};
  if (typeof id !== 'string' || typeof correct !== 'boolean') return res.status(400).json({ error: 'Invalid answer' });
  const moved = await advance(req.user.id, id, correct, true);
  if (!moved) return res.status(404).json({ error: 'That question is not on your list.' });
  await query('INSERT INTO revision_events (user_id,qid,correct) VALUES ($1,$2,$3)', [req.user.id, id, correct]);
  res.json({ ok: true, ...moved, dueCount: await dueCount(req.user.id) });
});

export default router;
