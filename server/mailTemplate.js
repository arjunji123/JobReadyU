// Every JobReadyU email (login code, study reminders, weekly recap) is built from the same few pieces so
// they look like one family. Tables, inline styles and solid colours only: mail apps strip everything else.
// The logo is a hosted PNG with its own coloured square behind it, so the name still reads if images are off.
export const APP_URL = (process.env.APP_URL || 'https://jobreadyu.vercel.app').replace(/\/$/, '');

const FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";
const SERIF = "Georgia,'Times New Roman',serif";
const MONO = "'SFMono-Regular',Consolas,'Courier New',monospace";
const C = { ink: '#10231b', mute: '#52655c', faint: '#8a9a92', line: '#e2ebe6', page: '#eef4f1', dark: '#0b2a1e', dark2: '#0f3b2a', green: '#1f9d6a', deep: '#127a50', mint: '#e6f9f0', mintLine: '#bfeed7', amber: '#fff4dc', amberInk: '#6b4a0b', amberLine: '#f6dca0' };

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pick = (list, n) => list[Math.abs(n) % list.length];

const logo = `<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
  <td width="44" valign="middle"><img src="${APP_URL}/icon-192.png" width="40" height="40" alt="" style="display:block;width:40px;height:40px;border-radius:11px;background-color:#3ecf8e"></td>
  <td valign="middle" style="padding-left:12px;font:800 23px/1 ${FONT};letter-spacing:-.6px;color:#ffffff">JobReadyU</td>
</tr></table>`;

function shell({ title, preheader, tag, heading, line, body, footer }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>${esc(title)}</title>
</head>
<body style="margin:0;padding:0;background-color:${C.page}">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;font-size:1px;color:${C.page}">${esc(preheader)}&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${C.page}" style="background-color:${C.page}">
<tr><td align="center" style="padding:26px 12px 34px">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:540px">

    <tr><td bgcolor="${C.dark}" style="background-color:${C.dark};background-image:linear-gradient(135deg,${C.dark} 0%,${C.dark2} 100%);border-radius:24px 24px 0 0;padding:26px 30px 34px;font-family:${FONT}">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
        <td>${logo}</td>
        <td align="right" valign="middle"><span style="display:inline-block;padding:5px 12px;border-radius:99px;background-color:#14513a;color:#9ff0c9;font:600 12px/1.2 ${FONT};letter-spacing:.2px">${esc(tag)}</span></td>
      </tr></table>
      <div style="font:800 31px/1.18 ${FONT};letter-spacing:-.9px;color:#ffffff;margin-top:30px">${heading}</div>
      <div style="font:400 16px/1.6 ${FONT};color:#a9e6c9;margin-top:12px">${line}</div>
    </td></tr>

    <tr><td bgcolor="#ffffff" style="background-color:#ffffff;padding:30px 30px 8px;font-family:${FONT}">${body}</td></tr>

    <tr><td bgcolor="#f7faf8" style="background-color:#f7faf8;border-top:1px solid ${C.line};border-radius:0 0 24px 24px;padding:22px 30px 26px;font-family:${FONT};font-size:12.5px;line-height:1.7;color:#6c7d75;text-align:center">${footer}</td></tr>

  </table>
</td></tr>
</table>
</body>
</html>`;
}

const button = (href, label) => `<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin:6px auto 0"><tr>
  <td bgcolor="${C.deep}" style="background-color:${C.deep};border-radius:14px"><a href="${esc(href)}" style="display:inline-block;padding:16px 34px;font:700 16px/1 ${FONT};color:#ffffff;text-decoration:none;letter-spacing:-.1px">${esc(label)}</a></td>
</tr></table>`;

const rule = `<div style="border-top:1px solid ${C.line};margin:26px 0 24px;font-size:0;line-height:0">&nbsp;</div>`;

// ---------- pieces used by the reminder emails ----------

function weekStrip(week) {
  const cell = (d) => {
    const base = 'width:40px;height:40px;line-height:40px;border-radius:12px;text-align:center;margin:0 auto;font-family:' + FONT;
    const box = {
      done: `${base};background-color:${C.green};color:#ffffff;font-size:18px;font-weight:800`,
      today: `${base};background-color:${C.mint};border:2px solid ${C.green};line-height:36px;width:36px;height:36px;color:${C.green};font-size:20px;font-weight:800`,
      rest: `${base};background-color:#fff1d6;font-size:18px`,
      missed: `${base};background-color:#eef2f0;color:#b8c5be;font-size:16px`,
      future: `${base};background-color:#ffffff;border:1px dashed #d3dfd9;line-height:38px;width:38px;height:38px;color:#c4d0ca;font-size:14px`,
    }[d.state];
    const mark = { done: '&#10003;', today: '&bull;', rest: '&#9749;', missed: '&ndash;', future: '' }[d.state];
    const label = d.state === 'today' ? `<span style="color:${C.green};font-weight:800">TODAY</span>` : d.letter;
    return `<td align="center" width="14%" style="padding:0 2px"><div style="font:700 10.5px/1 ${FONT};letter-spacing:.6px;color:${C.faint};margin-bottom:7px">${label}</div><div style="${box}">${mark}</div></td>`;
  };
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>${week.map(cell).join('')}</tr></table>`;
}

function goalBar(count, goal) {
  const pct = Math.max(0, Math.min(100, Math.round((count / goal) * 100)));
  const fill = pct ? `<td width="${pct}%" height="10" bgcolor="${C.green}" style="background-color:${C.green};border-radius:6px;font-size:0;line-height:0">&nbsp;</td>` : '';
  const rest = pct < 100 ? `<td height="10" style="font-size:0;line-height:0">&nbsp;</td>` : '';
  return `<div style="font:500 14px/1.4 ${FONT};color:${C.mute};margin-bottom:9px"><b style="color:${C.ink}">${count} of ${goal}</b> study days this week</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#e4ece8" style="background-color:#e4ece8;border-radius:6px"><tr>${fill}${rest}</tr></table>`;
}

function streakCard(h) {
  const hot = h.streak > 0;
  const sub = hot
    ? `Best ever: <b style="color:${C.ink}">${h.best}</b> &middot; ${h.totalDays} study ${h.totalDays === 1 ? 'day' : 'days'} so far`
    : h.totalDays ? `Best ever: <b style="color:${C.ink}">${h.best}</b> &middot; a fresh start is one lecture away` : 'Finish one lecture and Day 1 is yours';
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${hot ? C.amber : C.mint}" style="background-color:${hot ? C.amber : C.mint};border:1px solid ${hot ? C.amberLine : C.mintLine};border-radius:18px"><tr>
  <td width="86" align="center" valign="middle" style="padding:18px 0 18px 18px"><div style="font-size:40px;line-height:1">${hot ? '&#128293;' : '&#127793;'}</div></td>
  <td valign="middle" style="padding:16px 18px 16px 8px;font-family:${FONT}">
    <div style="font:800 40px/1 ${FONT};letter-spacing:-1.5px;color:${hot ? '#8a4b00' : '#0b5c3b'}">${h.streak}<span style="font:700 15px/1 ${FONT};letter-spacing:0;color:${C.mute}"> day streak</span></div>
    <div style="font:400 13.5px/1.5 ${FONT};color:${C.mute};margin-top:7px">${sub}</div>
  </td></tr></table>`;
}

const nextCard = (n) => !n ? '' : `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 22px"><tr>
  <td bgcolor="#f4faf7" style="background-color:#f4faf7;border-left:4px solid ${C.green};border-radius:6px 14px 14px 6px;padding:15px 18px;font-family:${FONT}">
    <div style="font:700 11px/1 ${FONT};letter-spacing:.8px;color:${C.deep};text-transform:uppercase">${n.resume ? 'Pick up where you left off' : 'Your next lecture'}</div>
    <div style="font:700 17px/1.35 ${FONT};color:${C.ink};margin-top:8px">${esc(n.title)}</div>
    <div style="font:400 13.5px/1.5 ${FONT};color:${C.mute};margin-top:3px">${esc(n.topic)} &middot; ${esc(n.minutes)} min read</div>
  </td></tr></table>`;

const tipCard = (t) => !t ? '' : `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:26px 0 4px"><tr>
  <td bgcolor="${C.amber}" style="background-color:${C.amber};border-radius:16px;padding:18px 20px">
    <div style="font:700 11px/1 ${FONT};letter-spacing:.8px;color:#a1700f;text-transform:uppercase">Tip for today</div>
    <div style="font:700 17px/1.35 ${FONT};color:${C.amberInk};margin-top:9px">${esc(t.title)}</div>
    <div style="font:italic 400 15.5px/1.6 ${SERIF};color:${C.amberInk};margin-top:5px">${esc(t.body)}</div>
  </td></tr></table>`;

const footnote = `<div style="font:400 12.5px/1.6 ${FONT};color:${C.faint};text-align:center;margin:22px 0 22px">A finished lecture, quiz, project step or interview question counts as a study day.<br>Every week you also get one Rest day pass, so one missed day will not break your streak. &#9749;</div>`;

// ---------- wording ----------

const first = (name) => esc(String(name || '').trim().split(/\s+/)[0] || 'there');

function words(kind, h, name, seed) {
  const n = h.streak, c = h.weekCount, g = h.goal;
  const days = (k) => `${k} ${k === 1 ? 'day' : 'days'}`;
  switch (kind) {
    case 'streak': {
      const spent = h.daysSince >= 2;
      return pick([
        { subject: `${n} days strong, ${name}. Keep it going tonight? 🔥`, heading: `Day ${n + 1} is one lecture away.`, line: spent ? 'Your Rest day pass is already used this week, so tonight really counts. One short lecture is enough.' : `You have shown up ${n} days in a row. Ten focused minutes tonight keeps the chain unbroken.` },
        { subject: `Your ${n}-day streak is waiting for you 🔥`, heading: `Your streak is still alive, ${name}.`, line: spent ? 'You used this week\'s Rest day pass yesterday. Open one lecture today and the streak stays safe.' : 'Do not let it go cold. Even a single quiz counts as a study day.' },
        { subject: `Quick one before bed, ${name}?`, heading: `Protect your ${n}-day streak.`, line: 'Small and steady beats big and rare. Open one lecture and finish it. That is all.' },
      ], seed);
    }
    case 'nudge':
      return pick([
        { subject: `10 minutes today, ${name}?`, heading: 'Make it two days in a row.', line: 'You studied yesterday. Today is where a habit actually starts.' },
        { subject: `One lecture before dinner, ${name}? 🍛`, heading: 'Momentum is a small thing.', line: 'You showed up yesterday. Show up again today and it begins to feel normal.' },
      ], seed);
    case 'comeback': {
      const away = `It has been ${days(h.daysSince)}.`;
      return pick([
        { subject: `We saved your spot, ${name}`, heading: 'No guilt. Your place is saved.', line: `${away} Your roadmap, notes and progress are exactly where you left them. Start with one short lecture.` },
        { subject: `Your roadmap missed you 👋`, heading: 'Ready for a fresh Day 1?', line: `${away} Everyone takes breaks. What matters is the next lecture, and it is only a few minutes.` },
      ], seed);
    }
    case 'first':
      return pick([
        { subject: `${name}, your first lecture takes 10 minutes`, heading: 'Let us start your streak.', line: 'Pick any lecture and finish it. That is Day 1. Streaks, weekly goals and Rest day passes all begin there.' },
        { subject: `Day 1 is waiting for you, ${name} 🌱`, heading: 'Your streak has not started yet.', line: 'It takes one lecture, one quiz or one project step. Ten minutes, no pressure.' },
      ], seed);
    case 'weekly': {
      const met = h.goalMet;
      return {
        subject: met ? `Goal smashed: ${days(c)} this week 🎉` : c ? `Your week on JobReadyU: ${days(c)} 📈` : `A fresh week starts tomorrow, ${name} 🌱`,
        heading: met ? 'You hit your weekly goal.' : c ? `A solid week, ${name}.` : 'A quiet week. That is okay.',
        line: met ? `${c} of ${g} study days. This is exactly how job-ready people are made.` : c ? `${c} of your ${g} study days. A little more next week and the goal is yours.` : 'Nothing studied this week, and nothing lost. Pick one lecture tomorrow and the week is yours.',
      };
    }
  }
}

const CTA = { streak: 'Keep my streak alive', nudge: 'Study for 10 minutes', comeback: 'Pick up where I left off', first: 'Start my first lecture', weekly: 'Plan my next week' };
const TAG = { streak: 'Streak check', nudge: 'Daily nudge', comeback: 'We saved your spot', first: 'Day 1', weekly: 'Weekly recap' };

/**
 * kind: streak | nudge | comeback | first | weekly
 * ctx:  { name, h (summary from streak.js), next ({title, topic, minutes, resume, url}), tip ({title, body}), unsubUrl, seed }
 */
export function reminderEmail(kind, { name, h, next, tip, unsubUrl, seed = 0 }) {
  const w = words(kind, h, first(name), seed);
  const subject = words(kind, h, String(name || '').trim().split(/\s+/)[0] || 'there', seed).subject; // plain text, no HTML escaping
  const link = next?.url || `${APP_URL}/app`;
  const showStreak = kind !== 'first';

  const body = `
    ${showStreak ? streakCard(h) : ''}
    <div style="margin:${showStreak ? 26 : 0}px 0 24px">${weekStrip(h.week)}</div>
    <div style="margin-bottom:26px">${goalBar(h.weekCount, h.goal)}</div>
    ${kind === 'weekly' ? '' : nextCard(next)}
    ${button(kind === 'weekly' ? `${APP_URL}/app` : link, CTA[kind])}
    ${tipCard(tip)}
    ${rule}
    <div style="font:400 15px/1.7 ${FONT};color:${C.mute}">Cheering for you,<br><b style="color:${C.ink}">Team JobReadyU</b></div>
    ${footnote}`;

  const footer = `You are getting this because study reminders are on for your account.<br>
    <a href="${esc(APP_URL)}/app/profile#reminders" style="color:${C.deep};text-decoration:underline">Change goal or timing</a> &nbsp;&middot;&nbsp;
    <a href="${esc(unsubUrl)}" style="color:${C.deep};text-decoration:underline">Unsubscribe</a><br>
    <span style="color:#9aa9a1">JobReadyU &middot; learn it, build it, get hired</span>`;

  const plain = [
    w.heading, w.line, '',
    showStreak ? `Streak: ${h.streak} days (best ${h.best}).` : '',
    `This week: ${h.weekCount} of ${h.goal} study days.`,
    next && kind !== 'weekly' ? `${next.resume ? 'Pick up' : 'Next lecture'}: ${next.title} (${next.topic}, ${next.minutes} min)` : '',
    '', `${CTA[kind]}: ${kind === 'weekly' ? `${APP_URL}/app` : link}`,
    tip ? `\nTip for today: ${tip.title}. ${tip.body}` : '',
    '\nA finished lecture, quiz, project step or interview question counts as a study day. You also get one Rest day pass every week.',
    `\nUnsubscribe: ${unsubUrl}`,
  ].filter((x) => x !== '').join('\n');

  return {
    subject,
    html: shell({ title: subject, preheader: w.line, tag: TAG[kind], heading: w.heading, line: w.line, body, footer }),
    text: plain,
  };
}

// ---------- login code ----------

const NOTES = [
  ['You are closer than you think.', 'The hardest part of learning is showing up, and you just did.'],
  ['One code away from your next step.', 'Skills are built in small sittings like this one.'],
  ['Your future self is cheering.', 'A little progress today saves a lot of worry later.'],
  ['Good to see you again, builder.', 'Open one lecture. Momentum will handle the second.'],
  ['The job you want is made of days like this.', 'Learn one thing properly and let it stack up.'],
];

const INSIDE = [
  ['Learn from zero', 'Computer basics first, then one clear step at a time.'],
  ['See it, not just read it', 'Diagrams, tables and code explained line by line.'],
  ['Build a streak', 'Study a little every day, with weekly goals and a Rest day pass.'],
  ['Know how far is enough', 'A roadmap for the role you want, with a clear finish line.'],
];

export function otpEmail(code, pickAt = Math.floor(Math.random() * NOTES.length)) {
  const [heading, line] = NOTES[pickAt % NOTES.length];

  const inside = INSIDE.map(([title, text], i) => `<tr>
    <td width="40" valign="top" style="padding:0 0 18px"><div style="width:28px;height:28px;border-radius:9px;background-color:${C.mint};color:#0b5c3b;font:800 13px/28px ${FONT};text-align:center">${i + 1}</div></td>
    <td valign="top" style="padding:2px 0 18px;font-family:${FONT}">
      <div style="font-size:15px;font-weight:700;color:${C.ink};line-height:1.4">${title}</div>
      <div style="font-size:14px;color:${C.mute};line-height:1.55">${text}</div>
    </td></tr>`).join('');

  const body = `
    <div style="font:500 15px/1.4 ${FONT};color:${C.mute};text-align:center">Your login code</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:12px"><tr>
      <td align="center" bgcolor="${C.mint}" style="background-color:${C.mint};border:2px dashed ${C.green};border-radius:18px;padding:22px 8px">
        <div style="font-family:${MONO};font-size:44px;line-height:1.1;font-weight:700;letter-spacing:9px;padding-left:9px;color:#063d27">${code}</div>
      </td></tr></table>
    <div style="font:400 13px/1.5 ${FONT};color:${C.mute};text-align:center;margin-top:13px">Valid for <b style="color:${C.ink}">10 minutes</b>. Never share it with anyone, not even us.</div>
    ${rule}
    <div style="font:800 18px/1.3 ${FONT};color:${C.ink};margin-bottom:18px">What is waiting for you inside</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${inside}</table>
    <div style="margin-top:4px">${button(`${APP_URL}/login`, 'Continue learning')}</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:26px 0 8px"><tr>
      <td bgcolor="${C.amber}" style="background-color:${C.amber};border-radius:16px;padding:16px 20px;font:italic 400 16px/1.6 ${SERIF};color:${C.amberInk}">Try this today: finish just one lecture, then explain it to someone in your own words.</td>
    </tr></table>`;

  const footer = `Missing a topic, language or role? Tell us from the Feedback option inside the app.<br>
    If you did not ask for this code, you can safely ignore this email.<br>
    <span style="color:#9aa9a1">JobReadyU &middot; learn it, build it, get hired</span>`;

  const text = [
    heading, line, '',
    `Your JobReadyU login code is ${code}. It expires in 10 minutes. Never share it with anyone.`, '',
    'What is waiting for you inside:',
    ...INSIDE.map(([t, d]) => `- ${t}: ${d}`), '',
    `Continue learning: ${APP_URL}/login`, '',
    'If you did not ask for this code, you can safely ignore this email.',
  ].join('\n');

  const subject = `${code} is your JobReadyU login code`;
  return { subject, html: shell({ title: 'Your JobReadyU login code', preheader: `Your code is ${code} and it works for 10 minutes. ${heading}`, tag: 'Login code', heading, line, body, footer }), text };
}

// ---------- announcement: the public profile ----------

const tile = (bg, edge, glyph, label) => `<td align="center" width="25%" style="padding:0 4px"><div style="width:58px;height:58px;line-height:58px;margin:0 auto;border-radius:18px;background-color:${bg};border:2px solid ${edge};font-size:28px;text-align:center">${glyph}</div><div style="font:700 11px/1.3 ${FONT};color:${C.mute};margin-top:7px">${label}</div></td>`;

const PERKS = [
  ['Badges you really earn', '12 kinds in bronze, silver, gold and emerald. Streaks, lectures, projects, quizzes and interview practice all count.'],
  ['Your streak and activity, on show', 'A study heatmap, your level and your verified certificates, all on one page.'],
  ['One link for your resume', 'Put it on your resume or LinkedIn. The resume builder adds it in one tap.'],
];

/** ctx: { name, link (their suggested profile link, shown as text), unsubUrl } */
export function profileLaunchEmail({ name, link, unsubUrl }) {
  const hi = String(name || '').trim().split(/\s+/)[0] || 'there';
  const subject = 'New on JobReadyU: your public profile with badges';
  const heading = `${esc(hi)}, your progress now has a home.`;
  const line = 'Badges, your study streak and verified certificates, on one link you can send to anyone.';
  const perks = PERKS.map(([t, d], i) => `<tr>
    <td width="40" valign="top" style="padding:0 0 16px"><div style="width:28px;height:28px;border-radius:9px;background-color:${C.mint};color:#0b5c3b;font:800 13px/28px ${FONT};text-align:center">${i + 1}</div></td>
    <td valign="top" style="padding:2px 0 16px;font-family:${FONT}"><div style="font-size:15px;font-weight:700;color:${C.ink};line-height:1.4">${t}</div><div style="font-size:14px;color:${C.mute};line-height:1.55">${d}</div></td></tr>`).join('');

  const body = `
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#f4faf7" style="background-color:#f4faf7;border:1px solid ${C.mintLine};border-radius:18px"><tr><td style="padding:22px 12px 18px">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
        ${tile('#ffd25a', '#c58a06', '&#128293;', 'Eternal Flame')}${tile('#d3dbe5', '#8996a8', '&#128218;', 'Scholar')}${tile('#e0a46a', '#9a5324', '&#127942;', 'Certified')}${tile('#48e3aa', '#13a06f', '&#128142;', 'Flawless')}
      </tr></table>
      <div style="font:500 13px/1.5 ${FONT};color:${C.mute};text-align:center;margin-top:16px">Your profile is <b style="color:${C.ink}">off until you switch it on</b>.<br>It never shows your email, phone or city.</div>
    </td></tr></table>
    <div style="font:800 18px/1.3 ${FONT};color:${C.ink};margin:28px 0 16px">What you get</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${perks}</table>
    ${link ? `<div style="font:400 14px/1.6 ${FONT};color:${C.mute};text-align:center;margin:2px 0 18px">Grab your link before someone else does:<br><b style="color:${C.deep}">${esc(link)}</b></div>` : ''}
    ${button(`${APP_URL}/app/profile#public`, 'Set up my profile')}
    ${rule}
    <div style="font:400 15px/1.7 ${FONT};color:${C.mute}">Keep learning,<br><b style="color:${C.ink}">Team JobReadyU</b></div>
    <div style="height:18px;font-size:0;line-height:0">&nbsp;</div>`;

  const footer = `You are getting this one-time update because you have a JobReadyU account.<br>
    <a href="${esc(unsubUrl)}" style="color:${C.deep};text-decoration:underline">Unsubscribe</a><br>
    <span style="color:#9aa9a1">JobReadyU &middot; learn it, build it, get hired</span>`;

  const text = [
    `${hi}, your progress now has a home.`, line, '',
    'NEW: a public profile with badges.',
    ...PERKS.map(([t, d]) => `- ${t}: ${d}`), '',
    'It is off until you switch it on, and it never shows your email, phone or city.',
    link ? `Your link could be: ${link}` : '',
    `Set up my profile: ${APP_URL}/app/profile#public`, '',
    `Unsubscribe: ${unsubUrl}`,
  ].filter((x) => x !== '').join('\n');

  return { subject, html: shell({ title: subject, preheader: line, tag: 'New feature', heading, line, body, footer }), text };
}
