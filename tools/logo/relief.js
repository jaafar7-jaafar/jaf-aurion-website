/*
 * Bakes the seal into one small texture for the hero shader (src/components/SealCanvas.jsx).
 *   R  signed distance to the JA letters   (0.5 = edge) → stays sharp at any zoom
 *   G  bevel height of the letters         → lighting
 *   B  signed distance to the ring lettering
 * usage: node relief.js ../../public/brand/seal-relief.webp
 */
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const src = fs.readFileSync(path.join(__dirname, '../../src/components/sealPaths.js'), 'utf8');
const TEXT = src.match(/SEAL_TEXT\s*=\s*'([^']+)'/)[1];
const JA = fs.readFileSync(path.join(__dirname, '../../src/components/JAMark.jsx'), 'utf8').match(/JA_D = '([^']+)'/)[1];
const N = 640;
const SS = 4; // supersample
const R = 96.9; // outer ring of the seal, in logo units
const box = `${42.885 - R} ${50 - R} ${2 * R} ${2 * R}`;

const mask = async (d) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" width="${N * SS}" height="${N * SS}"><rect x="-200" y="-200" width="600" height="600" fill="#000"/><path d="${d}" fill="#fff"/></svg>`;
  return sharp(Buffer.from(svg)).greyscale().raw().toBuffer();
};

// exact 1-D squared distance transform (Felzenszwalb & Huttenlocher), run on rows then columns
function edt(f, w, h) {
  const run = (get, set, n) => {
    const v = new Int32Array(n), z = new Float64Array(n + 1), g = new Float64Array(n);
    for (let i = 0; i < n; i++) g[i] = get(i);
    let k = 0; v[0] = 0; z[0] = -1e20; z[1] = 1e20;
    for (let q = 1; q < n; q++) {
      let s;
      do { const p = v[k]; s = (g[q] + q * q - (g[p] + p * p)) / (2 * q - 2 * p); } while (s <= z[k] && --k > -1);
      k++; v[k] = q; z[k] = s; z[k + 1] = 1e20;
    }
    for (let q = 0, j = 0; q < n; q++) { while (z[j + 1] < q) j++; set(q, (q - v[j]) ** 2 + g[v[j]]); }
  };
  for (let x = 0; x < w; x++) run((i) => f[i * w + x], (i, val) => { f[i * w + x] = val; }, h);
  for (let y = 0; y < h; y++) run((i) => f[y * w + i], (i, val) => { f[y * w + i] = val; }, w);
  return f;
}
const signed = (m, w) => {
  const inside = new Float64Array(m.length), outside = new Float64Array(m.length);
  for (let i = 0; i < m.length; i++) { inside[i] = m[i] > 127 ? 1e12 : 0; outside[i] = m[i] > 127 ? 0 : 1e12; }
  edt(inside, w, w); edt(outside, w, w);
  return Float32Array.from(inside, (v, i) => (Math.sqrt(v) - Math.sqrt(outside[i])) / SS);
};

(async () => {
  const W = N * SS;
  const [ja, tx] = (await Promise.all([mask(JA), mask(TEXT)])).map((m) => signed(m, W));
  const out = Buffer.alloc(N * N * 3), bevel = Buffer.alloc(N * N);
  const at = (a, x, y) => { let v = 0; for (let j = 0; j < SS; j++) for (let i = 0; i < SS; i++) v += a[(y * SS + j) * W + x * SS + i]; return v / (SS * SS); };
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const i = y * N + x;
    out[i * 3] = Math.max(0, Math.min(255, 127.5 + at(ja, x, y) * (127.5 / 34)));
    out[i * 3 + 2] = Math.max(0, Math.min(255, 127.5 + at(tx, x, y) * (127.5 / 8)));
    const h = Math.max(0, Math.min(1, at(ja, x, y) / 15));
    bevel[i] = 255 * Math.sin((h * Math.PI) / 2);
  }
  const soft = await sharp(bevel, { raw: { width: N, height: N, channels: 1 } }).blur(1.6).toColourspace('b-w').raw().toBuffer();
  for (let i = 0; i < N * N; i++) out[i * 3 + 1] = soft[i];
  const file = process.argv[2];
  await sharp(out, { raw: { width: N, height: N, channels: 3 } }).webp({ lossless: true, effort: 6 }).toFile(file);
  console.log(file, fs.statSync(file).size);
})();
