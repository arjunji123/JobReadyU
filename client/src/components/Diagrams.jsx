import { useEffect, useRef, useState } from 'react';
import { inline } from '../lib/inline.jsx';

// Wide diagrams scroll sideways on small screens; say so, and offer a whole-picture view.
function Pan({ children, center }) {
  const ref = useRef(null);
  const [wide, setWide] = useState(false);
  const [fit, setFit] = useState(false);
  useEffect(() => {
    const el = ref.current;
    const measure = () => { if (!el.classList.contains('fit')) setWide(el.scrollWidth > el.clientWidth + 4); };
    measure();
    if (center) el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2; // a tree starts at the middle, where its root is
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <>
      <div ref={ref} className={`d-scroll ${fit ? 'fit' : ''}`}>{children}</div>
      {wide && (
        <div className="d-hint">
          <span>{fit ? 'Showing the whole diagram' : 'Swipe sideways to see more'}</span>
          <button type="button" onClick={() => setFit(!fit)}>{fit ? 'Zoom in' : 'Fit to screen'}</button>
        </div>
      )}
    </>
  );
}

export const TONES = {
  violet: ['var(--dg-accent)', 'rgba(62,207,142,.12)'],
  cyan: ['var(--dg-accent)', 'rgba(62,207,142,.12)'],
  pink: ['var(--dg-accent)', 'rgba(62,207,142,.12)'],
  accent: ['var(--dg-accent)', 'rgba(62,207,142,.12)'],
  amber: ['var(--amber)', 'rgba(214,167,86,.12)'],
  green: ['var(--green)', 'rgba(95,184,143,.12)'],
  red: ['var(--red)', 'rgba(217,119,111,.12)'],
  gray: ['var(--dg-gray)', 'rgba(138,144,162,.1)'],
};
const tone = (t) => TONES[t] || TONES.accent;

const ArrowSvg = ({ label }) => (
  <div className="fl-edge">
    {label && <span className="fl-edge-l">{label}</span>}
    <svg viewBox="0 0 48 14" className="fl-arrow"><path d="M0 7h42M36 1l7 6-7 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
  </div>
);

function Flow({ d }) {
  return (
    <div className={`d-flow ${d.direction === 'col' ? 'col' : ''}`}>
      {d.steps.map((s, i) => {
        const [c, bg] = tone(s.tone);
        return (
          <div className="fl-wrap" key={i}>
            <div className="fl-node" style={{ '--c': c, '--bg': bg }}>
              <span className="fl-n">{i + 1}</span>
              <b>{inline(s.label)}</b>
              {s.sub && <small>{inline(s.sub)}</small>}
            </div>
            {i < d.steps.length - 1 && <ArrowSvg label={d.edges?.[i]} />}
          </div>
        );
      })}
    </div>
  );
}

function Seq({ d }) {
  const n = d.actors.length, colW = Math.max(150, Math.min(230, 900 / n), ...d.actors.map((a) => a.length * 9 + 40)), W = n * colW, top = 54, rowH = 52;
  const H = top + d.messages.length * rowH + 24;
  const x = (i) => colW * i + colW / 2;
  return (
    <Pan>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ minWidth: Math.min(W, 560), width: '100%' }} className="d-seq">
        <defs>
          <marker id="sqa" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M1 1l6 3.5L1 8" fill="none" stroke="var(--dg-ink)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></marker>
        </defs>
        {d.actors.map((a, i) => {
          const [c] = tone(), w = Math.max(80, a.length * 9 + 26);
          return (
            <g key={i}>
              <line x1={x(i)} y1={top - 8} x2={x(i)} y2={H - 8} stroke="var(--line2)" strokeDasharray="4 5" />
              <rect x={x(i) - w / 2} y="6" width={w} height="34" rx="10" fill="var(--dg-node)" stroke={c} strokeWidth="1.4" />
              <text x={x(i)} y="28" textAnchor="middle" className="sq-actor">{a}</text>
            </g>
          );
        })}
        {d.messages.map((m, i) => {
          const y = top + 22 + i * rowH, x1 = x(m.from), x2 = x(m.to), self = m.from === m.to;
          if (self) return (
            <g key={i}>
              <path d={`M${x1} ${y - 8} h38 v22 h-38`} fill="none" stroke="var(--dg-ink)" strokeWidth="1.6" markerEnd="url(#sqa)" strokeDasharray={m.dashed ? '5 4' : undefined} />
              <text x={x1 + 46} y={y + 6} className="sq-msg">{m.text}</text>
            </g>
          );
          const dir = x2 > x1 ? 1 : -1;
          return (
            <g key={i}>
              <circle cx={i % 1 === 0 ? x1 : x1} cy={y} r="3" fill="var(--dg-ink)" />
              <line x1={x1} y1={y} x2={x2 - dir * 6} y2={y} stroke="var(--dg-ink)" strokeWidth="1.6" markerEnd="url(#sqa)" strokeDasharray={m.dashed ? '5 4' : undefined} />
              <text x={(x1 + x2) / 2} y={y - 9} textAnchor="middle" className="sq-msg">{i + 1}. {m.text}</text>
            </g>
          );
        })}
      </svg>
    </Pan>
  );
}

function Layers({ d }) {
  const n = d.layers.length;
  return (
    <div className="d-layers">
      {d.layers.map((l, i) => {
        const [c, bg] = tone(l.tone);
        return (
          <div key={i} className="ly" style={{ '--c': c, '--bg': bg, width: `${100 - (n - 1 - i) * 0 - Math.min(i * 3, 24)}%` }}>
            <span className="ly-n">{n - i}</span>
            <b>{inline(l.label)}</b>
            {l.sub && <small>{inline(l.sub)}</small>}
          </div>
        );
      })}
    </div>
  );
}

function layoutTree(node) {
  const NH = 44, GAP = 18, LV = 78;
  const wOf = (n) => Math.max(76, String(n.label).length * 8.6 + 28, String(n.sub || '').length * 6.4 + 22);
  const measure = (n) => { n._w = wOf(n); n._kids = (n.children || []).map(measure); n._sw = n._kids.length ? Math.max(n._w, n._kids.reduce((a, k) => a + k._sw, 0) + GAP * (n._kids.length - 1)) : n._w; return n; };
  const root = measure(JSON.parse(JSON.stringify(node)));
  const nodes = [], links = [];
  let maxD = 0;
  const place = (n, left, depth, parent) => {
    maxD = Math.max(maxD, depth);
    const cx = left + n._sw / 2, cy = depth * LV + NH / 2 + 6;
    const me = { x: cx, y: cy, w: n._w, label: n.label, sub: n.sub, depth };
    nodes.push(me); if (parent) links.push([parent, me]);
    let l = left + (n._sw - (n._kids.reduce((a, k) => a + k._sw, 0) + GAP * Math.max(0, n._kids.length - 1))) / 2;
    n._kids.forEach((k) => { place(k, l, depth + 1, me); l += k._sw + GAP; });
  };
  place(root, 0, 0, null);
  return { nodes, links, W: root._sw, H: (maxD + 1) * LV + 6, NH };
}
function Tree({ d }) {
  const { nodes, links, W, H, NH } = layoutTree(d.root);
  const cols = ['var(--dg-accent)', '#43bd86', '#38a473', '#2e8b61', '#267350'];
  return (
    <Pan center>
      <svg viewBox={`-6 0 ${W + 12} ${H}`} style={{ minWidth: Math.max(Math.min(W, 520), Math.round(W * 0.75)), width: '100%', maxWidth: W + 40 }}>
        {links.map(([a, b], i) => (
          <path key={i} d={`M${a.x} ${a.y + NH / 2} C${a.x} ${a.y + NH / 2 + 24}, ${b.x} ${b.y - NH / 2 - 24}, ${b.x} ${b.y - NH / 2}`} fill="none" stroke="var(--dg-edge)" strokeWidth="1.6" />
        ))}
        {nodes.map((n, i) => (
          <g key={i}>
            <rect x={n.x - n.w / 2} y={n.y - NH / 2} width={n.w} height={NH} rx="11" fill="var(--dg-node)" stroke={cols[n.depth % 5]} strokeWidth="1.4" />
            <text x={n.x} y={n.y + (n.sub ? -2 : 5)} textAnchor="middle" className="tr-l">{n.label}</text>
            {n.sub && <text x={n.x} y={n.y + 12} textAnchor="middle" className="tr-s">{n.sub}</text>}
          </g>
        ))}
      </svg>
    </Pan>
  );
}

function Cells({ d }) {
  return (
    <div className="d-cells">
      {d.rows.map((r, ri) => (
        <div className="cr" key={ri}>
          {r.label && <span className="cr-l">{r.label}</span>}
          <div className="cr-cells">
            {r.cells.map((v, i) => {
              const hi = r.highlight?.includes(i);
              const ptrs = (r.pointers || []).filter((p) => p.index === i);
              return (
                <div className="cc" key={i}>
                  <div className={`cc-box ${hi ? 'hi' : ''}`}>{String(v)}</div>
                  <span className="cc-i">{i}</span>
                  <div className="cc-p">{ptrs.map((p, k) => <span key={k}><i>▲</i>{p.label}</span>)}</div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

function Graph({ d }) {
  const W = 1000, H = 560, sx = (x) => x * 10, sy = (y) => y * 5.6;
  const N = Object.fromEntries(d.nodes.map((n, i) => [n.id, { ...n, X: sx(n.x), Y: sy(n.y), w: Math.max(96, String(n.label).length * 10 + 34, String(n.sub || '').length * 7.4 + 28), h: n.sub ? 58 : 46, i }]));
  const edge = (a, b) => {
    const dx = b.X - a.X, dy = b.Y - a.Y;
    const clip = (n, sgn) => {
      const k = Math.min(dx || dy ? (n.w / 2 + 3) / Math.abs(dx || 1e-9) : 1e9, (n.h / 2 + 3) / Math.abs(dy || 1e-9));
      return [n.X + sgn * dx * k, n.Y + sgn * dy * k];
    };
    const [x1, y1] = clip(a, 1), [x2, y2] = clip(b, -1);
    return { x1, y1, x2, y2 };
  };
  // Crop to what is actually drawn, so there is no empty band around small graphs.
  const all = Object.values(N);
  const x0 = Math.min(...all.map((n) => n.X - n.w / 2)) - 24, x1 = Math.max(...all.map((n) => n.X + n.w / 2)) + 24;
  const y0 = Math.min(...all.map((n) => n.Y - n.h / 2)) - 24, y1 = Math.max(...all.map((n) => n.Y + n.h / 2)) + 24;
  return (
    <Pan>
      <svg viewBox={`${x0} ${y0} ${x1 - x0} ${y1 - y0}`} style={{ minWidth: Math.min(x1 - x0, 560), maxWidth: x1 - x0, width: '100%' }}>
        <defs>
          <marker id="gar" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M1 1l7 4-7 4" fill="none" stroke="var(--dg-ink)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></marker>
        </defs>
        {(d.edges || []).map((e, i) => {
          const a = N[e.from], b = N[e.to]; if (!a || !b) return null;
          const { x1, y1, x2, y2 } = edge(a, b);
          return (
            <g key={i}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--dg-edge)" strokeWidth="1.8" markerEnd={e.directed ? 'url(#gar)' : undefined} />
              {e.label && (
                <g>
                  <rect x={(x1 + x2) / 2 - e.label.length * 4.6 - 7} y={(y1 + y2) / 2 - 12} width={e.label.length * 9.2 + 14} height="22" rx="7" fill="var(--dg-label)" stroke="var(--line)" />
                  <text x={(x1 + x2) / 2} y={(y1 + y2) / 2 + 4} textAnchor="middle" className="gr-e">{e.label}</text>
                </g>
              )}
            </g>
          );
        })}
        {Object.values(N).map((n) => {
          const [c, bg] = tone(n.tone);
          return (
            <g key={n.id}>
              <rect x={n.X - n.w / 2} y={n.Y - n.h / 2} width={n.w} height={n.h} rx="13" fill="var(--dg-solid)" stroke={c} strokeWidth="1.6" />
              <rect x={n.X - n.w / 2} y={n.Y - n.h / 2} width={n.w} height={n.h} rx="13" fill={bg} />
              <text x={n.X} y={n.Y + (n.sub ? -3 : 5)} textAnchor="middle" className="gr-l">{n.label}</text>
              {n.sub && <text x={n.X} y={n.Y + 16} textAnchor="middle" className="gr-s">{n.sub}</text>}
            </g>
          );
        })}
      </svg>
    </Pan>
  );
}

export default function Diagram({ b }) {
  const body = { flow: Flow, seq: Seq, layers: Layers, tree: Tree, cells: Cells, graph: Graph }[b.kind];
  if (!body) return null;
  const C = body;
  return (
    <figure className="diagram">
      {b.title && <figcaption className="dg-title"><span className="dg-dot" />{inline(b.title)}</figcaption>}
      <C d={b} />
      {b.caption && <p className="dg-cap">{inline(b.caption)}</p>}
    </figure>
  );
}
