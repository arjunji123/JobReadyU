import { useSyncExternalStore } from 'react';

// The saved choice is applied by a small script in index.html before the first paint.
const KEY = 'jru_theme';
const BAR = { dark: '#060807', light: '#f3f7f5' };
const listeners = new Set();
const current = () => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');

function apply(theme) {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', BAR[theme]);
  listeners.forEach((fn) => fn());
}

export function setTheme(theme) {
  try { localStorage.setItem(KEY, theme); } catch { /* private mode */ }
  apply(theme);
}

// Keep other open tabs in step.
window.addEventListener('storage', (e) => { if (e.key === KEY) apply(e.newValue === 'light' ? 'light' : 'dark'); });

const subscribe = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };
export const useTheme = () => useSyncExternalStore(subscribe, current);
