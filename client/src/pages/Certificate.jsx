import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../lib/api.js';
import { useStore } from '../lib/store.jsx';
import { Sheet } from './AppShell.jsx';
import TechIcon from '../components/TechIcon.jsx';
import Loader from '../components/Loader.jsx';
import Logo from '../components/Logo.jsx';
import { Check, Lock, Copy, Arrow, Chev } from '../components/Icons.jsx';
import { certSvg, svgUrl, downloadPng, postText, linkedinShareUrl, linkedinProfileUrl, certLink, formatDate } from '../lib/certificate.js';

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function CertImage({ data, sample }) {
  const url = useMemo(() => svgUrl(certSvg({ ...data, sample })), [data.name, data.role, data.date, data.id, data.lectures, data.topics, sample]); // eslint-disable-line
  return <img className={'cert-img' + (sample ? ' sample' : '')} src={url} alt={sample ? 'Sample certificate' : `Certificate for ${data.name}`} width="1600" height="1131" />;
}

function useCopy() {
  const [done, setDone] = useState('');
  return [done, async (key, text) => {
    try { await navigator.clipboard.writeText(text); } catch {
      const t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove();
    }
    setDone(key); setTimeout(() => setDone(''), 1800);
  }];
}

function RoleDetail({ role, onChange }) {
  const { user } = useStore();
  const [name, setName] = useState(role.cert?.name || user.name || '');
  const [editing, setEditing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [copied, copy] = useCopy();
  useEffect(() => { setName(role.cert?.name || user.name || ''); setEditing(false); setErr(''); }, [role.id]); // eslint-disable-line

  const cert = role.cert;
  const data = { name: (cert && !editing ? cert.name : name).trim() || 'Your Name', role: role.title, date: cert?.issuedAt || new Date().toISOString(), id: cert?.id || 'JRU-XXXXXXXXXX', lectures: cert?.lectures ?? role.total, topics: cert?.topics ?? role.topics };
  const text = cert ? postText({ role: role.title, id: cert.id, lectures: cert.lectures, topics: cert.topics }) : '';
  const pct = role.total ? Math.round((role.done / role.total) * 100) : 0;

  const save = async (e) => {
    e.preventDefault(); setBusy(true); setErr('');
    try { const r = await api.post('/api/certificates', { fieldId: role.id, name }); onChange(role.id, r.cert); setEditing(false); }
    catch (x) { setErr(x.message); }
    setBusy(false);
  };
  const download = async () => {
    try { await downloadPng(certSvg({ ...data }), `JobReadyU-${slug(role.title)}-certificate.png`); } catch (x) { setErr(x.message); }
  };

  return (
    <div className="cert-detail">
      <CertImage data={data} sample={!cert} />

      {!role.eligible && !cert && (
        <div className="cert-lock">
          <span><Lock size={18} /></span>
          <div>
            <b>Locked: {role.done} of {role.total} lectures done</b>
            <div className="bar"><i style={{ width: `${pct}%` }} /></div>
            <small>Finish every lecture of the {role.title} roadmap and this certificate unlocks, with your name on it.</small>
          </div>
          <Link to="/app/goals" className="btn sm ghost">See roadmap</Link>
        </div>
      )}

      {role.eligible && (!cert || editing) && (
        <form className="cert-claim" onSubmit={save}>
          <p className="eyebrow">{cert ? 'Change the name' : 'You did it. Put your name on it'}</p>
          <label htmlFor="cert-name">Name as it should appear on the certificate</label>
          <div className="cert-row">
            <input id="cert-name" type="text" value={name} maxLength={60} autoComplete="name" placeholder="Your full name" onChange={(e) => setName(e.target.value)} />
            <button className="btn" disabled={busy || name.trim().length < 2}>{busy ? 'Saving…' : cert ? 'Save name' : 'Get my certificate'}</button>
            {editing && <button type="button" className="btn ghost" onClick={() => { setEditing(false); setName(cert.name); }}>Cancel</button>}
          </div>
          {err && <p className="cert-err">{err}</p>}
        </form>
      )}

      <div className="cert-actions">
        <button className="btn" disabled={!cert || editing} onClick={download}>Download image</button>
        <a className={'btn light' + (cert && !editing ? '' : ' off')} aria-disabled={!cert || editing} target="_blank" rel="noopener noreferrer" href={cert ? linkedinShareUrl(text) : undefined}>Share on LinkedIn</a>
        <a className={'btn ghost' + (cert && !editing ? '' : ' off')} aria-disabled={!cert || editing} target="_blank" rel="noopener noreferrer" href={cert ? linkedinProfileUrl({ role: role.title, id: cert.id, issuedAt: cert.issuedAt }) : undefined}>Add to LinkedIn profile</a>
        <button className="btn ghost" disabled={!cert || editing} onClick={() => copy('link', certLink(cert.id))}>{copied === 'link' ? <><Check size={14} /> Copied</> : <><Copy size={14} /> Copy link</>}</button>
        {cert && !editing && <button className="linkish" onClick={() => setEditing(true)}>Change name</button>}
      </div>
      {err && !editing && <p className="cert-err">{err}</p>}

      {cert && !editing && (
        <div className="cert-post">
          <div className="cert-post-h"><b>Your LinkedIn post</b><button className="linkish" onClick={() => copy('post', text)}>{copied === 'post' ? 'Copied' : 'Copy post'}</button></div>
          <pre>{text}</pre>
          <ol>
            <li><b>Download the image</b> above.</li>
            <li>Press <b>Share on LinkedIn</b>. The post opens with this text already written, and your certificate link shows as a preview card.</li>
            <li>Attach the downloaded image to the post if you want the full certificate in the feed, then post.</li>
          </ol>
          <p className="muted">LinkedIn does not allow a site to attach files for you, so the image step is a quick manual one. The link works on its own, and anyone who opens it can verify your certificate.</p>
        </div>
      )}
    </div>
  );
}

export function CertificateSheet() {
  const { user } = useStore();
  const [roles, setRoles] = useState(null);
  const [error, setError] = useState('');
  const [sel, setSel] = useState(null);

  useEffect(() => { api.get('/api/certificates').then((r) => setRoles(r.roles)).catch((e) => setError(e.message)); }, []);
  const sorted = useMemo(() => roles && [...roles].sort((a, b) => (b.id === user.goal) - (a.id === user.goal) || (!!b.cert - !!a.cert) || (b.done / (b.total || 1)) - (a.done / (a.total || 1))), [roles, user.goal]);
  const cur = sorted?.find((r) => r.id === sel) || sorted?.[0];
  const onChange = (id, cert) => setRoles((rs) => rs.map((r) => (r.id === id ? { ...r, cert } : r)));

  return (
    <Sheet title="Your certificates" sub="Finish a role roadmap, put your name on it and share it on LinkedIn." wide>
      {error && <p className="cert-err">{error}</p>}
      {!sorted && !error && <Loader />}
      {sorted && (
        <>
          <ul className="cert-roles">
            {sorted.map((r) => {
              const pct = r.total ? Math.round((r.done / r.total) * 100) : 0;
              return (
                <li key={r.id}>
                  <button className={(cur?.id === r.id ? 'on ' : '') + (r.cert ? 'got' : r.eligible ? 'ready' : '')} onClick={() => setSel(r.id)}>
                    <span className="cr-i"><TechIcon name={r.icon} size={20} /></span>
                    <span className="cr-t"><b>{r.title}</b><small>{r.cert ? 'Certificate earned' : r.eligible ? 'Unlocked, claim it' : `${r.done} of ${r.total} lectures`}</small></span>
                    <span className="cr-s">{r.cert || r.eligible ? <Check size={15} /> : r.id === user.goal ? <em>{pct}%</em> : <Lock size={14} />}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          {cur && <RoleDetail key={cur.id} role={cur} onChange={onChange} />}
        </>
      )}
    </Sheet>
  );
}

// What the shared link opens: anyone can check a certificate here, no login.
export function VerifyPage() {
  const { id } = useParams();
  const [state, setState] = useState({ loading: true });
  useEffect(() => { api.get(`/api/certificates/verify/${encodeURIComponent(id)}`).then((r) => setState({ cert: r.cert })).catch(() => setState({ bad: true })); }, [id]);
  const c = state.cert;
  return (
    <main className="vf">
      <header className="vf-h"><Logo size={24} /></header>
      {state.loading && <Loader />}
      {state.bad && (
        <section className="vf-card bad">
          <h1>We could not find this certificate</h1>
          <p className="muted">Check the code for typing mistakes. Codes look like JRU-ABCD234567.</p>
          <Link to="/" className="btn">Go to JobReadyU</Link>
        </section>
      )}
      {c && (
        <>
          <section className="vf-card">
            <p className="vf-ok"><Check size={15} /> Verified certificate</p>
            <h1>{c.name} completed the {c.role} roadmap</h1>
            <p className="muted">Issued on {formatDate(c.issuedAt)} · {c.lectures} lectures across {c.topics} topics · Code {c.id}</p>
          </section>
          <CertImage data={{ name: c.name, role: c.role, date: c.issuedAt, id: c.id, lectures: c.lectures, topics: c.topics }} />
          <section className="vf-cta">
            <h2>Want one of your own?</h2>
            <p className="muted">JobReadyU gives you a clear roadmap for the role you want, in-depth notes with diagrams, practice, and interview questions with answers.</p>
            <Link to="/login" className="btn lg">Start your roadmap <Arrow size={16} /></Link>
          </section>
        </>
      )}
    </main>
  );
}
