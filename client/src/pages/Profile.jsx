import { useEffect, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { api } from '../lib/api.js';
import { useStore } from '../lib/store.jsx';
import { Sheet } from './AppShell.jsx';
import { STATUS, CITIES } from './Onboarding.jsx';
import TechIcon from '../components/TechIcon.jsx';
import { Check, Chev, Logout, Pen, Sun, Moon, Mail, Cup } from '../components/Icons.jsx';
import { setTheme, useTheme } from '../lib/theme.js';
import { PublicSection } from './PublicProfile.jsx';

// Questions asked below the basics depend on what the person says they are.
const STUDY = [['college', 'College or university', 'Your college name'], ['course', 'Course and branch', 'For example B.Tech Computer Science']];
const WORK = [['company', 'Current company', 'Company name'], ['jobTitle', 'Job title', 'For example Associate Engineer']];
const EXTRA = {
  student: [...STUDY, ['gradYear', 'Graduation year', 'For example 2028', 'numeric']],
  fresher: [...STUDY, ['gradYear', 'Year you graduated', 'For example 2026', 'numeric'], ['company', 'Current company, if any', 'Leave empty if none']],
  professional: [...WORK, ['experience', 'Years of experience', 'For example 2', 'decimal']],
  switcher: [['previousField', 'Your current or previous field', 'For example Sales, Mechanical, Teaching'], ['company', 'Current company, if any', 'Leave empty if none'], ['jobTitle', 'Job title, if any', 'Your role there']],
};

function Field({ label, optional, ...props }) {
  return (
    <label className="field">
      <span>{label}{optional && <em> optional</em>}</span>
      <input type="text" {...props} />
    </label>
  );
}

// Weekly goal, reminder switch and a sample email. Every change saves at once.
function HabitSection() {
  const { habit, saveHabit } = useStore();
  const { hash } = useLocation();
  const [note, setNote] = useState({ text: '', bad: false });
  const [sending, setSending] = useState(false);
  useEffect(() => { if (hash === '#reminders') setTimeout(() => document.getElementById('reminders')?.scrollIntoView({ block: 'start', behavior: 'smooth' }), 250); }, [hash]);

  const change = async (patch) => {
    setNote({ text: '', bad: false });
    try { await saveHabit(patch); setNote({ text: 'Saved', bad: false }); }
    catch (e) { setNote({ text: e.message, bad: true }); }
  };
  const sample = async () => {
    setSending(true); setNote({ text: '', bad: false });
    try {
      const r = await api.post('/api/habit/test');
      setNote({ text: r.dev ? 'Email is not connected in this environment, so it was printed in the server terminal.' : 'Sent. Check your inbox (and spam, just this once).', bad: false });
    } catch (e) { setNote({ text: e.message, bad: true }); }
    setSending(false);
  };
  if (!habit) return null;

  return (
    <section className="pf-sec" id="reminders">
      <h3>Study habit</h3>
      <p className="hb-sub">A little every day beats a lot once in a while. Pick a goal you can actually keep.</p>

      <p className="hb-label">Weekly goal</p>
      <div className="hb-goal" role="radiogroup" aria-label="Study days per week">
        {[1, 2, 3, 4, 5, 6, 7].map((n) => (
          <button key={n} type="button" role="radio" aria-checked={habit.weeklyGoal === n} className={habit.weeklyGoal === n ? 'on' : ''} onClick={() => change({ weeklyGoal: n })}><b>{n}</b><small>{n === 1 ? 'day' : 'days'}</small></button>
        ))}
      </div>
      <p className="hb-hint"><Cup size={14} /> You also get one Rest day pass every week, so a single missed day never breaks your streak.</p>

      <div className="hb-row">
        <div>
          <b>Evening email reminder</b>
          <small>One friendly email around 7 pm, only on days you have not studied yet. On Sundays you get a short recap of your week. Never more than one a day.</small>
        </div>
        <button type="button" role="switch" aria-checked={habit.remind} aria-label="Evening email reminder" className={`sw ${habit.remind ? 'on' : ''}`} onClick={() => change({ remind: !habit.remind })}><i /></button>
      </div>

      <div className="hb-actions">
        <button type="button" className="btn ghost" onClick={sample} disabled={sending}><Mail size={16} /> {sending ? 'Sending...' : 'Send me a sample email'}</button>
        {note.text && <span className={note.bad ? 'err' : 'pf-ok'} role="status">{!note.bad && <Check size={15} />} {note.text}</span>}
      </div>
    </section>
  );
}

export function ProfileSheet() {
  const theme = useTheme();
  const { user, setUser, logout } = useStore();
  const [form, setForm] = useState(() => ({ name: user.name || '', city: user.city || '', status: user.status || 'student', phone: user.phone, linkedin: user.linkedin, details: { ...user.details } }));
  const [state, setState] = useState({ busy: false, ok: false, error: '' });
  const set = (k) => (e) => { setForm((f) => ({ ...f, [k]: e.target.value })); setState({ busy: false, ok: false, error: '' }); };
  const setDetail = (k) => (e) => { setForm((f) => ({ ...f, details: { ...f.details, [k]: e.target.value } })); setState({ busy: false, ok: false, error: '' }); };

  const save = async (e) => {
    e.preventDefault();
    setState({ busy: true, ok: false, error: '' });
    try {
      const r = await api.put('/api/me', form);
      setUser(r.user);
      setForm((f) => ({ ...f, linkedin: r.user.linkedin }));
      setState({ busy: false, ok: true, error: '' });
    } catch (err) { setState({ busy: false, ok: false, error: err.message }); }
  };

  return (
    <Sheet title="Your profile" sub="Other learners cannot see this. Keep it up to date.">
      <div className="pf-id">
        <span className="pf-av">{(form.name || user.email)[0].toUpperCase()}</span>
        <div><b>{user.name}</b><small>{user.email}</small></div>
      </div>

      <form onSubmit={save}>
        <section className="pf-sec">
          <h3>Basics</h3>
          <div className="pf-grid">
            <Field label="Name" value={form.name} onChange={set('name')} maxLength={60} required autoComplete="name" />
            <Field label="City" value={form.city} onChange={set('city')} maxLength={80} required list="cities" />
            <datalist id="cities">{CITIES.map((c) => <option key={c} value={c} />)}</datalist>
            <Field label="Phone number" optional value={form.phone} onChange={set('phone')} maxLength={18} inputMode="tel" autoComplete="tel" placeholder="+91 98765 43210" />
            <Field label="LinkedIn profile" optional value={form.linkedin} onChange={set('linkedin')} maxLength={200} inputMode="url" autoCapitalize="none" placeholder="linkedin.com/in/your-name" />
          </div>
        </section>

        <section className="pf-sec">
          <h3>What describes you now?</h3>
          <div className="pf-status" role="radiogroup">
            {STATUS.map(([k, icon, title]) => (
              <button type="button" role="radio" aria-checked={form.status === k} key={k} className={form.status === k ? 'on' : ''} onClick={() => set('status')({ target: { value: k } })}>
                <TechIcon name={icon} size={18} /> {title}
              </button>
            ))}
          </div>
          <div className="pf-grid">
            {EXTRA[form.status].map(([k, label, placeholder, mode]) => (
              <Field key={form.status + k} label={label} optional value={form.details[k] || ''} onChange={setDetail(k)} placeholder={placeholder} inputMode={mode} maxLength={100} />
            ))}
          </div>
        </section>

        <div className="pf-save">
          <button className="btn" disabled={state.busy}>{state.busy ? 'Saving...' : 'Save changes'}</button>
          {state.ok && <span className="pf-ok" role="status"><Check size={15} /> Saved</span>}
          {state.error && <span className="err" role="alert">{state.error}</span>}
        </div>
      </form>

      <HabitSection />
      <PublicSection />

      <section className="pf-sec">
        <h3>Career tools</h3>
        <div className="pf-tools">
          <div className="pf-tool">
            <span className="pf-ti pf-in">in</span>
            <div><b>Connect LinkedIn</b><small>Bring your experience in without typing it again.</small></div>
            <span className="badge">Coming soon</span>
          </div>
          <div className="pf-tool">
            <span className="pf-ti"><Pen size={18} /></span>
            <div><b>Resume builder</b><small>Turn your profile and learning into a clean resume.</small></div>
            <span className="badge">Coming soon</span>
          </div>
        </div>
      </section>

      <section className="pf-sec">
        <h3>Appearance</h3>
        <div className="pf-status" role="radiogroup" aria-label="Theme">
          {[['dark', 'Dark', Moon], ['light', 'Light', Sun]].map(([id, label, Icon]) => (
            <button key={id} type="button" role="radio" aria-checked={theme === id} className={theme === id ? 'on' : ''} onClick={() => setTheme(id)}><Icon size={16} /> {label}</button>
          ))}
        </div>
      </section>

      <section className="pf-sec">
        {user.isAdmin && <Link to="/admin" className="pf-link"><div><b>Admin dashboard</b><small>Users, progress, feedback and everything in the database.</small></div><Chev size={18} /></Link>}
        <Link to="/app/feedback" className="pf-link"><div><b>Send feedback</b><small>Ask for a topic, language or role, or report a problem.</small></div><Chev size={18} /></Link>
        <button className="pf-out" onClick={logout}><Logout size={17} /> Log out</button>
      </section>
    </Sheet>
  );
}

const KINDS = [
  ['topic', 'A topic I need', 'Which topic should we add or explain better?'],
  ['language', 'A language', 'Which language or framework do you want, and why?'],
  ['role', 'A career role', 'Which role do you want a roadmap for?'],
  ['problem', 'Something is wrong', 'What went wrong, and on which page?'],
  ['idea', 'Another idea', 'What would make learning here better for you?'],
];

export function FeedbackSheet() {
  const [params] = useSearchParams();
  const [kind, setKind] = useState(KINDS.some(([k]) => k === params.get('type')) ? params.get('type') : 'topic');
  const [message, setMessage] = useState('');
  const [state, setState] = useState({ busy: false, sent: false, error: '' });

  const send = async (e) => {
    e.preventDefault();
    setState({ busy: true, sent: false, error: '' });
    try {
      await api.post('/api/feedback', { kind, message });
      setMessage('');
      setState({ busy: false, sent: true, error: '' });
    } catch (err) { setState({ busy: false, sent: false, error: err.message }); }
  };

  return (
    <Sheet title="Tell us what is missing" sub="Every message is read. It helps us decide what to add next.">
      {state.sent ? (
        <div className="fb-done" role="status">
          <span><Check size={26} /></span>
          <h3>Thank you, we have it</h3>
          <p className="muted">Your message has been saved for our team.</p>
          <button className="btn ghost" onClick={() => setState({ busy: false, sent: false, error: '' })}>Send another</button>
        </div>
      ) : (
        <form onSubmit={send} className="fb">
          <div className="pf-status" role="radiogroup" aria-label="Type of feedback">
            {KINDS.map(([k, label]) => <button type="button" role="radio" aria-checked={kind === k} key={k} className={kind === k ? 'on' : ''} onClick={() => setKind(k)}>{label}</button>)}
          </div>
          <label className="field">
            <span>{KINDS.find(([k]) => k === kind)[2]}</span>
            <textarea rows={6} maxLength={2000} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Write in your own words" />
          </label>
          {state.error && <p className="err" role="alert">{state.error}</p>}
          <button className="btn" disabled={state.busy || message.trim().length < 5}>{state.busy ? 'Sending...' : 'Send feedback'}</button>
        </form>
      )}
    </Sheet>
  );
}
