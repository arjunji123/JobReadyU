import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { useStore } from '../lib/store.jsx';
import { linkedinShareUrl } from '../lib/certificate.js';
import { streakSvg, svgUrl, pngBlob, saveBlob, streakPost } from '../lib/shareCard.js';
import { Check, Copy, X, Arrow } from './Icons.jsx';

// "Share my streak": a picture made on the spot from the real streak, a ready-to-post caption, and the ways to send them.
export default function ShareStreak({ open, onClose }) {
  const { user, habit: h } = useStore();
  const [withName, setWithName] = useState(true);
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);

  const svg = useMemo(() => h && streakSvg({ name: withName ? user?.name : '', streak: h.streak, best: h.best, totalDays: h.totalDays, week: h.week }), [h, user?.name, withName]);
  const post = h ? streakPost(h) : '';
  const file = () => pngBlob(svg).then((b) => new File([b], `JobReadyU-${h.streak}-day-streak.png`, { type: 'image/png' }));
  useEffect(() => { if (!open) return; setNote(''); const k = (e) => { if (e.key === 'Escape') { e.stopPropagation(); onClose(); } }; window.addEventListener('keydown', k, true); return () => window.removeEventListener('keydown', k, true); }, [open]); // eslint-disable-line
  if (!open || !h) return null;

  const say = (t) => { setNote(t); setTimeout(() => setNote(''), 2600); };
  const copy = async () => {
    try { await navigator.clipboard.writeText(post); say('Caption copied'); } catch { say('Could not copy. Select the text and copy it.'); }
  };
  const download = async () => { setBusy(true); try { saveBlob(await file(), `JobReadyU-${h.streak}-day-streak.png`); say('Image saved'); } catch (e) { say(e.message); } setBusy(false); };
  // On a phone the share sheet can carry the picture itself; elsewhere LinkedIn takes the text and you attach the saved image.
  const canShare = typeof navigator !== 'undefined' && !!navigator.canShare && navigator.canShare({ files: [new File([''], 'a.png', { type: 'image/png' })] });
  const share = async () => { setBusy(true); try { await navigator.share({ files: [await file()], text: post }); } catch (e) { if (e.name !== 'AbortError') say('Sharing did not work here. Download the image instead.'); } setBusy(false); };
  const linkedin = async () => { try { await navigator.clipboard.writeText(post); } catch { /* the text is in the link too */ } window.open(linkedinShareUrl(post), '_blank', 'noopener'); say('LinkedIn opened. Attach the saved image to your post.'); };

  return createPortal(
    <div className="ss-root" role="dialog" aria-modal="true" aria-label="Share your streak">
      <div className="ss-back" onClick={onClose} />
      <div className="ss">
        <button className="x" onClick={onClose} aria-label="Close"><X size={18} /></button>
        <h3>Share your streak</h3>
        <p className="muted">A picture of your real streak, ready for LinkedIn, WhatsApp or X.</p>
        <img className="ss-img" src={svgUrl(svg)} alt={`${h.streak} day study streak card`} width="1200" height="630" />
        <label className="ss-opt"><input type="checkbox" checked={withName} onChange={(e) => setWithName(e.target.checked)} /> Show my first name on the picture</label>
        <div className="ss-btns">
          <button className="btn" onClick={download} disabled={busy}>Download image</button>
          {canShare && <button className="btn" onClick={share} disabled={busy}>Share…</button>}
          <button className="btn ghost" onClick={linkedin}>Post on LinkedIn <Arrow size={15} /></button>
          <button className="btn ghost" onClick={copy}><Copy size={14} /> Copy caption</button>
        </div>
        <details className="ss-cap"><summary>See the caption</summary><pre>{post}</pre></details>
        {note && <p className="ss-note" role="status"><Check size={14} /> {note}</p>}
      </div>
    </div>,
    document.body,
  );
}
