import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { api } from '../lib/api.js';
import { useStore } from '../lib/store.jsx';
import { inline } from '../lib/inline.jsx';
import { Sheet } from './AppShell.jsx';
import Blocks from '../components/Blocks.jsx';
import TechIcon from '../components/TechIcon.jsx';
import Loader from '../components/Loader.jsx';
import { Check, Chev, Search, Star, Clock, Play, Copy, X, Flag, Bolt } from '../components/Icons.jsx';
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

function MockRound({ list, ix, status, mark, onClose }) {
  const [at, setAt] = useState(0);
  const [shown, setShown] = useState(false);
  const [secs, setSecs] = useState(0);
  const [result, setResult] = useState({});
  const q = list[at];
  const done = at >= list.length;
  useEffect(() => { setSecs(0); setShown(false); }, [at]);
  useEffect(() => { if (done) return; const t = setInterval(() => setSecs((s) => s + 1), 1000); return () => clearInterval(t); }, [at, done]);
  const { data } = useAnswer(q?.id, !!q);

  const rate = (state) => { mark(q.id, { state }); setResult((r) => ({ ...r, [q.id]: state })); setAt(at + 1); };
  const time = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;
  const nailed = Object.values(result).filter((s) => s === 'nailed').length;

  return (
    <div className="iv-mock" role="dialog" aria-label="Mock round">
      <div className="iv-mock-in">
        <button className="x" onClick={onClose} aria-label="Close mock round"><X size={18} /></button>
        {done ? (
          <div className="iv-mock-end">
            <h3>Round complete</h3>
            <p className="iv-mock-score"><b>{nailed}</b> of {list.length} nailed</p>
            {list.filter((x) => result[x.id] === 'revise').length > 0 && (
              <div className="iv-mock-rev"><h4>Worth another look</h4>{list.filter((x) => result[x.id] === 'revise').map((x) => <p key={x.id}>{x.q}</p>)}</div>
            )}
            <div className="iv-mock-btns"><button className="btn" onClick={onClose}>Back to questions</button></div>
          </div>
        ) : (
          <>
            <div className="iv-mock-top"><span>Question {at + 1} of {list.length}</span><span className="iv-timer"><Clock size={14} /> {time}</span></div>
            <div className="iv-mock-bar"><i style={{ width: `${(at / list.length) * 100}%` }} /></div>
            <div className="iv-meta"><span className={`iv-lv ${q.level}`}>{LEVEL_L[q.level]}</span><span className="iv-chip">{ix.topicById[q.topic]?.title}</span>{q.companies.slice(0, 3).map((c) => <span key={c} className="iv-chip">{ix.coById[c].name}</span>)}</div>
            <h3 className="iv-mock-q">{q.q}</h3>
            {!shown ? (
              <div className="iv-think"><p>Answer out loud as if the interviewer is listening. When you are ready, check yourself.</p><button className="btn" onClick={() => setShown(true)}>Show the answer</button></div>
            ) : (
              <>
                {data && <div className="iv-mock-ans"><div className="iv-short"><span><Bolt size={13} /> Say it in 30 seconds</span><p>{inline(data.short)}</p></div><Blocks blocks={data.answer} /></div>}
                <div className="iv-act sticky">
                  <button className="iv-m nailed" onClick={() => rate('nailed')}><Check size={15} /> Nailed it</button>
                  <button className="iv-m revise" onClick={() => rate('revise')}><Flag size={15} /> Revise later</button>
                </div>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}

// ---------- the page ----------

const FILTERS = ['tier', 'company', 'topic', 'level', 'kind', 'round', 'status', 's'];

export function InterviewSheet() {
  const { iv, loadInterview, markQuestion } = useStore();
  const [params, setParams] = useSearchParams();
  const [gate, setGate] = useGate();
  const [limit, setLimit] = useState(30);
  const [mock, setMock] = useState(null);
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
  const startMock = () => {
    const pool = list.filter((q) => status[q.id]?.state !== 'nailed');
    const src = pool.length >= 3 ? pool : list;
    setMock([...src].sort(() => Math.random() - 0.5).slice(0, 5));
  };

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
            <button className="btn sm" onClick={startMock} disabled={!list.length}><Play size={12} /> Mock round</button>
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
      {mock && <MockRound list={mock} ix={ix} status={status} mark={markQuestion} onClose={() => setMock(null)} />}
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
