import { Resend } from 'resend';
import nodemailer from 'nodemailer';
import { otpEmail } from './mailTemplate.js';

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;
const FROM = process.env.MAIL_FROM || 'JobReadyU <onboarding@resend.dev>';

// With a Gmail address and its App Password set, mail goes out through Gmail and can reach anyone
// without owning a domain. Otherwise Resend is used.
const GMAIL_USER = process.env.GMAIL_USER?.trim();
const GMAIL_PASS = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, ''); // Google shows it in groups of four
const gmail = GMAIL_USER && GMAIL_PASS
  ? nodemailer.createTransport({ service: 'gmail', auth: { user: GMAIL_USER, pass: GMAIL_PASS }, connectionTimeout: 8000, greetingTimeout: 8000, socketTimeout: 12000 })
  : null;

export const mailConfigured = !!(gmail || resend);

/** Sends one email. `message` is { to, subject, html, text, headers? }. Resolves { dev: true } when nothing real was sent. */
export async function sendMail(message) {
  const replyTo = process.env.MAIL_REPLY_TO;
  if (gmail) {
    try {
      await gmail.sendMail({ ...message, from: { name: 'JobReadyU', address: GMAIL_USER }, ...(replyTo ? { replyTo } : {}) });
    } catch (e) {
      throw Object.assign(new Error(`Gmail: ${e.message}`), { notSent: true });
    }
    return { dev: false };
  }
  if (!resend) {
    console.log(`\n  [DEV] "${message.subject}" to ${message.to}\n  (no GMAIL or RESEND key is set, so no email was sent)\n`);
    return { dev: true };
  }
  const { error } = await resend.emails.send({ ...message, from: FROM, ...(replyTo ? { replyTo } : {}) });
  if (error) {
    // `application_error` / `internal_server_error` can happen after Resend has already accepted the
    // message, so only report a failure when Resend definitely rejected it.
    if (['application_error', 'internal_server_error'].includes(error.name)) {
      console.warn('[mail] uncertain delivery:', error.message);
      return { dev: false };
    }
    throw Object.assign(new Error(error.message || 'Email send failed'), { notSent: true });
  }
  return { dev: false };
}

export async function sendOtpEmail(email, code) {
  const r = await sendMail({ to: email, ...otpEmail(code) });
  if (r.dev) console.log(`  [DEV] OTP for ${email}: ${code}`);
  return r;
}
