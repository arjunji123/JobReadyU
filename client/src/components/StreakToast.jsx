import { useEffect } from 'react';
import Flame from './Flame.jsx';

// A short celebration when a study day is added to the streak. Lives outside the pages so it survives navigation.
export default function StreakToast({ toast, onClose }) {
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(onClose, 5200);
    return () => clearTimeout(t);
  }, [toast?.id]);
  if (!toast) return null;
  const left = Math.max(0, toast.goal - toast.count);
  return (
    <div className="sk-toast" role="status" key={toast.id} onClick={onClose}>
      <span className="sk-toast-f"><Flame size={30} /></span>
      <div>
        <b>{toast.streak > 1 ? `${toast.streak}-day streak!` : 'Day 1 is in the books!'}</b>
        <small>{toast.goalMet ? 'Weekly goal reached. Take a bow.' : left ? `${toast.count} of ${toast.goal} study days this week. ${left} to go.` : `${toast.count} study days this week.`}</small>
      </div>
    </div>
  );
}
