import { useEffect, useRef, useState } from 'react';
import { services } from '../data/content';
import { fit, strands } from '../lib/rosette';
import { circle, letters } from '../lib/note';
import { still } from '../lib/scroll';

const RINGS = 2;
const HS = [...new Set(services.flatMap((s) => s.seal.flatMap((r) => Object.keys(r.w))))];
const M = 20; // strands per ring: fixed, so shapes can melt into each other
const full = (seal) => seal.map((r) => ({ r: r.r, m: M, w: Object.fromEntries(HS.map((h) => [h, r.w[h] || 0])) }));

/** One rosette that melts into the shape of whichever service is in focus. */
function Melt({ active }) {
  const ref = useRef(null);
  const api = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const calm = still();
    const cur = full(services[0].seal);
    let goal = full(services[0].seal);
    let raf = 0;
    let on = false;
    let heat = 1;
    let last = 0;
    let turn = 0;
    let skip = false;
    const fine = window.innerWidth < 900 ? 0.6 : 1;
    const draw = () => {
      const { ctx, w, h } = fit(canvas);
      const R = Math.min(w, h) * 0.5;
      const x = w / 2;
      const y = h / 2;
      ctx.lineJoin = 'round';
      ctx.lineWidth = 0.8;
      ctx.strokeStyle = '#7fb0ff';
      strands(ctx, cur[0], x, y, R * 0.96, turn, 1, fine);
      ctx.strokeStyle = '#e3c88f';
      strands(ctx, cur[1], x, y, R * 0.96, -turn * 1.4, 1, fine);
      circle(ctx, x, y, R * 0.165, '#071530', 1, true);
      circle(ctx, x, y, R * 0.165, '#e3c88f', 1.2);
      letters(ctx, x, y, R * 0.19, '#ffffff');
    };
    const loop = (t) => {
      const dt = Math.min(50, t - last || 16);
      last = t;
      const k = 1 - Math.exp(-dt / 210);
      heat = 0;
      for (let i = 0; i < RINGS; i++) {
        const d = goal[i].r - cur[i].r;
        cur[i].r += d * k;
        heat += Math.abs(d);
        for (const h of HS) {
          const e = goal[i].w[h] - cur[i].w[h];
          cur[i].w[h] = Math.abs(e) < 0.0006 ? goal[i].w[h] : cur[i].w[h] + e * k;
          heat += Math.abs(e);
        }
      }
      turn += dt * 0.00005 + heat * dt * 0.0006;
      // once the shape has settled it only turns slowly: half the frames are enough
      skip = heat < 0.01 && !skip;
      if (!skip) draw();
      raf = on && !calm ? requestAnimationFrame(loop) : 0;
    };
    api.current = (i) => {
      goal = full(services[i].seal);
      if (calm) {
        goal.forEach((g, n) => Object.assign(cur[n], { r: g.r, w: { ...g.w } }));
        draw();
      }
    };
    const io = new IntersectionObserver(([e]) => {
      on = e.isIntersecting;
      if (on && !raf) raf = requestAnimationFrame(loop);
    });
    io.observe(canvas);
    const ro = new ResizeObserver(() => on && draw());
    ro.observe(canvas);
    return () => { on = false; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); };
  }, []);
  useEffect(() => { api.current?.(active); }, [active]);
  return <canvas ref={ref} aria-hidden="true" />;
}

export default function Services() {
  const [active, setActive] = useState(0);
  const list = useRef(null);
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) setActive(Number(e.target.dataset.i)); }),
      { rootMargin: window.innerWidth < 900 ? '-58% 0px -41% 0px' : '-50% 0px -49% 0px' },
    );
    [...list.current.children].forEach((li) => io.observe(li));
    return () => io.disconnect();
  }, []);

  return (
    <section id="services" className="services" data-tone="dark">
      <div className="wrap">
        <h2>Ten things we make, each with its own seal</h2>
        <div className="services-in">
          <div className="services-seal"><Melt active={active} /></div>
          <ul ref={list}>
            {services.map((s, i) => (
              <li key={s.title} data-i={i} className={i === active ? 'on' : ''}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <p className="tags">{s.tags}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
