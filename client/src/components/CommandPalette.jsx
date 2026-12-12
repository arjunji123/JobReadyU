import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { api } from '../lib/api.js';
import TechIcon from './TechIcon.jsx';
import { Search, X } from './Icons.jsx';

// Search for everything from anywhere in the app: Ctrl+K (or Cmd+K). Pages first, then lectures, topics,
// company questions, the HR guide and projects.

const PAGES = [
  ['Home', '/app', 'dashboard today plan journey', 'target'],
  ['Notes', '/app/notes', 'lectures topics learn read', 'book'],
  ['Practice', '/app/practice', 'quiz test score', 'target'],
  ['Revision', '/app/practice/revise', 'revise spaced repetition wrong answers', 'brain'],
  ['Projects', '/app/projects', 'build guided project ideas', 'code'],
  ['Company interviews', '/app/interview', 'questions mock round amazon google tcs', 'briefcase'],
  ['HR round', '/app/hr', 'salary referral tell me about yourself offer', 'user'],
  ['Resume and ATS check', '/app/resume', 'cv ats score check', 'pen'],
  ['Resume builder', '/resume/builder', 'cv build tailor job version', 'pen'],
  ['Career goal and roadmap', '/app/goals', 'role path roadmap', 'flag'],
  ['Certificates', '/app/certificate', 'certificate linkedin', 'star'],
  ['Profile and settings', '/app/profile', 'account reminders streak habit', 'user'],
  ['Public profile', '/app/profile#public', 'share link recruiter portfolio', 'user'],
  ['Feedback', '/app/feedback', 'request topic report problem', 'mail'],
];
const LABEL = { topics: 'Topics', lectures: 'In lectures', interview: 'Company questions', hr: 'HR guide', projects: 'Projects' };
const KIND_ICON = { interview: 'briefcase', projects: 'code', hr: 'user' };
const RECENT = 'jru_recent_search';
const recent = () => { try { return JSON.parse(localStorage.getItem(RECENT) || '[]').slice(0, 5); } catch { return []; } };
const remember = (q) => { try { localStorage.setItem(RECENT, JSON.stringify([q, ...recent().filter((x) => x !== q)].slice(0, 5))); } catch { /* private mode */ } };

export default function CommandPalette({ open, onClose }) {
  const nav = useNavigate();
  const [q, setQ] = useState('');
  const [res, setRes] = useState(null); // { q, groups }
  const [busy, setBusy] = useState(false);
  const [at, setAt] = useState(0);
  const input = useRef(null);
  const list = useRef(null);
  const term = q.trim();

  useEffect(() => { if (open) { setQ(''); setRes(null); setAt(0); setTimeout(() => input.current?.focus(), 30); } }, [open]);

  // Ask the server a moment after typing stops; an old answer never replaces a newer one.
  useEffect(() => {
    if (!open || term.length < 2) { setRes(null); setBusy(false); return; }
    let live = true;
    setBusy(true);
    const t = setTimeout(() => api.get(`/api/search-all?q=${encodeURIComponent(term)}`).then((r) => live && (setRes(r), setBusy(false))).catch(() => live && setBusy(false)), 170);
    return () => { live = false; clearTimeout(t); };
  }, [term, open]);

  // One flat list drives the keyboard; group headings are only drawn between runs of it.
  const rows = useMemo(() => {
    const low = term.toLowerCase();
    const pages = PAGES.filter(([l, , k]) => !low || `${l} ${k}`.toLowerCase().includes(low)).slice(0, low ? 4 : 14)
      .map(([title, to, , icon]) => ({ group: low ? 'Go to' : 'Jump to', title, to, icon, page: true }));
    const found = (res?.q === term.toLowerCase() || (res && term.length >= 2) ? res.groups : []).flatMap((g) => g.items.map((i) => ({ group: LABEL[g.kind], ...i, icon: i.icon || KIND_ICON[g.kind] || 'code' })));
    return [...pages, ...found];
  }, [term, res]);
  useEffect(() => { setAt(0); }, [rows.length, term]);
  useEffect(() => { list.current?.querySelector('[data-on="true"]')?.scrollIntoView({ block: 'nearest' }); }, [at]);

  if (!open) return null;
  const go = (row) => { if (term.length >= 2 && !row.page) remember(term); onClose(); nav(row.to); };
  const key = (e) => {
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); onClose(); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); setAt((a) => Math.min(a + 1, rows.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setAt((a) => Math.max(a - 1, 0)); }
    else if (e.key === 'Enter' && rows[at]) { e.preventDefault(); go(rows[at]); }
  };
  const recents = !term ? recent() : [];
  let last = '';

  return createPortal(
    <div className="cp-root" onKeyDown={key}>
      <div className="cp-back" onClick={onClose} />
      <div className="cp" role="dialog" aria-modal="true" aria-label="Search">
        <label className="cp-in">
          <Search size={18} />
          <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search lectures, interview questions, HR, projects" aria-label="Search" aria-controls="cp-list" autoComplete="off" spellCheck="false" />
          {q ? <button type="button" onClick={() => { setQ(''); input.current?.focus(); }} aria-label="Clear"><X size={15} /></button> : <kbd>Esc</kbd>}
        </label>
        <div className="cp-list" id="cp-list" role="listbox" ref={list}>
          {recents.length > 0 && <div className="cp-recent"><span>Recent</span>{recents.map((r) => <button key={r} type="button" onClick={() => setQ(r)}>{r}</button>)}</div>}
          {rows.map((row, i) => {
            const head = row.group !== last ? <p className="cp-h" key={`h${i}`}>{row.group}</p> : null;
            last = row.group;
            return [head,
              <button key={row.to + i} type="button" role="option" aria-selected={i === at} data-on={i === at} className={`cp-row ${i === at ? 'on' : ''}`} onMouseMove={() => setAt(i)} onClick={() => go(row)}>
                <span className="cp-i"><TechIcon name={row.icon || 'code'} size={17} /></span>
                <span className="cp-t"><b>{row.title}</b>{row.sub && <small>{row.sub}</small>}{row.snippet && <small className="sn">{row.snippet}</small>}</span>
                <kbd>↵</kbd>
              </button>];
          })}
          {term.length >= 2 && !busy && res && !res.groups.length && !rows.some((r) => !r.page) && <p className="cp-empty">Nothing found for "{term}". Try a shorter word, like "closure" or "jwt".</p>}
          {busy && <p className="cp-empty">Searching…</p>}
        </div>
        <footer className="cp-foot"><span><kbd>↑</kbd><kbd>↓</kbd> move</span><span><kbd>↵</kbd> open</span><span><kbd>Ctrl</kbd><kbd>K</kbd> anywhere</span></footer>
      </div>
    </div>,
    document.body,
  );
}

// Ctrl+K or Cmd+K opens it from anywhere in the app, even while typing in a box.
export function useSearchShortcut(toggle) {
  useEffect(() => {
    const k = (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); toggle(); } };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [toggle]);
}
