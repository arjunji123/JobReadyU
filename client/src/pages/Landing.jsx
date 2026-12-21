import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Logo from '../components/Logo.jsx';
import SiteNav from '../components/SiteNav.jsx';
import TechIcon from '../components/TechIcon.jsx';
import { Block } from '../components/Blocks.jsx';
import Journey from '../components/Journey.jsx';
import { api } from '../lib/api.js';
import { useStore } from '../lib/store.jsx';
import { useScrollFx } from '../lib/scrollfx.js';
import Badge from '../components/Badge.jsx';
import { Arrow, Flame, Check } from '../components/Icons.jsx';
import './profile.css';

const demo = {
  code: { t: 'code', lang: 'js', title: 'closures.js', code: "function makeCounter() {\n  let count = 0;\n  return () => ++count;\n}\n\nconst next = makeCounter();\nnext(); // 1\nnext(); // 2", notes: [{ line: 2, text: 'count lives here, inside makeCounter' }, { line: 3, text: 'The inner function still sees count after makeCounter has returned. That is a closure.' }, { line: 7, text: 'Same count, no reset.' }] },
  diagram: { t: 'diagram', kind: 'seq', title: 'Email OTP login', actors: ['Browser', 'API', 'Email'], messages: [{ from: 0, to: 1, text: 'POST /request-otp' }, { from: 1, to: 2, text: 'send 6-digit code' }, { from: 2, to: 0, text: 'code arrives', dashed: true }, { from: 0, to: 1, text: 'POST /verify-otp' }, { from: 1, to: 0, text: 'httpOnly cookie', dashed: true }] },
  qa: { t: 'qa', title: 'Interview round', items: [{ q: 'What is the difference between var, let and const?', a: '`var` is function-scoped and hoisted with the value `undefined`. `let` and `const` are block-scoped and sit in the **temporal dead zone** until their declaration runs. `const` prevents reassignment, not mutation.' }, { q: 'Why do promise callbacks run before setTimeout callbacks?', a: 'After every macrotask the engine drains the **entire microtask queue** (promises, `queueMicrotask`) before it picks the next macrotask or renders.' }] },
  quiz: { t: 'quiz', q: 'What does `console.log(typeof null)` print?', options: ['"null"', '"object"', '"undefined"', 'It throws an error'], answer: 1, why: 'A bug from the first version of JavaScript that can never be fixed without breaking the web. `typeof null === "object"`.' },
};
const story = [
  ['code', 'Annotated code', 'Every line that matters has a note pointing straight at it.'],
  ['diagram', 'Visual diagrams', 'Requests and replies are drawn in order, so you can follow them with your eyes.'],
  ['qa', 'Interview Q&A', 'Think of your answer first, then tap a question to compare.'],
  ['quiz', 'Quick checks', 'One small question tells you whether it really stuck.'],
];
const stackIntro = 'Most people lose months on the wrong first choice. Our guide compares the options in each area, shows what kinds of companies use them and tells you what to pick if you are unsure.';

const guide = [
  ['Frontend', ['react', 'nextdotjs', 'angular'], 'The interface people use. React and Next.js are common in startups and product teams. Angular is common in large enterprises.'],
  ['Backend', ['nodedotjs', 'nestjs', 'python', 'spring'], 'The logic behind the screen. Node.js, Python and Java each lead to different kinds of companies.'],
  ['Database', ['postgresql', 'mysql', 'mongodb'], 'Where the data lives. Start with SQL, then choose between relational and document stores.'],
];

// A sample profile for the preview. The real badges come from what a learner actually finishes.
const sampleBadges = [
  { name: 'Inferno', shape: 'flame', palette: 'gold', tierName: 'Gold' }, { name: 'Scholar', shape: 'book', palette: 'gold', tierName: 'Gold' },
  { name: 'Maker', shape: 'cube', palette: 'silver', tierName: 'Silver' }, { name: 'Certified', shape: 'medal', palette: 'bronze', tierName: 'Bronze' },
  { name: 'Interview Ready', shape: 'mic', palette: 'silver', tierName: 'Silver' }, { name: 'Flawless', shape: 'gem', palette: 'special', tierName: 'Special' },
  { name: 'Sage', shape: 'book', palette: 'emerald', tierName: 'Emerald' }, { name: 'ATS Ace', shape: 'shield', palette: 'special', tierName: 'Special' },
];
const sampleHeat = Array.from({ length: 140 }, (_, i) => { const x = Math.sin(i * 12.9898) * 43758.5453; const r = x - Math.floor(x); return i > 100 && r < 0.2 ? 0 : r < 0.28 ? 0 : r < 0.5 ? 1 : r < 0.72 ? 2 : r < 0.9 ? 3 : 4; });

const strip = [['html5', 'HTML & CSS', 1], ['javascript', 'JavaScript', 1], ['typescript', 'TypeScript', 1], ['react', 'React', 1], ['nodedotjs', 'Node.js', 1], ['postgresql', 'PostgreSQL', 1], ['git', 'Git', 1], ['nextdotjs', 'Next.js', 1], ['angular', 'Angular', 1], ['python', 'Python', 1], ['openjdk', 'Java', 1], ['mysql', 'MySQL', 1], ['mongodb', 'MongoDB', 1], ['spring', 'Spring Boot', 1], ['docker', 'Docker', 1], ['linux', 'Linux', 1], ['cloud', 'AWS', 1], ['kubernetes', 'Kubernetes', 1], ['fastapi', 'FastAPI', 1], ['nestjs', 'NestJS', 1], ['cplusplus', 'C++', 1]];

export default function Landing() {
  const { user, catalog } = useStore();
  const cta = user ? '/app' : '/login';
  const fields = catalog?.fields || [];
  const live = fields.filter((f) => f.active), soon = fields.filter((f) => !f.active);
  const root = useRef(null);
  const [ov, setOv] = useState(null);
  const [hr, setHr] = useState(null);
  useEffect(() => { api.get('/api/interview/overview').then(setOv).catch(() => {}); api.get('/api/hr/overview').then(setHr).catch(() => {}); }, []);
  useScrollFx(root, [live.length]); // the roles arrive after the first render
  const words = stackIntro.split(' ');

  return (
    <div className="landing" ref={root}>
      <div className="bg-glow" aria-hidden />
      <div className="page-progress" aria-hidden />
      <SiteNav user={user} />

      <section className="hero">
        <h1 aria-label="Tutorials made you tired. This makes you ready.">
          <span aria-hidden>
            Tutorials{' '}
            <span className="h-rest">
              made you{' '}
              <span className="swap">
                <span className="swap-old">busy</span>
                <svg className="swap-cut" viewBox="0 0 100 20" preserveAspectRatio="none"><path d="M2 13C22 9 45 12 63 9s27-3 35-4" /></svg>
                <span className="swap-ink">tired</span>
              </span>.
            </span>
          </span>
          <br />
          <span className="h-grad" aria-hidden>This makes you ready.</span>
        </h1>
        <p className="lead">In-depth notes with diagrams and annotated code, practice quizzes, guided projects and a clear roadmap for the role you want. Sign up with just your email.</p>
        <a href="#journey" className="hero-lang">Every note also comes in <b>Hinglish</b></a>
        <div className="hero-cta">
          <Link to={cta} className="btn lg">Start learning free <Arrow size={18} /></Link>
          <a href="#feel" className="btn ghost lg">See what a lecture looks like</a>
        </div>
        <div className="hero-card" data-progress="stand">
          <div className="hc-bar"><span className="dots"><i /><i /><i /></span><span>JavaScript / Closures</span><span className="hc-pill">12 min read</span></div>
          <div className="hc-body">
            <h3>Closures, finally explained</h3>
            <Block b={demo.code} />
            <Block b={{ t: 'hand', text: 'This comes up in almost every JavaScript interview, usually as the loop plus setTimeout puzzle. By the end of this lecture you will enjoy that question.' }} />
          </div>
        </div>
      </section>

      <div className="strip" data-reveal aria-label="Technologies covered">
        <p className="eyebrow">Covered now</p>
        <div className="strip-row">
          {strip.map(([k, n, on], i) => <span key={k} className={on ? '' : 'off'} style={{ '--i': i }}><TechIcon name={k} size={22} />{n}{!on && <small>soon</small>}</span>)}
        </div>
      </div>

      <Journey cta={cta} ov={ov} hr={hr} />

      <section id="profile" className="sec">
        <p className="eyebrow" data-reveal>Public profile</p>
        <h2 className="sec-h" data-reveal>One link that shows you are serious.</h2>
        <div className="lp" data-reveal>
          <div className="lp-copy">
            <p>Badges, your study streak and your finished projects, together with your verified certificates, on a page you can send to anyone. It is off until you switch it on, and it only shows what you earned here.</p>
            <ul>
              <li><Check size={15} /> <span>Put the link on your <b>resume</b>. The resume builder adds it in one tap.</span></li>
              <li><Check size={15} /> <span>Share it on LinkedIn or WhatsApp. It opens with a clean preview card.</span></li>
              <li><Check size={15} /> <span>12 badge families in bronze, silver, gold and emerald. Nothing is typed by hand.</span></li>
            </ul>
            <Link to={cta} className="btn lg">Start earning badges <Arrow size={18} /></Link>
          </div>
          <div className="lp-card" aria-hidden>
            <div className="lp-top"><span className="lp-av">A</span><div><b>Aarav Sharma</b><small>Final-year CS student building full stack apps</small></div><span className="pv-lv">Level 4 · Achiever</span></div>
            <div className="lp-stats"><span className="hot"><Flame size={15} /> <b>23</b> day streak</span><span><b>96</b> days studied</span><span><b>212</b> lectures</span></div>
            <div className="lp-badges">{sampleBadges.map((b) => <div key={b.name}><Badge b={b} size={64} /><small>{b.name}</small></div>)}</div>
            <div className="hm lp-hm">{sampleHeat.map((n, i) => <i key={i} className={`l${n}`} />)}</div>
            <p className="lp-url">jobreadyu.com/u/aarav-sharma</p>
          </div>
        </div>
      </section>

      <section id="feel" className="sec">
        <p className="eyebrow" data-reveal>Peek inside</p>
        <h2 className="sec-h" data-reveal>This is how a lecture feels.</h2>
        <div className="story" data-progress="rail">
          <div className="story-now" aria-hidden>
            <p>{story.map(([k, title], i) => <b key={k}>{i + 1} of {story.length} · {title}</b>)}</p>
            <span>{story.map(([k]) => <i key={k} />)}</span>
          </div>
          <div className="story-rail" aria-hidden><i /></div>
          {story.map(([k, title, line], i) => (
            <article key={k} className="st" data-lit>
              <span className="st-n" aria-hidden>{i + 1}</span>
              <div className="st-head" data-reveal><h3>{title}</h3><p>{line}</p></div>
              <div className="st-body" data-reveal><Block b={demo[k]} /></div>
            </article>
          ))}
        </div>
      </section>

      <section id="stack" className="sec">
        <p className="eyebrow" data-reveal>Not sure what to learn?</p>
        <h2 className="sec-h" data-reveal>We help you choose before you start.</h2>
        <p className="sec-p words" data-progress="words" aria-label={stackIntro} style={{ '--n': words.length }}>
          {words.map((w, i) => <span key={i} aria-hidden style={{ '--i': i }}>{w} </span>)}
        </p>
        <div className="guide">
          {guide.map(([t, icons, d], i) => (
            <div key={t} data-reveal style={{ '--i': i }}>
              <div className="guide-i">{icons.map((i) => <TechIcon key={i} name={i} size={26} />)}</div>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="roles" className="sec">
        <p className="eyebrow" data-reveal>Roles</p>
        <h2 className="sec-h" data-reveal>What do you want to become?</h2>
        <ul className="roles">
          {live.map((f, i) => (
            <li key={f.id} data-reveal style={{ '--i': i }}>
              <span className="roles-i"><TechIcon name={f.icon} size={22} /></span>
              <div><h4>{f.title}</h4><p>{f.tagline}</p></div>
              <span className="badge on">Available</span>
            </li>
          ))}
        </ul>
        <p className="roles-soon"><b>On the way:</b> {soon.map((f) => f.title).join(' · ')}</p>
      </section>

      <section className="sec">
        <p className="eyebrow" data-reveal>How it works</p>
        <h2 className="sec-h" data-reveal>Three steps.</h2>
        <div className="s3" data-progress="steps">
          {[['1', 'Enter your email', 'No password to remember. We send a 6-digit code and your account is ready.'], ['2', 'Pick your goal', 'Choose a role and get a roadmap with clear checkpoints.'], ['3', 'Learn and track', 'Read lecture by lecture, practise, build projects and keep your own notes.']].map(([n, t, d], i) => (
            <div key={n} data-reveal style={{ '--i': i }}><b>{n}</b><h4>{t}</h4><p>{d}</p></div>
          ))}
        </div>
        <div className="cta-band" data-reveal>
          <h2>Start today. Be job-ready sooner.</h2>
          <Link to={cta} className="btn lg light">Create your free account <Arrow size={18} /></Link>
        </div>
      </section>

      <footer className="footer">
        <div className="foot-top">
          <Logo size={19} />
          <div className="foot-links"><a href="#journey">The journey</a><a href="#feel">Try a lecture</a><a href="#stack">Stack guide</a><a href="#profile">Public profile</a><a href="#roles">Roles</a><Link to="/ats-check">Free ATS check</Link><Link to="/login">Sign in</Link></div>
          <span className="muted">© {new Date().getFullYear()} JobReadyU</span>
        </div>
        <nav className="legal-links" aria-label="Legal"><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms of Use</Link></nav>
        <div data-progress="rise"><div className="foot-giant" aria-hidden>JobReadyU</div></div>
      </footer>
    </div>
  );
}
