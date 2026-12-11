import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { api } from '../lib/api.js';
import { useStore } from '../lib/store.jsx';
import Blocks, { headingId } from '../components/Blocks.jsx';
import { inline } from '../lib/inline.jsx';
import { Back, Check, Star, Pen, X, List, Clock } from '../components/Icons.jsx';
import TechIcon from '../components/TechIcon.jsx';
import Loader from '../components/Loader.jsx';
import ThemeToggle from '../components/ThemeToggle.jsx';
import { AskedInInterviews } from './Interview.jsx';

export default function Reader() {
  const { tid, lid } = useParams();
  const nav = useNavigate();
  const { hash } = useLocation();
  const { topicById, done, marks, setDone, setBookmark } = useStore();
  const [data, setData] = useState(null);
  const [err, setErr] = useState('');
  const [pct, setPct] = useState(0);
  const [active, setActive] = useState('');
  const [side, setSide] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);
  const scroller = useRef(null);
  const key = `${tid}/${lid}`;
  const topic = topicById[tid];

  // English is the default. Hinglish is a per-reader choice, kept on this device, and only offered where it exists.
  const [lang, setLang] = useState(() => { try { return localStorage.getItem('jru_lang') === 'hi' ? 'hi' : 'en'; } catch { return 'en'; } });
  const pick = (l) => { setLang(l); try { localStorage.setItem('jru_lang', l); } catch { /* private mode */ } };
  const lastLecture = useRef('');
  useEffect(() => {
    const fresh = lastLecture.current !== key;
    lastLecture.current = key;
    if (fresh) { setData(null); setErr(''); }
    api.get(`/api/topics/${tid}/lectures/${lid}${lang === 'hi' ? '?lang=hi' : ''}`).then((d) => { setData(d); if (fresh) scroller.current?.scrollTo(0, 0); }).catch((e) => setErr(e.message));
  }, [tid, lid, lang]);

  // Search results link to a section: jump there once the lecture is on screen.
  useEffect(() => {
    if (!data || !hash) return;
    const t = setTimeout(() => document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ block: 'start' }), 120);
    return () => clearTimeout(t);
  }, [data, hash]);

  const heads = useMemo(() => (data?.lecture.blocks || []).filter((b) => b.t === 'h'), [data]);

  const onScroll = () => {
    const el = scroller.current; if (!el) return;
    setPct(Math.min(100, (el.scrollTop / Math.max(1, el.scrollHeight - el.clientHeight)) * 100));
    let cur = '';
    for (const h of heads) { const e = document.getElementById(headingId(h.text)); if (e && e.getBoundingClientRect().top < 140) cur = e.id; }
    setActive(cur);
  };
  useEffect(() => { const k = (e) => e.key === 'Escape' && !notesOpen && nav(`/app/topic/${tid}`); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, [tid, notesOpen]);

  const isDone = done.has(key);
  const complete = async () => { await setDone(tid, lid, !isDone); if (!isDone && data?.next) nav(`/read/${tid}/${data.next.id}`); };

  return (
    <div className="reader">
      <div className="rd-prog"><i style={{ width: `${pct}%` }} /></div>
      <header className="rd-top">
        <Link to={`/app/topic/${tid}`} className="rd-back"><Back size={18} /> <span>{topic?.title || 'Back'}</span></Link>
        <button className="rd-toggle" onClick={() => setSide(!side)}><List size={18} /> Lectures</button>
        <div className="rd-actions">
          <ThemeToggle />
          <button className={marks.has(key) ? 'on' : ''} onClick={() => setBookmark(tid, lid, !marks.has(key))} title="Bookmark"><Star size={18} fill={marks.has(key) ? 'currentColor' : 'none'} /></button>
          <button onClick={() => setNotesOpen(true)} title="My notes"><Pen size={18} /> <span>My notes</span></button>
          <button className={`done-btn ${isDone ? 'on' : ''}`} aria-pressed={isDone} onClick={() => setDone(tid, lid, !isDone)}><i><Check size={12} /></i>{isDone ? 'Completed' : 'Mark done'}</button>
        </div>
      </header>

      <div className="rd-body">
        <aside className={`rd-side ${side ? 'open' : ''}`}>
          <div className="rd-side-h"><TechIcon name={topic?.icon} size={20} /><b>{topic?.title}</b></div>
          {(() => { let lp = null; return topic?.lectures.map((l) => { const head = l.part && l.part !== lp ? <div className="part" key={'p' + l.id}>{l.part}</div> : null; lp = l.part || lp; return [head,
            <Link key={l.id} to={`/read/${tid}/${l.id}`} onClick={() => setSide(false)} className={`rs-item ${l.id === lid ? 'on' : ''} ${done.has(`${tid}/${l.id}`) ? 'done' : ''}`}>
              <span className="rs-n">{done.has(`${tid}/${l.id}`) ? <Check size={12} /> : l.n}</span><span>{l.title}</span>
            </Link>]; }); })()}
        </aside>
        {side && <div className="rd-scrim" onClick={() => setSide(false)} />}

        <div className="rd-scroll" ref={scroller} onScroll={onScroll}>
          <article className="rd-article">
            {err && <div className="card"><h3>Something went wrong</h3><p className="muted">{err}</p></div>}
            {!data && !err && <Loader small label="Loading lecture" />}
            {data && (
              <>
                <div className="rd-hero">
                  <p className="eyebrow"><TechIcon name={data.topic.icon} size={15} /> {data.topic.title} · Lecture {data.lecture.n} of {data.lecture.total}</p>
                  <h1>{data.lecture.title}</h1>
                  <p className="rd-sum">{inline(data.lecture.summary)}</p>
                  <span className="chip"><Clock size={13} /> {data.lecture.minutes} min read</span>
                  {data.hinglish && (
                    <div className="lang-pick" role="group" aria-label="Language of the notes">
                      <button type="button" aria-pressed={lang === 'en'} onClick={() => pick('en')}>English</button>
                      <button type="button" aria-pressed={lang === 'hi'} onClick={() => pick('hi')}>Hinglish</button>
                    </div>
                  )}
                </div>
                <Blocks blocks={data.lecture.blocks} />
                <AskedInInterviews tid={tid} lid={lid} />
                <div className="rd-end">
                  <div className={`finish ${isDone ? 'on' : ''}`}>
                    <span className="finish-i"><Check size={22} /></span>
                    <div>
                      <h3>{isDone ? 'Lecture completed' : 'Finished reading?'}</h3>
                      <p>{isDone ? 'It is counted in your progress.' : 'Mark it done so your progress and streak stay up to date.'}</p>
                    </div>
                    <div className="finish-a">
                      {isDone
                        ? <>{data.next && <Link className="btn" to={`/read/${tid}/${data.next.id}`}>Next lecture</Link>}<button className="finish-alt" onClick={complete}>Undo</button></>
                        : <><button className="btn" onClick={complete}><Check size={17} /> {data.next ? 'Mark done and continue' : 'Mark done'}</button>{data.next && <Link className="finish-alt" to={`/read/${tid}/${data.next.id}`}>Skip for now</Link>}</>}
                    </div>
                  </div>
                  <div className="rd-nav">
                    {data.prev ? <Link to={`/read/${tid}/${data.prev.id}`}><small>← Previous</small><b>{data.prev.title}</b></Link> : <span />}
                    {data.next ? <Link to={`/read/${tid}/${data.next.id}`} className="r"><small>Next →</small><b>{data.next.title}</b></Link> : <Link to="/app/notes" className="r"><small>Topic complete</small><b>Browse more notes</b></Link>}
                  </div>
                </div>
              </>
            )}
          </article>
        </div>

        <aside className="rd-toc">
          {heads.length > 0 && <><p className="eyebrow">On this page</p>
            {heads.map((h) => <a key={h.text} href={`#${headingId(h.text)}`} className={active === headingId(h.text) ? 'on' : ''} onClick={(e) => { e.preventDefault(); document.getElementById(headingId(h.text))?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }}>{h.text.replace(/[`*_=]/g, '')}</a>)}</>}
        </aside>
      </div>
      {notesOpen && <MyNotes tid={tid} lid={lid} onClose={() => setNotesOpen(false)} />}
    </div>
  );
}

function MyNotes({ tid, lid, onClose }) {
  const [body, setBody] = useState(null);
  const [state, setState] = useState('');
  const timer = useRef();
  useEffect(() => { api.get(`/api/my-notes/${tid}/${lid}`).then((r) => setBody(r.body)); }, [tid, lid]);
  const change = (v) => {
    setBody(v); setState('Saving...');
    clearTimeout(timer.current);
    timer.current = setTimeout(() => api.put(`/api/my-notes/${tid}/${lid}`, { body: v }).then(() => setState('Saved')).catch(() => setState('Save failed')), 700);
  };
  return (
    <div className="mynotes">
      <div className="mn-h"><b>My notes</b><span className="muted">{state}</span><button onClick={onClose}><X size={16} /></button></div>
      <textarea autoFocus disabled={body === null} placeholder="Write your own notes for this lecture. They save automatically." value={body || ''} onChange={(e) => change(e.target.value)} />
    </div>
  );
}
