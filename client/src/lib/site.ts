// The shop's public address, used for absolute URLs in the sitemap and robots.txt.
// kingswearfashion.co.za redirects to www, so www is the canonical address.
// Set SITE_URL to override (e.g. for a different domain); local runs use localhost.
const PRODUCTION_URL = "https://www.kingswearfashion.co.za";

export function siteUrl() {
  const raw = process.env.SITE_URL || (process.env.VERCEL ? PRODUCTION_URL : "http://localhost:3000");
  return raw.replace(/\/$/, "");
}
