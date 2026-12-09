import { useEffect, useState } from 'react';
import { Link, Navigate, NavLink, useParams, useSearchParams } from 'react-router-dom';
import { api } from '../lib/api.js';
import { useStore } from '../lib/store.jsx';
import Loader from '../components/Loader.jsx';
import ThemeToggle from '../components/ThemeToggle.jsx';
import { Back, Chev } from '../components/Icons.jsx';

const TABS = [['', 'Overview'], ['users', 'Users'], ['feedback', 'Feedback'], ['activity', 'Activity'], ['database', 'Database']];
const STATUS = { student: 'Student', fresher: 'Fresher', professional: 'Working professional', switcher: 'Career switcher' };
const DETAILS = { college: 'College', course: 'Course and branch', gradYear: 'Graduation year', company: 'Company', jobTitle: 'Job title', experience: 'Years of experience', previousField: 'Previous field' };
const TABLES = {
  users: 'Accounts and profiles', otps: 'Sign-in codes waiting to be used', progress: 'Completed lectures', bookmarks: 'Bookmarked lectures', user_notes: 'Personal notes',
  quiz_attempts: 'Quiz results', project_steps: 'Finished project steps', feedback: 'Feedback messages', daily_thoughts: 'Daily thoughts', daily_tips: 'Daily study tips',
};

const date = (v) => (v ? new Date(v).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Never');
const dateTime = (v) => (v ? new Date(v).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : 'Never');
const shortDay = (d) => new Date(`${d}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
function ago(v) {
  if (!v) return 'Never';
  const s = (Date.now() - new Date(v).getTime()) / 1000;
  if (s < 90) return 'Just now';
  if (s < 3600) return `${Math.round(s / 60)} min ago`;
  if (s < 86400) return `${Math.round(s / 3600)} h ago`;
  if (s < 30 * 86400) return `${Math.round(s / 86400)} d ago`;
  return date(v);
}
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

// Spreadsheets run cells that start with these characters as formulas, so they are quoted as plain text.
const cell = (v) => {
  let s = String(v ?? '');
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
};
function downloadCsv(name, header, rows) {
  const text = [header, ...rows].map((r) => r.map(cell).join(',')).join('\r\n');
  const url = URL.createObjectURL(new Blob(['﻿' + text], { type: 'text/csv;charset=utf-8' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: name });
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function useData(url) {
  const [state, setState] = useState({});
  const [round, setRound] = useState(0);
  useEffect(() => {
    let live = true;
    setState((s) => (s.url === url ? s : {}));
    const timer = setTimeout(() => live && setState({ url, error: 'The server did not answer in 25 seconds. Check your connection and try again.' }), 25000);
    api.get(url).then((data) => live && setState({ url, data })).catch((e) => live && setState({ url, error: e.message })).finally(() => clearTimeout(timer));
    return () => { live = false; };
  }, [url, round]);
  return { ...(state.url === url ? state : {}), reload: () => setRound((n) => n + 1) };
}

// A loading bar, which also says what it is waiting for if the wait gets long.
function Slow({ url }) {
  const [long, setLong] = useState(false);
  useEffect(() => { const t = setTimeout(() => setLong(true), 5000); return () => clearTimeout(t); }, []);
  return <><Loader small label="Loading" />{long && <p className="ad-empty">Still waiting for the server to answer {url}.</p>}</>;
}

function Load({ url, children }) {
  const { data, error, reload } = useData(url);
  if (error) return <div className="ad-card ad-empty"><p>{error}</p><button className="btn sm" onClick={reload}>Try again</button></div>;
  if (!data) return <Slow url={url} />;
  return children(data);
}

const Empty = ({ children }) => <p className="ad-empty">{children}</p>;

function Card({ title, note, action, children, className = '' }) {
  return (
    <section className={`ad-card ${className}`}>
      {title && <header className="ad-card-h"><div><h3>{title}</h3>{note && <p>{note}</p>}</div>{action}</header>}
      {children}
    </section>
  );
}

// Columns: [heading, render, isNumber]. On a phone each row becomes its own card.
function Table({ columns, rows, empty = 'Nothing here yet.', limit = 50 }) {
  const [all, setAll] = useState(false);
  if (!rows.length) return <Empty>{empty}</Empty>;
  return (
    <>
      <div className="ad-table-wrap">
        <table className="ad-table">
          <thead><tr>{columns.map(([h, , num]) => <th key={h} className={num ? 'num' : ''}>{h}</th>)}</tr></thead>
          <tbody>
            {(all ? rows : rows.slice(0, limit)).map((r, i) => (
              <tr key={r.key ?? r.id ?? i}>{columns.map(([h, render, num, wide]) => <td key={h} data-label={h} className={`${num ? 'num' : ''}${wide ? ' wide' : ''}`}>{render(r)}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
      {!all && rows.length > limit && <button className="ad-more" onClick={() => setAll(true)}>Show all {rows.length}</button>}
    </>
  );
}

// A horizontal bar for each item, longest first.
function Bars({ rows, unit, empty = 'No data yet.' }) {
  if (!rows.length) return <Empty>{empty}</Empty>;
  const max = Math.max(...rows.map((r) => r.n), 1);
  return (
    <ul className="ad-bars">
      {rows.map((r, i) => (
        <li key={`${r.label}-${i}`} title={`${r.label}: ${plural(r.n, unit)}`}>
          <span className="ad-bar-l">{r.label}{r.topic && <small>{r.topic}</small>}</span>
          <b>{r.n}</b>
          <i><u style={{ width: `${(r.n / max) * 100}%` }} /></i>
        </li>
      ))}
    </ul>
  );
}

// One column per day. Hover, tap or focus a column to read it.
function DayChart({ series, unit }) {
  const [at, setAt] = useState(null);
  const max = Math.max(...series.map((s) => s.n), 1);
  const total = series.reduce((a, s) => a + s.n, 0);
  const shown = at === null ? null : series[at];
  return (
    <div className="ad-days">
      <p className="ad-days-read" aria-live="polite">{shown ? <><b>{plural(shown.n, unit)}</b> on {shortDay(shown.day)}</> : <><b>{plural(total, unit)}</b> in the last {series.length} days</>}</p>
      <div className="ad-days-plot" onMouseLeave={() => setAt(null)}>
        <span className="ad-days-max">{max}</span>
        {series.map((s, i) => (
          <button key={s.day} type="button" className={at === i ? 'on' : ''} aria-label={`${shortDay(s.day)}: ${plural(s.n, unit)}`}
            onMouseEnter={() => setAt(i)} onFocus={() => setAt(i)} onClick={() => setAt(i)}>
            <u style={{ height: s.n ? `${Math.max((s.n / max) * 100, 4)}%` : 0 }} />
          </button>
        ))}
      </div>
      <p className="ad-days-x"><span>{shortDay(series[0].day)}</span><span>Today</span></p>
    </div>
  );
}

const Who = ({ id, name, email }) => (id
  ? <Link className="ad-who" to={`/admin/users/${id}`}><b>{name || 'No name yet'}</b><small>{email}</small></Link>
  : <span className="ad-who"><b>{name || 'Deleted account'}</b><small>{email}</small></span>);

function Overview() {
  return (
    <Load url="/api/admin/overview">
      {(d) => {
        const t = d.totals;
        const tiles = [
          ['Users', t.users, `${t.onboarded} finished sign-up`],
          ['New this week', t.newWeek, 'joined in the last 7 days'],
          ['Active today', t.activeDay, `${t.activeWeek} in the last 7 days`],
          ['Lectures completed', t.completions, `${t.bookmarks} bookmarked`],
          ['Quizzes taken', t.quizzes, t.quizzes ? `${t.quizAverage}% average score` : 'no scores yet'],
          ['Project steps done', t.projectSteps, plural(d.projects.length, 'project') + ' started'],
          ['Personal notes', t.notes, 'lectures with notes'],
          ['Feedback', t.feedback, 'messages received'],
        ];
        return (
          <>
            <div className="ad-tiles">{tiles.map(([label, value, hint]) => <div key={label} className="ad-card ad-tile"><span>{label}</span><b>{value.toLocaleString('en-IN')}</b><small>{hint}</small></div>)}</div>
            <div className="ad-two">
              <Card title="New users per day" note="Indian time"><DayChart series={d.signups} unit="new user" /></Card>
              <Card title="Lectures completed per day" note="Indian time"><DayChart series={d.completions} unit="lecture" /></Card>
            </div>
            <div className="ad-three">
              <Card title="Who they are"><Bars rows={d.status.map((r) => ({ ...r, label: STATUS[r.label] || r.label }))} unit="user" /></Card>
              <Card title="Career goal"><Bars rows={d.goals} unit="user" /></Card>
              <Card title="Top cities"><Bars rows={d.cities} unit="user" /></Card>
            </div>
            <div className="ad-two">
              <Card title="Most studied topics" note="Lectures marked done"><Bars rows={d.topics} unit="completion" /></Card>
              <Card title="Most completed lectures"><Bars rows={d.lectures} unit="completion" /></Card>
            </div>
            <div className="ad-two">
              <Card title="Quiz results by topic">
                <Table rows={d.quizzes} empty="No quizzes taken yet." limit={8} columns={[['Topic', (r) => r.topic], ['Attempts', (r) => r.attempts, true], ['Learners', (r) => r.learners, true], ['Average', (r) => `${r.average}%`, true]]} />
              </Card>
              <Card title="Projects">
                <Table rows={d.projects} empty="No project started yet." limit={8} columns={[['Project', (r) => r.title], ['Started', (r) => r.started, true], ['Finished', (r) => r.finished, true]]} />
              </Card>
            </div>
          </>
        );
      }}
    </Load>
  );
}

const SORTS = {
  newest: ['Newest first', (a, b) => new Date(b.createdAt) - new Date(a.createdAt)],
  active: ['Recently active', (a, b) => new Date(b.lastActive) - new Date(a.lastActive)],
  lectures: ['Most lectures done', (a, b) => b.lectures - a.lectures],
  name: ['Name A to Z', (a, b) => (a.name || a.email).localeCompare(b.name || b.email)],
};

function Users() {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') || '', status = params.get('status') || '', goal = params.get('goal') || '', sort = SORTS[params.get('sort')] ? params.get('sort') : 'newest';
  const set = (k, v) => setParams((p) => { const next = new URLSearchParams(p); if (v) next.set(k, v); else next.delete(k); return next; }, { replace: true });
  return (
    <Load url="/api/admin/users">
      {({ users }) => {
        const goals = [...new Set(users.map((u) => u.goal).filter(Boolean))].sort();
        const needle = q.trim().toLowerCase();
        const list = users
          .filter((u) => (!status || u.status === status) && (!goal || u.goal === goal)
            && (!needle || [u.name, u.email, u.city, u.phone, u.linkedin, ...Object.values(u.details)].some((v) => String(v || '').toLowerCase().includes(needle))))
          .sort(SORTS[sort][1]);
        const exportAll = () => downloadCsv('jobreadyu-users.csv',
          ['Name', 'Email', 'Status', 'City', 'Goal', 'Phone', 'LinkedIn', ...Object.values(DETAILS), 'Joined', 'Last active', 'Lectures done', 'Quizzes', 'Quiz average', 'Project steps', 'Bookmarks', 'Notes', 'Feedback'],
          list.map((u) => [u.name, u.email, STATUS[u.status] || '', u.city, u.goal, u.phone, u.linkedin, ...Object.keys(DETAILS).map((k) => u.details[k]), date(u.createdAt), date(u.lastActive), u.lectures, u.quizzes, u.quizAverage, u.projectSteps, u.bookmarks, u.notes, u.feedback]));
        return (
          <Card title={`${plural(list.length, 'user')}${list.length !== users.length ? ` of ${users.length}` : ''}`} action={<button className="btn ghost sm" onClick={exportAll} disabled={!list.length}>Download CSV</button>}>
            <div className="ad-filters">
              <input type="search" placeholder="Search name, email, city, college..." value={q} onChange={(e) => set('q', e.target.value)} aria-label="Search users" />
              <select value={status} onChange={(e) => set('status', e.target.value)} aria-label="Status"><option value="">Every status</option>{Object.entries(STATUS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
              <select value={goal} onChange={(e) => set('goal', e.target.value)} aria-label="Career goal"><option value="">Every goal</option>{goals.map((g) => <option key={g} value={g}>{g}</option>)}</select>
              <select value={sort} onChange={(e) => set('sort', e.target.value)} aria-label="Sort by">{Object.entries(SORTS).map(([k, [v]]) => <option key={k} value={k}>{v}</option>)}</select>
            </div>
            <Table rows={list} empty="No user matches this search." columns={[
              ['User', (u) => <Who {...u} />],
              ['Status', (u) => STATUS[u.status] || 'Not set'],
              ['City', (u) => u.city || 'Not set'],
              ['Goal', (u) => u.goal || 'Not set'],
              ['Lectures', (u) => u.lectures, true],
              ['Quiz avg', (u) => (u.quizAverage === null ? '-' : `${u.quizAverage}%`), true],
              ['Joined', (u) => date(u.createdAt)],
              ['Last active', (u) => ago(u.lastActive)],
            ]} />
          </Card>
        );
      }}
    </Load>
  );
}

function Fields({ rows }) {
  return <dl className="ad-fields">{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v || <span className="muted">Not given</span>}</dd></div>)}</dl>;
}

function Notes({ notes }) {
  const [show, setShow] = useState(false);
  if (!notes.length) return <Empty>No personal notes.</Empty>;
  if (!show) return <div className="ad-empty"><p>These are private notes the learner wrote for themselves.</p><button className="btn ghost sm" onClick={() => setShow(true)}>Show {plural(notes.length, 'note')}</button></div>;
  return <ul className="ad-list">{notes.map((n, i) => <li key={i}><p className="ad-meta">{n.topic} · {n.lecture} · {dateTime(n.at)}</p><p className="ad-pre">{n.body}</p></li>)}</ul>;
}

function UserDetail({ id }) {
  return (
    <>
      <Link to="/admin/users" className="ad-back"><Back size={15} /> All users</Link>
      <Load url={`/api/admin/users/${encodeURIComponent(id)}`}>
        {({ user: u, progress, bookmarks, notes, quizzes, projects, feedback }) => (
          <>
            <Card className="ad-person">
              <span className="pf-av">{(u.name || u.email)[0].toUpperCase()}</span>
              <div><h2>{u.name || 'No name yet'}</h2><a href={`mailto:${u.email}`}>{u.email}</a></div>
              <ul>{[['Lectures', u.lectures], ['Quizzes', u.quizzes], ['Project steps', u.projectSteps], ['Bookmarks', u.bookmarks]].map(([k, v]) => <li key={k}><b>{v}</b><small>{k}</small></li>)}</ul>
            </Card>
            <div className="ad-two">
              <Card title="Profile">
                <Fields rows={[
                  ['Status', STATUS[u.status]], ['City', u.city], ['Career goal', u.goal], ['Phone', u.phone],
                  ['LinkedIn', u.linkedin && <a href={u.linkedin} target="_blank" rel="noreferrer">{u.linkedin.replace('https://www.', '')}</a>],
                  ...Object.entries(DETAILS).filter(([k]) => u.details[k]).map(([k, label]) => [label, u.details[k]]),
                ]} />
              </Card>
              <Card title="Account">
                <Fields rows={[
                  ['User id', u.id], ['Joined', dateTime(u.createdAt)], ['Last sign-in', dateTime(u.lastLogin)], ['Last active', dateTime(u.lastActive)],
                  ['Sign-up finished', u.onboarded ? 'Yes' : 'No'], ['Last lecture opened', u.lastLecture && `${u.lastLecture.lecture} (${u.lastLecture.topic})`],
                  ['Skipped topics', u.skipped.join(', ') || 'None'], ['Quiz average', u.quizAverage === null ? 'No quizzes yet' : `${u.quizAverage}%`],
                ]} />
              </Card>
            </div>
            <Card title="Completed lectures" note={plural(u.lectures, 'lecture')}>
              {progress.length ? progress.map((t) => (
                <details key={t.title} className="ad-fold">
                  <summary><Chev size={14} /> <b>{t.title}</b><span>{plural(t.lectures.length, 'lecture')}</span></summary>
                  <ul>{t.lectures.map((l, i) => <li key={i}><span>{l.title}</span><small>{date(l.at)}</small></li>)}</ul>
                </details>
              )) : <Empty>No lecture completed yet.</Empty>}
            </Card>
            <div className="ad-two">
              <Card title="Quiz attempts">
                <Table rows={quizzes} limit={10} empty="No quizzes yet." columns={[
                  ['Topic', (q) => <span>{q.topic}{q.weak.length > 0 && <small className="ad-sub">Revise: {q.weak.join(', ')}</small>}</span>],
                  ['Score', (q) => `${q.score}/${q.total}`, true], ['When', (q) => date(q.at)],
                ]} />
              </Card>
              <Card title="Projects">
                {projects.length ? projects.map((p) => (
                  <details key={p.title} className="ad-fold">
                    <summary><Chev size={14} /> <b>{p.title}</b><span>{p.steps.length}/{p.total} steps</span></summary>
                    <ul>{p.steps.map((s) => <li key={s.step}><span>{s.title}</span><small>{date(s.at)}</small></li>)}</ul>
                  </details>
                )) : <Empty>No project started yet.</Empty>}
              </Card>
            </div>
            <div className="ad-two">
              <Card title="Bookmarks">
                <Table rows={bookmarks} limit={10} empty="Nothing bookmarked." columns={[['Lecture', (b) => b.lecture], ['Topic', (b) => b.topic], ['Saved', (b) => date(b.at)]]} />
              </Card>
              <Card title="Feedback">
                {feedback.length ? <ul className="ad-list">{feedback.map((f) => <li key={f.id}><p className="ad-meta"><span className="badge on">{f.kind}</span> {dateTime(f.at)}</p><p className="ad-pre">{f.message}</p></li>)}</ul> : <Empty>No feedback sent.</Empty>}
              </Card>
            </div>
            <Card title="Personal notes"><Notes key={u.id} notes={notes} /></Card>
          </>
        )}
      </Load>
    </>
  );
}

function Feedback() {
  const [kind, setKind] = useState('');
  return (
    <Load url="/api/admin/feedback">
      {({ feedback }) => {
        const kinds = [...new Set(feedback.map((f) => f.kind))];
        const list = feedback.filter((f) => !kind || f.kind === kind);
        return (
          <Card title={plural(list.length, 'message')} action={<button className="btn ghost sm" disabled={!list.length} onClick={() => downloadCsv('jobreadyu-feedback.csv', ['Type', 'Message', 'Name', 'Email', 'Date'], list.map((f) => [f.kind, f.message, f.name, f.email, dateTime(f.at)]))}>Download CSV</button>}>
            {kinds.length > 0 && (
              <div className="ad-chips">
                {['', ...kinds].map((k) => <button key={k} className={kind === k ? 'on' : ''} onClick={() => setKind(k)}>{k || 'All'} <i>{k ? feedback.filter((f) => f.kind === k).length : feedback.length}</i></button>)}
              </div>
            )}
            {list.length ? (
              <ul className="ad-list">
                {list.map((f) => (
                  <li key={f.id}>
                    <p className="ad-meta"><span className="badge on">{f.kind}</span> {dateTime(f.at)}</p>
                    <p className="ad-pre">{f.message}</p>
                    <Who id={f.userId} name={f.name} email={f.email} />
                  </li>
                ))}
              </ul>
            ) : <Empty>No feedback yet.</Empty>}
          </Card>
        );
      }}
    </Load>
  );
}

const KINDS = { signup: 'Joined', lecture: 'Lecture', quiz: 'Quiz', step: 'Project', feedback: 'Feedback' };

function Activity() {
  return (
    <Load url="/api/admin/activity">
      {({ activity }) => (
        <Card title="Latest activity" note="The last 150 things learners did">
          <Table rows={activity} limit={50} empty="Nothing has happened yet." columns={[
            ['User', (a) => <Who id={a.userId} name={a.name} email={a.email} />],
            ['Type', (a) => <span className="badge">{KINDS[a.type]}</span>],
            ['What happened', (a) => a.text, false, true],
            ['When', (a) => <span title={dateTime(a.at)}>{ago(a.at)}</span>],
          ]} />
        </Card>
      )}
    </Load>
  );
}

function Database() {
  return (
    <Load url="/api/admin/database">
      {(d) => (
        <>
          <Card title="Tables" note="Everything the app stores">
            <Table rows={d.tables.map((t) => ({ ...t, key: t.table }))} columns={[['Table', (t) => <code>{t.table}</code>], ['What it holds', (t) => TABLES[t.table]], ['Rows', (t) => t.rows.toLocaleString('en-IN'), true]]} />
          </Card>
          <Card title="Sign-ins not completed" note="Someone asked for a code and has not used it. The codes themselves are never shown.">
            <Table rows={d.pending.map((p) => ({ ...p, key: p.email }))} limit={20} empty="No code is waiting." columns={[
              ['Email', (p) => (p.userId ? <Link to={`/admin/users/${p.userId}`}>{p.email}</Link> : p.email)],
              ['Account', (p) => (p.userId ? 'Existing' : 'New')],
              ['Asked', (p) => dateTime(p.lastSent)],
              ['Wrong tries', (p) => p.attempts, true],
              ['Code', (p) => (p.expired ? 'Expired' : 'Still valid')],
            ]} />
          </Card>
          <div className="ad-two">
            <Card title="Daily thoughts"><Table rows={d.thoughts.map((t) => ({ ...t, key: t.day }))} limit={10} columns={[['Day', (t) => t.day, true], ['Thought', (t) => t.body, false, true]]} /></Card>
            <Card title="Daily tips"><Table rows={d.tips.map((t) => ({ ...t, key: t.day }))} limit={10} columns={[['Day', (t) => t.day, true], ['Tip', (t) => <span><b>{t.title}</b><small className="ad-sub">{t.body}</small></span>, false, true]]} /></Card>
          </div>
        </>
      )}
    </Load>
  );
}

export default function Admin() {
  const { user } = useStore();
  const { tab = '', id } = useParams();
  const [round, setRound] = useState(0);
  useEffect(() => { window.scrollTo(0, 0); }, [tab, id]);
  if (!user.isAdmin) return <Navigate to="/app" replace />;
  const known = TABS.some(([t]) => t === tab);
  if (!known) return <Navigate to="/admin" replace />;
  const View = { '': Overview, users: Users, feedback: Feedback, activity: Activity, database: Database }[tab];
  return (
    <div className="admin">
      <div className="bg-glow dim" aria-hidden />
      <header className="ad-top">
        <Link to="/app" className="ad-back"><Back size={15} /> <span>App</span></Link>
        <h1>Admin <span>dashboard</span></h1>
        <button className="btn ghost sm" onClick={() => setRound((n) => n + 1)}>Refresh</button>
        <ThemeToggle />
      </header>
      <nav className="ad-tabs" aria-label="Admin sections">
        {TABS.map(([t, label]) => <NavLink key={t} to={t ? `/admin/${t}` : '/admin'} end={!t} className={({ isActive }) => (isActive ? 'on' : '')}>{label}</NavLink>)}
      </nav>
      <main className="ad-main" key={round}>
        {tab === 'users' && id ? <UserDetail id={id} /> : <View />}
      </main>
    </div>
  );
}
