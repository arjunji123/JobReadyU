// Scores a resume. Every point has a reason the person can read, and nothing here pretends to be the verdict of a
// specific employer's system: no one outside a company can know that number. We measure what is measurable:
// can a parser read it, is the content strong, does it match the job.
import { SKILLS, ACTION_VERBS, WEAK_STARTS, CLICHES, PERSONAL_DATA, SOFT_SKILLS, ROLE_SKILLS } from './lexicon.js';
import { parseResume, skillsIn, parseRange, monthsOf, norm, SECTION_NAME } from './parse.js';

const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
const round = (n) => Math.round(n * 10) / 10;
const words = (t) => t.split(/\s+/).filter(Boolean);
const pct = (a, b) => (b ? a / b : 0);

// ---- bullets -------------------------------------------------------------------------------------------------
const FIRST_PERSON = /\b(i|my|me|we|our)\b/i;
const PASSIVE = /\b(was|were|been|being|is|are)\s+(\w+ed|built|done|made|given|written|taken)\b/i;
const YEAR = /\b(19|20)\d{2}\b/g;
const METRIC = /(\d[\d,.]*\s?(%|x\b|k\b|m\b|ms\b|s\b|sec|secs|seconds|min|mins|minutes|hrs?|hours|days|weeks|months|users|customers|requests|req|rps|qps|gb|mb|tb|lakh|lakhs|crore|cr\b|\+|students|clients|endpoints|apis|services|tests|repos|records|rows|orders|projects|members|engineers))|[%₹$€£]\s?\d|\d[\d,.]*\s?[%₹$€£]|\b\d{2,}\b/i;

export function rateBullet(text) {
  const t = text.trim();
  const w = words(t);
  const first = (w[0] || '').toLowerCase().replace(/[^a-z]/g, '');
  const lower = t.toLowerCase();
  const weak = WEAK_STARTS.find(([p]) => lower.startsWith(p));
  const action = ACTION_VERBS.has(first);
  const ing = /ing$/.test(first) && first.length > 5 && !action;
  const metric = METRIC.test(t.replace(YEAR, ''));
  const tech = skillsIn(t).length;
  const n = w.length;
  const issues = [];
  let score = 0;
  if (action) score += 30; else if (!weak) score += 10;
  if (!action) issues.push(weak ? { code: 'weak', text: `Starts with "${weak[0]}". ${weak[1]}` } : ing ? { code: 'ing', text: `"${w[0]}" is present tense. Past roles read better in past tense (for example "${w[0].replace(/ing$/, 'ed')}").` } : { code: 'verb', text: 'Start with a strong action verb such as Built, Reduced, Designed or Led.' });
  if (metric) score += 25; else issues.push({ code: 'metric', text: 'Add a number: users, percent faster, time saved, requests, team size or marks. Even an honest estimate beats none.' });
  if (tech) score += 15; else if (n >= 8) score += 4;
  if (n >= 10 && n <= 30) score += 15; else if (n >= 6 && n <= 40) score += 8;
  if (n < 6) issues.push({ code: 'short', text: 'Too short to say anything. Add what you used and what changed.' });
  if (n > 40) issues.push({ code: 'long', text: `${n} words is a paragraph. Split it, or cut it to one or two lines.` });
  const bad = [];
  if (FIRST_PERSON.test(t)) bad.push('Drop "I", "my" and "we". Resumes leave the subject out.');
  if (PASSIVE.test(t)) bad.push('Passive voice hides your part. Say who did it: you.');
  if (!bad.length) score += 15; else { score += 5; issues.push(...bad.map((x) => ({ code: 'voice', text: x }))); }
  if (!tech && n >= 8) issues.push({ code: 'tech', text: 'Name the tools you used (for example React, PostgreSQL, Docker) so the line is searchable.' });
  return { text: t, words: n, score: clamp(Math.round(score), 0, 100), action, weak: !!weak, metric, tech, issues };
}

// ---- spelling of tool names ------------------------------------------------------------------------------------
const BAD_NAMES = [
  [/\bjavascript\b|\bJavascript\b|\bjava script\b|\bJAVASCRIPT\b/g, 'JavaScript', 'JavaScript'], [/\btypescript\b|\bTypescript\b|\btype script\b/g, 'TypeScript', 'TypeScript'],
  [/\bnodejs\b|\bNodeJS\b|\bNodejs\b|\bnode js\b|\bNode JS\b/g, 'Node.js', 'Node.js'], [/\breactjs\b|\bReactJS\b|\bReact JS\b|\breact js\b|\bReact\.js\b/g, 'React', 'React'],
  [/\bnextjs\b|\bNextJS\b|\bNext JS\b/g, 'Next.js', 'Next.js'], [/\bvuejs\b|\bVueJS\b/g, 'Vue.js', 'Vue'], [/\bGithub\b|\bgithub\b(?!\.com)|\bGITHUB\b/g, 'GitHub', 'GitHub'],
  [/\bMysql\b|\bmysql\b|\bMYSQL\b|\bmy sql\b|\bMy SQL\b/g, 'MySQL', 'MySQL'], [/\bMongodb\b|\bmongodb\b|\bMongoDb\b|\bmongo db\b|\bMongo DB\b/g, 'MongoDB', 'MongoDB'],
  [/\bPostgresql\b|\bpostgresql\b|\bPostgreSql\b|\bpostgre sql\b|\bPostgre SQL\b/g, 'PostgreSQL', 'PostgreSQL'], [/\bLinkedin\b|\blinkedin\b(?!\.com)|\bLINKEDIN\b/g, 'LinkedIn', 'LinkedIn'],
  [/\bHtml\b|\bhtml\b|\bHtml5\b/g, 'HTML', 'HTML'], [/\bCss\b|\bcss\b/g, 'CSS', 'CSS'], [/\bSpringboot\b|\bspringboot\b|\bSpring boot\b/g, 'Spring Boot', 'Spring Boot'],
  [/\bExpressjs\b|\bExpressJS\b/g, 'Express', 'Express'], [/\bAws\b|\baws\b/g, 'AWS', 'AWS'], [/\bRest api\b|\bRest API\b|\brest api\b/g, 'REST API', 'REST API'],
  [/\bPython3\b/g, 'Python', 'Python'], [/\bGit hub\b|\bgit hub\b/g, 'GitHub', 'GitHub'], [/\bFastapi\b|\bfastapi\b/g, 'FastAPI', 'FastAPI'], [/\bJquery\b|\bjquery\b/g, 'jQuery', 'jQuery'],
  [/\bDocker container\b/g, 'Docker', 'Docker'], [/\bPostman api\b/g, 'Postman', 'Postman'],
];
function badNames(text) {
  const out = [];
  for (const [re, good] of BAD_NAMES) {
    const m = text.match(re);
    if (m) for (const v of new Set(m)) if (v !== good) out.push({ wrote: v, should: good });
  }
  return out.filter((x, i, a) => a.findIndex((y) => y.wrote === x.wrote) === i).slice(0, 8);
}

// ---- main ------------------------------------------------------------------------------------------------------
export function analyze({ file, jd = '', role = '', now = new Date() }) {
  const issues = [];
  const add = (severity, category, title, why, fix, points = 0, extra = {}) => issues.push({ id: `${category}:${issues.length}`, severity, category, title, why, fix, points: round(points), ...extra });
  const cats = {
    format: { id: 'format', label: 'Can a parser read it', max: 25, score: 25, notes: [] },
    structure: { id: 'structure', label: 'Sections and contact', max: 20, score: 20, notes: [] },
    content: { id: 'content', label: 'Strength of your bullets', max: 30, score: 30, notes: [] },
    skills: { id: 'skills', label: 'Skills and keywords', max: 15, score: 15, notes: [] },
    polish: { id: 'polish', label: 'Polish and risks', max: 10, score: 10, notes: [] },
  };
  const lose = (cat, pts) => { cats[cat].score = clamp(cats[cat].score - pts, 0, cats[cat].max); };
  const note = (cat, status, text) => cats[cat].notes.push({ status, text });

  const p = parseResume(file, now);
  const { contact: c } = p;
  const text = p.fullText;
  const wordCount = words(text).length;

  // ---- 1. can a parser read it
  if (file.scanned || wordCount < 25) {
    add('high', 'format', 'No readable text found', file.scanned ? 'This PDF is a picture of a page (a scan or a screenshot). An applicant tracking system cannot read pictures, so it would see an empty resume.' : 'Almost no text could be read from this file.', 'Export the resume again as a text PDF from Word, Google Docs or Canva. Do not scan or print-to-image. To test it, open the PDF and try to select a word with your mouse.', 25);
    cats.format.score = 0; note('format', 'fail', 'No selectable text');
    return finish({ p, file, cats, issues, bullets: [], jdReport: null, wordCount, role, early: true });
  }
  note('format', 'pass', file.type === 'pdf' ? 'Text PDF: the words can be selected and read' : file.type === 'docx' ? 'Word file read correctly' : 'Pasted text read correctly');
  if (file.columns) {
    add('high', 'format', 'Two columns can scramble your resume', 'Your layout has a sidebar or two columns. Many parsers read each line straight across, so a skills list on the left gets mixed into the job description on the right. Names, dates and employers end up in the wrong place.', 'Use one column, top to bottom. Put skills in their own section under the summary instead of a sidebar.', 8);
    lose('format', 8); note('format', 'fail', 'Two columns detected');
  } else if (file.type === 'pdf') note('format', 'pass', 'Single column reading order');
  if (file.tables > 0) { add('med', 'format', 'Layout tables found', `The file uses ${file.tables} table${file.tables > 1 ? 's' : ''} for layout. Parsers often skip or jumble text inside tables.`, 'Remove the tables. Use plain paragraphs, tab stops and bullet lists.', 6); lose('format', 6); note('format', 'fail', 'Tables used for layout'); }
  if (file.type === 'docx' && file.images > 0) { add('low', 'format', 'Images in the file', 'Logos, charts and photos cannot be read, and a photo is not expected on a software resume.', 'Remove pictures, skill bars and logos. If a skill matters, write it as text.', 3); lose('format', 3); note('format', 'warn', 'Contains images'); }
  if (file.type === 'pdf' && file.images >= 3) { add('low', 'format', 'Several images in the PDF', `${file.images} image elements were found. Icons and skill bars are read as nothing, or as garbage.`, 'Replace icons and rating bars with words.', 2); lose('format', 2); note('format', 'warn', 'Several images'); }
  const glyphs = [...new Set((text.match(/[★☆●○◆◇■□▪▶►➤✔✓✆☎✉☏❖❯]|[-]|\p{Extended_Pictographic}/gu) || []))];
  const inlineBullets = glyphs.filter((g) => !/[•●▪■◦○◆▶►➤✓✔]/.test(g));
  if (inlineBullets.length) { add('med', 'format', 'Icons and decorative symbols', `Symbols such as ${inlineBullets.slice(0, 5).join(' ')} often turn into broken characters in a parser, and they can break the line they sit on (a phone icon in front of a number is a common one).`, 'Write "Phone:" and "Email:" in words, and use rating words ("Advanced") instead of stars or dots.', 3, { found: inlineBullets.slice(0, 8) }); lose('format', 3); note('format', 'warn', 'Decorative symbols found'); }
  const pages = file.pages;
  const fresher = p.months < 24;
  if (pages >= 3) { add('high', 'format', `${pages} pages is too long`, 'Recruiters spend seconds on a first look. Three pages signals that you cannot prioritise.', 'Cut it to one page if you have under 5 years of experience, two at the most.', 6); lose('format', 6); note('format', 'fail', `${pages} pages`); }
  else if (pages === 2 && fresher) { add('med', 'format', 'Two pages for a fresher', 'With under two years of experience, one page is the norm and the safest choice. The second page is rarely read.', 'Keep the strongest 2 or 3 projects, shorten the rest, and drop the hobbies and declaration.', 3); lose('format', 3); note('format', 'warn', 'Two pages, one would do'); }
  else if (pages <= 2) note('format', 'pass', pages === 1 ? 'One page' : 'Two pages');
  if (file.fonts > 6) { add('low', 'format', 'Too many fonts', `${file.fonts} font styles were found. Mixed fonts look unplanned.`, 'Use one font family, with bold for headings.', 1); lose('format', 1); }
  if (file.type === 'pdf' && file.lines.length) {
    const urlsInText = /(linkedin\.com|github\.com)/i.test(text);
    if (urlsInText && !file.links.length) { add('low', 'format', 'Links are not clickable', 'Your LinkedIn or GitHub address is written as plain text. A recruiter cannot click it.', 'In Word or Google Docs, select the link and press Ctrl or Cmd + K, then export the PDF again.', 1); lose('format', 1); note('format', 'warn', 'Links are not clickable'); }
  }
  const caps = file.lines.filter((l) => l.text.length > 14 && l.text === l.text.toUpperCase() && /[A-Z]{6}/.test(l.text) && !p.sections.some((s) => s.heading === l.text)).length;
  if (caps >= 3) add('low', 'format', 'Lines written in capital letters', 'Several long lines are in ALL CAPS, which is harder to read and to match.', 'Keep capital letters for section headings only.', 0);

  // ---- 2. sections and contact
  if (c.email) note('structure', 'pass', `Email found: ${c.email}`);
  else { add('high', 'structure', 'No email address found', 'Without an email a recruiter cannot reach you, and the parser leaves the contact field empty.', 'Add a professional email (name + surname) in the first lines, as plain text.', 3); lose('structure', 3); note('structure', 'fail', 'No email'); }
  if (c.phone) note('structure', 'pass', 'Phone number found');
  else { add('med', 'structure', 'No phone number found', 'Indian recruiters usually call or WhatsApp first.', 'Add your number with the country code, for example +91 98765 43210.', 2); lose('structure', 2); note('structure', 'fail', 'No phone'); }
  if (c.name) note('structure', 'pass', `Name found: ${c.name}`);
  else { add('med', 'structure', 'Your name was not found at the top', c.titled ? 'The file starts with the word "Resume" or "CV".' : 'The first lines are not a name the parser can pick out.', 'Put your full name alone on the very first line, with no title above it.', 1); lose('structure', 1); }
  if (c.titled) { add('low', 'structure', 'The word "Resume" at the top', 'The parser may read "Resume" as your name.', 'Replace it with your name.', 0); }
  const techHeavy = p.skills.length >= 4;
  if (c.linkedin) note('structure', 'pass', 'LinkedIn found');
  else { add('med', 'structure', 'No LinkedIn profile', 'Most recruiters check LinkedIn before they call.', 'Add your LinkedIn URL (linkedin.com/in/your-name). Customise the address in LinkedIn settings so it is short.', 2); lose('structure', 2); note('structure', 'warn', 'No LinkedIn'); }
  if (c.github) note('structure', 'pass', 'GitHub found');
  else if (techHeavy) { add('med', 'structure', 'No GitHub link', 'For a developer role, your code is the proof. A link lets a recruiter open your projects.', 'Add github.com/your-username and pin your best 3 repositories with clear README files.', 2); lose('structure', 2); note('structure', 'warn', 'No GitHub'); }
  const sec = (id) => p.sections.find((s) => s.id === id && s.lines.length);
  const hasWork = sec('experience'), hasProj = sec('projects');
  if (hasWork || hasProj) note('structure', 'pass', `${[hasWork && 'Experience', hasProj && 'Projects'].filter(Boolean).join(' and ')} section found`);
  else { add('high', 'structure', 'No Experience or Projects section found', 'The parser could not find the part where you show what you have done. Either it is missing, or the heading is not one parsers know.', 'Add a section called "Projects" (and "Experience" if you have worked or interned). Use exactly those words.', 4); lose('structure', 4); note('structure', 'fail', 'No experience or projects'); }
  if (sec('education')) note('structure', 'pass', 'Education section found');
  else { add('high', 'structure', 'No Education section found', 'Most job forms and filters look for a degree.', 'Add "Education" with your degree, college, and years (for example 2021 - 2025).', 3); lose('structure', 3); note('structure', 'fail', 'No education'); }
  if (sec('skills')) note('structure', 'pass', 'Skills section found');
  else { add('high', 'structure', 'No Skills section found', 'Recruiters search by skill. A clear Skills list is the single most searched part of a software resume.', 'Add a "Skills" section with languages, frameworks, databases and tools, grouped on separate lines.', 3); lose('structure', 3); note('structure', 'fail', 'No skills section'); }
  const odd = p.sections.filter((s) => !s.standard && s.heading);
  for (const s of odd.slice(0, 3)) { add('med', 'structure', `"${s.heading}" is not a heading parsers know`, 'Parsers sort your resume by heading names. A creative name can leave that whole section unfiled.', `Rename it to "${s.suggest || SECTION_NAME[s.id] || 'Experience'}".`, 1.5, { heading: s.heading, suggest: s.suggest }); lose('structure', 1.5); }
  if (odd.length) note('structure', 'warn', `${odd.length} unusual heading${odd.length > 1 ? 's' : ''}`);
  else if (p.sections.length > 2) note('structure', 'pass', 'Standard section headings');
  if (hasWork && hasProj && fresher && p.sections.findIndex((s) => s.id === 'experience') < p.sections.findIndex((s) => s.id === 'projects') && (p.experience.length <= 1 && p.months < 6)) note('structure', 'info', 'With little work experience, projects can come first');

  // ---- 3. content
  const entries = [...p.experience.map((e) => ({ ...e, kind: 'experience' })), ...p.projects.map((e) => ({ ...e, kind: 'project' }))];
  const rated = [];
  for (const e of entries) for (const b of e.bullets) { const r = rateBullet(b.text); r.where = `${e.kind === 'project' ? 'Project' : 'Role'}: ${(e.titleLine || e.header).slice(0, 60)}`; rated.push(r); }
  const extraAchievement = p.get('achievements').flatMap((s) => s.lines.filter((l) => l.text.split(/\s+/).length >= 6).map((l) => l.text));
  const nb = rated.length;
  if (!nb) {
    add('high', 'content', 'No bullet points found under your roles or projects', 'Recruiters and parsers look for short lines that say what you did. Walls of text, or a missing section, score nothing here.', 'Under each project or role, add 2 to 4 bullets. Start each with an action verb and end it with a result.', 22);
    cats.content.score = 5; note('content', 'fail', 'No bullet points');
  } else {
    const act = rated.filter((r) => r.action).length, weak = rated.filter((r) => r.weak).length, met = rated.filter((r) => r.metric).length;
    const good = rated.filter((r) => r.words >= 8 && r.words <= 32).length, tech = rated.filter((r) => r.tech).length;
    let pts = 0;
    pts += (act / nb) * 10 - Math.min(3, weak * 1);
    pts += Math.min(1, (met / nb) / 0.4) * 10;
    pts += (good / nb) * 4;
    const voice = rated.filter((r) => r.issues.some((i) => i.code === 'voice')).length;
    const cl = CLICHES.filter((x) => text.toLowerCase().includes(x));
    pts += 6 - Math.min(6, voice * 0.8 + cl.length * 1.2);
    pts += Math.min(1, tech / nb / 0.6) * 0;
    cats.content.score = clamp(Math.round(clamp(pts, 0, 30) * 10) / 10, 0, 30);
    note('content', act / nb >= 0.8 ? 'pass' : act / nb >= 0.5 ? 'warn' : 'fail', `${act} of ${nb} bullets start with an action verb`);
    note('content', met / nb >= 0.4 ? 'pass' : met / nb >= 0.2 ? 'warn' : 'fail', `${met} of ${nb} bullets have a number`);
    if (act / nb < 0.8) add(act / nb < 0.5 ? 'high' : 'med', 'content', `Only ${act} of ${nb} bullets start with an action verb`, 'Strong verbs show you did the work. "Responsible for", "worked on" and "helped" hide it.', 'Rewrite the weakest bullets to start with Built, Designed, Reduced, Implemented, Led or Automated.', ((1 - act / nb) * 10), { examples: rated.filter((r) => !r.action).slice(0, 3).map((r) => r.text) });
    if (met / nb < 0.4) add(met / nb < 0.2 ? 'high' : 'med', 'content', `Only ${met} of ${nb} bullets have a number`, 'Numbers are what recruiters remember: they make a claim believable and let them compare you. Aim for a number in at least 4 of every 10 bullets.', 'Add users, percent change, speed, size, time saved, or team size. If you do not know it, estimate honestly ("about 200 students").', (1 - Math.min(1, met / nb / 0.4)) * 10, { examples: rated.filter((r) => !r.metric).slice(0, 3).map((r) => r.text) });
    if (cl.length) { add('low', 'content', `Overused phrases: ${cl.slice(0, 4).join(', ')}`, 'Everyone writes these. They take space and prove nothing.', 'Delete them, and show the quality with a result instead (for example, show "hard-working" by listing what you shipped).', Math.min(5, cl.length * 1.2)); note('content', 'warn', 'Clichés found'); }
    if (voice) add('low', 'content', `${voice} bullet${voice > 1 ? 's' : ''} use "I", "we" or passive voice`, 'Resumes are written without a subject. Passive voice hides your part.', 'Start with the verb. "Built the login flow", not "I was responsible for the login flow".', Math.min(4, voice * 0.8));
    const long = rated.filter((r) => r.words > 36).length;
    if (long) add('low', 'content', `${long} bullet${long > 1 ? 's are' : ' is'} too long`, 'A recruiter reads the first few words of each line. Long lines get skipped.', 'Keep each bullet to one or two lines (under about 30 words).', 1, { examples: rated.filter((r) => r.words > 36).slice(0, 2).map((r) => r.text) });
    if (nb < 4) { add('med', 'content', `Only ${nb} bullet${nb === 1 ? '' : 's'} in total`, 'There is too little evidence here to judge your skill.', 'Aim for at least 8 to 12 bullets across your projects and experience.', 4); lose('content', 4); }
    if (nb > 28) add('low', 'content', `${nb} bullets is a lot`, 'More bullets dilute the best ones.', 'Keep 3 or 4 per role, and cut the weakest.', 2);
  }
  const summary = sec('summary');
  if (summary) {
    const sw = words(summary.lines.map((l) => l.text).join(' ')).length;
    if (sw > 80) add('low', 'content', 'Summary is long', `${sw} words. A summary is a pitch, not a biography.`, 'Cut it to 2 or 3 lines: who you are, your main stack, and one result.', 1);
    if (/seeking|looking for an opportunity|to obtain|challenging position|utilize my skills/i.test(summary.lines.map((l) => l.text).join(' '))) add('low', 'content', 'Objective statement reads as filler', 'Lines like "seeking a challenging position to utilise my skills" say what you want, not what you offer.', 'Replace it with what you bring: "Final-year CS student who builds full stack apps with React and Node.js. Shipped 3 projects used by 500+ people."', 1);
  } else if (!fresher) note('content', 'info', 'A two-line summary helps once you have experience');

  // ---- 4. skills and keywords
  const skillSec = sec('skills');
  const listed = p.skills.filter((s) => s.listed);
  const roleDef = ROLE_SKILLS[role] || ROLE_SKILLS.default;
  const have = new Set(p.skills.map((s) => s.name));
  const needCore = roleDef.core.filter((x) => !have.has(x));
  const anyMiss = roleDef.any.filter((g) => !g.some((x) => have.has(x)));
  const roleCover = 1 - (needCore.length / Math.max(1, roleDef.core.length)) * 0.8 - (anyMiss.length / Math.max(1, roleDef.any.length)) * 0.2;
  const cat = new Set(p.skills.map((s) => s.category));
  let sk = 0;
  sk += skillSec ? Math.min(5, listed.length / 8 * 5) : Math.min(3, p.skills.length / 8 * 3);
  sk += Math.min(4, (cat.size / 4) * 4);
  sk += clamp(roleCover, 0, 1) * 6;
  cats.skills.score = round(clamp(sk, 0, 15));
  note('skills', p.skills.length >= 8 ? 'pass' : p.skills.length >= 4 ? 'warn' : 'fail', `${p.skills.length} recognised skills`);
  note('skills', roleCover >= 0.8 ? 'pass' : roleCover >= 0.5 ? 'warn' : 'fail', `${Math.round(clamp(roleCover, 0, 1) * 100)}% of what a ${roleDef.label} resume usually shows`);
  if (p.skills.length < 6) add('high', 'skills', 'Very few skills found', 'Recruiters filter by skill names. With so few, you appear in almost no searches.', 'List every tool you can honestly discuss in an interview, grouped as Languages, Frameworks, Databases and Tools.', 4);
  if (needCore.length) add(roleCover < 0.5 ? 'high' : 'med', 'skills', `Missing for ${roleDef.label}: ${needCore.slice(0, 6).join(', ')}`, 'These are the skills a recruiter expects to see on this kind of resume. Only add the ones you really have.', 'If you have used them, name them in Skills and in a project bullet. If you have not, learn one and build with it: the notes on this site cover most of them.', (needCore.length / roleDef.core.length) * 4.8, { missing: needCore });
  const unused = listed.filter((s) => !s.used && (hasWork || hasProj));
  if (unused.length >= 3 && (hasWork || hasProj)) add('low', 'skills', `Skills listed but never shown in use: ${unused.slice(0, 5).map((s) => s.name).join(', ')}`, 'A skill in a list is a claim. A skill inside a project bullet is proof, and an interviewer will ask about it.', 'Mention your strongest skills inside a project or role bullet, and remove the ones you could not explain.', 1, { missing: unused.map((s) => s.name) });
  const inBodyOnly = p.skills.filter((s) => s.used && !s.listed);
  if (skillSec && inBodyOnly.length >= 2) add('low', 'skills', `Used in projects but missing from Skills: ${inBodyOnly.slice(0, 5).map((s) => s.name).join(', ')}`, 'Searches by skill look at the Skills section first.', 'Add them to your Skills list too.', 0.5, { missing: inBodyOnly.map((s) => s.name) });
  if (!skillSec || listed.length) {
    const grouped = skillSec && skillSec.lines.some((l) => /:/.test(l.text));
    if (skillSec && !grouped && listed.length > 8) add('low', 'skills', 'Skills are one long list', 'A grouped list is easier to scan.', 'Group them: "Languages: ...", "Frameworks: ...", "Databases: ...", "Tools: ...".', 0);
  }

  // ---- 5. polish and risks
  const ranges = [...p.experience, ...p.projects].map((e) => e.range).filter(Boolean);
  const eduRanges = p.education.map((e) => e.range).filter(Boolean);
  const allRanges = [...ranges, ...eduRanges];
  if (allRanges.length) {
    const withMonth = allRanges.filter((r) => r.hasMonth).length;
    if (ranges.length && withMonth < ranges.length) { add('low', 'polish', 'Dates without months', 'Writing only years ("2023 - 2024") hides whether a role was 2 months or 22. Recruiters then assume the worst.', 'Write month and year: "Jun 2024 - Aug 2024".', 1.5); lose('polish', 1.5); note('polish', 'warn', 'Some dates have no month'); }
    else if (ranges.length) note('polish', 'pass', 'Dates include months');
    const shapes = new Set(allRanges.map((r) => (r.raw.match(/[A-Za-z]{3,}/) ? 'text' : r.raw.includes('/') ? 'slash' : 'year')));
    if (shapes.size > 1 && ranges.length > 1) { add('low', 'polish', 'Dates are written in different styles', 'Mixed styles ("06/2024", "Jun 2024", "2024") look careless, and parsers can misread some of them.', 'Pick one style, such as "Jun 2024 - Aug 2024", and use it everywhere.', 0.5); lose('polish', 0.5); }
    const exp = p.experience.map((e) => e.range).filter((r) => r?.start);
    const starts = exp.map((r) => monthsOf(r.start, now));
    if (starts.length >= 2 && starts.every((v, i) => i === 0 || v >= starts[i - 1]) && starts[0] !== starts.at(-1)) { add('med', 'polish', 'Roles are listed oldest first', 'Recruiters read your latest role first. Parsers also assume the first role is the current one.', 'Reorder so the most recent role is at the top (reverse chronological).', 1); lose('polish', 1); }
    for (const r of allRanges) if (r.start && monthsOf(r.start, now) > monthsOf(null, now) + 18) { add('low', 'polish', 'A start date is in the future', `"${r.raw}" starts far in the future.`, 'Check the dates.', 0); break; }
    for (let i = 1; i < exp.length; i++) {
      const a = exp[i - 1], b = exp[i];
      const gapEnd = a.start && monthsOf(a.start, now), gapStart = b.end ? monthsOf(b.end, now) : null;
      if (gapEnd != null && gapStart != null && gapEnd - gapStart > 9) { add('low', 'polish', 'A gap of more than 9 months between roles', 'Recruiters notice gaps. An unexplained one raises questions.', 'Fill it honestly: freelance work, a course, a project, caring for family. One line is enough.', 0); break; }
    }
  } else if (hasWork) { add('med', 'polish', 'No dates found in your experience', 'Without dates a parser cannot tell how long you worked or how recent it was.', 'Add "Mon YYYY - Mon YYYY" to every role.', 2); lose('polish', 2); }
  const personal = PERSONAL_DATA.filter(([re]) => re.test(text)).map(([, label]) => label);
  if (personal.length) { add('med', 'polish', `Personal details that do not belong: ${personal.join(', ')}`, 'These do not help you get shortlisted, they can invite bias, and they are a privacy risk if the resume is shared widely.', 'Delete them. Keep only your name, email, phone, city and links.', 2); lose('polish', 2); note('polish', 'warn', 'Personal details found'); }
  else note('polish', 'pass', 'No unnecessary personal details');
  if (/\b(declaration|i hereby declare)\b/i.test(text)) { add('low', 'polish', 'A declaration at the end', '"I hereby declare that the above is true" is outdated and wastes space.', 'Remove it.', 0.5); lose('polish', 0.5); }
  const names = badNames(text);
  if (names.length) { add('low', 'polish', `Tool names written inconsistently: ${names.slice(0, 4).map((n) => n.wrote).join(', ')}`, 'Recruiters notice "Javascript" and "Nodejs". Careful spelling signals careful engineering, and search matches the right spelling.', names.slice(0, 5).map((n) => `${n.wrote} → ${n.should}`).join(', '), 1, { wrong: names }); lose('polish', 1); note('polish', 'warn', 'Tool names spelled oddly'); }
  else note('polish', 'pass', 'Tool names spelled correctly');
  if (wordCount < 150) { add('med', 'polish', 'Very little content', `Only ${wordCount} words.`, 'Add projects, skills and results. A one-page resume has about 350 to 550 words.', 2); lose('polish', 2); }
  else if (wordCount > 900) { add('low', 'polish', 'Too many words', `${wordCount} words.`, 'Trim to the strongest points. A one-page resume has about 350 to 550 words.', 1.5); lose('polish', 1.5); }
  const mails = (text.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi) || []);
  if (c.email && /\d{4,}|(cool|sexy|hot|boy|girl|king|queen|dude|bad|killer)/i.test(c.email.split('@')[0])) { add('low', 'polish', 'The email address looks informal', `"${c.email}" may be read as unserious.`, 'Use firstname.lastname@gmail.com.', 0.5); lose('polish', 0.5); }
  if (new Set(mails.map((m) => m.toLowerCase())).size > 1) add('low', 'polish', 'More than one email address', 'Parsers keep only one, not always the one you want.', 'Keep one email.', 0);

  const jdReport = jd && jd.trim().length > 40 ? matchJob({ p, jd, text, now }) : null;
  return finish({ p, file, cats, issues, bullets: rated, jdReport, wordCount, role: roleDef.label, achievements: extraAchievement.length });
}

// ---- job description match -------------------------------------------------------------------------------------
const STOP = new Set(`about above after again against also among and any are because been before being below between both but can could did does doing done down during each either else etc even ever every few for from further get gets had has have having her here hers him his how into its itself just let like make many may might more most much must need needs not now off once only other our out over own same she should some such than that the their theirs them then there these they this those through too under until upon use used using very want was were what when where which while who whom why will with within without would you your yours able across along already always another around best better beyond bring candidate company day days every excellent experience experienced following full good great help helping highly ideal include includes including join key knowledge large looking new one part people position preferred qualifications required requirements responsibilities role roles skills strong team teams time understanding well work working years year opportunity ability apply based build building`.split(/\s+/));

function matchJob({ p, jd, text, now }) {
  const lines = jd.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  let optional = false;
  const req = new Map(), opt = new Map();
  for (const l of lines) {
    if (/^(preferred|nice to have|good to have|bonus|desirable|plus|optional|what will set you apart|extra credit)/i.test(l.replace(/[•*\-:\d.)]/g, '').trim()) && l.length < 60) { optional = true; continue; }
    if (/^(requirements?|qualifications?|what you('| wi)ll (need|bring)|must have|required|responsibilities|about you|who you are|what we('| a)re looking for|skills)/i.test(l.replace(/[•*\-:]/g, '').trim()) && l.length < 60) { optional = false; continue; }
    const lineOpt = optional || /\b(preferred|nice to have|good to have|bonus|plus|desirable|a plus|is a plus|added advantage)\b/i.test(l);
    for (const s of skillsIn(l)) (lineOpt ? opt : req).set(s.name, s);
  }
  for (const k of req.keys()) opt.delete(k);
  const resumeSkills = new Map(p.skills.map((s) => [s.name, s]));
  const status = (s) => { const r = resumeSkills.get(s.name); return r ? (r.used || !p.get('experience').length && !p.get('projects').length ? 'matched' : 'listed') : 'missing'; };
  const reqRows = [...req.values()].map((s) => ({ name: s.name, category: s.category, status: status(s) }));
  const optRows = [...opt.values()].map((s) => ({ name: s.name, category: s.category, status: status(s) }));
  const jdLower = jd.toLowerCase();
  const soft = SOFT_SKILLS.filter(([, ...keys]) => keys.some((k) => jdLower.includes(k))).map(([n, ...keys]) => ({ name: n, status: keys.some((k) => text.toLowerCase().includes(k)) ? 'matched' : 'missing' }));

  // job title
  let jdTitle = null;
  const m = jd.match(/(?:looking for|hiring|seeking|join us as|role:|job title:|position:|title:)\s*(?:an?|the)?\s*([A-Z][\w./+ -]{3,60}?)(?:[.,\n(]|\sto\s|\swho\s|\swith\s|$)/);
  if (m) jdTitle = m[1].trim();
  else if (lines[0] && lines[0].split(/\s+/).length <= 9 && !/[.!?]$/.test(lines[0])) jdTitle = lines[0].replace(/^(job title|position|role)\s*[:\-]\s*/i, '');
  let title = null;
  if (jdTitle) {
    const tk = (s) => norm(s).split(' ').filter((w) => w.length > 2 && !['and', 'the', 'for', 'with', 'senior', 'junior', 'sr', 'jr'].includes(w));
    const want = tk(jdTitle), hay = new Set(tk([p.contact.name === null ? '' : '', ...p.experience.map((e) => e.titleLine), ...p.projects.map((e) => e.titleLine), ...p.get('summary').flatMap((s) => s.lines.map((l) => l.text)), p.lines.slice(0, 4).map((l) => l.text).join(' ')].join(' ')));
    const hit = want.filter((w) => hay.has(w) || [...hay].some((h) => h.startsWith(w.slice(0, 5)) && w.length > 4));
    title = { jd: jdTitle, matched: want.length ? hit.length / want.length : 0, words: want, found: hit };
  }

  // years and education
  const ym = jd.match(/(\d{1,2})\s*\+?\s*(?:-|to)?\s*(\d{1,2})?\s*\+?\s*years?/i);
  const needYears = ym ? +ym[1] : null;
  const haveYears = round(p.months / 12);
  const degreeAsked = /\b(b\.?\s?tech|b\.?e\.?|bachelor|b\.?sc|bca|m\.?\s?tech|m\.?sc|mca|master|degree|computer science|engineering)\b/i.test(jd);
  const degreeHave = /\b(b\.?\s?tech|b\.?e\.?|bachelor|b\.?sc|bca|m\.?\s?tech|m\.?sc|mca|master|diploma|computer science|engineering)\b/i.test(p.get('education').flatMap((s) => s.lines.map((l) => l.text)).join(' '));

  // other keywords: words the job asks for repeatedly that the resume never uses
  const have = new Set(norm(text).split(' '));
  const counts = new Map();
  for (const w of norm(jd).split(' ')) if (w.length >= 4 && !STOP.has(w) && !/^\d/.test(w)) counts.set(w, (counts.get(w) || 0) + 1);
  const known = new Set(SKILLS.flatMap((s) => s.aliases.flatMap((a) => a.split(' '))));
  const other = [...counts.entries()].filter(([w, n]) => n >= 2 && !have.has(w) && !known.has(w)).sort((a, b) => b[1] - a[1]).slice(0, 10).map(([w, n]) => ({ word: w, times: n }));

  // score: required skills carry most of the weight
  const part = (rows) => (rows.length ? rows.filter((r) => r.status === 'matched').length / rows.length + rows.filter((r) => r.status === 'listed').length / rows.length * 0.6 : null);
  const parts = [[part(reqRows), 0.62], [part(optRows), 0.08], [title ? title.matched : null, 0.12], [soft.length ? soft.filter((s) => s.status === 'matched').length / soft.length : null, 0.06], [needYears != null ? clamp(haveYears / Math.max(1, needYears), 0, 1) : degreeAsked ? (degreeHave ? 1 : 0) : null, 0.12]];
  const live = parts.filter(([v]) => v != null);
  const wsum = live.reduce((n, [, w]) => n + w, 0) || 1;
  const rate = Math.round((live.reduce((n, [v, w]) => n + v * w, 0) / wsum) * 100);
  return { rate, required: reqRows, optional: optRows, soft, title, years: { needed: needYears, have: haveYears }, degree: { asked: degreeAsked, have: degreeHave }, other, hasSkills: reqRows.length + optRows.length > 0 };
}

// ---- wrap up ---------------------------------------------------------------------------------------------------
function band(score) {
  if (score >= 85) return { key: 'strong', label: 'Strong', line: 'This will read well to both software and people.' };
  if (score >= 70) return { key: 'good', label: 'Good, a few fixes', line: 'Solid base. The fixes below are quick wins.' };
  if (score >= 50) return { key: 'work', label: 'Needs work', line: 'A recruiter may miss your strengths. Fix the high-priority items first.' };
  return { key: 'risk', label: 'At risk', line: 'Parsers and recruiters are likely to miss your strengths. Start with the top fixes.' };
}

function finish({ p, file, cats, issues, bullets, jdReport, wordCount, role, early = false }) {
  const list = Object.values(cats);
  let score = Math.round(list.reduce((n, c) => n + c.score, 0));
  if (jdReport?.hasSkills) { /* the job match is shown beside the score, not mixed into it */ }
  const order = { high: 0, med: 1, low: 2 };
  issues.sort((a, b) => order[a.severity] - order[b.severity] || b.points - a.points);
  const parsed = {
    name: p.contact.name, email: p.contact.email, phone: p.contact.phone, linkedin: p.contact.linkedin, github: p.contact.github, other: p.contact.other, location: p.contact.place,
    sections: p.sections.filter((s) => s.id !== 'header').map((s) => ({ id: s.id, heading: s.heading, standard: s.standard, lines: s.lines.length })),
    experience: p.experience.map((e) => ({ title: e.titleLine, dates: e.range?.raw || null, bullets: e.bullets.length })),
    projects: p.projects.map((e) => ({ title: e.titleLine, dates: e.range?.raw || null, bullets: e.bullets.length })),
    education: p.education.slice(0, 4).map((e) => e.text),
    skills: p.skills.map((s) => ({ name: s.name, category: s.category, listed: s.listed, used: s.used })),
    months: p.months,
  };
  return {
    score: early ? Math.min(score, 15) : score, band: band(early ? Math.min(score, 15) : score), role,
    categories: list.map((c) => ({ id: c.id, label: c.label, score: round(c.score), max: c.max, notes: c.notes })),
    issues, bullets, parsed, jd: jdReport,
    stats: { words: wordCount, pages: file.pages, bullets: bullets.length, type: file.type, columns: !!file.columns },
    view: { lines: p.lines.slice(0, 120).map((l) => l.text), scrambled: !!file.columns },
  };
}

// Turns a parsed resume into the shape the builder edits, so a check can flow straight into "fix it here".
export function toBuilderData(file, now = new Date()) {
  const p = parseResume(file, now);
  const c = p.contact;
  const entry = (e) => ({ title: e.titleLine || e.header || '', dates: e.range?.raw || '', bullets: e.bullets.map((b) => b.text) });
  const grouped = {};
  for (const s of p.skills) (grouped[s.category] ||= []).push(s.name);
  return {
    name: c.name || '', email: c.email || '', phone: c.phone || '', city: (c.place || '').replace(/\b[a-z]/g, (m) => m.toUpperCase()), linkedin: c.linkedin || '', github: c.github || '', site: (c.other && c.other[0]) || '',
    summary: (p.get('summary')[0]?.lines || []).map((l) => l.text).join(' '),
    experience: p.experience.map(entry), projects: p.projects.map(entry),
    education: p.education.slice(0, 4).map((e) => ({ title: e.text, dates: '' })),
    skills: Object.entries(grouped).map(([label, items]) => ({ label, items: items.join(', ') })),
  };
}
