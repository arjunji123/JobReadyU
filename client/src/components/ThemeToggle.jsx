import { setTheme, useTheme } from '../lib/theme.js';
import { Sun, Moon } from './Icons.jsx';

export default function ThemeToggle({ className = '', size = 18 }) {
  const light = useTheme() === 'light';
  const label = light ? 'Switch to dark theme' : 'Switch to light theme';
  return (
    <button type="button" className={`theme-btn ${className}`} onClick={() => setTheme(light ? 'dark' : 'light')} aria-label={label} title={label}>
      {light ? <Moon size={size} /> : <Sun size={size} />}
    </button>
  );
}
