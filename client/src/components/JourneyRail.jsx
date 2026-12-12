import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../lib/api.js';
import { useStore } from '../lib/store.jsx';
import { STOPS, progressLine } from '../lib/journey.js';
import { Arrow, Check, Flag } from './Icons.jsx';

// The landing page's journey, shrunk to one row: eight stops, the ones you have been to filled in,
// and a pointer at the stop you are on with the single next thing to do there.
export default function JourneyRail() {
  const { pulse } = useStore();
  const [stops, setStops] = useState(null);
  useEffect(() => { api.get('/api/journey').then((r) => setStops(r.stops)).catch(() => {}); }, [pulse]);
  if (!stops) return null;

  const done = stops.map((s) => s.have >= s.need);
  const doneN = done.filter(Boolean).length;
  const cur = done.indexOf(false); // -1 when every stop has been visited
  const all = cur === -1;
  const stop = STOPS[all ? STOPS.length - 1 : cur], st = stops[all ? stops.length - 1 : cur];
  // The fill runs from the first dot to the one you are on (0 at stop 1, 1 at stop 8).
  const fill = all ? 100 : (cur / (STOPS.length - 1)) * 100;

  return (
    <section className="blk jn" aria-label="Your journey">
      <div className="blk-h">
        <h3>Your journey</h3>
        <span className="jn-count">{all ? 'All 8 stops visited' : `Stop ${cur + 1} of ${STOPS.length}`}</span>
      </div>
      <div className="jn-card">
        <ol className="jn-rail" style={{ '--fill-n': fill / 100 }}>
          {STOPS.map((s, i) => {
            const state = done[i] ? 'done' : i === cur ? 'now' : 'next';
            return (
              <li key={s.id} className={state}>
                {state === 'now' && <em className="jn-here">You are here</em>}
                <Link to={s.to} aria-label={`Stop ${i + 1}: ${s.short}${done[i] ? ', done' : ''}`} aria-current={state === 'now' ? 'step' : undefined}>
                  <span className="jn-dot">{done[i] ? <Check size={14} /> : i + 1}</span>
                  <small>{s.short}</small>
                </Link>
              </li>
            );
          })}
        </ol>
        <div className="jn-next">
          {all ? (
            <div><p className="eyebrow">Journey complete</p><h4>You have been to every stop.</h4><p className="muted">Keep practising and share your profile with recruiters.</p></div>
          ) : (
            <div>
              <p className="eyebrow">Next at stop {cur + 1} · {stop.short}</p>
              <h4>{stop.title}</h4>
              <p className="muted">{stop.ask}. <b>{progressLine(stop, st)}</b></p>
            </div>
          )}
          {all ? <Link to="/app/profile#public" className="btn">Share your profile <Arrow size={15} /></Link> : <Link to={stop.to} className="btn">{stop.cta} <Arrow size={15} /></Link>}
        </div>
        <p className="jn-foot"><Flag size={13} /> {doneN} of {STOPS.length} stops visited. Skip around if you like: the road is a guide, not a lock.</p>
      </div>
    </section>
  );
}
