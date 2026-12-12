const fs = require('fs'); const path = require('path'); const puppeteer = require('puppeteer-core');
const F = JSON.parse(fs.readFileSync('identity.json', 'utf8')); const { d: D, w: W, h: H } = F; const DC = F.dc, WC = F.wc;
const out = process.argv[2];
const cx = W / 2, cy = H / 2;
// a centred mark inside an 800x800 panel (viewBox units)
const fit = Math.min(4.4, 620 / W);
const placed = (inner, scale = 1) => `<g transform="translate(400 400) scale(${fit * scale}) translate(${-cx} ${-cy})">${inner}</g>`;
const grain = (id, base, amt) => `<filter id="${id}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="7" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 ${base} 0 0 0 0 ${base} 0 0 0 0 ${base} 0 0 0 ${amt} 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>`;
const panel = (body, defs = '') => `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800"><defs>${defs}</defs>${body}</svg>`;
// 1 · gold foil on black card
const gold = panel(`
  <rect width="800" height="800" fill="#0c0c0d"/><rect width="800" height="800" fill="#fff" filter="url(#g1)"/>
  ${placed(`<path d="${D}" fill="#000" opacity="0.55" transform="translate(0.5 0.8)" filter="url(#soft)"/><path d="${D}" fill="url(#goldGrad)" filter="url(#foil)"/>`)}
  <text x="400" y="742" text-anchor="middle" fill="#8c7a55" font-family="Georgia" font-size="15" letter-spacing="6">GOLD FOIL · BLACK CARD</text>`,
  `${grain('g1', 1, 0.05)}
   <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8a6a33"/><stop offset="0.28" stop-color="#f3dfa5"/><stop offset="0.5" stop-color="#b48a4a"/><stop offset="0.72" stop-color="#f7e7b8"/><stop offset="1" stop-color="#8f6d36"/></linearGradient>
   <filter id="soft"><feGaussianBlur stdDeviation="0.6"/></filter>
   <filter id="foil" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur in="SourceAlpha" stdDeviation="0.5" result="b"/><feSpecularLighting in="b" surfaceScale="2.2" specularConstant="1.1" specularExponent="22" lighting-color="#fff6dc" result="s"><feDistantLight azimuth="225" elevation="48"/></feSpecularLighting><feComposite in="s" in2="SourceAlpha" operator="in" result="sp"/><feComposite in="SourceGraphic" in2="sp" operator="arithmetic" k1="0" k2="1" k3="0.75" k4="0"/></filter>`);
// 2 · blind emboss on ivory paper
const emboss = panel(`
  <rect width="800" height="800" fill="#efe9de"/><rect width="800" height="800" fill="#000" filter="url(#g2)"/>
  ${placed(`<path d="${D}" fill="#ffffff" opacity="0.9" transform="translate(-0.35 -0.35)" filter="url(#eb)"/><path d="${D}" fill="#5c4f3a" opacity="0.32" transform="translate(0.45 0.45)" filter="url(#eb)"/><path d="${D}" fill="#efe9de"/>`)}
  <text x="400" y="742" text-anchor="middle" fill="#9a8f7c" font-family="Georgia" font-size="15" letter-spacing="6">BLIND EMBOSS · IVORY PAPER</text>`,
  `${grain('g2', 0, 0.07)}<filter id="eb" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="0.35"/></filter>`);
// 3 · chrome on navy
const chrome = panel(`
  <rect width="800" height="800" fill="url(#navyBg)"/>
  ${placed(`<path d="${D}" fill="#1f7bff" opacity="0.5" filter="url(#bloom)"/><path d="${D}" fill="url(#chromeGrad)" filter="url(#chromeSpec)"/>`)}
  <text x="400" y="742" text-anchor="middle" fill="#7f8a9b" font-family="Georgia" font-size="15" letter-spacing="6">CHROME · BRAND NAVY</text>`,
  `<radialGradient id="navyBg" cx="0.5" cy="0.42" r="0.75"><stop offset="0" stop-color="#12306a"/><stop offset="0.6" stop-color="#071530"/><stop offset="1" stop-color="#020814"/></radialGradient>
   <linearGradient id="chromeGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="0.42" stop-color="#dfe7f1"/><stop offset="0.55" stop-color="#8d9db3"/><stop offset="0.62" stop-color="#e9eff6"/><stop offset="1" stop-color="#ffffff"/></linearGradient>
   <filter id="bloom" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"/></filter>
   <filter id="chromeSpec" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur in="SourceAlpha" stdDeviation="0.45" result="b"/><feSpecularLighting in="b" surfaceScale="2" specularConstant="0.9" specularExponent="30" lighting-color="#ffffff" result="s"><feDistantLight azimuth="235" elevation="52"/></feSpecularLighting><feComposite in="s" in2="SourceAlpha" operator="in" result="sp"/><feComposite in="SourceGraphic" in2="sp" operator="arithmetic" k1="0" k2="1" k3="0.6" k4="0"/></filter>`);
// 4 · seal, gold on black
const S = F.seal;
const seal = panel(`
  <rect width="800" height="800" fill="#0c0c0d"/><rect width="800" height="800" fill="#fff" filter="url(#g4)"/>
  <g transform="translate(400 392) scale(3.35) translate(${-WC / 2} ${-cy})" filter="url(#foil4)"><path d="${S.rings}" fill="url(#gold4)"/><path d="${S.txt}" fill="url(#gold4)"/><g transform="translate(${WC / 2} ${cy}) scale(0.94) translate(${-WC / 2} ${-cy})"><path d="${DC}" fill="url(#gold4)"/></g></g>
  <text x="400" y="770" text-anchor="middle" fill="#8c7a55" font-family="Georgia" font-size="15" letter-spacing="6">SEAL</text>`,
  `${grain('g4', 1, 0.05)}<linearGradient id="gold4" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8a6a33"/><stop offset="0.3" stop-color="#f1dca0"/><stop offset="0.55" stop-color="#b48a4a"/><stop offset="0.75" stop-color="#f5e3b0"/><stop offset="1" stop-color="#8f6d36"/></linearGradient>
   <filter id="foil4" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur in="SourceAlpha" stdDeviation="0.35" result="b"/><feSpecularLighting in="b" surfaceScale="1.6" specularConstant="1" specularExponent="22" lighting-color="#fff6dc" result="s"><feDistantLight azimuth="225" elevation="50"/></feSpecularLighting><feComposite in="s" in2="SourceAlpha" operator="in" result="sp"/><feComposite in="SourceGraphic" in2="sp" operator="arithmetic" k1="0" k2="1" k3="0.7" k4="0"/></filter>`);
// 5 · horizontal lockup band
const LW = W + 34 + F.wordW;
const lock = `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="420" viewBox="0 0 1600 420"><rect width="1600" height="420" fill="#071530"/><g transform="translate(800 210) scale(2.35) translate(${-LW / 2} ${-H / 2})"><path d="${D}" fill="#fff"/><g transform="translate(${W + 34} 56)"><path d="${F.word}" fill="#fff"/></g><rect x="${W + 34}" y="66" width="${F.wordW}" height="0.55" fill="#a8b3c2"/><g transform="translate(${W + 34 + (F.wordW - F.tagW) / 2} 82)"><path d="${F.tag}" fill="#a8b3c2"/></g></g></svg>`;
const html = `<!doctype html><html><body style="margin:0;background:#111;width:1600px"><div style="display:grid;grid-template-columns:800px 800px">${gold}${chrome}${emboss}${seal}</div>${lock}</body></html>`;
fs.writeFileSync('board.html', html);
(async () => {
  const b = await puppeteer.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', headless: 'new' });
  const p = await b.newPage(); await p.setViewport({ width: 1600, height: 2020, deviceScaleFactor: 1 });
  await p.goto('file:///' + path.resolve('board.html').replace(/\\/g, '/')); await new Promise((r) => setTimeout(r, 600));
  await p.screenshot({ path: path.join(out, 'ja-brand-board.png'), fullPage: true });
  for (const [i, name] of ['mockup-gold-foil', 'mockup-chrome-navy', 'mockup-blind-emboss', 'mockup-seal'].entries()) {
    const el = (await p.$$('svg'))[i]; await el.screenshot({ path: path.join(out, `${name}.png`) });
  }
  await b.close(); console.log('board ok');
})();
