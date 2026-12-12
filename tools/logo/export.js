// Final V4 identity export: normalized mark, circular-text seal, lockups, app icon (all text outlined).
const fs = require('fs'); const sharp = require('sharp');
const { paper, glyph } = require('./lib');
const fontkit = require('fontkit'); const P = paper.Point;
const out = process.argv[2];
const CINZEL600 = 'node_modules/@fontsource/cinzel/files/cinzel-latin-600-normal.woff';
const raw = JSON.parse(fs.readFileSync('monogram.json', 'utf8')).d;
const mk = new paper.CompoundPath(raw); mk.translate(new P(-mk.bounds.x, -mk.bounds.y)); mk.scale(100 / mk.bounds.height, new P(0, 0));
const W = +mk.bounds.width.toFixed(2), H = 100, D = mk.pathData.replace(/(\d+\.\d{2})\d+/g, '$1');
const mc = new paper.CompoundPath(JSON.parse(fs.readFileSync('monogram-compact.json', 'utf8')).d); mc.translate(new P(-mc.bounds.x, -mc.bounds.y)); mc.scale(100 / mc.bounds.height, new P(0, 0));
const WC = +mc.bounds.width.toFixed(2), DC = mc.pathData.replace(/(\d+\.\d{2})\d+/g, '$1');
const font = fontkit.openSync(CINZEL600);
// outlined text along a line (returns pathData + width)
function textPath(str, size, track) {
  let x = 0; const parts = [];
  for (const ch of str) { const g = font.glyphForCodePoint(ch.codePointAt(0)); const p = new paper.CompoundPath(g.path.toSVG()); p.scale(size / font.unitsPerEm, -size / font.unitsPerEm, new P(0, 0)); p.translate(new P(x, 0)); parts.push(p.pathData); x += g.advanceWidth * size / font.unitsPerEm + track; }
  return { d: parts.join(' '), w: x - track };
}
// outlined text around a circle (centre cx,cy; baseline radius r), filling the full circle
function ringText(str, size, r, cx, cy) {
  const glyphs = [...str].map((ch) => { const g = font.glyphForCodePoint(ch.codePointAt(0)); return { ch, g, adv: g.advanceWidth * size / font.unitsPerEm }; });
  const total = glyphs.reduce((a, b) => a + b.adv, 0), C = 2 * Math.PI * r, track = (C - total) / glyphs.length;
  let s = 0; const parts = [];
  for (const { g, adv } of glyphs) {
    const mid = s + adv / 2; const ang = (mid / C) * Math.PI * 2 - Math.PI / 2; // start at top
    if (g.path.commands.length) {
      const p = new paper.CompoundPath(g.path.toSVG()); p.scale(size / font.unitsPerEm, -size / font.unitsPerEm, new P(0, 0)); p.translate(new P(-adv / 2, 0));
      p.rotate((ang * 180) / Math.PI + 90, new P(0, 0)); p.translate(new P(cx + Math.cos(ang) * r, cy + Math.sin(ang) * r)); parts.push(p.pathData);
    }
    s += adv + track;
  }
  return parts.join(' ');
}
const cx = W / 2, cy = H / 2;
const sealD = (() => {
  const R = 96, rt = 82, ri = 72;
  const ring = (r, w) => { const a = new paper.Path.Circle({ center: [cx, cy], radius: r + w / 2, insert: false }); const b = new paper.Path.Circle({ center: [cx, cy], radius: r - w / 2, insert: false }); return a.subtract(b, { insert: false }).pathData; };
  const txt = ringText('JAF-AURION \u2022 DIGITAL SOLUTIONS AGENCY \u2022 ', 9.2, rt - 3.2, cx, cy);
  return { rings: [ring(R, 1.8), ring(R - 4, 0.5), ring(ri, 0.6)].join(' '), txt, R };
})();
const seal = (c, bg) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${cx - 104} ${cy - 104} 208 208" width="1600" height="1600">${bg ? `<rect x="${cx - 104}" y="${cy - 104}" width="208" height="208" fill="${bg}"/>` : ''}<path d="${sealD.rings}" fill="${c}"/><path d="${sealD.txt}" fill="${c}"/><g transform="translate(${cx} ${cy}) scale(0.94) translate(${-cx} ${-cy})"><path d="${D}" fill="${c}"/></g></svg>\n`;
const pad = 16;
const mark = (c, bg) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-pad} ${-pad} ${W + pad * 2} ${H + pad * 2}" width="${Math.round((W + pad * 2) * 10)}" height="${(H + pad * 2) * 10}">${bg ? `<rect x="${-pad}" y="${-pad}" width="${W + pad * 2}" height="${H + pad * 2}" fill="${bg}"/>` : ''}<path d="${D}" fill="${c}"/></svg>\n`;
const word = textPath('JAF-AURION', 38, 8.5), tag = textPath('DIGITAL SOLUTIONS AGENCY', 9.6, 5.6);
const gapX = 34, LW = W + gapX + word.w;
const lockup = (c, sub, bg) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-24 -22 ${LW + 48} 144" width="${Math.round((LW + 48) * 5)}" height="720">${bg ? `<rect x="-24" y="-22" width="${LW + 48}" height="144" fill="${bg}"/>` : ''}<path d="${D}" fill="${c}"/><g transform="translate(${W + gapX} 56)"><path d="${word.d}" fill="${c}"/></g><rect x="${W + gapX}" y="66" width="${word.w}" height="0.55" fill="${sub}"/><g transform="translate(${W + gapX + (word.w - tag.w) / 2} 82)"><path d="${tag.d}" fill="${sub}"/></g></svg>\n`;
const stacked = (c, sub, bg) => { const w = Math.max(word.w, 160); return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-w / 2 - 20} -20 ${w + 40} 230" width="${Math.round((w + 40) * 5)}" height="1150">${bg ? `<rect x="${-w / 2 - 20}" y="-20" width="${w + 40}" height="230" fill="${bg}"/>` : ''}<g transform="translate(${-W / 2} 0)"><path d="${D}" fill="${c}"/></g><g transform="translate(${-word.w / 2} 160)"><path d="${word.d}" fill="${c}"/></g><rect x="${-word.w / 2}" y="170" width="${word.w}" height="0.55" fill="${sub}"/><g transform="translate(${-tag.w / 2} 186)"><path d="${tag.d}" fill="${sub}"/></g></svg>\n`; };
const icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="1024" height="1024"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#12306a"/><stop offset="1" stop-color="#040c1d"/></linearGradient></defs><rect width="200" height="200" rx="44" fill="url(#bg)"/><g transform="translate(100 100) scale(1.12) translate(${-WC / 2} ${-50})"><path d="${DC}" fill="#ffffff"/></g></svg>\n`;
const files = {
  'ja-monogram-white.svg': mark('#ffffff'), 'ja-monogram-navy.svg': mark('#071530'), 'ja-monogram-gold.svg': mark('#c9a96a'), 'ja-monogram-black.svg': mark('#0b0b0c'),
  'ja-seal-gold-on-black.svg': seal('#c9a96a', '#0b0b0c'), 'ja-seal-white.svg': seal('#ffffff'), 'ja-seal-navy.svg': seal('#071530'),
  'ja-lockup-white-on-navy.svg': lockup('#ffffff', '#a8b3c2', '#071530'), 'ja-lockup-gold-on-black.svg': lockup('#c9a96a', '#8c7a55', '#0b0b0c'), 'ja-lockup-navy.svg': lockup('#071530', '#4a5a76'),
  'ja-stacked-white-on-navy.svg': stacked('#ffffff', '#a8b3c2', '#071530'), 'ja-stacked-gold-on-black.svg': stacked('#c9a96a', '#8c7a55', '#0b0b0c'),
  'ja-app-icon.svg': icon, 'ja-monogram-compact-white.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-16 -16 ${WC + 32} 132" width="${Math.round((WC + 32) * 10)}" height="1320"><path d="${DC}" fill="#ffffff"/></svg>\n`, 'ja-monogram-compact-navy.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-16 -16 ${WC + 32} 132" width="${Math.round((WC + 32) * 10)}" height="1320"><path d="${DC}" fill="#071530"/></svg>\n`,
};
(async () => {
  fs.mkdirSync(out, { recursive: true });
  for (const f of fs.readdirSync(out)) if (/\.(svg|png)$/.test(f)) fs.unlinkSync(`${out}/${f}`);
  for (const [n, s] of Object.entries(files)) { fs.writeFileSync(`${out}/${n}`, s); await sharp(Buffer.from(s), { density: 150 }).png().toFile(`${out}/${n.replace('.svg', '.png')}`); }
  fs.writeFileSync('identity.json', JSON.stringify({ d: D, w: W, h: H, dc: DC, wc: WC, seal: sealD, word: word.d, wordW: word.w, tag: tag.d, tagW: tag.w }));
  console.log('W', W, '·', Object.keys(files).length, 'files');
})();
