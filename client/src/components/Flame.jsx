import { useId } from 'react';

// The streak flame. `state` is "lit" (studied today), "warm" (streak alive, today still open) or "out" (no streak).
export default function Flame({ size = 44, state = 'lit' }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg className={`flame ${state}`} width={size} height={size * 1.2} viewBox="0 0 48 58" aria-hidden="true">
      <defs>
        <linearGradient id={`o${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffb347" /><stop offset="1" stopColor="#ff5a36" /></linearGradient>
        <linearGradient id={`i${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff3b0" /><stop offset="1" stopColor="#ffc247" /></linearGradient>
      </defs>
      <path className="fl-out" fill={`url(#o${id})`} d="M24 1c2.500 10 17 16.500 17 33.500A17 17 0 0 1 7 34.500c0-8.500 4.200-13.800 8.500-17.800 1 5.200 3 8.200 6.200 9.400C20.600 17 21 8.500 24 1z" />
      <path className="fl-in" fill={`url(#i${id})`} d="M24 56c-6.500 0-10.800-4.300-10.800-10.200 0-5.200 3.200-8.400 6.400-11.600 1 3.200 2.200 5.200 4.200 6.400.2-4.200 1.200-7.200 3.200-10.200 3.200 4 7.800 8 7.800 15.400C34.800 51.700 30.500 56 24 56z" />
    </svg>
  );
}
