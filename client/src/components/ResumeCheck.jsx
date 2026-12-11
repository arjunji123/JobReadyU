import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { api, uploadResume } from '../lib/api.js';
import { ROLES, tone, stash, takeStash } from '../lib/resume.js';
import { Upload, Check, Warn, Lock, Arrow, FileText, X } from './Icons.jsx';

const still = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

// The number counts up and the ring fills, so the score arrives rather than just appearing.
function Ring({ score }) {
  const [n, setN] = useState(still() ? score : 0);
  useEffect(() => {
    if (still()) return setN(score);
    let raf, t0;
    const step = (t) => { t0 ??= t; const k = Math.min(1, (t - t0) / 1400); setN(Math.round(score * (1 - Math.pow(1 - k, 3)))); if (k < 1) raf = requestAnimationFrame(step); };
    const wait = setTimeout(() => { raf = requestAnimationFrame(step); }, 350);
    return () => { clearTimeout(wait); cancelAnimationFrame(raf); };
  }, [score]);
  const r = 52, c = 2 * Math.PI * r;
  return (
    <div className={`rc-ring ${tone(score)}`} role="img" aria-label={`Score ${score} out of 100`}>
      <svg viewBox="0 0 120 120"><circle cx="60" cy="60" r={r} className="t" /><circle cx="60" cy="60" r={r} className="v" strokeDasharray={c} strokeDashoffset={c * (1 - n / 100)} /></svg>
      <b>{n}</b><small>out of 100</small>
    </div>
  );
}

// A few lines that appear one after another while the file is read, so the wait feels like work being done.
function Scan({ steps, ms = 900 }) {
  const [at, setAt] = useState(0);
  useEffect(() => { const t = setInterval(() => setAt((x) => Math.min(x + 1, steps.length)), ms); return () => clearInterval(t); }, []);
  return (
    <div className="rc-scan" role="status" aria-live="polite">
      <div className="rc-scan-bar"><i /></div>
      <ul>{steps.slice(0, Math.min(at + 1, steps.length)).map((t, k) => <li key={k} className={k < at ? 'done' : 'now'}>{k < at ? <Check size={15} /> : <span className="rc-spin" />}{t}</li>)}</ul>
    </div>
  );
}

const Status = ({ s }) => <i className={`rc-st ${s}`} aria-label={s}>{s === 'pass' ? <Check size={13} /> : s === 'fail' ? <X size={13} /> : <Warn size={13} />}</i>;

function Issue({ i }) {
  return (
    <li className={`rc-issue ${i.severity}`}>
      <div className="rc-issue-h"><span className="rc-sev">{i.severity === 'high' ? 'Fix first' : i.severity === 'med' ? 'Should fix' : 'Nice to fix'}</span>{i.points > 0 && <span className="rc-pts">+{Math.ceil(i.points)} pts</span>}</div>
      <b>{i.title}</b>
      <p>{i.why}</p>
      <p className="fix"><em>Fix:</em> {i.fix}</p>
      {i.examples?.length > 0 && <ul className="rc-ex">{i.examples.map((e, k) => <li key={k}>{e}</li>)}</ul>}
    </li>
  );
}

function JobMatch({ jd }) {
  const row = (r) => <li key={r.name} className={r.status}><Status s={r.status === 'matched' ? 'pass' : r.status === 'listed' ? 'warn' : 'fail'} />{r.name}{r.status === 'listed' && <small> listed only</small>}</li>;
  return (
    <section className="rc-card">
      <h3>Match with this job <span className={`rc-chip ${tone(jd.rate)}`}>{jd.rate}%</span></h3>
      <p className="muted">Hard skills the job asks for count the most. A skill that is only in your Skills list counts less than one you show in a project.</p>
      {jd.required.length > 0 && <><h4>Required skills</h4><ul className="rc-kw">{jd.required.map(row)}</ul></>}
      {jd.optional.length > 0 && <><h4>Nice to have</h4><ul className="rc-kw">{jd.optional.map(row)}</ul></>}
      {jd.title && <p className="rc-line"><Status s={jd.title.matched >= 0.6 ? 'pass' : jd.title.matched > 0 ? 'warn' : 'fail'} />Job title "{jd.title.jd}" {jd.title.matched >= 0.6 ? 'appears in your resume' : 'is not clearly in your resume. If it is honest, use the same title in your summary.'}</p>}
      {jd.years.needed != null && <p className="rc-line"><Status s={jd.years.have >= jd.years.needed ? 'pass' : 'warn'} />Asks for {jd.years.needed}+ years. Your dated experience adds up to about {jd.years.have}.</p>}
      {jd.degree.asked && <p className="rc-line"><Status s={jd.degree.have ? 'pass' : 'fail'} />A degree is asked for. {jd.degree.have ? 'Yours is listed.' : 'None found in your Education section.'}</p>}
      {jd.soft.length > 0 && <><h4>Soft skills mentioned</h4><ul className="rc-kw">{jd.soft.map((s) => <li key={s.name} className={s.status}><Status s={s.status === 'matched' ? 'pass' : 'warn'} />{s.name}</li>)}</ul></>}
      {jd.other.length > 0 && <><h4>Words the job repeats that you never use</h4><p className="rc-other">{jd.other.map((o) => <span key={o.word}>{o.word}</span>)}</p></>}
    </section>
  );
}

export default function ResumeCheck({ user, onBuild }) {
  const [file, setFile] = useState(null);
  const [text, setText] = useState('');
  const [paste, setPaste] = useState(false);
  const [jd, setJd] = useState('');
  const [role, setRole] = useState('fullstack');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [res, setRes] = useState(null);
  const [over, setOver] = useState(false);
  const [rt, setRt] = useState('overview');
  const [edit, setEdit] = useState(true);
  const [steps, setSteps] = useState(null);
  const [fresh, setFresh] = useState(false);
  const inp = useRef(null);
  const out = useRef(null);

  const run = async (o = {}) => {
    const f = o.file ?? file, t = o.text ?? text, j = o.jd ?? jd, r = o.role ?? role;
    setErr('');
    if (!f && !(t || '').trim()) return setErr('Add a resume first: drop a PDF or Word file, or paste the text.');
    const list = ['Opening your file', 'Reading your sections and contact details', 'Checking every bullet point', 'Spotting skills and keywords', ...(j.trim() ? ['Matching against the job description'] : []), 'Working out your score'];
    setBusy(true); setSteps(list);
    const ms = still() ? 0 : 850, hold = new Promise((ok) => setTimeout(ok, ms * list.length + 500));
    try {
      const [d] = await Promise.all([f ? uploadResume(f, { role: r, jd: j }) : api.post(`/api/resume/analyze?role=${encodeURIComponent(r)}`, { text: t, jd: j }), hold]);
      setRes(d); setRt('overview'); setEdit(false); setFresh(true); setTimeout(() => setFresh(false), 3200); setTimeout(() => out.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
    } catch (e) { setErr(e.message + (e.data?.detail ? ` (${e.data.detail})` : '')); } finally { setBusy(false); setSteps(null); }
  };

  // Someone who checked before signing up gets their full report straight away.
  useEffect(() => {
    if (!user) return;
    const s = takeStash();
    if (s?.text) { setText(s.text); setPaste(true); setJd(s.jd || ''); setRole(s.role || 'fullstack'); run({ text: s.text, file: null, jd: s.jd || '', role: s.role || 'fullstack' }); }
  }, [user?.id]);

  const pick = (f) => {
    if (!f) return;
    if (f.size > 3 * 1024 * 1024) return setErr('That file is over 3 MB. Export a smaller PDF.');
    if (!/\.(pdf|docx)$/i.test(f.name)) return setErr('Please use a PDF or a Word (.docx) file. Older .doc files: save as PDF first.');
    setErr(''); setFile(f); setText(''); setPaste(false);
  };

  const gate = () => stash({ text: res.text, jd, role });
  const locked = res?.locked;
  const gain = res ? Math.min(100 - res.score, Math.round(res.issues.slice(0, 3).reduce((n, i) => n + (i.points || 0), 0))) : 0;
  const tabs = res ? [['overview', 'Overview'], ...(!locked && res.issues.length > 3 ? [['fixes', `All fixes (${res.issues.length})`]] : []), ...(!locked && res.jd ? [['job', `Job match ${res.jd.rate}%`]] : []), ...(!locked && res.bullets.length ? [['bullets', 'Bullets']] : []), ['parser', 'What a parser sees']] : [];

  return (
    <div className="rc">
      {res && !edit && (
        <div className="rc-sum">
          <span className="rc-sum-t"><FileText size={16} /> <b>{file ? file.name : 'Pasted text'}</b> · {ROLES.find(([k]) => k === role)?.[1]}{jd.trim() ? ' · with job description' : ''}</span>
          <button className="rc-link" onClick={() => setEdit(true)}>Check another or change details</button>
        </div>
      )}
      {busy && steps && <Scan steps={steps} ms={still() ? 1 : 850} />}
      <div className="rc-form" hidden={busy || (!!res && !edit)}>
        <div
          className={`rc-drop ${over ? 'over' : ''} ${file ? 'has' : ''}`}
          onDragOver={(e) => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)}
          onDrop={(e) => { e.preventDefault(); setOver(false); pick(e.dataTransfer.files[0]); }}
          onClick={() => inp.current?.click()} role="button" tabIndex={0}
          onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && inp.current?.click()}
        >
          <input ref={inp} type="file" accept=".pdf,.docx,application/pdf" hidden onChange={(e) => pick(e.target.files[0])} />
          {file ? <><FileText size={30} /><b>{file.name}</b><small>{Math.round(file.size / 1024)} KB. Click to choose another.</small></>
            : <><Upload size={30} /><b>Drop your resume here</b><small>PDF or Word (.docx), up to 3 MB. Or click to browse.</small></>}
        </div>
        <button type="button" className="rc-link" onClick={() => { setPaste(!paste); setFile(null); }}>{paste ? 'Hide pasted text' : 'No file? Paste the text instead'}</button>
        {paste && <textarea className="rc-text" rows={9} value={text} onChange={(e) => setText(e.target.value)} placeholder="Paste your resume text here" aria-label="Resume text" />}
        <div className="rc-row">
          <label>Target role
            <select value={role} onChange={(e) => setRole(e.target.value)}>{ROLES.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
          </label>
        </div>
        <label className="rc-jd">Job description <small>(optional, for a match score)</small>
          <textarea rows={4} value={jd} onChange={(e) => setJd(e.target.value)} placeholder="Paste the job posting here to see which keywords you match and which you miss" />
        </label>
        {err && <p className="rc-err" role="alert">{err}</p>}
        <button type="button" className="btn lg rc-go" onClick={() => run()} disabled={busy}>{busy ? 'Reading your resume…' : 'Check my resume'} {!busy && <Arrow size={17} />}</button>
        <p className="rc-priv"><Lock size={13} /> Free. Your file is read in memory and not stored.</p>
      </div>

      {res && (
        <div className={`rc-out ${fresh ? 'fresh' : ''}`} ref={out}>
          <section className="rc-top">
            <Ring score={res.score} />
            <div>
              <h2>{res.band.label}</h2>
              <p>{res.band.line}</p>
              {res.previous != null && res.previous !== res.score && <p className={`rc-delta ${res.score > res.previous ? 'up' : 'down'}`}>{res.score > res.previous ? '▲' : '▼'} {Math.abs(res.score - res.previous)} points {res.score > res.previous ? 'up' : 'down'} since your last check ({res.previous})</p>}
              {gain >= 3 && <p className="rc-gain">Fixing the top {Math.min(3, res.issues.length)} could add about <b>+{gain} points</b>.</p>}
              <p className="muted rc-fine">This is an estimate of how well a parser can read your resume and how strong it is. No outside tool can know the exact score a particular company's system gives.</p>
            </div>
          </section>

          <div className="rc-tabs" role="tablist">{tabs.map(([k, l]) => <button key={k} role="tab" aria-selected={rt === k} className={rt === k ? 'on' : ''} onClick={() => setRt(k)}>{l}</button>)}</div>

          {rt === 'overview' && <>
          <section className="rc-card">
            <h3>Where the points went</h3>
            <ul className="rc-cats">{res.categories.map((c) => (
              <li key={c.id}><div><span>{c.label}</span><b>{Math.round(c.score)}<small>/{c.max}</small></b></div><div className={`rc-bar ${tone(c.score, c.max)}`}><i style={{ width: `${(c.score / c.max) * 100}%` }} /></div>
                {!locked && c.notes?.length > 0 && <details className="rc-det"><summary>What was checked</summary><ul className="rc-notes">{c.notes.map((n, k) => <li key={k}><Status s={n.status === 'info' ? 'warn' : n.status} />{n.text}</li>)}</ul></details>}</li>
            ))}</ul>
          </section>

          <section className="rc-card">
            <h3>{locked ? 'Your top 3 fixes' : 'Fix these first'}</h3>
            {res.issues.length ? <ol className="rc-issues">{res.issues.slice(0, 3).map((i) => <Issue key={i.id} i={i} />)}</ol> : <p>Nothing major found. Nice work.</p>}
            {!locked && res.issues.length > 3 && <button className="rc-more" onClick={() => setRt('fixes')}>See all {res.issues.length} fixes</button>}
          </section>

          </>}

          {locked && rt === 'overview' && (
            <section className="rc-lock">
              <Lock size={22} />
              <h3>Unlock the full report. It is free.</h3>
              <ul>
                {res.hidden.issues > 0 && <li>{res.hidden.issues} more fixes, with examples</li>}
                <li>{res.hidden.bullets ? `A rating for each of your ${res.hidden.bullets} bullet points, with what to change` : 'A line-by-line rating of your bullet points once you add them'}</li>
                <li>What each category checked, line by line</li>
                {res.hidden.jd && <li>The full job-match report: every keyword matched and missed</li>}
                <li>The resume builder with ATS-safe templates and a live score</li>
              </ul>
              <Link className="btn lg" to="/login" onClick={gate}>Create a free account <Arrow size={17} /></Link>
              <small>Your result will be waiting after you sign in.</small>
            </section>
          )}

          {rt === 'fixes' && <section className="rc-card"><h3>All fixes</h3><ol className="rc-issues">{res.issues.map((i) => <Issue key={i.id} i={i} />)}</ol></section>}

          {rt === 'job' && res.jd && <JobMatch jd={res.jd} />}

          {rt === 'bullets' && res.bullets.length > 0 && (
            <section className="rc-card">
              <h3>Your bullet points, rated</h3>
              <ul className="rc-bul">{[...res.bullets].sort((a, b) => a.score - b.score).map((b, k) => (
                <li key={k}><span className={`rc-chip ${tone(b.score)}`}>{b.score}</span>
                  <div><p>{b.text}</p>{b.issues.length > 0 && <ul>{b.issues.map((x, j) => <li key={j}>{x.text}</li>)}</ul>}<small>{b.where}</small></div></li>
              ))}</ul>
            </section>
          )}

          {rt === 'parser' && <section className="rc-card">
            <h3>What a parser sees</h3>
            <p className="muted">{res.view.scrambled ? 'Your layout has columns, so the text below is read in a mixed-up order. This is what a basic parser would work with.' : 'This is the text a parser reads, in order. If something important is missing or out of place, that is a problem to fix.'}</p>
            <div className="rc-parsed">
              <p><b>Name</b> {res.parsed.name || <em>not found</em>}</p>
              <p><b>Email</b> {res.parsed.email || <em>not found</em>}</p>
              <p><b>Phone</b> {res.parsed.phone || <em>not found</em>}</p>
              <p><b>Sections</b> {res.parsed.sections.length ? res.parsed.sections.map((s) => s.heading).join(' · ') : <em>none found</em>}</p>
            </div>
            <pre className="rc-pre">{res.view.lines.join('\n')}</pre>
          </section>}

          {!locked && onBuild && <div className="rc-cta"><button className="btn lg" onClick={() => onBuild(text, file)}>Fix it in the builder <Arrow size={17} /></button></div>}
        </div>
      )}
    </div>
  );
}
