import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: `next build` emits a self-contained `out/` folder of
  // HTML/CSS/JS that any web server can host — no Node.js runtime needed.
  output: 'export',

  // Emits `blog/index.html` rather than `blog.html`, so directory-style URLs
  // like /blog/ resolve on plain static hosts (Apache, cPanel, GitHub Pages)
  // without rewrite rules.
  trailingSlash: true,

  // No server means no on-demand image optimization, so images are served
  // as-is from /public.
  images: {
    unoptimized: true,
  },

  // cacheComponents / partialPrefetching are intentionally disabled: they
  // enable Partial Prerendering, which requires a Node.js server to stream
  // the dynamic half and is rejected in export mode. Every route here is
  // fully static, so nothing is lost.
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
