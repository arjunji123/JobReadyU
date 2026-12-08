// Read-only views of everything in the database, for the people listed in ADMIN_EMAILS.
import { Router } from 'express';
import { query } from './db.js';
import { requireAuth, isAdmin } from './auth.js';
import { catalog } from './content/index.js';
import projects from './content/projects.js';

const TZ = 'Asia/Kolkata';
const DAYS = 30;

const router = Router();

// Anyone who is not an admin is told there is nothing here.
router.use(requireAuth, (req, res, next) => {
  if (!isAdmin(req.user.email)) return res.status(404).json({ error: 'Not found' });
  res.set('Cache-Control', 'private, no-store');
  next();
});

// Express 4 does not catch rejected promises by itself.
const get = (path, handler) => router.get(path, (req, res, next) => handler(req, res).catch(next));

// ---- names for the ids stored in the database ----
let names;
function lookup() {
  if (names) return names;
  const c = catalog();
  const topics = new Map(c.topics.map((t) => [t.id, t]));
  const lectures = new Map(c.topics.flatMap((t) => (t.lectures || []).map((l) => [`${t.id}/${l.id}`, l.title])));
  const roles = new Map(c.fields.map((f) => [f.id, f.title]));
  const projectById = new Map(projects.map((p) => [p.id, p]));
  names = {
    topic: (id) => topics.get(id)?.title || id,
    lecture: (t, l) => lectures.get(`${t}/${l}`) || l,
    role: (id) => (id ? roles.get(id) || id : null),
    project: (id) => projectById.get(id)?.title || id,
    steps: (id) => projectById.get(id)?.steps.length || 0,
    stepTitle: (id, n) => projectById.get(id)?.steps[n]?.title || `Step ${n + 1}`,
  };
  return names;
}

const dayInZone = (date) => new Intl.DateTimeFormat('en-CA', { timeZone: TZ }).format(date);

// One entry for each of the last DAYS days, including the days with nothing.
async function perDay(table, column) {
  const rows = await query(
    `SELECT to_char(${column} AT TIME ZONE '${TZ}', 'YYYY-MM-DD') AS d, COUNT(*)::int AS n
     FROM ${table} WHERE ${column} > NOW() - INTERVAL '${DAYS + 1} days' GROUP BY 1`
  );
  const byDay = new Map(rows.map((r) => [r.d, r.n]));
  return Array.from({ length: DAYS }, (_, i) => {
    const d = dayInZone(new Date(Date.now() - (DAYS - 1 - i) * 864e5));
    return { day: d, n: byDay.get(d) || 0 };
  });
}

const LAST_ACTIVE = 'GREATEST(u.last_seen, u.last_login, u.created_at)';

get('/overview', async (req, res) => {
  const n = lookup();
  const [[totals], signups, completions, status, goals, cities, topics, lectures, quizzes, starts] = await Promise.all([
    query(`SELECT
      (SELECT COUNT(*) FROM users)::int AS users,
      (SELECT COUNT(*) FROM users WHERE onboarded)::int AS onboarded,
      (SELECT COUNT(*) FROM users WHERE created_at > NOW() - INTERVAL '7 days')::int AS "newWeek",
      (SELECT COUNT(*) FROM users u WHERE ${LAST_ACTIVE} > NOW() - INTERVAL '1 day')::int AS "activeDay",
      (SELECT COUNT(*) FROM users u WHERE ${LAST_ACTIVE} > NOW() - INTERVAL '7 days')::int AS "activeWeek",
      (SELECT COUNT(*) FROM progress)::int AS completions,
      (SELECT COUNT(*) FROM bookmarks)::int AS bookmarks,
      (SELECT COUNT(*) FROM user_notes WHERE body <> '')::int AS notes,
      (SELECT COUNT(*) FROM quiz_attempts)::int AS quizzes,
      (SELECT COALESCE(ROUND(AVG(score * 100.0 / NULLIF(total, 0))), 0) FROM quiz_attempts)::int AS "quizAverage",
      (SELECT COUNT(*) FROM project_steps)::int AS "projectSteps",
      (SELECT COUNT(*) FROM feedback)::int AS feedback`),
    perDay('users', 'created_at'),
    perDay('progress', 'completed_at'),
    query(`SELECT status AS id, COUNT(*)::int AS n FROM users GROUP BY 1 ORDER BY 2 DESC`),
    query(`SELECT NULLIF(goal, '') AS id, COUNT(*)::int AS n FROM users GROUP BY 1 ORDER BY 2 DESC`),
    query(`SELECT INITCAP(LOWER(TRIM(city))) AS id, COUNT(*)::int AS n FROM users WHERE TRIM(COALESCE(city, '')) <> '' GROUP BY 1 ORDER BY 2 DESC, 1 LIMIT 10`),
    query(`SELECT topic_id, COUNT(*)::int AS n, COUNT(DISTINCT user_id)::int AS learners FROM progress GROUP BY 1 ORDER BY 2 DESC LIMIT 10`),
    query(`SELECT topic_id, lecture_id, COUNT(*)::int AS n FROM progress GROUP BY 1, 2 ORDER BY 3 DESC LIMIT 10`),
    query(`SELECT topic_id, COUNT(*)::int AS attempts, COUNT(DISTINCT user_id)::int AS learners, ROUND(AVG(score * 100.0 / NULLIF(total, 0)))::int AS average FROM quiz_attempts GROUP BY 1 ORDER BY 2 DESC`),
    query(`SELECT project_id, user_id, COUNT(*)::int AS done FROM project_steps GROUP BY 1, 2`),
  ]);

  const byProject = {};
  for (const s of starts) {
    const p = (byProject[s.project_id] ||= { id: s.project_id, title: n.project(s.project_id), started: 0, finished: 0 });
    p.started++;
    if (n.steps(s.project_id) && s.done >= n.steps(s.project_id)) p.finished++;
  }

  res.json({
    totals,
    signups,
    completions,
    status: status.map((r) => ({ label: r.id || 'Not chosen', n: r.n })),
    goals: goals.map((r) => ({ label: n.role(r.id) || 'Not chosen', n: r.n })),
    cities: cities.map((r) => ({ label: r.id, n: r.n })),
    topics: topics.map((r) => ({ label: n.topic(r.topic_id), n: r.n, learners: r.learners })),
    lectures: lectures.map((r) => ({ label: n.lecture(r.topic_id, r.lecture_id), topic: n.topic(r.topic_id), n: r.n })),
    quizzes: quizzes.map((r) => ({ topic: n.topic(r.topic_id), attempts: r.attempts, learners: r.learners, average: r.average })),
    projects: Object.values(byProject).sort((a, b) => b.started - a.started),
  });
});

get('/users', async (req, res) => {
  const n = lookup();
  const rows = await query(`
    SELECT u.*, ${LAST_ACTIVE} AS last_active,
      COALESCE(p.n, 0) AS lectures_done, COALESCE(b.n, 0) AS bookmarks_n, COALESCE(un.n, 0) AS notes_n,
      COALESCE(q.n, 0) AS quizzes_n, q.average AS quiz_average, COALESCE(ps.n, 0) AS steps_n, COALESCE(f.n, 0) AS feedback_n
    FROM users u
    LEFT JOIN (SELECT user_id, COUNT(*)::int AS n FROM progress GROUP BY 1) p ON p.user_id = u.id
    LEFT JOIN (SELECT user_id, COUNT(*)::int AS n FROM bookmarks GROUP BY 1) b ON b.user_id = u.id
    LEFT JOIN (SELECT user_id, COUNT(*)::int AS n FROM user_notes WHERE body <> '' GROUP BY 1) un ON un.user_id = u.id
    LEFT JOIN (SELECT user_id, COUNT(*)::int AS n, ROUND(AVG(score * 100.0 / NULLIF(total, 0)))::int AS average FROM quiz_attempts GROUP BY 1) q ON q.user_id = u.id
    LEFT JOIN (SELECT user_id, COUNT(*)::int AS n FROM project_steps GROUP BY 1) ps ON ps.user_id = u.id
    LEFT JOIN (SELECT user_id, COUNT(*)::int AS n FROM feedback WHERE user_id IS NOT NULL GROUP BY 1) f ON f.user_id = u.id
    ORDER BY u.created_at DESC LIMIT 5000`);
  res.json({ users: rows.map((u) => profile(u, n)) });
});

function profile(u, n) {
  return {
    id: u.id, email: u.email, name: u.name, status: u.status, city: u.city, goal: n.role(u.goal),
    onboarded: u.onboarded, phone: u.phone || '', linkedin: u.linkedin || '', details: u.details || {},
    createdAt: u.created_at, lastLogin: u.last_login, lastActive: u.last_active,
    lectures: u.lectures_done, bookmarks: u.bookmarks_n, notes: u.notes_n, quizzes: u.quizzes_n,
    quizAverage: u.quiz_average ?? null, projectSteps: u.steps_n, feedback: u.feedback_n,
  };
}

get('/users/:id', async (req, res) => {
  const n = lookup();
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1 || id > 2147483647) return res.status(404).json({ error: 'User not found' });
  const [u] = await query(`SELECT u.*, ${LAST_ACTIVE} AS last_active FROM users u WHERE u.id = $1`, [id]);
  if (!u) return res.status(404).json({ error: 'User not found' });
  const [done, marks, notes, quizzes, steps, feedback] = await Promise.all([
    query('SELECT topic_id, lecture_id, completed_at FROM progress WHERE user_id = $1 ORDER BY completed_at DESC', [id]),
    query('SELECT topic_id, lecture_id, created_at FROM bookmarks WHERE user_id = $1 ORDER BY created_at DESC', [id]),
    query(`SELECT topic_id, lecture_id, body, updated_at FROM user_notes WHERE user_id = $1 AND body <> '' ORDER BY updated_at DESC`, [id]),
    query('SELECT topic_id, score, total, weak, created_at FROM quiz_attempts WHERE user_id = $1 ORDER BY created_at DESC', [id]),
    query('SELECT project_id, step, completed_at FROM project_steps WHERE user_id = $1 ORDER BY completed_at DESC', [id]),
    query('SELECT id, kind, message, created_at FROM feedback WHERE user_id = $1 ORDER BY created_at DESC', [id]),
  ]);

  const byTopic = {};
  for (const r of done) {
    const t = (byTopic[r.topic_id] ||= { title: n.topic(r.topic_id), lectures: [] });
    t.lectures.push({ title: n.lecture(r.topic_id, r.lecture_id), at: r.completed_at });
  }
  const byProject = {};
  for (const r of steps) {
    const p = (byProject[r.project_id] ||= { title: n.project(r.project_id), total: n.steps(r.project_id), steps: [] });
    p.steps.push({ title: n.stepTitle(r.project_id, r.step), step: r.step, at: r.completed_at });
  }
  for (const p of Object.values(byProject)) p.steps.sort((a, b) => a.step - b.step);

  const where = (r) => ({ topic: n.topic(r.topic_id), lecture: n.lecture(r.topic_id, r.lecture_id) });
  res.json({
    user: {
      ...profile({ ...u, lectures_done: done.length, bookmarks_n: marks.length, notes_n: notes.length, quizzes_n: quizzes.length, steps_n: steps.length, feedback_n: feedback.length }, n),
      quizAverage: quizzes.length ? Math.round(quizzes.reduce((a, q) => a + (q.score * 100) / (q.total || 1), 0) / quizzes.length) : null,
      skipped: (u.skipped || []).map(n.topic),
      lastLecture: u.last_topic ? { topic: n.topic(u.last_topic), lecture: n.lecture(u.last_topic, u.last_lecture) } : null,
    },
    progress: Object.values(byTopic),
    bookmarks: marks.map((r) => ({ ...where(r), at: r.created_at })),
    notes: notes.map((r) => ({ ...where(r), body: r.body, at: r.updated_at })),
    quizzes: quizzes.map((r) => ({ topic: n.topic(r.topic_id), score: r.score, total: r.total, weak: (r.weak || []).map((l) => n.lecture(r.topic_id, l)), at: r.created_at })),
    projects: Object.values(byProject),
    feedback: feedback.map((r) => ({ id: r.id, kind: r.kind, message: r.message, at: r.created_at })),
  });
});

get('/feedback', async (req, res) => {
  const rows = await query(`
    SELECT f.id, f.kind, f.message, f.created_at, f.user_id, u.name, u.email
    FROM feedback f LEFT JOIN users u ON u.id = f.user_id ORDER BY f.created_at DESC LIMIT 2000`);
  res.json({ feedback: rows.map((r) => ({ id: r.id, kind: r.kind, message: r.message, at: r.created_at, userId: r.user_id, name: r.name, email: r.email })) });
});

get('/activity', async (req, res) => {
  const n = lookup();
  const rows = await query(`
    SELECT x.type, x.user_id, x.a, x.b, x.num, x.of, x.at, u.name, u.email FROM (
      (SELECT 'signup' AS type, id AS user_id, NULL::text AS a, NULL::text AS b, NULL::int AS num, NULL::int AS of, created_at AS at FROM users ORDER BY created_at DESC LIMIT 100)
      UNION ALL (SELECT 'lecture', user_id, topic_id, lecture_id, NULL, NULL, completed_at FROM progress ORDER BY completed_at DESC LIMIT 100)
      UNION ALL (SELECT 'quiz', user_id, topic_id, NULL, score, total, created_at FROM quiz_attempts ORDER BY created_at DESC LIMIT 100)
      UNION ALL (SELECT 'step', user_id, project_id, NULL, step, NULL, completed_at FROM project_steps ORDER BY completed_at DESC LIMIT 100)
      UNION ALL (SELECT 'feedback', user_id, kind, NULL, NULL, NULL, created_at FROM feedback ORDER BY created_at DESC LIMIT 100)
    ) x LEFT JOIN users u ON u.id = x.user_id ORDER BY x.at DESC LIMIT 150`);
  const text = {
    signup: () => 'Joined JobReadyU',
    lecture: (r) => `Completed "${n.lecture(r.a, r.b)}" in ${n.topic(r.a)}`,
    quiz: (r) => `Scored ${r.num}/${r.of} in the ${n.topic(r.a)} quiz`,
    step: (r) => `Finished "${n.stepTitle(r.a, r.num)}" in ${n.project(r.a)}`,
    feedback: (r) => `Sent feedback (${r.a})`,
  };
  res.json({ activity: rows.map((r) => ({ type: r.type, text: text[r.type](r), at: r.at, userId: r.user_id, name: r.name, email: r.email })) });
});

// Everything not covered above: waiting sign-ins, daily content and the size of each table.
get('/database', async (req, res) => {
  const TABLES = ['users', 'otps', 'progress', 'bookmarks', 'user_notes', 'quiz_attempts', 'project_steps', 'feedback', 'daily_thoughts', 'daily_tips'];
  const [counts, pending, thoughts, tips] = await Promise.all([
    Promise.all(TABLES.map(async (t) => ({ table: t, rows: (await query(`SELECT COUNT(*)::int AS n FROM ${t}`))[0].n }))),
    // The code itself is stored only as a hash and is never sent out.
    query(`SELECT o.email, o.attempts, o.last_sent, o.expires_at, o.expires_at < NOW() AS expired, u.id AS user_id
           FROM otps o LEFT JOIN users u ON u.email = o.email ORDER BY o.last_sent DESC LIMIT 500`),
    query('SELECT day_no, body FROM daily_thoughts ORDER BY day_no'),
    query('SELECT day_no, title, body FROM daily_tips ORDER BY day_no'),
  ]);
  res.json({
    tables: counts,
    pending: pending.map((r) => ({ email: r.email, attempts: r.attempts, lastSent: r.last_sent, expiresAt: r.expires_at, expired: r.expired, userId: r.user_id })),
    thoughts: thoughts.map((r) => ({ day: r.day_no, body: r.body })),
    tips: tips.map((r) => ({ day: r.day_no, title: r.title, body: r.body })),
  });
});

router.use((req, res) => res.status(404).json({ error: 'Not found' }));
router.use((err, req, res, next) => {
  console.error('[admin]', err.message);
  res.status(500).json({ error: 'Could not load this. Please try again.' });
});

export default router;
