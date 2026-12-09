// The certificate template, as one self-contained SVG, so the picture on screen and the downloaded PNG are identical.
// Only system fonts are used, because fonts from the page are not available inside an SVG that is turned into an image.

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

export function certSvg({ name, role, date, id, lectures, topics, sample = false }) {
  const stat = (x, big, small) => `<text x="${x}" y="826" text-anchor="middle" font-family="${SERIF}" font-size="54" font-weight="700" fill="#0b3b2a">${esc(big)}</text><text x="${x}" y="864" text-anchor="middle" font-family="${SANS}" font-size="19" letter-spacing="3" fill="#5d7a6c">${esc(small)}</text>`;
  const roleSize = role.length > 30 ? 46 : 56;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${CERT_W} ${CERT_H}" width="${CERT_W}" height="${CERT_H}">
<defs>
<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbfdfb"/><stop offset="1" stop-color="#eef6f1"/></linearGradient>
<linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6fe7b0"/><stop offset="1" stop-color="#1e9e72"/></linearGradient>
<linearGradient id="band" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0b3b2a"/><stop offset="1" stop-color="#1e9e72"/></linearGradient>
<radialGradient id="seal" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#8ff0c4"/><stop offset="1" stop-color="#14805c"/></radialGradient>
</defs>
<rect width="${CERT_W}" height="${CERT_H}" fill="url(#bg)"/>
<rect x="34" y="34" width="${CERT_W - 68}" height="${CERT_H - 68}" rx="18" fill="none" stroke="#0b3b2a" stroke-width="3"/>
<rect x="52" y="52" width="${CERT_W - 104}" height="${CERT_H - 104}" rx="10" fill="none" stroke="#3ecf8e" stroke-width="1.5" stroke-dasharray="2 7" stroke-linecap="round"/>
<rect x="34" y="34" width="${CERT_W - 68}" height="14" rx="7" fill="url(#band)"/>
<g transform="translate(90 96)"><rect width="84" height="84" rx="20" fill="url(#g)"/><path d="M51.100 21v32.800a15 15 0 0 1-30 0v-2M36.700 32.800l14.400-14.400 14.400 14.400" fill="none" stroke="#04150e" stroke-width="10.500" stroke-linecap="round" stroke-linejoin="round" transform="translate(2 2) scale(.98)"/></g>
<text x="196" y="150" font-family="${SANS}" font-size="44" font-weight="800" letter-spacing="-1" fill="#0b3b2a">JobReadyU</text>
<text x="196" y="178" font-family="${SANS}" font-size="17" letter-spacing="3" fill="#5d7a6c">LEARN. PRACTISE. GET HIRED.</text>
<text x="${CERT_W / 2}" y="318" text-anchor="middle" font-family="${SANS}" font-size="24" font-weight="700" letter-spacing="10" fill="#1e9e72">CERTIFICATE OF COMPLETION</text>
<text x="${CERT_W / 2}" y="392" text-anchor="middle" font-family="${SERIF}" font-style="italic" font-size="30" fill="#5d7a6c">This is to certify that</text>
<text x="${CERT_W / 2}" y="${506 + (108 - nameSize(name)) / 4}" text-anchor="middle" font-family="${SERIF}" font-style="italic" font-weight="700" font-size="${nameSize(name)}" fill="#0b3b2a">${esc(name)}</text>
<rect x="430" y="540" width="740" height="3" rx="1.5" fill="url(#g)"/>
<text x="${CERT_W / 2}" y="606" text-anchor="middle" font-family="${SERIF}" font-style="italic" font-size="30" fill="#5d7a6c">has successfully completed the learning roadmap for</text>
<text x="${CERT_W / 2}" y="688" text-anchor="middle" font-family="${SANS}" font-size="${roleSize}" font-weight="800" letter-spacing="-1" fill="#0b3b2a">${esc(role)}</text>
<text x="${CERT_W / 2}" y="740" text-anchor="middle" font-family="${SANS}" font-size="22" fill="#5d7a6c">with in-depth notes, diagrams, code and interview practice</text>
${stat(560, String(lectures), 'LECTURES')}${stat(800, String(topics), 'TOPICS')}${stat(1040, '100%', 'COMPLETE')}
<line x1="680" y1="796" x2="680" y2="866" stroke="#c9ddd2" stroke-width="2"/><line x1="920" y1="796" x2="920" y2="866" stroke="#c9ddd2" stroke-width="2"/>
<line x1="150" y1="990" x2="560" y2="990" stroke="#0b3b2a" stroke-width="2"/>
<text x="355" y="1030" text-anchor="middle" font-family="${SANS}" font-size="20" letter-spacing="3" fill="#5d7a6c">ISSUED ${esc(formatDate(date).toUpperCase())}</text>
<text x="355" y="966" text-anchor="middle" font-family="${SERIF}" font-style="italic" font-size="38" fill="#0b3b2a">JobReadyU</text>
<g transform="translate(${CERT_W / 2} 960)"><circle r="74" fill="url(#seal)"/><circle r="64" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="2.5" stroke-dasharray="3 6"/>
<path d="M-26 2 -8 20 28 -20" fill="none" stroke="#04150e" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></g>
<text x="1045" y="966" text-anchor="middle" font-family="${SANS}" font-size="16" letter-spacing="3" fill="#5d7a6c">CERTIFICATE ID</text>
<text x="1045" y="1004" text-anchor="middle" font-family="'Courier New', monospace" font-size="34" font-weight="700" fill="#0b3b2a">${esc(id)}</text>
<text x="1045" y="1036" text-anchor="middle" font-family="${SANS}" font-size="17" fill="#5d7a6c">Verify at ${esc(siteUrl().replace(/^https?:\/\//, ''))}/c/${esc(id)}</text>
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
