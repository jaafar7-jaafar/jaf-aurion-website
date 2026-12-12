# JA monogram — generator

Rebuilds the JAF-AURION monogram and the whole identity kit in `assets-source/ja-logo/`.

```bash
cd tools/logo
npm install
npm run build
```

- `monogram.js` builds the mark from Cinzel 700 (OFL font): the J's stem sits on the A's apex axis,
  its top serif is mirrored into a symmetric crown, the J passes over the crossbar and under the
  A's left foot (true-offset gaps via paperjs-offset), stray fragments are removed.
- `export.js` writes the outlined SVG/PNG kit (monograms, lockups, stacked, app icon).
- `seal.js` writes the seal (two upright text arcs + diamonds).
- `usage.js` writes the usage pack to `assets-source/ja-logo/usage/` (social, ads, video, email, "Crafted by" badge)
  and the site icons to `public/brand/` (favicons, app icons, OG image).
- `board.js` renders material mockups (gold foil, chrome, blind emboss, seal) with headless Edge.
  Edit the browser path inside it if Edge is installed elsewhere.

After changing the mark, copy the new path into `src/components/JAMark.jsx` (`JA_D`, `JA_W`).
