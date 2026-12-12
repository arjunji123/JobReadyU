import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../lib/api.js';
import { useStore } from '../lib/store.jsx';
import { inline } from '../lib/inline.jsx';
import { Sheet } from './AppShell.jsx';
import { Block } from '../components/Blocks.jsx';
import TechIcon from '../components/TechIcon.jsx';
import Loader from '../components/Loader.jsx';
import { Back, Chev } from '../components/Icons.jsx';

const shuffle = (list) => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};

export function Loading({ error }) {
  return error ? <p className="err" role="alert">{error}</p> : <Loader small />;
}

// Wrong answers come back after 1, 3 and 7 days. This card is the way in.
function RevisionCard({ rev }) {
  if (!rev || (!rev.active && !rev.mastered)) return null;
  const days = rev.next ? Math.max(1, Math.ceil((new Date(rev.next) - Date.now()) / 864e5)) : 0;
  return (
    <section className={`rv-card ${rev.dueCount ? 'due' : ''}`}>
      <div>
        <p className="eyebrow">Revision</p>
        <h4>{rev.dueCount ? `${rev.dueCount} ${rev.dueCount === 1 ? 'question is' : 'questions are'} ready to revise` : 'Nothing to revise right now'}</h4>
        <small>{rev.dueCount ? 'Questions you got wrong, coming back at the right time so they stick.' : rev.waiting ? `Next one comes back in ${days} ${days === 1 ? 'day' : 'days'}. ${rev.mastered} mastered so far.` : `${rev.mastered} mastered so far. Miss a quiz question and it will return here.`}</small>
      </div>
      <Link to="/app/practice/revise" className={`btn ${rev.dueCount ? '' : 'ghost'}`}>{rev.dueCount ? 'Revise now' : 'Open'}</Link>
    </section>
  );
}

export function PracticeSheet() {
  const { catalog, topicById, user } = useStore();
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => { api.get('/api/practice').then(setData).catch((e) => setError(e.message)); }, []);
  const [rev, setRev] = useState(null);
  useEffect(() => { api.get('/api/revision').then(setRev).catch(() => {}); }, []);

  const path = catalog?.fields.find((f) => f.id === user.goal)?.topics || [];
  const rows = (data?.topics || []).filter((t) => topicById[t.id] && t.quiz > 0).sort((a, b) => topicById[a.id].order - topicById[b.id].order);
  const groups = [['On your roadmap', rows.filter((t) => path.includes(t.id))], [path.length ? 'More topics' : 'All topics', rows.filter((t) => !path.includes(t.id))]];
  const weak = Object.entries(data?.results || {}).flatMap(([tid, r]) => r.weak.map((lid) => ({ t: topicById[tid], l: topicById[tid]?.lectures.find((x) => x.id === lid) }))).filter((x) => x.l).slice(0, 5);

  return (
    <Sheet title="Practice" sub="Test yourself, see your score and go back to what needs work.">
      {!data && <Loading error={error} />}
      <RevisionCard rev={rev} />
      {weak.length > 0 && (
        <section className="weak">
          <h4>Worth reading again</h4>
          {weak.map(({ t, l }) => <Link key={t.id + l.id} to={`/read/${t.id}/${l.id}`} className="row-l"><TechIcon name={t.icon} size={18} /><div><b>{l.title}</b><small>{t.title}</small></div><Chev size={15} /></Link>)}
        </section>
      )}
      {data && groups.filter(([, list]) => list.length).map(([title, list]) => (
        <section className="nsec" key={title}>
          <div className="nsec-h"><div><h3>{title}</h3></div></div>
          <div className="tlist">
            {list.map((row) => {
              const t = topicById[row.id], r = data.results[row.id];
              return (
                <Link key={row.id} to={`/app/practice/${row.id}`} className="trow">
                  <span className="trow-i"><TechIcon name={t.icon} size={24} /></span>
                  <div className="trow-t"><b>{t.title}</b><small>{row.quiz} quiz · {row.interview} interview questions</small></div>
                  {r ? <span className={`score ${r.best >= 70 ? 'good' : ''}`}>Best {r.best}%</span> : <span className="score none">Not tried</span>}
                </Link>
              );
            })}
          </div>
        </section>
      ))}
    </Sheet>
  );
}

function Quiz({ tid, topic, bank }) {
  const { loadHabit } = useStore();
  const [run, setRun] = useState(null); // { list, at, pick, score, weak, saved }

  const start = (size) => setRun({ list: shuffle(bank).slice(0, size), at: 0, pick: null, score: 0, weak: [], wrong: [], right: [], finished: false, saveError: false });

  if (!run) {
    const sizes = [...new Set([Math.min(5, bank.length), Math.min(10, bank.length), bank.length])];
    return (
      <div className="pr-start">
        <h3>How many questions?</h3>
        <p className="muted">They are picked at random. Your best score is saved.</p>
        <div className="pr-sizes">{sizes.map((n) => <button key={n} className="btn" onClick={() => start(n)}>{n === bank.length ? `All ${n}` : `${n} questions`}</button>)}</div>
      </div>
    );
  }

  const total = run.list.length;
  if (run.finished) {
    const pct = Math.round((run.score / total) * 100);
    return (
      <div className="pr-result" role="status">
        <div className="pr-score"><b>{pct}%</b><small>{run.score} of {total} correct</small></div>
        <h3>{pct >= 80 ? 'Strong work' : pct >= 50 ? 'Good start' : 'This is how learning looks'}</h3>
        {run.weak.length ? (
          <div className="pr-weak">
            <p className="muted">Read these again, then retry:</p>
            {run.weak.map((id) => {
              const l = topic.lectures.find((x) => x.id === id);
              return l && <Link key={id} to={`/read/${tid}/${id}`} className="row-l"><TechIcon name={topic.icon} size={18} /><div><b>{l.title}</b><small>Lecture {l.n}</small></div><Chev size={15} /></Link>;
            })}
          </div>
        ) : <p className="muted">Every answer was right.</p>}
        {run.wrong.length > 0 && !run.saveError && <p className="rv-note">{run.wrong.length === 1 ? 'The question' : `The ${run.wrong.length} questions`} you missed will come back for revision tomorrow, then after 3 and 7 days. <Link to="/app/practice/revise">Open revision</Link></p>}
        {run.saveError && <p className="err" role="alert">Your score could not be saved. Check your connection.</p>}
        <div className="pr-sizes"><button className="btn" onClick={() => setRun(null)}>Practise again</button><Link className="btn ghost" to="/app/practice">Other topics</Link></div>
      </div>
    );
  }

  const q = run.list[run.at];
  const answered = run.pick !== null;
  const choose = (i) => setRun((r) => (r.pick !== null ? r : {
    ...r, pick: i,
    score: r.score + (i === q.answer ? 1 : 0),
    weak: i === q.answer || r.weak.includes(q.lecture) ? r.weak : [...r.weak, q.lecture],
    wrong: i === q.answer ? r.wrong : [...r.wrong, q.id],
    right: i === q.answer ? [...r.right, q.id] : r.right,
  }));
  const next = () => {
    if (run.at + 1 < total) return setRun({ ...run, at: run.at + 1, pick: null });
    setRun({ ...run, finished: true });
    api.post(`/api/practice/${tid}`, { score: run.score, total, weak: run.weak, wrong: run.wrong, right: run.right }).then(() => loadHabit(true)).catch(() => setRun((r) => r && { ...r, saveError: true }));
  };

  return (
    <div>
      <div className="pr-prog"><span>Question {run.at + 1} of {total}</span><div className="bar"><i style={{ width: `${((run.at + (answered ? 1 : 0)) / total) * 100}%` }} /></div></div>
      <div className="quiz" key={run.at}>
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
        <Link to={`/read/${tid}/${q.lecture}`} className="finish-alt">From: {q.lectureTitle}</Link>
        <button className="btn" disabled={!answered} onClick={next}>{run.at + 1 < total ? 'Next question' : 'See my score'}</button>
      </div>
    </div>
  );
}

function Interview({ tid, list }) {
  const groups = [];
  for (const item of list) {
    if (groups[groups.length - 1]?.lecture !== item.lecture) groups.push({ lecture: item.lecture, title: item.lectureTitle, items: [] });
    groups[groups.length - 1].items.push({ q: item.q, a: item.a });
  }
  return (
    <div className="pr-iv">
      <p className="muted">Say your answer out loud first, then open it and compare.</p>
      {groups.map((g) => (
        <div key={g.lecture}>
          <Block b={{ t: 'qa', title: g.title, items: g.items }} />
          <Link to={`/read/${tid}/${g.lecture}`} className="guide-link">Read this lecture <Chev size={14} /></Link>
        </div>
      ))}
    </div>
  );
}

export function PracticeTopicSheet() {
  const { tid } = useParams();
  const { topicById } = useStore();
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [tab, setTab] = useState('quiz');
  const topic = topicById[tid];
  useEffect(() => { setData(null); setError(''); api.get(`/api/practice/${tid}`).then(setData).catch((e) => setError(e.message)); }, [tid]);

  return (
    <Sheet title={topic ? `Practise ${topic.title}` : 'Practice'}>
      <Link to="/app/practice" className="back"><Back size={16} /> All practice</Link>
      {!data || !topic ? <Loading error={error} /> : (
        <>
          <div className="pf-status" role="tablist">
            <button role="tab" aria-selected={tab === 'quiz'} className={tab === 'quiz' ? 'on' : ''} onClick={() => setTab('quiz')}>Quiz</button>
            <button role="tab" aria-selected={tab === 'iv'} className={tab === 'iv' ? 'on' : ''} onClick={() => setTab('iv')}>Interview questions</button>
          </div>
          {/* Both stay mounted so switching tabs does not throw away a quiz in progress. */}
          <div hidden={tab !== 'quiz'}>{data.quiz.length ? <Quiz key={tid} tid={tid} topic={topic} bank={data.quiz} /> : <p className="muted">No quiz questions yet.</p>}</div>
          <div hidden={tab !== 'iv'}><Interview tid={tid} list={data.interview} /></div>
        </>
      )}
    </Sheet>
  );
}
