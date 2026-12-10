# Goozookaa — website (Phase 1 landing page)

Screen-free toys and learning kits for ages 2–6. Vite + React + TypeScript, GSAP + Lenis motion, matter-js footer balls.
Everything is drawn in SVG/CSS: no image files, no outside requests. Fonts (Baloo Da 2, Hind Siliguri) are bundled.

## Run it
```bash
npm install
npm run dev      # http://localhost:5704
npm run build    # type check + production build into dist/
npm run lint
```

## Put it on GitHub (free hosting until the domain is bought)
1. Create an empty repo on GitHub, e.g. `goozookaa`.
2. In this folder: `git init && git add . && git commit -m "Goozookaa site" && git branch -M main`
3. `git remote add origin https://github.com/nikspire-wasib/goozookaa.git && git push -u origin main`
4. On GitHub: **Settings → Pages → Source: GitHub Actions**. The included workflow builds and publishes on every push.
5. Later, with the domain: Settings → Pages → Custom domain. Or deploy `dist/` to any host (Netlify, Vercel, cPanel); `base: './'` makes it work from any folder.

## Change content — one file: `src/config.ts`
- `SITE.whatsapp` — number like `8801XXXXXXXXX`. When set, WhatsApp buttons appear and the waitlist opens WhatsApp.
- `SITE.waitlistEndpoint` — URL that receives the form as JSON (Formspree, Google Apps Script…). **Set this or `whatsapp` before going live, or sign-ups are not saved.**
- `SITE.logoSrc` — put the master logo in `public/` (e.g. `logo.svg`) and set `logoSrc: 'logo.svg'`. Footer uses it.
- Social links and email.

## Add products later
In `KITS` (config.ts) each kit takes:
- `image: 'products/writing-kit.webp'` — put the photo in `public/products/` (WebP, ~1000px, under 150 KB). The drawn box is replaced by the photo.
- `price: '৳ 1,250'` — shows in Vermilion (brand rule: Vermilion is for prices and buy buttons only).
Use `<Button variant="buy">` for buy buttons.

## Before launch (needs NIK / ABRAR)
- Delivery charges and times, return policy → `src/components/Policies.tsx` (drafts marked "Draft").
- "How we check" steps → `src/sections/Checked.tsx` (draft, ABRAR to confirm).
- Goozoo mascot here is an interim drawing (`src/components/Face.tsx`); swap when the master mascot is ready.
- Confirm the Facebook page URL in config.
- Add Meta Pixel / GA4 only after the privacy text mentions them.

## Scripts and checks
`window.__ready` turns true when the hero intro is done; `window.__gzk.goTo('quiz')` jumps to a section.
Reduced motion is honoured (no smooth scroll, intro, reveals or tilts; eyes still follow the cursor).
