import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Values the browser needs, read from plain (non-NEXT_PUBLIC_) env vars at build time.
  // They end up in the JS bundle, so only put public values here: never secrets.
  env: {
    API_URL: process.env.API_URL || "http://localhost:5000",
    GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID || "",
    CURRENCY: process.env.CURRENCY || "ZAR",
  },
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com" },
      // used by the sample products in server/src/seed.js
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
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
