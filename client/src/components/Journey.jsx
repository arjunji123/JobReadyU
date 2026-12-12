import { Link } from 'react-router-dom';
import { Arrow, Check, Flag } from './Icons.jsx';
import { CoTile, TIER_COLOR } from './CoTile.jsx';
import './journey.css';

// The landing page as a trip: one rail runs down the page, fills as you scroll, and each stop shows a small
// working picture of that part of the product. Everything is drawn here, so nothing loads and nothing is faked.

const Ring = ({ children }) => (
  <svg className="jr-ring" viewBox="0 0 120 120" aria-hidden>
    <circle cx="60" cy="60" r="52" className="jr-ring-bg" />
    <circle cx="60" cy="60" r="52" className="jr-ring-fg" pathLength="100" />
    {children}
  </svg>
);

const Stop = ({ n, tag, title, text, to, cta, children, flip }) => (
  <article className={`jr-st ${flip ? 'flip' : ''}`} data-lit id={`stop-${n}`}>
    <span className="jr-node" aria-hidden><b>{n}</b></span>
    <div className="jr-txt" data-reveal>
      <p className="jr-tag">{tag}</p>
      <h3>{title}</h3>
      <p>{text}</p>
      {to && <Link to={to} className="jr-link">{cta} <Arrow size={16} /></Link>}
    </div>
    <div className="jr-scene" data-reveal style={{ '--i': 1 }}>{children}</div>
  </article>
);

function Understand() {
  return (
    <div className="sc sc-lec">
      <div className="lec-top"><i /><i /><i /><span>JavaScript / Closures</span></div>
      <div className="lec-tg"><span>English</span><span className="on">Hinglish</span><em aria-hidden /></div>
      <div className="lec-txt">
        <p className="jr-en">A closure remembers the variables around it, even after the outer function has finished.</p>
        <p className="jr-hi">Closure apne aas-paas ke variables yaad rakhta hai, bahar wala function khatam ho jaye tab bhi.</p>
      </div>
      <pre className="lec-code"><span>function makeCounter() {'{'}</span><span className="jr-hl">  let count = 0;</span><span>  return () =&gt; ++count;</span><span>{'}'}</span><b className="lec-note">count lives here</b></pre>
    </div>
  );
}

function Keep() {
  return (
    <div className="sc sc-keep">
      <div className="kp-saved"><span><Check size={13} /></span>Closures saved for later</div>
      <div className="kp-note">
        <small>My note</small>
        <p><span>Loop + setTimeout = closure puzzle. Ask in every interview.</span></p>
      </div>
      <div className="kp-list">{['Event loop', 'JWT flow', 'Closures'].map((t) => <span key={t}>{t}</span>)}</div>
    </div>
  );
}

function Practise() {
  return (
    <div className="sc sc-prac">
      <p className="pr-q">What does <code>typeof null</code> print?</p>
      <div className="pr-opts">{['"null"', '"object"', '"undefined"'].map((o, i) => <span key={o} className={i === 1 ? 'jr-ok' : ''}>{o}{i === 1 && <Check size={13} />}</span>)}</div>
      <div className="jr-score">{[3, 5, 6, 8, 9].map((h, i) => <i key={i} style={{ '--h': `${h * 10}%`, '--k': i }} />)}<b>Best score saved</b></div>
    </div>
  );
}

function Build() {
  const steps = ['Set up the project', 'Build the first screen', 'Save the data', 'Add login', 'Deploy it'];
  return (
    <div className="sc sc-build">
      <div className="bd-h"><b>Task tracker</b><span>Medium · MERN</span></div>
      <ul>{steps.map((t, i) => <li key={t} style={{ '--k': i }}><i><Check size={12} /></i>{t}</li>)}</ul>
      <div className="bd-bar"><i /></div>
      <p className="bd-foot">5 projects per role, easy to hard. Each one comes with a resume line.</p>
    </div>
  );
}

function ResumeScene() {
  return (
    <div className="sc sc-res">
      <div className="paper" aria-hidden>
        <b>Aarav Sharma</b><small>aarav@mail.com | Pune</small>
        <h5>Projects</h5><u /><u className="s" />
        <h5>Skills</h5><u className="s" />
        <h5>Education</h5><u />
      </div>
      <div className="ats">
        <div className="ats-ring">
          <Ring />
          <span className="n1">54</span><span className="n2">92</span>
          <small>ATS score</small>
        </div>
        <ul className="fixes">
          {['Two columns confuse parsers', 'Bullets have no numbers', 'Docker missing for this job'].map((t, i) => (
            <li key={t} style={{ '--k': i }}><s>{t}</s><em><Check size={12} /> Fixed</em></li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Prove() {
  return (
    <div className="sc sc-prove">
      <div className="paper" aria-hidden>
        <b>Aarav Sharma</b><small>aarav@mail.com | Pune</small>
        <h5>Projects</h5><u /><u className="s" />
        <h5>Certifications</h5>
        <div className="slot"><span>Full Stack Developer Roadmap, JobReadyU</span><small>verify: jobreadyu.app/c/JRU-7K2…</small></div>
      </div>
      <div className="cert-fly" aria-hidden>
        <div className="cf-in"><svg viewBox="0 0 64 64" width="22" height="22"><path d="M39 16v25a11.5 11.5 0 0 1-23 0v-1.5M28 25l11-11 11 11" fill="none" stroke="#c9a24a" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /></svg><b>Certificate</b><small>Full Stack Developer</small><em><span className="t1">Add to resume</span><span className="t2"><Check size={11} /> Added</span></em></div>
      </div>
    </div>
  );
}

function Hr({ hr }) {
  return (
    <div className="sc sc-hr">
      <div className="bub q">Tell me about yourself.</div>
      <div className="bub a"><small>Say it in 30 seconds</small>I am a final-year CS student who builds full stack apps. My last project had 500 real users, and I want to build products like that full time.</div>
      <div className="bub q late">What are your salary expectations?</div>
      <div className="hr-chips"><span><b>{hr?.chapters || 11}</b> chapters</span><span><b>{hr?.templates || 15}</b> copy-ready messages</span><span><b>{hr?.questions || 80}+</b> HR questions</span></div>
    </div>
  );
}

const TIERS = [['bigtech', 'Big Tech', ['Google', 'Amazon', 'Microsoft']], ['unicorn', 'Product', ['Flipkart', 'Swiggy', 'Razorpay']], ['service', 'Service', ['TCS', 'Infosys', 'Wipro']], ['startup', 'Startups', ['Zepto', 'Groww', 'Postman']]];
function Companies({ ov }) {
  return (
    <div className="sc sc-co">
      <div className="co-tabs">
        {TIERS.map(([id, label, names], i) => (
          <span key={id} style={{ '--ac': TIER_COLOR[id], '--k': i }}>
            <em>{names.map((n) => <CoTile key={n} c={{ name: n, tier: id }} size={20} />)}</em>
            <b>{label}</b>
            {ov?.tiers?.find((t) => t.id === id)?.count > 0 && <small>{ov.tiers.find((t) => t.id === id).count} questions</small>}
          </span>
        ))}
      </div>
      <div className="co-q">
        <div className="co-meta"><span>Medium</span><span>Coding</span><span>Asked at Amazon, Flipkart, Infosys</span></div>
        <h4>Longest substring without repeating characters</h4>
        <p><b>30-second answer:</b> slide a window, remember the last index of each character, move the left edge past repeats. One pass, O(n).</p>
      </div>
    </div>
  );
}

export default function Journey({ cta, ov, hr }) {
  const total = ov?.total;
  const stops = [
    ['Start here', 'Learn it properly', 'Notes written like a senior colleague explaining. Diagrams, annotated code, and every lecture in Hinglish too, one tap away.', '/app/notes', 'Read a lecture', <Understand />],
    ['Keep it', 'Save it. Write your own notes.', 'Bookmark a lecture to find it again, and write your own notes beside it. Your dashboard keeps everything in one place.', null, null, <Keep />],
    ['Test yourself', 'Quiz it, then see what to re-read', 'Short quizzes on every topic. Your best score is saved, and the weak spots point you back to the right lecture.', '/app/practice', 'Try practice', <Practise />],
    ['Build', 'Turn it into projects', 'Five guided projects for each role, from easy to hard, in steps you can tick off. These become the lines on your resume.', '/app/projects', 'See project ideas', <Build />],
    ['Resume', 'Check it free. Fix it. Build it.', 'See what an ATS really reads, with a score out of 100 and the exact fixes. Add a job description to see keywords you miss. Then build a clean one-column resume in the builder.', '/ats-check', 'Check my resume free', <ResumeScene />],
    ['Proof', 'Your certificate goes on the resume', 'Finish a role roadmap and get a certificate with a verification link. Add it to your resume in one tap, and to LinkedIn too.', '/app/certificate', 'See the certificate', <Prove />],
    ['Interview', 'Be ready for the HR round', 'How to answer "tell me about yourself", how to talk salary without fear, how to ask for a referral so people reply. Step by step, with messages you can copy.', '/app/hr', 'Open the HR guide', <Hr hr={hr} />],
    ['Interview', 'Practise the questions each company asks', `Grouped by Big Tech, product companies, service firms and startups, each with the answer, the diagram, the code and the likely follow-up.${total ? ` ${total}+ questions and growing.` : ''}`, '/app/interview', 'Browse by company', <Companies ov={ov} />],
  ];
  return (
    <section id="journey" className="jr">
      <header className="jr-head">
        <p className="eyebrow" data-reveal>The whole journey</p>
        <h2 className="sec-h" data-reveal>From "where do I start" to "you are hired".</h2>
        <p className="sec-p" data-reveal>Everything you need sits on one road. Follow it from the first lecture to the offer, or jump in at the stop you need.</p>
      </header>
      <div className="jr-now" aria-hidden>
        {stops.map(([tag, title], i) => <b key={i}>Stop {i + 1} of {stops.length} · {title}</b>)}
        <span>{stops.map((_, i) => <i key={i} />)}</span>
      </div>
      <div className="jr-track" data-progress="trail">
        <div className="jr-rail" aria-hidden><i /><span className="jr-me" /></div>
        {stops.map(([tag, title, text, to, link, scene], i) => (
          <Stop key={i} n={i + 1} tag={tag} title={title} text={text} to={to} cta={link} flip={i % 2 === 1}>{scene}</Stop>
        ))}
      </div>
      <div className="jr-end" data-lit>
          <span className="jr-node jr-big" aria-hidden><Flag size={22} /></span>
          <div data-reveal>
            <h3>Job-ready.</h3>
            <p>One account, one road, free to start. Pick it up wherever you are.</p>
            <Link to={cta} className="btn lg">Start the journey <Arrow size={18} /></Link>
          </div>
        </div>
    </section>
  );
}
