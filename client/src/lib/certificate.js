// The certificate template, as one self-contained SVG, so the picture on screen and the downloaded PNG are identical.
// Only system fonts are used, because fonts from the page are not available inside an SVG that is turned into an image.

import qrcode from 'qrcode-generator';

export const CERT_W = 1600;
export const CERT_H = 1131;

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const SERIF = "Georgia, 'Times New Roman', serif";
const SANS = "'Helvetica Neue', Helvetica, Arial, sans-serif";

export const formatDate = (iso) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
export const siteUrl = () => (typeof window !== 'undefined' ? window.location.origin : 'https://jobreadyu.vercel.app');
export const certLink = (id) => `${siteUrl()}/c/${id}`;

// A long name gets a smaller size so it always stays inside the frame.
const nameSize = (n) => (n.length <= 18 ? 108 : n.length <= 26 ? 88 : n.length <= 36 ? 70 : 56);

// A scan-to-verify QR code, drawn as one SVG path.
function qrPath(text, size) {
  const q = qrcode(0, 'M'); q.addData(text); q.make();
  const n = q.getModuleCount(), u = size / n;
  let d = '';
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) d += `M${(c * u).toFixed(2)} ${(r * u).toFixed(2)}h${(u + 0.15).toFixed(2)}v${(u + 0.15).toFixed(2)}h-${(u + 0.15).toFixed(2)}z`;
  return d;
}

// A scalloped rosette edge for the seal.
function rosette(r1, r2, teeth) {
  let d = '';
  for (let i = 0; i < teeth * 2; i++) {
    const a = (Math.PI * i) / teeth, r = i % 2 ? r2 : r1;
    d += `${i ? 'L' : 'M'}${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`;
  }
  return d + 'Z';
}

const MARK = 'M39 16v25a11.5 11.5 0 0 1-23 0v-1.5M28 25l11-11 11 11'; // the JobReadyU mark, on a 64 grid

export function certSvg({ name, role, date, id, lectures, topics, sample = false }) {
  const W = CERT_W, H = CERT_H, cx = W / 2;
  const roleSize = role.length > 30 ? 52 : 62;
  const ns = nameSize(name);
  const corner = (x, y, sx, sy) => `<g transform="translate(${x} ${y}) scale(${sx} ${sy})" fill="none" stroke="#b8923a" stroke-width="3" stroke-linecap="round"><path d="M0 86V14Q0 0 14 0H86"/><path d="M16 70V30Q16 16 30 16H70" stroke-width="1.5"/><circle cx="3" cy="3" r="5" fill="#b8923a" stroke="none"/></g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<defs>
<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fdfdfb"/><stop offset="1" stop-color="#f1f6f2"/></linearGradient>
<linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6fe7b0"/><stop offset="1" stop-color="#1e9e72"/></linearGradient>
<linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e9cf86"/><stop offset=".5" stop-color="#c9a24a"/><stop offset="1" stop-color="#9c7a2c"/></linearGradient>
<linearGradient id="rule" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b8923a" stop-opacity="0"/><stop offset=".5" stop-color="#b8923a"/><stop offset="1" stop-color="#b8923a" stop-opacity="0"/></linearGradient>
</defs>
<rect width="${W}" height="${H}" fill="url(#bg)"/>
<g transform="translate(${cx} 560)" opacity=".05" fill="none" stroke="#0b3b2a" stroke-width="2">${[150, 210, 270, 330, 390, 450].map((r) => `<circle r="${r}"/>`).join('')}</g>
<g transform="translate(${cx - 300} 270) scale(9.4)" opacity=".045"><path d="${MARK}" fill="none" stroke="#0b3b2a" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></g>
<rect x="30" y="30" width="${W - 60}" height="${H - 60}" fill="none" stroke="#0b3b2a" stroke-width="5"/>
<rect x="46" y="46" width="${W - 92}" height="${H - 92}" fill="none" stroke="#0b3b2a" stroke-width="1.5"/>
${corner(70, 70, 1, 1)}${corner(W - 70, 70, -1, 1)}${corner(70, H - 70, 1, -1)}${corner(W - 70, H - 70, -1, -1)}
<g transform="translate(${cx - 168} 112)"><rect width="64" height="64" rx="15" fill="url(#g)"/><path d="${MARK}" fill="none" stroke="#04150e" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></g>
<text x="${cx - 88}" y="158" font-family="${SANS}" font-size="46" font-weight="800" letter-spacing="-1" fill="#0b3b2a">JobReadyU</text>
<text x="${cx}" y="290" text-anchor="middle" font-family="${SERIF}" font-size="50" font-weight="700" letter-spacing="9" fill="#0b3b2a">CERTIFICATE</text>
<rect x="${cx - 230}" y="312" width="460" height="2" fill="url(#rule)"/>
<text x="${cx}" y="350" text-anchor="middle" font-family="${SANS}" font-size="19" font-weight="700" letter-spacing="8" fill="#9c7a2c">OF COMPLETION</text>
<text x="${cx}" y="430" text-anchor="middle" font-family="${SERIF}" font-style="italic" font-size="28" fill="#5d7a6c">This is to certify that</text>
<text x="${cx}" y="${540 + (108 - ns) / 4}" text-anchor="middle" font-family="${SERIF}" font-style="italic" font-weight="700" font-size="${ns}" fill="#0b3b2a">${esc(name)}</text>
<rect x="${cx - 380}" y="574" width="760" height="2" fill="url(#rule)"/>
<text x="${cx}" y="630" text-anchor="middle" font-family="${SERIF}" font-style="italic" font-size="28" fill="#5d7a6c">has successfully completed the learning roadmap for</text>
<text x="${cx}" y="710" text-anchor="middle" font-family="${SANS}" font-size="${roleSize}" font-weight="800" letter-spacing="-1" fill="#0b3b2a">${esc(role)}</text>
<text x="${cx}" y="766" text-anchor="middle" font-family="${SANS}" font-size="22" fill="#5d7a6c">${lectures} lectures across ${topics} topics, with notes, diagrams, code and interview practice</text>
<line x1="150" y1="975" x2="500" y2="975" stroke="#0b3b2a" stroke-width="2"/>
<text x="325" y="948" text-anchor="middle" font-family="${SERIF}" font-style="italic" font-size="34" fill="#0b3b2a">${esc(formatDate(date))}</text>
<text x="325" y="1008" text-anchor="middle" font-family="${SANS}" font-size="16" letter-spacing="4" fill="#5d7a6c">DATE OF ISSUE</text>
<g transform="translate(${cx} 930)"><path d="${rosette(66, 58, 40)}" fill="url(#gold)"/><circle r="52" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="2"/><circle r="45" fill="#0b3b2a"/>
<g transform="translate(-20 -20) scale(.62)"><path d="${MARK}" fill="none" stroke="#e9cf86" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></g></g>
<g transform="translate(1120 862)"><rect x="-8" y="-8" width="124" height="124" fill="#fff" stroke="#c9ddd2" stroke-width="1.5"/><path d="${qrPath(certLink(id), 108)}" fill="#0b3b2a"/></g>
<text x="1268" y="900" font-family="${SANS}" font-size="15" letter-spacing="3" fill="#5d7a6c">CERTIFICATE NO.</text>
<text x="1268" y="932" font-family="'Courier New', monospace" font-size="26" font-weight="700" fill="#0b3b2a">${esc(id)}</text>
<text x="1268" y="964" font-family="${SANS}" font-size="15" fill="#5d7a6c">Scan the code to verify this certificate</text>
<text x="1268" y="986" font-family="${SANS}" font-size="15" font-weight="700" fill="#0b3b2a">${esc(siteUrl().replace(/^https?:\/\//, ''))}</text>
${sample ? `<g transform="rotate(-18 800 565)"><text x="800" y="600" text-anchor="middle" font-family="${SANS}" font-size="190" font-weight="800" letter-spacing="14" fill="#0b3b2a" fill-opacity=".07">SAMPLE</text></g>` : ''}
</svg>`;
}

export const svgUrl = (svg) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;

export function downloadPng(svg, filename) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = CERT_W; c.height = CERT_H;
      c.getContext('2d').drawImage(img, 0, 0, CERT_W, CERT_H);
      c.toBlob((blob) => {
        if (!blob) return reject(new Error('Could not create the image'));
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob); a.download = filename;
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 4000);
        resolve();
      }, 'image/png');
    };
    img.onerror = () => reject(new Error('Could not create the image'));
    img.src = svgUrl(svg);
  });
}

// The post people share. It names JobReadyU and links to the certificate, which also gives the preview card on LinkedIn.
export function postText({ role, id, lectures, topics }) {
  const tag = role.replace(/[^A-Za-z0-9]/g, '');
  return `I just completed the ${role} roadmap on JobReadyU! 🎓

${lectures} lectures across ${topics} topics, with notes, diagrams and code, one small step at a time.

What helped most: a clear finish line for the role, short lectures, and interview questions with answers from Big Tech, product companies, service firms and startups.

My certificate (you can verify it): ${certLink(id)}

Preparing for a tech role? Start with a roadmap at ${siteUrl()}

#JobReadyU #${tag} #LearningInPublic #SoftwareEngineering #CareerGrowth #Freshers`;
}

export const linkedinShareUrl = (text) => `https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(text)}`;

// LinkedIn's own "add a licence or certification" form, filled in.
export function linkedinProfileUrl({ role, id, issuedAt }) {
  const d = new Date(issuedAt);
  const q = new URLSearchParams({
    startTask: 'CERTIFICATION_NAME', name: `${role} Roadmap`, organizationName: 'JobReadyU',
    issueYear: String(d.getFullYear()), issueMonth: String(d.getMonth() + 1), certId: id, certUrl: certLink(id),
  });
  return `https://www.linkedin.com/profile/add?${q}`;
}

// For the dashboard: how close the chosen role is to a certificate.
export function roleProgress(field, topicById, done) {
  const topics = (field?.topics || []).map((id) => topicById[id]).filter((t) => t?.available);
  const keys = topics.flatMap((t) => t.lectures.map((l) => `${t.id}/${l.id}`));
  const n = keys.filter((k) => done.has(k)).length;
  return { done: n, total: keys.length, complete: keys.length > 0 && n === keys.length };
}
