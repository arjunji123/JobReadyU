import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, useSearchParams } from 'react-router-dom';
import { api } from '../lib/api.js';
import { useStore } from '../lib/store.jsx';
import { inline } from '../lib/inline.jsx';
import { Sheet } from './AppShell.jsx';
import Blocks from '../components/Blocks.jsx';
import TechIcon from '../components/TechIcon.jsx';
import Loader from '../components/Loader.jsx';
import { Check, Chev, Search, Star, Clock, Play, Copy, X, Flag, Bolt, Mic } from '../components/Icons.jsx';
import { CoTile, TIER_COLOR } from '../components/CoTile.jsx';

export { CoTile };

// ---------- small pieces ----------

const LEVEL_L = { easy: 'Easy', medium: 'Medium', hard: 'Hard' };
const STATE_L = { nailed: 'Nailed it', revise: 'Revise later' };

function Dots({ n }) {
  return <span className="iv-dots" aria-label={`Difficulty ${n} of 5`}>{[1, 2, 3, 4, 5].map((i) => <i key={i} className={i <= n ? 'on' : ''} />)}</span>;
}

const cache = new Map(); // question id -> full answer
function useAnswer(id, enabled) {
  const [data, setData] = useState(() => cache.get(id) || null);
  const [error, setError] = useState('');
  useEffect(() => {
    if (!enabled) return;
    if (cache.has(id)) { setData(cache.get(id)); return; }
    let live = true;
    api.get(`/api/interview/q/${id}`).then((d) => { cache.set(id, d); if (live) setData(d); }).catch((e) => live && setError(e.message));
    return () => { live = false; };
  }, [id, enabled]);
  return { data, error };
}

const useGate = () => {
  const [gate, setGate] = useState(() => localStorage.getItem('jru_iv_show') !== '1'); // true = hide the answer until asked
  return [gate, (v) => { setGate(v); localStorage.setItem('jru_iv_show', v ? '0' : '1'); }];
};

// ---------- one question ----------

function Answer({ id, q, ix, gate, onReveal, revealed }) {
  const { data, error } = useAnswer(id, true);
  const coById = ix.coById;
  const tiers = ix.tiers.map((t) => [t, q.companies.map((c) => coById[c]).filter((c) => c.tier === t.id)]).filter(([, l]) => l.length);
  const show = !gate || revealed;
  return (
    <div className="iv-body">
      <div className="iv-meta">
        <span className={`iv-lv ${q.level}`}>{LEVEL_L[q.level]}</span>
        <span className="iv-chip">{ix.kinds.find(([k]) => k === q.kind)?.[1]}</span>
        <span className="iv-chip">{ix.rounds.find(([k]) => k === q.round)?.[1]}</span>
        <span className="iv-chip"><Clock size={12} /> about {q.mins} min</span>
        {data?.complexity && <><span className="iv-chip cx">Time {data.complexity.time}</span><span className="iv-chip cx">Space {data.complexity.space}</span></>}
      </div>
      <div className="iv-asked">
        <b>Commonly asked at</b>
        {tiers.map(([t, list]) => (
          <div key={t.id} className="iv-asked-t" style={{ '--ac': TIER_COLOR[t.id] }}>
            <small>{t.title}</small>
            <div>{list.map((c) => <span key={c.id} className="iv-co"><CoTile c={c} size={22} />{c.name}</span>)}</div>
          </div>
        ))}
      </div>

      {error && <p className="err">{error}</p>}
      {!data && !error && <Loader small />}
      {data && !show && (
        <div className="iv-think">
          <p>Take a minute and answer out loud first. That is how it feels in a real round.</p>
          <button className="btn" onClick={onReveal}><Play size={13} /> Show the answer</button>
        </div>
      )}
      {data && show && (
        <>
          <div className="iv-short"><span><Bolt size={13} /> Say it in 30 seconds</span><p>{inline(data.short)}</p></div>
          <Blocks blocks={data.answer} />
          {data.followups.length > 0 && (
            <div className="iv-follow"><h4>The interviewer may ask next</h4><ul>{data.followups.map((f, i) => <li key={i}>{inline(f)}</li>)}</ul></div>
          )}
        </>
      )}
    </div>
  );
}

function Marks({ q, st, mark, topic, canMark }) {
  const [copied, setCopied] = useState(false);
  const copy = () => { navigator.clipboard?.writeText(`${location.origin}/app/interview?q=${q.id}`).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1500); }).catch(() => {}); };
  const pick = (state) => mark(q.id, { state: st.state === state ? null : state });
  return (
    <div className="iv-act">
      {canMark && <>
        <button className={`iv-m nailed ${st.state === 'nailed' ? 'on' : ''}`} onClick={() => pick('nailed')}><Check size={15} /> Nailed it</button>
        <button className={`iv-m revise ${st.state === 'revise' ? 'on' : ''}`} onClick={() => pick('revise')}><Flag size={15} /> Revise later</button>
      </>}
      <button className={`iv-m save ${st.saved ? 'on' : ''}`} onClick={() => mark(q.id, { saved: !st.saved })} aria-pressed={!!st.saved}><Star size={15} fill={st.saved ? 'currentColor' : 'none'} /> {st.saved ? 'Saved' : 'Save'}</button>
      <button className="iv-m" onClick={copy}><Copy size={14} /> {copied ? 'Link copied' : 'Copy link'}</button>
      {q.lecture && <Link className="iv-m lec" to={`/read/${q.topic}/${q.lecture}`}>Read the lecture <Chev size={14} /></Link>}
    </div>
  );
}

function QuestionCard({ q, ix, open, toggle, gate, status, mark }) {
  const [revealed, setRevealed] = useState(false);
  useEffect(() => { if (!open) setRevealed(false); }, [open]);
  const st = status[q.id] || {};
  const topic = ix.topicById[q.topic];
  const cos = q.companies.map((c) => ix.coById[c]);
  const show = !gate || revealed;
  return (
    <article className={`iv-q ${open ? 'open' : ''} ${st.state || ''}`} id={`q-${q.id}`}>
      <button className="iv-qh" onClick={toggle} aria-expanded={open}>
        <span className={`iv-lvdot ${q.level}`} title={LEVEL_L[q.level]} />
        <span className="iv-qt">
          <b>{q.q}</b>
          <small>
            {topic && <span><TechIcon name={topic.icon} size={13} /> {topic.title}</span>}
            <span>{LEVEL_L[q.level]}</span>
            <span>{ix.kinds.find(([k]) => k === q.kind)?.[1]}</span>
            {q.code && <span>Code</span>}{q.diagram && <span>Diagram</span>}
          </small>
        </span>
        <span className="iv-cos">{cos.slice(0, 4).map((c) => <CoTile key={c.id} c={c} size={26} />)}{cos.length > 4 && <em>+{cos.length - 4}</em>}</span>
        {st.state && <span className={`iv-badge ${st.state}`}>{st.state === 'nailed' ? <Check size={13} /> : <Flag size={13} />}</span>}
        {st.saved && <span className="iv-badge save"><Star size={13} fill="currentColor" /></span>}
        <Chev size={17} className="iv-chev" />
      </button>
      {open && (
        <>
          <Answer id={q.id} q={q} ix={ix} gate={gate} revealed={revealed} onReveal={() => setRevealed(true)} />
          <Marks q={q} st={st} mark={mark} topic={topic} canMark={show} />
        </>
      )}
    </article>
  );
}

// ---------- company and type information ----------

function Playbook({ co, tier }) {
  return (
    <section className="iv-play" style={{ '--ac': TIER_COLOR[co.tier] }}>
      <div className="iv-play-h">
        <CoTile c={co} size={52} />
        <div>
          <h3>{co.name}</h3>
          <p>{co.tagline}</p>
        </div>
        <div className="iv-diff"><small>Difficulty</small><Dots n={co.difficulty} /></div>
      </div>
      <h4>How the interview usually goes</h4>
      <ol className="iv-rounds">
        {co.process.map((r, i) => <li key={i}><span>{i + 1}</span><div><b>{r.name}</b><p>{r.what}</p></div></li>)}
      </ol>
      <div className="iv-play-2">
        <div><h4>What they focus on</h4><div className="iv-focus">{co.focus.map((f) => <span key={f}>{f}</span>)}</div></div>
        <div><h4>How to prepare</h4><ul>{co.prep.map((p, i) => <li key={i}>{p}</li>)}</ul></div>
      </div>
      <p className="iv-fine">This is the commonly reported shape of the process. Companies change it by role, level, city and year, so check the current job post too.</p>
    </section>
  );
}

// ---------- mock round ----------

const fmtTime = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const SpeechRec = typeof window !== 'undefined' ? window.SpeechRecognition || window.webkitSpeechRecognition : null;
const norm = (t) => t.toLowerCase().replace(/[^a-z0-9+#. ]+/g, ' ');

// The terms an interviewer listens for: code words and bold words in the model's 30-second answer.
function keyTerms(short) {
  const out = [];
  for (const m of (short || '').matchAll(/`([^`]{2,28})`|\*\*([^*]{2,28})\*\*/g)) {
    const t = (m[1] || m[2]).trim();
    if (!out.some((x) => x.toLowerCase() === t.toLowerCase())) out.push(t);
  }
  return out.slice(0, 6);
}

// Dictation, where the browser offers it. The text is only used on this screen.
function useDictation(onText) {
  const rec = useRef(null);
  const [on, setOn] = useState(false);
  const [interim, setInterim] = useState('');
  const stop = () => { rec.current?.stop(); };
  const start = () => {
    if (!SpeechRec || rec.current) return;
    const r = new SpeechRec();
    r.lang = 'en-IN'; r.continuous = true; r.interimResults = true;
    r.onresult = (e) => {
      let live = '';
      for (let i = e.resultIndex; i < e.results.length; i++) { const t = e.results[i][0].transcript; if (e.results[i].isFinal) onText(t.trim()); else live += t; }
      setInterim(live);
    };
    r.onend = () => { rec.current = null; setOn(false); setInterim(''); };
    r.onerror = () => { rec.current = null; setOn(false); setInterim(''); };
    rec.current = r; setOn(true); r.start();
  };
  useEffect(() => () => rec.current?.abort(), []);
  return { supported: !!SpeechRec, on, interim, toggle: () => (rec.current ? stop() : start()), stop };
}

function MockRound({ pool, ix, mark, onClose }) {
  const [phase, setPhase] = useState('setup'); // setup | ask | check | end
  const [cfg, setCfg] = useState({ count: Math.min(5, pool.length), mins: 3 });
  const [list, setList] = useState([]);
  const [at, setAt] = useState(0);
  const [secs, setSecs] = useState(0);        // time left for this question
  const [used, setUsed] = useState(0);        // time taken to answer it
  const [text, setText] = useState('');
  const [rounds, setRounds] = useState([]);   // per question: { q, text, used, state }
  const [past, setPast] = useState(null);
  const saved = useRef(false);
  const q = list[at];
  const { data } = useAnswer(q?.id, !!q);
  const dict = useDictation((t) => setText((x) => (x ? `${x} ${t}` : t)));
  // Escape closes only the round (the page behind would otherwise close with it), and not while dictating into the box.
  useEffect(() => {
    const k = (e) => { if (e.key !== 'Escape') return; e.stopImmediatePropagation(); dict.stop(); onClose(); };
    window.addEventListener('keydown', k, true);
    return () => window.removeEventListener('keydown', k, true);
  }, []); // eslint-disable-line
  useEffect(() => { api.get('/api/interview/mock').then((r) => setPast(r.rounds)).catch(() => setPast([])); }, []);

  // The clock counts down while you answer. It does not cut you off; it tells you the time is up.
  useEffect(() => {
    if (phase !== 'ask') return;
    const t = setInterval(() => { setSecs((s) => s - 1); setUsed((u) => u + 1); }, 1000);
    return () => clearInterval(t);
  }, [phase, at]);

  const begin = (src = pool, count = cfg.count) => {
    const picks = [...src].sort(() => Math.random() - 0.5).slice(0, count);
    setList(picks); setRounds([]); setAt(0); setText(''); saved.current = false;
    setSecs(cfg.mins * 60); setUsed(0); setPhase('ask');
  };
  const check = () => { dict.stop(); setPhase('check'); };
  const rate = (state) => {
    mark(q.id, { state });
    const row = { q, text, used, state, terms: keyTerms(data?.short) };
    const all = [...rounds, row];
    setRounds(all);
    if (at + 1 < list.length) { setAt(at + 1); setText(''); setSecs(cfg.mins * 60); setUsed(0); setPhase('ask'); return; }
    setPhase('end');
    if (!saved.current) {
      saved.current = true;
      const label = [...new Set(list.map((x) => ix.topicById[x.topic]?.title).filter(Boolean))].slice(0, 2).join(', ');
      api.post('/api/interview/mock', { total: all.length, nailed: all.filter((r) => r.state === 'nailed').length, answered: all.filter((r) => r.text.trim()).length, secs: all.reduce((n, r) => n + r.used, 0), label }).catch(() => {});
    }
  };

  const nailed = rounds.filter((r) => r.state === 'nailed').length;
  const total = rounds.reduce((n, r) => n + r.used, 0);
  const revise = rounds.filter((r) => r.state === 'revise').map((r) => r.q);
  const left = Math.max(secs, 0);
  const pct = Math.max(0, Math.min(100, (secs / (cfg.mins * 60)) * 100));
  const typed = norm(text);

  // Drawn on the page itself, so it sits above the tab bar instead of under it.
  return createPortal(
    <div className="iv-mock" role="dialog" aria-label="Mock round">
      <div className="iv-mock-in">
        <button className="x" onClick={() => { dict.stop(); onClose(); }} aria-label="Close mock round"><X size={18} /></button>

        {phase === 'setup' && (
          <div className="mk-setup">
            <p className="eyebrow">Mock round</p>
            <h3>Say it like it is the real thing.</h3>
            <p className="muted">Random questions from your current view, a timer for each, and your own answer written or spoken before you see the model answer.</p>
            <div className="mk-opt"><b>Questions</b><div>{[3, 5, 10].filter((n) => n <= pool.length || n === 3).map((n) => <button key={n} className={cfg.count === Math.min(n, pool.length) ? 'on' : ''} onClick={() => setCfg({ ...cfg, count: Math.min(n, pool.length) })}>{Math.min(n, pool.length)}</button>)}</div></div>
            <div className="mk-opt"><b>Time for each</b><div>{[2, 3, 5].map((m) => <button key={m} className={cfg.mins === m ? 'on' : ''} onClick={() => setCfg({ ...cfg, mins: m })}>{m} min</button>)}</div></div>
            {past?.length > 0 && <p className="mk-past">Last round: <b>{past[0].nailed}/{past[0].total}</b> nailed in {fmtTime(past[0].secs)}{past[0].label ? ` · ${past[0].label}` : ''}</p>}
            <div className="iv-mock-btns"><button className="btn" onClick={() => begin()} disabled={!pool.length}><Play size={13} /> Start the round</button></div>
          </div>
        )}

        {(phase === 'ask' || phase === 'check') && q && (
          <>
            <div className="iv-mock-top"><span>Question {at + 1} of {list.length}</span>{phase === 'ask' && <span className={`iv-timer ${secs <= 20 ? 'low' : ''} ${secs < 0 ? 'over' : ''}`}><Clock size={14} /> {secs < 0 ? `+${fmtTime(-secs)} over` : fmtTime(left)}</span>}</div>
            <div className="iv-mock-bar"><i style={{ width: `${((at + (phase === 'check' ? 1 : 0)) / list.length) * 100}%` }} /></div>
            <div className="iv-meta"><span className={`iv-lv ${q.level}`}>{LEVEL_L[q.level]}</span><span className="iv-chip">{ix.topicById[q.topic]?.title}</span>{q.companies.slice(0, 3).map((c) => <span key={c} className="iv-chip">{ix.coById[c].name}</span>)}</div>
            <h3 className="iv-mock-q">{q.q}</h3>

            {phase === 'ask' && (
              <>
                <div className="mk-clock" aria-hidden><i style={{ width: `${pct}%` }} className={secs <= 20 ? 'low' : ''} /></div>
                {secs < 0 && <p className="mk-over" role="status">Time is up. Finish your thought and check your answer.</p>}
                <label className="mk-ans">
                  <span>Your answer {dict.supported && <small>· type it, or tap the mic and say it</small>}</span>
                  <textarea rows={5} value={text + (dict.interim ? ` ${dict.interim}` : '')} onChange={(e) => setText(e.target.value)} placeholder="Answer as you would in the room. Start with the one-line version, then the detail." />
                </label>
                <div className="mk-row">
                  {dict.supported && <button type="button" className={`iv-m mic ${dict.on ? 'on' : ''}`} onClick={dict.toggle} aria-pressed={dict.on}><Mic size={15} /> {dict.on ? 'Listening… tap to stop' : 'Speak your answer'}</button>}
                  <button className="btn" onClick={check}>{text.trim() ? 'Check my answer' : 'Skip typing, show the answer'}</button>
                </div>
              </>
            )}

            {phase === 'check' && (
              <>
                <div className="mk-cmp">
                  <section className="mk-mine">
                    <h4>You · {fmtTime(used)}</h4>
                    {text.trim() ? <p>{text}</p> : <p className="muted">You answered out loud. That counts. Compare it with the points on the right.</p>}
                    {data && keyTerms(data.short).length > 0 && (
                      <div className="mk-terms"><small>Key terms an interviewer listens for</small>
                        <div>{keyTerms(data.short).map((t) => { const hit = text.trim() && typed.includes(norm(t).trim()); return <span key={t} className={hit ? 'hit' : ''}>{hit ? <Check size={11} /> : null}{t}</span>; })}</div>
                        {!text.trim() && <small>Tick them off in your head.</small>}
                      </div>
                    )}
                  </section>
                  <section className="mk-model">
                    <h4>Model answer</h4>
                    {data ? <div className="iv-short"><span><Bolt size={13} /> Say it in 30 seconds</span><p>{inline(data.short)}</p></div> : <Loader small />}
                  </section>
                </div>
                {data && <details className="mk-full"><summary>Full explanation{data.followups.length ? ' and follow-ups' : ''}</summary><Blocks blocks={data.answer} />{data.followups.length > 0 && <div className="iv-follow"><h4>The interviewer may ask next</h4><ul>{data.followups.map((f, i) => <li key={i}>{inline(f)}</li>)}</ul></div>}</details>}
                <p className="mk-q">How did it go?</p>
                <div className="iv-act sticky">
                  <button className="iv-m nailed" onClick={() => rate('nailed')}><Check size={15} /> Nailed it</button>
                  <button className="iv-m revise" onClick={() => rate('revise')}><Flag size={15} /> Revise later</button>
                </div>
              </>
            )}
          </>
        )}

        {phase === 'end' && (
          <div className="iv-mock-end">
            <h3>Round complete</h3>
            <p className="iv-mock-score"><b>{nailed}</b> of {rounds.length} nailed</p>
            <div className="mk-stats"><span><b>{fmtTime(total)}</b>total time</span><span><b>{fmtTime(Math.round(total / Math.max(1, rounds.length)))}</b>per question</span><span><b>{rounds.filter((r) => r.text.trim()).length}</b>written answers</span></div>
            <ul className="mk-sum">{rounds.map((r) => <li key={r.q.id} className={r.state}><span>{r.state === 'nailed' ? <Check size={13} /> : <Flag size={13} />}</span><div><b>{r.q.q}</b><small>{fmtTime(r.used)}{r.text.trim() ? ` · ${r.text.trim().split(/\s+/).length} words` : ' · spoken'}</small></div></li>)}</ul>
            <div className="iv-mock-btns">
              {revise.length > 0 && <button className="btn" onClick={() => begin(revise, revise.length)}>Retry the {revise.length === 1 ? 'one' : revise.length} to revise</button>}
              <button className={`btn ${revise.length ? 'ghost' : ''}`} onClick={() => { setPhase('setup'); setPast(null); api.get('/api/interview/mock').then((r) => setPast(r.rounds)).catch(() => {}); }}>New round</button>
              <button className="btn ghost" onClick={onClose}>Back to questions</button>
            </div>
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}

// ---------- the page ----------

const FILTERS = ['tier', 'company', 'topic', 'level', 'kind', 'round', 'status', 's'];

export function InterviewSheet() {
  const { iv, loadInterview, markQuestion } = useStore();
  const [params, setParams] = useSearchParams();
  const [gate, setGate] = useGate();
  const [limit, setLimit] = useState(30);
  const [mock, setMock] = useState(false);
  const listTop = useRef(null);
  useEffect(() => { loadInterview(); }, [loadInterview]);

  const ix = useMemo(() => iv && {
    ...iv,
    coById: Object.fromEntries(iv.companies.map((c) => [c.id, c])),
    topicById: Object.fromEntries(iv.topics.map((t) => [t.id, t])),
  }, [iv]);

  const get = (k) => params.get(k) || '';
  const set = (patch) => {
    const next = new URLSearchParams(params);
    for (const [k, v] of Object.entries(patch)) { if (v) next.set(k, v); else next.delete(k); }
    if (!('q' in patch) && Object.keys(patch).some((k) => FILTERS.includes(k))) next.delete('q');
    setParams(next, { replace: true });
    setLimit(30);
  };

  const filters = Object.fromEntries(FILTERS.map((k) => [k, get(k)]));
  const status = iv?.status || {};
  const list = useMemo(() => {
    if (!ix) return [];
    const needle = filters.s.trim().toLowerCase();
    return ix.questions.filter((q) => {
      const cos = q.companies.map((c) => ix.coById[c]);
      if (filters.tier && !cos.some((c) => c.tier === filters.tier)) return false;
      if (filters.company && !q.companies.includes(filters.company)) return false;
      if (filters.topic && (filters.topic.startsWith('cat:') ? ix.topicById[q.topic]?.category !== filters.topic.slice(4) : q.topic !== filters.topic)) return false;
      if (filters.level && q.level !== filters.level) return false;
      if (filters.kind && q.kind !== filters.kind) return false;
      if (filters.round && q.round !== filters.round) return false;
      const st = status[q.id] || {};
      if (filters.status === 'todo' && st.state) return false;
      if (filters.status === 'revise' && st.state !== 'revise') return false;
      if (filters.status === 'nailed' && st.state !== 'nailed') return false;
      if (filters.status === 'saved' && !st.saved) return false;
      if (needle && !`${q.q} ${ix.topicById[q.topic]?.title} ${cos.map((c) => c.name).join(' ')}`.toLowerCase().includes(needle)) return false;
      return true;
    });
  }, [ix, status, ...FILTERS.map((k) => filters[k])]);

  // A shared link or a lecture can open one question: make sure it is on screen.
  const openId = get('q');
  useEffect(() => {
    if (!openId || !ix) return;
    const i = list.findIndex((q) => q.id === openId);
    if (i >= limit) setLimit(i + 1);
    const t = setTimeout(() => document.getElementById(`q-${openId}`)?.scrollIntoView({ block: 'start', behavior: 'smooth' }), 250);
    return () => clearTimeout(t);
  }, [openId, !!ix]);

  if (!ix) return <Sheet title="Company interviews" wide><Loader small /></Sheet>;

  const tier = ix.tiers.find((t) => t.id === filters.tier);
  const company = ix.coById[filters.company];
  const tierCompanies = ix.companies.filter((c) => c.tier === filters.tier);
  const nailed = list.filter((q) => status[q.id]?.state === 'nailed').length;
  const counts = { all: ix.questions.length, saved: Object.values(status).filter((s) => s.saved).length, revise: Object.values(status).filter((s) => s.state === 'revise').length, nailed: Object.values(status).filter((s) => s.state === 'nailed').length };
  const active = FILTERS.some((k) => filters[k]);
  // Questions you have not nailed yet come first in the pool; if almost everything is nailed, the whole view is used.
  const mockPool = (() => { const fresh = list.filter((q) => status[q.id]?.state !== 'nailed'); return fresh.length >= 3 ? fresh : list; })();

  return (
    <Sheet title="Company interviews" sub="Real questions, grouped by the kind of company that asks them, with answers you can learn from." wide>
      <div className="iv">
        <div className="iv-top">
          <div className="iv-prog"><b>{counts.nailed}</b><span>of {counts.all} nailed</span><div className="bar"><i style={{ width: `${(counts.nailed / counts.all) * 100}%` }} /></div></div>
          <p className="iv-fine"><Link to="/app/hr" className="linkish">Preparing for the HR round? Open the HR and referral guide <Chev size={13} /></Link></p>
          <p className="iv-fine">Compiled from the rounds each company is known to run and from interview experiences shared publicly. Treat it as practice, not a leak. Companies change their process often.</p>
        </div>

        <div className="iv-tiers" role="tablist" aria-label="Company type">
          {ix.tiers.map((t) => (
            <button key={t.id} role="tab" aria-selected={filters.tier === t.id} className={`iv-tier ${filters.tier === t.id ? 'on' : ''}`} style={{ '--ac': TIER_COLOR[t.id] }} onClick={() => set({ tier: filters.tier === t.id ? '' : t.id, company: '' })}>
              <span className="iv-tier-t">{t.title}</span>
              <small>{t.short}</small>
              <span className="iv-tier-n">{t.count} questions</span>
              <span className="iv-tier-co">{(t.id === 'startup' ? ['OpenAI', 'Zepto', 'Notion', 'Supabase'].map((name) => ({ id: name, name, tier: 'startup' })) : ix.companies.filter((c) => c.tier === t.id).slice(0, 4)).map((c) => <CoTile key={c.id} c={c} size={24} />)}</span>
            </button>
          ))}
        </div>

        {tier && (
          <>
            <div className="iv-tierinfo" style={{ '--ac': TIER_COLOR[tier.id] }}><p>{tier.blurb}</p><small>{tier.who}</small></div>
            <div className="iv-cos-row">
              <button className={`iv-cochip ${!filters.company ? 'on' : ''}`} onClick={() => set({ company: '' })}>All {tier.title.toLowerCase().includes('startups') ? 'types' : 'companies'}</button>
              {tierCompanies.map((c) => (
                <button key={c.id} className={`iv-cochip ${filters.company === c.id ? 'on' : ''}`} style={{ '--ac': TIER_COLOR[c.tier] }} onClick={() => set({ company: filters.company === c.id ? '' : c.id })}>
                  <CoTile c={c} size={22} /> {c.name} <em>{c.count}</em>
                </button>
              ))}
            </div>
          </>
        )}
        {company && <Playbook co={company} />}

        <div className="iv-filters" ref={listTop}>
          <label className="iv-search"><Search size={16} /><input value={filters.s} onChange={(e) => set({ s: e.target.value })} placeholder="Search questions, topics or companies" aria-label="Search questions" /></label>
          <div className="iv-selects">
            <select value={filters.topic} onChange={(e) => set({ topic: e.target.value })} aria-label="Topic">
              <option value="">All topics</option>
              {ix.categories.map((c) => {
                const ts = ix.topics.filter((t) => t.category === c.id);
                return ts.length ? <optgroup key={c.id} label={c.label}><option value={`cat:${c.id}`}>All {c.label}</option>{ts.map((t) => <option key={t.id} value={t.id}>{t.title} ({t.count})</option>)}</optgroup> : null;
              })}
            </select>
            <select value={filters.kind} onChange={(e) => set({ kind: e.target.value })} aria-label="Type of question"><option value="">Any type</option>{ix.kinds.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
            <select value={filters.round} onChange={(e) => set({ round: e.target.value })} aria-label="Round"><option value="">Any round</option>{ix.rounds.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
          </div>
          <div className="iv-pills">
            <div role="group" aria-label="Level">{Object.entries(LEVEL_L).map(([k, l]) => <button key={k} className={`${filters.level === k ? 'on' : ''} ${k}`} onClick={() => set({ level: filters.level === k ? '' : k })}>{l}</button>)}</div>
            <div role="group" aria-label="Your progress">
              {[['todo', 'To do'], ['revise', `Revise${counts.revise ? ` (${counts.revise})` : ''}`], ['nailed', `Nailed${counts.nailed ? ` (${counts.nailed})` : ''}`], ['saved', `Saved${counts.saved ? ` (${counts.saved})` : ''}`]].map(([k, l]) => <button key={k} className={filters.status === k ? 'on' : ''} onClick={() => set({ status: filters.status === k ? '' : k })}>{l}</button>)}
            </div>
          </div>
        </div>

        <div className="iv-bar">
          <p><b>{list.length}</b> {list.length === 1 ? 'question' : 'questions'}{list.length > 0 && <> · <span>{nailed} nailed in this view</span></>}</p>
          <div>
            {active && <button className="linkish" onClick={() => { setParams({}, { replace: true }); setLimit(30); }}>Clear filters</button>}
            <label className="iv-gate"><input type="checkbox" checked={gate} onChange={(e) => setGate(e.target.checked)} /> Hide answers until I ask</label>
            <button className="btn sm" onClick={() => setMock(true)} disabled={!list.length}><Play size={12} /> Mock round</button>
          </div>
        </div>

        <div className="iv-list">
          {list.slice(0, limit).map((q) => (
            <QuestionCard key={q.id} q={q} ix={ix} open={openId === q.id} toggle={() => set({ q: openId === q.id ? '' : q.id })} gate={gate} status={status} mark={markQuestion} />
          ))}
          {!list.length && <div className="iv-empty"><h4>No questions match</h4><p className="muted">Try another company or topic, or clear the filters.</p></div>}
          {list.length > limit && <button className="btn ghost iv-more" onClick={() => setLimit(limit + 30)}>Show more ({list.length - limit} left)</button>}
        </div>
      </div>
      {mock && <MockRound pool={mockPool} ix={ix} mark={markQuestion} onClose={() => setMock(false)} />}
    </Sheet>
  );
}

// ---------- shown at the end of a lecture and on the topic page ----------

export function AskedInInterviews({ tid, lid }) {
  const { iv, loadInterview } = useStore();
  useEffect(() => { loadInterview(); }, [loadInterview]);
  if (!iv) return null;
  const topicQs = iv.questions.filter((q) => q.topic === tid);
  if (!topicQs.length) return null;
  const rank = (q) => (q.lecture === lid ? 0 : 1);
  const picks = [...topicQs].sort((a, b) => rank(a) - rank(b)).slice(0, 4);
  const coById = Object.fromEntries(iv.companies.map((c) => [c.id, c]));
  return (
    <section className="iv-asklec">
      <div className="iv-asklec-h"><h3>Asked in interviews</h3><Link to={`/app/interview?topic=${tid}`} className="linkish">All {topicQs.length} <Chev size={14} /></Link></div>
      <p>Questions on this topic that companies are known to ask. Try them now while it is fresh.</p>
      {picks.map((q) => (
        <Link key={q.id} to={`/app/interview?topic=${tid}&q=${q.id}`} className="iv-askrow">
          <span className={`iv-lvdot ${q.level}`} />
          <b>{q.q}</b>
          <span className="iv-cos">{q.companies.slice(0, 3).map((c) => <CoTile key={c} c={coById[c]} size={24} />)}{q.companies.length > 3 && <em>+{q.companies.length - 3}</em>}</span>
          <Chev size={15} />
        </Link>
      ))}
    </section>
  );
}
