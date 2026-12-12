// Shared monogram toolkit: glyph extraction (fontkit, any variable instance), measurement, weave.
const fontkit = require('fontkit'); const paper = require('paper');
paper.setup(new paper.Size(4000, 4000));
let PaperOffset = null; try { PaperOffset = require('paperjs-offset').PaperOffset; } catch (e) {}
const cache = {};
function glyph(file, axes, ch, size = 400) {
  const key = file + JSON.stringify(axes);
  let f = cache[key]; if (!f) { f = fontkit.openSync(file); if (axes && Object.keys(axes).length) f = f.getVariation(axes); cache[key] = f; }
  const g = f.glyphForCodePoint(ch.charCodeAt(0));
  const p = new paper.CompoundPath(g.path.toSVG()); p.scale(size / f.unitsPerEm, -size / f.unitsPerEm, new paper.Point(0, 0));
  p.capHeight = f.capHeight * size / f.unitsPerEm; return p;
}
function xs(item, y) { const l = new paper.Path.Line({ from: [-9000, y], to: [9000, y], insert: false }); return item.getIntersections(l).map((i) => i.point.x).sort((a, b) => a - b); }
function offset(item, d) {
  if (PaperOffset) { try { const r = PaperOffset.offset(item.clone({ insert: false }), d, { join: 'round', insert: false }); if (r && r.area) return r; } catch (e) {} }
  let u = item.clone({ insert: false }); for (let i = 0; i < 32; i++) { const a = (i / 32) * Math.PI * 2; const c = item.clone({ insert: false }); c.translate(new paper.Point(Math.cos(a) * d, Math.sin(a) * d)); u = u.unite(c, { insert: false }); } return u;
}
const rect = (y0, y1) => new paper.Path.Rectangle({ from: [-9000, y0], to: [9000, y1], insert: false });
// stem width of J at a given height (rightmost pair)
function jStem(J, frac = 0.45) { const b = J.bounds; const x = xs(J, b.top + b.height * frac); return { w: x[x.length - 1] - x[x.length - 2], cx: (x[x.length - 1] + x[x.length - 2]) / 2 }; }
// thickest A stroke (right leg) near mid-height
function aStem(A, frac = 0.5) { const b = A.bounds; const x = xs(A, b.top + b.height * frac); return x.length >= 4 ? x[3] - x[2] : 0; }
function apexX(A) { const b = A.bounds; const x = xs(A, b.top + b.height * 0.03); return (x[0] + x[x.length - 1]) / 2; }
// crossbar band: rows (in lower 70%) where a horizontal line hits the A exactly twice
function crossbar(A) { const b = A.bounds; let top = null, bot = null; for (let f = 0.3; f < 0.95; f += 0.002) { const y = b.top + b.height * f; const n = xs(A, y).length; if (n === 2 && top === null) top = y; if (n !== 2 && top !== null && bot === null) bot = y; } return { top, bot }; }
module.exports = { paper, glyph, xs, offset, rect, jStem, aStem, apexX, crossbar, hasOffset: !!PaperOffset };
