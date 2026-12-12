import { useEffect, useState } from 'react';
import Flame from './Flame.jsx';
import ShareStreak from './ShareStreak.jsx';

const MILESTONES = new Set([3, 7, 14, 21, 30, 50, 75, 100, 150, 200, 365]);

// A short celebration when a study day is added to the streak. Lives outside the pages so it survives navigation.
// On a milestone it offers the share card.
export default function StreakToast({ toast, onClose }) {
  const [share, setShare] = useState(false);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(onClose, MILESTONES.has(toast.streak) ? 9000 : 5200);
    return () => clearTimeout(t);
  }, [toast?.id]); // eslint-disable-line
  const left = toast ? Math.max(0, toast.goal - toast.count) : 0;
  const big = toast && MILESTONES.has(toast.streak);
  return (
    <>
      {toast && (
        <div className="sk-toast" role="status" key={toast.id} onClick={onClose}>
          <span className="sk-toast-f"><Flame size={30} /></span>
          <div>
            <b>{toast.streak > 1 ? `${toast.streak}-day streak!` : 'Day 1 is in the books!'}</b>
            <small>{toast.goalMet ? 'Weekly goal reached. Take a bow.' : left ? `${toast.count} of ${toast.goal} study days this week. ${left} to go.` : `${toast.count} study days this week.`}</small>
            {big && <button type="button" className="sk-toast-share" onClick={(e) => { e.stopPropagation(); setShare(true); onClose(); }}>Share this</button>}
          </div>
        </div>
      )}
      <ShareStreak open={share} onClose={() => setShare(false)} />
    </>
  );
}
