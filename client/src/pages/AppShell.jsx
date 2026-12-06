import { useEffect, useMemo, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate, useParams } from 'react-router-dom';
import { useStore } from '../lib/store.jsx';
import { api } from '../lib/api.js';
import Logo from '../components/Logo.jsx';
import { Home, Book, Target, Search, X, Flame, Play, Check, Arrow, Star, Clock, Logout, Lock, Chev, Spark } from '../components/Icons.jsx';

const STATUS_L = { student: 'Student', fresher: 'Fresher', professional: 'Working professional', switcher: 'Career switcher' };
const TIPS = [
  ['Active recall > re-reading', 'Lecture khatam hone ke baad 2 minute band karke yaad karo kya seekha. Ye re-reading se 3x better kaam karta hai.'],
  ['Type the code', 'Copy-paste mat karo. Har code block ko khud type karo — dimaag me tabhi baithta hai.'],
  ['Explain it out loud', 'Kisi concept ko dost ko (ya rubber duck ko) samjha do. Jahan atko, wahi gap hai.'],
  ['Build small, ship fast', 'Har 2-3 lectures ke baad ek mini project. Projects hi resume me bolte hain.'],
  ['Consistency beats intensity', 'Roz 45 minute > weekend pe 8 ghante. Streak banao, tootne mat do.'],
  ['Interview Q&A pehle try karo', 'Answer reveal karne se pehle khud jawab socho. Wahi real interview ki practice hai.'],
];
const greet = () => { const h = new Date().getHours(); return h < 5 ? 'Late night grind' : h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : h < 21 ? 'Good evening' : 'Night owl mode'; };

function Ring({ pct, size = 92, stroke = 8, children }) {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r;
  return (
    <div className="ring" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8b5cf6" /><stop offset="1" stopColor="#ec4899" /></linearGradient></defs>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,.08)" strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="url(#rg)" strokeWidth={stroke} strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - pct / 100)} transform={`rotate(-90 ${size / 2} ${size / 2})`} style={{ transition: 'stroke-dashoffset .8s cubic-bezier(.2,.8,.2,1)' }} />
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
      <Logo to="/app" size={20} />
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
        <p className="eyebrow">{greet()}</p>
        <h1>{user.name?.split(' ')[0]}<em>,</em> <span className="grad">ready to level up?</span></h1>
        <div className="chips">
          <span className="chip">{STATUS_L[user.status] || 'Learner'}</span>
          <span className="chip">📍 {user.city}</span>
          {field && <span className="chip live" style={{ '--c': field.color }}>{field.icon} {field.title}</span>}
        </div>
      </section>

      <div className="dash-grid">
        <section className="card cont">
          <div className="cont-glow" />
          {cont ? (
            <>
              <span className="tag live">{cont.resume ? 'Continue where you left' : 'Start your journey'}</span>
              <h2><span className="cont-ic">{cont.t.icon}</span>{cont.l.title}</h2>
              <p className="muted">{cont.t.title} · Lecture {cont.l.n} · {cont.l.minutes} min read</p>
              <p className="cont-sum">{cont.l.summary}</p>
              <Link to={`/read/${cont.t.id}/${cont.l.id}`} className="btn"><Play size={14} /> {cont.resume ? 'Resume' : 'Start'} lecture</Link>
            </>
          ) : (
            <>
              <span className="tag live">First step</span>
              <h2>Pehle batao — tumhe kya banna hai?</h2>
              <p className="cont-sum">Goal chunoge toh hum tumhare liye poora roadmap aur next lecture ready rakhenge.</p>
              <button className="btn" onClick={() => nav('/app/goals')}><Spark size={14} /> Pick my goal</button>
            </>
          )}
        </section>

        <section className="card goal">
          {field ? (
            <>
              <Ring pct={pct}><b>{pct}%</b><small>done</small></Ring>
              <div>
                <p className="eyebrow">Your goal</p>
                <h3>{field.title}</h3>
                <p className="muted">{doneL}/{totalL} lectures · {pathAvail.length}/{path.length} topics live</p>
                <button className="linkish" onClick={() => nav('/app/goals')}>View roadmap <Chev size={14} /></button>
              </div>
            </>
          ) : (
            <div className="goal-empty">
              <p className="eyebrow">Your goal</p>
              <h3>Not set yet</h3>
              <button className="linkish" onClick={() => nav('/app/goals')}>Choose a career path <Chev size={14} /></button>
            </div>
          )}
        </section>

        <section className="card stat"><Flame size={22} /><b>{progress.streak}</b><span>day streak</span></section>
        <section className="card stat"><Check size={22} /><b>{progress.done.length}</b><span>lectures done</span></section>
      </div>

      {pathAvail.length > 0 && (
        <section className="blk">
          <div className="blk-h"><h3>Your learning path</h3><Link to="/app/goals" className="linkish">Full roadmap <Chev size={14} /></Link></div>
          <div className="hscroll">
            {pathAvail.map((t, i) => { const p = topicProgress(t.id); return (
              <Link to={`/app/topic/${t.id}`} key={t.id} className="pcard" style={{ '--c': t.color }}>
                <span className="pcard-n">{String(i + 1).padStart(2, '0')}</span>
                <span className="pcard-i">{t.icon}</span>
                <b>{t.title}</b>
                <small>{p.done}/{p.total} lectures</small>
                <div className="bar"><i style={{ width: `${p.pct}%` }} /></div>
              </Link>
            ); })}
          </div>
        </section>
      )}

      <div className="dash-2">
        <section className="card tip">
          <p className="eyebrow">💡 Study tip</p>
          <h4>{tip[0]}</h4>
          <p className="hand-txt">{tip[1]}</p>
        </section>
        <section className="card saved">
          <p className="eyebrow">⭐ Bookmarked</p>
          {saved.length ? saved.map(({ t, l }) => <Link key={t.id + l.id} to={`/read/${t.id}/${l.id}`} className="row-l"><span>{t.icon}</span><div><b>{l.title}</b><small>{t.title}</small></div><Chev size={16} /></Link>) : <p className="muted">Lecture padhte waqt ⭐ dabao — yahan dikhega.</p>}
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
    ['/app/goals', 'Kya banna hai?', Target, (p) => p.startsWith('/app/goals')],
  ];
  return (
    <nav className="dock" aria-label="Main">
      {items.map(([to, label, I, on]) => (
        <NavLink key={to} to={to} end className={on(loc.pathname) ? 'on' : ''}><I size={20} /><span>{label}</span></NavLink>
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

export function NotesSheet() {
  const { catalog, topicProgress } = useStore();
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('all');
  const topics = (catalog?.topics || []).filter((t) => (cat === 'all' || t.category === cat) && (t.title + t.desc).toLowerCase().includes(q.toLowerCase()));
  const cats = (catalog?.categories || []).filter((c) => catalog.topics.some((t) => t.category === c.id));
  const live = (catalog?.topics || []).filter((t) => t.available).length;
  return (
    <Sheet title="Notes" sub={`${live} topics live · language & subject wise`} wide>
      <div className="notes-tools">
        <label className="search"><Search size={18} /><input placeholder="Search topics — React, SQL, DSA…" value={q} onChange={(e) => setQ(e.target.value)} /></label>
        <div className="cat-row">
          <button className={cat === 'all' ? 'on' : ''} onClick={() => setCat('all')}>All</button>
          {cats.map((c) => <button key={c.id} className={cat === c.id ? 'on' : ''} onClick={() => setCat(c.id)}>{c.label}</button>)}
        </div>
      </div>
      <div className="tgrid">
        {topics.map((t) => {
          const p = topicProgress(t.id);
          const Wrap = t.available ? Link : 'div';
          return (
            <Wrap key={t.id} {...(t.available ? { to: `/app/topic/${t.id}` } : {})} className={`tcard ${t.available ? '' : 'soon'}`} style={{ '--c': t.color }}>
              <div className="tcard-top"><span className="tcard-i">{t.icon}</span>{t.available ? <span className="tcard-cat">{catalog.categories.find((c) => c.id === t.category)?.label}</span> : <span className="tag">Coming soon</span>}</div>
              <h4>{t.title}</h4>
              <p>{t.desc}</p>
              {t.available && <div className="tcard-f"><span>{t.lectures.length} lectures</span><span>{p.pct}%</span><div className="bar"><i style={{ width: `${p.pct}%` }} /></div></div>}
            </Wrap>
          );
        })}
        {!topics.length && <p className="muted">Kuch nahi mila. Doosra keyword try karo.</p>}
      </div>
    </Sheet>
  );
}

export function TopicSheet() {
  const { tid } = useParams();
  const { topicById, done, topicProgress, progress } = useStore();
  const t = topicById[tid];
  if (!t || !t.available) return <Sheet title="Topic not found"><p className="muted">Ye topic abhi available nahi hai.</p></Sheet>;
  const p = topicProgress(tid);
  const nextL = t.lectures.find((l) => !done.has(`${tid}/${l.id}`)) || t.lectures[0];
  let lastPart = null;
  const mins = t.lectures.reduce((a, l) => a + (l.minutes || 0), 0);
  return (
    <Sheet title={`${t.icon}  ${t.title}`} sub={t.desc} wide>
      <div className="topic-head" style={{ '--c': t.color }}>
        <div className="th-stats"><span><b>{t.lectures.length}</b> lectures</span><span><Clock size={14} /> ~{Math.round(mins / 60 * 10) / 10}h</span><span><b>{p.pct}%</b> complete</span></div>
        <Link className="btn" to={`/read/${tid}/${nextL.id}`}><Play size={14} /> {p.done ? 'Continue' : 'Start learning'}</Link>
      </div>
      <div className="lec-list">
        {t.lectures.map((l) => {
          const isDone = done.has(`${tid}/${l.id}`);
          const head = l.part && l.part !== lastPart ? <div className="part" key={'p' + l.id}>{l.part}</div> : null;
          lastPart = l.part || lastPart;
          return [head,
            <Link key={l.id} to={`/read/${tid}/${l.id}`} className={`lec ${isDone ? 'done' : ''}`} style={{ '--c': t.color }}>
              <span className="lec-n">{isDone ? <Check size={16} /> : l.n}</span>
              <div><b>{l.title}</b><small>{l.summary}</small></div>
              <span className="lec-m"><Clock size={13} /> {l.minutes}m</span>
              <Chev size={16} />
            </Link>];
        })}
      </div>
    </Sheet>
  );
}

export function GoalsSheet() {
  const { user, setUser, catalog, topicById } = useStore();
  const nav = useNavigate();
  const devFields = (catalog?.fields || []).filter((f) => f.active);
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
    <Sheet title="Tumhe kya banna hai?" sub="Ek roadmap, chaar career paths — dekho kahan tak padhna kaafi hai." wide>
      <div className="fgrid">
        {(catalog?.fields || []).map((f) => (
          <button key={f.id} disabled={!f.active} onClick={() => setSel(f.id)} className={`fcard ${f.active ? '' : 'soon'} ${sel === f.id ? 'on' : ''}`} style={{ '--c': f.color }}>
            <span className="fcard-i">{f.icon}</span>
            <b>{f.title}</b>
            <small>{f.tagline}</small>
            {f.active ? (user.goal === f.id ? <span className="tag live">Your goal</span> : null) : <span className="tag">Coming soon</span>}
          </button>
        ))}
      </div>

      {field && (
        <div className="road" style={{ '--c': field.color }}>
          <div className="road-h">
            <div>
              <p className="eyebrow">Roadmap for</p>
              <h3>{field.icon} {field.title}</h3>
              <p className="muted">{field.tagline}</p>
            </div>
            <button className="btn" disabled={saving || user.goal === field.id} onClick={setGoal}>{user.goal === field.id ? <><Check size={16} /> Current goal</> : <><Target size={16} /> Make this my goal</>}</button>
          </div>
          <div className="legend">{devFields.map((f) => <span key={f.id} style={{ '--c': f.color }} className={f.id === sel ? 'on' : ''}><i />{f.title}</span>)}<small>● required &nbsp; ○ bonus</small></div>

          <ol className="timeline">
            {rows.map((t) => {
              const req = field.topics.includes(t.id), bonus = (field.bonus || []).includes(t.id);
              const milestones = devFields.filter((f) => lastOf(f) === t.order);
              const Row = t.available ? Link : 'div';
              return (
                <li key={t.id} className={req ? 'req' : bonus ? 'bonus' : 'off'}>
                  <Row {...(t.available ? { to: `/app/topic/${t.id}` } : {})} className="tl-row" style={{ '--c': t.color }}>
                    <span className="tl-dot">{req ? <Check size={13} /> : ''}</span>
                    <span className="tl-i">{t.icon}</span>
                    <div><b>{t.title}</b><small>{t.available ? `${t.lectures.length} lectures` : 'Coming soon'}{bonus && ' · bonus'}</small></div>
                    <span className="dots-f">{devFields.map((f) => <i key={f.id} style={{ '--c': f.color }} className={f.topics.includes(t.id) ? 'full' : (f.bonus || []).includes(t.id) ? 'ring' : ''} />)}</span>
                  </Row>
                  {milestones.map((m) => (
                    <div key={m.id} className={`mile ${m.id === sel ? 'on' : ''}`} style={{ '--c': m.color }}>
                      <span>🚩</span><div><b>{m.title}</b> — yahan tak kaafi hai<small>{m.readyNote}</small></div>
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
      <div className="bg-orbs dim" aria-hidden><i /><i /><i /></div>
      <Topbar />
      <Dashboard />
      <Outlet />
      <Dock />
    </div>
  );
}
