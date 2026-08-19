import type { NextConfig } from "next";

/**
 * Siteify Next.js config.
 *
 * Runs as a full Next.js app on Cloudflare Workers via OpenNext
 * (`@opennextjs/cloudflare`). The build flow is:
 *   1. `npx opennextjs-cloudflare build` (invokes `next build` internally)
 *   2. `npx wrangler deploy` (reads wrangler.jsonc → `.open-next/worker.js`)
 */
const nextConfig: NextConfig = {
  images: {
    // Keep the existing unoptimized image behavior (no behavioral change).
    unoptimized: true,
  },
  // Preserve the existing trailing-slash URL scheme (/brief/, /work/vaultline/).
  trailingSlash: true,
  reactStrictMode: true,
  async headers() {
    return [
      {
        // Same security headers that used to ship via public/_headers on Pages.
        // On Workers, `_headers` only applies to static assets — dynamic HTML
        // and API responses need Next.js headers().
        source: "/:path*",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value:
              "camera=(), microphone=(), geolocation=(), browsing-topics=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "Content-Security-Policy",
            value:
              "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.gstatic.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: https:; connect-src 'self'; frame-ancestors 'self'; base-uri 'self'; form-action 'self'",
          },
        ],
      },
    ];
  },
};

export default nextConfig;

// Make Cloudflare bindings available during `next dev` (official OpenNext flow).
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
initOpenNextCloudflareForDev();