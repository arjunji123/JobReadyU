import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { api } from './api.js';

const Ctx = createContext(null);
export const useStore = () => useContext(Ctx);

export function Store({ children }) {
  const [user, setUser] = useState(undefined); // undefined = loading, null = logged out
  const [catalog, setCatalog] = useState(null);
  const [progress, setProgress] = useState({ done: [], bookmarks: [], last: null, streak: 0 });

  useEffect(() => { api.get('/api/catalog').then(setCatalog).catch(() => setCatalog({ categories: [], fields: [], topics: [] })); }, []);

  const loadProgress = useCallback(() => api.get('/api/progress').then(setProgress).catch(() => {}), []);

  useEffect(() => {
    api.get('/api/me').then((r) => setUser(r.user)).catch(() => setUser(null));
  }, []);
  useEffect(() => { if (user) loadProgress(); }, [user?.id, loadProgress]);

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
      user, setUser, catalog, progress, done, marks, topicById, topicProgress, loadProgress,
      async setDone(tid, lid, on) {
        const k = `${tid}/${lid}`;
        setProgress((p) => ({ ...p, done: on ? [...new Set([...p.done, k])] : p.done.filter((x) => x !== k) }));
        await api.post('/api/progress', { topicId: tid, lectureId: lid, done: on });
        loadProgress();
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
      async logout() { await api.post('/api/auth/logout'); setUser(null); setProgress({ done: [], bookmarks: [], last: null, streak: 0 }); },
    };
  }, [user, catalog, progress, loadProgress]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
