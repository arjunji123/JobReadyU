// Reads the lines of a resume the way a recruiting system does: finds the name, contact details, sections,
// dated entries, bullets and skills. It is deliberately forgiving, and it reports what it could not understand.
import { SKILLS, AMBIGUOUS, HEADINGS, CREATIVE_HEADINGS, MONTHS, PLACES, ACTION_VERBS } from './lexicon.js';

const MON = '(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sept?(?:ember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)';
const ONE = `(?:${MON}\\.?,?\\s*'?(\\d{2,4})|(\\d{1,2})\\s*[/.-]\\s*(\\d{4})|((?:19|20)\\d{2}))`;
const NOW = '(present|current|currently|now|ongoing|till date|to date|today)';
export const RANGE = new RegExp(`${ONE}\\s*(?:-|–|—|to|until|till)\\s*(?:${ONE}|${NOW})`, 'i');
const SINGLE = new RegExp(ONE, 'i');

const MONTH_NUM = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };
const mnum = (m) => MONTH_NUM[m.toLowerCase().slice(0, 3)];
const year = (y) => { const n = +y; return n < 100 ? (n > 50 ? 1900 + n : 2000 + n) : n; };

// -> { y, m|null } from the capture groups of ONE starting at offset i.
function takeDate(g, i) {
  if (g[i]) return { y: year(g[i + 1]), m: mnum(g[i]) ?? null };
  if (g[i + 2]) return { y: +g[i + 3], m: Math.min(11, Math.max(0, +g[i + 2] - 1)) };
  if (g[i + 4]) return { y: +g[i + 4], m: null };
  return null;
}

export function parseRange(text) {
  const m = RANGE.exec(text);
  if (!m) return null;
  const start = takeDate(m, 1);
  const end = m[6] || m[8] || m[10] ? takeDate(m, 6) : null;
  const current = !!m[11];
  return { start, end, current, raw: m[0], text: m[0], hasMonth: start?.m != null && (current || end?.m != null) };
}

export const hasDate = (t) => SINGLE.test(t);
export const monthsOf = (d, now) => (d ? d.y * 12 + (d.m ?? 0) : now.getFullYear() * 12 + now.getMonth());

export const norm = (s) => s.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9+#.\s/]/g, ' ').replace(/\s+/g, ' ').trim();

const HEADING_LOOKUP = new Map();
for (const [id, list] of Object.entries(HEADINGS)) for (const h of list) HEADING_LOOKUP.set(h, id);
const FUZZY = [[/skill|expertise|proficien|competenc|tech(nolog)?(y|ies)\b/, 'skills'], [/experience|employment|work history|career history/, 'experience'], [/education|academic|qualification/, 'education'], [/project/, 'projects'], [/certif|course|training/, 'certifications'], [/achiev|award|honou?r|extracurricular|responsibilit/, 'achievements']];

// -> { id, standard, text } or null. Only short lines can be headings.
export function headingOf(line) {
  const raw = line.trim();
  if (raw.length > 42 || /[.@]|https?:/.test(raw) || RANGE.test(raw)) return null;
  const words = raw.split(/\s+/);
  if (words.length > 5) return null;
  const t = norm(raw.replace(/[:\-–—|]+$/g, ''));
  if (HEADING_LOOKUP.has(t)) return { id: HEADING_LOOKUP.get(t), standard: true, text: raw };
  for (const [re, label] of CREATIVE_HEADINGS) if (re.test(t)) return { id: label.toLowerCase(), standard: false, text: raw, suggest: label };
  const upper = raw === raw.toUpperCase() && /[A-Z]/.test(raw);
  const title = words.every((w) => /^[A-Z&]/.test(w) || /^(and|of|the|in|for)$/i.test(w));
  if ((upper || title) && words.length <= 4) for (const [re, id] of FUZZY) if (re.test(t)) return { id, standard: false, text: raw, suggest: SECTION_NAME[id] };
  return null;
}

export const SECTION_NAME = { summary: 'Summary', experience: 'Experience', education: 'Education', skills: 'Skills', projects: 'Projects', certifications: 'Certifications', achievements: 'Achievements', openSource: 'Open source', extras: 'Extras' };

const BULLET = /^\s*([•●▪■◦○◆▶►➤➢✓✔*·]|[-–—](?=\s)|\d{1,2}[.)](?=\s)|[a-z][.)](?=\s))\s*/;
export const stripBullet = (t) => t.replace(BULLET, '').trim();
export const startsBullet = (t) => BULLET.test(t);

const EMAIL = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i;
const PHONE = /(?:\+?\d{1,3}[\s-]?)?(?:\(?\d{3,5}\)?[\s-]?)?\d{3,5}[\s-]?\d{4,5}/;
const PHONE_STRICT = /(?:\+\s?\d{1,3}[\s-]?)?(?:[6-9]\d{4}[\s-]?\d{5}|\(?\d{3}\)?[\s.-]\d{3}[\s.-]\d{4}|\d{10})/;

export function contactOf(lines, links) {
  const head = lines.slice(0, 14).map((l) => l.text).join('\n');
  const all = lines.map((l) => l.text).join('\n') + '\n' + links.join('\n');
  const email = (all.match(EMAIL) || [])[0] || null;
  const phone = ((head.match(PHONE_STRICT) || all.match(PHONE_STRICT) || [])[0] || '').trim() || null;
  const linkedin = (all.match(/(?:https?:\/\/)?(?:[\w-]+\.)?linkedin\.com\/(?:in|pub)\/[\w%.-]+/i) || [])[0] || null;
  const github = (all.match(/(?:https?:\/\/)?(?:www\.)?github\.com\/[\w.-]+/i) || [])[0] || null;
  const other = [...new Set((all.match(/(?:https?:\/\/)?(?:www\.)?[\w-]+\.(?:com|io|dev|app|in|me|tech|co|net|xyz)(?:\/[\w./%-]*)?/gi) || []).filter((u) => !/linkedin|github|gmail|yahoo|outlook|hotmail|@/i.test(u) && !EMAIL.test(u) && /^https?:|^www\.|\//i.test(u)))].slice(0, 4);
  const lower = head.toLowerCase();
  const place = PLACES.find((p) => new RegExp(`\\b${p}\\b`).test(lower)) || null;
  let name = null;
  for (const l of lines.slice(0, 5)) {
    const t = l.text.split(/\s{3,}/)[0].trim();
    if (/^(resume|curriculum vitae|cv|r[ée]sum[ée])\b/i.test(t)) continue;
    if (EMAIL.test(t) || /\d{5}/.test(t) || /https?:|www\./.test(t)) continue;
    const w = t.split(/\s+/);
    if (w.length >= 1 && w.length <= 4 && /^[A-Za-z][A-Za-z.' -]+$/.test(t) && !headingOf(t)) { name = t; break; }
  }
  const titled = lines.slice(0, 3).some((l) => /^(resume|curriculum vitae|cv)\b/i.test(l.text.trim()));
  return { name, email, phone, linkedin, github, other, place, titled, linkedinLinked: links.some((u) => /linkedin\.com/i.test(u)), githubLinked: links.some((u) => /github\.com/i.test(u)) };
}

// Join the pieces of one sentence that the PDF broke across lines.
export function logicalLines(lines) {
  const rights = lines.map((l) => l.right).filter(Boolean).sort((a, b) => a - b);
  const maxRight = rights.length ? rights[Math.floor(rights.length * 0.9)] : 0;
  const out = [];
  for (const l of lines) {
    const t = l.text.trim();
    const prev = out[out.length - 1];
    const first = t.split(/\s+/)[0].replace(/[^A-Za-z]/g, '');
    const newSentence = /^[A-Z]/.test(t) && (ACTION_VERBS.has(first.toLowerCase()) || /^(Responsible|Worked|Helped|Assisted|Involved|Participated|Tasked|Handled)$/.test(first));
    const prevEndsInDate = prev && /(?:(?:19|20)\d{2}|present|current|now|ongoing)\s*$/i.test(prev.text) && RANGE.test(prev.text);
    const isStart = startsBullet(t) || !!headingOf(t) || RANGE.test(t) || newSentence || prevEndsInDate;
    const prevFull = prev && prev.right && maxRight && prev.right >= maxRight * 0.9 && prev.width !== undefined;
    const lower = /^[a-z(%0-9]/.test(t) && !startsBullet(t);
    const prevOpen = prev && !/[.!?:;]$/.test(prev.text) && prev.text.split(/\s+/).length >= 6 && !headingOf(prev.text);
    if (prev && !isStart && prev.page === l.page && ((prevFull && prevOpen && Math.abs((prev.x2 ?? prev.x) - l.x) < 30) || (lower && prevOpen && !prev.sep))) {
      prev.text += ' ' + t; prev.right = l.right; continue;
    }
    out.push({ text: t, page: l.page, x: l.x, x2: l.x, right: l.right, width: l.width });
  }
  return out;
}

// --- skills -------------------------------------------------------------------------------------------------
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const RE_CACHE = new Map();
function aliasRe(a) {
  if (!RE_CACHE.has(a)) RE_CACHE.set(a, new RegExp(`(?<![\\w+#.])${esc(a)}(?![\\w+#]|\\.(?=\\w))`, 'i'));
  return RE_CACHE.get(a);
}

// Skills named in a piece of text. A name that is also an everyday word must be written in its proper form.
export function skillsIn(text) {
  const found = [];
  for (const s of SKILLS) {
    for (const a of s.aliases) {
      const m = aliasRe(a).exec(text);
      if (!m) continue;
      if (AMBIGUOUS.has(s.name) && a === s.name.toLowerCase() && m[0] !== s.name && !(s.name === 'Go' && /\bgolang\b/i.test(text))) continue;
      if (a.length <= 2 && m[0] !== m[0].toUpperCase() && !['js', 'ts', 'ml', 'os'].includes(a)) continue;
      if (a === 'shell' && !/\b(bash|linux|unix|script)/i.test(text)) continue;
      if (a === 'auth' && !/\b(auth|authentication|authorization)\b/i.test(text)) continue;
      found.push(s); break;
    }
  }
  return found;
}

// --- structure ----------------------------------------------------------------------------------------------
export function parseResume(file, now = new Date()) {
  const lines = logicalLines(file.lines);
  const contact = contactOf(file.lines, file.links);
  const sections = [];
  let cur = { id: 'header', heading: null, standard: true, lines: [] };
  sections.push(cur);
  for (const l of lines) {
    const h = headingOf(l.text);
    if (h && !(cur.id === 'header' && cur.lines.length === 0 && false)) {
      cur = { id: h.id, heading: h.text, standard: h.standard, suggest: h.suggest, lines: [] };
      sections.push(cur);
    } else cur.lines.push(l);
  }
  const get = (id) => sections.filter((s) => s.id === id);

  // dated entries: a line with a date range starts an entry; the line above it is part of the title when short.
  const entriesOf = (secs) => {
    const entries = [];
    for (const s of secs) {
      let e = null;
      s.lines.forEach((l, i) => {
        const r = parseRange(l.text);
        const bullet = startsBullet(l.text);
        if (r && !bullet && l.text.split(/\s+/).length <= 22) {
          const above = s.lines[i - 1];
          const titleAbove = above && !startsBullet(above.text) && !parseRange(above.text) && above.text.split(/\s+/).length <= 12 && (!e || e.after > 0);
          e = { header: [titleAbove ? above.text : null, l.text].filter(Boolean).join(' | '), titleLine: l.text.replace(r.text, '').replace(/[|,–—-]\s*$/, '').trim() || above?.text || '', range: r, bullets: [], extra: [], after: 0 };
          if (titleAbove && entries.length && entries[entries.length - 1].bullets.length && entries[entries.length - 1].bullets.at(-1).text === above.text) entries[entries.length - 1].bullets.pop();
          entries.push(e);
        } else if (e) {
          e.after++;
          if (bullet) e.bullets.push({ text: stripBullet(l.text), marked: true });
          else e.extra.push(l.text);
        } else if (!entries.length) {
          (entries.pre ||= []).push(l.text);
        }
      });
    }
    return entries;
  };

  // A line that is not a heading, a date line or a short title is treated as a bullet when it reads like a sentence.
  const lift = (entries) => {
    for (const e of entries) {
      const keep = [];
      for (const t of e.extra) {
        const words = t.split(/\s+/).length;
        const verb = ACTION_VERBS.has(t.split(/\s+/)[0].toLowerCase().replace(/[^a-z]/g, ''));
        if (words >= 6 || (verb && words >= 3)) e.bullets.push({ text: t, marked: false });
        else keep.push(t);
      }
      e.extra = keep;
    }
    return entries;
  };

  const experience = lift(entriesOf(get('experience')));
  const projectsSecs = get('projects');
  let projects = lift(entriesOf(projectsSecs));
  // projects often have no dates; then every non-bullet short line starts a project
  if (projectsSecs.length && !projects.length) {
    const ps = [];
    for (const s of projectsSecs) {
      let p = null;
      for (const l of s.lines) {
        const t = l.text, words = t.split(/\s+/).length;
        if (!startsBullet(t) && words <= 14 && (!p || p.bullets.length)) { p = { header: t, titleLine: t, range: null, bullets: [], extra: [] }; ps.push(p); }
        else if (p) p.bullets.push({ text: stripBullet(t), marked: startsBullet(t) });
      }
    }
    projects = ps;
  }
  const education = get('education').flatMap((s) => {
    const rows = [];
    for (const l of s.lines) { const r = parseRange(l.text) || (hasDate(l.text) ? { text: SINGLE.exec(l.text)?.[0], raw: '', start: null } : null); rows.push({ text: l.text, range: r }); }
    return rows;
  });
  const skillsText = get('skills').flatMap((s) => s.lines.map((l) => l.text)).join('\n');
  const fullText = lines.map((l) => l.text).join('\n');
  const bodyText = [...experience, ...projects].flatMap((e) => [e.header, ...e.bullets.map((b) => b.text), ...e.extra]).join('\n');
  const inSkills = new Set(skillsIn(skillsText).map((s) => s.name));
  const inBody = new Set(skillsIn(bodyText).map((s) => s.name));
  const all = new Map(skillsIn(fullText).map((s) => [s.name, s]));
  const skills = [...all.values()].map((s) => ({ name: s.name, category: s.category, listed: inSkills.has(s.name), used: inBody.has(s.name) }));

  // months of work experience, overlaps counted once
  const spans = experience.map((e) => e.range).filter((r) => r?.start).map((r) => [monthsOf(r.start, now), r.current || !r.end ? monthsOf(null, now) : monthsOf(r.end, now)]).filter(([a, b]) => b >= a).sort((a, b) => a[0] - b[0]);
  let months = 0, edge = -Infinity;
  for (const [a, b] of spans) { if (b > edge) { months += b - Math.max(a, edge); edge = b; } }

  return { lines, contact, sections, experience, projects, education, skills, skillsText, fullText, months, get };
}
