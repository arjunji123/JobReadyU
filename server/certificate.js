// Completion certificates. A certificate exists only after the server has checked that every lecture of the role's
// required topics is done, and anyone can verify one by its code (no login, and no email is ever shown).
import { Router } from 'express';
import crypto from 'node:crypto';
import { query } from './db.js';
import { requireAuth } from './auth.js';
import { catalog, lectureKeys } from './content/index.js';
import { APP_URL, esc } from './mailTemplate.js';

const router = Router();
const ALPHABET = '23456789ABCDEFGHJKMNPQRSTUVWXYZ'; // no 0/O/1/I/L, so a code can be read out loud
const newId = () => 'JRU-' + [...crypto.randomBytes(10)].map((b) => ALPHABET[b % ALPHABET.length]).join('');
const ID_RE = /^JRU-[2-9A-HJKMNP-Z]{10}$/;
const NAME_RE = /^[\p{L}][\p{L} .'-]{1,59}$/u;

export const activeFields = () => catalog().fields.filter((f) => f.active);

// What a role needs: every lecture of every required topic that has content. Skipped topics still count, because
// a certificate must mean the whole roadmap was covered.
export function requirement(field) {
  const byId = Object.fromEntries(catalog().topics.map((t) => [t.id, t]));
  const topics = (field.topics || []).map((id) => byId[id]).filter((t) => t?.available);
  return { topics, keys: topics.flatMap((t) => t.lectures.map((l) => `${t.id}/${l.id}`)) };
}

async function progressFor(uid) {
  const valid = new Set(lectureKeys());
  const rows = await query('SELECT topic_id, lecture_id FROM progress WHERE user_id=$1', [uid]);
  return new Set(rows.map((r) => `${r.topic_id}/${r.lecture_id}`).filter((k) => valid.has(k)));
}

const certOut = (c) => c && { id: c.id, name: c.name, fieldId: c.field_id, issuedAt: c.issued_at, lectures: c.lectures, topics: c.topics };

router.get('/', requireAuth, async (req, res) => {
  const [done, certs] = await Promise.all([progressFor(req.user.id), query('SELECT * FROM certificates WHERE user_id=$1', [req.user.id])]);
  const byField = Object.fromEntries(certs.map((c) => [c.field_id, c]));
  res.set('Cache-Control', 'private, no-store');
  res.json({
    roles: activeFields().map((f) => {
      const { topics, keys } = requirement(f);
      const n = keys.filter((k) => done.has(k)).length;
      return { id: f.id, title: f.title, icon: f.icon, done: n, total: keys.length, topics: topics.length, eligible: keys.length > 0 && n === keys.length, cert: certOut(byField[f.id]) || null };
    }),
  });
});

// Claim (or rename) a certificate. The name is typed by the learner, so it can be fixed any time; the code and date stay.
router.post('/', requireAuth, async (req, res) => {
  const field = activeFields().find((f) => f.id === req.body?.fieldId);
  if (!field) return res.status(400).json({ error: 'Unknown role.' });
  const name = String(req.body?.name ?? '').trim().replace(/\s+/g, ' ');
  if (!NAME_RE.test(name)) return res.status(400).json({ error: 'Enter your full name, 2 to 60 letters.' });
  const { topics, keys } = requirement(field);
  const done = await progressFor(req.user.id);
  if (!keys.length || !keys.every((k) => done.has(k))) return res.status(403).json({ error: 'Finish every lecture of this roadmap to unlock the certificate.' });
  const [row] = await query(
    `INSERT INTO certificates (id, user_id, field_id, name, lectures, topics) VALUES ($1,$2,$3,$4,$5,$6)
     ON CONFLICT (user_id, field_id) DO UPDATE SET name = EXCLUDED.name RETURNING *`,
    [newId(), req.user.id, field.id, name, keys.length, topics.length],
  );
  res.json({ cert: certOut(row) });
});

const lookup = async (id) => {
  if (!ID_RE.test(id || '')) return null;
  const [c] = await query('SELECT * FROM certificates WHERE id=$1', [id]);
  const f = c && catalog().fields.find((x) => x.id === c.field_id);
  return c && f ? { ...certOut(c), role: f.title } : null;
};

router.get('/verify/:id', async (req, res) => {
  const c = await lookup(req.params.id);
  if (!c) return res.status(404).json({ valid: false });
  res.set('Cache-Control', 'public, max-age=60');
  res.json({ valid: true, cert: c });
});

// The link people share. Crawlers (LinkedIn, WhatsApp) read these tags to build the preview card; people are sent on to the real page.
export async function certPage(req, res) {
  const c = await lookup(req.params.id);
  const origin = APP_URL || `${req.protocol}://${req.get('host')}`;
  const to = `${origin}/verify/${esc(req.params.id)}`;
  const title = c ? `${c.name} completed the ${c.role} roadmap on JobReadyU` : 'JobReadyU certificate';
  const desc = c ? `${c.lectures} lectures across ${c.topics} topics, with notes, diagrams and interview practice. Certificate ${c.id}.` : 'Roadmaps, in-depth notes and interview practice for tech roles.';
  res.status(c ? 200 : 404).type('html').send(`<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}"><meta property="og:type" content="website"><meta property="og:site_name" content="JobReadyU">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${to}">
<meta property="og:image" content="${origin}/og-certificate.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image"><meta http-equiv="refresh" content="0;url=${to}"><link rel="canonical" href="${to}"></head>
<body><p><a href="${to}">View the certificate</a></p></body></html>`);
}

export default router;
