// Company tile: the real logo (stored in /public/logos, so it always loads) on a light tile; the ring colour shows the company type.
// Startup "types" have no single logo, so they show a 2x2 grid of well-known startups of that kind. A letter tile is the last fallback.
import { useState } from 'react';

export const TIER_COLOR = { bigtech: '#7c8cff', unicorn: '#3ecf8e', service: '#f0b429', startup: '#ff7a59' };

const LOGO = {
  google: 'google.png', amazon: 'amazon.png', microsoft: 'microsoft.png', meta: 'meta.png', apple: 'apple.svg', netflix: 'netflix.svg', adobe: 'adobe.png',
  flipkart: 'flipkart.png', swiggy: 'swiggy.png', zomato: 'zomato.png', razorpay: 'razorpay.png', phonepe: 'phonepe.png', cred: 'cred.png', meesho: 'meesho.png',
  uber: 'uber.png', atlassian: 'atlassian.svg', stripe: 'stripe.png',
  tcs: 'tcs.svg', infosys: 'infosys.png', wipro: 'wipro.svg', cognizant: 'cognizant.png', accenture: 'accenture.svg', capgemini: 'capgemini.png',
  hcltech: 'hcltech.png', 'tech mahindra': 'techmahindra.png',
  zepto: 'zepto.png', groww: 'groww.png', postman: 'postman.png', notion: 'notion.png', openai: 'openai.png', anthropic: 'anthropic.png', perplexity: 'perplexity.png', cursor: 'cursor.png', supabase: 'supabase.png', linear: 'linear.png', vercel: 'vercel.png', thoughtworks: 'thoughtworks.png',
  // well-known examples for each startup type
  'early-stage startups': ['supabase.png', 'linear.png', 'vercel.png', 'resend.png'],
  'growth-stage startups': ['zepto.png', 'groww.png', 'postman.png', 'notion.png'],
  'ai-first startups': ['openai.png', 'anthropic.png', 'perplexity.png', 'cursor.png'],
  'agencies and product studios': ['thoughtworks.png', 'epam.png', 'toptal.png'],
};
export const logoFor = (name) => LOGO[(name || '').toLowerCase()];

const markOf = (name) => {
  if (/^[A-Z0-9]{2,4}$/.test(name)) return name;
  const w = name.replace(/[^A-Za-z0-9 -]/g, '').split(/[ -]+/).filter(Boolean);
  return (w.length > 1 ? w[0][0] + w[1][0] : w[0][0]).toUpperCase();
};
const src = (f) => `/logos/${f}`;

export function CoTile({ c, size = 30 }) {
  const file = logoFor(c.name);
  const [bad, setBad] = useState(false);
  const ring = TIER_COLOR[c.tier];
  if (file && !bad) {
    const many = Array.isArray(file);
    return (
      <span className={'co-tile logo' + (many ? ' multi' : '')} style={{ '--ac': ring, width: size, height: size }} title={c.name}>
        {many
          ? file.map((f) => <img key={f} src={src(f)} alt="" decoding="async" onError={() => setBad(true)} />)
          : <img src={src(file)} alt="" decoding="async" onError={() => setBad(true)} />}
      </span>
    );
  }
  return <span className="co-tile" style={{ '--ac': ring, width: size, height: size, fontSize: Math.round(size * (markOf(c.name).length > 2 ? .31 : .4)) }} title={c.name} aria-hidden>{markOf(c.name)}</span>;
}
