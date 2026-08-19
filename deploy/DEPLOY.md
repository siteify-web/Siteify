# Siteify — Deploying to Cloudflare Workers

Siteify is a **Next.js app** deployed to **Cloudflare Workers** through **OpenNext** (`@opennextjs/cloudflare`). The brief form runs as a Next.js route handler (`src/app/api/brief/route.ts`) inside the same Worker → Telegram + email. Deploying takes about 5 minutes.

## How it works

```
Next.js  ──►  OpenNext  ──►  Cloudflare Worker
```

- `next build` builds the app (SSG + one dynamic route handler). `opennextjs-cloudflare build` then converts the `.next` output into a Worker under `.open-next/`.
- `wrangler.jsonc` points `main` at `.open-next/worker.js` and `assets` at `.open-next/assets`.
- `wrangler deploy` (v4.121+) detects the OpenNext project and hands off to `opennextjs-cloudflare deploy`.
- There is **no database**. All visible copy is compiled at build time (see *Editing copy*). The brief form is delivered straight to Telegram and email from the route handler.

## Git integration (recommended)

1. Push this project to a GitHub repo.
2. Cloudflare dashboard → **Workers & Pages** → **Create** → **Worker** → **Connect to Git**.
3. Pick the repo.
4. Build settings:
   - **Build command**: `npx opennextjs-cloudflare build`
   - **Deploy command**: `npx wrangler deploy`
5. **Set secrets** (see below) in **Settings → Variables and Secrets** (Worker).
6. **Save and Deploy**. Future pushes auto-deploy.

## Local commands

```bash
# Build (Next.js → OpenNext → .open-next/)
npm run build:cf        # = opennextjs-cloudflare build

# Preview on the Workers runtime locally
npm run preview

# Deploy from the CLI (builds then deploys)
npm run deploy
```

## Required secrets

Set each on the **Worker** (dashboard → Settings → Variables and Secrets → Secrets, or `wrangler secret put`):

```bash
wrangler secret put TELEGRAM_BOT_TOKEN   # from @BotFather — the bot that receives briefs
wrangler secret put TELEGRAM_CHAT_ID     # your chat id (get it from @userinfobot) or a channel/group id
wrangler secret put RESEND_API_KEY       # https://resend.com — optional email archive
wrangler secret put BRIEF_EMAIL_TO       # inbox that receives brief emails
# optional:
wrangler secret put BRIEF_FROM_EMAIL     # defaults to onboarding@resend.dev
```

- The route handler sends the full brief to Telegram as a clean Markdown `.md` file + a short HTML summary, and separately emails it via Resend. Env vars are read from `process.env` at runtime.
- The site works without any secrets (static pages); only the brief form needs them. If **no** channel is configured the route returns `503`.

## Testing the brief form locally

```bash
npm run build:cf
npm run preview     # serves the Worker locally via wrangler dev
```

Then POST a sample brief (real Telegram secrets required to see delivery):

```bash
curl -X POST http://localhost:8788/api/brief \
  -H 'Content-Type: application/json' \
  -d '{"name":"علی","email":"ali@example.com","projectName":"سایت جدید","budget":"۵ تا ۱۰ میلیون"}'
```

## Configuration notes

- `next.config.ts`: `trailingSlash: true` + `images.unoptimized` (preserved behavior). Security headers ship via `headers()` so they apply to dynamic HTML/API responses on Workers.
- `public/_headers` sets `Cache-Control` for static assets (`/_next/static/*`, `*.woff2`).
- `public/_redirects` is inert on Workers (Pages-only) — Next.js routing handles trailing slashes.
- `wrangler.jsonc` holds the Worker config: `nodejs_compat` flag, `ASSETS` binding, `WORKER_SELF_REFERENCE` service, and the `siteify.ir` custom-domain route.

## Editing copy

**The site is Persian-only (`fa_IR`, RTL) — not multilingual.**

All visible text lives in one static object:

```
src/content/copy.ts   →  export const t: Dict = { … }
```

Edit any string there; the site updates automatically on rebuild. No code changes, no database, no API. The only other text is the brief email/TG labels inside `src/app/api/brief/route.ts`.

## Tech stack

- Next.js 16 (App Router), React 19
- GSAP + Lenis — motion & smooth scroll (no hand-rolled scroll libraries)
- Tailwind CSS 4
- Custom fonts: **Morabba** (display) + **Vazir** (body), local in `src/fonts/`
- Cloudflare Workers via `@opennextjs/cloudflare` (OpenNext)
- No backend, no database, no auth

## File structure

```
src/
  app/                 # pages (page.tsx), layout, globals.css, sitemap, icon
    api/brief/route.ts # route handler — brief form → Telegram + Resend email
  components/siteify/  # UI components (Hero, MenuOverlay, CaseStudy, …)
  content/copy.ts      # ← ALL site copy, Persian, single source of truth
  lib/                 # animations, lenis, magnet, wipe, pixels, split, site, …
  fonts/               # Morabba-VF.ttf
public/                # static assets, _headers, _redirects
.open-next/            # OpenNext build output (generated, gitignored)
wrangler.jsonc         # Worker config (main/assets, bindings, siteify.ir route)
open-next.config.ts    # OpenNext Cloudflare config
```

## Custom domain

The Worker is bound to `siteify.ir` via the `routes` block in `wrangler.jsonc`. Make sure the `siteify.ir` zone exists in your Cloudflare account and is proxied. To serve on a different domain (or none), update that block or manage the custom domain in the dashboard instead.

— Siteify Studio