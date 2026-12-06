import {
  siHtml5, siJavascript, siTypescript, siReact, siNextdotjs, siAngular, siNodedotjs, siNestjs, siPython,
  siOpenjdk, siSpring, siPostgresql, siMysql, siMongodb, siGit, siDocker, siCplusplus,
} from 'simple-icons';

const BRAND = { html5: siHtml5, javascript: siJavascript, typescript: siTypescript, react: siReact, nextdotjs: siNextdotjs, angular: siAngular, nodedotjs: siNodedotjs, nestjs: siNestjs, python: siPython, openjdk: siOpenjdk, spring: siSpring, postgresql: siPostgresql, mysql: siMysql, mongodb: siMongodb, git: siGit, docker: siDocker, cplusplus: siCplusplus };

const L = (d) => (p) => <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{d}</g>;
const LINE = {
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
  cloud: L(<><path d="M7 18a4.5 4.5 0 0 1-.5-9A6 6 0 0 1 18 9.5 4 4 0 0 1 17 18z" /></>),
};

export default function TechIcon({ name, size = 22, className = '' }) {
  const b = BRAND[name];
  if (b) return <svg className={`ti ${className}`} width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d={b.path} /></svg>;
  const G = LINE[name] || LINE.code;
  return <svg className={`ti ${className}`} width={size} height={size} viewBox="0 0 24 24" aria-hidden><G /></svg>;
}
