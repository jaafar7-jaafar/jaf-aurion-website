/*
 * Serves the production build on your local network so you can test the real,
 * optimised site on your phone (the dev server is much heavier and will feel slow).
 *
 *   npm run build
 *   npm run preview      → open the "Network" URL on your phone (same Wi-Fi)
 */
const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');
const zlib = require('zlib');

const root = path.join(__dirname, '..', 'build');
const port = Number(process.env.PORT) || 5000;
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.map': 'application/json',
  '.woff2': 'font/woff2',
};

if (!fs.existsSync(path.join(root, 'index.html'))) {
  console.error('\n  No production build found. Run "npm run build" first.\n');
  process.exit(1);
}

http
  .createServer((req, res) => {
    let urlPath;
    try {
      urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
    } catch {
      res.writeHead(400);
      return res.end();
    }
    let file = path.normalize(path.join(root, urlPath));
    if (!file.startsWith(root)) {
      res.writeHead(403);
      return res.end();
    }
    if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) file = path.join(root, 'index.html'); // SPA fallback

    const ext = path.extname(file);
    const immutable = file.includes(`${path.sep}static${path.sep}`);
    const headers = {
      'Content-Type': types[ext] || 'application/octet-stream',
      'Cache-Control': immutable ? 'public, max-age=31536000, immutable' : 'no-cache',
    };
    const gzip = /\.(js|css|html|json|svg|txt|map)$/.test(ext) && /\bgzip\b/.test(req.headers['accept-encoding'] || '');
    if (gzip) headers['Content-Encoding'] = 'gzip';
    res.writeHead(200, headers);
    const stream = fs.createReadStream(file);
    (gzip ? stream.pipe(zlib.createGzip()) : stream).pipe(res);
  })
  .listen(port, '0.0.0.0', () => {
    const lan = Object.values(os.networkInterfaces())
      .flat()
      .find((i) => i && i.family === 'IPv4' && !i.internal);
    console.log('\n  JAF-AURION — production preview');
    console.log(`  Local:    http://localhost:${port}`);
    console.log(`  Network:  ${lan ? `http://${lan.address}:${port}` : 'n/a'}   ← open this on your phone (same Wi-Fi)\n`);
  });
