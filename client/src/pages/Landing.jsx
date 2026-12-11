import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Logo from '../components/Logo.jsx';
import SiteNav from '../components/SiteNav.jsx';
import TechIcon from '../components/TechIcon.jsx';
import { Block } from '../components/Blocks.jsx';
import { Arrow, Check, Search, Cup, Flame, Bolt } from '../components/Icons.jsx';
import { CoTile, TIER_COLOR } from '../components/CoTile.jsx';
import { api } from '../lib/api.js';
import { useStore } from '../lib/store.jsx';
import { useScrollFx } from '../lib/scrollfx.js';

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
        <a href="#hinglish" className="hero-lang">Every note also comes in <b>Hinglish</b></a>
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

      <section id="why" className="sec">
        <p className="eyebrow" data-reveal>Why JobReadyU</p>
        <h2 className="sec-h" data-reveal>A calmer, deeper way to prepare.</h2>
        <div className="feat">
          {features.map(([t, d], i) => (
            <div key={t} data-reveal style={{ '--i': i % 3 }}><span>{String(i + 1).padStart(2, '0')}</span><h3>{t}</h3><p>{d}</p></div>
          ))}
        </div>
      </section>

      <section id="hinglish" className="sec hing">
        <p className="eyebrow" data-reveal>Notes in your language</p>
        <h2 className="sec-h" data-reveal>Samajh nahi aaya? Hinglish me padho.</h2>
        <p className="hing-sub" data-reveal>Every lecture comes in English, and in Hinglish too: Hindi written the way you chat on WhatsApp, with technical words kept in English so they match what interviewers say. Switch with one tap, anywhere in a lecture.</p>
        <div className="hing-cards" data-reveal>
          <div><span>English</span><p>A closure is a function that remembers the variables around it, even after the outer function has finished.</p></div>
          <div className="on"><span>Hinglish</span><p>Closure ek aisa function hai jo apne aas-paas ke variables ko yaad rakhta hai, chahe bahar wala function khatam ho chuka ho.</p></div>
        </div>
        <p className="hing-note" data-reveal>Quizzes, interview answers, tables and diagrams switch too. Code stays exactly as it is.</p>
      </section>

      <section id="ats" className="sec ats-sec">
        <p className="eyebrow" data-reveal>Free resume tool</p>
        <h2 className="sec-h" data-reveal>Will your resume survive the ATS?</h2>
        <p className="hing-sub" data-reveal>Drop your resume and see what a parser actually reads: your sections, contact details and skills, a score out of 100, and exactly what to fix. Add a job description to see which keywords you match and miss. Then build a clean, ATS-safe resume in the builder. No payment, no watermark.</p>
        <div className="ats-points" data-reveal>
          <div><b>25 checks</b><span>Columns, tables, headings, dates, links, bullets, spelling of tool names.</span></div>
          <div><b>Job match</b><span>Paste a posting and see required and missing skills.</span></div>
          <div><b>Honest</b><span>No fake "75% of resumes are rejected" claims. Every point has a reason.</span></div>
        </div>
        <Link to="/ats-check" className="btn lg" data-reveal>Check my resume free <Arrow size={18} /></Link>
      </section>

      <section id="feel" className="sec">
        <p className="eyebrow" data-reveal>Try it</p>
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

      <section id="more" className="sec">
        <p className="eyebrow" data-reveal>More than notes</p>
        <h2 className="sec-h" data-reveal>Practise it. Build it. Find it again.</h2>
        <div className="more">
          <article className="m-wide" data-reveal>
            <div className="m-art m-score" aria-hidden>
              {[1, 2, 3, 4, 5].map((n) => <i key={n} style={{ '--k': n }} />)}
              <b>Best score saved</b>
            </div>
            <h3>Practice zone</h3>
            <p>Take a quiz on any topic, see your score and what is worth reading again, then rehearse the interview questions.</p>
          </article>
          <article className="m-wide" data-reveal style={{ '--i': 1 }}>
            <ul className="m-art m-steps" aria-hidden>
              {['Set up the project', 'Build the first screen', 'Save the data'].map((t, i) => <li key={t} style={{ '--k': i }}><i><Check size={12} /></i>{t}</li>)}
            </ul>
            <h3>Guided projects</h3>
            <p>Five builds for each role, from easy to hard, broken into steps you can tick off. Finished projects are what your resume talks about.</p>
          </article>
          <article data-reveal>
            <div className="m-art m-search" aria-hidden><Search size={15} /><span>closures</span></div>
            <h3>Search every lecture</h3>
            <p>Type a word and jump straight to the section that explains it.</p>
          </article>
          <article data-reveal style={{ '--i': 1 }}>
            <div className="m-art m-zero" aria-hidden><span>Computer basics</span><span>Career guide</span><span>Choose your stack</span></div>
            <h3>Start from zero</h3>
            <p>Never written code? Begin with the basics. Already know something? Skip that topic.</p>
          </article>
          <article data-reveal style={{ '--i': 2 }}>
            <div className="m-art m-daily" aria-hidden><span>One thought.</span><span>One study tip.</span></div>
            <h3>Something new daily</h3>
            <p>A fresh line of encouragement and a study tip on your dashboard each day.</p>
          </article>
          <article className="m-streak" data-reveal>
            <div className="m-art m-week" aria-hidden>
              <div className="mw-days">{['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => <span key={i} className={i < 3 ? 'd' : i === 3 ? 'r' : i === 4 ? 't' : ''} style={{ '--k': i }}><em>{d}</em><i>{i < 3 ? <Check size={14} /> : i === 3 ? <Cup size={14} /> : null}</i></span>)}</div>
              <b><Flame size={15} /> 5 day streak</b>
            </div>
            <div className="ms-text">
              <h3>A streak you can keep</h3>
              <p>Study a little each day and watch your streak and weekly goal grow. Miss a day? Every week comes with a Rest day pass, so life can happen. And a friendly evening email nudges you only when you need it.</p>
            </div>
          </article>
        </div>
        <p className="roles-soon" data-reveal><b>Coming soon:</b> LinkedIn connect · Resume builder</p>
      </section>

      <section id="interviews" className="sec">
        <p className="eyebrow" data-reveal>Interview prep</p>
        <h2 className="sec-h" data-reveal>Practise the questions each kind of company asks.</h2>
        <p className="sec-p" data-reveal>From Big Tech to your first startup, questions are grouped by the type of company, with the answer, the diagram, the code and the follow-up an interviewer is likely to ask.{ov?.total ? ` ${ov.total}+ questions and growing.` : ''}</p>
        <div className="ivl">
          <div className="ivl-tiers">
            {(ov?.tiers || [['bigtech', 'Big Tech and global MNCs', 'FAANG / MAANG and friends', []], ['unicorn', 'Top product companies', 'Big-tech startups that grew up', []], ['service', 'Service and IT consulting', 'TCS, Infosys, Wipro and more', []], ['startup', 'Startups', 'Early, growing and AI-first', []]].map(([id, title, short, companies]) => ({ id, title, short, companies, count: 0 }))).map((t, i) => (
              <div key={t.id} className="ivl-tier" data-reveal style={{ '--ac': TIER_COLOR[t.id], '--i': i }}>
                <h3>{t.title}</h3>
                <p>{t.short}</p>
                <div className="ivl-names">{(t.id === 'startup' ? ['OpenAI', 'Zepto', 'Notion', 'Supabase', 'Postman', 'Anthropic'] : t.companies.slice(0, 6)).map((n) => <span key={n}><CoTile c={{ name: n, tier: t.id }} size={18} />{n}</span>)}{t.id !== 'startup' && t.companies.length > 6 && <span>+{t.companies.length - 6}</span>}{t.id === 'startup' && <span>and more</span>}</div>
                {t.count > 0 && <b>{t.count} questions</b>}
              </div>
            ))}
          </div>
          <div className="ivl-demo" data-reveal>
            <div className="iv-meta"><span className="iv-lv medium">Medium</span><span className="iv-chip">Coding</span><span className="iv-chip">Technical round</span></div>
            <h4>Find the length of the longest substring without repeating characters.</h4>
            <div className="ivl-asked">{[['Amazon', 'bigtech'], ['Flipkart', 'unicorn'], ['Infosys', 'service'], ['Startups', 'startup', 'Growth-stage startups']].map(([name, tier, logo]) => <span key={name} className="iv-co"><CoTile c={{ name: logo || name, tier }} size={22} />{name}</span>)}</div>
            <div className="iv-short"><span><Bolt size={13} /> Say it in 30 seconds</span><p>Slide a window over the string and keep a map of the last position of each character. When a repeat appears inside the window, move the left edge past it. One pass, O(n).</p></div>
            <div className="ivl-code"><i>let left = 0, best = 0; const last = new Map();</i><i>for (let right = 0; right &lt; s.length; right++) &#123;</i><i className="hl">  if (last.get(s[right]) &gt;= left) left = last.get(s[right]) + 1;</i><i>  last.set(s[right], right); best = Math.max(best, right - left + 1);</i><i>&#125;</i></div>
          </div>
        </div>
        <div className="ivl-hr" data-reveal>
          <div>
            <p className="eyebrow">The HR round, too</p>
            <h3>Not every round is code.</h3>
            <p>A step by step guide to the rounds people skip: how to answer "tell me about yourself", how to talk about salary without fear, and how to ask for a referral so that people actually reply.</p>
          </div>
          <ul>
            <li><b>{hr?.chapters || 11} chapters</b><span>HR round, behavioural stories, salary, offers and notice period</span></li>
            <li><b>{hr?.templates || 15} copy-ready messages</b><span>Referral requests, salary replies and follow-ups</span></li>
            <li><b>{hr?.questions || 80}+ HR questions</b><span>With a 30-second answer and a full worked answer</span></li>
          </ul>
        </div>
        <p className="roles-soon" data-reveal>Filter by company, topic, level and round. Mark questions as nailed or for revision. Try a mock round. Each mark counts towards your study streak.</p>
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
          <div className="foot-links"><a href="#why">Why</a><a href="#feel">Try</a><a href="#more">Practice and projects</a><a href="#stack">Stack guide</a><a href="#roles">Roles</a><Link to="/ats-check">Free ATS check</Link><Link to="/login">Sign in</Link></div>
          <span className="muted">© {new Date().getFullYear()} JobReadyU</span>
        </div>
        <nav className="legal-links" aria-label="Legal"><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms of Use</Link></nav>
        <div data-progress="rise"><div className="foot-giant" aria-hidden>JobReadyU</div></div>
      </footer>
    </div>
  );
}
