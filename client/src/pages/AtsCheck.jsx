import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SiteNav from '../components/SiteNav.jsx';
import ResumeCheck from '../components/ResumeCheck.jsx';
import Logo from '../components/Logo.jsx';
import { useStore } from '../lib/store.jsx';
import { Navigate } from 'react-router-dom';

export default function AtsCheck() {
  const { user } = useStore();
  useEffect(() => { document.title = 'Free ATS resume checker | JobReadyU'; }, []);
  if (user?.onboarded) return <Navigate to="/app/resume" replace />;
  return (
    <div className="ats-page">
      <SiteNav user={user} />
      <main className="ats-main">
        <p className="eyebrow">Free, no payment</p>
        <h1>See your resume the way an ATS does.</h1>
        <p className="ats-lead">Upload your resume and get a score out of 100, what a parser really reads from it, and what to fix first. Add a job description to check your keyword match.</p>
        <ResumeCheck user={user} />
        <section className="ats-how">
          <h2>How this works, honestly</h2>
          <p>There is no single ATS score. Every company uses different software and different rules, and nobody outside can know them. So we measure what can be measured: whether a parser can read your file, whether the content is strong, and how well it matches the job. Every point has a reason you can read, and a fix.</p>
        </section>
      </main>
      <footer className="ats-foot"><Logo size={18} /><nav className="legal-links"><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms of Use</Link></nav></footer>
    </div>
  );
}
