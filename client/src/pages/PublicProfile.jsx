import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { api } from '../lib/api.js';
import { useStore } from '../lib/store.jsx';
import Logo from '../components/Logo.jsx';
import Loader from '../components/Loader.jsx';
import ThemeToggle from '../components/ThemeToggle.jsx';
import { Arrow, Check, Copy, Cup, Flame, Lock } from '../components/Icons.jsx';
import Badge, { TierDots } from '../components/Badge.jsx';
import './profile.css';
import { certSvg, svgUrl, formatDate, siteUrl, linkedinShareUrl } from '../lib/certificate.js';

const profileUrl = (h) => `${siteUrl()}/u/${h}`;
const LEVEL = { easy: 'Easy', medium: 'Medium', hard: 'Hard' };

// ---------- settings: switch the profile on and choose the link ----------

export function PublicSection() {
  const { user } = useStore();
  const [s, setS] = useState(null);       // what is saved
  const [handle, setHandle] = useState('');
  const [headline, setHeadline] = useState('');
  const [check, setCheck] = useState(null); // { ok, reason }
  const [state, setState] = useState({ busy: false, msg: '', bad: false });
  const [copied, setCopied] = useState(false);
  const { hash } = useLocation();
  useEffect(() => { if (s && hash === '#public') setTimeout(() => document.getElementById('public')?.scrollIntoView({ block: 'start', behavior: 'smooth' }), 250); }, [hash, !!s]);

  useEffect(() => { api.get('/api/profile/me').then((r) => { setS(r); setHandle(r.handle || r.suggestion); setHeadline(r.headline); }).catch(() => {}); }, []);

  // Is the link free? Ask a moment after typing stops.
  useEffect(() => {
    const h = handle.trim().toLowerCase();
    if (!s || !h || h === s.handle) { setCheck(null); return; }
    let live = true;
    const t = setTimeout(() => api.get(`/api/profile/check?handle=${encodeURIComponent(h)}`).then((r) => live && setCheck(r)).catch(() => {}), 350);
    return () => { live = false; clearTimeout(t); };
  }, [handle, s]);

  if (!s) return null;
  const dirty = handle.trim().toLowerCase() !== s.handle || headline.trim() !== s.headline;
  const save = async (patch = {}) => {
    setState({ busy: true, msg: '', bad: false });
    try {
      const r = await api.put('/api/profile/me', { handle: handle.trim().toLowerCase(), headline: headline.trim(), ...patch });
      setS((x) => ({ ...x, ...r })); setHandle(r.handle); setCheck(null);
      setState({ busy: false, msg: 'Saved', bad: false });
    } catch (e) { setState({ busy: false, msg: e.message, bad: true }); }
  };
  const url = s.handle ? profileUrl(s.handle) : '';
  const copy = async () => { try { await navigator.clipboard.writeText(url); } catch { /* ignore */ } setCopied(true); setTimeout(() => setCopied(false), 1600); };
  const post = `My JobReadyU profile: badges, study streak, verified certificates and finished projects, all in one link.\n${url}\n\n#JobReadyU #LearningInPublic`;

  return (
    <section className="pf-sec" id="public">
      <h3>Public profile</h3>
      <p className="hb-sub">One link for your resume, LinkedIn or a message to a recruiter. It shows your verified certificates, finished projects and skills.</p>

      <div className="hb-row">
        <div><b>Make my profile public</b><small>Off by default. Switch it off any time and the link stops working.</small></div>
        <button type="button" role="switch" aria-checked={s.public} aria-label="Public profile" className={`sw ${s.public ? 'on' : ''}`} disabled={state.busy} onClick={() => save({ public: !s.public })}><i /></button>
      </div>

      <label className="field pp-handle">
        <span>Your link</span>
        <div className="pp-url"><small>{siteUrl().replace(/^https?:\/\//, '')}/u/</small><input value={handle} onChange={(e) => { setHandle(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '')); setState({ busy: false, msg: '', bad: false }); }} maxLength={30} placeholder="your-name" aria-label="Profile link" autoCapitalize="none" spellCheck="false" /></div>
        {check && <small className={check.ok ? 'pp-ok' : 'pp-bad'}>{check.ok ? 'This link is free.' : check.reason}</small>}
      </label>
      <label className="field">
        <span>One line about you <em>optional</em></span>
        <input value={headline} onChange={(e) => { setHeadline(e.target.value); setState({ busy: false, msg: '', bad: false }); }} maxLength={120} placeholder="Final-year CS student building full stack apps" />
      </label>

      <div className="hb-actions">
        <button type="button" className="btn" onClick={() => save()} disabled={state.busy || !dirty || (check && !check.ok)}>{state.busy ? 'Saving...' : 'Save'}</button>
        {state.msg && <span className={state.bad ? 'err' : 'pf-ok'} role="status">{!state.bad && <Check size={15} />} {state.msg}</span>}
      </div>

      {s.public && s.handle && (
        <div className="pp-live">
          <p><b>Your profile is live.</b> <a href={`/p/${s.handle}`} target="_blank" rel="noreferrer">{url.replace(/^https?:\/\//, '')}</a></p>
          <div className="pp-btns">
            <button type="button" className="btn ghost sm" onClick={copy}>{copied ? <><Check size={14} /> Copied</> : <><Copy size={14} /> Copy link</>}</button>
            <a className="btn ghost sm" href={`/p/${s.handle}`} target="_blank" rel="noreferrer">Preview</a>
            <a className="btn ghost sm" href={linkedinShareUrl(post)} target="_blank" rel="noreferrer">Share on LinkedIn</a>
          </div>
          <p className="pp-resume"><b>Put it on your resume.</b> Recruiters can click it and see your badges, streak and verified certificates. <Link to="/resume/builder">Open the resume builder</Link>, your link is one tap away.</p>
        </div>
      )}
      <BadgeShelf />
      <p className="pp-note">Shown: your name, this line, certificates, finished projects, skills from topics you studied, and study stats. <b>Never shown:</b> your email, phone, city or anything else in the form above.</p>
    </section>
  );
}

// ---------- the owner's badge shelf: earned ones lit, locked ones with how far along you are ----------

const RANK = { emerald: 0, special: 1, gold: 2, silver: 3, bronze: 4, locked: 5 };
const byRank = (a, b) => RANK[a.palette] - RANK[b.palette];

function BadgeShelf() {
  const [d, setD] = useState(null);
  useEffect(() => { api.get('/api/profile/badges').then(setD).catch(() => {}); }, []);
  if (!d) return null;
  const earned = d.badges.filter((b) => b.earned).length;
  return (
    <div className="bs">
      <div className="bs-h"><h4>Your badges</h4><span>{earned} of {d.badges.length} earned</span></div>
      <LevelBar level={d.level} />
      <div className="bs-grid">
        {[...d.badges].sort(byRank).map((b) => (
          <div key={b.id} className={`bs-i ${b.earned ? 'on' : ''}`}>
            <Badge b={b} size={72} />
            <b>{b.earned ? b.name : '???'}</b>
            {b.earned && <TierDots b={b} />}
            <small>{b.next ? b.next.need : b.earned ? 'Top tier reached' : b.need}</small>
            {b.next && <span className="bs-bar" aria-label={`${b.have} of ${b.goal}`}><i style={{ width: `${Math.min(100, Math.round((b.have / b.goal) * 100))}%` }} /></span>}
            {b.next && <em>{b.have} / {b.goal} {b.unit}</em>}
          </div>
        ))}
      </div>
    </div>
  );
}

function LevelBar({ level }) {
  return (
    <div className="lv-bar">
      <b>Level {level.n} <span>{level.name}</span></b>
      <span className="lv-track"><i style={{ width: `${level.pct}%` }} /></span>
      <small>{level.to ? `${level.points} / ${level.to} points to the next level` : `${level.points} points. Top level reached.`}</small>
    </div>
  );
}

// ---------- the page a recruiter sees ----------

function CertThumb({ c, name }) {
  const url = useMemo(() => svgUrl(certSvg({ name, role: c.role, date: c.issuedAt, id: c.id, lectures: c.lectures, topics: c.topics })), [c, name]);
  return <img src={url} alt={`Certificate: ${c.role}`} width="1600" height="1131" loading="lazy" />;
}

// Numbers count up once when the page opens (not for people who asked for less motion).
function CountUp({ n }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!n || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) { setV(n); return; }
    let raf, t0;
    const tick = (t) => { t0 ??= t; const k = Math.min(1, (t - t0) / 900); setV(Math.round(n * (1 - (1 - k) ** 3))); if (k < 1) raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [n]);
  return <>{v}</>;
}

const lvl = (n) => (n < 0 ? -1 : n === 0 ? 0 : n < 3 ? 1 : n < 6 ? 2 : n < 10 ? 3 : 4);
const dayName = (iso, n) => `${n} ${n === 1 ? 'thing' : 'things'} finished on ${new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })}`;

export function Heat({ heat }) {
  const cells = heat.days.map((n, i) => { const d = new Date(`${heat.start}T00:00:00Z`); d.setUTCDate(d.getUTCDate() + i); return [d.toISOString().slice(0, 10), n]; });
  return (
    <div className="hm" role="img" aria-label="Study activity over the last 20 weeks">
      {cells.map(([d, n]) => <i key={d} className={`l${lvl(n)}`} title={n > 0 ? dayName(d, n) : undefined} />)}
    </div>
  );
}

function Ring({ level, name }) {
  const R = 46, C = 2 * Math.PI * R;
  return (
    <div className="pv-av">
      <svg viewBox="0 0 100 100" aria-hidden><circle cx="50" cy="50" r={R} className="t" /><circle cx="50" cy="50" r={R} className="v" strokeDasharray={C} strokeDashoffset={C * (1 - level.pct / 100)} transform="rotate(-90 50 50)" /></svg>
      <span>{(name || '?').trim()[0]?.toUpperCase()}</span>
      <em>Lv {level.n}</em>
    </div>
  );
}

function Share({ url, name }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => { try { await navigator.clipboard.writeText(url); } catch { /* ignore */ } setCopied(true); setTimeout(() => setCopied(false), 1600); };
  const text = `${name} on JobReadyU: badges, study streak and verified certificates.\n${url}`;
  return (
    <div className="pv-share">
      <button type="button" className="btn ghost sm" onClick={copy}>{copied ? <><Check size={14} /> Copied</> : <><Copy size={14} /> Copy link</>}</button>
      <a className="btn ghost sm" href={linkedinShareUrl(text)} target="_blank" rel="noreferrer">LinkedIn</a>
      <a className="btn ghost sm" href={`https://wa.me/?text=${encodeURIComponent(text)}`} target="_blank" rel="noreferrer">WhatsApp</a>
    </div>
  );
}

export function ProfilePage() {
  const { handle } = useParams();
  const [p, setP] = useState(null);
  const [bad, setBad] = useState(false);
  const [sel, setSel] = useState(null);
  useEffect(() => { setP(null); setBad(false); setSel(null); api.get(`/api/profile/u/${encodeURIComponent(handle)}`).then(setP).catch(() => setBad(true)); }, [handle]);
  useEffect(() => { if (p) document.title = `${p.name} | JobReadyU profile`; return () => { document.title = 'JobReadyU'; }; }, [p]);

  const groups = useMemo(() => {
    const m = new Map();
    for (const s of p?.skills || []) (m.get(s.category) || m.set(s.category, []).get(s.category)).push(s.name);
    return [...m];
  }, [p]);
  const badges = useMemo(() => [...(p?.badges || [])].sort(byRank), [p]);
  const first = p?.name.split(' ')[0];
  const since = p && new Date(p.joined).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
  const active = p?.heat.days.filter((n) => n > 0).length || 0;

  return (
    <main className="pv">
      <div className="pv-glow" aria-hidden />
      <header className="vf-h pv-top"><Logo size={24} /><ThemeToggle /></header>
      {!p && !bad && <Loader />}
      {bad && (
        <section className="vf-card bad">
          <h1>This profile is not available</h1>
          <p className="muted">It may be private, or the link has a typing mistake.</p>
          <Link to="/" className="btn">Go to JobReadyU</Link>
        </section>
      )}
      {p && (
        <div className="pv-body">
          <section className="pv-hero">
            <Ring level={p.level} name={p.name} />
            <div className="pv-id">
              <p className="pv-ver"><Check size={13} /> Verified by JobReadyU</p>
              <h1>{p.name}</h1>
              {p.headline && <p className="pv-line">{p.headline}</p>}
              <div className="pv-tags">
                <span className="pv-lv">Level {p.level.n} · {p.level.name}</span>
                {p.goal && <span className="chip live">Working towards: {p.goal}</span>}
                <span className="pv-since">Learning since {since}</span>
              </div>
            </div>
            <Share url={profileUrl(p.handle)} name={p.name} />
          </section>

          <ul className="pv-stats">
            <li className="hot"><b><Flame size={20} /> <CountUp n={p.stats.streak} /></b><span>day streak now</span><small>Best: {p.stats.bestStreak}</small></li>
            <li><b><CountUp n={p.stats.daysStudied} /></b><span>days studied</span></li>
            <li><b><CountUp n={p.stats.lectures} /></b><span>lectures done</span></li>
            <li><b><CountUp n={p.projects.length} /></b><span>{p.projects.length === 1 ? 'project built' : 'projects built'}</span></li>
            <li><b><CountUp n={p.certificates.length} /></b><span>{p.certificates.length === 1 ? 'certificate' : 'certificates'}</span></li>
          </ul>

          <section className="pv-card">
            <div className="pv-h"><h2>Badges</h2><span>{p.badges.length} of {p.badgeTotal} earned</span></div>
            {badges.length > 0 ? (
              <>
                <div className="pv-badges">
                  {badges.map((b, i) => (
                    <button type="button" key={b.id} className={`pv-b ${sel === b.id ? 'sel' : ''}`} style={{ '--i': i }} onClick={() => setSel(sel === b.id ? null : b.id)} aria-pressed={sel === b.id}>
                      <Badge b={b} size={92} />
                      <b>{b.name}</b>
                      <small>{b.tierName}</small>
                    </button>
                  ))}
                </div>
                <p className="pv-cap" aria-live="polite">{sel ? <><b>{badges.find((b) => b.id === sel)?.name}.</b> {badges.find((b) => b.id === sel)?.need}.</> : 'Tap a badge to see how it was earned.'}</p>
              </>
            ) : <p className="muted pv-none"><Lock size={15} /> {first} has not earned a badge yet. The first one is a few lectures away.</p>}
          </section>

          <section className="pv-card">
            <div className="pv-h"><h2>Study activity</h2><span>{active} active {active === 1 ? 'day' : 'days'} in the last 20 weeks</span></div>
            <Heat heat={p.heat} />
            <div className="hm-key" aria-hidden>Less <i className="l0" /><i className="l1" /><i className="l2" /><i className="l3" /><i className="l4" /> More</div>
          </section>

          {p.certificates.length > 0 && (
            <section className="pv-sec">
              <h2>Verified certificates</h2>
              <div className="pp-certs">
                {p.certificates.map((c) => (
                  <Link key={c.id} to={`/verify/${c.id}`} className="pp-cert">
                    <CertThumb c={c} name={p.name} />
                    <div><b>{c.role}</b><small>{formatDate(c.issuedAt)} · {c.lectures} lectures</small><span className="pp-ver"><Check size={12} /> Verify this certificate</span></div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {p.projects.length > 0 && (
            <section className="pv-sec">
              <h2>Finished projects</h2>
              <div className="pp-projects">
                {p.projects.map((x) => (
                  <article key={x.id}>
                    <div className="pp-ph"><h3>{x.title}</h3><span className={`pp-lv ${x.level}`}>{LEVEL[x.level] || x.level}</span></div>
                    <p>{x.summary}</p>
                    {x.stack && <div className="pp-chips">{x.stack.split(', ').map((s) => <span key={s}>{s}</span>)}</div>}
                  </article>
                ))}
              </div>
            </section>
          )}

          {groups.length > 0 && (
            <section className="pv-sec">
              <h2>Skills</h2>
              <p className="muted pp-sub">From topics {first} has worked through on JobReadyU.</p>
              <div className="pp-skills">{groups.map(([cat, names]) => <div key={cat}><small>{cat}</small><div className="pp-chips">{names.map((n) => <span key={n}>{n}</span>)}</div></div>)}</div>
            </section>
          )}

          {!p.certificates.length && !p.projects.length && !groups.length && <p className="muted pp-empty"><Cup size={16} /> {first} has just started. Certificates, projects and skills will appear here as they are earned.</p>}

          <p className="pv-trust"><Check size={14} /> Everything on this page was earned inside JobReadyU. Nothing is typed in by hand, and every certificate can be verified.</p>

          <section className="vf-cta">
            <h2>Get a profile like {first}'s</h2>
            <p className="muted">Pick a role, learn with in-depth notes, practise, build projects and collect badges. Free to start, and your profile link goes straight on your resume.</p>
            <Link to="/login" className="btn lg">Start your roadmap <Arrow size={16} /></Link>
          </section>
        </div>
      )}
    </main>
  );
}
