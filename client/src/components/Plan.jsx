import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../lib/api.js';
import { useStore } from '../lib/store.jsx';
import TechIcon from './TechIcon.jsx';
import { Check, Chev, Flame, Play } from './Icons.jsx';

// "Today's plan": a short list that follows the learner. What counts as done comes from the server (what they did today),
// so finishing a lecture or a quiz ticks it without any extra click.

const HEAD = {
  first: ['Your first day', 'Start with one lecture. That alone starts your streak.'],
  comeback: ['Welcome back', 'A light plan to get going again. No catching up needed.'],
  steady: ['Today\'s plan', 'A little of everything. About twenty minutes.'],
  strong: ['Today\'s plan', 'You are on a roll, so today asks for a little more.'],
};

export default function Plan({ cont, pathTopics }) {
  const { user, pulse, iv, loadInterview, topicById } = useStore();
  const [plan, setPlan] = useState(null);
  const [quizTopics, setQuizTopics] = useState(null);
  const tz = useMemo(() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch { return ''; } }, []);
  useEffect(() => { loadInterview(); api.get('/api/practice').then((r) => setQuizTopics(new Set(r.topics.filter((t) => t.quiz > 0).map((t) => t.id)))).catch(() => {}); }, [loadInterview]);
  useEffect(() => { api.get(`/api/plan?tz=${encodeURIComponent(tz)}`).then(setPlan).catch(() => {}); }, [pulse, tz]);
  if (!plan) return null;

  // Where each task leads: the topic the learner is on now, or the first topic on their path that has what the task needs.
  const here = cont?.t?.id;
  const quizTid = [here, ...pathTopics].find((id) => id && quizTopics?.has(id));
  const ivTid = [here, ...pathTopics].find((id) => id && iv?.questions.some((q) => q.topic === id));
  const rows = plan.tasks.map((t) => {
    if (t.id === 'lecture') return { ...t, to: cont ? `/read/${cont.t.id}/${cont.l.id}` : '/app/goals', title: cont ? `Finish a lecture` : 'Choose your career goal', sub: cont ? `${cont.l.title} · ${cont.l.minutes} min` : 'Then we line up your first lecture', icon: cont?.t.icon };
    if (t.id === 'revise') return { ...t, to: '/app/practice/revise', title: `Revise ${t.target} ${t.target === 1 ? 'question' : 'questions'}`, sub: 'The ones you missed, back at the right time', icon: 'brain' };
    if (t.id === 'quiz') return { ...t, to: quizTid ? `/app/practice/${quizTid}` : '/app/practice', title: `Answer ${t.target} quiz questions`, sub: quizTid ? topicById[quizTid]?.title : 'Pick any topic', icon: 'target' };
    return { ...t, to: ivTid ? `/app/interview?topic=${ivTid}` : '/app/interview', title: `Practise ${t.target} interview ${t.target === 1 ? 'question' : 'questions'}`, sub: ivTid ? `${topicById[ivTid]?.title}, as companies ask it` : 'Real questions from companies', icon: 'briefcase' };
  });
  const doneN = rows.filter((r) => r.done >= r.target).length;
  const [title, line] = plan.allDone ? ['Plan complete', 'Everything from here is a bonus.'] : HEAD[plan.mode];
  const next = rows.find((r) => r.done < r.target);

  return (
    <>
      <div className="plan-h">
        <div>
          <span className="tag live">{plan.allDone ? 'Done for today' : 'Today'}</span>
          <h2>{title}</h2>
          <p className="muted">{plan.atRisk && !plan.allDone && !plan.todayDone ? <><Flame size={15} /> Any one task keeps your {plan.streak}-day streak alive.</> : line}</p>
        </div>
        <div className="plan-n" aria-label={`${doneN} of ${rows.length} done`}><b>{doneN}</b><span>/{rows.length}</span></div>
      </div>
      <ul className="plan-list">
        {rows.map((r) => {
          const ok = r.done >= r.target;
          return (
            <li key={r.id}>
              <Link to={r.to} className={`plan-row ${ok ? 'ok' : ''}`}>
                <span className="plan-tick" aria-hidden>{ok && <Check size={13} />}</span>
                <span className="plan-i"><TechIcon name={r.icon || 'code'} size={17} /></span>
                <div><b>{r.title}</b><small>{r.sub}</small></div>
                {r.target > 1 && <em>{r.done}/{r.target}</em>}
                <Chev size={15} />
              </Link>
            </li>
          );
        })}
      </ul>
      {next && <Link to={next.to} className="btn"><Play size={13} /> {next.id === 'lecture' && cont?.resume ? 'Resume lecture' : doneN ? 'Next task' : 'Start the plan'}</Link>}
      {plan.allDone && cont && <Link to={`/read/${cont.t.id}/${cont.l.id}`} className="btn ghost">Read one more lecture</Link>}
    </>
  );
}
