# Enterprise Lawn Care Website

Production website for [Enterprise Lawn Care](https://www.enterpriselawncarekc.com/) implementing the client-approved **Concept 3 — Bold & Innovative** design.

## Stack

- Vite + React 19 + TypeScript
- React Router (`/` and `/holiday-lighting`)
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
- SPA fallback: `public/_redirects` → `/* /index.html 200` (copied into `dist/_redirects` on build) so direct loads/refreshes of `/holiday-lighting` do not 404

## Routes & links

- `/` — full Concept 3 homepage
- `/holiday-lighting` — holiday lighting page
- Pay Now: https://www.yardbook.com/204720/pay_now
- Phone: `tel:816-263-7965`
- Anchors: `#services`, `#about`, `#service-areas`, `#estimate`

## Notes for go-live

- Estimate form is client-side validated with a success state; wire to email/CRM/backend before launch.
- Package names (Mowing / Mow + Maintain / All-Inclusive) come from Concept 3 — confirm with client.
- Several hero/service photos are Concept 3 placeholders under `public/assets/gen/` — swap for final photography when available.
