// Builds the JA monogram (V4b): Cinzel 700, J stem on the A's apex axis, symmetric crown,
// J over the crossbar, A's left foot over the J tail, stubs removed. Writes monogram.json.
const fs = require('fs');
const { paper, xs, offset, rect, jStem, apexX, crossbar, glyph } = require('./lib');
const P = paper.Point;
const FILE = 'node_modules/@fontsource/cinzel/files/cinzel-latin-700-normal.woff';
const GAP = 0.022; // weave gap, fraction of cap height
function clean(item, thr) { const kids = item.children ? item.children.slice() : [item]; for (const c of kids) { if (Math.abs(c.area) >= thr) continue; const pt = c.interiorPoint; if (!kids.some((o) => o !== c && Math.abs(o.area) > Math.abs(c.area) && o.contains(pt))) c.remove(); } return item; }
function crown(J, cx) {
  const b = J.bounds, sw = jStem(J).w; let cut = null;
  for (let f = 0.004; f < 0.3; f += 0.002) { const y = b.top + b.height * f; const x = xs(J, y); if (x.length >= 2 && x[x.length - 1] - x[0] <= sw * 1.04) { cut = y; break; } }
  if (!cut) return J;
  const top = J.intersect(rect(-9000, cut + b.height * 0.015), { insert: false }); const m = top.clone({ insert: false }); m.scale(-1, 1, new P(cx, 0));
  return J.unite(m, { insert: false });
}
const A = glyph(FILE, {}, 'A'); let J = glyph(FILE, {}, 'J'); const cap = A.capHeight;
const cx = apexX(A), s = jStem(J);
J.translate(new P(cx - s.cx, A.bounds.top - J.bounds.top));
J = crown(J, cx);
const g = cap * GAP, base = A.bounds.bottom;
const footZone = new paper.Path.Rectangle({ from: [-9000, base - cap * 0.16], to: [cx, 9000], insert: false });
let Ao = A.subtract(offset(J, g).subtract(footZone, { insert: false }), { insert: false });
const Jo = J.subtract(offset(A, g).intersect(footZone, { insert: false }), { insert: false });
const cb = crossbar(A); const jr = jStem(J).cx + jStem(J).w / 2 + g;
if (cb.top) { const x = xs(A, cb.bot + cap * 0.02); const ri = x.length >= 4 ? x[2] : null; if (ri && ri > jr) Ao = Ao.subtract(new paper.Path.Rectangle({ from: [jr - 0.5, cb.top - cap * 0.01], to: [ri - cap * 0.004, cb.bot + cap * 0.01], insert: false }), { insert: false }); }
{ const x = xs(A, base - cap * 0.03); const ri = x.length >= 4 ? x[2] : null; if (ri && ri > jr) Ao = Ao.subtract(new paper.Path.Rectangle({ from: [jr - 0.5, base - cap * 0.09], to: [ri - cap * 0.012, base + 1], insert: false }), { insert: false }); }
const m = clean(Ao.unite(Jo, { insert: false }), cap * cap * 0.0015);
fs.writeFileSync('monogram.json', JSON.stringify({ d: m.pathData }));
fs.writeFileSync('monogram-compact.json', JSON.stringify({ d: m.pathData })); // same mark, used for square/round formats
console.log('monogram.json written');
