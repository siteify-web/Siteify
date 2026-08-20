# Siteify

لندینگ پیجهایی که شبیه قالب نیستند.
— Landing pages that refuse to look like templates.

The studio's own site. A single-page narrative in black (`#0C0C0C`) with one fire-orange accent (`#FF4D00`), built for an Iranian audience in RTL Persian. It is the proof of the product: craft demonstrated through the execution, not described.

Runs as a full Next.js app on Cloudflare Workers via OpenNext. No backend, no database — the brief form posts to a route handler that lands in Telegram and email.

## Run it

```bash
bun install       # or: npm install
bun run dev       # http://localhost:3000
bun run lint
bun run typecheck
```

## Build & deploy

```bash
bun run build:cf      # next build → OpenNext → .open-next/
bun run preview       # serve the Worker locally (wrangler dev)
bun run deploy        # build + deploy to Cloudflare
```

For Cloudflare's Git integration:

- **Build command:** `npx opennextjs-cloudflare build`
- **Deploy command:** `npx wrangler deploy`

Secrets (Telegram bot, Resend key) live on the Worker — see `deploy/DEPLOY.md`.

## Content

All copy lives in one file:

```
src/content/copy.ts
```

Every string is Persian product truth. Edit it, rebuild, done. The only other text is the brief email/Telegram labels inside `src/app/api/brief/route.ts`.

## Structure

```
src/
  app/                 # routes: /, /about, /brief, /contact, /work/[slug]
    api/brief/route.ts # brief form → Telegram + Resend email
  components/siteify/  # Hero, Manifesto, FeaturedWork, Preloader, PixelWipe, …
  content/copy.ts      # all Persian copy
  lib/                 # animations, lenis, pixels, split, wipe, site, …
  fonts/               # Morabba-VF.ttf
public/                # static assets, _headers, _redirects
wrangler.jsonc         # Worker config (bindings, siteify.ir route)
open-next.config.ts    # OpenNext Cloudflare config
```

## Stack

- Next.js 16 (App Router) + React 19
- Tailwind CSS 4
- GSAP + ScrollTrigger, Lenis smooth scroll — all motion respects `prefers-reduced-motion`
- Morabba (display, local variable font) + Vazirmatn (body, `next/font`)
- Cloudflare Workers via `@opennextjs/cloudflare`

Served at [siteify.ir](https://siteify.ir).

— Siteify Studio