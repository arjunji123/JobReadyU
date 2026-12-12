// The streak share card: one self-contained SVG, so the picture on screen and the downloaded PNG are identical.
// Only system fonts are used, because page fonts are not available inside an SVG that is turned into an image.
// Size is 1200 x 630, the shape LinkedIn, X and WhatsApp show in full.

import { siteUrl } from './certificate.js';

export const CARD_W = 1200;
export const CARD_H = 630;

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const SANS = "'Helvetica Neue', Helvetica, Arial, sans-serif";
const MARK = 'M39 16v25a11.5 11.5 0 0 1-23 0v-1.5M28 25l11-11 11 11'; // the JobReadyU mark, on a 64 grid

// What the number means, so the card can say something true about it.
export const milestone = (n) => (n >= 100 ? 'A hundred days. Respect.' : n >= 50 ? 'Fifty days of showing up.' : n >= 30 ? 'A full month, every day counts.' : n >= 14 ? 'Two weeks strong.' : n >= 7 ? 'A whole week in a row.' : n >= 3 ? 'The habit is forming.' : 'Day by day, it adds up.');

export function streakSvg({ name = '', streak, best, totalDays, week }) {
  const W = CARD_W, H = CARD_H;
  const first = esc(String(name).trim().split(/\s+/)[0] || '');
  const num = String(streak);
  const size = num.length >= 3 ? 210 : 260;
  // seven circles for the week: done (green tick), rest (gold), today (ring), missed or later (dim)
  const dots = (week || []).map((d, i) => {
    const x = 90 + i * 74, y = 505;
    const done = d.state === 'done', rest = d.state === 'rest', today = d.state === 'today';
    const body = done
      ? `<circle cx="${x}" cy="${y}" r="24" fill="url(#g)"/><path d="M${x - 10} ${y + 1}l7 7 13-14" fill="none" stroke="#03140c" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`
      : rest
        ? `<circle cx="${x}" cy="${y}" r="24" fill="#e9cf86" fill-opacity=".18" stroke="#e9cf86" stroke-width="2.5"/><path d="M${x - 9} ${y - 7}h18v6a9 9 0 0 1-18 0zM${x - 6} ${y + 11}h12" fill="none" stroke="#e9cf86" stroke-width="2.5" stroke-linecap="round"/>`
        : today
          ? `<circle cx="${x}" cy="${y}" r="24" fill="none" stroke="#7ee2b4" stroke-width="3" stroke-dasharray="6 6"/>`
          : `<circle cx="${x}" cy="${y}" r="24" fill="#ffffff" fill-opacity=".05" stroke="#ffffff" stroke-opacity=".14" stroke-width="2"/>`;
    return `${body}<text x="${x}" y="${y + 50}" text-anchor="middle" font-family="${SANS}" font-size="16" font-weight="700" fill="#8fb3a3">${esc(d.letter)}</text>`;
  }).join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<defs>
<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#06100c"/><stop offset=".6" stop-color="#0a1f17"/><stop offset="1" stop-color="#0d3326"/></linearGradient>
<radialGradient id="glow" cx=".78" cy=".28" r=".55"><stop offset="0" stop-color="#ff8a3d" stop-opacity=".30"/><stop offset="1" stop-color="#ff8a3d" stop-opacity="0"/></radialGradient>
<radialGradient id="glow2" cx=".1" cy="1" r=".6"><stop offset="0" stop-color="#2bb8ad" stop-opacity=".25"/><stop offset="1" stop-color="#2bb8ad" stop-opacity="0"/></radialGradient>
<linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6fe7b0"/><stop offset="1" stop-color="#1e9e72"/></linearGradient>
<linearGradient id="fo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb347"/><stop offset="1" stop-color="#ff5a36"/></linearGradient>
<linearGradient id="fi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset="1" stop-color="#ffc247"/></linearGradient>
<linearGradient id="num" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#bfe9d6"/></linearGradient>
</defs>
<rect width="${W}" height="${H}" fill="url(#bg)"/><rect width="${W}" height="${H}" fill="url(#glow)"/><rect width="${W}" height="${H}" fill="url(#glow2)"/>
<g fill="none" stroke="#7ee2b4" stroke-opacity=".07" stroke-width="2"><circle cx="930" cy="230" r="170"/><circle cx="930" cy="230" r="250"/><circle cx="930" cy="230" r="330"/><circle cx="930" cy="230" r="410"/></g>
<rect x="22" y="22" width="${W - 44}" height="${H - 44}" rx="28" fill="none" stroke="#7ee2b4" stroke-opacity=".22" stroke-width="2"/>

<g transform="translate(70 62)"><rect width="46" height="46" rx="11" fill="url(#g)"/><g transform="scale(.72)"><path d="${MARK}" fill="none" stroke="#04150e" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></g></g>
<text x="130" y="96" font-family="${SANS}" font-size="32" font-weight="800" letter-spacing="-1" fill="#ffffff">JobReadyU</text>
<text x="${W - 70}" y="94" text-anchor="end" font-family="${SANS}" font-size="17" font-weight="700" letter-spacing="4" fill="#7ee2b4">STUDY STREAK</text>

<g transform="translate(715 128) scale(7.2)"><path fill="url(#fo)" d="M24 1c2.500 10 17 16.500 17 33.500A17 17 0 0 1 7 34.500c0-8.500 4.200-13.800 8.500-17.800 1 5.200 3 8.200 6.200 9.400C20.600 17 21 8.500 24 1z"/><path fill="url(#fi)" d="M24 56c-6.500 0-10.800-4.300-10.800-10.200 0-5.200 3.200-8.400 6.400-11.600 1 3.200 2.200 5.200 4.200 6.400.2-4.200 1.200-7.200 3.200-10.200 3.200 4 7.800 8 7.800 15.400C34.800 51.700 30.500 56 24 56z"/></g>

<text x="76" y="330" font-family="${SANS}" font-size="${size}" font-weight="800" letter-spacing="-8" fill="url(#num)">${num}</text>
<text x="${num.length >= 3 ? 560 : 440}" y="${num.length >= 3 ? 270 : 262}" font-family="${SANS}" font-size="54" font-weight="800" fill="#ffffff">${streak === 1 ? 'day' : 'days'}</text>
<text x="${num.length >= 3 ? 560 : 440}" y="${num.length >= 3 ? 322 : 314}" font-family="${SANS}" font-size="30" font-weight="600" fill="#9bd9bf">in a row</text>

<text x="76" y="402" font-family="${SANS}" font-size="30" font-weight="700" fill="#e9fff5">${first ? `${first} showed up. ` : ''}${esc(milestone(streak))}</text>
<text x="76" y="442" font-family="${SANS}" font-size="22" fill="#8fb3a3">${totalDays} study ${totalDays === 1 ? 'day' : 'days'} so far  ·  best streak ${best}</text>
${dots}
<text x="${W - 70}" y="${H - 60}" text-anchor="end" font-family="${SANS}" font-size="20" font-weight="700" fill="#e9fff5">${esc(siteUrl().replace(/^https?:\/\//, ''))}</text>
<text x="${W - 70}" y="${H - 34}" text-anchor="end" font-family="${SANS}" font-size="15" fill="#8fb3a3">Notes, practice and interview prep for tech roles</text>
</svg>`;
}

export const svgUrl = (svg) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;

// The picture as a PNG file.
export function pngBlob(svg, w = CARD_W, h = CARD_H) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = w; c.height = h;
      c.getContext('2d').drawImage(img, 0, 0, w, h);
      c.toBlob((b) => (b ? resolve(b) : reject(new Error('Could not create the image'))), 'image/png');
    };
    img.onerror = () => reject(new Error('Could not create the image'));
    img.src = svgUrl(svg);
  });
}

export function saveBlob(blob, filename) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}

export const streakPost = ({ streak, totalDays }) => `${streak} ${streak === 1 ? 'day' : 'days'} in a row on JobReadyU. 🔥

${totalDays} study ${totalDays === 1 ? 'day' : 'days'} so far, a lecture, a quiz or an interview question at a time. Small steps every day, towards a tech role.

Preparing for one too? ${siteUrl()}

#JobReadyU #LearningInPublic #100DaysOfCode #SoftwareEngineering #Freshers`;
