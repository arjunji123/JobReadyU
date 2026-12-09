import { useEffect, useRef, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { api } from '../lib/api.js';
import { useStore } from '../lib/store.jsx';
import { inline } from '../lib/inline.jsx';
import { Sheet } from './AppShell.jsx';
import { Loading } from './Practice.jsx';
import { Block } from '../components/Blocks.jsx';
import TechIcon from '../components/TechIcon.jsx';
import { Back, Check, Chev, Clock, Copy } from '../components/Icons.jsx';

export function ProjectsSheet() {
  const { catalog, user } = useStore();
  const [params, setParams] = useSearchParams();
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => { api.get('/api/projects').then(setData).catch((e) => setError(e.message)); }, []);

  const roles = (catalog?.fields || []).filter((f) => f.active);
  const wanted = params.get('role') || user.goal;
  const role = roles.some((f) => f.id === wanted) ? wanted : roles[0]?.id;
  const list = (data?.roles[role] || []).map((id) => data.projects.find((p) => p.id === id)).filter(Boolean);

  // On phones the roles sit in one swipeable row, so keep the chosen one visible.
  const tabs = useRef(null);
  useEffect(() => {
    const row = tabs.current, on = row?.querySelector('.on');
    if (on) row.scrollLeft = on.offsetLeft - row.offsetLeft - (row.clientWidth - on.offsetWidth) / 2;
  }, [role]);

  return (
    <Sheet title="Projects" sub="Five builds for each role, from easy to hard. Finished projects are what your resume talks about.">
      <div className="pf-status role-tabs" role="tablist" ref={tabs}>
        {roles.map((f) => <button key={f.id} role="tab" aria-selected={role === f.id} className={role === f.id ? 'on' : ''} onClick={() => setParams({ role: f.id }, { replace: true })}>{f.title}</button>)}
      </div>
      {!data && <Loading error={error} />}
      <ol className="proj-list">
        {list.map((p, i) => {
          const n = data.done[p.id]?.length || 0;
          return (
            <li key={p.id}>
              <Link to={`/app/projects/${p.id}`}>
                <span className={`pl-num ${n === p.steps ? 'done' : ''}`}>{n === p.steps ? <Check size={16} /> : i + 1}</span>
                <div className="proj-t">
                  <b>{p.title}</b>
                  <small>{p.summary}</small>
                  <span className="proj-meta"><i className={`lvl ${p.level.toLowerCase()}`}>{p.level}</i><span><Clock size={13} /> about {p.hours} hours</span><span>{n}/{p.steps} steps</span></span>
                  <div className="bar"><i style={{ width: `${(n / p.steps) * 100}%` }} /></div>
                </div>
                <Chev size={17} />
              </Link>
            </li>
          );
        })}
      </ol>
    </Sheet>
  );
}

export function ProjectSheet() {
  const { pid } = useParams();
  const { topicById, loadHabit } = useStore();
  const [project, setProject] = useState(null);
  const [done, setDone] = useState(new Set());
  const [open, setOpen] = useState(0);
  const [error, setError] = useState('');
  const [saveError, setSaveError] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setProject(null); setError('');
    api.get(`/api/projects/${pid}`).then((r) => {
      setProject(r.project); setDone(new Set(r.done));
      const first = r.project.steps.findIndex((_, i) => !r.done.includes(i));
      setOpen(first);
    }).catch((e) => setError(e.message));
  }, [pid]);

  const flip = (set, i, on) => { const n = new Set(set); on ? n.add(i) : n.delete(i); return n; };
  const mark = async (i, on) => {
    setSaveError('');
    setDone((s) => flip(s, i, on));
    if (on) setOpen(i + 1 < project.steps.length ? i + 1 : -1);
    try { await api.post(`/api/projects/${pid}`, { step: i, done: on }); loadHabit(on); }
    catch { setDone((s) => flip(s, i, !on)); setSaveError('That step could not be saved. Check your connection and try again.'); }
  };
  const copy = () => navigator.clipboard?.writeText(project.resume).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1600); }).catch(() => {});

  return (
    <Sheet title={project?.title || 'Project'} sub={project?.summary}>
      <Link to="/app/projects" className="back"><Back size={16} /> All projects</Link>
      {!project ? <Loading error={error} /> : (
        <div className="proj">
          <div className="proj-meta"><i className={`lvl ${project.level.toLowerCase()}`}>{project.level}</i><span><Clock size={13} /> about {project.hours} hours</span><span>{done.size}/{project.steps.length} steps done</span></div>
          <div className="bar"><i style={{ width: `${(done.size / project.steps.length) * 100}%` }} /></div>

          <h3>What you will build</h3>
          <ul className="proj-build">{project.build.map((x) => <li key={x}>{inline(x)}</li>)}</ul>
          <div className="proj-skills">
            {project.skills.map((id) => topicById[id] && <Link key={id} to={`/app/topic/${id}`} className="chip"><TechIcon name={topicById[id].icon} size={14} /> {topicById[id].title}</Link>)}
          </div>

          <h3>Steps</h3>
          {saveError && <p className="err" role="alert">{saveError}</p>}
          <ol className="psteps">
            {project.steps.map((s, i) => {
              const isDone = done.has(i), isOpen = open === i;
              const lecture = s.learn && topicById[s.learn.topic]?.lectures.find((l) => l.id === s.learn.lecture);
              return (
                <li key={i} className={`${isDone ? 'done' : ''} ${isOpen ? 'open' : ''}`}>
                  <button className="pstep-h" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)}>
                    <span className="pstep-n">{isDone ? <Check size={14} /> : i + 1}</span><b>{inline(s.title)}</b><Chev size={16} />
                  </button>
                  {isOpen && (
                    <div className="pstep-b">
                      <p>{inline(s.text)}</p>
                      {s.code && <Block b={{ t: 'code', lang: s.lang || 'js', code: s.code }} />}
                      <p className="pstep-check"><b>Check:</b> {inline(s.check)}</p>
                      {lecture && <Link to={`/read/${s.learn.topic}/${s.learn.lecture}`} className="guide-link">Learn this: {lecture.title} <Chev size={14} /></Link>}
                      <button className={`btn ${isDone ? 'ghost' : ''}`} onClick={() => mark(i, !isDone)}>{isDone ? 'Mark as not done' : <><Check size={16} /> Step done</>}</button>
                    </div>
                  )}
                </li>
              );
            })}
          </ol>

          <h3>Take it further</h3>
          <ul className="proj-build">{project.stretch.map((x) => <li key={x}>{inline(x)}</li>)}</ul>

          <div className="proj-resume">
            <p>For your resume, once it really works</p>
            <blockquote>{project.resume.replace(/`/g, '')}</blockquote>
            <button onClick={copy}><Copy size={14} /> {copied ? 'Copied' : 'Copy'}</button>
          </div>
        </div>
      )}
    </Sheet>
  );
}
