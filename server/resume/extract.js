// Turns an uploaded file into text plus the facts a parser would trip over: columns, tables, images,
// clickable links, odd symbols. Nothing is stored; the file only lives in memory while we read it.
import mammoth from 'mammoth';

export const MAX_BYTES = 4 * 1024 * 1024;
const MAX_PAGES = 6;
const MAX_CHARS = 60000;

let pdfjsPromise;
// pdf.js normally finds its worker file by a computed path, which a serverless bundle leaves out. Importing it by name here
// makes sure it ships, and handing it over directly skips the lookup.
const pdfjs = () => (pdfjsPromise ||= (async () => {
  const [lib, worker] = await Promise.all([import('pdfjs-dist/legacy/build/pdf.mjs'), import('pdfjs-dist/legacy/build/pdf.worker.mjs')]);
  globalThis.pdfjsWorker ||= worker;
  return lib;
})());

const isPdf = (b) => b.length > 4 && b.slice(0, 4).toString('latin1') === '%PDF';
const isZip = (b) => b.length > 4 && b[0] === 0x50 && b[1] === 0x4b;

export class FileError extends Error { constructor(message, detail) { super(message); this.detail = detail; } }

const clean = (s) => s.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').replace(/ /g, ' ').replace(/[ \t]+/g, ' ');

// Items sit on the same line when their baselines are close. Gaps wider than a few spaces start a new segment.
function toRows(items) {
  const rows = [];
  for (const it of items) {
    if (!it.str.trim()) continue;
    const y = it.y;
    let row = rows.find((r) => Math.abs(r.y - y) <= Math.max(2.5, it.h * 0.35));
    if (!row) rows.push((row = { y, h: it.h, items: [] }));
    row.items.push(it);
  }
  rows.sort((a, b) => b.y - a.y);
  for (const r of rows) {
    r.items.sort((a, b) => a.x - b.x);
    const segs = [];
    for (const it of r.items) {
      const last = segs[segs.length - 1];
      const gap = last ? it.x - (last.x + last.w) : 0;
      if (last && gap < Math.max(9, it.h * 0.9)) { last.text += (gap > it.h * 0.2 ? ' ' : '') + it.str; last.w = it.x + it.w - last.x; }
      else segs.push({ x: it.x, w: it.w, text: it.str });
    }
    r.segs = segs.map((s) => ({ ...s, text: s.text.trim() })).filter((s) => s.text);
  }
  return rows.filter((r) => r.segs.length);
}

// A real second column is running text that starts at about the same x on several rows, with a gap before it.
// Dates and places pushed to the right margin are short and end at the margin, so they do not count.
const DATEISH = /^[\w. ,/-]*\b(19|20)\d{2}\b[\w. ,/-]*$|^(present|current|ongoing)$/i;
function findColumns(pages) {
  let hits = 0, multiRows = 0, rowsTotal = 0;
  for (const pg of pages) {
    const maxRight = Math.max(0, ...pg.rows.map((r) => { const l = r.segs[r.segs.length - 1]; return l.x + l.w; }));
    const starts = new Map();
    for (const r of pg.rows) {
      rowsTotal++;
      if (r.segs.length > 1) multiRows++;
      r.segs.slice(1).forEach((s, i) => {
        const prev = r.segs[i];
        const atMargin = s.x + s.w >= maxRight - 8 && s.text.length <= 30;
        if (s.text.length >= 8 && s.x > pg.width * 0.25 && prev.x + prev.w < s.x - 12 && !atMargin && !DATEISH.test(s.text)) {
          const k = Math.round(s.x / 12);
          starts.set(k, (starts.get(k) || 0) + 1);
        }
      });
    }
    for (const n of starts.values()) if (n >= 3) hits += n;
  }
  return hits >= 3 && hits / Math.max(1, rowsTotal) > 0.14;
}

async function readPdf(buf) {
  const lib = await pdfjs();
  let doc, last;
  // Some files only open with gentler settings, so try a few before giving up.
  for (const opts of [{ useSystemFonts: true, disableFontFace: true }, { disableFontFace: true }, { stopAtErrors: false, disableFontFace: true, isEvalSupported: false, useWorkerFetch: false }]) {
    try { doc = await lib.getDocument({ data: new Uint8Array(buf), isEvalSupported: false, verbosity: 0, ...opts }).promise; break; } catch (e) { last ||= e; if (/password/i.test(e?.message || '')) throw new FileError('This PDF is password protected. Remove the password and try again.'); }
  }
  if (!doc) {
    console.error('[resume] pdf open failed:', last?.name, last?.message);
    throw new FileError('We could not read this PDF. Export it again from Word, Google Docs or Canva and retry.', `${last?.name || 'Error'}: ${String(last?.message || '').slice(0, 160)}`);
  }
  const total = doc.numPages;
  const pages = [], links = new Set(), fonts = new Set();
  let images = 0;
  for (let n = 1; n <= Math.min(total, MAX_PAGES); n++) {
    const page = await doc.getPage(n);
    const view = page.view, width = view[2] - view[0], height = view[3] - view[1];
    const tc = await page.getTextContent();
    const items = tc.items.filter((i) => typeof i.str === 'string').map((i) => ({ str: clean(i.str), x: i.transform[4], y: i.transform[5], w: i.width, h: Math.abs(i.transform[3]) || i.height || 10, font: i.fontName }));
    items.forEach((i) => fonts.add(i.font));
    for (const a of await page.getAnnotations()) if (a.url) links.add(a.url);
    try {
      const ops = await page.getOperatorList();
      const O = lib.OPS;
      images += ops.fnArray.filter((f) => f === O.paintImageXObject || f === O.paintInlineImageXObject || f === O.paintImageMaskXObject).length;
    } catch { /* not essential */ }
    pages.push({ width, height, rows: toRows(items) });
  }
  const columns = findColumns(pages);
  // What a simple parser reads: every row left to right, so columns come out interleaved.
  const lines = [];
  pages.forEach((pg, pi) => pg.rows.forEach((r) => { const l = r.segs[r.segs.length - 1]; lines.push({ text: r.segs.map((s) => s.text).join('   '), page: pi + 1, size: r.h, x: r.segs[0].x, right: l.x + l.w, width: pg.width }); }));
  const words = lines.reduce((n, l) => n + l.text.split(/\s+/).length, 0);
  return { type: 'pdf', pages: total, lines, links: [...links], columns, tables: 0, images, fonts: fonts.size, scanned: words < 25 && images > 0, textWords: words };
}

async function readDocx(buf) {
  let raw, html;
  try {
    [raw, html] = await Promise.all([mammoth.extractRawText({ buffer: buf }), mammoth.convertToHtml({ buffer: buf })]);
  } catch {
    throw new FileError('We could not read this Word file. Save it as .docx (not .doc) and try again.');
  }
  const lines = raw.value.split(/\r?\n/).map(clean).filter((l) => l.trim()).map((text) => ({ text, page: 1, size: 0, x: 0 }));
  const h = html.value;
  const links = [...h.matchAll(/<a [^>]*href="([^"]+)"/g)].map((m) => m[1]);
  const tables = (h.match(/<table/g) || []).length;
  const images = (h.match(/<img/g) || []).length;
  const words = raw.value.split(/\s+/).filter(Boolean).length;
  return { type: 'docx', pages: Math.max(1, Math.ceil(words / 520)), lines, links, columns: false, tables, images, fonts: 0, scanned: false, textWords: words };
}

export function fromText(text) {
  const lines = String(text || '').split(/\r?\n/).map(clean).filter((l) => l.trim()).map((t) => ({ text: t.trim(), page: 1, size: 0, x: 0 }));
  const words = lines.reduce((n, l) => n + l.text.split(/\s+/).length, 0);
  return { type: 'text', pages: Math.max(1, Math.ceil(words / 520)), lines, links: [], columns: false, tables: 0, images: 0, fonts: 0, scanned: false, textWords: words };
}

export async function extract(buf, name = '') {
  if (!buf?.length) throw new FileError('The file is empty.');
  if (buf.length > MAX_BYTES) throw new FileError('This file is larger than 4 MB. Export a smaller PDF.');
  let r;
  if (isPdf(buf)) r = await readPdf(buf);
  else if (isZip(buf) && /\.docx$/i.test(name || '.docx')) r = await readDocx(buf);
  else if (/\.doc$/i.test(name)) throw new FileError('Old .doc files are not supported. Save as .docx or PDF.');
  else throw new FileError('Upload a PDF or a Word (.docx) file, or paste the text.');
  let used = 0;
  r.lines = r.lines.filter((l) => (used += l.text.length + 1) <= MAX_CHARS);
  return r;
}
