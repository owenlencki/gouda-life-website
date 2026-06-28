# The Gouda Life — Cheese & Market (website redesign)

A fun, modern marketing site for **The Gouda Life Cheese & Market**, 112 N. Main St.,
Waupaca, WI. Built to replace the existing templated site with something warmer, faster,
and more on-brand — featuring an interactive, clickable Gouda cheese character in the hero.

## 🔗 Live demo

**https://owenlencki.github.io/gouda-life-website/**

Hosted free on GitHub Pages (no Netlify). The demo carries a `noindex` tag so it stays out
of search results and never competes with the shop's real site — remove that line in
`index.html` if/when this becomes the live site.

## Stack

- **Vite + React 18 + TypeScript**
- **Tailwind CSS v4** (custom Gouda-gold / espresso design system in `src/index.css`)
- Self-hosted variable fonts (Fraunces + Hanken Grotesk) via Fontsource
- Lucide icons
- No backend — a single static page.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build to /dist
npm run preview  # preview the production build
npm run deploy   # build + publish to GitHub Pages (gh-pages branch)
```

After changing anything, run `npm run deploy` and the live link updates in ~30–60s.
The site is served from the `/gouda-life-website/` subpath, so image URLs go through a
small `asset()` helper in `src/content.ts` that respects Vite's `base` (configured in
`vite.config.ts`).

## How it's organized

- `src/content.ts` — **single source of truth** for all copy, hours, reviews, FAQs,
  offers, and image references. Edit business facts here; components read from it.
- `src/components/InteractiveCheese.tsx` — the clickable cheese (chomps, spins, throws
  crumbs, counts bites, cycles cheese puns). Keyboard-operable and motion-safe.
- `src/components/*` — one component per page section.
- `public/images/*.webp` — real shop photos, re-hosted and optimized.

## Where the content came from

Everything is pulled from the business's **real** listings — their own site (and its
content endpoints), Google reviews, Yelp, and the Waupaca County Post feature
*"Main Street gets cheesier"* (James Card). **All reviews are real and verbatim; nothing
was invented.** Photos were downloaded from the shop's own image CDN + public listings,
then re-hosted locally and converted to WebP.

## ⚠️ Verify before going live

A few details were sourced from press / aggregators rather than confirmed by the shop.
They're marked `<verify>` in `src/content.ts`. Confirm with the owner first:

1. **Owner name** — "Sheila Jacobsen" comes from the Waupaca County Post article, not the
   shop's own channels. Confirm spelling and that she's happy to be named.
2. **Email** — `thegoudalife@icloud.com` was reassembled from an obfuscated contact field.
   Confirm it's correct before relying on the `mailto:` link.
3. **Hours** — reconciled from three sources (own site, Yelp, Google) and believed current,
   but worth a quick confirmation.
4. **Founding year** — intentionally **not** stated (sources conflicted 2022 vs 2023). The
   "opened Nov. 18, sold out six cheeses" detail is solid; the year is not.
5. **Map geo coordinates** in the JSON-LD (`index.html`) are approximate for downtown
   Waupaca — fine for now, but can be set exactly.
6. **Photos** — these are the shop's own marketing photos re-hosted here. For best quality
   and clean licensing, ask the owner for the original high-res files.

## Notable build choices

- Real photo hero with the interactive cheese as the playful focal point.
- Honest social proof: real verbatim reviews with platform attribution; **no fabricated
  aggregate star rating** (the live counts couldn't be verified, so none is claimed).
- Alternating light/dark section rhythm; editorial zig-zag offer cards; masonry gallery.
- Accessibility: semantic landmarks, visible focus rings, keyboard-operable widgets,
  `prefers-reduced-motion` paths, 44px+ tap targets, sticky mobile call/directions bar.
- SEO: per-page meta, `GroceryStore` + `FAQPage` JSON-LD, descriptive alt text, preloaded
  LCP image, lazy-loaded below-the-fold images and the map embed (facade pattern).
