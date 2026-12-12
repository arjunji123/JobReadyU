import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { api } from './api.js';
import StreakToast from '../components/StreakToast.jsx';

const Ctx = createContext(null);
export const useStore = () => useContext(Ctx);

export function Store({ children }) {
  const [user, setUser] = useState(undefined); // undefined = loading, null = logged out
  const [catalog, setCatalog] = useState(null);
  const [progress, setProgress] = useState({ done: [], bookmarks: [], last: null, streak: 0 });

  const [iv, setIv] = useState(null);        // company interview questions: index plus this learner's marks
  const ivLoading = useRef(false);
  const [habit, setHabit] = useState(null);   // study streak, week strip and reminder settings
  const [toast, setToast] = useState(null);
  const [pulse, setPulse] = useState(0);      // goes up every time the study data is refreshed, so today's plan can follow
  const habitRef = useRef(null);
  const tz = useMemo(() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch { return ''; } }, []);

  useEffect(() => { api.get('/api/catalog').then(setCatalog).catch(() => setCatalog({ categories: [], fields: [], topics: [] })); }, []);

  const loadProgress = useCallback(() => api.get('/api/progress').then(setProgress).catch(() => {}), []);

  // Loads the streak. With `celebrate`, a streak that just ticked up today also pops a small toast.
  const loadHabit = useCallback(async (celebrate = false) => {
    try {
      const h = await api.get(`/api/streak?tz=${encodeURIComponent(tz)}`);
      const before = habitRef.current;
      habitRef.current = h;
      setHabit(h);
      setPulse((n) => n + 1);
      if (celebrate && before && !before.todayDone && h.todayDone) setToast({ id: Date.now(), streak: h.streak, count: h.weekCount, goal: h.goal, goalMet: h.goalMet && !before.goalMet });
    } catch { /* the streak is a nicety, never block learning */ }
  }, [tz]);

  const loadInterview = useCallback(() => {
    if (ivLoading.current) return;
    ivLoading.current = true;
    api.get('/api/interview').then(setIv).catch(() => { ivLoading.current = false; });
  }, []);

  useEffect(() => {
    api.get('/api/me').then((r) => setUser(r.user)).catch(() => setUser(null));
  }, []);
  useEffect(() => { if (user) loadProgress(); }, [user?.id, loadProgress]);
  useEffect(() => {
    if (!user) return;
    loadHabit();
    const wake = () => document.visibilityState === 'visible' && loadHabit(); // a new day may have started while the tab slept
    document.addEventListener('visibilitychange', wake);
    return () => document.removeEventListener('visibilitychange', wake);
  }, [user?.id, loadHabit]);

  const value = useMemo(() => {
    const done = new Set(progress.done);
    const marks = new Set(progress.bookmarks);
    const topicById = Object.fromEntries((catalog?.topics || []).map((t) => [t.id, t]));
    const topicProgress = (tid) => {
      const t = topicById[tid];
      const total = t?.lectures.length || 0;
      const d = t ? t.lectures.filter((l) => done.has(`${tid}/${l.id}`)).length : 0;
      return { done: d, total, pct: total ? Math.round((d / total) * 100) : 0 };
    };
    return {
      user, setUser, catalog, progress, done, marks, topicById, topicProgress, loadProgress, habit, loadHabit, pulse, iv, loadInterview,
      async setDone(tid, lid, on) {
        const k = `${tid}/${lid}`;
        setProgress((p) => ({ ...p, done: on ? [...new Set([...p.done, k])] : p.done.filter((x) => x !== k) }));
        await api.post('/api/progress', { topicId: tid, lectureId: lid, done: on });
        loadProgress();
        loadHabit(on);
      },
      // patch: { state: 'nailed' | 'revise' | null, saved: bool }. Marking a question counts as a study day.
      async markQuestion(qid, patch) {
        setIv((d) => d && { ...d, status: { ...d.status, [qid]: { state: null, saved: false, ...d.status[qid], ...patch } } });
        try { await api.put(`/api/interview/q/${qid}`, patch); loadHabit(!!patch.state); }
        catch { ivLoading.current = false; loadInterview(); }
      },
      async saveHabit(patch) {
        const h = await api.put('/api/habit', patch);
        habitRef.current = h;
        setHabit(h);
        return h;
      },
      async setBookmark(tid, lid, on) {
        const k = `${tid}/${lid}`;
        setProgress((p) => ({ ...p, bookmarks: on ? [...new Set([...p.bookmarks, k])] : p.bookmarks.filter((x) => x !== k) }));
        await api.post('/api/bookmarks', { topicId: tid, lectureId: lid, on });
      },
      async toggleSkip(tid) {
        const skipped = user.skipped.includes(tid) ? user.skipped.filter((x) => x !== tid) : [...user.skipped, tid];
        setUser({ ...user, skipped });
        try { setUser((await api.put('/api/me', { skipped })).user); } catch { setUser(user); }
      },
      async logout() { await api.post('/api/auth/logout'); setUser(null); setHabit(null); setIv(null); ivLoading.current = false; habitRef.current = null; setProgress({ done: [], bookmarks: [], last: null, streak: 0 }); },
    };
  }, [user, catalog, progress, loadProgress, habit, loadHabit, pulse, iv, loadInterview]);

  return <Ctx.Provider value={value}>{children}<StreakToast toast={toast} onClose={() => setToast(null)} /></Ctx.Provider>;
}
