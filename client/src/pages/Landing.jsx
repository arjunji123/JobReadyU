import { useState } from 'react';
import { Link } from 'react-router-dom';
import Logo from '../components/Logo.jsx';
import TechIcon from '../components/TechIcon.jsx';
import { Block } from '../components/Blocks.jsx';
import { Arrow, Check } from '../components/Icons.jsx';
import { useStore } from '../lib/store.jsx';

const demo = {
  code: { t: 'code', lang: 'js', title: 'closures.js', code: "function makeCounter() {\n  let count = 0;\n  return () => ++count;\n}\n\nconst next = makeCounter();\nnext(); // 1\nnext(); // 2", notes: [{ line: 2, text: 'count lives here, inside makeCounter' }, { line: 3, text: 'The inner function still sees count after makeCounter has returned. That is a closure.' }, { line: 7, text: 'Same count, no reset.' }] },
  diagram: { t: 'diagram', kind: 'seq', title: 'Email OTP login', actors: ['Browser', 'API', 'Email'], messages: [{ from: 0, to: 1, text: 'POST /request-otp' }, { from: 1, to: 2, text: 'send 6-digit code' }, { from: 2, to: 0, text: 'code arrives', dashed: true }, { from: 0, to: 1, text: 'POST /verify-otp' }, { from: 1, to: 0, text: 'httpOnly cookie', dashed: true }] },
  qa: { t: 'qa', title: 'Interview round', items: [{ q: 'What is the difference between var, let and const?', a: '`var` is function-scoped and hoisted with the value `undefined`. `let` and `const` are block-scoped and sit in the **temporal dead zone** until their declaration runs. `const` prevents reassignment, not mutation.' }, { q: 'Why do promise callbacks run before setTimeout callbacks?', a: 'After every macrotask the engine drains the **entire microtask queue** (promises, `queueMicrotask`) before it picks the next macrotask or renders.' }] },
  quiz: { t: 'quiz', q: 'What does `console.log(typeof null)` print?', options: ['"null"', '"object"', '"undefined"', 'It throws an error'], answer: 1, why: 'A bug from the first version of JavaScript that can never be fixed without breaking the web. `typeof null === "object"`.' },
};
const tabs = [['Annotated code', 'code'], ['Visual diagrams', 'diagram'], ['Interview Q&A', 'qa'], ['Quick checks', 'quiz']];

const features = [
  ['Notes that teach', 'Lecture-wise and in depth. Written like a senior colleague explaining it to you, not like a textbook.'],
  ['Diagrams you can learn from', 'The event loop, JWT flows, B-trees, TLS handshakes. Drawn, not described.'],
  ['Code with arrows', 'Every important line is annotated, so you learn the why behind it and not only the what.'],
  ['Role-based roadmaps', 'Pick the job you want and see exactly how far you need to go, with clear checkpoints.'],
  ['Interview practice built in', 'Click-to-reveal questions and quick checks inside every lecture.'],
  ['Your progress, your notes', 'Mark lectures done, bookmark the good ones and write your own notes beside each lecture.'],
];

const guide = [
  ['Frontend', ['react', 'nextdotjs', 'angular'], 'The interface people use. React and Next.js are common in startups and product teams. Angular is common in large enterprises.'],
  ['Backend', ['nodedotjs', 'nestjs', 'python', 'spring'], 'The logic behind the screen. Node.js, Python and Java each lead to different kinds of companies.'],
  ['Database', ['postgresql', 'mysql', 'mongodb'], 'Where the data lives. Start with SQL, then choose between relational and document stores.'],
];

const strip = [['html5', 'HTML & CSS', 1], ['javascript', 'JavaScript', 1], ['typescript', 'TypeScript', 1], ['react', 'React', 1], ['nodedotjs', 'Node.js', 1], ['postgresql', 'PostgreSQL', 1], ['git', 'Git', 1], ['nextdotjs', 'Next.js', 0], ['angular', 'Angular', 0], ['nestjs', 'NestJS', 0], ['python', 'Python', 0], ['openjdk', 'Java', 0], ['mysql', 'MySQL', 0], ['mongodb', 'MongoDB', 0]];

export default function Landing() {
  const { user, catalog } = useStore();
  const [tab, setTab] = useState('code');
  const topics = catalog?.topics.filter((t) => t.available) || [];
  const lectures = topics.reduce((a, t) => a + t.lectures.length, 0);
  const cta = user ? '/app' : '/login';
  const fields = catalog?.fields || [];
  const live = fields.filter((f) => f.active), soon = fields.filter((f) => !f.active);

  return (
    <div className="landing">
      <div className="bg-glow" aria-hidden />
      <header className="nav">
        <Logo />
        <nav>
          <a href="#why">Why JobReadyU</a>
          <a href="#feel">Try a lecture</a>
          <a href="#stack">Choose your stack</a>
          <a href="#roles">Roles</a>
        </nav>
        <div className="nav-cta">
          {user ? <Link to="/app" className="btn sm">Open dashboard <Arrow size={16} /></Link> : <><Link to="/login" className="btn ghost sm">Sign in</Link><Link to="/login" className="btn sm">Get started</Link></>}
        </div>
      </header>

      <section className="hero">
        <p className="eyebrow">Interactive learning for software careers</p>
        <h1>Learn it properly.<br /><span>Get hired with confidence.</span></h1>
        <p className="lead">In-depth notes with diagrams, annotated code and interview questions, plus a clear roadmap for the role you want. Sign up with just your email.</p>
        <div className="hero-cta">
          <Link to={cta} className="btn lg">Start learning free <Arrow size={18} /></Link>
          <a href="#feel" className="btn ghost lg">See what a lecture looks like</a>
        </div>
        <div className="hero-meta">
          <span><Check size={14} /> Passwordless, email code only</span>
          <span><Check size={14} /> {topics.length || 13} topics and {lectures || 120}+ lectures</span>
          <span><Check size={14} /> Built for focus, dark by default</span>
        </div>

        <div className="hero-card">
          <div className="hc-bar"><span className="dots"><i /><i /><i /></span><span>JavaScript / Closures</span><span className="hc-pill">12 min read</span></div>
          <div className="hc-body">
            <h3>Closures, finally explained</h3>
            <Block b={demo.code} />
            <Block b={{ t: 'hand', text: 'This comes up in almost every JavaScript interview, usually as the loop plus setTimeout puzzle. By the end of this lecture you will enjoy that question.' }} />
          </div>
        </div>
      </section>

      <div className="strip" aria-label="Technologies covered">
        <p className="eyebrow">Covered now and coming soon</p>
        <div className="strip-row">
          {strip.map(([k, n, on]) => <span key={k} className={on ? '' : 'off'}><TechIcon name={k} size={22} />{n}{!on && <small>soon</small>}</span>)}
        </div>
      </div>

      <section id="why" className="sec">
        <p className="eyebrow">Why JobReadyU</p>
        <h2 className="sec-h">A calmer, deeper way to prepare.</h2>
        <div className="feat">
          {features.map(([t, d], i) => (
            <div key={t}><span>{String(i + 1).padStart(2, '0')}</span><h3>{t}</h3><p>{d}</p></div>
          ))}
        </div>
      </section>

      <section id="feel" className="sec">
        <p className="eyebrow">Try it</p>
        <h2 className="sec-h">This is how a lecture feels.</h2>
        <div className="feel">
          <div className="feel-tabs">{tabs.map(([l, k]) => <button key={k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>{l}</button>)}</div>
          <div className="feel-body" key={tab}><Block b={demo[tab]} /></div>
        </div>
      </section>

      <section id="stack" className="sec">
        <p className="eyebrow">Not sure what to learn?</p>
        <h2 className="sec-h">We help you choose before you start.</h2>
        <p className="sec-p">Most people lose months on the wrong first choice. Our guide compares the options in each area, shows what kinds of companies use them and tells you what to pick if you are unsure.</p>
        <div className="guide">
          {guide.map(([t, icons, d]) => (
            <div key={t}>
              <div className="guide-i">{icons.map((i) => <TechIcon key={i} name={i} size={26} />)}</div>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="roles" className="sec">
        <p className="eyebrow">Roles</p>
        <h2 className="sec-h">What do you want to become?</h2>
        <ul className="roles">
          {live.map((f) => (
            <li key={f.id}>
              <span className="roles-i"><TechIcon name={f.icon} size={22} /></span>
              <div><h4>{f.title}</h4><p>{f.tagline}</p></div>
              <span className="badge on">Available</span>
            </li>
          ))}
        </ul>
        <p className="roles-soon"><b>On the way:</b> {soon.map((f) => f.title).join(' · ')}</p>
      </section>

      <section className="sec">
        <p className="eyebrow">How it works</p>
        <h2 className="sec-h">Three steps.</h2>
        <div className="s3">
          {[['1', 'Enter your email', 'No password to remember. We send a 6-digit code and your account is ready.'], ['2', 'Pick your goal', 'Choose a role and get a roadmap with clear checkpoints.'], ['3', 'Learn and track', 'Read lecture by lecture, take quick checks and keep your own notes.']].map(([n, t, d]) => (
            <div key={n}><b>{n}</b><h4>{t}</h4><p>{d}</p></div>
          ))}
        </div>
        <div className="cta-band">
          <h2>Start today. Be job-ready sooner.</h2>
          <Link to={cta} className="btn lg light">Create your free account <Arrow size={18} /></Link>
        </div>
      </section>

      <footer className="footer">
        <div className="foot-top">
          <Logo size={19} />
          <div className="foot-links"><a href="#why">Why</a><a href="#feel">Try</a><a href="#stack">Stack guide</a><a href="#roles">Roles</a><Link to="/login">Sign in</Link></div>
          <span className="muted">© {new Date().getFullYear()} JobReadyU</span>
        </div>
        <div className="foot-giant" aria-hidden>JobReadyU</div>
      </footer>
    </div>
  );
}
