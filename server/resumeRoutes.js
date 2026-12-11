// Resume check and builder. The check is public so anyone can try it; the full report needs a free account.
// We never store the uploaded file or its text, only the score.
import express, { Router } from 'express';
import rateLimit from 'express-rate-limit';
import jwt from 'jsonwebtoken';
import { query } from './db.js';
import { requireAuth, SECRET } from './auth.js';
import { extract, fromText, MAX_BYTES, FileError } from './resume/extract.js';
import { analyze, toBuilderData } from './resume/analyze.js';
import { suggest } from './resume/suggest.js';
import { catalog } from './content/index.js';
import projects from './content/projects.js';

const router = Router();
const limiter = rateLimit({ windowMs: 10 * 60 * 1000, limit: 20, standardHeaders: true, legacyHeaders: false, message: { error: 'Too many checks. Please wait a few minutes and try again.' } });
const raw = express.raw({ type: () => true, limit: MAX_BYTES });
const TEXT_LIMIT = 60000;

const signedIn = async (req) => {
  try { const { uid } = jwt.verify(req.cookies?.jru_token, SECRET); const [u] = await query('SELECT id FROM users WHERE id=$1', [uid]); return u || null; } catch { return null; }
};
const magic = (b) => (b.slice(0, 5).toString() === '%PDF-' ? 'pdf' : b[0] === 0x50 && b[1] === 0x4b ? 'docx' : null);

// Body: either raw file bytes (X-Filename header) or JSON { text }. Query: role. Header X-Jd (url-encoded) for a job description.
// A file travels as base64 inside JSON, which every host parses the same way. Raw bytes are still accepted.
const big = express.json({ limit: '6mb' });
const body = (req, res, next) => (/json/.test(req.headers['content-type'] || '') ? big(req, res, next) : raw(req, res, (e) => (e ? next(e) : next())));
const bytes = (b64) => Buffer.from(String(b64 || '').replace(/^data:[^,]*,/, ''), 'base64');

router.post('/analyze', limiter, body, async (req, res) => {
  try {
    const user = await signedIn(req);
    const role = String(req.query.role || '').slice(0, 40);
    let file, jd = '';
    const upload = Buffer.isBuffer(req.body) ? req.body : typeof req.body?.file === 'string' ? bytes(req.body.file) : null;
    if (upload && upload.length) {
      const kind = magic(upload);
      if (!kind) return res.status(400).json({ error: 'Please upload a PDF or a Word (.docx) file.' });
      file = await extract(upload, `resume.${kind}`);
      jd = String(req.body?.jd || '').slice(0, 12000);
    } else if (req.body && typeof req.body.text === 'string') {
      if (req.body.text.length > TEXT_LIMIT) return res.status(413).json({ error: 'That text is too long for a resume.' });
      file = fromText(req.body.text);
      jd = String(req.body.jd || '').slice(0, 12000);
      if (req.body.pages) file.pages = Math.max(1, Math.min(5, +req.body.pages | 0));
    } else return res.status(400).json({ error: 'Send a file or some text.' });
    const r = analyze({ file, jd, role });
    let previous = null;
    if (user && !req.query.nosave) previous = (await query('SELECT score FROM resume_checks WHERE user_id=$1 ORDER BY created_at DESC LIMIT 1', [user.id]).catch(() => []))[0]?.score ?? null;
    if (user && !req.query.nosave) await query('INSERT INTO resume_checks (user_id, score, target, jd_rate) VALUES ($1,$2,$3,$4)', [user.id, r.score, role || null, r.jd?.rate ?? null]).catch(() => {});
    res.set('Cache-Control', 'no-store');
    if (user) return res.json({ ...r, previous, locked: false, text: file.lines.map((l) => l.text).join('\n').slice(0, TEXT_LIMIT) });
    // Anonymous: the score, the categories and the three biggest fixes. The rest unlocks with a free account.
    res.json({
      score: r.score, band: r.band, role: r.role, locked: true, stats: r.stats,
      categories: r.categories.map(({ id, label, score, max }) => ({ id, label, score, max })),
      issues: r.issues.slice(0, 3), hidden: { issues: Math.max(0, r.issues.length - 3), bullets: r.bullets.length, jd: !!r.jd },
      parsed: { name: r.parsed.name, email: r.parsed.email, phone: r.parsed.phone, sections: r.parsed.sections },
      view: r.view, text: file.lines.map((l) => l.text).join('\n').slice(0, TEXT_LIMIT),
    });
  } catch (e) {
    if (e instanceof FileError) return res.status(422).json({ error: e.message, detail: e.detail });
    if (e.type === 'entity.too.large') return res.status(413).json({ error: 'File is too large. The limit is 3 MB.' });
    console.error('[resume]', e.message);
    res.status(500).json({ error: 'Could not read that file. Try exporting it again as a PDF.' });
  }
});

// Turn an uploaded file into editable builder data.
router.post('/import', requireAuth, limiter, body, async (req, res) => {
  try {
    if (req.body && typeof req.body.text === 'string' && !Buffer.isBuffer(req.body)) return res.json({ data: toBuilderData(fromText(req.body.text.slice(0, TEXT_LIMIT))) });
    const upload = Buffer.isBuffer(req.body) ? req.body : typeof req.body?.file === 'string' ? bytes(req.body.file) : null;
    if (!upload?.length) return res.status(400).json({ error: 'Send a file.' });
    const kind = magic(upload);
    if (!kind) return res.status(400).json({ error: 'Please upload a PDF or a Word (.docx) file.' });
    res.json({ data: toBuilderData(await extract(upload, `resume.${kind}`)) });
  } catch (e) { res.status(e instanceof FileError ? 422 : 500).json({ error: e instanceof FileError ? e.message : 'Could not read that file.' }); }
});

// Skills and projects the learner has earned inside JobReadyU, ready to drop into the builder.
router.get('/suggestions', requireAuth, async (req, res) => {
  const [prog, st] = await Promise.all([
    query('SELECT topic_id,lecture_id FROM progress WHERE user_id=$1', [req.user.id]),
    query('SELECT project_id,step FROM project_steps WHERE user_id=$1', [req.user.id]),
  ]);
  const steps = {};
  for (const r of st) (steps[r.project_id] ||= []).push(r.step);
  res.set('Cache-Control', 'private, no-store');
  res.json(suggest({ topics: catalog().topics, done: prog.map((r) => `${r.topic_id}/${r.lecture_id}`), projects, steps }));
});

router.get('/', requireAuth, async (req, res) => {
  const [row] = await query('SELECT data, template, updated_at FROM resumes WHERE user_id=$1', [req.user.id]);
  const history = await query('SELECT score, target, jd_rate, created_at FROM resume_checks WHERE user_id=$1 ORDER BY created_at DESC LIMIT 20', [req.user.id]);
  res.set('Cache-Control', 'private, no-store');
  res.json({ resume: row ? { data: row.data, template: row.template, updatedAt: row.updated_at } : null, history });
});

router.put('/', requireAuth, express.json({ limit: '200kb' }), async (req, res) => {
  const { data, template } = req.body || {};
  if (!data || typeof data !== 'object' || Array.isArray(data)) return res.status(400).json({ error: 'Nothing to save.' });
  const tpl = ['classic', 'modern', 'compact'].includes(template) ? template : 'classic';
  await query(`INSERT INTO resumes (user_id, data, template) VALUES ($1,$2,$3) ON CONFLICT (user_id) DO UPDATE SET data=$2, template=$3, updated_at=NOW()`, [req.user.id, JSON.stringify(data), tpl]);
  res.json({ ok: true });
});

export default router;
