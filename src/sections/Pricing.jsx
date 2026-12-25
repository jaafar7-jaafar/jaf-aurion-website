import { useRef, useState } from 'react';
import GuillocheArt from '../components/GuillocheArt';
import { Arrow, Check } from '../components/Icons';
import { packageGroups } from '../data/content';
import { circle, ground, letters, rosette } from '../lib/note';

const INKS = ['#1344d8', '#0b6a72', '#8a3a2a'];
const ROSES = [
  [{ r: 0.72, m: 16, w: { 12: 0.2, 24: 0.05 } }, { r: 0.46, m: 14, w: { 6: 0.13 } }],
  [{ r: 0.7, m: 14, w: { 8: 0.2, 24: 0.07 } }, { r: 0.47, m: 12, w: { 16: 0.1 } }],
  [{ r: 0.72, m: 18, w: { 5: 0.16, 20: 0.08 } }, { r: 0.48, m: 16, w: { 10: 0.14 } }],
];

function Note({ tier, ink, i }) {
  const paint = (ctx, w, h) => {
    ground(ctx, w, h, ink, { alpha: 0.2, gap: 6.5, amp: h * 0.08, long: h * 0.85, shift: i * 1.7 });
    const x = w * 0.775;
    const y = h * 0.47;
    const R = h * 0.5;
    rosette(ctx, ROSES[i], x, y, R, ink, 0.9, 0.7);
    circle(ctx, x, y, R * 0.31, '#ffffff', 1, true);
    circle(ctx, x, y, R * 0.31, ink, 1.1);
    letters(ctx, x, y, R * 0.36, ink);
  };
  return (
    <div className="note" style={{ '--ink': ink }}>
      <GuillocheArt paint={paint} deps={[ink, i]} />
      <b className="note-brand">JAF-AURION</b>
      <h3>{tier.name}</h3>
      {tier.price ? <p className="note-value"><small>from</small>${tier.price}</p> : <p className="note-value is-quote">Fixed quote</p>}
    </div>
  );
}

export default function Pricing({ pick }) {
  const [at, setAt] = useState(0);
  const tabs = useRef(null);
  const group = packageGroups[at];
  const onKey = (e) => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!d) return;
    e.preventDefault();
    const n = (at + d + packageGroups.length) % packageGroups.length;
    setAt(n);
    tabs.current.children[n].focus();
  };
  return (
    <section id="pricing" className="pricing" data-tone="light">
      <div className="wrap">
        <div className="pricing-head">
          <h2>The price, before you call</h2>
          <p>Projects start at $250. Where a note says “fixed quote”, you get the full price after a free call and before any work starts.</p>
        </div>
        <div className="tabs" role="tablist" aria-label="Type of project" ref={tabs} onKeyDown={onKey}>
          {packageGroups.map((g, i) => (
            <button key={g.id} id={`tab-${g.id}`} type="button" role="tab" aria-selected={i === at} aria-controls="notes" tabIndex={i === at ? 0 : -1} onClick={() => setAt(i)}>{g.label}</button>
          ))}
        </div>
        <div id="notes" className="notes" role="tabpanel" aria-labelledby={`tab-${group.id}`} key={group.id}>
          {group.tiers.map((t, i) => (
            <article key={t.name} style={{ '--i': i }}>
              <Note tier={t} ink={INKS[i]} i={i} />
              <p className="tier-text">{t.text}</p>
              <ul>{t.features.map((f) => <li key={f}><Check size={17} />{f}</li>)}</ul>
              <button type="button" className="btn btn-ink" onClick={() => pick({ name: t.name, price: t.price, group: group.id })}>
                {t.price ? 'Start with this' : 'Ask for a quote'} <Arrow />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
