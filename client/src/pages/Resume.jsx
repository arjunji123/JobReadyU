import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../lib/api.js';
import { useStore } from '../lib/store.jsx';
import { Sheet } from './AppShell.jsx';
import ResumeCheck from '../components/ResumeCheck.jsx';
import { tone } from '../lib/resume.js';
import { Arrow } from '../components/Icons.jsx';

export function ResumeSheet() {
  const { user } = useStore();
  const nav = useNavigate();
  const [tab, setTab] = useState('check');
  const [hist, setHist] = useState(null);
  useEffect(() => { api.get('/api/resume').then((r) => setHist(r)).catch(() => setHist({ history: [] })); }, [tab]);

  // Turn a checked file or pasted text into builder data, then open the builder.
  const build = async (text, file) => {
    try {
      let r;
      if (file) { const res = await fetch('/api/resume/import', { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/octet-stream' }, body: file }); r = await res.json(); if (!res.ok) throw new Error(r.error); }
      else r = await api.post('/api/resume/import', { text });
      sessionStorage.setItem('jru_resume_import', JSON.stringify(r.data));
    } catch { /* open an empty builder instead */ }
    nav('/resume/builder');
  };
  const h = hist?.history || [];
  return (
    <Sheet title="Resume" sub="Check how an ATS reads your resume, then build a better one. Free." wide>
      <div className="rs-tabs" role="tablist">
        <button className={tab === 'check' ? 'on' : ''} onClick={() => setTab('check')}>ATS check</button>
        <button className={tab === 'history' ? 'on' : ''} onClick={() => setTab('history')}>My scores{h.length ? ` (${h.length})` : ''}</button>
        <Link to="/resume/builder" className="rs-build">Open the builder <Arrow size={15} /></Link>
      </div>
      {tab === 'check' && <ResumeCheck user={user} onBuild={build} />}
      {tab === 'history' && (h.length ? <ul className="rs-hist">{h.map((x, i) => <li key={i}><span className={`rc-chip big ${tone(x.score)}`}>{x.score}</span><div><b>{x.target || 'General'}</b><small>{new Date(x.created_at).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}{x.jd_rate != null ? ` · job match ${x.jd_rate}%` : ''}</small></div>{i < h.length - 1 && <em className={x.score >= h[i + 1].score ? 'up' : 'down'}>{x.score - h[i + 1].score >= 0 ? '+' : ''}{x.score - h[i + 1].score}</em>}</li>)}</ul> : <p className="muted">Your checks will show up here, so you can watch your score go up.</p>)}
    </Sheet>
  );
}
