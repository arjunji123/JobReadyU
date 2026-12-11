import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../lib/api.js';
import { useStore } from '../lib/store.jsx';
import { ROLES, tone } from '../lib/resume.js';
import Loader from '../components/Loader.jsx';
import { Back, Plus, X, Printer, Check, Spark } from '../components/Icons.jsx';

const EMPTY = { name: '', email: '', phone: '', city: '', linkedin: '', github: '', site: '', summary: '', experience: [], projects: [], education: [], skills: [{ label: 'Languages', items: '' }, { label: 'Frameworks', items: '' }, { label: 'Tools', items: '' }] };
const TEMPLATES = [['classic', 'Classic'], ['modern', 'Modern'], ['compact', 'Compact']];

// The same plain text a parser would get from the printed resume, so the score matches what people download.
export function toPlain(d) {
  const L = [d.name, [d.email, d.phone, d.city].filter(Boolean).join(' | '), [d.linkedin, d.github, d.site].filter(Boolean).join(' | ')];
  const entries = (h, list) => list.length && L.push('', h, ...list.flatMap((e) => [[e.title, e.dates].filter(Boolean).join(' | '), ...e.bullets.filter(Boolean).map((b) => `- ${b}`)]));
  if (d.summary) L.push('', 'SUMMARY', d.summary);
  const sk = d.skills.filter((s) => s.items.trim());
  if (sk.length) L.push('', 'SKILLS', ...sk.map((s) => `${s.label}: ${s.items}`));
  entries('EXPERIENCE', d.experience); entries('PROJECTS', d.projects);
  if (d.education.length) L.push('', 'EDUCATION', ...d.education.map((e) => [e.title, e.dates].filter(Boolean).join(' | ')));
  return L.filter((x) => x !== undefined).join('\n');
}

const GROUP = { Languages: 'Languages', Frontend: 'Frameworks', Backend: 'Frameworks', Databases: 'Databases', 'Cloud and DevOps': 'Tools', Tools: 'Tools', Testing: 'Tools', 'Data and AI': 'Data and AI', 'Computer Science': 'Core CS' };
const has = (items, name) => items.split(',').some((x) => x.trim().toLowerCase() === name.toLowerCase());
function addSkills(skills, list) {
  let out = skills.map((g) => ({ ...g }));
  for (const sk of list) {
    const label = GROUP[sk.category] || 'Tools';
    if (out.some((g) => has(g.items, sk.name))) continue;
    const g = out.find((x) => x.label.toLowerCase() === label.toLowerCase());
    if (g) g.items = g.items.trim() ? `${g.items.replace(/[,\s]+$/, '')}, ${sk.name}` : sk.name;
    else out.push({ label, items: sk.name });
  }
  return out;
}
const Field = ({ label, value, onChange, ...r }) => <label className="rb-f">{label}<input value={value} onChange={(e) => onChange(e.target.value)} {...r} /></label>;

function Hint({ h }) {
  const t = h.score >= 75 ? 'good' : h.score >= 50 ? 'mid' : 'bad';
  return <span className={`rb-hint-b ${t}`}><b>{h.score}</b>{h.issues[0] ? h.issues[0].text : 'Strong bullet.'}</span>;
}

function Entries({ title, hint, list, set, kind, hints }) {
  const move = (i, to) => { if (to < 0 || to >= list.length) return; const a = [...list]; [a[i], a[to]] = [a[to], a[i]]; set(a); };
  const upd = (i, patch) => set(list.map((e, k) => (k === i ? { ...e, ...patch } : e)));
  return (
    <section className="rb-sec">
      <div className="rb-sh"><h3>{title}</h3><button className="rb-add" onClick={() => set([...list, { title: '', dates: '', bullets: [''] }])}><Plus size={14} /> Add</button></div>
      {!list.length && <p className="muted rb-hint">{hint}</p>}
      {list.map((e, i) => (
        <div className="rb-entry" key={i}>
          <div className="rb-eh"><span>{kind === 'project' ? 'Project' : 'Role'} {i + 1}</span><span><button onClick={() => move(i, i - 1)} disabled={i === 0} aria-label="Move up">↑</button><button onClick={() => move(i, i + 1)} disabled={i === list.length - 1} aria-label="Move down">↓</button></span></div>
          <div className="rb-two">
            <Field label={kind === 'project' ? 'Project name and stack' : 'Role, company'} value={e.title} onChange={(v) => upd(i, { title: v })} placeholder={kind === 'project' ? 'TaskFlow, MERN task manager' : 'Software Intern, Acme Tech'} />
            <Field label="Dates" value={e.dates} onChange={(v) => upd(i, { dates: v })} placeholder="Jun 2024 - Aug 2024" />
          </div>
          {e.bullets.map((b, j) => (
            <div className="rb-bul" key={j}>
              <div className="rb-bw"><textarea rows={2} value={b} onChange={(ev) => upd(i, { bullets: e.bullets.map((x, k) => (k === j ? ev.target.value : x)) })} placeholder="Built … using … which … (add a number)" aria-label={`Bullet ${j + 1}`} />{hints?.get(b.trim()) && <Hint h={hints.get(b.trim())} />}</div>
              <button onClick={() => upd(i, { bullets: e.bullets.filter((_, k) => k !== j) })} aria-label="Remove bullet"><X size={14} /></button>
            </div>
          ))}
          <div className="rb-ea"><button className="rb-add" onClick={() => upd(i, { bullets: [...e.bullets, ''] })}><Plus size={14} /> Bullet</button><button className="rb-del" onClick={() => set(list.filter((_, k) => k !== i))}>Remove this {kind === 'project' ? 'project' : 'role'}</button></div>
        </div>
      ))}
    </section>
  );
}

function Paper({ d, tpl, size, innerRef }) {
  const contact = [d.email, d.phone, d.city].filter(Boolean);
  const links = [d.linkedin, d.github, d.site].filter(Boolean);
  const href = (u) => (/^https?:/.test(u) ? u : `https://${u}`);
  const Sec = ({ h, children }) => <section><h2>{h}</h2>{children}</section>;
  const ent = (e, i) => <div className="rp-e" key={i}><div className="rp-eh"><b>{e.title}</b><span>{e.dates}</span></div><ul>{e.bullets.filter(Boolean).map((b, j) => <li key={j}>{b}</li>)}</ul></div>;
  return (
    <div className={`rb-paper ${tpl} ${size}`} ref={innerRef}>
      <header><h1>{d.name || 'Your Name'}</h1><p>{contact.join(' | ')}</p>{links.length > 0 && <p>{links.map((u, i) => <span key={u}>{i > 0 && ' | '}<a href={href(u)}>{u}</a></span>)}</p>}</header>
      {d.summary && <Sec h="Summary"><p>{d.summary}</p></Sec>}
      {d.skills.some((s) => s.items.trim()) && <Sec h="Skills">{d.skills.filter((s) => s.items.trim()).map((s, i) => <p key={i}><b>{s.label}:</b> {s.items}</p>)}</Sec>}
      {d.experience.length > 0 && <Sec h="Experience">{d.experience.map(ent)}</Sec>}
      {d.projects.length > 0 && <Sec h="Projects">{d.projects.map(ent)}</Sec>}
      {d.education.length > 0 && <Sec h="Education">{d.education.map((e, i) => <div className="rp-eh rp-ed" key={i}><b>{e.title}</b><span>{e.dates}</span></div>)}</Sec>}
    </div>
  );
}

export default function ResumeBuilder() {
  const { user } = useStore();
  const [d, setD] = useState(null);
  const [tpl, setTpl] = useState('classic');
  const [size, setSize] = useState('a4');
  const [role, setRole] = useState('fullstack');
  const [live, setLive] = useState(null);
  const [saved, setSaved] = useState('');
  const [tab, setTab] = useState('edit');
  const paper = useRef(null);
  const first = useRef(true);
  const view = useRef(null);
  const [fit, setFit] = useState(1);
  const [sug, setSug] = useState(null);
  const [tall, setTall] = useState(0);
  const PAGE = size === 'a4' ? 1123 : 1056, WIDE = size === 'a4' ? 794 : 816;

  useEffect(() => { api.get('/api/resume').then((r) => { const x = r.resume; setD({ ...EMPTY, ...(x?.data || {}), ...(x ? {} : { name: user?.name || '', email: user?.email || '', phone: user?.phone || '', city: user?.city || '', linkedin: user?.linkedin || '' }) }); if (x?.template) setTpl(x.template); try { const imp = JSON.parse(sessionStorage.getItem('jru_resume_import') || 'null'); if (imp) { sessionStorage.removeItem('jru_resume_import'); setD({ ...EMPTY, ...imp }); } } catch { /* ignore */ } }).catch(() => setD({ ...EMPTY })); }, []);

  useEffect(() => { api.get('/api/resume/suggestions').then(setSug).catch(() => setSug({ skills: [], projects: [] })); }, []);
  // Scale the page to fit the pane, on a phone as much as on a laptop.
  useEffect(() => {
    const el = view.current; if (!el) return;
    const on = () => { const w = el.clientWidth - (innerWidth <= 900 ? 24 : 56); if (w > 0) setFit(Math.min(1, w / WIDE)); };
    on(); const ro = new ResizeObserver(on); ro.observe(el); return () => ro.disconnect();
  }, [WIDE, tab]);
  useEffect(() => { const el = paper.current; if (!el) return; const ro = new ResizeObserver(() => setTall(el.scrollHeight)); ro.observe(el); return () => ro.disconnect(); }, [tab]);
  const set = useCallback((patch) => setD((x) => ({ ...x, ...patch })), []);
  const hints = useMemo(() => new Map((live?.bullets || []).map((b) => [b.text, b])), [live]);
  const plain = useMemo(() => (d ? toPlain(d) : ''), [d]);

  // Autosave and a live score, both debounced so typing stays smooth.
  useEffect(() => {
    if (!d) return;
    if (first.current) { first.current = false; return; }
    setSaved('Saving…');
    const t = setTimeout(() => api.put('/api/resume', { data: d, template: tpl }).then(() => setSaved('Saved')).catch(() => setSaved('Not saved')), 1200);
    return () => clearTimeout(t);
  }, [d, tpl]);
  useEffect(() => {
    if (!d || plain.length < 40) return;
    const t = setTimeout(() => {
      const pages = Math.max(1, Math.ceil((paper.current?.scrollHeight || 0) / (size === 'a4' ? 1123 : 1056)));
      api.post(`/api/resume/analyze?role=${role}&nosave=1`, { text: plain, pages }).then(setLive).catch(() => {});
    }, 1000);
    return () => clearTimeout(t);
  }, [plain, role, size]);

  if (!d) return <Loader />;
  return (
    <div className="rb">
      <header className="rb-bar">
        <Link to="/app/resume" className="rb-back"><Back size={16} /> Back</Link>
        <b className="rb-title">Resume builder</b>
        <span className="rb-saved">{saved}</span>
        {live && <span className={`rc-chip big ${tone(live.score)}`} title="Live ATS-readiness score">{live.score}<small>/100</small></span>}
        <button className="btn sm" onClick={() => window.print()}><Printer size={15} /> Download PDF</button>
      </header>
      <div className="rb-tabs"><button className={tab === 'edit' ? 'on' : ''} onClick={() => setTab('edit')}>Edit</button><button className={tab === 'view' ? 'on' : ''} onClick={() => setTab('view')}>Preview</button></div>
      <div className={`rb-main show-${tab}`}>
        <div className="rb-edit">
          <section className="rb-sec">
            <div className="rb-sh"><h3>Look</h3></div>
            <div className="rb-opts">
              <div className="rb-seg">{TEMPLATES.map(([k, l]) => <button key={k} className={tpl === k ? 'on' : ''} onClick={() => setTpl(k)}>{l}</button>)}</div>
              <div className="rb-seg"><button className={size === 'a4' ? 'on' : ''} onClick={() => setSize('a4')}>A4</button><button className={size === 'letter' ? 'on' : ''} onClick={() => setSize('letter')}>Letter</button></div>
            </div>
            <p className="muted rb-hint">All three are one column with real, selectable text. That is what parsers read best. In the print window choose "Save as PDF" and turn headers and footers off.</p>
            <label className="rb-f">Score against role<select value={role} onChange={(e) => setRole(e.target.value)}>{ROLES.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></label>
          </section>
          {sug && (sug.skills.length > 0 || sug.projects.length > 0) && (
            <section className="rb-sec rb-jru">
              <div className="rb-sh"><h3><Spark size={14} /> From your JobReadyU progress</h3></div>
              {sug.skills.length > 0 && <>
                <p className="muted rb-hint">Skills from topics you have worked through. Add only what you can talk about in an interview.</p>
                <div className="rb-chips">{sug.skills.map((k) => { const on = d.skills.some((g) => has(g.items, k.name)); return <button key={k.name} className={on ? 'on' : ''} disabled={on} title={`From ${k.from}`} onClick={() => set({ skills: addSkills(d.skills, [k]) })}>{on ? <Check size={12} /> : <Plus size={12} />}{k.name}</button>; })}</div>
                {sug.skills.some((k) => !d.skills.some((g) => has(g.items, k.name))) && <button className="rb-add" onClick={() => set({ skills: addSkills(d.skills, sug.skills) })}>Add all skills</button>}
              </>}
              {sug.projects.length > 0 && <>
                <p className="muted rb-hint">Projects you have built here, each with a resume line already written. Add your own numbers after.</p>
                {sug.projects.map((pr) => { const on = d.projects.some((x) => x.title === pr.entry.title); return (
                  <div className="rb-pj" key={pr.id}><div><b>{pr.title}</b><small>{pr.status === 'done' ? 'Finished' : `In progress, ${pr.progress} steps`}</small></div><button className="rb-add" disabled={on} onClick={() => set({ projects: [...d.projects, pr.entry] })}>{on ? 'Added' : 'Add'}</button></div>); })}
              </>}
            </section>
          )}
          <section className="rb-sec">
            <div className="rb-sh"><h3>Contact</h3></div>
            <div className="rb-two"><Field label="Full name" value={d.name} onChange={(v) => set({ name: v })} /><Field label="City" value={d.city} onChange={(v) => set({ city: v })} placeholder="Pune, India" /></div>
            <div className="rb-two"><Field label="Email" value={d.email} onChange={(v) => set({ email: v })} type="email" /><Field label="Phone" value={d.phone} onChange={(v) => set({ phone: v })} placeholder="+91 98765 43210" /></div>
            <div className="rb-two"><Field label="LinkedIn" value={d.linkedin} onChange={(v) => set({ linkedin: v })} placeholder="linkedin.com/in/you" /><Field label="GitHub" value={d.github} onChange={(v) => set({ github: v })} placeholder="github.com/you" /></div>
            <Field label="Portfolio (optional)" value={d.site} onChange={(v) => set({ site: v })} />
          </section>
          <section className="rb-sec">
            <div className="rb-sh"><h3>Summary</h3></div>
            <textarea rows={3} value={d.summary} onChange={(e) => set({ summary: e.target.value })} placeholder="Final-year CS student who builds full stack apps with React and Node.js. Shipped 3 projects used by 500+ people." />
          </section>
          <section className="rb-sec">
            <div className="rb-sh"><h3>Skills</h3></div>
            {d.skills.map((s, i) => <div className="rb-two rb-sk" key={i}><Field label="Group" value={s.label} onChange={(v) => set({ skills: d.skills.map((x, k) => (k === i ? { ...x, label: v } : x)) })} /><Field label="Skills, comma separated" value={s.items} onChange={(v) => set({ skills: d.skills.map((x, k) => (k === i ? { ...x, items: v } : x)) })} placeholder="React, Node.js, PostgreSQL" /></div>)}
            <button className="rb-add" onClick={() => set({ skills: [...d.skills, { label: 'Other', items: '' }] })}><Plus size={14} /> Add a group</button>
          </section>
          <Entries title="Projects" hint="Freshers: put your best 2 or 3 here. Name the stack and add a number." list={d.projects} set={(v) => set({ projects: v })} kind="project" hints={hints} />
          <Entries title="Experience" hint="Internships and jobs. Skip this if you have none." list={d.experience} set={(v) => set({ experience: v })} kind="role" hints={hints} />
          <section className="rb-sec">
            <div className="rb-sh"><h3>Education</h3><button className="rb-add" onClick={() => set({ education: [...d.education, { title: '', dates: '' }] })}><Plus size={14} /> Add</button></div>
            {d.education.map((e, i) => <div className="rb-two rb-sk" key={i}><Field label="Degree, college" value={e.title} onChange={(v) => set({ education: d.education.map((x, k) => (k === i ? { ...x, title: v } : x)) })} placeholder="B.Tech Computer Science, Pune University" /><Field label="Years" value={e.dates} onChange={(v) => set({ education: d.education.map((x, k) => (k === i ? { ...x, dates: v } : x)) })} placeholder="2021 - 2025" /><button className="rb-del" onClick={() => set({ education: d.education.filter((_, k) => k !== i) })}>Remove</button></div>)}
          </section>
          {live && (
            <section className="rb-sec rb-live">
              <div className="rb-sh"><h3>Score and top fixes</h3><span className={`rc-chip ${tone(live.score)}`}>{live.score}</span></div>
              <ul className="rb-mini">{live.categories.map((c) => <li key={c.id}><span>{c.label}</span><div className={`rc-bar ${tone(c.score, c.max)}`}><i style={{ width: `${(c.score / c.max) * 100}%` }} /></div><b>{Math.round(c.score)}/{c.max}</b></li>)}</ul>
              {live.issues.slice(0, 5).map((i) => <p key={i.id}><b>{i.title}.</b> {i.fix}</p>)}
              {!live.issues.length && <p><Check size={14} /> Nothing major left.</p>}
            </section>
          )}
        </div>
        <div className="rb-view" ref={view}>
          <div className="rb-fit" style={{ width: WIDE * fit, height: Math.max(tall, PAGE) * fit }}>
            <div className="rb-sheet" style={{ transform: `scale(${fit})`, transformOrigin: 'top left' }}>
              <Paper d={d} tpl={tpl} size={size} innerRef={paper} />
              {tall > PAGE + 20 && Array.from({ length: Math.floor((tall - 20) / PAGE) }, (_, n) => <div className="rb-break" key={n} style={{ top: PAGE * (n + 1) }}><span>Page {n + 2} starts here{n === 0 ? '. One page is best for freshers.' : ''}</span></div>)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
