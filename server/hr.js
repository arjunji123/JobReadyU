// The HR round and referral guide: chapters, copy-ready templates and the HR questions from the company interview bank.
import { Router } from 'express';
import { query } from './db.js';
import { requireAuth } from './auth.js';
import { hrChapters, hrTemplates, getChapter, chapterMeta, GROUPS } from './content/hr/index.js';
import { THEMES, themeOf } from './content/hr/themes.js';
import { questions } from './content/interview/index.js';

const router = Router();
const key = (cid) => `hr:chapter:${cid}`;

const hrQuestions = () => [...questions.values()].filter((q) => q.topic === 'behavioural').map((q) => ({ id: q.id, q: q.q, theme: themeOf(q), level: q.level, mins: q.mins || 4, round: q.round }));

// Public: counts only, for the landing page.
router.get('/overview', (req, res) => {
  res.set('Cache-Control', 'public, max-age=300');
  res.json({ chapters: hrChapters.length, templates: hrTemplates.length, questions: hrQuestions().length, themes: THEMES.map((t) => ({ id: t.id, label: t.label })) });
});

router.get('/', requireAuth, async (req, res) => {
  const qs = hrQuestions();
  const rows = await query(`SELECT qid FROM interview_status WHERE user_id=$1 AND qid LIKE 'hr:chapter:%' AND state='nailed'`, [req.user.id]);
  res.set('Cache-Control', 'private, no-store');
  res.json({
    chapters: hrChapters.map(chapterMeta),
    read: rows.map((r) => r.qid.slice('hr:chapter:'.length)),
    groups: GROUPS,
    templates: hrTemplates.map(({ id, group, title, when, subject, body, tips }) => ({ id, group, title, when, subject: subject || null, body, tips: tips || [] })),
    themes: THEMES.map(({ id, label, hint }) => ({ id, label, hint, count: qs.filter((q) => q.theme === id).length })),
    questions: qs,
  });
});

router.get('/chapter/:id', requireAuth, (req, res) => {
  const c = getChapter(req.params.id);
  if (!c) return res.status(404).json({ error: 'Chapter not found' });
  const i = hrChapters.indexOf(c);
  const link = (x) => x && { id: x.id, title: x.title };
  res.set('Cache-Control', 'private, no-store');
  res.json({ ...chapterMeta(c), n: i + 1, total: hrChapters.length, blocks: c.blocks, prev: link(hrChapters[i - 1]), next: link(hrChapters[i + 1]) });
});

// Mark a chapter read or unread. Reading counts as a study day, like finishing a lecture.
router.put('/chapter/:id', requireAuth, async (req, res) => {
  const c = getChapter(req.params.id);
  if (!c) return res.status(404).json({ error: 'Chapter not found' });
  const read = !!req.body?.read;
  const [cur] = await query('SELECT state FROM interview_status WHERE user_id=$1 AND qid=$2', [req.user.id, key(c.id)]);
  await query(
    `INSERT INTO interview_status (user_id,qid,state,saved,updated_at) VALUES ($1,$2,$3,FALSE,NOW())
     ON CONFLICT (user_id,qid) DO UPDATE SET state=$3, updated_at=NOW()`,
    [req.user.id, key(c.id), read ? 'nailed' : null]);
  if (read && cur?.state !== 'nailed') await query('INSERT INTO interview_events (user_id,qid,state) VALUES ($1,$2,$3)', [req.user.id, key(c.id), 'nailed']);
  res.json({ ok: true, read });
});

export default router;
