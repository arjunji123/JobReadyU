import { useState } from 'react';
import { Check, Plus, Spark, X } from './Icons.jsx';
import { tone } from '../lib/resume.js';

// "Tailor to a job": paste a posting and see, in plain steps, what to change so this resume fits it.
// Nothing is invented. Every suggestion is a prompt you must make true before you keep it.

const has = (items, name) => items.split(',').some((x) => x.trim().toLowerCase() === name.toLowerCase());
const listItems = (d) => d.skills.flatMap((g) => g.items.split(',').map((x) => x.trim()).filter(Boolean));
const GROUP = { Languages: 'Languages', Frontend: 'Frameworks', Backend: 'Frameworks', Databases: 'Databases', 'Cloud and DevOps': 'Tools', Tools: 'Tools', Testing: 'Tools', 'Data and AI': 'Data and AI', 'Computer Science': 'Tools' };

function addSkill(skills, name, category) {
  if (skills.some((g) => has(g.items, name))) return skills;
  const label = GROUP[category] || 'Tools';
  const out = skills.map((g) => ({ ...g }));
  const g = out.find((x) => x.label.toLowerCase() === label.toLowerCase());
  if (g) g.items = g.items.trim() ? `${g.items.replace(/[,\s]+$/, '')}, ${name}` : name;
  else out.push({ label, items: name });
  return out;
}

// A starter line, never a finished claim: it has gaps the learner has to fill with what is true.
const starter = (skill) => `Built … using ${skill} that … (add what it does and a number, like users or time saved)`;

export default function Tailor({ d, set, setOpen, live, jd, setJd, sug, ready, versions, ver, saveVersion, openVersion, removeVersion, backToMain, busy, err }) {
  const [name, setName] = useState('');
  const r = live?.jd;
  const learned = new Set((sug?.skills || []).map((s) => s.name));
  const missing = r ? [...r.required, ...r.optional].filter((s) => s.status === 'missing') : [];
  const unproven = r ? r.required.filter((s) => s.status === 'listed') : [];
  const reqMissing = r ? r.required.filter((s) => s.status === 'missing') : [];
  const jobTitle = r?.title?.jd;

  const addBullet = (skill) => {
    const line = starter(skill);
    const entry = d.projects[0] ? { key: 'projects', list: d.projects } : d.experience[0] ? { key: 'experience', list: d.experience } : null;
    if (entry) set({ [entry.key]: entry.list.map((e, i) => (i === 0 ? { ...e, bullets: [...e.bullets.filter(Boolean), line] } : e)) });
    else set({ projects: [{ title: 'Project name, stack', dates: '', bullets: [line] }] });
    setOpen(entry?.key || 'projects');
  };
  const summaryFor = () => {
    const shown = r.required.filter((s) => s.status !== 'missing').map((s) => s.name).slice(0, 4);
    const have = shown.length ? shown : listItems(d).slice(0, 4);
    const built = d.projects.filter((p) => p.title.trim()).length;
    return `${jobTitle ? `Aspiring ${jobTitle.replace(/^(an?|the)\s+/i, '')}` : 'Software developer'} with hands-on experience in ${have.join(', ') || 'full stack development'}.${built ? ` Built ${built} project${built === 1 ? '' : 's'} end to end and keep learning every week.` : ''}`;
  };

  return (
    <>
      {ver && (
        <div className="tl-ver on"><span>Editing the version for <b>{ver.name}</b></span><button type="button" onClick={backToMain}>Back to main resume</button></div>
      )}
      <label className="rb-f">The job description <small>Paste the posting. Your match updates as you edit.</small><textarea rows={5} value={jd} onChange={(e) => setJd(e.target.value)} placeholder="Paste the job posting here" /></label>

      {jd.trim().length > 40 && !r && <p className="muted rb-hint">{ready ? 'Reading the job…' : 'Add a summary, your skills or a project first. Your match with this job shows up here as soon as there is something to compare.'}</p>}
      {r && (
        <div className="tl">
          <div className="tl-top">
            <span className={`rc-chip big ${tone(r.rate)}`}>{r.rate}<small>%</small></span>
            <div><b>{r.rate >= 75 ? 'A strong match' : r.rate >= 50 ? 'A fair match, a few gaps' : 'Quite a few gaps'}</b><small>{r.required.filter((s) => s.status === 'matched').length} of {r.required.length} required skills shown in your experience{jobTitle ? ` · role: ${jobTitle}` : ''}</small></div>
          </div>

          {reqMissing.length > 0 && (
            <section>
              <h5>Required by the job, not on your resume</h5>
              <p className="muted rb-hint">Add a skill only if you really have it. Interviewers will ask about it.</p>
              <div className="tl-chips">{reqMissing.map((s) => (
                <button key={s.name} type="button" className={learned.has(s.name) ? 'got' : ''} onClick={() => set({ skills: addSkill(d.skills, s.name, s.category) })} title={learned.has(s.name) ? 'You worked through this on JobReadyU' : 'Add to your skills'}>
                  <Plus size={12} /> {s.name}{learned.has(s.name) && <Spark size={11} />}
                </button>
              ))}</div>
              {reqMissing.some((s) => learned.has(s.name)) && <small className="tl-legend"><Spark size={11} /> you learned these here, so they are safe to add</small>}
            </section>
          )}

          {unproven.length > 0 && (
            <section>
              <h5>Listed, but no bullet proves it</h5>
              <p className="muted rb-hint">A skill in a list is weak. A bullet that uses it is what recruiters read.</p>
              {unproven.slice(0, 5).map((s) => (
                <div key={s.name} className="tl-row"><span><b>{s.name}</b></span><button type="button" className="rb-add" onClick={() => addBullet(s.name)}><Plus size={13} /> Draft a bullet</button></div>
              ))}
            </section>
          )}

          {r.title && r.title.matched < 0.5 && jobTitle && (
            <section>
              <h5>Your summary does not mention "{jobTitle}"</h5>
              <p className="tl-sum">{summaryFor()}</p>
              <button type="button" className="rb-add" onClick={() => { set({ summary: summaryFor() }); setOpen('summary'); }}>Use this summary</button>
            </section>
          )}

          {missing.filter((s) => !reqMissing.includes(s)).length > 0 && (
            <section><h5>Nice to have</h5><div className="tl-chips soft">{missing.filter((s) => !reqMissing.includes(s)).map((s) => <span key={s.name}>{s.name}</span>)}</div></section>
          )}
          {r.other.length > 0 && (
            <section><h5>Words the job keeps repeating</h5><div className="tl-chips soft">{r.other.slice(0, 8).map((o) => <span key={o.word}>{o.word} <em>×{o.times}</em></span>)}</div><p className="muted rb-hint">If they describe your work, use the same words in your bullets.</p></section>
          )}
          {r.years.needed != null && r.years.needed > r.years.have && <p className="muted rb-hint">The job asks for {r.years.needed}+ years and your resume shows about {r.years.have}. Lead with your projects and show results to close the gap.</p>}
          {!reqMissing.length && !unproven.length && <p className="tl-ok"><Check size={14} /> Nothing big is missing for this job.</p>}
        </div>
      )}

      <div className="tl-save">
        <h5>One copy for each job</h5>
        <p className="muted rb-hint">Your main resume stays as it is. A version keeps this edit and this job description together.</p>
        {!ver && (
          <form onSubmit={(e) => { e.preventDefault(); saveVersion(name || jobTitle || ''); setName(''); }}>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder={jobTitle ? `${jobTitle} at …` : 'Company or role, like Razorpay SDE'} maxLength={60} aria-label="Version name" />
            <button className="btn sm" disabled={busy}>Save as a new version</button>
          </form>
        )}
        {err && <p className="err" role="alert">{err}</p>}
        {versions.length > 0 && (
          <ul className="tl-vers">
            {versions.map((v) => (
              <li key={v.id} className={ver?.id === v.id ? 'on' : ''}>
                <button type="button" onClick={() => openVersion(v)} disabled={ver?.id === v.id}><b>{v.name}</b><small>{v.jdRate != null ? `Job match ${v.jdRate}% · ` : ''}{v.score != null ? `ATS ${v.score} · ` : ''}{new Date(v.updatedAt).toLocaleDateString([], { day: 'numeric', month: 'short' })}</small></button>
                <button type="button" className="tl-x" onClick={() => removeVersion(v)} aria-label={`Delete ${v.name}`}><X size={14} /></button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
