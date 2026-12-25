import { useEffect, useRef } from 'react';
import { processSteps } from '../data/content';
import { fit, strands } from '../lib/rosette';
import { circle, letters } from '../lib/note';
import { still } from '../lib/scroll';

const INK = '#1344d8';
const NAVY = '#071530';
const GOLD = '#b08d4f';

/*
 * Printmakers call each stage of a plate a "state". These are the five states of one seal,
 * from the first construction lines to the finished print with new rings around it.
 */
const states = [
  (c, x, y, R, k) => { // construction lines
    c.setLineDash([3, 4]);
    [0.36, 0.52, 0.68].forEach((r) => circle(c, x, y, R * r * k, INK, 1));
    c.beginPath();
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 4;
      c.moveTo(x - Math.cos(a) * R * 0.78 * k, y - Math.sin(a) * R * 0.78 * k);
      c.lineTo(x + Math.cos(a) * R * 0.78 * k, y + Math.sin(a) * R * 0.78 * k);
    }
    c.stroke();
    c.setLineDash([]);
  },
  (c, x, y, R, k) => { // the drawing
    c.setLineDash([3, 4]);
    circle(c, x, y, R * 0.52, INK, 1);
    c.setLineDash([]);
    circle(c, x, y, R * 0.68, INK, 1.2);
    c.globalAlpha = k;
    letters(c, x, y, R * 0.72, INK, 1.2);
    c.globalAlpha = 1;
  },
  (c, x, y, R, k) => { // the engraving
    c.strokeStyle = INK;
    c.lineWidth = 0.75;
    strands(c, { r: 0.6, m: 6, w: { 20: 0.08 } }, x, y, R, 0, k);
    circle(c, x, y, R * 0.51, INK, 1.2);
    circle(c, x, y, R * 0.69, INK, 1.2);
    c.save();
    c.beginPath();
    c.arc(x, y, R * 0.5, 0, Math.PI * 2);
    c.clip();
    c.beginPath();
    for (let i = -R; i < R; i += 4) { c.moveTo(x + i, y - R); c.lineTo(x + i + R * 0.3, y + R); }
    c.globalAlpha = 0.5 * k;
    c.stroke();
    c.globalAlpha = 1;
    letters(c, x, y, R * 0.7, '#ffffff');
    letters(c, x, y, R * 0.7, INK, 1.4);
    c.restore();
  },
  (c, x, y, R, k) => { // printed
    const s = 1 + (1 - k) * 0.35;
    c.globalAlpha = Math.min(1, k * 1.6);
    circle(c, x, y, R * 0.7 * s, NAVY, 1, true);
    c.strokeStyle = '#e3c88f';
    c.lineWidth = 0.75;
    strands(c, { r: 0.605, m: 6, w: { 20: 0.07 } }, x, y, R * s);
    circle(c, x, y, R * 0.51 * s, '#e3c88f', 1.2);
    letters(c, x, y, R * 0.7 * s, '#ffffff');
    c.globalAlpha = 1;
  },
  (c, x, y, R, k) => { // still growing
    c.lineWidth = 0.75;
    c.strokeStyle = INK;
    strands(c, { r: 0.83 * k + 0.6 * (1 - k), m: 8, w: { 12: 0.14 } }, x, y, R);
    c.strokeStyle = GOLD;
    strands(c, { r: 0.71 * k + 0.6 * (1 - k), m: 4, w: { 24: 0.05 } }, x, y, R);
    circle(c, x, y, R * 0.62, NAVY, 1, true);
    c.strokeStyle = '#e3c88f';
    strands(c, { r: 0.53, m: 6, w: { 20: 0.06 } }, x, y, R);
    circle(c, x, y, R * 0.45, '#e3c88f', 1.2);
    letters(c, x, y, R * 0.6, '#ffffff');
  },
];

function State({ i }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    let k = still() ? 1 : 0;
    let raf = 0;
    let near = false;
    const draw = () => {
      if (!near) return;
      const { ctx, w, h } = fit(canvas);
      states[i](ctx, w / 2, h / 2, Math.min(w, h) / 2, k);
    };
    const ro = new ResizeObserver(draw);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      near = true;
      if (k) {
        draw();
        return;
      }
      const wait = window.innerWidth < 900 ? 0 : i * 170;
      const t0 = performance.now() + wait;
      const step = (t) => {
        const p = Math.min(1, Math.max(0, (t - t0) / 1300));
        k = 1 - (1 - p) ** 3;
        draw();
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.35 });
    io.observe(canvas);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, [i]);
  return <canvas ref={ref} aria-hidden="true" />;
}

export default function Process() {
  return (
    <section id="process" className="process" data-tone="light">
      <div className="wrap">
        <h2>From first line to finished seal</h2>
        <ol>
          {processSteps.map((s, i) => (
            <li key={s.title}>
              <State i={i} />
              <div>
                <h3>{s.title}</h3>
                <p className="time">{s.time}</p>
                <p>{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
