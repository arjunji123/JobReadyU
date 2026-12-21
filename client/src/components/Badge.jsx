import './badge.css';
import { useId } from 'react';

// Every badge family has its own outline and its own picture, and the metal shows the tier:
// bronze, silver, gold, emerald. Rare one-off badges are violet. Locked ones are a dim outline.
const star = (n, a, b) => Array.from({ length: n * 2 }, (_, i) => { const r = i % 2 ? b : a, t = (Math.PI * i) / n - Math.PI / 2; return `${(50 + r * Math.cos(t)).toFixed(1)},${(50 + r * Math.sin(t)).toFixed(1)}`; }).join(' ');

const OUTLINE = {
  shield: <path d="M50 3 89 15v36c0 24-18 39-39 46C29 90 11 75 11 51V15z" />,
  hexagon: <path d="M50 3 91 26.500v47L50 97 9 73.500v-47z" />,
  octagon: <path d="M33 4h34l29 29v34L67 96H33L4 67V33z" />,
  diamond: <path d="M50 2 98 50 50 98 2 50z" />,
  pentagon: <path d="M50 3 96 37 78 93H22L4 37z" />,
  squircle: <rect x="5" y="5" width="90" height="90" rx="30" />,
  circle: <circle cx="50" cy="50" r="46" />,
  scallop: <polygon points={star(14, 48, 42.500)} />,
};
const SHAPE = { flame: 'shield', book: 'hexagon', calendar: 'scallop', target: 'octagon', cube: 'pentagon', medal: 'circle', bolt: 'diamond', mic: 'squircle', bubble: 'hexagon', loop: 'scallop', gem: 'diamond', shield: 'shield' };

const G = { // the picture in the middle, drawn on a 24 x 24 grid
  flame: <path d="M12 2.500c1 3.600 5.500 5.600 5.500 10.500a5.500 5.500 0 0 1-11 0c0-2.200 1.100-3.400 2.200-4.400.3 1.600 1.100 2.200 2.200 2.200 0-3.200-1.200-5.400 1.100-8.300z" />,
  book: <><path d="M4 5.500a2 2 0 0 1 2-2h13.500v16H6a2 2 0 0 0-2 2z" /><path d="M4 21.500v-16M9 8h6M9 12h4" /></>,
  calendar: <><rect x="3.500" y="5" width="17" height="15.500" rx="2.500" /><path d="M3.500 10h17M8 3v4M16 3v4m-7 8.500 2.200 2.200L15.500 13" /></>,
  target: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.400" fill="currentColor" /></>,
  cube: <><path d="M12 2.500 20.500 7.300v9.400L12 21.500 3.500 16.700V7.300z" /><path d="M3.500 7.300 12 12l8.500-4.700M12 12v9.500" /></>,
  medal: <><circle cx="12" cy="9" r="5.500" /><path d="m12 6.500.9 1.800 2 .3-1.400 1.400.3 2-1.800-.9-1.800.9.3-2L9.100 8.600l2-.3zM8.400 13.600 7 21l5-2.800 5 2.800-1.400-7.400" /></>,
  bolt: <path d="M13.500 2 5 13.500h6.500L10.500 22 19 10.500h-6.500z" />,
  mic: <><rect x="9" y="2.500" width="6" height="11.500" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3.500M8.500 21.500h7" /></>,
  bubble: <><path d="M4 4.500h16v11H10l-6 4.500z" /><path d="M8.500 10h.01M12 10h.01M15.500 10h.01" strokeWidth="2.600" /></>,
  loop: <><path d="M20 11a8 8 0 0 0-14.200-4.500L4 8.500M4 3.500v5h5M4 13a8 8 0 0 0 14.200 4.500L20 15.500M20 20.500v-5h-5" /></>,
  gem: <><path d="M6.500 3.500h11L22 9.800 12 21 2 9.800z" /><path d="M2 9.800h20M9.500 3.500l-2 6.300L12 21l4.500-11.200-2-6.300" /></>,
  shield: <><path d="M12 2.500 20 5.500v6.200c0 5-3.400 8.200-8 9.800-4.600-1.600-8-4.800-8-9.800V5.500z" /><path d="m8.300 12 2.700 2.700 4.700-5.400" /></>,
};

// metal: [rim light, rim dark, face light, face dark, picture, shadow glow]
const PAL = {
  bronze: ['#ffd2a1', '#9a5324', '#d98b4b', '#7d3d14', '#fff3e4', '#d98b4b'],
  silver: ['#ffffff', '#8996a8', '#c4ceda', '#657185', '#1f2937', '#b7c3d3'],
  gold: ['#fff0a8', '#b97f00', '#ffc83a', '#a86500', '#3b2400', '#ffc83a'],
  emerald: ['#c4ffe6', '#13a06f', '#32e3a4', '#08684a', '#03281c', '#3ecf8e'],
  special: ['#f1d4ff', '#7d34e8', '#b86cff', '#4c1f9b', '#fff', '#a855f7'],
  locked: ['#475569', '#2a3340', '#303a48', '#1e2631', '#64748b', 'transparent'],
};

export default function Badge({ b, size = 96, glow = true }) {
  const uid = useId().replace(/:/g, '');
  const p = PAL[b.palette] || PAL.locked;
  const on = b.earned !== false && b.palette !== 'locked';
  const outline = OUTLINE[SHAPE[b.shape] || 'hexagon'];
  const g = (n) => `${n}${uid}`;
  return (
    <svg className={`bdg ${b.palette} ${on ? 'on' : 'off'}`} width={size} height={size} viewBox="0 0 100 100" role="img" aria-label={`${b.name}, ${b.tierName || ''} badge${on ? '' : ', locked'}`} style={glow && on ? { '--glow': p[5] } : undefined}>
      <defs>
        <linearGradient id={g('r')} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={p[0]} /><stop offset="1" stopColor={p[1]} /></linearGradient>
        <linearGradient id={g('f')} x1="0.2" y1="0" x2="0.8" y2="1"><stop offset="0" stopColor={p[2]} /><stop offset="1" stopColor={p[3]} /></linearGradient>
        <linearGradient id={g('s')} x1="0" y1="0" x2="1" y2="1"><stop offset="0.30" stopColor="#fff" stopOpacity="0" /><stop offset="0.50" stopColor="#fff" stopOpacity=".55" /><stop offset="0.70" stopColor="#fff" stopOpacity="0" /></linearGradient>
        <clipPath id={g('c')}><g transform="translate(50 50) scale(.82) translate(-50 -50)">{outline}</g></clipPath>
      </defs>
      <g fill={`url(#${g('r')})`}>{outline}</g>
      <g transform="translate(50 50) scale(.82) translate(-50 -50)" fill={`url(#${g('f')})`}>{outline}</g>
      <g transform="translate(50 50) scale(.82) translate(-50 -50)" fill="none" stroke="#fff" strokeOpacity={on ? 0.28 : 0.08} strokeWidth="1.200">{outline}</g>
      {on && <g clipPath={`url(#${g('c')})`}><rect className="bdg-shine" x="-60" y="-10" width="60" height="120" fill={`url(#${g('s')})`} transform="skewX(-20)" /></g>}
      <g transform="translate(30 30) scale(1.670)" fill="none" stroke={p[4]} strokeWidth="1.700" strokeLinecap="round" strokeLinejoin="round" color={p[4]} opacity={on ? 1 : 0.9}>{G[b.shape]}</g>
      {b.palette === 'emerald' && <g className="bdg-sp" fill="#fff"><path d="M86 14l1.600 4.400L92 20l-4.400 1.600L86 26l-1.600-4.400L80 20l4.400-1.600z" /><path d="M14 74l1.100 3 3 1.100-3 1.100L14 82l-1.100-2.800-3-1.100 3-1.100z" /></g>}
      {b.palette === 'special' && <g className="bdg-sp" fill="#fff"><path d="M88 12l1.400 3.800 3.800 1.400-3.800 1.400L88 22.400l-1.400-3.800-3.800-1.400 3.800-1.400z" /></g>}
    </svg>
  );
}

export const TierDots = ({ b }) => b.tiers > 1 ? (
  <span className="bdg-dots" aria-hidden>{Array.from({ length: b.tiers }, (_, i) => <i key={i} className={i < b.tier ? 'on' : ''} />)}</span>
) : null;
