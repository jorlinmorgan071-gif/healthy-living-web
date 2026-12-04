<p align="center">
  <img src="public/brand/repo-banner.png" alt="Healthy Living Web — immersive storefront" width="880" />
</p>

<h1 align="center">🌿 Healthy Living Web</h1>

<p align="center">
  <strong>The public storefront.</strong> Premium Kenyan wellness essentials — immersive dark-glass
  design, real product photos beside interactive 3D models, M-Pesa + WhatsApp checkout.<br/>
  Managed live by its companion website →
  <a href="https://github.com/jorlinmorgan071-gif/admin-web-for-healthy-living">Admin Web For Healthy Living</a>
</p>

---

## What this website is

| | |
|---|---|
| **Storefront** | Dark glassmorphism e-commerce experience (Next.js 16, React 19) |
| **Product stage** | The **real product photograph on a premium card** with the **interactive 3D model beside it** — swipe/drag to switch |
| **Catalog** | Pulled **live from the Admin website** (source of truth) with a local fallback so the shop never goes dark |
| **Checkout** | M-Pesa STK Push (Daraja) + Cash on Delivery + WhatsApp ordering |
| **Security** | **Zero admin surface** — no admin pages, no admin APIs, no admin users on this site |

## The two-website architecture

```
        Healthy Living Web (this repo)              Admin Web For Healthy Living
        https://your-shop-domain                    https://your-admin-domain
        ─────────────────────────────               ─────────────────────────────
        public storefront · no login                private console · owner login
                    ▲                                            │
                    │  GET /api/public/catalog (products+settings)
                    │  POST /api/public/orders    (new checkout)
                    │  POST /api/public/messages  (contact form)
                    └────────────────────────────────────────────┘
                     admin = source of truth · shop = presentation + sales
```

The storefront renders whatever the admin publishes. Orders placed here, and
contact messages, are delivered **to the admin console** in real time.

## Product stage (photo ↔ 3D)

- **Primary view:** the actual product photograph sitting on a glass card
- **Beside it:** the interactive 3D model as a peeking card
- **Swipe / drag / chips / arrows** to move between Photo, Photo 2 and 3D
- Devices without WebGL (or with reduced-motion) automatically stay photo-only

## Quick start (local)

```bash
bun install
bun run db:push        # local SQLite fallback snapshot
bun run dev            # http://localhost:3000
```

Start the admin console first (it seeds the catalog on port 3001):
see the admin repo's README.

## Environment variables

| Variable | Purpose | Default |
|---|---|---|
| `ADMIN_API_URL` | Base URL of the admin console (server-side) | `http://localhost:3001` |
| `NEXT_PUBLIC_ADMIN_URL` | Admin console URL for the owner portal links | `http://localhost:3001` |
| `SYNC_SECRET` | Shared secret the admin uses to ping `/api/revalidate` | `healthy-living-dev-sync` |
| `DATABASE_URL` | Local SQLite fallback catalog | `file:./db/custom.db` |
| `MPESA_CONSUMER_KEY` / `MPESA_CONSUMER_SECRET` / `MPESA_SHORTCODE` / `MPESA_PASSKEY` / `MPESA_CALLBACK_URL` | Daraja STK Push (omitted → demo mode) | — |

## Deploy to Vercel

1. Import this repo as a Vercel project → you get `https://healthy-living-web.vercel.app` (add a custom domain any time).
2. Set env vars: `ADMIN_API_URL` and `NEXT_PUBLIC_ADMIN_URL` to your **admin domain**, `SYNC_SECRET`, plus M-Pesa credentials if live.
3. Import the admin repo as a second project → its own domain.
4. Open the shop — the footer **owner portal** links the two websites together.

## Scripts

| Command | Action |
|---|---|
| `bun run dev` | Dev server on port 3000 |
| `bun run build` / `bun run start` | Production build |
| `bun run lint` | ESLint (clean, zero errors) |
| `bun run db:push` | Push the Prisma schema to SQLite |

---

© Healthy Living Awareness, Nairobi, Kenya · *Your Health Is Your Wealth*
