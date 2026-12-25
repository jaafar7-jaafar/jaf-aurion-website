/*
 * Guilloché rosettes for the smaller seals: notes, services, process.
 * A rosette is a set of rings. Each ring is `m` copies of one closed curve, turned step by step:
 *   r(θ) = rc + Σ a·cos(h·θ + φ)
 * so a shape is only a few numbers, and one shape can melt into another by blending them.
 *
 *   { r: 0.7, m: 16, w: { 12: 0.2, 24: 0.05 } }
 *     r  middle of the ring, m  strands, w  waves around the ring → their height (all 0..1 of the radius)
 */
const TAU = Math.PI * 2;
const tables = new Map();

// cos/sin of h·θ at every step, computed once and shared by every strand and every frame
function table(h, steps) {
  const key = h * 10000 + steps;
  let t = tables.get(key);
  if (!t) {
    t = { c: new Float32Array(steps + 1), s: new Float32Array(steps + 1) };
    for (let i = 0; i <= steps; i++) {
      t.c[i] = Math.cos((h * i * TAU) / steps);
      t.s[i] = Math.sin((h * i * TAU) / steps);
    }
    tables.set(key, t);
  }
  return t;
}

export function strands(ctx, ring, cx, cy, R, turn = 0, upto = 1, fine = 1) {
  const waves = Object.entries(ring.w).map(([h, a]) => [Number(h), a]).filter(([, a]) => Math.abs(a) > 0.002);
  const top = Math.max(6, ...waves.map(([h]) => h));
  const steps = Math.round(Math.min(720, Math.max(150, top * 14)) * fine);
  const n = Math.ceil(steps * upto);
  const ring1 = table(1, steps);
  const ct = Math.cos(turn) * R;
  const st = Math.sin(turn) * R;
  const radius = new Float32Array(n + 1);
  ctx.beginPath();
  for (let k = 0; k < ring.m; k++) {
    const ph = (k / ring.m) * TAU;
    const cp = Math.cos(ph);
    const sp = Math.sin(ph);
    radius.fill(ring.r);
    for (const [h, a] of waves) {
      const { c, s } = table(h, steps);
      for (let i = 0; i <= n; i++) radius[i] += a * (c[i] * cp - s[i] * sp);
    }
    for (let i = 0; i <= n; i++) {
      const x = cx + (ring1.c[i] * ct - ring1.s[i] * st) * radius[i];
      const y = cy + (ring1.s[i] * ct + ring1.c[i] * st) * radius[i];
      if (i) ctx.lineTo(x, y);
      else ctx.moveTo(x, y);
    }
  }
  ctx.stroke();
}

export function fit(canvas, max = 2) {
  const dpr = Math.min(window.devicePixelRatio || 1, max);
  const { clientWidth: w, clientHeight: h } = canvas;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);
  return { ctx, w, h };
}
