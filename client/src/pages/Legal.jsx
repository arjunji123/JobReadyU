import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../lib/store.jsx';
import Logo from '../components/Logo.jsx';
import ThemeToggle from '../components/ThemeToggle.jsx';
import { Back, Pen } from '../components/Icons.jsx';

// What these pages say must stay true to what the app really stores and does. Update them together.
const UPDATED = '7 December 2026';
const CONTACT = 'singhnarukaarjun@gmail.com';

// In the text: ==important line== and ~~a friendly aside~~. Both look ordinary until highlighted.
const PRIVACY = {
  title: 'Privacy Policy',
  lead: 'Short version: we keep what we need to run your learning account, and nothing is for sale. ~~This is a place to study, not a place where we run a scam.~~',
  sections: [
    ['What we collect', [
      'When you sign up we take your ==email address==, then your name, city and whether you are a student, fresher, professional or career switcher.',
      'If you choose to fill them in on your profile: ==phone number, LinkedIn link==, college, company, job title and similar details. All of these are optional.',
      'As you learn, we save your ==progress, bookmarks, personal notes, quiz scores, project steps==, skipped topics, career goal and any feedback you send.',
      '~~We do not know what you had for breakfast, and we would like to keep it that way.~~',
    ]],
    ['Resume check and builder', [
      'The free resume check reads your file in memory and ==does not store the file or its text==. If you are signed in we keep only the score, the target role and the date, so you can see your progress.',
      'If you use the builder, the resume you type is saved to your account so it is there next time. Delete it any time by clearing the fields.',
    ]],
    ['Why we collect it', [
      'To send your login code, show your dashboard, remember where you stopped, work out your study streak and decide what to build next. If study reminders are on, we also use your time zone and study days to send you at most one reminder email a day. Every reminder has an ==unsubscribe link==, and you can switch them off in your profile.',
      '==We do not sell your data and we do not show ads.== ~~No uncle is going to call you about a loan because you learned closures.~~',
    ]],
    ['Who can see it', [
      'Other learners cannot see your profile or notes. ==The people who run JobReadyU can access the database== to operate the service, fix problems and read feedback. So do not write passwords or secrets in your notes.',
    ]],
    ['Services we rely on', [
      '==Vercel== hosts the app, ==Neon== stores the database, ==Gmail== delivers login codes and ==Google Fonts== serves the typefaces. They process some data, such as your email or IP address, so that these things can work.',
    ]],
    ['Cookies and your device', [
      'We use ==one login cookie== that keeps you signed in for up to 60 days. Your browser also remembers small choices, like where you placed the bar. There are ==no advertising or tracking cookies==.',
      '~~The only cookie here cannot be dipped in tea. We checked.~~',
    ]],
    ['How we protect it', [
      'Login codes are stored in a scrambled form and ==expire in 10 minutes==. The connection to the site is encrypted. No system is perfect, so we cannot promise absolute security.',
    ]],
    ['Your choices', [
      'You can edit your profile at any time. To ==get a copy of your data or have your account deleted==, email us from your registered address.',
      'If you are under 18, please use JobReadyU with a parent or guardian\'s permission.',
    ]],
  ],
  end: '~~You actually read a privacy policy till the end? That is dedication. Now take it back to your lectures.~~',
};

const TERMS = {
  title: 'Terms of Use',
  lead: 'These are the ground rules for using JobReadyU. ~~How did you land here? There is no quiz on this page. Go study.~~',
  sections: [
    ['Using JobReadyU', [
      'You sign in with your email and a one time code. ==Keep your email account safe==, because whoever can read your codes can open your account.',
    ]],
    ['What you may do with the content', [
      'Read, practise and build with it for ==your own learning==. Code examples and project ideas are yours to use in your own projects.',
      '==Do not copy, resell or republish the notes== as your own course. ~~Writing them took a while. Your seniors forwarding PDFs will have to find another hobby.~~',
    ]],
    ['What we do not promise', [
      'We work to keep the notes correct, but ==mistakes can happen==. Check important things in official documentation, and tell us when you find one.',
      '==JobReadyU does not guarantee a job, an interview or a salary.== ~~If anyone promises you a job for a fee in our name, that is not us.~~',
      'Features may change, and the site may sometimes be unavailable.',
    ]],
    ['Play fair', [
      'Do not try to break, overload or get unauthorised access to the service, collect other people\'s data, or send abusive content. ==Accounts that do this may be blocked or removed.==',
      '~~Learned about SQL injection here? Lovely. Practise it on your own project, not on ours.~~',
    ]],
    ['Price', [
      'JobReadyU is ==currently free==. If that ever changes for some feature, you will be told clearly before you pay anything.',
    ]],
    ['Changes to these terms', [
      'We may update this page. The date above tells you when it last changed.',
    ]],
  ],
  end: '~~That is all. No hidden clause where you give us your firstborn. Close this and finish one lecture today.~~',
};

function marked(text, counter) {
  return text.split(/(==[^=]+==|~~[^~]+~~)/g).map((part, i) => {
    const kind = part.startsWith('==') ? 'imp' : part.startsWith('~~') ? 'fun' : '';
    if (!kind) return part;
    const delay = Math.min(counter.n++ * 0.09, 1.4); // one stroke after another, like a marker pen
    return <span key={i} className={`mk ${kind}`} style={{ '--d': `${delay}s` }}>{part.slice(2, -2)}</span>;
  });
}

function LegalPage({ doc, other }) {
  const { user } = useStore();
  const nav = useNavigate();
  const [lit, setLit] = useState(false);
  const home = user ? '/app' : '/';
  const counter = { n: 0 };
  const mark = (t) => marked(t, counter);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setLit(false);
    document.title = `${doc.title} · JobReadyU`;
    return () => { document.title = 'JobReadyU'; };
  }, [doc]);

  // React Router numbers history entries; 0 means this page was opened directly.
  const back = () => (window.history.state?.idx > 0 ? nav(-1) : nav(home));

  return (
    <div className="landing">
      <div className="bg-glow dim" aria-hidden />
      <main className={`legal ${lit ? 'lit' : ''}`}>
        <div className="lg-top">
          <button className="lg-back" onClick={back}><Back size={16} /> Back</button>
          <span className="lg-right"><Logo to={home} size={19} /><ThemeToggle /></span>
        </div>
        <h1>{doc.title}</h1>
        <p className="lg-date">Last updated: {UPDATED}</p>
        <div className="lg-tool">
          <button aria-pressed={lit} onClick={() => setLit(!lit)}><Pen size={14} /> {lit ? 'Remove highlights' : 'Highlight the important bits'}</button>
        </div>
        <p className="lg-lead">{mark(doc.lead)}</p>
        {doc.sections.map(([title, paragraphs]) => (
          <section key={title}>
            <h2>{title}</h2>
            {paragraphs.map((t, i) => <p key={i}>{mark(t)}</p>)}
          </section>
        ))}
        <h2>Contact</h2>
        <p>Questions or requests: <a className="in" href={`mailto:${CONTACT}`}>{CONTACT}</a></p>
        <p className="lg-foot">{mark(doc.end)}<br />Also read our <Link className="in" to={other[0]}>{other[1]}</Link>.</p>
      </main>
    </div>
  );
}

export const Privacy = () => <LegalPage key="privacy" doc={PRIVACY} other={['/terms', 'Terms of Use']} />;
export const Terms = () => <LegalPage key="terms" doc={TERMS} other={['/privacy', 'Privacy Policy']} />;
