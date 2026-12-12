// "Today's plan": a short list that adapts to the learner. Someone coming back after a break gets a light plan,
// someone on a long streak gets a little more. What counts as done is read from what they actually did today.
import { Router } from 'express';
import { query } from './db.js';
import { requireAuth } from './auth.js';
import { habitFor, localDay, tzOf, validTz } from './streak.js';
import { dueCount } from './revision.js';

const router = Router();

router.get('/', requireAuth, async (req, res) => {
  const u = req.user;
  if (validTz(req.query.tz) && req.query.tz !== u.tz) { await query('UPDATE users SET tz=$1 WHERE id=$2', [req.query.tz, u.id]); u.tz = req.query.tz; }
  const tz = tzOf(u.tz), now = new Date();
  const today = localDay(now, tz);
  const since = new Date(now.getTime() - 40 * 36e5); // far enough back to cover any time zone's "today"
  const mine = (sql) => query(sql, [u.id, since]);
  const [lec, quiz, iv, rev, mock, habit, due] = await Promise.all([
    mine('SELECT completed_at AS t FROM progress WHERE user_id=$1 AND completed_at > $2'),
    mine('SELECT created_at AS t, total AS n FROM quiz_attempts WHERE user_id=$1 AND created_at > $2'),
    mine('SELECT created_at AS t FROM interview_events WHERE user_id=$1 AND created_at > $2'),
    mine('SELECT created_at AS t FROM revision_events WHERE user_id=$1 AND created_at > $2'),
    mine('SELECT created_at AS t, total AS n FROM mock_rounds WHERE user_id=$1 AND created_at > $2'),
    habitFor(u, now),
    dueCount(u.id),
  ]);
  const isToday = (r) => localDay(new Date(r.t), tz) === today;
  const count = (rows) => rows.filter(isToday).length;
  const sum = (rows) => rows.filter(isToday).reduce((n, r) => n + r.n, 0);

  // How much to ask for.
  const mode = !habit.totalDays ? 'first' : habit.daysSince >= 3 ? 'comeback' : habit.streak >= 7 ? 'strong' : 'steady';
  const size = { first: { quiz: 0, iv: 0 }, comeback: { quiz: 3, iv: 0 }, steady: { quiz: 5, iv: 1 }, strong: { quiz: 10, iv: 2 } }[mode];

  const tasks = [{ id: 'lecture', target: 1, done: count(lec) }];
  const revToday = count(rev);
  if (due > 0 || revToday > 0) { const target = Math.min(revToday + due, 10); tasks.push({ id: 'revise', target, done: Math.min(revToday, target) }); }
  if (size.quiz) tasks.push({ id: 'quiz', target: size.quiz, done: Math.min(sum(quiz), size.quiz) });
  if (size.iv) tasks.push({ id: 'interview', target: size.iv, done: Math.min(Math.max(count(iv), count(mock)), size.iv) });
  for (const t of tasks) t.done = Math.min(t.done, t.target);

  res.set('Cache-Control', 'private, no-store');
  res.json({
    mode, today, tasks, due,
    allDone: tasks.every((t) => t.done >= t.target),
    streak: habit.streak, atRisk: habit.atRisk, todayDone: habit.todayDone, daysSince: habit.daysSince,
  });
});

export default router;
