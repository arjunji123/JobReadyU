import {
  siHtml5, siJavascript, siTypescript, siReact, siNextdotjs, siAngular, siNodedotjs, siNestjs, siPython,
  siSpring, siPostgresql, siMysql, siMongodb, siGit, siCplusplus, siLinux, siKubernetes, siFastapi,
} from 'simple-icons';

const BRAND = { html5: siHtml5, javascript: siJavascript, typescript: siTypescript, react: siReact, nextdotjs: siNextdotjs, angular: siAngular, nodedotjs: siNodedotjs, nestjs: siNestjs, python: siPython, spring: siSpring, postgresql: siPostgresql, mysql: siMysql, mongodb: siMongodb, git: siGit, cplusplus: siCplusplus, linux: siLinux, kubernetes: siKubernetes, fastapi: siFastapi };

// The icon set's current Docker and Java marks are hard to recognise, so these two are drawn here.
const DRAWN = {
  docker: 'M4.2 8.9h2.3v2.2H4.2zM6.9 8.9h2.3v2.2H6.9zM9.6 8.9h2.3v2.2H9.6zM12.3 8.9h2.3v2.2h-2.3zM6.9 6.3h2.3v2.2H6.9zM9.6 6.3h2.3v2.2H9.6zM12.3 6.3h2.3v2.2h-2.3zM12.3 3.7h2.3v2.2h-2.3zM1.2 11.7h15.9c1 0 1.7-.2 2.2-.5-.4-1.3-.1-2.7 1-3.6.9.7 1.4 1.6 1.4 2.6.7-.2 1.5-.1 2.1.4-.6 1.3-1.8 1.8-3.1 1.8-1.6 4.2-5.3 6.6-10.5 6.6-5.4 0-8.6-2.8-9-7.3z',
};

const L = (d) => (p) => <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{d}</g>;
const LINE = {
  briefcase: L(<><rect x="3" y="7.5" width="18" height="12" rx="2.5" /><path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5M3 12.5h18" /></>),
  openjdk: L(<><path d="M5 10h11v4.5a4.5 4.5 0 0 1-4.5 4.5h-2A4.5 4.5 0 0 1 5 14.500z" /><path d="M16 11h1.500a2.500 2.500 0 0 1 0 5H15.500M4 21.500h14M8.500 3c-1.200 1.500 1.200 2.500 0 4M12.500 3c-1.200 1.500 1.200 2.500 0 4" /></>),
  compass: L(<><circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2 5-5 2 2-5z" /></>),
  lock: L(<><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></>),
  cpu: L(<><rect x="6" y="6" width="12" height="12" rx="2" /><rect x="9.5" y="9.5" width="5" height="5" /><path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3" /></>),
  dsa: L(<><circle cx="12" cy="5" r="2" /><circle cx="6" cy="18" r="2" /><circle cx="18" cy="18" r="2" /><path d="M11 7 7 16M13 7l4 9" /></>),
  layers: L(<><path d="m12 3 9 5-9 5-9-5z" /><path d="m3 13 9 5 9-5" /></>),
  sparkles: L(<><path d="M12 3v4M12 17v4M3 12h4M17 12h4" /><path d="m6 6 2 2M16 16l2 2M18 6l-2 2M8 16l-2 2" /></>),
  bot: L(<><rect x="4" y="8" width="16" height="11" rx="3" /><path d="M12 4v4" /><circle cx="9" cy="13.5" r="1" /><circle cx="15" cy="13.5" r="1" /></>),
  code: L(<><path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 6l-3 12" /></>),
  chart: L(<><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></>),
  flask: L(<><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3" /></>),
  brain: L(<><path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V4a3 3 0 0 0-3 0zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1" /></>),
  infinity: L(<><path d="M6 8c-2.5 0-4 1.8-4 4s1.5 4 4 4c4 0 8-8 12-8 2.5 0 4 1.8 4 4s-1.5 4-4 4c-4 0-8-8-12-8z" /></>),
  phone: L(<><rect x="7" y="2.5" width="10" height="19" rx="2.5" /><path d="M11 18.5h2" /></>),
  shield: L(<><path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6z" /></>),
  pen: L(<><path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z" /></>),
  check: L(<><path d="m5 12.5 4.5 4.5L19 7.5" /></>),
  user: L(<><circle cx="12" cy="8.2" r="4.2" /><path d="M4.5 20.5c.7-3.8 3.7-6 7.5-6s6.8 2.2 7.5 6" /></>),
  target: L(<><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.2" fill="currentColor" /></>),
  bulb: L(<><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z" /></>),
  flag: L(<><path d="M5 21V4M5 4h11l-2 4 2 4H5" /></>),
  mail: L(<><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m4 7.5 8 6 8-6" /></>),
  clock: L(<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>),
  star: L(<><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" /></>),
  cloud: L(<><path d="M7 18a4.5 4.5 0 0 1-.5-9A6 6 0 0 1 18 9.5 4 4 0 0 1 17 18z" /></>),
};

export default function TechIcon({ name, size = 22, className = '' }) {
  if (DRAWN[name]) return <svg className={`ti ${className}`} width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d={DRAWN[name]} /></svg>;
  const b = BRAND[name];
  if (b) return <svg className={`ti ${className}`} width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d={b.path} /></svg>;
  const G = LINE[name] || LINE.code;
  return <svg className={`ti ${className}`} width={size} height={size} viewBox="0 0 24 24" aria-hidden><G /></svg>;
}
