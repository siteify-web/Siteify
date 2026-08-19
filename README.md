# Siteify

> An independent design studio building landing pages that refuse to look like templates.

A brutalist-editorial single-page site, fully static, deployable to Cloudflare Pages.

## Quick start

```bash
# 1. Install dependencies
bun install        # or: npm install

# 2. Run the dev server
bun run dev        # http://localhost:3000

# 3. Lint
bun run lint
```

## Build for Cloudflare Pages

```bash
# Produces a static site in out/
bun run build:cf

# Or build + deploy in one go (requires `wrangler login` first)
bun run pages:deploy
```

See `deploy/DEPLOY.md` for the full deployment guide (Git integration, Wrangler CLI, direct upload).

## Language

- فارسی (RTL)

## Customize content

All copy lives in `src/i18n/dictionaries.ts`. Edit the strings under `fa` — the UI updates automatically. No code changes required.

## Tech stack

- Next.js 16 (App Router, `output: "export"`)
- Tailwind CSS 4
- Fonts: Vazirmatn (UI), Space Grotesk (brand wordmark), Morabba (display)
- Motion: GSAP + ScrollTrigger, Lenis smooth scroll, Three.js glass hero; all gated on `prefers-reduced-motion`
- No backend, no database — pure static site

## Project structure

```
src/
  app/
    layout.tsx           # fonts, metadata
    page.tsx             # page composition
    globals.css          # design system + brutalist styles
  i18n/
    dictionaries.ts      # all content (FA)
    LanguageContext.tsx  # static language helpers
  lib/
    animations.ts        # GSAP + ScrollTrigger setup, useTitleReveal hook
    lenis.ts             # global Lenis instance holder
    threeHero.ts         # Three.js glass-torus hero renderer
  components/siteify/
    CustomCursor.tsx     # morphing cursor + noise overlay
    Header.tsx           # sticky nav
    MenuOverlay.tsx      # full-screen menu
    SmoothScroll.tsx     # Lenis + GSAP/ScrollTrigger sync
    Hero.tsx             # kinetic-typography hero
    Marquee.tsx          # scrolling text strips
    Manifesto.tsx        # asymmetric editorial manifesto
    Services.tsx         # service row list
    Process.tsx          # sticky-scroll process steps
    Work.tsx             # project list with row-fill hover
    Testimonials.tsx     # asymmetric testimonial grid
    CTA.tsx              # final call-to-action
    Footer.tsx           # giant wordmark footer

public/
  _headers               # Cloudflare security headers
  _redirects             # SPA fallback
wrangler.jsonc           # wrangler pages deploy config
next.config.ts           # output: "export"
```

— Siteify Studio
