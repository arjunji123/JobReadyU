import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../lib/api.js';
import { useStore } from '../lib/store.jsx';
import { inline } from '../lib/inline.jsx';
import { Sheet } from './AppShell.jsx';
import { Loading } from './Practice.jsx';
import TechIcon from '../components/TechIcon.jsx';
import { Back, Check, Chev } from '../components/Icons.jsx';

// Spaced revision: the quiz questions you missed, brought back after 1, 3 and 7 days.
const STEP_L = ['1 day', '3 days', '7 days'];

export function ReviseSheet() {
  const { topicById, loadHabit } = useStore();
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [run, setRun] = useState(null); // { list, at, pick, right, again, saveError }
  const load = () => api.get('/api/revision').then(setData).catch((e) => setError(e.message));
  useEffect(() => { load(); }, []);

  if (!data) return <Sheet title="Revision"><Loading error={error} /></Sheet>;
  const back = <Link to="/app/practice" className="back"><Back size={16} /> All practice</Link>;

  const start = () => setRun({ list: data.due, at: 0, pick: null, right: 0, missed: [], saveError: false, finished: false });
  const days = data.next ? Math.max(1, Math.ceil((new Date(data.next) - Date.now()) / 864e5)) : 0;

  if (!run) {
    return (
      <Sheet title="Revision" sub="Questions you missed come back after 1, 3 and 7 days. That is when you are about to forget them.">
        {back}
        <div className="rv-stats">
          <div><b>{data.dueCount}</b><span>ready now</span></div>
          <div><b>{data.waiting}</b><span>coming later</span></div>
          <div><b>{data.mastered}</b><span>mastered</span></div>
        </div>
        {data.dueCount > 0 ? (
          <div className="pr-start">
            <h3>{Math.min(data.dueCount, 10)} {Math.min(data.dueCount, 10) === 1 ? 'question' : 'questions'} for today</h3>
            <p className="muted">Answer from memory. Get it right and it moves to the next step. Miss it and it starts again from tomorrow.</p>
            <div className="pr-sizes"><button className="btn" onClick={start}>Start revising</button></div>
            {data.dueCount > 10 && <p className="muted">{data.dueCount - 10} more will be ready after this set.</p>}
          </div>
        ) : (
          <div className="rv-empty">
            <span><Check size={22} /></span>
            <h3>{data.active || data.mastered ? 'You are all caught up' : 'Your revision list is empty'}</h3>
            <p className="muted">{data.waiting ? `The next question comes back in ${days} ${days === 1 ? 'day' : 'days'}.` : 'When you miss a quiz question, it lands here and returns at the right time.'}</p>
            <Link to="/app/practice" className="btn">Take a quiz</Link>
          </div>
        )}
        <ol className="rv-ladder" aria-label="How revision works">
          {STEP_L.map((l, i) => <li key={l}><i>{i + 1}</i><b>After {l}</b><small>{i === 2 ? 'one more right answer retires it' : 'right answer moves it on'}</small></li>)}
        </ol>
      </Sheet>
    );
  }

  const total = run.list.length;
  if (run.finished) {
    return (
      <Sheet title="Revision" sub="Done for today.">
        <div className="pr-result" role="status">
          <div className="pr-score"><b>{run.right}/{total}</b><small>remembered</small></div>
          <h3>{run.right === total ? 'Everything stuck' : run.right >= total / 2 ? 'Getting there' : 'That is what revision is for'}</h3>
          <p className="muted">{run.missed.length ? 'The ones you missed will be back tomorrow.' : 'Each right answer moved its question one step closer to mastered.'}</p>
          {run.missed.length > 0 && run.missed.map((q) => <Link key={q.id} to={`/read/${q.topic}/${q.lecture}`} className="row-l"><TechIcon name={topicById[q.topic]?.icon} size={18} /><div><b>{q.lectureTitle}</b><small>Read it again</small></div><Chev size={15} /></Link>)}
          {run.saveError && <p className="err" role="alert">Some answers could not be saved. Check your connection.</p>}
          <div className="pr-sizes">
            <button className="btn" onClick={() => { setRun(null); setData(null); load(); }}>Back to revision</button>
            <Link className="btn ghost" to="/app">Home</Link>
          </div>
        </div>
      </Sheet>
    );
  }

  const q = run.list[run.at];
  const answered = run.pick !== null;
  const choose = (i) => {
    if (answered) return;
    const ok = i === q.answer;
    setRun((r) => ({ ...r, pick: i, right: r.right + (ok ? 1 : 0), missed: ok ? r.missed : [...r.missed, q] }));
    api.post('/api/revision/answer', { id: q.id, correct: ok }).then(() => loadHabit(true)).catch(() => setRun((r) => r && { ...r, saveError: true }));
  };
  const next = () => setRun(run.at + 1 < total ? { ...run, at: run.at + 1, pick: null } : { ...run, finished: true });

  return (
    <Sheet title="Revision">
      <div className="pr-prog"><span>Question {run.at + 1} of {total}</span><div className="bar"><i style={{ width: `${((run.at + (answered ? 1 : 0)) / total) * 100}%` }} /></div></div>
      <div className="quiz" key={q.id}>
        <p className="rv-from"><TechIcon name={topicById[q.topic]?.icon} size={14} /> {topicById[q.topic]?.title} · back after {STEP_L[q.box] || '1 day'}</p>
        <p className="quiz-q">{inline(q.q)}</p>
        <div className="quiz-opts">
          {q.options.map((o, i) => (
            <button key={i} disabled={answered} className={!answered ? '' : i === q.answer ? 'right' : i === run.pick ? 'wrong' : 'dim'} onClick={() => choose(i)}>
              <span className="qo-k">{String.fromCharCode(65 + i)}</span><span>{inline(o)}</span>
            </button>
          ))}
        </div>
        {answered && <div className={`quiz-why ${run.pick === q.answer ? 'ok' : 'no'}`} role="status"><b>{run.pick === q.answer ? 'Correct.' : 'Not quite.'}</b> {inline(q.why)}</div>}
      </div>
      <div className="pr-next">
        <Link to={`/read/${q.topic}/${q.lecture}`} className="finish-alt">From: {q.lectureTitle}</Link>
        <button className="btn" disabled={!answered} onClick={next}>{run.at + 1 < total ? 'Next question' : 'Finish'}</button>
      </div>
    </Sheet>
  );
}
