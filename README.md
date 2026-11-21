# JAF-AURION — Agency Website

Premium, mobile-first website for the JAF-AURION digital solutions agency.
Built with **React 18 (Create React App)**, **Tailwind CSS 3**, **Framer Motion**, **GSAP ScrollTrigger**,
**Lenis** (desktop smooth scroll), a custom **WebGL** aurora shader and **Phosphor** icons.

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

- `contact` — email, phone / WhatsApp (country code at the top of the file), Instagram
- `packageGroups` / `startingPrice` — prices (`price: null` shows "Custom")
- `services`, `processSteps`, `faqs` — copy
- `projects` — case studies shown in "Selected work" (artwork = animated UI mockups in `ProjectVisual.jsx`)
- `stats` — the numbers in the Studio section (**replace with your real numbers**)

## Contact form

There is no backend: the form validates, then opens the visitor's email app with a pre-filled brief to
`contact.email`. To receive submissions directly, swap the `mailto:` logic in `src/sections/Contact.jsx`
for Formspree, EmailJS or your own API.

## Structure

```
public/brand/            logo cut-outs (WebP), favicons, PWA icons
scripts/preview.js       production preview server for phone testing
src/
  App.jsx                intro + progressive page build (below-the-fold is a lazy chunk)
  context/AppContext     intro state, Lenis (desktop only), scroll lock, scrollTo()
  components/            Splash ("Horizon" intro), Navbar + MobileMenu, AuroraCanvas (WebGL),
                         LogoEmblem, RevealText, TextRoll, Button, Marquee, Chapter,
                         ProjectVisual (UI mockups), ServiceVisual, Cursor…
  sections/              Hero, Ribbons, Studio, Services, Work, Process, Packages, Faq, Contact, Footer
  data/content.js        all editable content
tailwind.config.js       brand tokens (abyss / navy / aurion blue / glow cyan / chrome / pearl / ink)
assets-source/           original logo file
```

## Performance notes

- Fonts are self-hosted (`@fontsource`) — no render-blocking third-party requests.
- No `filter: blur()` on large layers; frosted glass only on desktop.
- Touch devices use native scrolling; decorative CSS loops pause when off-screen.
- The WebGL aurora renders at reduced resolution, 30 fps on phones, and pauses when not visible.
- Respects `prefers-reduced-motion`.
