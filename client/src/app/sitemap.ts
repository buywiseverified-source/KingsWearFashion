import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { API_URL } from "@/lib/api";
import { CATEGORIES } from "@/lib/categories";
import { siteUrl } from "@/lib/site";
import type { Product } from "@/lib/types";

type SitemapProduct = Pick<Product, "slug" | "images"> & { updatedAt?: string };

// Next.js writes these values into the XML as-is, so characters like the "&" in image
// query strings must be escaped here, or the sitemap is invalid XML.
const xml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" })[c]!);

/** All products, fetched page by page from the API. Cached for an hour so new products appear without a redeploy. */
async function getAllProducts(): Promise<SitemapProduct[]> {
  "use cache";
  cacheLife("hours");

  const products: SitemapProduct[] = [];
  for (let page = 1, pages = 1; page <= pages && page <= 50; page++) {
    const res = await fetch(`${API_URL}/api/products?limit=48&page=${page}`);
    if (!res.ok) throw new Error(`Products API returned ${res.status}`);
    const data: { items: SitemapProduct[]; pages: number } = await res.json();
    products.push(...data.items);
    pages = data.pages;
  }
  return products;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteUrl();

  const pages: MetadataRoute.Sitemap = [
    { url: base, changeFrequency: "daily", priority: 1 },
    { url: `${base}/shop`, changeFrequency: "daily", priority: 0.9 },
    ...CATEGORIES.map((c) => ({
      url: `${base}/shop?category=${c.slug}`,
      changeFrequency: "daily" as const,
      priority: 0.8,
    })),
    ...["about", "contact", "returns", "privacy", "terms"].map((p) => ({
      url: `${base}/${p}`,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ];

  // If the API is down, still serve the fixed pages rather than failing the whole sitemap.
  let products: SitemapProduct[] = [];
  try {
    products = await getAllProducts();
  } catch (err) {
    console.error("sitemap: could not load products:", (err as Error).message);
  }

  const entries: MetadataRoute.Sitemap = [
    ...pages,
    ...products.map((p) => ({
      url: `${base}/product/${encodeURIComponent(p.slug)}`,
      lastModified: p.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.7,
      images: p.images.map((i) => i.url),
    })),
  ];
  return entries.map((e) => ({ ...e, url: xml(e.url), images: e.images?.map(xml) }));
}
