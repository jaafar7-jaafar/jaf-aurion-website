# JAF-AURION — Agency Website

Premium, mobile-first website for the JAF-AURION digital solutions agency.
Built with **React 18 (Create React App)**, hand-written CSS, a custom **WebGL** seal and canvas line work.

Live: https://jaf-aurion.vercel.app

## Run locally

```bash
npm install
npm start          # dev server → http://localhost:3000 (heavy, for development only)
```

### Test the real (fast) site on your phone

The dev server is much slower than the real site. To see true performance on your phone:

```bash
npm run build      # optimised production build → /build
npm run preview    # serves it on your Wi-Fi — open the "Network" URL on your phone
```

## Deploy (Vercel)

The repo is connected to Vercel — every push to `main` deploys automatically.
Settings live in `vercel.json` (build command, output folder `build`, cache headers).

## Edit content

Everything editable is in **`src/data/content.js`**:

- `contact`: email, phone / WhatsApp (country code at the top of the file), Instagram
- `facts`, `pos`, `kinora`, `clients`, `alsoBuilt`: real products, real client work and real figures. Keep them true.
- `services`: copy, plus `seal`, the few numbers that draw each service's rosette
- `processSteps`, `packageGroups` (`price: null` prints "Fixed quote"), `faqs`

Screenshots are in `public/work/` (WebP). They come from the running apps with demo data. The Kinora screens show
anatomy under CC BY 4.0, so keep the credit line under that section.

## Contact form

There is no backend. The form checks the name and message, then opens WhatsApp (or the email app) with the brief
written out, ready to send. A note chosen in Pricing fills in the brief.

## Design

The whole site is one idea: the brand seal, and the engraving that seals and banknotes are made of.

- **Hero** `components/SealCanvas.jsx`: the seal drawn line by line in a WebGL shader, lit from the pointer. Scrolling
  moves the camera into the J until its white stem becomes the next, white, section.
- **AURION POS** `components/SplitNote.jsx`: one bill paid in dollars and pounds. Drag the seam. Same rounding as the app.
- **Services**: one rosette melts into the shape of the service in focus (`lib/rosette.js`).
- **Process**: the five "states" of a seal, from construction lines to finished print.
- **Pricing**: each package is a banknote (`lib/note.js`).
- **Contact**: the seal's ring fills as the brief is completed, and is pressed onto the letter when it is sent.

Colours: navy `#071530`, blue `#1344d8`, white, champagne `#ecd8a8`. Gold is foil: lines and seals only.
Type: Archivo (variable width), and Cinzel for the name.

## Structure

```
public/brand/        favicons, PWA icons, share image, seal-relief.webp (texture for the hero, made by tools/logo/relief.js)
public/work/         product and client screenshots
scripts/preview.js   production preview server for phone testing
src/App.jsx          page order
src/sections/        Hero, Pledge, Work, Services, Process, Pricing, Questions, Contact, Footer
src/components/      Header, SealCanvas, SplitNote, GuillocheArt, Seal, JAMark, Micro, Icons
src/lib/             scroll (Lenis + scroll hooks), rosette and note (line work)
src/index.css        all styles, tokens at the top
tools/logo/          generates the monogram, seal and logo kit
```

## Performance notes

- No animation library: the page is React, Lenis (mouse users only) and small canvas code.
- Line art is drawn shortly before it scrolls into view. Loops stop when off screen.
- The hero shader lowers its resolution on slow GPUs, and falls back to the flat seal without WebGL.
- `prefers-reduced-motion` gets a still seal, no camera move and finished drawings.
