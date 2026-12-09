// A neutral letter tile for a company. We never use company logos; the colour only tells you the type of company.
export const TIER_COLOR = { bigtech: '#7c8cff', unicorn: '#3ecf8e', service: '#f0b429', startup: '#ff7a59' };

const markOf = (name) => {
  if (/^[A-Z0-9]{2,4}$/.test(name)) return name;
  const w = name.replace(/[^A-Za-z0-9 -]/g, '').split(/[ -]+/).filter(Boolean);
  return (w.length > 1 ? w[0][0] + w[1][0] : w[0][0]).toUpperCase();
};
export function CoTile({ c, size = 30 }) {
  return <span className="co-tile" style={{ '--ac': TIER_COLOR[c.tier], width: size, height: size, fontSize: Math.round(size * (markOf(c.name).length > 2 ? .31 : .4)) }} title={c.name} aria-hidden>{markOf(c.name)}</span>;
}
