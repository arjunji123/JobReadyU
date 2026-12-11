import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../lib/api.js';
import { useStore } from '../lib/store.jsx';
import { afterLogin } from '../lib/resume.js';
import AuthShell from '../components/AuthShell.jsx';
import { Arrow, Back, Mail } from '../components/Icons.jsx';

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

  useEffect(() => { if (user) nav(user.onboarded ? (afterLogin() || '/app') : '/onboarding', { replace: true }); }, [user]);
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
    <AuthShell>
          {step === 'email' ? (
            <form onSubmit={send}>
              <h1>Sign in or sign up</h1>
              <p className="muted">Enter your email and we will send you a 6-digit code. Your account is created automatically.</p>
              <label className="field">
                <span>Email</span>
                <input type="email" autoFocus required placeholder="you@gmail.com" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
              </label>
              {err && <p className="err">{err}</p>}
              <button className="btn lg full" disabled={busy}>{busy ? 'Sending...' : <>Continue <Arrow size={18} /></>}</button>
              <p className="tiny">By continuing you agree to our <Link to="/terms">Terms</Link> and <Link to="/privacy">Privacy Policy</Link>.</p>
            </form>
          ) : (
            <div>
              <button className="back" onClick={() => { setStep('email'); setErr(''); }}><Back size={16} /> Change email</button>
              <h1>Enter your code</h1>
              <p className="muted">We sent a 6-digit code to <b>{email}</b>.{dev && <span className="devnote"> (Dev mode: the code was printed in the server terminal)</span>}</p>
              <div className="mail-hint">
                <Mail size={18} />
                <p>Check your <b>Inbox</b>. If the email is not there, look in <b>Spam</b> or <b>Promotions</b>. It can take a minute to arrive.</p>
              </div>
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
    </AuthShell>
  );
}
