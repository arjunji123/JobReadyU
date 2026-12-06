import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../lib/api.js';
import { useStore } from '../lib/store.jsx';
import Logo from '../components/Logo.jsx';
import { Arrow, Back, Search, Pin } from '../components/Icons.jsx';
import TechIcon from '../components/TechIcon.jsx';

const STATUS = [
  ['student', 'pen', 'Student', 'Currently studying at college or university'],
  ['fresher', 'code', 'Fresher', 'Graduated and looking for a first job'],
  ['professional', 'layers', 'Working professional', 'Employed and upgrading my skills'],
  ['switcher', 'infinity', 'Career switcher', 'Moving into tech from another field'],
];
const CITIES = ['Delhi NCR', 'Mumbai', 'Bengaluru', 'Hyderabad', 'Pune', 'Chennai', 'Kolkata', 'Ahmedabad', 'Jaipur', 'Lucknow', 'Chandigarh', 'Indore', 'Bhopal', 'Noida', 'Gurugram', 'Kochi', 'Coimbatore', 'Nagpur', 'Patna', 'Surat', 'Vadodara', 'Visakhapatnam', 'Bhubaneswar', 'Dehradun', 'Ranchi', 'Guwahati', 'Thiruvananthapuram', 'Mysuru', 'Nashik', 'Kanpur', 'Varanasi', 'Prayagraj', 'Raipur', 'Ludhiana', 'Amritsar', 'Jodhpur', 'Udaipur', 'Kota', 'Mangaluru', 'Vijayawada', 'Madurai', 'Outside India'];

export default function Onboarding() {
  const { user, setUser } = useStore();
  const nav = useNavigate();
  const [step, setStep] = useState(0);
  const [name, setName] = useState(user?.name || '');
  const [status, setStatus] = useState(user?.status || '');
  const [city, setCity] = useState(user?.city || '');
  const [q, setQ] = useState('');
  const [busy, setBusy] = useState(false);

  const list = useMemo(() => CITIES.filter((c) => c.toLowerCase().includes(q.toLowerCase())), [q]);
  const finish = async (c) => {
    setBusy(true);
    try { const r = await api.put('/api/me', { name, status, city: c }); setUser(r.user); nav('/app', { replace: true }); } catch { setBusy(false); }
  };

  return (
    <div className="auth onboard">
      <div className="bg-orbs" aria-hidden><i /><i /><i /></div>
      <div className="ob-wrap">
        <Logo size={24} />
        <div className="ob-prog">{[0, 1, 2].map((i) => <span key={i} className={i <= step ? 'on' : ''} />)}</div>
        <div className="ob-card" key={step}>
          {step === 0 && (
            <form onSubmit={(e) => { e.preventDefault(); name.trim() && setStep(1); }}>
              <p className="eyebrow">Step 1 of 3</p>
              <h1>What should we call you?</h1>
              <p className="muted">We will use this name on your dashboard.</p>
              <input className="big-input" autoFocus maxLength={60} placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
              <button className="btn lg full" disabled={!name.trim()}>Next <Arrow size={18} /></button>
            </form>
          )}
          {step === 1 && (
            <div>
              <button className="back" onClick={() => setStep(0)}><Back size={16} /> Back</button>
              <p className="eyebrow">Step 2 of 3</p>
              <h1>Nice to meet you, {name.trim().split(' ')[0]}.<br /><span className="muted-h">Which describes you best?</span></h1>
              <div className="opt-grid">
                {STATUS.map(([k, ic, t, d]) => (
                  <button key={k} className={`opt ${status === k ? 'on' : ''}`} onClick={() => { setStatus(k); setTimeout(() => setStep(2), 160); }}>
                    <span className="opt-i"><TechIcon name={ic} size={22} /></span><b>{t}</b><small>{d}</small>
                  </button>
                ))}
              </div>
            </div>
          )}
          {step === 2 && (
            <div>
              <button className="back" onClick={() => setStep(1)}><Back size={16} /> Back</button>
              <p className="eyebrow">Step 3 of 3</p>
              <h1>Which city are you in?</h1>
              <label className="search"><Search size={18} /><input autoFocus placeholder="Search your city" value={q} onChange={(e) => setQ(e.target.value)} /></label>
              <div className="city-grid">
                {list.map((c) => <button key={c} disabled={busy} className={city === c ? 'on' : ''} onClick={() => { setCity(c); finish(c); }}><Pin size={14} />{c}</button>)}
                {q.trim() && !CITIES.some((c) => c.toLowerCase() === q.trim().toLowerCase()) && (
                  <button disabled={busy} onClick={() => { setCity(q.trim()); finish(q.trim()); }}><Pin size={14} />Use "{q.trim()}"</button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
