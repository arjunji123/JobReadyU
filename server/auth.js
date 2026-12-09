import crypto from 'node:crypto';
import jwt from 'jsonwebtoken';
import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { query } from './db.js';
import { sendOtpEmail } from './mail.js';

export const SECRET = process.env.JWT_SECRET || 'dev-secret-change-me';
const isProd = process.env.NODE_ENV === 'production' || !!process.env.VERCEL;
if (isProd && !process.env.JWT_SECRET) console.error('[auth] JWT_SECRET is not set!');
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const hash = (email, code) => crypto.createHash('sha256').update(`${email}:${code}:${SECRET}`).digest('hex');
// Admins are named in the ADMIN_EMAILS setting. Signing in already proves who owns the address.
const ADMINS = new Set(String(process.env.ADMIN_EMAILS || '').split(',').map((x) => x.trim().toLowerCase()).filter(Boolean));
export const isAdmin = (email) => ADMINS.has(String(email || '').toLowerCase());

const publicUser = (u) => ({
  id: u.id, email: u.email, name: u.name, status: u.status, city: u.city, goal: u.goal,
  onboarded: u.onboarded, createdAt: u.created_at,
  phone: u.phone || '', linkedin: u.linkedin || '', details: u.details || {}, skipped: u.skipped || [],
  ...(isAdmin(u.email) && { isAdmin: true }),
});

export async function requireAuth(req, res, next) {
  try {
    const token = req.cookies?.jru_token;
    if (!token) return res.status(401).json({ error: 'Login required' });
    const { uid } = jwt.verify(token, SECRET);
    const [user] = await query('SELECT * FROM users WHERE id=$1', [uid]);
    if (!user) return res.status(401).json({ error: 'Login required' });
    req.user = user;
    // Remember when the person was last here, writing at most once in five minutes.
    if (!user.last_seen || Date.now() - new Date(user.last_seen).getTime() > 5 * 60 * 1000) {
      await query('UPDATE users SET last_seen=NOW() WHERE id=$1', [user.id]).catch(() => {});
    }
    next();
  } catch {
    res.status(401).json({ error: 'Login required' });
  }
}

const router = Router();
const otpLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 12, standardHeaders: true, legacyHeaders: false, message: { error: 'Too many attempts. Please wait a few minutes and try again.' } });

router.post('/request-otp', otpLimiter, async (req, res) => {
  try {
    const email = String(req.body.email || '').trim().toLowerCase();
    if (!EMAIL_RE.test(email)) return res.status(400).json({ error: 'Enter a valid email address.' });

    const [existing] = await query('SELECT last_sent FROM otps WHERE email=$1', [email]);
    if (existing) {
      const wait = 30 - (Date.now() - new Date(existing.last_sent).getTime()) / 1000;
      if (wait > 0) return res.status(429).json({ error: `Please wait ${Math.ceil(wait)}s before requesting a new code.`, retryAfter: Math.ceil(wait) });
    }
    const code = String(crypto.randomInt(0, 1000000)).padStart(6, '0');
    await query(
      `INSERT INTO otps (email, code_hash, expires_at, attempts, last_sent)
       VALUES ($1,$2, NOW() + INTERVAL '10 minutes', 0, NOW())
       ON CONFLICT (email) DO UPDATE SET code_hash=$2, expires_at=NOW() + INTERVAL '10 minutes', attempts=0, last_sent=NOW()`,
      [email, hash(email, code)]
    );
    const r = await sendOtpEmail(email, code);
    res.json({ ok: true, cooldown: 30, dev: r.dev && !isProd });
  } catch (e) {
    console.error('[request-otp]', e.message);
    // The mail was not sent: drop the unused code so the user is not stuck behind the resend cooldown.
    if (e.notSent) await query('DELETE FROM otps WHERE email=$1', [String(req.body.email).trim().toLowerCase()]).catch(() => {});
    res.status(e.notSent ? 502 : 500).json({ error: e.notSent ? 'We could not send a code to this email address. Please try again later.' : 'Something went wrong. Please try again.' });
  }
});

router.post('/verify-otp', otpLimiter, async (req, res) => {
  try {
    const email = String(req.body.email || '').trim().toLowerCase();
    const code = String(req.body.code || '').trim();
    if (!EMAIL_RE.test(email) || !/^\d{6}$/.test(code)) return res.status(400).json({ error: 'Enter the 6-digit code.' });

    const [row] = await query('SELECT * FROM otps WHERE email=$1', [email]);
    if (!row) return res.status(400).json({ error: 'Request a code first.' });
    if (new Date(row.expires_at) < new Date()) return res.status(400).json({ error: 'This code has expired. Request a new one.' });
    if (row.attempts >= 5) return res.status(429).json({ error: 'Too many incorrect attempts. Request a new code.' });

    if (hash(email, code) !== row.code_hash) {
      await query('UPDATE otps SET attempts = attempts + 1 WHERE email=$1', [email]);
      return res.status(400).json({ error: 'That code is not correct.' });
    }
    await query('DELETE FROM otps WHERE email=$1', [email]);

    let [user] = await query('SELECT * FROM users WHERE email=$1', [email]);
    if (!user) [user] = await query('INSERT INTO users (email) VALUES ($1) RETURNING *', [email]);
    await query('UPDATE users SET last_login=NOW() WHERE id=$1', [user.id]);

    const token = jwt.sign({ uid: user.id }, SECRET, { expiresIn: '60d' });
    res.cookie('jru_token', token, { httpOnly: true, sameSite: 'lax', secure: isProd, maxAge: 60 * 24 * 3600 * 1000 });
    res.json({ user: publicUser(user) });
  } catch (e) {
    console.error('[verify-otp]', e.message);
    res.status(500).json({ error: 'Something went wrong. Please try again.' });
  }
});

router.post('/logout', (req, res) => { res.clearCookie('jru_token'); res.json({ ok: true }); });

export { router as authRouter, publicUser };
