import type { NextConfig } from "next";

/**
 * Siteify Next.js config.
 *
 * `output: "export"` produces a fully static site under `out/`, which is what
 * Cloudflare Pages serves. The dev server ignores this option, so `bun run dev`
 * continues to work as expected.
 *
 * To deploy:
 *   1. Run `next build` (produces `out/`)
 *   2. Deploy `out/` to Cloudflare Pages via dashboard, `wrangler`, or Git integration.
 */
const nextConfig: NextConfig = {
  output: "export",
  images: {
    // Static export requires unoptimized images
    unoptimized: true,
  },
  // Generate trailing slash for cleaner Cloudflare Pages URLs
  trailingSlash: true,
  reactStrictMode: true,
};

export default nextConfig;
