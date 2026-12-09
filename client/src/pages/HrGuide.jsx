import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api } from '../lib/api.js';
import { useStore } from '../lib/store.jsx';
import { Sheet } from './AppShell.jsx';
import Blocks from '../components/Blocks.jsx';
import TechIcon from '../components/TechIcon.jsx';
import Loader from '../components/Loader.jsx';
import { Check, Chev, Copy, Clock, Back, Arrow } from '../components/Icons.jsx';

let cache = null; // the guide does not change while the page is open

function useGuide() {
  const [g, setG] = useState(cache);
  const [error, setError] = useState('');
  useEffect(() => { if (!cache) api.get('/api/hr').then((r) => { cache = r; setG(r); }).catch((e) => setError(e.message)); }, []);
  const setRead = (id, on) => { cache = cache && { ...cache, read: on ? [...new Set([...cache.read, id])] : cache.read.filter((x) => x !== id) }; setG(cache); };
  return [g, error, setRead];
}

// [Placeholders] in a template are shown highlighted, so people see what to replace.
const Placeholders = ({ text }) => text.split(/(\[[^\]]+\])/g).map((part, i) => (/^\[[^\]]+\]$/.test(part) ? <mark key={i}>{part}</mark> : part));

function Template({ t }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState('');
  const copy = async (what, text) => {
    try { await navigator.clipboard.writeText(text); } catch { const a = document.createElement('textarea'); a.value = text; document.body.appendChild(a); a.select(); document.execCommand('copy'); a.remove(); }
    setCopied(what); setTimeout(() => setCopied(''), 1600);
  };
  return (
    <article className={'hr-tpl' + (open ? ' open' : '')}>
      <button className="hr-tpl-h" onClick={() => setOpen(!open)} aria-expanded={open}>
        <span><b>{t.title}</b><small>{t.when}</small></span>
        <Chev size={16} />
      </button>
      {open && (
        <div className="hr-tpl-b">
          {t.subject && <p className="hr-tpl-s"><em>Subject</em> <Placeholders text={t.subject} /></p>}
          <pre><Placeholders text={t.body} /></pre>
          {t.tips.length > 0 && <ul>{t.tips.map((x) => <li key={x}>{x}</li>)}</ul>}
          <div className="hr-tpl-a">
            <button className="btn sm" onClick={() => copy('msg', (t.subject ? `Subject: ${t.subject}\n\n` : '') + t.body)}>{copied === 'msg' ? <><Check size={13} /> Copied</> : <><Copy size={13} /> Copy message</>}</button>
            {t.subject && <button className="btn sm ghost" onClick={() => copy('sub', t.subject)}>{copied === 'sub' ? 'Copied' : 'Copy subject'}</button>}
            <small>Replace the highlighted parts before you send.</small>
          </div>
        </div>
      )}
    </article>
  );
}

function Home({ g }) {
  const [group, setGroup] = useState(g.groups[0].id);
  const [theme, setTheme] = useState(null);
  const nRead = g.chapters.filter((c) => g.read.includes(c.id)).length;
  const next = g.chapters.find((c) => !g.read.includes(c.id)) || g.chapters[0];
  const themeQs = theme ? g.questions.filter((q) => q.theme === theme) : [];
  const levelL = { easy: 'Easy', medium: 'Medium', hard: 'Hard' };
  return (
    <>
      <section className="hr-hero">
        <div>
          <p className="eyebrow">HR round and referrals</p>
          <h3>The part of the interview that is not code</h3>
          <p className="muted">How HR rounds work, how to introduce yourself, how to talk about salary, and how to ask for a referral without being awkward. Read the chapters, copy the message templates, then practise the questions.</p>
        </div>
        <div className="hr-hero-s">
          <b>{nRead}<small> / {g.chapters.length}</small></b>
          <span>chapters read</span>
          <div className="bar"><i style={{ width: `${(nRead / g.chapters.length) * 100}%` }} /></div>
          <Link to={`/app/hr/${next.id}`} className="btn sm">{nRead ? 'Continue' : 'Start reading'} <Arrow size={14} /></Link>
        </div>
      </section>

      <h4 className="hr-t">Read in this order</h4>
      <ol className="hr-chs">
        {g.chapters.map((c, i) => {
          const done = g.read.includes(c.id);
          return (
            <li key={c.id}>
              <Link to={`/app/hr/${c.id}`} className={done ? 'done' : ''}>
                <span className="hr-n">{done ? <Check size={14} /> : i + 1}</span>
                <span className="hr-i"><TechIcon name={c.icon} size={20} /></span>
                <span className="hr-c"><b>{c.title}</b><small>{c.summary}</small></span>
                <span className="hr-m"><Clock size={12} /> {c.minutes} min</span>
              </Link>
            </li>
          );
        })}
      </ol>

      <h4 className="hr-t">Messages you can copy</h4>
      <p className="muted hr-sub">Referral requests, salary replies, follow-ups and more. Short, polite and specific.</p>
      <div className="hr-tabs" role="tablist">
        {g.groups.map((x) => <button key={x.id} role="tab" aria-selected={group === x.id} className={group === x.id ? 'on' : ''} onClick={() => setGroup(x.id)}>{x.label} <em>{g.templates.filter((t) => t.group === x.id).length}</em></button>)}
      </div>
      <div className="hr-tpls">{g.templates.filter((t) => t.group === group).map((t) => <Template key={t.id} t={t} />)}</div>

      <h4 className="hr-t">Practise the questions</h4>
      <p className="muted hr-sub">{g.questions.length} HR and behavioural questions, each with a 30-second answer and a full worked answer.</p>
      <div className="hr-themes">
        {g.themes.filter((t) => t.count).map((t) => (
          <button key={t.id} className={theme === t.id ? 'on' : ''} onClick={() => setTheme(theme === t.id ? null : t.id)} aria-expanded={theme === t.id}>
            <b>{t.label}</b><small>{t.hint}</small><em>{t.count} questions</em>
          </button>
        ))}
      </div>
      {theme && (
        <ul className="hr-qs">
          {themeQs.map((q) => <li key={q.id}><Link to={`/app/interview?q=${q.id}`}><span>{q.q}</span><small>{levelL[q.level]} · {q.mins} min</small><Chev size={15} /></Link></li>)}
        </ul>
      )}
      <p className="hr-all"><Link to="/app/interview?topic=behavioural" className="linkish">Open all {g.questions.length} in Company interviews, with filters and a mock round <Chev size={14} /></Link></p>
    </>
  );
}

function ChapterView({ cid, g, setRead }) {
  const nav = useNavigate();
  const { loadHabit } = useStore();
  const [c, setC] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => {
    setC(null); setError('');
    api.get(`/api/hr/chapter/${cid}`).then(setC).catch((e) => setError(e.message));
    document.querySelector('.sheet-body')?.scrollTo(0, 0);
  }, [cid]);
  const read = g.read.includes(cid);
  const toggle = async () => {
    setRead(cid, !read);
    try { await api.put(`/api/hr/chapter/${cid}`, { read: !read }); if (!read) loadHabit(true); } catch { setRead(cid, read); }
  };
  const related = useMemo(() => (c ? g.questions.filter((q) => c.themes.includes(q.theme)).slice(0, 5) : []), [c, g]);
  if (error) return <p className="cert-err">{error}</p>;
  if (!c) return <Loader />;
  return (
    <article className="hr-ch">
      <Link to="/app/hr" className="hr-back"><Back size={15} /> All chapters</Link>
      <p className="eyebrow">Chapter {c.n} of {c.total} · {c.minutes} min read</p>
      <h3>{c.title}</h3>
      <p className="muted hr-lead">{c.summary}</p>
      <Blocks blocks={c.blocks} />
      <div className="hr-done">
        <button className={'btn' + (read ? ' ghost' : '')} onClick={toggle}>{read ? <><Check size={15} /> Marked as read</> : 'Mark as read'}</button>
        {c.next && <button className="btn" onClick={() => nav(`/app/hr/${c.next.id}`)}>Next: {c.next.title} <Arrow size={15} /></button>}
      </div>
      <div className="hr-pn">
        {c.prev ? <Link to={`/app/hr/${c.prev.id}`}><Back size={13} /> {c.prev.title}</Link> : <span />}
      </div>
      {related.length > 0 && (
        <section className="hr-rel">
          <h4 className="hr-t">Practise this</h4>
          <ul className="hr-qs">{related.map((q) => <li key={q.id}><Link to={`/app/interview?q=${q.id}`}><span>{q.q}</span><small>{q.mins} min</small><Chev size={15} /></Link></li>)}</ul>
        </section>
      )}
    </article>
  );
}

export function HrSheet() {
  const { cid } = useParams();
  const [g, error, setRead] = useGuide();
  return (
    <Sheet title="HR round and referral guide" sub="Tell me about yourself, salary talks, behavioural stories and referrals." wide>
      {error && <p className="cert-err">{error}</p>}
      {!g && !error && <Loader />}
      {g && (cid ? <ChapterView cid={cid} g={g} setRead={setRead} /> : <Home g={g} />)}
    </Sheet>
  );
}
