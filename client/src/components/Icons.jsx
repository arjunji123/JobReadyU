const P = ({ d, size = 20, fill, sw = 1.8, children, ...r }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill || 'none'} stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" {...r}>
    {d ? <path d={d} /> : children}
  </svg>
);
export const Home = (p) => <P {...p}><path d="M3 10.5 12 3l9 7.5" /><path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5" /></P>;
export const Book = (p) => <P {...p}><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z" /><path d="M4 21V5" /><path d="M9 8h6M9 12h4" /></P>;
export const Target = (p) => <P {...p}><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.2" fill="currentColor" /></P>;
export const Check = (p) => <P {...p} sw={2.4} d="m5 12.5 4.5 4.5L19 7.5" />;
export const Search = (p) => <P {...p}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></P>;
export const Star = (p) => <P {...p} d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />;
export const Arrow = (p) => <P {...p}><path d="M5 12h14M13 6l6 6-6 6" /></P>;
export const Back = (p) => <P {...p}><path d="M19 12H5M11 6l-6 6 6 6" /></P>;
export const X = (p) => <P {...p} d="M6 6l12 12M18 6 6 18" />;
export const Cup = (p) => <P {...p}><path d="M5 9h11v5.500a4.500 4.500 0 0 1-4.500 4.500h-2A4.500 4.500 0 0 1 5 14.500z" /><path d="M16 10.500h1.500a2.500 2.500 0 0 1 0 5H16M8 3.500c0 1.200 1 1.500 1 2.700M12 3.500c0 1.200 1 1.500 1 2.700" /></P>;
export const Flame = (p) => <P {...p} d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 .3 1.5 1 2 2 2 0-3-1-5 1-8z" />;
export const Pen = (p) => <P {...p}><path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z" /><path d="m13.5 6.5 4 4" /></P>;
export const Logout = (p) => <P {...p}><path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4" /><path d="M16 8l4 4-4 4M20 12H9" /></P>;
export const Play = (p) => <P {...p} fill="currentColor" d="M7 4.5v15a.8.8 0 0 0 1.2.7l12-7.5a.8.8 0 0 0 0-1.4l-12-7.5A.8.8 0 0 0 7 4.5z" />;
export const Lock = (p) => <P {...p}><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></P>;
export const Spark = (p) => <P {...p} fill="currentColor" sw={0} d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" />;
export const Chev = (p) => <P {...p} d="m9 6 6 6-6 6" />;
export const Copy = (p) => <P {...p}><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V6a2 2 0 0 1 2-2h9" /></P>;
export const Clock = (p) => <P {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></P>;
export const List = (p) => <P {...p} d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01" />;
export const Pin = (p) => <P {...p}><path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></P>;
export const Bolt = (p) => <P {...p} d="M13 2 4 14h7l-1 8 9-12h-7z" />;
export const Bulb = (p) => <P {...p}><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z" /></P>;
export const Alert = (p) => <P {...p}><path d="M12 3 2.5 20h19z" /><path d="M12 10v4M12 17.5v.01" /></P>;
export const Info = (p) => <P {...p}><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8v.01" /></P>;
export const Flag = (p) => <P {...p}><path d="M5 21V4M5 4h11l-2 4 2 4H5" /></P>;
export const Brain = (p) => <P {...p}><path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V4a3 3 0 0 0-3 0zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1" /></P>;
export const X2 = X;
export const Plus = (p) => <P {...p} d="M12 5v14M5 12h14" />;
export const Mic = (p) => <P {...p}><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5.500 11a6.500 6.500 0 0 0 13 0M12 17.500V21M8.500 21h7" /></P>;
export const Mail = (p) => <P {...p}><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m4 7.5 8 6 8-6" /></P>;
export const Grip = (p) => <P {...p} sw={2.6} d="M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01" />;
// bottom bar
export const Dashboard = (p) => <P {...p}><rect x="3.5" y="3.5" width="7" height="9" rx="2" /><rect x="13.5" y="3.5" width="7" height="5.5" rx="2" /><rect x="13.5" y="12" width="7" height="8.5" rx="2" /><rect x="3.5" y="15.5" width="7" height="5" rx="2" /></P>;
export const OpenBook = (p) => <P {...p}><path d="M12 6.5C10.2 5 7.6 4.5 3.5 4.8v13.4c4.1-.3 6.7.2 8.5 1.7 1.8-1.500 4.400-2 8.500-1.700V4.8c-4.100-.3-6.700.2-8.500 1.7zM12 6.5v13.4" /></P>;
export const Rocket = (p) => <P {...p}><path d="M14.5 4.200c2-1 4.200-1.300 6-1.200.1 1.800-.2 4-1.2 6-1.300 2.700-3.800 5-6.800 6.500L8.500 11.500c1.500-3 3.8-6 6-7.300z" /><path d="M9 11l-4.200.3 2.4-3.8 4.1-.3M13 15l-.3 4.200 3.8-2.400.3-4.1M6.500 15.500c-1.600.5-2.600 2.200-3 5 2.800-.4 4.500-1.400 5-3" /><circle cx="15" cy="9" r="1.6" /></P>;
export const UserRound = (p) => <P {...p}><circle cx="12" cy="8.200" r="4.200" /><path d="M4.5 20.500c.7-3.800 3.7-6 7.500-6s6.800 2.2 7.500 6" /></P>;
export const Sun = (p) => <P {...p}><circle cx="12" cy="12" r="4" /><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4" /></P>;
export const Moon = (p) => <P {...p} d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" />;

export const FileText = (p) => <P {...p}><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5M9 13h6M9 17h6M9 9h2" /></P>;
export const Upload = (p) => <P {...p}><path d="M12 16V4M7 9l5-5 5 5M5 20h14" /></P>;
export const Warn = (p) => <P {...p}><path d="M12 4 3 20h18z" /><path d="M12 10v4M12 17.200v.1" /></P>;
export const Printer = (p) => <P {...p}><path d="M7 9V3h10v6M7 17H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2" /><rect x="7" y="14" width="10" height="7" rx="1" /></P>;
