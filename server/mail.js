import { Resend } from 'resend';

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;
const FROM = process.env.MAIL_FROM || 'JobReadyU <onboarding@resend.dev>';

const html = (code) => `<!doctype html><html><body style="margin:0;background:#07080d;padding:32px 12px;font-family:Inter,Segoe UI,Arial,sans-serif">
<div style="max-width:460px;margin:auto;background:#0e1018;border:1px solid #232637;border-radius:20px;padding:36px">
  <div style="font-size:22px;font-weight:800;color:#fff;letter-spacing:-.5px">JobReadyU</div>
  <p style="color:#9aa0b5;font-size:15px;line-height:1.6;margin:24px 0 8px">Here is your login code:</p>
  <div style="font-size:38px;font-weight:800;letter-spacing:10px;color:#fff;background:linear-gradient(135deg,#0f2a1f,#0c1c1a);border-radius:14px;padding:18px 0;text-align:center">${code}</div>
  <p style="color:#6b7186;font-size:13px;line-height:1.6;margin-top:22px">This code expires in 10 minutes. If you did not request it, you can safely ignore this email.</p>
</div></body></html>`;

export async function sendOtpEmail(email, code) {
  if (!resend) {
    console.log(`\n  [DEV] OTP for ${email}: ${code}\n  (RESEND_API_KEY is not set, so no email was sent)\n`);
    return { dev: true };
  }
  const { error } = await resend.emails.send({
    from: FROM,
    to: email,
    ...(process.env.MAIL_REPLY_TO ? { replyTo: process.env.MAIL_REPLY_TO } : {}),
    subject: `${code} is your JobReadyU login code`,
    html: html(code),
    text: `Your JobReadyU login code is ${code}. It expires in 10 minutes.`,
  });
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
