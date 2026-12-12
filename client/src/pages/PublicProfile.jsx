import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { api } from '../lib/api.js';
import { useStore } from '../lib/store.jsx';
import Logo from '../components/Logo.jsx';
import Loader from '../components/Loader.jsx';
import ThemeToggle from '../components/ThemeToggle.jsx';
import { Arrow, Check, Copy, Cup, Flame } from '../components/Icons.jsx';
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
  const post = `I keep my learning, verified certificates and finished projects on my JobReadyU profile: ${url}\n\n#JobReadyU #LearningInPublic`;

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
        </div>
      )}
      <p className="pp-note">Shown: your name, this line, certificates, finished projects, skills from topics you studied, and study stats. <b>Never shown:</b> your email, phone, city or anything else in the form above.</p>
    </section>
  );
}

// ---------- the page a recruiter sees ----------

function CertThumb({ c, name }) {
  const url = useMemo(() => svgUrl(certSvg({ name, role: c.role, date: c.issuedAt, id: c.id, lectures: c.lectures, topics: c.topics })), [c, name]);
  return <img src={url} alt={`Certificate: ${c.role}`} width="1600" height="1131" loading="lazy" />;
}

export function ProfilePage() {
  const { handle } = useParams();
  const [p, setP] = useState(null);
  const [bad, setBad] = useState(false);
  useEffect(() => { setP(null); setBad(false); api.get(`/api/profile/u/${encodeURIComponent(handle)}`).then(setP).catch(() => setBad(true)); }, [handle]);
  useEffect(() => { if (p) document.title = `${p.name} | JobReadyU profile`; return () => { document.title = 'JobReadyU'; }; }, [p]);

  const groups = useMemo(() => {
    const m = new Map();
    for (const s of p?.skills || []) (m.get(s.category) || m.set(s.category, []).get(s.category)).push(s.name);
    return [...m];
  }, [p]);

  return (
    <main className="pp">
      <header className="vf-h pp-top"><Logo size={24} /><ThemeToggle /></header>
      {!p && !bad && <Loader />}
      {bad && (
        <section className="vf-card bad">
          <h1>This profile is not available</h1>
          <p className="muted">It may be private, or the link has a typing mistake.</p>
          <Link to="/" className="btn">Go to JobReadyU</Link>
        </section>
      )}
      {p && (
        <>
          <section className="pp-hero">
            <span className="pp-av" aria-hidden>{(p.name || '?').trim()[0]?.toUpperCase()}</span>
            <div>
              <h1>{p.name}</h1>
              {p.headline && <p className="pp-line">{p.headline}</p>}
              {p.goal && <span className="chip live">Working towards: {p.goal}</span>}
            </div>
          </section>

          <ul className="pp-stats">
            <li><b>{p.certificates.length}</b><span>{p.certificates.length === 1 ? 'certificate' : 'certificates'}</span></li>
            <li><b>{p.projects.length}</b><span>{p.projects.length === 1 ? 'project finished' : 'projects finished'}</span></li>
            <li><b>{p.stats.lectures}</b><span>lectures completed</span></li>
            <li><b>{p.stats.daysStudied}</b><span>days studied</span></li>
            <li><b><Flame size={16} /> {p.stats.bestStreak}</b><span>best streak</span></li>
          </ul>

          {p.certificates.length > 0 && (
            <section className="pp-sec">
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
            <section className="pp-sec">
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
            <section className="pp-sec">
              <h2>Skills</h2>
              <p className="muted pp-sub">From topics {p.name.split(' ')[0]} has worked through on JobReadyU.</p>
              <div className="pp-skills">{groups.map(([cat, names]) => <div key={cat}><small>{cat}</small><div className="pp-chips">{names.map((n) => <span key={n}>{n}</span>)}</div></div>)}</div>
            </section>
          )}

          {!p.certificates.length && !p.projects.length && !groups.length && <p className="muted pp-empty"><Cup size={16} /> {p.name.split(' ')[0]} has just started. Certificates, projects and skills will appear here as they are earned.</p>}

          <section className="vf-cta">
            <h2>Build a profile like this</h2>
            <p className="muted">Pick a role, learn with in-depth notes, practise, build projects and earn a certificate. Free to start.</p>
            <Link to="/login" className="btn lg">Start your roadmap <Arrow size={16} /></Link>
          </section>
        </>
      )}
    </main>
  );
}
