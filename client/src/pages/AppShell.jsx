import { useEffect, useMemo, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate, useParams } from 'react-router-dom';
import { useStore } from '../lib/store.jsx';
import { api } from '../lib/api.js';
import Logo from '../components/Logo.jsx';
import TechIcon from '../components/TechIcon.jsx';
import { Home, Book, Target, Search, X, Flame, Play, Check, Clock, Logout, Chev, Flag } from '../components/Icons.jsx';

const STATUS_L = { student: 'Student', fresher: 'Fresher', professional: 'Working professional', switcher: 'Career switcher' };
const TIPS = [
  ['Recall beats re-reading', 'After a lecture, close it and spend two minutes writing down what you remember. It works far better than reading the page again.'],
  ['Type the code yourself', 'Do not copy and paste. Typing each example forces you to notice details you would otherwise skim past.'],
  ['Explain it out loud', 'Teach the concept to a friend or to a rubber duck. Wherever you get stuck is the gap to fill.'],
  ['Build small, ship early', 'After every two or three lectures, build something tiny. Projects are what your resume will talk about.'],
  ['Consistency beats intensity', 'Forty-five minutes every day beats eight hours on a Sunday. Protect your streak.'],
  ['Answer before you reveal', 'Try the interview question yourself before opening the answer. That is the real interview, rehearsed.'],
];
const greet = () => { const h = new Date().getHours(); return h < 5 ? 'Working late' : h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'; };

function Ring({ pct, size = 84, stroke = 6, children }) {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r;
  return (
    <div className="ring" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,.08)" strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--accent)" strokeWidth={stroke} strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - pct / 100)} transform={`rotate(-90 ${size / 2} ${size / 2})`} style={{ transition: 'stroke-dashoffset .8s cubic-bezier(.2,.8,.2,1)' }} />
      </svg>
      <div className="ring-in">{children}</div>
    </div>
  );
}

function Topbar() {
  const { user, logout } = useStore();
  const [open, setOpen] = useState(false);
  const initial = (user.name || user.email)[0].toUpperCase();
  return (
    <header className="topbar">
      <Logo to="/app" size={19} />
      <div className="me">
        <button className="avatar" onClick={() => setOpen(!open)} aria-label="Account">{initial}</button>
        {open && (
          <>
            <div className="menu-back" onClick={() => setOpen(false)} />
            <div className="menu">
              <div className="menu-u"><b>{user.name}</b><small>{user.email}</small></div>
              <button onClick={logout}><Logout size={16} /> Log out</button>
            </div>
          </>
        )}
      </div>
    </header>
  );
}

const localDate = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

// One thought per day; rolls over at local midnight, and also catches up when a sleeping tab wakes.
function DailyThought() {
  const [date, setDate] = useState(localDate);
  const [text, setText] = useState('');
  useEffect(() => { api.get(`/api/thought?date=${date}`).then((r) => setText(r.thought || '')).catch(() => {}); }, [date]);
  useEffect(() => {
    const sync = () => setDate(localDate());
    const now = new Date();
    const timer = setTimeout(sync, new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1) - now + 1000);
    document.addEventListener('visibilitychange', sync);
    return () => { clearTimeout(timer); document.removeEventListener('visibilitychange', sync); };
  }, [date]);
  if (!text) return null;
  return (
    <figure className="thought">
      <figcaption>Thought for today</figcaption>
      <blockquote>{text}</blockquote>
    </figure>
  );
}

function Dashboard() {
  const { user, catalog, progress, done, topicById, topicProgress } = useStore();
  const nav = useNavigate();
  const field = catalog?.fields.find((f) => f.id === user.goal);
  const tip = useMemo(() => TIPS[Math.floor(Date.now() / 864e5) % TIPS.length], []);

  const path = useMemo(() => (field?.topics || []).map((id) => topicById[id]).filter(Boolean), [field, topicById]);
  const pathAvail = path.filter((t) => t.available);
  const totalL = pathAvail.reduce((a, t) => a + t.lectures.length, 0);
  const doneL = pathAvail.reduce((a, t) => a + topicProgress(t.id).done, 0);
  const pct = totalL ? Math.round((doneL / totalL) * 100) : 0;

  const nextUp = useMemo(() => {
    for (const t of pathAvail) { const l = t.lectures.find((x) => !done.has(`${t.id}/${x.id}`)); if (l) return { t, l }; }
    return null;
  }, [pathAvail, done]);
  const last = progress.last && topicById[progress.last.topic]?.lectures.find((l) => l.id === progress.last.lecture);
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
        </div>
        </div>
        <DailyThought />
      </section>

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

        <section className="card stat"><Flame size={20} /><b>{progress.streak}</b><span>day streak</span></section>
        <section className="card stat"><Check size={20} /><b>{progress.done.length}</b><span>lectures completed</span></section>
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
        </section>
      )}

      <div className="dash-2">
        <section className="card tip">
          <p className="eyebrow">Study tip</p>
          <h4>{tip[0]}</h4>
          <p className="hand-txt">{tip[1]}</p>
        </section>
        <section className="card saved">
          <p className="eyebrow">Bookmarked lectures</p>
          {saved.length ? saved.map(({ t, l }) => <Link key={t.id + l.id} to={`/read/${t.id}/${l.id}`} className="row-l"><TechIcon name={t.icon} size={18} /><div><b>{l.title}</b><small>{t.title}</small></div><Chev size={15} /></Link>) : <p className="muted">Tap the bookmark icon while reading and your saved lectures will show up here.</p>}
        </section>
      </div>
      <div style={{ height: 130 }} />
    </main>
  );
}

function Dock() {
  const loc = useLocation();
  const items = [
    ['/app', 'Home', Home, (p) => p === '/app'],
    ['/app/notes', 'Notes', Book, (p) => p.startsWith('/app/notes') || p.startsWith('/app/topic')],
    ['/app/goals', 'Career goal', Target, (p) => p.startsWith('/app/goals')],
  ];
  return (
    <nav className="dock" aria-label="Main">
      {items.map(([to, label, I, on]) => (
        <NavLink key={to} to={to} end className={on(loc.pathname) ? 'on' : ''}><I size={19} /><span>{label}</span></NavLink>
      ))}
    </nav>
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

export function NotesSheet() {
  const { catalog, topicProgress, topicById } = useStore();
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('all');
  const cats = (catalog?.categories || []).filter((c) => catalog.topics.some((t) => t.category === c.id));
  const guide = topicById['choose-stack'];
  const live = (catalog?.topics || []).filter((t) => t.available && t.id !== 'choose-stack').length;
  const match = (t) => (t.title + t.desc).toLowerCase().includes(q.toLowerCase());
  const sections = cats.filter((c) => cat === 'all' || cat === c.id).map((c) => ({ c, items: catalog.topics.filter((t) => t.category === c.id && match(t)) })).filter((s) => s.items.length);

  return (
    <Sheet title="Notes" sub={`${live} topics available, organised by area`} wide>
      <div className="notes-tools">
        <label className="search"><Search size={18} /><input placeholder="Search topics, for example React or SQL" value={q} onChange={(e) => setQ(e.target.value)} /></label>
        <div className="cat-row">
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
      {!sections.length && <p className="muted">Nothing matched your search.</p>}
    </Sheet>
  );
}

export function TopicSheet() {
  const { tid } = useParams();
  const { topicById, done, topicProgress } = useStore();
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
        <Link className="btn" to={`/read/${tid}/${nextL.id}`}><Play size={13} /> {p.done ? 'Continue' : 'Start learning'}</Link>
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

const SHORT = { fullstack: 'FS', 'ai-fullstack': 'AI', 'software-developer': 'SD', 'software-engineer': 'SE' };

export function GoalsSheet() {
  const { user, setUser, catalog, topicById } = useStore();
  const nav = useNavigate();
  const devFields = (catalog?.fields || []).filter((f) => f.active);
  const soonFields = (catalog?.fields || []).filter((f) => !f.active);
  const [sel, setSel] = useState(user.goal && devFields.some((f) => f.id === user.goal) ? user.goal : devFields[0]?.id);
  const [saving, setSaving] = useState(false);
  const field = devFields.find((f) => f.id === sel);

  const rows = useMemo(() => {
    const ids = new Set(devFields.flatMap((f) => [...f.topics, ...(f.bonus || [])]));
    return (catalog?.topics || []).filter((t) => ids.has(t.id)).sort((a, b) => a.order - b.order);
  }, [catalog]);
  const lastOf = (f) => Math.max(...f.topics.map((id) => topicById[id]?.order || 0));

  const setGoal = async () => {
    setSaving(true);
    const r = await api.put('/api/me', { goal: sel });
    setUser(r.user); setSaving(false); nav('/app');
  };

  return (
    <Sheet title="What do you want to become?" sub="One roadmap, four roles. See exactly how far you need to go for each." wide>
      <ul className="rolelist">
        {devFields.map((f) => (
          <li key={f.id}>
            <button onClick={() => setSel(f.id)} className={sel === f.id ? 'on' : ''}>
              <span className="radio" />
              <span className="rl-i"><TechIcon name={f.icon} size={22} /></span>
              <div><b>{f.title}</b><small>{f.tagline}</small></div>
              {user.goal === f.id && <span className="badge on">Your goal</span>}
            </button>
          </li>
        ))}
      </ul>
      <p className="roles-soon"><b>More roles coming soon:</b> {soonFields.map((f) => f.title).join(' · ')}</p>

      {field && (
        <div className="road">
          <div className="road-h">
            <div>
              <p className="eyebrow">Roadmap</p>
              <h3>{field.title}</h3>
            </div>
            <button className="btn" disabled={saving || user.goal === field.id} onClick={setGoal}>{user.goal === field.id ? <><Check size={16} /> Current goal</> : 'Make this my goal'}</button>
          </div>
          <div className="legend"><span><i className="req" /> Required for {field.title}</span><span><i className="bon" /> Nice to have</span><span>Tags show which roles need the topic: {devFields.map((f) => SHORT[f.id]).join(', ')}</span></div>

          <ol className="timeline">
            {rows.map((t) => {
              const req = field.topics.includes(t.id), bonus = (field.bonus || []).includes(t.id);
              const milestones = devFields.filter((f) => lastOf(f) === t.order);
              const Row = t.available ? Link : 'div';
              return (
                <li key={t.id} className={req ? 'req' : bonus ? 'bonus' : 'off'}>
                  <Row {...(t.available ? { to: `/app/topic/${t.id}` } : {})} className="tl-row">
                    <span className="tl-dot">{req ? <Check size={11} /> : ''}</span>
                    <span className="tl-i"><TechIcon name={t.icon} size={20} /></span>
                    <div><b>{t.title}</b><small>{t.available ? `${t.lectures.length} lectures` : 'Coming soon'}{bonus && ' · nice to have'}</small></div>
                    <span className="tags-f">{devFields.map((f) => <i key={f.id} className={f.topics.includes(t.id) ? 'on' : ''}>{SHORT[f.id]}</i>)}</span>
                  </Row>
                  {milestones.map((m) => (
                    <div key={m.id} className={`mile ${m.id === sel ? 'on' : ''}`}>
                      <Flag size={16} /><div><b>{m.title}: this is enough</b><small>{m.readyNote}</small></div>
                    </div>
                  ))}
                </li>
              );
            })}
          </ol>
        </div>
      )}
    </Sheet>
  );
}

export default function AppShell() {
  const { user } = useStore();
  const nav = useNavigate();
  const loc = useLocation();
  useEffect(() => {
    if (!user.goal && loc.pathname === '/app' && !sessionStorage.getItem('jru_goal_prompt')) {
      sessionStorage.setItem('jru_goal_prompt', '1');
      const t = setTimeout(() => nav('/app/goals'), 700);
      return () => clearTimeout(t);
    }
  }, []);
  return (
    <div className="shell">
      <div className="bg-glow dim" aria-hidden />
      <Topbar />
      <Dashboard />
      <Outlet />
      <Dock />
    </div>
  );
}
