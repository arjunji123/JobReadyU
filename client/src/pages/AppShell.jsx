import { useEffect, useMemo, useRef, useState, useLayoutEffect } from 'react';
import { Link, Outlet, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useStore } from '../lib/store.jsx';
import { api } from '../lib/api.js';
import TechIcon from '../components/TechIcon.jsx';
import { headingId } from '../components/Blocks.jsx';
import Dock, { useDockSide } from '../components/Dock.jsx';
import { Target, Search, X, Bolt, Play, Check, Clock, Chev, Flag, Bulb, Lock, Cup } from '../components/Icons.jsx';
import { roleProgress } from '../lib/certificate.js';
import ThemeToggle from '../components/ThemeToggle.jsx';
import StreakCard from '../components/Streak.jsx';

const STATUS_L = { student: 'Student', fresher: 'Fresher', professional: 'Working professional', switcher: 'Career switcher' };
const greet = () => { const h = new Date().getHours(); return h < 5 ? 'Working late' : h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'; };

function Ring({ pct, size = 84, stroke = 6, children }) {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r;
  return (
    <div className="ring" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--line)" strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--accent)" strokeWidth={stroke} strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - pct / 100)} transform={`rotate(-90 ${size / 2} ${size / 2})`} style={{ transition: 'stroke-dashoffset .8s cubic-bezier(.2,.8,.2,1)' }} />
      </svg>
      <div className="ring-in">{children}</div>
    </div>
  );
}

const localDate = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

// One thought and one tip per day; rolls over at local midnight, and also catches up when a sleeping tab wakes.
function DailyCards() {
  const [date, setDate] = useState(localDate);
  const [data, setData] = useState(null);
  useEffect(() => { api.get(`/api/thought?date=${date}`).then(setData).catch(() => {}); }, [date]);
  useEffect(() => {
    const sync = () => setDate(localDate());
    const now = new Date();
    const timer = setTimeout(sync, new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1) - now + 1000);
    document.addEventListener('visibilitychange', sync);
    return () => { clearTimeout(timer); document.removeEventListener('visibilitychange', sync); };
  }, [date]);
  if (!data?.thought) return <div className="daily placeholder" aria-hidden />;
  return (
    <div className="daily">
      <figure className="thought">
        <figcaption>Thought for today</figcaption>
        <svg className="q-mark" viewBox="0 0 40 30" aria-hidden="true"><path d="M9 1c5 0 8.500 3.600 8.500 9.200 0 8.500-5.800 15.500-13.700 18.800l-2.300-3.600c4.600-2.300 7.600-5.400 8.300-9-.5.200-1.300.3-2.200.3-4 0-6.800-3-6.800-7.100C.8 5 4.300 1 9 1zm21.500 0c5 0 8.500 3.600 8.500 9.200 0 8.500-5.800 15.500-13.700 18.800L23 25.400c4.600-2.300 7.600-5.400 8.300-9-.5.200-1.300.3-2.200.3-4 0-6.800-3-6.800-7.100C22.300 5 25.8 1 30.500 1z" /></svg>
        <blockquote>{data.thought}</blockquote>
      </figure>
      {data.tip && (
        <aside className="daytip">
          <p><Bulb size={15} /> Tip for today</p>
          <h4>{data.tip.title}</h4>
          <span>{data.tip.body}</span>
        </aside>
      )}
    </div>
  );
}

function Dashboard() {
  const { user, catalog, progress, done, topicById, topicProgress, habit } = useStore();
  const nav = useNavigate();
  const field = catalog?.fields.find((f) => f.id === user.goal);

  const path = useMemo(() => (field?.topics || []).map((id) => topicById[id]).filter(Boolean), [field, topicById]);
  const pathAvail = path.filter((t) => t.available && !user.skipped.includes(t.id));
  const skippedPath = path.filter((t) => t.available && user.skipped.includes(t.id));
  const totalL = pathAvail.reduce((a, t) => a + t.lectures.length, 0);
  const doneL = pathAvail.reduce((a, t) => a + topicProgress(t.id).done, 0);
  const pct = totalL ? Math.round((doneL / totalL) * 100) : 0;
  const cert = roleProgress(field, topicById, done);

  const nextUp = useMemo(() => {
    for (const t of pathAvail) { const l = t.lectures.find((x) => !done.has(`${t.id}/${x.id}`)); if (l) return { t, l }; }
    return null;
  }, [pathAvail, done]);
  const last = progress.last && !user.skipped.includes(progress.last.topic) && !done.has(`${progress.last.topic}/${progress.last.lecture}`) && topicById[progress.last.topic]?.lectures.find((l) => l.id === progress.last.lecture);
  const cont = last ? { t: topicById[progress.last.topic], l: last, resume: true } : nextUp && { ...nextUp, resume: false };
  const saved = progress.bookmarks.map((k) => k.split('/')).map(([t, l]) => ({ t: topicById[t], l: topicById[t]?.lectures.find((x) => x.id === l) })).filter((x) => x.l).slice(0, 4);

  return (
    <main className="dash">
      <section className="dash-head">
        <div className="dh-main">
        <p className="eyebrow">{greet()}</p>
        <h1>{user.name?.split(' ')[0]}, ready to learn?</h1>
        <div className="chips">
          <span className="chip">{STATUS_L[user.status] || 'Learner'}</span>
          <span className="chip">{user.city}</span>
          {field && <span className="chip live"><TechIcon name={field.icon} size={14} /> {field.title}</span>}
          {user.isAdmin && <Link className="chip live" to="/admin">Admin dashboard</Link>}
        </div>
        </div>
      </section>

      <DailyCards />

      <div className="dash-grid">
        <section className="card cont">
          {cont ? (
            <>
              <span className="tag live">{cont.resume ? 'Continue where you left off' : 'Start here'}</span>
              <h2>{cont.l.title}</h2>
              <p className="muted"><TechIcon name={cont.t.icon} size={15} /> {cont.t.title} · Lecture {cont.l.n} · {cont.l.minutes} min read</p>
              <p className="cont-sum">{cont.l.summary}</p>
              <Link to={`/read/${cont.t.id}/${cont.l.id}`} className="btn"><Play size={13} /> {cont.resume ? 'Resume lecture' : 'Start lecture'}</Link>
            </>
          ) : (
            <>
              <span className="tag live">First step</span>
              <h2>Tell us what you want to become</h2>
              <p className="cont-sum">Choose a role and we will line up your roadmap and your next lecture.</p>
              <button className="btn" onClick={() => nav('/app/goals')}>Choose a career goal</button>
            </>
          )}
        </section>

        <section className="card goal">
          {field ? (
            <>
              <Ring pct={pct}><b>{pct}%</b></Ring>
              <div>
                <p className="eyebrow">Your goal</p>
                <h3>{field.title}</h3>
                <p className="muted">{doneL} of {totalL} lectures done</p>
                <button className="linkish" onClick={() => nav('/app/goals')}>View roadmap <Chev size={14} /></button>
              </div>
            </>
          ) : (
            <div>
              <p className="eyebrow">Your goal</p>
              <h3>Not set yet</h3>
              <button className="linkish" onClick={() => nav('/app/goals')}>Choose a career path <Chev size={14} /></button>
            </div>
          )}
        </section>

        <section className="card stat"><Bolt size={20} /><b>{habit?.totalDays ?? 0}</b><span>days studied</span></section>
        <section className="card stat"><Check size={20} /><b>{progress.done.length}</b><span>lectures completed</span></section>
      </div>

      <StreakCard />

      <div className="doors">
        <Link to="/app/practice" className="door">
          <span><Target size={22} /></span>
          <div><b>Practice</b><small>Quizzes and interview questions, with your score</small></div>
          <Chev size={17} />
        </Link>
        <Link to="/app/projects" className="door">
          <span><TechIcon name="code" size={22} /></span>
          <div><b>Projects</b><small>Build step by step, from easy to hard</small></div>
          <Chev size={17} />
        </Link>
        <Link to="/app/certificate" className={'door' + (cert.complete ? ' unlocked' : '')}>
          <span>{cert.complete ? <Cup size={22} /> : <Lock size={20} />}</span>
          <div><b>Certificate</b><small>{!field ? 'Pick a role, finish its roadmap, share it on LinkedIn' : cert.complete ? 'Unlocked. Put your name on it and share it' : `Locked: ${cert.done} of ${cert.total} lectures done`}</small></div>
          <Chev size={17} />
        </Link>
        <Link to="/app/hr" className="door">
          <span><TechIcon name="user" size={22} /></span>
          <div><b>HR round and referrals</b><small>Tell me about yourself, salary talks and how to ask for a referral</small></div>
          <Chev size={17} />
        </Link>
        <Link to="/app/interview" className="door wide">
          <span><TechIcon name="briefcase" size={22} /></span>
          <div><b>Company interviews</b><small>Questions with answers, from Big Tech and top product companies to service firms and startups</small></div>
          <Chev size={17} />
        </Link>
      </div>

      {pathAvail.length > 0 && (
        <section className="blk">
          <div className="blk-h"><h3>Your learning path</h3><Link to="/app/goals" className="linkish">Full roadmap <Chev size={14} /></Link></div>
          <ol className="path-list">
            {pathAvail.map((t, i) => { const p = topicProgress(t.id); return (
              <li key={t.id}>
                <Link to={`/app/topic/${t.id}`}>
                  <span className="pl-n">{i + 1}</span>
                  <span className="pl-i"><TechIcon name={t.icon} size={20} /></span>
                  <b>{t.title}</b>
                  <span className="pl-bar"><i style={{ width: `${p.pct}%` }} /></span>
                  <small>{p.done}/{p.total}</small>
                  <Chev size={15} />
                </Link>
              </li>
            ); })}
          </ol>
          {skippedPath.length > 0 && (
            <p className="skipped-note">Skipped: {skippedPath.map((t, i) => <span key={t.id}>{i > 0 && ', '}<Link to={`/app/topic/${t.id}`}>{t.title}</Link></span>)}</p>
          )}
        </section>
      )}

      <div className="dash-2">
        <section className="card saved">
          <p className="eyebrow">Bookmarked lectures</p>
          {saved.length ? saved.map(({ t, l }) => <Link key={t.id + l.id} to={`/read/${t.id}/${l.id}`} className="row-l"><TechIcon name={t.icon} size={18} /><div><b>{l.title}</b><small>{t.title}</small></div><Chev size={15} /></Link>) : <p className="muted">Tap the bookmark icon while reading and your saved lectures will show up here.</p>}
        </section>
        <section className="card ask">
          <p className="eyebrow">Missing something?</p>
          <h4>Tell us what you want to learn next</h4>
          <p className="muted">Ask for a topic, a language or a career role, or report a problem.</p>
          <Link to="/app/feedback" className="btn ghost">Give feedback</Link>
        </section>
      </div>
      <nav className="legal-links" aria-label="Legal"><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms of Use</Link></nav>
      <div style={{ height: 130 }} />
    </main>
  );
}

export function Sheet({ title, sub, children, wide }) {
  const nav = useNavigate();
  useEffect(() => { const k = (e) => e.key === 'Escape' && nav('/app'); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, []);
  return (
    <div className="sheet-root">
      <div className="sheet-back" onClick={() => nav('/app')} />
      <div className={`sheet ${wide ? 'wide' : ''}`} role="dialog">
        <div className="sheet-grab" />
        <div className="sheet-h">
          <div><h2>{title}</h2>{sub && <p className="muted">{sub}</p>}</div>
          <button className="x" onClick={() => nav('/app')} aria-label="Close"><X size={18} /></button>
        </div>
        <div className="sheet-body">{children}</div>
      </div>
    </div>
  );
}

function TopicRow({ t, p }) {
  const Wrap = t.available ? Link : 'div';
  return (
    <Wrap {...(t.available ? { to: `/app/topic/${t.id}` } : {})} className={`trow ${t.available ? '' : 'soon'}`}>
      <span className="trow-i"><TechIcon name={t.icon} size={24} /></span>
      <div className="trow-t"><b>{t.title}</b><small>{t.desc}</small></div>
      {t.available
        ? <div className="trow-m"><span>{t.lectures.length} lectures</span><div className="bar"><i style={{ width: `${p.pct}%` }} /></div></div>
        : <span className="badge">Coming soon</span>}
    </Wrap>
  );
}

const GUIDE_IDX = { frontend: 1, backend: 2, database: 3 };

function useLectureSearch(term) {
  const [state, setState] = useState({ results: [], searching: false, searchError: '' });
  useEffect(() => {
    if (term.length < 2) { setState({ results: [], searching: false, searchError: '' }); return; }
    let current = true; // ignore answers that arrive after the user typed something else
    setState((s) => ({ ...s, searching: true, searchError: '' }));
    const timer = setTimeout(() => {
      api.get(`/api/search?q=${encodeURIComponent(term)}`)
        .then((r) => current && setState({ results: r.results, searching: false, searchError: '' }))
        .catch((e) => current && setState({ results: [], searching: false, searchError: e.message }));
    }, 250);
    return () => { current = false; clearTimeout(timer); };
  }, [term]);
  return state;
}

export function NotesSheet() {
  const { catalog, topicProgress, topicById } = useStore();
  const [params, setParams] = useSearchParams();
  const q = params.get('q') || ''; // kept in the address so the back button returns to the same results
  const setQ = (v) => setParams(v ? { q: v } : {}, { replace: true });
  const term = q.trim();
  const { results, searching, searchError } = useLectureSearch(term);
  const [cat, setCat] = useState('all');
  const cats = (catalog?.categories || []).filter((c) => catalog.topics.some((t) => t.category === c.id));
  const guide = topicById['choose-stack'];
  const live = (catalog?.topics || []).filter((t) => t.available && t.id !== 'choose-stack').length;
  const match = (t) => (t.title + t.desc).toLowerCase().includes(q.toLowerCase());
  const sections = cats.filter((c) => term.length >= 2 || cat === 'all' || cat === c.id).map((c) => ({ c, items: catalog.topics.filter((t) => t.category === c.id && match(t)) })).filter((s) => s.items.length);

  return (
    <Sheet title="Notes" sub={`${live} topics available, organised by area`} wide>
      <div className="notes-tools">
        <label className="search"><Search size={18} /><input placeholder="Search anything, like closure or JWT" aria-label="Search topics and lectures" value={q} onChange={(e) => setQ(e.target.value)} /></label>
        <div className="cat-row" hidden={term.length >= 2}>
          <button className={cat === 'all' ? 'on' : ''} onClick={() => setCat('all')}>All</button>
          {cats.map((c) => <button key={c.id} className={cat === c.id ? 'on' : ''} onClick={() => setCat(c.id)}>{c.label}</button>)}
        </div>
      </div>
      {sections.map(({ c, items }) => {
        const g = GUIDE_IDX[c.id] && guide?.available ? guide.lectures[GUIDE_IDX[c.id]] : null;
        return (
          <section className="nsec" key={c.id}>
            <div className="nsec-h">
              <div><h3>{c.label}</h3><p>{c.hint}</p></div>
              {g && <Link to={`/read/choose-stack/${g.id}`} className="guide-link">Not sure which to pick? Read the guide <Chev size={14} /></Link>}
            </div>
            <div className="tlist">{items.map((t) => <TopicRow key={t.id} t={t} p={topicProgress(t.id)} />)}</div>
          </section>
        );
      })}
      {term.length >= 2 && (
        <section className="hits" aria-live="polite">
          <div className="nsec-h"><div><h3>In lectures</h3></div></div>
          {searchError && <p className="err">{searchError}</p>}
          {searching && !results.length && <p className="muted">Searching...</p>}
          {!searching && !searchError && !results.length && <p className="muted">No lecture mentions "{term}".</p>}
          {results.map((r) => (
            <Link key={r.topic + r.lecture} className="hit" to={`/read/${r.topic}/${r.lecture}${r.heading ? `#${headingId(r.heading)}` : ''}`}>
              <span className="hit-i"><TechIcon name={r.icon} size={20} /></span>
              <div>
                <b>{r.title}</b>
                <small>{r.topicTitle}{r.heading && ` · ${r.heading.replace(/[`*_=]/g, '')}`}</small>
                <p>{r.snippet}</p>
              </div>
            </Link>
          ))}
        </section>
      )}
      {!sections.length && term.length < 2 && <p className="muted">Nothing matched your search.</p>}
      <p className="req-line">Cannot find what you want to learn? <Link to="/app/feedback?type=topic">Request it</Link></p>
    </Sheet>
  );
}

export function TopicSheet() {
  const { tid } = useParams();
  const { user, topicById, done, topicProgress, toggleSkip, iv, loadInterview } = useStore();
  useEffect(() => { loadInterview(); }, [loadInterview]);
  const t = topicById[tid];
  if (!t || !t.available) return <Sheet title="Topic not available"><p className="muted">This topic is coming soon.</p></Sheet>;
  const p = topicProgress(tid);
  const nextL = t.lectures.find((l) => !done.has(`${tid}/${l.id}`)) || t.lectures[0];
  let lastPart = null;
  const mins = t.lectures.reduce((a, l) => a + (l.minutes || 0), 0);
  return (
    <Sheet title={t.title} sub={t.desc} wide>
      <div className="topic-head">
        <span className="th-i"><TechIcon name={t.icon} size={30} /></span>
        <div className="th-stats"><span><b>{t.lectures.length}</b> lectures</span><span><Clock size={14} /> about {Math.round(mins / 6) / 10} hours</span><span><b>{p.pct}%</b> complete</span></div>
        <div className="th-act">
          <Link className="btn" to={`/read/${tid}/${nextL.id}`}><Play size={13} /> {p.done ? 'Continue' : 'Start learning'}</Link>
          <Link className="btn ghost" to={`/app/practice/${tid}`}><Target size={15} /> Practise</Link>
          {iv?.questions.some((q) => q.topic === tid) && <Link className="btn ghost" to={`/app/interview?topic=${tid}`}><TechIcon name="briefcase" size={15} /> Interview questions ({iv.questions.filter((q) => q.topic === tid).length})</Link>}
        </div>
      </div>
      <div className={`skip-bar ${user.skipped.includes(tid) ? 'on' : ''}`}>
        <span>{user.skipped.includes(tid) ? 'You skipped this topic. It is not counted in your roadmap.' : 'Already know this? You can leave it out of your roadmap.'}</span>
        <button onClick={() => toggleSkip(tid)}>{user.skipped.includes(tid) ? 'Add it back' : 'Skip this topic'}</button>
      </div>
      <div className="lec-list">
        {t.lectures.map((l) => {
          const isDone = done.has(`${tid}/${l.id}`);
          const head = l.part && l.part !== lastPart ? <div className="part" key={'p' + l.id}>{l.part}</div> : null;
          lastPart = l.part || lastPart;
          return [head,
            <Link key={l.id} to={`/read/${tid}/${l.id}`} className={`lec ${isDone ? 'done' : ''}`}>
              <span className="lec-n">{isDone ? <Check size={15} /> : l.n}</span>
              <div><b>{l.title}</b><small>{l.summary}</small></div>
              <span className="lec-m"><Clock size={13} /> {l.minutes} min</span>
              <Chev size={16} />
            </Link>];
        })}
      </div>
    </Sheet>
  );
}

function RoleAbout({ field, guide }) {
  const { does, doesNot, types, day, interview } = field.about;
  return (
    <div className="about">
      <div className="about-2">
        <section><h4>What you do</h4><ul className="yes">{does.map((x) => <li key={x}>{x}</li>)}</ul></section>
        <section><h4>What it is not</h4><ul className="no">{doesNot.map((x) => <li key={x}>{x}</li>)}</ul></section>
        {day && <section><h4>A normal working day</h4><ul>{day.map((x) => <li key={x}>{x}</li>)}</ul></section>}
        {interview && <section><h4>What interviews check</h4><ul>{interview.map((x) => <li key={x}>{x}</li>)}</ul></section>}
      </div>
      <h4>Common kinds</h4>
      <div className="kinds">{types.map(([name, text]) => <div key={name}><b>{name}</b><small>{text}</small></div>)}</div>
      {guide?.available && <Link to="/app/topic/career-guide" className="guide-link">New to all of this? Read {guide.title} <Chev size={14} /></Link>}
    </div>
  );
}

export function GoalsSheet() {
  const { user, setUser, catalog, topicById } = useStore();
  const nav = useNavigate();
  const road = useRef(null);
  const devFields = (catalog?.fields || []).filter((f) => f.active);
  const soonFields = (catalog?.fields || []).filter((f) => !f.active);
  const [sel, setSel] = useState(user.goal && devFields.some((f) => f.id === user.goal) ? user.goal : devFields[0]?.id);
  const [saving, setSaving] = useState(false);
  const field = devFields.find((f) => f.id === sel);

  // Each role lists its topics in the order to learn them, the same order the dashboard follows.
  const inOrder = (ids) => ids.map((id) => topicById[id]).filter(Boolean);
  const required = inOrder(field?.topics || []);
  const extra = inOrder(field?.bonus || []);

  const pick = (id) => {
    setSel(id);
    // With nine roles the roadmap can start below the screen, so bring it into view.
    requestAnimationFrame(() => {
      if (road.current && road.current.getBoundingClientRect().top > window.innerHeight * 0.6) road.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const setGoal = async () => {
    setSaving(true);
    const r = await api.put('/api/me', { goal: sel });
    setUser(r.user); setSaving(false); nav('/app');
  };

  const row = (t, bonus) => {
    const Row = t.available ? Link : 'div';
    return (
      <li key={t.id} className={bonus ? 'bonus' : 'req'}>
        <Row {...(t.available ? { to: `/app/topic/${t.id}` } : {})} className="tl-row">
          <span className="tl-dot">{bonus ? '' : <Check size={11} />}</span>
          <span className="tl-i"><TechIcon name={t.icon} size={20} /></span>
          <div><b>{t.title}</b><small>{t.available ? `${t.lectures.length} lectures` : 'Coming soon'}{user.skipped.includes(t.id) && ' · skipped'}</small></div>
        </Row>
      </li>
    );
  };

  return (
    <Sheet title="What do you want to become?" sub="Pick a role to see what the job is and exactly what to learn for it." wide>
      <ul className="rolelist">
        {devFields.map((f) => (
          <li key={f.id}>
            <button onClick={() => pick(f.id)} className={sel === f.id ? 'on' : ''} aria-pressed={sel === f.id}>
              <span className="radio" />
              <span className="rl-i"><TechIcon name={f.icon} size={22} /></span>
              <div><b>{f.title}</b><small>{f.tagline}</small></div>
              {user.goal === f.id && <span className="badge on">Your goal</span>}
            </button>
          </li>
        ))}
      </ul>
      {soonFields.length > 0 && <p className="roles-soon"><b>More roles coming soon:</b> {soonFields.map((f) => f.title).join(' · ')}</p>}

      {field && (
        <div className="road" ref={road}>
          <div className="road-h">
            <div>
              <p className="eyebrow">Roadmap</p>
              <h3>{field.title}</h3>
            </div>
            <button className="btn" disabled={saving || user.goal === field.id} onClick={setGoal}>{user.goal === field.id ? <><Check size={16} /> Current goal</> : 'Make this my goal'}</button>
          </div>
          {field.about && <RoleAbout field={field} guide={topicById['career-guide']} />}

          <h4 className="road-t">Learn these, in this order</h4>
          <ol className="timeline">{required.map((t) => row(t, false))}</ol>
          <div className="mile on"><Flag size={16} /><div><b>{field.title}: this is enough</b><small>{field.readyNote}</small></div></div>
          {extra.length > 0 && <>
            <h4 className="road-t">Nice to have after that</h4>
            <ol className="timeline">{extra.map((t) => row(t, true))}</ol>
          </>}
        </div>
      )}
    </Sheet>
  );
}

// While a sheet is open the page behind it must not move. Pinning the body also holds on iPhones,
// where `overflow: hidden` alone can still let a swipe scroll the page.
function useScrollLock(locked) {
  useLayoutEffect(() => {
    if (!locked) return;
    const y = window.scrollY;
    document.body.style.top = `-${y}px`;
    document.documentElement.classList.add('locked');
    return () => {
      document.documentElement.classList.remove('locked');
      document.body.style.top = '';
      window.scrollTo({ top: y, behavior: 'instant' });
    };
  }, [locked]);
}

export default function AppShell() {
  const { user } = useStore();
  const nav = useNavigate();
  const loc = useLocation();
  const [dockSide, setDockSide, phone] = useDockSide();
  const sheetOpen = loc.pathname.replace(/\/+$/, '') !== '/app';
  useScrollLock(sheetOpen);
  useEffect(() => {
    if (!user.goal && loc.pathname === '/app' && !sessionStorage.getItem('jru_goal_prompt')) {
      sessionStorage.setItem('jru_goal_prompt', '1');
      const t = setTimeout(() => nav('/app/goals'), 700);
      return () => clearTimeout(t);
    }
  }, []);
  return (
    <div className={`shell dock-${dockSide}`}>
      <div className="bg-glow dim" aria-hidden />
      <div inert={sheetOpen ? '' : undefined}><Dashboard /></div>
      <Outlet />
      {phone && (
        <header className="phone-top">
          <Link to="/app" aria-label="JobReadyU dashboard"><img src="/favicon.svg" alt="" width="30" height="30" />JobReadyU</Link>
          <ThemeToggle />
        </header>
      )}
      <Dock side={dockSide} onMove={setDockSide} phone={phone} />
    </div>
  );
}
