// Company tile: the company's real logo (loaded from its own site's icon) on a light tile, with a letter tile as the fallback.
// The ring colour shows the type of company.
export const TIER_COLOR = { bigtech: '#7c8cff', unicorn: '#3ecf8e', service: '#f0b429', startup: '#ff7a59' };

const DOMAIN = {
  google: 'google.com', amazon: 'amazon.com', microsoft: 'microsoft.com', meta: 'meta.com', apple: 'apple.com', netflix: 'netflix.com', adobe: 'adobe.com',
  flipkart: 'flipkart.com', swiggy: 'swiggy.com', zomato: 'zomato.com', razorpay: 'razorpay.com', phonepe: 'phonepe.com', cred: 'cred.club', meesho: 'meesho.com',
  uber: 'uber.com', atlassian: 'atlassian.com', stripe: 'stripe.com',
  tcs: 'tcs.com', infosys: 'infosys.com', wipro: 'wipro.com', cognizant: 'cognizant.com', accenture: 'accenture.com', capgemini: 'capgemini.com',
  hcltech: 'hcltech.com', 'tech mahindra': 'techmahindra.com',
};
const failed = new Set();

const markOf = (name) => {
  if (/^[A-Z0-9]{2,4}$/.test(name)) return name;
  const w = name.replace(/[^A-Za-z0-9 -]/g, '').split(/[ -]+/).filter(Boolean);
  return (w.length > 1 ? w[0][0] + w[1][0] : w[0][0]).toUpperCase();
};

import { useState } from 'react';
export function CoTile({ c, size = 30 }) {
  const dom = DOMAIN[(c.name || '').toLowerCase()];
  const [bad, setBad] = useState(() => !dom || failed.has(dom));
  const ring = TIER_COLOR[c.tier];
  if (dom && !bad) {
    return (
      <span className="co-tile logo" style={{ '--ac': ring, width: size, height: size }} title={c.name}>
        <img src={`https://www.google.com/s2/favicons?domain=${dom}&sz=128`} alt="" decoding="async" referrerPolicy="no-referrer"
          onError={() => { failed.add(dom); setBad(true); }}
          onLoad={(e) => { if (e.currentTarget.naturalWidth < 24) { failed.add(dom); setBad(true); } }} />
      </span>
    );
  }
  return <span className="co-tile" style={{ '--ac': ring, width: size, height: size, fontSize: Math.round(size * (markOf(c.name).length > 2 ? .31 : .4)) }} title={c.name} aria-hidden>{markOf(c.name)}</span>;
}
