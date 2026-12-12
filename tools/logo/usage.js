// Usage pack: every logo application (social, ads, video, email, web credit badge) + the site's icons.
// node usage.js <usage-out-dir> <public-brand-dir>
const fs = require('fs'); const path = require('path'); const sharp = require('sharp');
const fontkit = require('fontkit'); const { paper } = require('./lib'); const P = paper.Point;
const [OUT, PUB] = process.argv.slice(2);
const F = JSON.parse(fs.readFileSync('identity.json', 'utf8'));
const font = fontkit.openSync('node_modules/@fontsource/cinzel/files/cinzel-latin-600-normal.woff');
function text(str, size, track) {
  let x = 0; const parts = [];
  for (const ch of str) { const g = font.glyphForCodePoint(ch.codePointAt(0)); const p = new paper.CompoundPath(g.path.toSVG()); p.scale(size / font.unitsPerEm, -size / font.unitsPerEm, new P(0, 0)); p.translate(new P(x, 0)); parts.push(p.pathData); x += (g.advanceWidth * size) / font.unitsPerEm + track; }
  return { d: parts.join(' '), w: x - track };
}
const NAVY = '#071530', ABYSS = '#020814', GOLD = '#c9a96a', SILVER = '#a8b3c2', WHITE = '#ffffff';
const bgNavy = (w, h) => `<defs><radialGradient id="bg" cx="0.5" cy="0.4" r="0.8"><stop offset="0" stop-color="#12306a"/><stop offset="0.6" stop-color="${NAVY}"/><stop offset="1" stop-color="${ABYSS}"/></radialGradient></defs><rect width="${w}" height="${h}" fill="url(#bg)"/>`;
// primary (code) mark: height 100 units, width F.w · compact mark: width F.wc
const mark = (x, y, hPx, c, compact = false) => `<g transform="translate(${x} ${y}) scale(${hPx / 100})"><path d="${compact ? F.dc : F.d}" fill="${c}"/></g>`;
const markC = (cx, cy, hPx, c, compact = false) => mark(cx - ((compact ? F.wc : F.w) * hPx) / 200, cy - hPx / 2, hPx, c, compact);
// horizontal lockup in its own units (height ≈ 100), centred on (cx, cy) at scale s
const LW = F.w + 34 + F.wordW;
const lockup = (cx, cy, s, c, sub) => `<g transform="translate(${cx} ${cy}) scale(${s}) translate(${-LW / 2} -50)"><path d="${F.d}" fill="${c}"/><g transform="translate(${F.w + 34} 56)"><path d="${F.word}" fill="${c}"/></g><rect x="${F.w + 34}" y="66" width="${F.wordW}" height="0.55" fill="${sub}"/><g transform="translate(${F.w + 34 + (F.wordW - F.tagW) / 2} 82)"><path d="${F.tag}" fill="${sub}"/></g></g>`;
// stacked lockup: mark over name, centred at cx, top at y, total height ≈ 200*s
const stacked = (cx, y, s, c, sub) => `<g transform="translate(${cx} ${y}) scale(${s})"><g transform="translate(${-F.w / 2} 0)"><path d="${F.d}" fill="${c}"/></g><g transform="translate(${-F.wordW / 2} 160)"><path d="${F.word}" fill="${c}"/></g><rect x="${-F.wordW / 2}" y="170" width="${F.wordW}" height="0.55" fill="${sub}"/><g transform="translate(${-F.tagW / 2} 186)"><path d="${F.tag}" fill="${sub}"/></g></g>`;
const line = (str, size, track, cx, y, c) => { const t = text(str, size, track); return `<g transform="translate(${cx - t.w / 2} ${y})"><path d="${t.d}" fill="${c}"/></g>`; };
// brand seal (gold rings + lettering around a navy lens with the white mark), centred on (x, y), outer radius ≈ rPx
const SCX = F.wc / 2, SCY = F.h / 2;
const GOLDGRAD = `<linearGradient id="gf" gradientUnits="userSpaceOnUse" x1="0" y1="${SCY - 100}" x2="0" y2="${SCY + 100}"><stop offset="0" stop-color="#f6ecd4"/><stop offset="0.4" stop-color="#dcc08a"/><stop offset="0.7" stop-color="#a8854a"/><stop offset="1" stop-color="#ecd9ab"/></linearGradient><radialGradient id="lens" gradientUnits="userSpaceOnUse" cx="${SCX}" cy="${SCY - 22}" r="80"><stop offset="0" stop-color="#12306a"/><stop offset="0.6" stop-color="#071530"/><stop offset="1" stop-color="#030a18"/></radialGradient>`;
const sealMark = (x, y, rPx, ink = WHITE, lens = true) => { const k = rPx / 97; return `<defs>${GOLDGRAD}</defs><g transform="translate(${x} ${y}) scale(${k}) translate(${-SCX} ${-SCY})">${lens ? `<circle cx="${SCX}" cy="${SCY}" r="70" fill="url(#lens)"/>` : ''}<path d="${F.seal.rings}" fill="url(#gf)"/><path d="${F.seal.txt}" fill="url(#gf)"/><g transform="translate(${SCX} ${SCY}) scale(0.9) translate(${-SCX} ${-SCY})"><path d="${F.dc}" fill="${ink}"/></g></g>`; };
const SERVICES = 'WEBSITES  ·  WEB APPS  ·  SAAS  ·  POS SYSTEMS  ·  SEO';
const svg = (w, h, body, transparent = false) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${transparent ? '' : bgNavy(w, h)}${body}</svg>`;

const pack = {
  // social
  'social/profile-avatar-1080.png': [1080, 1080, markC(540, 540, 420, WHITE, true)],
  // Instagram / WhatsApp / TikTok avatar — the seal fills the circular crop
  'social/profile-avatar-seal-1080.png': [1080, 1080, sealMark(540, 540, 478)],
  'social/profile-avatar-seal-gold-on-black-1080.png': [1080, 1080, `<rect width="1080" height="1080" fill="#0b0b0c"/>` + sealMark(540, 540, 478, 'url(#gf)', false), true],
  'social/instagram-post-1080x1080.png': [1080, 1080, stacked(540, 230, 2.6, WHITE, SILVER) + line(SERVICES, 22, 3, 540, 950, GOLD)],
  'social/instagram-portrait-1080x1350.png': [1080, 1350, stacked(540, 320, 2.6, WHITE, SILVER) + line(SERVICES, 22, 3, 540, 1110, GOLD)],
  'social/story-1080x1920.png': [1080, 1920, stacked(540, 620, 2.65, WHITE, SILVER) + line(SERVICES, 22, 3, 540, 1500, GOLD) + line('JAF-AURION.VERCEL.APP', 24, 6, 540, 1760, SILVER)],
  'social/facebook-cover-1640x624.png': [1640, 624, lockup(820, 300, 3.1, WHITE, SILVER) + line(SERVICES, 18, 3, 820, 520, GOLD)],
  'social/linkedin-banner-1584x396.png': [1584, 396, lockup(1000, 190, 2.2, WHITE, SILVER) + line(SERVICES, 15, 3, 1000, 330, GOLD)],
  'social/youtube-banner-2560x1440.png': [2560, 1440, lockup(1280, 680, 3.4, WHITE, SILVER) + line(SERVICES, 22, 4, 1280, 900, GOLD)],
  'social/x-header-1500x500.png': [1500, 500, lockup(750, 230, 2.6, WHITE, SILVER) + line(SERVICES, 16, 3, 750, 420, GOLD)],
  // ads
  'ads/ad-square-1080x1080.png': [1080, 1080, stacked(540, 150, 2.6, WHITE, SILVER) + line('PREMIUM WEBSITES, APPS & POS', 30, 4, 540, 790, WHITE) + line('PROJECTS FROM $250', 26, 6, 540, 850, GOLD) + line('JAF-AURION.VERCEL.APP', 20, 6, 540, 990, SILVER)],
  'ads/ad-landscape-1200x628.png': [1200, 628, lockup(600, 250, 2.3, WHITE, SILVER) + line('PREMIUM WEBSITES, APPS & POS  ·  FROM $250', 22, 3, 600, 470, GOLD) + line('JAF-AURION.VERCEL.APP', 16, 5, 600, 560, SILVER)],
  'ads/ad-medium-rectangle-300x250.png': [300, 250, markC(150, 90, 70, WHITE) + line('JAF-AURION', 18, 4, 150, 172, WHITE) + line('FROM $250', 12, 4, 150, 205, GOLD)],
  'ads/ad-leaderboard-728x90.png': [728, 90, lockup(205, 45, 0.6, WHITE, SILVER) + line('WEBSITES · APPS · POS · FROM $250', 11.5, 1.6, 560, 50, GOLD)],
  // video
  'video/watermark-white-transparent-600.png': [600, 600, markC(300, 300, 260, WHITE), true],
  'video/watermark-gold-transparent-600.png': [600, 600, markC(300, 300, 260, GOLD), true],
  'video/lower-third-1920x220-transparent.png': [1920, 220, lockup(360, 110, 1.3, WHITE, SILVER), true],
  'video/end-card-1920x1080.png': [1920, 1080, stacked(960, 280, 2.3, WHITE, SILVER) + line('JAF-AURION.VERCEL.APP', 26, 6, 960, 900, GOLD)],
  // email + web
  'email/email-signature-600x160.png': [600, 160, lockup(300, 80, 0.95, WHITE, SILVER)],
  // site icons (public/brand)
  'PUB:favicon-48.png': [48, 48, `<rect width="48" height="48" rx="11" fill="${NAVY}"/>${markC(24, 24.5, 34, WHITE, true)}`, true],
  'PUB:favicon-32.png': [32, 32, `<rect width="32" height="32" rx="7" fill="${NAVY}"/>${markC(16, 16.4, 23, WHITE, true)}`, true],
  'PUB:apple-touch-icon.png': [180, 180, markC(90, 92, 110, WHITE, true)],
  'PUB:logo192.png': [192, 192, markC(96, 98, 118, WHITE, true)],
  'PUB:logo512.png': [512, 512, markC(256, 262, 316, WHITE, true)],
  'PUB:maskable-512.png': [512, 512, markC(256, 260, 250, WHITE, true)],
  'PUB:og-image-1200x630.png': [1200, 630, lockup(600, 270, 2.25, WHITE, SILVER) + line(SERVICES, 18, 3, 600, 500, GOLD)],
};
(async () => {
  for (const [name, [w, h, body, transparent]] of Object.entries(pack)) {
    const file = name.startsWith('PUB:') ? path.join(PUB, name.slice(4)) : path.join(OUT, name);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    await sharp(Buffer.from(svg(w, h, body, transparent))).png().toFile(file);
  }
  // favicon.svg (crisp at any size)
  fs.writeFileSync(path.join(PUB, 'favicon.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="${NAVY}"/>${markC(32, 32.6, 46, WHITE, true)}</svg>\n`);
  // "Crafted by JAF-AURION" credit badge for client websites (vector, dark + light)
  const by = text('CRAFTED BY', 7, 2.2), nm = text('JAF-AURION', 12, 2.6);
  const badge = (c, sub, bg, border) => { const w = 46 + Math.max(by.w, nm.w) + 16; return `<svg xmlns="http://www.w3.org/2000/svg" width="${w * 2}" height="88" viewBox="0 0 ${w} 44"><rect x="0.5" y="0.5" width="${w - 1}" height="43" rx="22" fill="${bg}" stroke="${border}"/><g transform="translate(14 9) scale(0.26)"><path d="${F.dc}" fill="${c}"/></g><g transform="translate(46 18)"><path d="${by.d}" fill="${sub}"/></g><g transform="translate(46 33)"><path d="${nm.d}" fill="${c}"/></g></svg>\n`; };
  fs.mkdirSync(path.join(OUT, 'web'), { recursive: true });
  fs.writeFileSync(path.join(OUT, 'web/crafted-by-badge-dark.svg'), badge(WHITE, SILVER, NAVY, 'rgba(255,255,255,0.15)'));
  fs.writeFileSync(path.join(OUT, 'web/crafted-by-badge-light.svg'), badge(NAVY, '#4a5a76', '#ffffff', 'rgba(7,21,48,0.15)'));
  fs.writeFileSync(path.join(OUT, 'web/crafted-by-snippet.html'), `<!-- "Crafted by JAF-AURION" footer credit — paste into a client site's footer -->
<a href="https://jaf-aurion.vercel.app" target="_blank" rel="noopener" title="Website crafted by JAF-AURION" style="display:inline-block;line-height:0">
  <img src="https://jaf-aurion.vercel.app/brand/crafted-by-badge-dark.svg" alt="Crafted by JAF-AURION" width="150" height="44" loading="lazy">
</a>
`);
  fs.copyFileSync(path.join(OUT, 'web/crafted-by-badge-dark.svg'), path.join(PUB, 'crafted-by-badge-dark.svg'));
  fs.copyFileSync(path.join(OUT, 'web/crafted-by-badge-light.svg'), path.join(PUB, 'crafted-by-badge-light.svg'));
  console.log('usage pack:', Object.keys(pack).length + 4, 'files');
})();
