# Siteify — Deploying to Cloudflare Pages

Siteify is a **fully static Next.js site** with one **Cloudflare Pages Function** (the brief form → Telegram + email). Deploying takes about 5 minutes.

## How it works

- `next.config.ts` sets `output: "export"` → `bun run build` produces a pure static site under `out/`.
- `functions/api/brief.ts` is a **Pages Function** (a Worker) mounted at the same origin. Cloudflare Pages bundles it automatically — nothing extra to configure.
- There is **no database**. All visible copy is compiled into the static export at build time (see *Editing copy*). The brief form is delivered straight to Telegram and email from the Function.

## Option A — Git integration (recommended)

1. Push this project to a GitHub/GitLab repo.
2. Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Pick the repo.
4. Build settings:
   - **Framework preset**: Next.js (Static HTML Export)
   - **Build command**: `bun run build` (or `npm run build`)
   - **Build output directory**: `out`
5. **Set secrets** (see below) in **Settings → Environment variables** (Production).
6. **Save and Deploy**. Future pushes auto-deploy.

## Option B — Wrangler CLI

```bash
# One-time
bun add -g wrangler
wrangler login

# From the project root — builds then deploys `out/`
bun run pages:deploy
# equivalent to: next build && wrangler pages deploy out
```

Wrangler reads `wrangler.jsonc` (`pages_build_output_dir = "out"`). If you don't own the custom domain `siteify.studio` yet, remove the `routes` block from that file before deploying.

## Option C — Direct upload

1. Run `bun run build` locally → `out/`.
2. Dashboard → **Workers & Pages** → **Create** → **Pages** → **Upload assets**.
3. Drag the contents of `out/` in. (Pages Functions are **not** included in direct uploads — use Option A or B if you need the brief form.)

## Required secrets

Set each with the CLI below, or in **Pages → Settings → Environment variables**:

```bash
wrangler pages secret put TELEGRAM_BOT_TOKEN   # from @BotFather — the bot that receives briefs
wrangler pages secret put TELEGRAM_CHAT_ID     # your chat id (get it from @userinfobot) or a channel/group id
wrangler pages secret put RESEND_API_KEY       # https://resend.com — optional email archive
wrangler pages secret put BRIEF_EMAIL_TO       # inbox that receives brief emails
# optional:
wrangler pages secret put BRIEF_FROM_EMAIL     # defaults to onboarding@resend.dev
```

- The brief Function sends the full brief to Telegram as a clean Markdown `.md` file + a short HTML summary, and separately emails it via Resend.
- The site works without any secrets (static pages); only the brief form needs them. If **no** channel is configured the Function returns `503`.

## Testing the brief form locally

```bash
bun run build
wrangler pages dev out
```

Then POST a sample brief (real Telegram secrets required to see delivery):

```bash
curl -X POST http://localhost:8788/api/brief \
  -H 'Content-Type: application/json' \
  -d '{"name":"علی","email":"ali@example.com","projectName":"سایت جدید","budget":"۵ تا ۱۰ میلیون"}'
```

## Configuration notes

- `public/_headers` ships security headers (CSP, HSTS, etc.).
- `public/_redirects` normalizes slash-less route variants (`/brief` → `/brief/`, work pages, …). There is no catch-all — unmatched paths get the real `404.html`.
- `next.config.ts`: `trailingSlash: true` + `images.unoptimized` (static export requirement).

## Editing copy

**The site is Persian-only (`fa_IR`, RTL) — not multilingual.**

All visible text lives in one static object:

```
src/content/copy.ts   →  export const t: Dict = { … }
```

Edit any string there; the site updates automatically on rebuild. No code changes, no database, no API. The only other text is the brief email/TG labels inside `functions/api/brief.ts`.

## Tech stack

- Next.js 16 (App Router, static export), React 19
- GSAP + Lenis — motion & smooth scroll (no hand-rolled scroll libraries)
- Tailwind CSS 4
- Custom fonts: **Morabba** (display) + **Vazir** (body), local in `src/fonts/`
- Cloudflare Pages + one Pages Function (`functions/api/brief.ts`)
- No backend, no database, no auth

## File structure

```
src/
  app/                 # pages (page.tsx), layout, globals.css, sitemap, icon
  components/siteify/  # UI components (Hero, MenuOverlay, CaseStudy, …)
  content/copy.ts      # ← ALL site copy, Persian, single source of truth
  lib/                 # animations, lenis, magnet, wipe, pixels, split, site, …
  fonts/               # Morabba-VF.ttf
functions/
  api/brief.ts         # Pages Function — brief form → Telegram + Resend email
public/                # static assets, _headers, _redirects
out/                   # build output (generated, gitignored)
```

## Custom domain

If you have the custom domain `siteify.studio`, keep the `routes` block in `wrangler.jsonc`. Otherwise remove it and deploy on the default `*.pages.dev` URL (or point a custom domain in the dashboard instead).

— Siteify Studio