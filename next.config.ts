import type { NextConfig } from "next";
import { redirects as legacyRedirects } from "./data/redirects";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    // Legacy-URL map from the old jidoka.in shop (§59). `permanent: true` makes Next emit
    // **308**, not 301 — verified against the running server. Search engines treat the two
    // the same for consolidation; 308 additionally preserves the request method.
    return legacyRedirects;
  },
  async headers() {
    return [
      {
        // Netlify applies the [[headers]] in netlify.toml to static files only, so pages
        // rendered by Next need the same set here. SAMEORIGIN keeps the tool iframes working.
        source: "/:path*",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
        ],
      },
      {
        // Long-cache the immutable catalogue PDFs.
        source: "/catalogues/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
