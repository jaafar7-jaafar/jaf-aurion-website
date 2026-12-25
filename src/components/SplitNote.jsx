import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import GuillocheArt from './GuillocheArt';
import { ground, rosette } from '../lib/note';

/*
 * The part of AURION POS every Lebanese cashier knows: one bill, paid partly in dollars and partly in pounds.
 * Same rule as the app: the rest is worked out at the shop's rate and rounded up to the next 1,000 LBP.
 */
const BILL = 45.25;
const RATE = 89500;
const usd = (n) => `$${n.toFixed(2)}`;
const lbp = (n) => (Math.ceil((n * RATE) / 1000 - 1e-6) * 1000).toLocaleString('en-US');

// Both halves print the same plate in their own ink, so the seam only changes the colour.
const plate = [{ r: 0.74, m: 18, w: { 12: 0.2, 36: 0.04 } }, { r: 0.42, m: 16, w: { 6: 0.17, 12: 0.04 } }];
const paint = (ink) => (ctx, w, h) => {
  ground(ctx, w, h, ink, { alpha: 0.3, gap: 8, amp: h * 0.07, long: h * 0.9 });
  rosette(ctx, plate, w / 2, h / 2, h * 0.66, ink, 0.8, 0.8);
};
const inks = { usd: paint('#1344d8'), lbp: paint('#7d5a1c') };

export default function SplitNote() {
  const [paid, setPaid] = useState(40);
  const box = useRef(null);
  const rest = Math.max(0, BILL - paid);
  const share = (paid / BILL) * 100;
  const [fits, setFits] = useState({ usd: true, lbp: true });

  // An amount that no longer fits on its half fades out instead of being cut.
  useLayoutEffect(() => {
    const w = box.current.clientWidth;
    const [a, b] = [...box.current.querySelectorAll('.half p')].map((p) => p.offsetWidth + 26);
    setFits({ usd: a <= (w * share) / 100, lbp: b <= w * (1 - share / 100) });
  }, [share]);

  // A small nudge the first time it comes into view, so it reads as something you can move.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (t) => {
        const k = Math.min(1, (t - t0) / 1700);
        const s = 1 - (1 - k) ** 3;
        setPaid(k === 1 ? 25 : Math.round((40 - 15 * s) * 4) / 4);
        if (k < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.6 });
    io.observe(box.current);
    const stop = () => { io.disconnect(); cancelAnimationFrame(raf); };
    const el = box.current;
    el.addEventListener('pointerdown', stop);
    el.addEventListener('keydown', stop);
    return () => { stop(); el.removeEventListener('pointerdown', stop); el.removeEventListener('keydown', stop); };
  }, []);

  return (
    <div className="split">
      <div className="split-head">
        <h3>One bill, two currencies</h3>
        <p>In Lebanon a customer often pays part in dollars and the rest in pounds. AURION POS works out the rest for the cashier. Drag the note to try it.</p>
      </div>
      <div className="note-split" ref={box} style={{ '--at': `${share}%` }}>
        <div className="half usd">
          <GuillocheArt paint={inks.usd} />
          <p className={fits.usd ? '' : 'gone'}><small>Paid in dollars</small>{usd(paid)}</p>
        </div>
        <div className="half lbp">
          <GuillocheArt paint={inks.lbp} />
          <p className={fits.lbp ? '' : 'gone'}><small>Still to pay in pounds</small>{lbp(rest)}</p>
        </div>
        <i className="split-grip" aria-hidden="true" />
        <input
          type="range"
          min="0"
          max={BILL}
          step="0.25"
          value={paid}
          onChange={(e) => setPaid(Number(e.target.value))}
          aria-label="Amount paid in dollars"
          aria-valuetext={`${usd(paid)} in dollars, ${lbp(rest)} Lebanese pounds still to pay`}
        />
      </div>
      <p className="split-foot">Bill {usd(BILL)}, at the rate in the screen above: 89,500 LBP to the dollar.</p>
    </div>
  );
}
