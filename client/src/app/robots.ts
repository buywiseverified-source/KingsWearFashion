import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Personal or admin pages that shouldn't appear in search results
      disallow: ["/admin", "/cart", "/checkout", "/orders"],
    },
    sitemap: `${siteUrl()}/sitemap.xml`,
  };
}
