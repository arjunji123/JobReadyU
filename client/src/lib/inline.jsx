import { Fragment } from 'react';

const RE = /(`[^`]+`|\*\*[^*]+\*\*|==[^=]+==|__[^_]+__|\*[^*\s][^*]*\*)/g;

export function inline(text) {
  if (text == null) return null;
  return String(text).split(RE).map((part, i) => {
    if (!part) return null;
    if (part.startsWith('`') && part.endsWith('`')) return <code key={i} className="ic">{part.slice(1, -1)}</code>;
    if (part.startsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.startsWith('==')) return <mark key={i} className="hl">{part.slice(2, -2)}</mark>;
    if (part.startsWith('__')) return <span key={i} className="scrib">{part.slice(2, -2)}</span>;
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) return <em key={i}>{part.slice(1, -1)}</em>;
    return <Fragment key={i}>{part}</Fragment>;
  });
}
