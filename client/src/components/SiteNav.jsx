import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo.jsx';
import { Arrow, X, Sun, Moon } from './Icons.jsx';
import { setTheme, useTheme } from '../lib/theme.js';
import ThemeToggle from './ThemeToggle.jsx';

const LINKS = [['#why', 'Why JobReadyU'], ['#feel', 'Try a lecture'], ['#more', 'Practice'], ['#interviews', 'Interviews'], ['#stack', 'Choose your stack'], ['#roles', 'Roles']];
const ATS = ['/ats-check', 'Free ATS check'];

export default function SiteNav({ user }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const theme = useTheme();
  const loc = useLocation();
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <header className={`sitenav ${scrolled || open ? 'solid' : ''}`}>
      <div className="sn-bar">
        <Logo />
        <nav className="sn-links">{LINKS.map(([h, l]) => <a key={h} href={h.startsWith('#') ? (loc.pathname === '/' ? h : '/' + h) : h}>{l}</a>)}<Link to={ATS[0]} className="sn-ats">{ATS[1]}</Link></nav>
        <div className="sn-cta">
          <ThemeToggle />
          {user ? <Link to="/app" className="btn sm">Dashboard <Arrow size={15} /></Link>
            : <><Link to="/login" className="sn-signin">Sign in</Link><Link to="/login" className="btn sm">Get started</Link></>}
          <button className="sn-burger" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
            {open ? <X size={18} /> : <span className="burger"><i /><i /></span>}
          </button>
        </div>
      </div>
      {open && (
        <nav className="sn-menu">
          {LINKS.map(([h, l]) => <a key={h} href={loc.pathname === '/' ? h : '/' + h} onClick={() => setOpen(false)}>{l}</a>)}
          <Link to={ATS[0]} onClick={() => setOpen(false)}>{ATS[1]}</Link>
          {!user && <Link to="/login">Sign in</Link>}
          <button type="button" className="menu-theme" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
            {theme === 'light' ? <>Dark theme <Moon size={17} /></> : <>Light theme <Sun size={17} /></>}
          </button>
        </nav>
      )}
    </header>
  );
}
