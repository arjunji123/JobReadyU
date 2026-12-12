import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../lib/store.jsx';
import Flame from './Flame.jsx';
import { Check, Cup, Mail } from './Icons.jsx';
import ShareStreak from './ShareStreak.jsx';

export function WeekStrip({ week }) {
  return (
    <ol className="wk" aria-label="This week">
      {week.map((d, i) => (
        <li key={d.date} className={d.state} style={{ '--i': i }}>
          <span className="wk-l">{d.state === 'today' ? 'Today' : d.letter}</span>
          <span className="wk-t" aria-label={d.state}>
            {d.state === 'done' && <Check size={17} />}
            {d.state === 'rest' && <Cup size={17} />}
            {d.state === 'today' && <i />}
          </span>
        </li>
      ))}
    </ol>
  );
}

function copy(h) {
  const left = h.goal - h.weekCount;
  if (h.todayDone && h.goalMet) return ['You are on a roll', 'weekly goal done, everything now is bonus'];
  if (h.todayDone) return ['Today is done', `${left} more study ${left === 1 ? 'day' : 'days'} and the weekly goal is yours`];
  if (h.atRisk) return [`Keep your ${h.streak}-day streak alive`, 'one lecture, quiz or project step is enough'];
  if (h.totalDays) return ['A fresh start', 'Day 1 is one lecture away'];
  return ['Start your first streak', 'finish one lecture today'];
}

export default function StreakCard() {
  const { habit: h } = useStore();
  const [share, setShare] = useState(false);
  if (!h) return <section className="card sk sk-load" aria-hidden />;
  const [title, hand] = copy(h);
  const r = 58, c = 2 * Math.PI * r, pct = Math.min(1, h.weekCount / h.goal);
  const state = h.todayDone ? 'lit' : h.streak > 0 ? 'warm' : 'out';
  const rested = h.week.some((d) => d.state === 'rest');

  return (
    <section className={`card sk ${state}`}>
      <div className="sk-badge">
        <svg viewBox="0 0 132 132" aria-hidden="true">
          <circle cx="66" cy="66" r={r} className="sk-track" />
          <circle cx="66" cy="66" r={r} className="sk-arc" strokeDasharray={c} strokeDashoffset={c * (1 - pct)} transform="rotate(-90 66 66)" />
        </svg>
        <div className="sk-in"><Flame size={34} state={state} /><b>{h.streak}</b><span>{h.streak === 1 ? 'day' : 'days'}</span></div>
      </div>

      <div className="sk-main">
        <p className="eyebrow">Study streak</p>
        <h2>{title}</h2>
        <p className="sk-hand">{hand}</p>
        <WeekStrip week={h.week} />
        <div className="sk-meta">
          <span><b>{h.weekCount}/{h.goal}</b> days this week</span>
          <span>Best <b>{h.best}</b></span>
          {h.streak > 0 && <button type="button" className="sk-share" onClick={() => setShare(true)}>Share my streak</button>}
          {h.streak > 0 && <span className={`sk-pass ${h.restReady ? 'ready' : ''}`}><Cup size={14} /> {h.restReady ? 'Rest day pass ready' : rested ? 'Rest day pass used' : 'Rest day pass used this week'}</span>}
        </div>
        <p className="sk-foot">
          A finished lecture, quiz, project step or interview question counts as a study day.{' '}
          <Link to="/app/profile#reminders"><Mail size={13} /> {h.remind ? 'Evening reminder is on' : 'Turn on evening reminders'}</Link>
        </p>
      </div>
      <ShareStreak open={share} onClose={() => setShare(false)} />
    </section>
  );
}
