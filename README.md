# Healthy Living Web — Immersive 3D Storefront

**Your Health Is Your Wealth.** A premium, cinematic e-commerce experience for
Healthy Living Kenya — everyday wellness essentials presented with real-time 3D
product renders, dark glassmorphism design, and complete checkout with M-Pesa
and WhatsApp ordering.

This is the **storefront website** of a two-site system:

| Site | Repository | What it does |
|---|---|---|
| Storefront (this repo) | `healthy-living-web` | Public shop: 3D catalog, cart, checkout, orders, contact |
| Owner console | `admin-web-for-healthy-living` | Separate admin website that syncs with this store's secured API |

---

## Highlights

- **True 3D products** — every product is a parametric 3D model (React Three
  Fiber) rebuilt from the real packaging: proportions, cap shapes and label art
  measured from the actual product photographs. Labels wrap a full 360°.
- **Swipe between 3D & real photos** — each product modal is a gallery: the 3D
  model first, then the actual photographs of the product you will receive.
- **Dark glassmorphism design system** — midnight palette, glass panels,
  spring animations, magnetic buttons, cinematic scroll storytelling.
- **Complete e-commerce** — catalog with categories/search/sort, wishlist,
  cart, checkout with delivery fees, order numbers, stock handling.
- **M-Pesa Daraja STK Push** — credentials live server-side only; runs in a
  clearly-labelled demo mode until credentials are configured.
- **WhatsApp ordering** — auto-generated order messages (customer, items,
  prices, delivery address, order number) via `wa.me` links. The business
  number is configurable — never hard-coded.
- **Honest content** — all product facts and pack text come from the real
  photographs. No invented ingredients, reviews or claims.

## Tech stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS 4 + shadcn/ui (New York style) + Lucide icons
- React Three Fiber + drei (3D), Framer Motion (animation)
- Prisma ORM + SQLite, Zustand, TanStack Query
- z-ai-web-dev-sdk powered features where applicable

## Getting started

```bash
bun install            # also restores binary assets (see note below)
cp .env.example .env   # configure secrets
bun run db:push        # create the SQLite schema
bun run db:seed        # seed the 11 real products + owner account
bun run dev            # http://localhost:3000
```

Owner console: run the [admin-web-for-healthy-living](../admin-web-for-healthy-living)
project (port 3001) and optionally set `ADMIN_PROXY_URL=http://localhost:3001`
to mount it at `/admin-portal` on this storefront for local development.

### Binary assets note

Product photography is stored **base64-encoded under `assets/b64/`** so that
this repository stays text-only (it is published through the GitHub REST API,
which only accepts text content). `bun install` runs
`scripts/restore-assets.mjs` automatically, which decodes the mirror into
`public/`. Nothing else is required — after install, the site is fully
self-contained.

To regenerate the 3D wrap-around label textures from the front-label art:

```bash
python3 scripts/make-wrap-labels.py
```

## Deployment (Vercel)

1. Import this repository in Vercel.
2. Set the environment variables from `.env.example`
   (`DATABASE_URL` can point at a hosted Postgres by changing the Prisma
   provider, or keep SQLite for small deployments).
3. Deploy. Then deploy the admin console repo separately and set
   `NEXT_PUBLIC_ADMIN_URL` here to its public URL.

## Security model

- Admin API (`/api/admin/*`) is protected by scrypt password hashing and
  HMAC-signed, httpOnly session cookies — 12-hour expiry.
- The admin **UI is not part of this site** (smaller attack surface): it lives
  in the separate `admin-web-for-healthy-living` website and talks to this
  store's API server-to-server.
- M-Pesa credentials, WhatsApp number and auth secrets are only ever read on
  the server.
- Payments fall back to an honest, clearly-labelled demo mode when M-Pesa
  credentials are absent — never a fake success screen.

## License

© Healthy Living Awareness, Nairobi, Kenya. All product photography and pack
artwork belongs to Healthy Living.
