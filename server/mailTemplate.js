// Login code email. Built with tables, inline styles and solid colours (no gradients, images or web
// fonts that mail apps strip), so the code stays readable in light and dark mode.
const APP_URL = process.env.APP_URL || 'https://jobreadyu.vercel.app';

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
  ['Know how far is enough', 'A roadmap for the role you want, with a clear finish line.'],
  ['Make it yours', 'Save lectures, write your own notes and skip what you already know.'],
];

const FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";

export function otpEmail(code, pick = Math.floor(Math.random() * NOTES.length)) {
  const [headline, line] = NOTES[pick % NOTES.length];

  const inside = INSIDE.map(([title, text], i) => `
    <tr>
      <td width="34" valign="top" style="padding:0 0 18px">
        <div style="width:26px;height:26px;border-radius:13px;background-color:#d9f6e8;color:#0b5c3b;font:700 13px/26px ${FONT};text-align:center">${i + 1}</div>
      </td>
      <td valign="top" style="padding:2px 0 18px 8px;font-family:${FONT}">
        <div style="font-size:15px;font-weight:700;color:#10231b;line-height:1.4">${title}</div>
        <div style="font-size:14px;color:#52655c;line-height:1.55">${text}</div>
      </td>
    </tr>`).join('');

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>Your JobReadyU login code</title>
</head>
<body style="margin:0;padding:0;background-color:#eef4f1">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${headline} Your code is ${code} and it works for 10 minutes.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#eef4f1" style="background-color:#eef4f1">
<tr><td align="center" style="padding:28px 12px">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:520px">

    <tr><td bgcolor="#0b2a1e" style="background-color:#0b2a1e;border-radius:20px 20px 0 0;padding:30px 28px 32px;font-family:${FONT}">
      <div style="font-size:21px;font-weight:800;color:#ffffff;letter-spacing:-.5px">JobReadyU</div>
      <div style="font-size:27px;line-height:1.25;font-weight:800;color:#ffffff;letter-spacing:-.5px;margin-top:26px">${headline}</div>
      <div style="font-size:15px;line-height:1.6;color:#a9e6c9;margin-top:10px">${line}</div>
    </td></tr>

    <tr><td bgcolor="#ffffff" style="background-color:#ffffff;padding:30px 28px 8px;font-family:${FONT}">
      <div style="font-size:15px;color:#52655c;text-align:center">Your login code</div>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:12px">
        <tr><td align="center" bgcolor="#e6f9f0" style="background-color:#e6f9f0;border:2px dashed #1f9d6a;border-radius:16px;padding:20px 8px">
          <div style="font-family:'SFMono-Regular',Consolas,'Courier New',monospace;font-size:40px;line-height:1.2;font-weight:700;letter-spacing:8px;padding-left:8px;color:#063d27">${code}</div>
        </td></tr>
      </table>
      <div style="font-size:13px;color:#52655c;text-align:center;margin-top:12px">Valid for <b style="color:#10231b">10 minutes</b>. Never share it with anyone.</div>
    </td></tr>

    <tr><td bgcolor="#ffffff" style="background-color:#ffffff;padding:26px 28px 6px;font-family:${FONT}">
      <div style="border-top:1px solid #e2ebe6;padding-top:24px;font-size:17px;font-weight:800;color:#10231b;margin-bottom:18px">What is waiting for you inside</div>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${inside}
      </table>
    </td></tr>

    <tr><td bgcolor="#ffffff" align="center" style="background-color:#ffffff;padding:2px 28px 30px;font-family:${FONT}">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0">
        <tr><td bgcolor="#127a50" style="background-color:#127a50;border-radius:12px">
          <a href="${APP_URL}/login" style="display:inline-block;padding:14px 30px;font:700 15px ${FONT};color:#ffffff;text-decoration:none">Continue learning</a>
        </td></tr>
      </table>
      <div style="margin-top:24px;padding:16px 18px;background-color:#fff7e6;border-radius:14px;font-family:Georgia,'Times New Roman',serif;font-style:italic;font-size:16px;line-height:1.55;color:#6b4a0b">
        Try this today: finish just one lecture, then explain it to someone in your own words.
      </div>
    </td></tr>

    <tr><td bgcolor="#f7faf8" style="background-color:#f7faf8;border-radius:0 0 20px 20px;padding:20px 28px;font-family:${FONT};font-size:12.5px;line-height:1.6;color:#6c7d75;text-align:center">
      Missing a topic, language or role? Tell us from the Feedback option inside the app.<br>
      If you did not ask for this code, you can safely ignore this email.
    </td></tr>

  </table>
</td></tr>
</table>
</body>
</html>`;

  const text = [
    headline, line, '',
    `Your JobReadyU login code is ${code}. It expires in 10 minutes. Never share it with anyone.`, '',
    'What is waiting for you inside:',
    ...INSIDE.map(([t, d]) => `- ${t}: ${d}`), '',
    `Continue learning: ${APP_URL}/login`, '',
    'If you did not ask for this code, you can safely ignore this email.',
  ].join('\n');

  return { subject: `${code} is your JobReadyU login code`, html, text };
}
