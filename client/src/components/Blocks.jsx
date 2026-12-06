import { useState, useMemo } from 'react';
import { highlight } from '../lib/highlight.js';
import { inline } from '../lib/inline.jsx';
import Diagram from './Diagrams.jsx';
import { Copy, Check, Bulb, Alert, Info, Target, Flag, Brain, Spark, Pen, X } from './Icons.jsx';

const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
export const headingId = (text) => 'h-' + slug(text);

const CALL = {
  tip: [Bulb, 'Pro tip'], warn: [Alert, 'Heads up'], info: [Info, 'Good to know'],
  interview: [Target, 'Interview alert'], mistake: [X, 'Common mistake'], remember: [Flag, 'Remember'],
};

const NoteArrow = () => (
  <svg className="cn-arrow" viewBox="0 0 40 30" width="34" height="26" aria-hidden>
    <path d="M6 28 C 4 14, 14 8, 33 8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M26 2 L34 8 L26 15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

function CodeBody({ code, lang, notes = [] }) {
  const lines = useMemo(() => highlight(code, lang), [code, lang]);
  const byLine = {};
  const raw = code.split('\n');
  notes.forEach((n, i) => {
    let ln = n.line; // notes landing on a blank line attach to the nearest code line above
    while (ln > 1 && !raw[ln - 1]?.trim()) ln--;
    (byLine[ln] ||= []).push({ ...n, k: i + 1 });
  });
  return (
    <pre className="code-pre">
      <code>
        {lines.map((toks, i) => {
          const ns = byLine[i + 1];
          return (
            <div key={i}>
              <div className={`cl ${ns ? 'has-note' : ''}`}>
                <span className="ln">{i + 1}</span>
                <span className="lt">{toks.length ? toks.map((t, j) => <span key={j} className={`t-${t.c}`}>{t.s}</span>) : '​'}</span>
                {ns && <span className="cl-badge">{ns.map((n) => n.k).join(',')}</span>}
              </div>
              {ns && ns.map((n, k) => (
                <div className="cn" key={k}>
                  <span className="ln" />
                  <span className="cn-body"><NoteArrow /><span><i>{n.k}</i>{inline(n.text)}</span></span>
                </div>
              ))}
            </div>
          );
        })}
      </code>
    </pre>
  );
}

function CopyBtn({ text }) {
  const [ok, setOk] = useState(false);
  return (
    <button className="copy" onClick={() => { navigator.clipboard?.writeText(text); setOk(true); setTimeout(() => setOk(false), 1400); }} aria-label="Copy code">
      {ok ? <Check size={14} /> : <Copy size={14} />}{ok ? 'Copied' : 'Copy'}
    </button>
  );
}

function Code({ b }) {
  return (
    <div className="code">
      <div className="code-bar">
        <span className="dots"><i /><i /><i /></span>
        <span className="code-title">{b.title || b.lang}</span>
        <span className="code-lang">{b.lang}</span>
        <CopyBtn text={b.code} />
      </div>
      <CodeBody code={b.code} lang={b.lang} notes={b.notes} />
      {b.output != null && <div className="code-out"><span>output</span><pre>{b.output}</pre></div>}
    </div>
  );
}

function CodeTabs({ b }) {
  const [i, setI] = useState(0);
  const t = b.tabs[i];
  return (
    <div className="code">
      <div className="code-bar tabs">
        <span className="dots"><i /><i /><i /></span>
        <div className="tabs-row">{b.tabs.map((x, k) => <button key={k} className={k === i ? 'on' : ''} onClick={() => setI(k)}>{x.label}</button>)}</div>
        <CopyBtn text={t.code} />
      </div>
      <CodeBody code={t.code} lang={t.lang} notes={t.notes} />
      {t.output != null && <div className="code-out"><span>output</span><pre>{t.output}</pre></div>}
    </div>
  );
}

function Quiz({ b }) {
  const [pick, setPick] = useState(null);
  const done = pick !== null;
  return (
    <div className="quiz">
      <div className="quiz-h"><span>Quick check</span></div>
      <p className="quiz-q">{inline(b.q)}</p>
      <div className="quiz-opts">
        {b.options.map((o, i) => {
          const cls = !done ? '' : i === b.answer ? 'right' : i === pick ? 'wrong' : 'dim';
          return (
            <button key={i} className={cls} disabled={done} onClick={() => setPick(i)}>
              <span className="qo-k">{String.fromCharCode(65 + i)}</span><span>{inline(o)}</span>
            </button>
          );
        })}
      </div>
      {done && (
        <div className={`quiz-why ${pick === b.answer ? 'ok' : 'no'}`}>
          <b>{pick === b.answer ? 'Correct.' : 'Not quite.'}</b> {inline(b.why)}
          <button className="linkish" onClick={() => setPick(null)}>Try again</button>
        </div>
      )}
    </div>
  );
}

function QA({ b }) {
  const [open, setOpen] = useState(new Set());
  const tog = (i) => setOpen((s) => { const n = new Set(s); n.has(i) ? n.delete(i) : n.add(i); return n; });
  return (
    <div className="qa">
      <div className="qa-h"><Target size={17} /> {b.title || 'Interview questions'} <small>Click a question to reveal the answer</small></div>
      {b.items.map((it, i) => (
        <div className={`qa-i ${open.has(i) ? 'open' : ''}`} key={i}>
          <button onClick={() => tog(i)}><span className="qa-n">Q{i + 1}</span><span className="qa-q">{inline(it.q)}</span><span className="qa-pl">+</span></button>
          <div className="qa-a"><div>{String(it.a).split('\n\n').map((p, k) => <p key={k}>{inline(p)}</p>)}</div></div>
        </div>
      ))}
    </div>
  );
}

function Side({ s }) {
  return (
    <div className={`cmp-side ${s.tone || 'neutral'}`}>
      <h5>{s.tone === 'bad' ? '✗ ' : s.tone === 'good' ? '✓ ' : ''}{inline(s.title)}</h5>
      {s.items && <ul>{s.items.map((x, i) => <li key={i}>{inline(x)}</li>)}</ul>}
      {s.code && <CodeBody code={s.code} lang={s.lang || 'js'} notes={s.notes} />}
    </div>
  );
}

export function Block({ b }) {
  switch (b.t) {
    case 'h': return <h2 className="b-h" id={headingId(b.text)}>{inline(b.text)}</h2>;
    case 'h3': return <h3 className="b-h3">{inline(b.text)}</h3>;
    case 'p': return <p className="b-p">{inline(b.text)}</p>;
    case 'list': { const L = b.ordered ? 'ol' : 'ul'; return <L className="b-list">{b.items.map((x, i) => <li key={i}>{inline(x)}</li>)}</L>; }
    case 'callout': { const [Ic, label] = CALL[b.kind] || CALL.info; return <aside className={`callout ${b.kind}`}><div className="co-h"><Ic size={16} />{b.title || label}</div><p>{inline(b.text)}</p></aside>; }
    case 'hand': return <div className="hand"><p>{inline(b.text)}</p></div>;
    case 'analogy': return <div className="analogy"><div className="an-h"><Brain size={16} /> {b.title || 'Think of it this way'}</div><p>{inline(b.text)}</p></div>;
    case 'code': return <Code b={b} />;
    case 'codetabs': return <CodeTabs b={b} />;
    case 'compare': return <div className="cmp"><Side s={b.left} /><div className="cmp-vs">VS</div><Side s={b.right} /></div>;
    case 'table':
      return (
        <div className="tbl">
          {b.title && <div className="tbl-t">{inline(b.title)}</div>}
          <div className="tbl-s"><table>
            <thead><tr>{b.head.map((h, i) => <th key={i}>{inline(h)}</th>)}</tr></thead>
            <tbody>{b.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{inline(c)}</td>)}</tr>)}</tbody>
          </table></div>
        </div>
      );
    case 'diagram': return <Diagram b={b} />;
    case 'steps': return <ol className="steps">{b.items.map((s, i) => <li key={i}><span className="st-n">{i + 1}</span><div><b>{inline(s.title)}</b><p>{inline(s.text)}</p></div></li>)}</ol>;
    case 'cards': return <div className="cards">{b.items.map((c, i) => <div className="mini" key={i}>{c.icon && <span className="mini-i">{c.icon}</span>}<b>{inline(c.title)}</b><p>{inline(c.text)}</p></div>)}</div>;
    case 'qa': return <QA b={b} />;
    case 'quiz': return <Quiz b={b} />;
    case 'keypoints': return <div className="keys"><div className="keys-h">{b.title || 'Key takeaways'}</div><ul>{b.items.map((x, i) => <li key={i}><Check size={15} /><span>{inline(x)}</span></li>)}</ul></div>;
    default: return null;
  }
}

export default function Blocks({ blocks }) {
  return <div className="blocks">{blocks.map((b, i) => <Block key={i} b={b} />)}</div>;
}
