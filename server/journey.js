// Where a learner stands on the eight-stop journey the landing page tells: learn, keep, practise, build, resume,
// proof, HR round, company questions. Each stop reports what they have and what counts as "been there".
import { Router } from 'express';
import { query } from './db.js';
import { requireAuth } from './auth.js';
import { catalog, lectureKeys } from './content/index.js';

const router = Router();
const n = async (sql, params) => (await query(sql, params))[0]?.n ?? 0;

router.get('/', requireAuth, async (req, res) => {
  const uid = req.user.id;
  const valid = new Set(lectureKeys());
  const [prog, marks, notes, quizzes, steps, resume, checks, certs, hr, iv] = await Promise.all([
    query('SELECT topic_id, lecture_id FROM progress WHERE user_id=$1', [uid]),
    n('SELECT COUNT(*)::int AS n FROM bookmarks WHERE user_id=$1', [uid]),
    n(`SELECT COUNT(*)::int AS n FROM user_notes WHERE user_id=$1 AND body <> ''`, [uid]),
    n('SELECT COUNT(*)::int AS n FROM quiz_attempts WHERE user_id=$1', [uid]),
    n('SELECT COUNT(*)::int AS n FROM project_steps WHERE user_id=$1', [uid]),
    n('SELECT COUNT(*)::int AS n FROM resumes WHERE user_id=$1', [uid]),
    n('SELECT COUNT(*)::int AS n FROM resume_checks WHERE user_id=$1', [uid]),
    n('SELECT COUNT(*)::int AS n FROM certificates WHERE user_id=$1', [uid]),
    n(`SELECT COUNT(*)::int AS n FROM interview_status WHERE user_id=$1 AND qid LIKE 'hr:chapter:%' AND state='nailed'`, [uid]),
    n(`SELECT COUNT(*)::int AS n FROM interview_status WHERE user_id=$1 AND qid NOT LIKE 'hr:chapter:%' AND state IS NOT NULL`, [uid]),
  ]);
  const lectures = prog.filter((r) => valid.has(`${r.topic_id}/${r.lecture_id}`)).length;

  // The role's roadmap, for the "proof" stop: how close the certificate is.
  const field = catalog().fields.find((f) => f.id === req.user.goal);
  const need = new Set((field?.topics || []).flatMap((tid) => (catalog().topics.find((t) => t.id === tid)?.lectures || []).map((l) => `${tid}/${l.id}`)));
  const doneOnPath = prog.filter((r) => need.has(`${r.topic_id}/${r.lecture_id}`)).length;

  const stops = [
    { id: 'learn', have: lectures, need: 3, unit: 'lectures' },
    { id: 'keep', have: marks + notes, need: 1, unit: 'saved' },
    { id: 'practise', have: quizzes, need: 1, unit: 'quizzes' },
    { id: 'build', have: steps, need: 3, unit: 'project steps' },
    { id: 'resume', have: resume + checks ? 1 : 0, need: 1, unit: 'resume' },
    { id: 'proof', have: certs, need: 1, unit: 'certificates', pct: need.size ? Math.round((doneOnPath / need.size) * 100) : 0 },
    { id: 'hr', have: hr, need: 1, unit: 'chapters read' },
    { id: 'company', have: iv, need: 5, unit: 'questions marked' },
  ];
  res.set('Cache-Control', 'private, no-store');
  res.json({ stops });
});

export default router;
