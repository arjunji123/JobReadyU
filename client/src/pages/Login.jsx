import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../lib/api.js';
import { useStore } from '../lib/store.jsx';
import Logo from '../components/Logo.jsx';
import { Arrow, Back } from '../components/Icons.jsx';

export default function Login() {
  const { user, setUser } = useStore();
  const nav = useNavigate();
  const [step, setStep] = useState('email');
  const [email, setEmail] = useState('');
  const [digits, setDigits] = useState(['', '', '', '', '', '']);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const [cool, setCool] = useState(0);
  const [dev, setDev] = useState(false);
  const refs = useRef([]);

  useEffect(() => { if (user) nav(user.onboarded ? '/app' : '/onboarding', { replace: true }); }, [user]);
  useEffect(() => { if (cool <= 0) return; const t = setTimeout(() => setCool(cool - 1), 1000); return () => clearTimeout(t); }, [cool]);

  const send = async (e) => {
    e?.preventDefault();
    setErr(''); setBusy(true);
    try {
      const r = await api.post('/api/auth/request-otp', { email });
      setDev(!!r.dev); setCool(r.cooldown || 30); setStep('otp'); setDigits(['', '', '', '', '', '']);
      setTimeout(() => refs.current[0]?.focus(), 60);
    } catch (e2) { setErr(e2.message); if (e2.data?.retryAfter) { setCool(e2.data.retryAfter); setStep('otp'); } }
    setBusy(false);
  };

  const verify = async (code) => {
    setErr(''); setBusy(true);
    try {
      const r = await api.post('/api/auth/verify-otp', { email, code });
      setUser(r.user);
    } catch (e2) { setErr(e2.message); setDigits(['', '', '', '', '', '']); refs.current[0]?.focus(); }
    setBusy(false);
  };

  const setDigit = (i, v) => {
    const d = v.replace(/\D/g, '');
    if (!d) { const n = [...digits]; n[i] = ''; setDigits(n); return; }
    const n = [...digits];
    d.split('').slice(0, 6 - i).forEach((ch, k) => { n[i + k] = ch; });
    setDigits(n);
    const next = Math.min(i + d.length, 5);
    refs.current[next]?.focus();
    if (n.every(Boolean)) verify(n.join(''));
  };
  const onKey = (i, e) => { if (e.key === 'Backspace' && !digits[i] && i > 0) refs.current[i - 1]?.focus(); };

  return (
    <div className="auth">
      <div className="bg-orbs" aria-hidden><i /><i /><i /></div>
      <aside className="auth-side">
        <Logo size={26} />
        <div>
          <h2>Learn with more clarity.</h2>
          <ul>
            <li>In-depth, lecture-wise notes</li>
            <li>Diagrams, annotated code and quizzes</li>
            <li>Roadmaps for Full Stack, AI and SDE roles</li>
          </ul>
        </div>
        <span className="muted">New or returning, the flow is the same.</span>
      </aside>
      <main className="auth-main">
        <div className="auth-card">
          {step === 'email' ? (
            <form onSubmit={send}>
              <h1>Welcome</h1>
              <p className="muted">Enter your email and we will send you a 6-digit code. Your account is created automatically.</p>
              <label className="field">
                <span>Email</span>
                <input type="email" autoFocus required placeholder="you@gmail.com" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
              </label>
              {err && <p className="err">{err}</p>}
              <button className="btn lg full" disabled={busy}>{busy ? 'Sending...' : <>Continue <Arrow size={18} /></>}</button>
              <p className="tiny">By continuing you agree to the JobReadyU terms.</p>
            </form>
          ) : (
            <div>
              <button className="back" onClick={() => { setStep('email'); setErr(''); }}><Back size={16} /> Change email</button>
              <h1>Enter your code</h1>
              <p className="muted">We sent a 6-digit code to <b>{email}</b>.{dev && <span className="devnote"> (Dev mode: the code was printed in the server terminal)</span>}</p>
              <div className="otp" onPaste={(e) => { e.preventDefault(); setDigit(0, e.clipboardData.getData('text')); }}>
                {digits.map((d, i) => (
                  <input key={i} ref={(el) => (refs.current[i] = el)} inputMode="numeric" autoComplete={i === 0 ? 'one-time-code' : 'off'} maxLength={6} value={d} disabled={busy}
                    onChange={(e) => setDigit(i, e.target.value)} onKeyDown={(e) => onKey(i, e)} onFocus={(e) => e.target.select()} className={err ? 'bad' : ''} />
                ))}
              </div>
              {err && <p className="err">{err}</p>}
              <button className="btn lg full" disabled={busy || digits.some((x) => !x)} onClick={() => verify(digits.join(''))}>{busy ? 'Verifying...' : 'Verify and continue'}</button>
              <p className="resend">{cool > 0 ? <>Resend code in <b>{cool}s</b></> : <>Did not get it? <button className="linkish" onClick={send}>Resend code</button></>}</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
