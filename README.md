# Enterprise Lawn Care Website

Production website for [Enterprise Lawn Care](https://www.enterpriselawncarekc.com/) implementing the client-approved **Concept 3 — Bold & Innovative** design.

## Stack

- **Astro** (`output: 'static'`) + TypeScript
- Tailwind CSS v4 (via `@tailwindcss/vite`) + custom Concept 3 styles
- Static deploy ready for **Render Static Site** and Cloudflare Pages
- Cloudflare Worker (`workers/estimate-api`) sends form emails via **Resend**

## Scripts

```bash
npm ci
npm run dev      # http://0.0.0.0:4321
npm run build    # writes static HTML to dist/
npm run preview
```

## Routes

| Path | Page |
| --- | --- |
| `/` | Homepage (no gallery images). **General Contact** form at `#contact` |
| `/estimate` | Lawn Care **Estimate** request form |
| `/our-work` | Lawn Care gallery (lawn and cleanup photos + lightbox) |
| `/landscaping` | Landscaping services page + landscaping gallery |
| `/holiday-lighting` | Holiday Lighting page + holiday gallery (29 photos) + holiday estimate form |

- Pay Now: https://www.yardbook.com/204720/pay_now
- Phone: `816-263-7965`
- Address: `614 W. Main St., Odessa, MO 64076`
- Anchors: `#services`, `#about`, `#service-areas`, `#contact`

## Deploy — Render Static Site

Use the included `render.yaml`, or create a **Static Site** manually:

| Setting | Value |
| --- | --- |
| Build Command | `npm ci && npm run build` |
| Publish Directory | `dist` |

Environment variables:

| Name | Purpose |
| --- | --- |
| `PUBLIC_ESTIMATE_API_URL` | Full Worker URL for form POSTs (e.g. `https://enterprise-lawn-care-estimate-api.<account>.workers.dev/api/estimate`) |
| `PUBLIC_SITE_URL` | Canonical site origin (default `https://www.enterpriselawncarekc.com`) |

Cloudflare Pages previews can use the same build (`npm run build` → `dist`). Do **not** put a root `wrangler.toml` in this repo — the Worker lives only under `workers/estimate-api/`.

## Deploy — Cloudflare Worker (Resend)

Account: **jtwonine-cf** (or your linked Cloudflare account).

```bash
cd workers/estimate-api
npm ci
npx wrangler secret put RESEND_API_KEY
npx wrangler secret put ESTIMATE_TO_EMAIL
# ESTIMATE_TO_EMAIL accepts one or more comma-separated addresses, e.g.:
# Jake@enterpriselawncarekc.com,ferret9@gmail.com
npx wrangler secret put ESTIMATE_FROM_EMAIL
# CORS allow-list (comma-separated exact origins and/or *.pages.dev / *.onrender.com):
npx wrangler secret put ALLOWED_ORIGINS
# Example ALLOWED_ORIGINS:
# https://www.enterpriselawncarekc.com,https://enterpriselawncarekc.com,*.pages.dev,*.onrender.com
npx wrangler deploy
```

Worker name: `enterprise-lawn-care-estimate-api`

### Endpoints (aliases)

- `OPTIONS|POST /api/estimate`
- `OPTIONS|POST /api/contact`
- `POST /` (alias)

JSON body includes `formType`:

| `formType` | Where | Email subject label |
| --- | --- | --- |
| `contact` | Homepage `#contact` | General Contact |
| `estimate` | `/estimate` | Lawn Care Estimate Request |
| `holiday-estimate` | `/holiday-lighting` | Holiday Lighting Estimate Request |

Honeypot field: `website` (if filled → `{ ok: true }` without calling Resend).  
Customer `email` is set as Resend `reply_to` when provided.

If `PUBLIC_ESTIMATE_API_URL` is unset (e.g. early Pages preview), forms show a graceful “call us” message instead of throwing.

## Our Work gallery photos

- `public/assets/gallery/lawns/` — lawn photos (`category: 'lawns'`, shown on `/our-work`) and landscaping photos (`category: 'landscaping'`, shown on `/landscaping`)
- `public/assets/gallery/holiday/` — holiday lighting (shown on `/holiday-lighting`)

Register each file in `src/data/gallery.ts`.

## Notes

- Package names (Mowing / Mow + Maintain / All-Inclusive) come from Concept 3 — confirm with client.
- Several hero/service photos under `public/assets/gen/` are Concept 3 placeholders.
