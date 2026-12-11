import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Dashboard, OpenBook, Rocket, UserRound, Grip, Target, Cup, FileText } from './Icons.jsx';
import TechIcon from './TechIcon.jsx';
import ThemeToggle from './ThemeToggle.jsx';

export const DOCK_SIDES = ['bottom', 'top', 'left', 'right'];
const KEY = 'jru_dock';
const HINT_KEY = 'jru_dock_hint';
const DRAG_START = 8; // pixels of movement before a press counts as a drag instead of a tap

const read = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const write = (k, v) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } };

// On phones the tabs stay at the bottom and the brand sits in a fixed header (this includes a phone held sideways).
const PHONE = '(max-width: 600px), (max-height: 500px) and (pointer: coarse)';

function usePhone() {
  const [phone, setPhone] = useState(() => matchMedia(PHONE).matches);
  useEffect(() => {
    const query = matchMedia(PHONE);
    const sync = () => setPhone(query.matches);
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);
  return phone;
}

// Remembered per device. A side saved on a wide screen is kept, but a phone always shows the bar at the bottom.
export function useDockSide() {
  const [saved, setSaved] = useState(() => (DOCK_SIDES.includes(read(KEY)) ? read(KEY) : 'bottom'));
  const phone = usePhone();
  const side = phone ? 'bottom' : saved;
  return [side, (s) => { setSaved(s); write(KEY, s); }, phone];
}

// The allowed edge the pointer is closest to, relative to the screen's own width and height.
function nearestSide(x, y) {
  const distance = { left: x / innerWidth, right: 1 - x / innerWidth, top: y / innerHeight, bottom: 1 - y / innerHeight };
  return DOCK_SIDES.reduce((best, s) => (distance[s] < distance[best] ? s : best), 'bottom');
}

export default function Dock({ side, onMove, phone }) {
  const loc = useLocation();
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
    if (phone || e.button > 0) return; // the phone bar does not move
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

  const Code = (p) => <TechIcon name="code" {...p} />;
  const Suitcase = (p) => <TechIcon name="briefcase" {...p} />;
  const Person = (p) => <TechIcon name="user" {...p} />;
  const at = (p, ...roots) => roots.some((r) => p === r || p.startsWith(r + '/'));
  const items = [
    ['/app', 'Home', Dashboard, (p) => p === '/app'],
    ['/app/notes', 'Notes', OpenBook, (p) => at(p, '/app/notes', '/app/topic')],
    ['/app/practice', 'Practice', Target, (p) => at(p, '/app/practice')],
    ['/app/interview', 'Interviews', Suitcase, (p) => at(p, '/app/interview')],
    ['/app/hr', 'HR round', Person, (p) => at(p, '/app/hr')],
    ['/app/projects', 'Projects', Code, (p) => at(p, '/app/projects')],
    ['/app/resume', 'Resume', FileText, (p) => at(p, '/app/resume')],
    ['/app/goals', 'Career goal', Rocket, (p) => at(p, '/app/goals')],
    ['/app/certificate', 'Certificate', Cup, (p) => at(p, '/app/certificate')],
    ['/app/profile', 'Profile', UserRound, (p) => p === '/app/profile'],
  ];

  // With this many tabs the bar can be wider than the screen: keep the open one in view.
  const bar = useRef(null);
  useEffect(() => {
    const on = bar.current?.querySelector('a.dock-i.on');
    if (on && bar.current.scrollWidth > bar.current.clientWidth) on.scrollIntoView({ inline: 'center', block: 'nearest' });
  }, [loc.pathname, phone]);

  return (
    <>
      {drag && (
        <div className="dock-zones" aria-hidden>
          {DOCK_SIDES.map((s) => <i key={s} className={`${s} ${drag.target === s ? 'on' : ''}`} />)}
        </div>
      )}
      <nav
        className={`dock at-${side} ${vertical ? 'v' : ''} ${drag ? 'dragging' : ''}`}
        aria-label="Main" ref={bar}
        style={drag ? { translate: `${drag.dx}px ${drag.dy}px` } : undefined}
        onPointerDown={down}
        onClickCapture={clickCapture} onDragStart={(e) => e.preventDefault()}
      >
        {hint && !phone && <span className="dock-hint" role="status">Drag this bar to any side</span>}
        {!phone && <><div className="dock-head">
          <button type="button" className="dock-grip" onKeyDown={arrows} aria-label="Move the bar. Drag it, or press an arrow key." title="Drag to move"><Grip size={16} /></button>
          <Link to="/app" className="dock-brand" aria-label="JobReadyU dashboard">
            <img src="/favicon.svg" alt="" width="34" height="34" draggable="false" />
            <span className="dock-name" aria-hidden>JobReadyU</span>
          </Link>
        </div>
        <span className="dock-sep" aria-hidden /></>}
        {items.map(([to, label, Icon, on]) => (
          <NavLink key={to} to={to} end className={`dock-i ${on(loc.pathname) ? 'on' : ''}`} aria-label={label}>
            <Icon size={phone ? 19 : 20} /><span className="lg-l">{label}</span>
          </NavLink>
        ))}
        {!phone && <><span className="dock-sep" aria-hidden /><ThemeToggle className="dock-theme" size={19} /></>}
      </nav>
    </>
  );
}
