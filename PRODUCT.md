# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary audience: the design community and prospective collaborators evaluating Siteify as a studio. Visitors land to see the work itself — the site is the studio's calling card, so craft judgment is on display. Secondary audience: potential clients who commission landing pages.

## Product Purpose

Siteify is an independent design studio building landing pages that refuse to look like templates. The site exists to showcase that craft and to convert serious visitors into client inquiries. Success is both: the design must persuade on its own terms (the aesthetic is the proof), while still routing interested visitors toward starting a project.

## Positioning

A pinned-reference visual world: the client explicitly chose catalinvintila.design as the model. Absolute-black minimal portfolio system (#0C0C0C ground, #FF4D00 single accent, one variable grotesque at extreme weight contrast, tiny modular labels with ■ orange markers, hairline rules, one cream light-mode About section, word-by-word scroll reveals, draggable work slider, numbered menu). The design language is replicated; all copy, claims, and identity stay Siteify's own Persian content.

## Operating Context

Static site, Persian (RTL) language. The homepage is a long narrative scroll (storefront hero, wall manifesto, three service shopfronts, installation process, work arcade, brass plaques, empty-sign CTA, street footer); dedicated routes /work, /about, /services are planned additions. All copy lives in one dictionary file; the UI updates automatically when strings change. Deployed as static export to Cloudflare Pages.

## Capabilities and Constraints

- Next.js 16 App Router with `output: "export"` — no server, no backend, no database. All pages static, served from `out/`.
- Single language: Persian (`fa`), RTL layout, `<html lang="fa" dir="rtl">`.
- Three font families: Vazirmatn (UI/body), Space Grotesk (brand wordmark), Morabba (display headings, local variable font).
- Motion: GSAP + ScrollTrigger for scroll reveals, Lenis for smooth scrolling, hand-rolled CSS/IntersectionObserver for reveals. All motion respects `prefers-reduced-motion`.
- Pinned tokens: black #0C0C0C, black-2 #151515, orange #FF4D00, grey #D8D8D4/#C8C8C3, muted #7B7B76, hairlines rgba(216,216,212,.15) / rgba(12,12,12,.22), ease cubic-bezier(.83,0,.17,1), page pad clamp(20px,4vw,72px). Single font: Vazirmatn Variable (100–900).
- Numbered slide-in menu overlay; percentage preloader; draggable featured-work slider.
- Path alias `@/*` → `./src/*`.

## Brand Commitments

- Name: سایتیفای / Siteify — an independent design studio.
- Voice: bold, anti-template, craft-first. Persian copy throughout.
- Tagline position: "landing pages that refuse to look like templates" / «لندینگ پیج‌هایی که شبیه قالب نیستند».
- Visual world: client-pinned reference catalinvintila.design (black/orange one-font minimal portfolio), committed 1405/05 — see docs/redesign/03-reference.md. Design language only; never copy the reference's copy, images, or identity. Prior worlds (brutalist-editorial, sign-painter) are retired anti-references.

## Evidence on Hand

- Real studio copy in `src/i18n/dictionaries.ts` (all Persian).
- Readymade brand assets: `public/logo.svg`, `public/siteify/noise.png`.
- No client case studies, testimonials, or pricing on hand — testimonials copy exists in the dictionary but must not be presented as fabricated fact if replaced. Do not invent clients, results, or claims.

## Product Principles

1. Craft is the argument. The site must demonstrate the studio's quality through its own execution, not describe it.
2. Copy is content, not decoration. All Persian strings are product truth; changes go through the dictionary.
3. Static first. No backend, no runtime server; everything must survive a static export.
4. Motion with restraint. Every animation has a purpose, respects reduced motion, and never obscures content.
5. Anti-template. The pinned reference's craft level is the bar: typographic discipline, hairline structure, purposeful motion — replicated with Siteify's own Persian voice, never its literal content.

## Accessibility & Inclusion

- RTL + Persian-first: layout, fonts, and copy are Persian-native, not a translated afterthought.
- `prefers-reduced-motion` respected across GSAP, Three.js, and CSS animations.
- Semantic scroll structure with keyboard-reachable nav and CTA.
