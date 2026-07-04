# Capital Smart Motors — Gujranwala (Coming Soon)

A cinematic, dark-luxury coming-soon landing page for **Capital Smart Motors**, an
automotive house bringing next-generation smart electric vehicles to Gujranwala.

Rebuilt from design feedback into a story-driven single page: a hero with a real visual
anchor (an SVG Zeekr X–style silhouette), an integrated email capture, staggered
scroll-reveal motion, a live countdown, and a reserve/footer — all reduced-motion safe.

## Stack

Plain **static HTML / CSS / JS** — no framework, no build step.

- `index.html` — markup and inline hero SVG
- `styles.css` — design tokens, layout, motion, responsive + reduced-motion
- `main.js` — scroll reveals, hero parallax, countdown, email success state
- `favicon.svg` — brand mark

Fonts (Archivo / Archivo Expanded) load from Google Fonts in the visitor's browser, with
system fallbacks.

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy on Vercel

No configuration needed — it's a static site. Point a Vercel project at this repo; Vercel
serves `index.html` at the root. (Framework preset: **Other** / no build command,
output directory `.`)

## Notes

- The email form is **visual-only**: on submit it shows a success state but does not yet
  store addresses. To collect real signups, wire the form to a service such as Formspree
  or a serverless endpoint.
- The countdown targets a placeholder opening date in `main.js` (`targetTime`) — update it
  to the real launch date.
