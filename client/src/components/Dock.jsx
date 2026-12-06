import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useStore } from '../lib/store.jsx';
import { Home, Book, Target, Grip } from './Icons.jsx';

export const DOCK_SIDES = ['bottom', 'top', 'left', 'right'];
const KEY = 'jru_dock';
const HINT_KEY = 'jru_dock_hint';
const DRAG_START = 8; // pixels of movement before a press counts as a drag instead of a tap

const read = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const write = (k, v) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } };

// Remembered per device, because the comfortable side differs between a phone and a laptop.
export function useDockSide() {
  const [side, setSide] = useState(() => (DOCK_SIDES.includes(read(KEY)) ? read(KEY) : 'bottom'));
  return [side, (s) => { setSide(s); write(KEY, s); }];
}

// The edge the pointer is closest to, relative to the screen's own width and height.
function nearestSide(x, y) {
  const distance = { left: x / innerWidth, right: 1 - x / innerWidth, top: y / innerHeight, bottom: 1 - y / innerHeight };
  return DOCK_SIDES.reduce((best, s) => (distance[s] < distance[best] ? s : best), 'bottom');
}

export default function Dock({ side, onMove }) {
  const loc = useLocation();
  const { user } = useStore();
  const [drag, setDrag] = useState(null); // { dx, dy, target }
  const [hint, setHint] = useState(() => !read(HINT_KEY));
  const swallowClick = useRef(false);
  const vertical = side === 'left' || side === 'right';

  const dismissHint = () => { setHint(false); write(HINT_KEY, '1'); };
  useEffect(() => { if (!hint) return; const t = setTimeout(dismissHint, 7000); return () => clearTimeout(t); }, [hint]);

  // Listen on the window while pressed: a fast mouse leaves the bar before the first move event.
  const release = useRef(() => {});
  useEffect(() => () => release.current(), []);

  const down = (e) => {
    if (e.button > 0) return;
    release.current();
    const start = { x: e.clientX, y: e.clientY, id: e.pointerId };
    let moved = false;
    swallowClick.current = false;
    const move = (ev) => {
      if (ev.pointerId !== start.id) return;
      const dx = ev.clientX - start.x, dy = ev.clientY - start.y;
      if (!moved) {
        if (Math.hypot(dx, dy) < DRAG_START) return;
        moved = true;
        dismissHint();
      }
      setDrag({ dx, dy, target: nearestSide(ev.clientX, ev.clientY) });
    };
    const up = (ev) => {
      if (ev.pointerId !== start.id) return;
      release.current();
      if (!moved) return;
      setDrag(null);
      if (ev.type !== 'pointerup') return;
      swallowClick.current = true; // releasing over a link must not also open it
      setTimeout(() => { swallowClick.current = false; }, 0);
      onMove(nearestSide(ev.clientX, ev.clientY));
    };
    release.current = () => {
      removeEventListener('pointermove', move);
      removeEventListener('pointerup', up);
      removeEventListener('pointercancel', up);
    };
    addEventListener('pointermove', move);
    addEventListener('pointerup', up);
    addEventListener('pointercancel', up);
  };
  const clickCapture = (e) => {
    if (!swallowClick.current) return;
    swallowClick.current = false;
    e.preventDefault(); e.stopPropagation();
  };
  const arrows = (e) => {
    const next = { ArrowUp: 'top', ArrowDown: 'bottom', ArrowLeft: 'left', ArrowRight: 'right' }[e.key];
    if (next) { e.preventDefault(); onMove(next); dismissHint(); }
  };

  const items = [
    ['/app', 'Home', 'Home', Home, (p) => p === '/app'],
    ['/app/notes', 'Notes', 'Notes', Book, (p) => p.startsWith('/app/notes') || p.startsWith('/app/topic')],
    ['/app/goals', 'Career goal', 'Goal', Target, (p) => p.startsWith('/app/goals')],
  ];

  return (
    <>
      {drag && (
        <div className="dock-zones" aria-hidden>
          {DOCK_SIDES.map((s) => <i key={s} className={`${s} ${drag.target === s ? 'on' : ''}`} />)}
        </div>
      )}
      <nav
        className={`dock at-${side} ${vertical ? 'v' : ''} ${drag ? 'dragging' : ''}`}
        aria-label="Main"
        style={drag ? { translate: `${drag.dx}px ${drag.dy}px` } : undefined}
        onPointerDown={down}
        onClickCapture={clickCapture} onDragStart={(e) => e.preventDefault()}
      >
        {hint && <span className="dock-hint" role="status">Drag this bar to any side</span>}
        <button type="button" className="dock-grip" onKeyDown={arrows} aria-label="Move the bar. Drag it, or press an arrow key." title="Drag to move"><Grip size={16} /></button>
        <Link to="/app" className="dock-brand">JobReadyU</Link>
        <span className="dock-sep" aria-hidden />
        {items.map(([to, label, short, Icon, on]) => (
          <NavLink key={to} to={to} end className={`dock-i ${on(loc.pathname) ? 'on' : ''}`} aria-label={label}>
            <Icon size={19} /><span className="lg-l">{label}</span><span className="sm-l">{short}</span>
          </NavLink>
        ))}
        <span className="dock-sep" aria-hidden />
        <NavLink to="/app/profile" className={`dock-me ${loc.pathname === '/app/profile' ? 'on' : ''}`} aria-label="Your profile">
          <span className="dock-av">{(user.name || user.email)[0].toUpperCase()}</span><span className="lg-l tip-only">Profile</span><span className="sm-l">Profile</span>
        </NavLink>
      </nav>
    </>
  );
}
