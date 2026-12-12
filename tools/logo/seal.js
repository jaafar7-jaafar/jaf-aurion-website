// Seal with two upright arcs (top reads clockwise, bottom reads left→right upright) + diamond separators.
const fs = require('fs'); const fontkit = require('fontkit'); const { paper } = require('./lib'); const P = paper.Point;
const font = fontkit.openSync('node_modules/@fontsource/cinzel/files/cinzel-latin-600-normal.woff');
const F = JSON.parse(fs.readFileSync('identity.json', 'utf8')); const cx = F.wc / 2, cy = F.h / 2;
const cap = (size) => (font.capHeight * size) / font.unitsPerEm;
function arc(str, size, rBase, centerDeg, spanDeg, bottom) {
  const gl = [...str].map((ch) => { const g = font.glyphForCodePoint(ch.codePointAt(0)); return { g, adv: (g.advanceWidth * size) / font.unitsPerEm }; });
  const total = gl.reduce((a, b) => a + b.adv, 0); const L = (spanDeg / 360) * 2 * Math.PI * rBase; const track = (L - total) / Math.max(1, gl.length - 1);
  const parts = []; let s = -L / 2;
  for (const { g, adv } of gl) {
    const mid = s + adv / 2; const dphi = (mid / rBase) * (bottom ? -1 : 1); const phi = (centerDeg * Math.PI) / 180 + dphi;
    if (g.path.commands.length) {
      const p = new paper.CompoundPath(g.path.toSVG()); p.scale(size / font.unitsPerEm, -size / font.unitsPerEm, new P(0, 0)); p.translate(new P(-adv / 2, 0));
      p.rotate((phi * 180) / Math.PI + (bottom ? -90 : 90), new P(0, 0)); p.translate(new P(cx + Math.cos(phi) * rBase, cy + Math.sin(phi) * rBase)); parts.push(p.pathData);
    }
    s += adv + track;
  }
  return parts.join(' ');
}
const ring = (r, w) => { const a = new paper.Path.Circle({ center: [cx, cy], radius: r + w / 2, insert: false }); const b = new paper.Path.Circle({ center: [cx, cy], radius: r - w / 2, insert: false }); return a.subtract(b, { insert: false }).pathData; };
const diamond = (deg, r, s) => { const ph = (deg * Math.PI) / 180; const x = cx + Math.cos(ph) * r, y = cy + Math.sin(ph) * r; return `M${x} ${y - s}L${x + s} ${y}L${x} ${y + s}L${x - s} ${y}Z`; };
const R = 96, rIn = 74.5, size = 10.4, c = cap(size), bandMid = rIn + 3 + c / 2;
const top = arc('JAF-AURION', size, rIn + 3, -90, 118, false);
const bot = arc('DIGITAL SOLUTIONS AGENCY', size * 0.82, rIn + 3 + c, 90, 150, true);
F.seal = { rings: [ring(R, 1.8), ring(R - 4.2, 0.5), ring(rIn, 0.6)].join(' '), txt: [top, bot, diamond(0, bandMid, 1.9), diamond(180, bandMid, 1.9)].join(' '), R };
fs.writeFileSync('identity.json', JSON.stringify(F));
const out = process.argv[2]; const sharp = require('sharp');
const seal = (col, bg) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${cx - 104} ${cy - 104} 208 208" width="1600" height="1600">${bg ? `<rect x="${cx - 104}" y="${cy - 104}" width="208" height="208" fill="${bg}"/>` : ''}<path d="${F.seal.rings}" fill="${col}"/><path d="${F.seal.txt}" fill="${col}"/><g transform="translate(${cx} ${cy}) scale(0.94) translate(${-cx} ${-cy})"><path d="${F.dc}" fill="${col}"/></g></svg>\n`;
(async () => { for (const [n, s] of Object.entries({ 'ja-seal-gold-on-black.svg': seal('#c9a96a', '#0b0b0c'), 'ja-seal-white.svg': seal('#ffffff'), 'ja-seal-navy.svg': seal('#071530') })) { fs.writeFileSync(`${out}/${n}`, s); await sharp(Buffer.from(s), { density: 150 }).png().toFile(`${out}/${n.replace('.svg', '.png')}`); } console.log('seal ok'); })();
