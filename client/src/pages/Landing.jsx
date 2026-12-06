import { useState } from 'react';
import { Link } from 'react-router-dom';
import Logo from '../components/Logo.jsx';
import { Block } from '../components/Blocks.jsx';
import { Arrow, Spark, Check } from '../components/Icons.jsx';
import { useStore } from '../lib/store.jsx';

const demo = {
  code: { t: 'code', lang: 'js', title: 'closures.js', code: "function makeCounter() {\n  let count = 0;\n  return () => ++count;\n}\n\nconst next = makeCounter();\nnext(); // 1\nnext(); // 2", notes: [{ line: 2, text: 'count lives here, inside makeCounter' }, { line: 3, text: 'inner fn remembers count even after makeCounter returns — that is a closure' }, { line: 7, text: 'same count, no reset!' }] },
  diagram: { t: 'diagram', kind: 'seq', title: 'Login with email OTP', actors: ['Browser', 'API', 'Email'], messages: [{ from: 0, to: 1, text: 'POST /request-otp' }, { from: 1, to: 2, text: 'send 6-digit code' }, { from: 2, to: 0, text: 'code arrives', dashed: true }, { from: 0, to: 1, text: 'POST /verify-otp' }, { from: 1, to: 0, text: 'httpOnly cookie', dashed: true }] },
  qa: { t: 'qa', title: 'Interview round', items: [{ q: 'var, let aur const me kya farak hai?', a: '`var` is function-scoped and hoisted with `undefined`. `let` and `const` are block-scoped and live in the **TDZ** until declared. `const` blocks reassignment, not mutation.' }, { q: 'Event loop me microtask pehle kyun chalta hai?', a: 'After every macrotask the engine drains the **entire microtask queue** (promises, `queueMicrotask`) before the next macrotask or render.' }] },
  quiz: { t: 'quiz', q: 'What will `console.log(typeof null)` print?', options: ['"null"', '"object"', '"undefined"', 'It throws'], answer: 1, why: 'A 1995 bug that can never be fixed without breaking the web. `typeof null === "object"`.' },
};
const tabs = [['Annotated code', 'code'], ['Visual diagrams', 'diagram'], ['Interview Q&A', 'qa'], ['Quick checks', 'quiz']];

const features = [
  { c: 'v', t: 'Notes that read like a teacher, not a textbook', d: 'In-depth, lecture-wise, with handwritten asides, real-life analogies aur zero newspaper feel.', big: true },
  { c: 'c', t: 'Diagrams you can actually learn from', d: 'Event loop, JWT flow, B-trees, TLS handshake — drawn, not described.' },
  { c: 'p', t: 'Code with arrows', d: 'Every important line is annotated, so you know the why, not just the what.' },
  { c: 'a', t: 'Career-first roadmaps', d: 'Full Stack, AI Full Stack, Software Dev, SDE — one map, clear “yahan tak kaafi hai” checkpoints.', big: true },
  { c: 'g', t: 'Interview mode', d: 'Click-to-reveal Q&A and quizzes inside every lecture.' },
  { c: 'v', t: 'Progress & streaks', d: 'Mark lectures done, bookmark, keep your own notes beside each lecture.' },
];

export default function Landing() {
  const { user, catalog } = useStore();
  const [tab, setTab] = useState('code');
  const topics = catalog?.topics.filter((t) => t.available) || [];
  const lectures = topics.reduce((a, t) => a + t.lectures.length, 0);
  const cta = user ? '/app' : '/login';

  return (
    <div className="landing">
      <div className="bg-orbs" aria-hidden><i /><i /><i /></div>
      <header className="nav">
        <Logo />
        <nav>
          <a href="#why">Why JobReadyU</a>
          <a href="#feel">Try a lecture</a>
          <a href="#paths">Career paths</a>
        </nav>
        <div className="nav-cta">
          {user ? <Link to="/app" className="btn sm">Open dashboard <Arrow size={16} /></Link> : <><Link to="/login" className="btn ghost sm">Sign in</Link><Link to="/login" className="btn sm">Get started</Link></>}
        </div>
      </header>

      <section className="hero">
        <div className="pill"><Spark size={14} /> New · AI Full Stack track is live</div>
        <h1>Learn it. Build it.<br /><em>Get job-ready.</em></h1>
        <p className="lead">Interactive notes, visual diagrams aur career roadmaps — Full Stack se AI Engineer tak, <b>ek hi jagah</b>. Padhna hai toh bas email se signup karo.</p>
        <div className="hero-cta">
          <Link to={cta} className="btn lg">Start learning free <Arrow size={18} /></Link>
          <a href="#feel" className="btn ghost lg">See how a lecture feels</a>
        </div>
        <div className="hero-meta">
          <span><Check size={14} /> No password, sirf email OTP</span>
          <span><Check size={14} /> {topics.length || '13'} topics · {lectures || '90+'} lectures</span>
          <span><Check size={14} /> Dark, fast, distraction-free</span>
        </div>

        <div className="hero-card">
          <div className="hc-glow" />
          <div className="hc-bar"><span className="dots"><i /><i /><i /></span><span>JavaScript · Closures</span><span className="hc-pill">12 min</span></div>
          <div className="hc-body">
            <h3>Closures, <em>samajh me aane tak</em></h3>
            <Block b={demo.code} />
            <Block b={{ t: 'hand', tone: 'amber', text: 'Yaar interview me ye 100% aata hai — loop + setTimeout wala closure puzzle. Ye lecture khatam karne tak tum usse khelne lagoge.' }} />
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden>
        <div>{[...Array(2)].map((_, k) => <span key={k}>{['HTML & CSS', 'JavaScript', 'TypeScript', 'React', 'Node.js', 'PostgreSQL', 'REST & Auth', 'DSA', 'System Design', 'LLMs', 'RAG', 'Agents', 'Git'].map((x) => <b key={x}>{x}<i>✦</i></b>)}</span>)}</div>
      </div>

      <section id="why" className="sec">
        <p className="eyebrow">Why JobReadyU</p>
        <h2 className="sec-h">Padhne ka tarika badlo,<br /><em>result khud badlega.</em></h2>
        <div className="bento">
          {features.map((f, i) => (
            <div key={i} className={`bento-c ${f.c} ${f.big ? 'big' : ''}`}>
              <span className="bento-n">0{i + 1}</span>
              <h3>{f.t}</h3>
              <p>{f.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="feel" className="sec">
        <p className="eyebrow">Try it</p>
        <h2 className="sec-h">Ek lecture <em>aise</em> dikhta hai</h2>
        <div className="feel">
          <div className="feel-tabs">{tabs.map(([l, k]) => <button key={k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>{l}</button>)}</div>
          <div className="feel-body" key={tab}><Block b={demo[tab]} /></div>
        </div>
      </section>

      <section id="paths" className="sec">
        <p className="eyebrow">Career paths</p>
        <h2 className="sec-h">Tumhe kya banna hai?</h2>
        <div className="paths">
          {(catalog?.fields || []).map((f) => (
            <div key={f.id} className={`path ${f.active ? '' : 'soon'}`} style={{ '--c': f.color }}>
              <span className="path-i">{f.icon}</span>
              <h4>{f.title}</h4>
              <p>{f.tagline}</p>
              <span className={`tag ${f.active ? 'live' : ''}`}>{f.active ? 'Live now' : 'Coming soon'}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="sec steps3">
        <p className="eyebrow">How it works</p>
        <h2 className="sec-h">Teen steps. <em>Bas.</em></h2>
        <div className="s3">
          {[['01', 'Email daalo', 'Password yaad rakhne ka jhanjhat nahi. Email pe 6-digit OTP aayega.'], ['02', 'Goal chuno', 'Full Stack, AI Full Stack, SDE… tumhare liye roadmap ban jayega.'], ['03', 'Padho & track karo', 'Lecture-wise notes, quizzes, bookmarks aur apni khud ki notes.']].map(([n, t, d]) => (
            <div key={n} className="s3-c"><b>{n}</b><h4>{t}</h4><p>{d}</p></div>
          ))}
        </div>
        <div className="cta-band">
          <h2>Aaj hi shuru karo. <em>Kal job-ready.</em></h2>
          <Link to={cta} className="btn lg light">Create free account <Arrow size={18} /></Link>
        </div>
      </section>

      <footer className="footer">
        <div className="foot-top">
          <Logo size={20} />
          <div className="foot-links"><a href="#why">Why</a><a href="#feel">Try</a><a href="#paths">Paths</a><Link to="/login">Sign in</Link></div>
          <span className="muted">© {new Date().getFullYear()} JobReadyU. Made for people who want the job.</span>
        </div>
        <div className="foot-giant" aria-hidden>JobReadyU</div>
      </footer>
    </div>
  );
}
