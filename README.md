# Enterprise Lawn Care Website

Production website for [Enterprise Lawn Care](https://www.enterpriselawncarekc.com/) implementing the client-approved **Concept 3 — Bold & Innovative** design.

## Stack

- Vite + React 19 + TypeScript
- React Router (`/`, `/our-work`, `/holiday-lighting`, `/estimate`)
- Tailwind CSS v4 + custom Concept 3 styles
- Static deploy ready for Cloudflare Pages

## Scripts

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Deploy (Cloudflare Pages)

- Build command: `npm run build`
- Output directory: `dist`
- SPA fallback: `public/_redirects` → `/* /index.html 200` (copied into `dist/_redirects` on build) so direct loads/refreshes of `/our-work`, `/holiday-lighting`, and `/estimate` do not 404

## Routes & links

- `/` — Concept 3 homepage (no gallery images). Contact form lives at `#contact`.
- `/estimate` — request-estimate form (lazy-loaded route)
- `/our-work` — Lawns gallery (lazy-loaded route)
- `/holiday-lighting` — holiday lighting page + Holiday Lights gallery + estimate form
- Pay Now: https://www.yardbook.com/204720/pay_now
- Phone: `tel:816-263-7965`
- Anchors: `#services`, `#about`, `#service-areas`, `#contact`

## Our Work gallery photos

Add client photos under:

- `public/assets/gallery/lawns/` — lawn / landscaping work (shown on `/our-work`)
- `public/assets/gallery/holiday/` — holiday lighting installs (shown on `/holiday-lighting`)

Then register each file in `src/data/gallery.ts` with `{ src, alt, category: 'lawns' | 'holiday' }`. Prefer descriptive filenames (e.g. `lawn-retaining-wall.jpg`).

## Notes for go-live

- Contact form and estimate form are client-side validated with a success state; wire to email/CRM/backend before launch.
- Homepage contact form collects Full Name, Email, Phone Number, and an optional Message. Estimate requests go to `/estimate`.
- Package names (Mowing / Mow + Maintain / All-Inclusive) come from Concept 3 — confirm with client.
- Several hero/service photos are Concept 3 placeholders under `public/assets/gen/` — swap for final photography when available.
