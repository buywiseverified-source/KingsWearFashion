// Keep in sync with CATEGORIES in server/src/models/Product.js
export const CATEGORIES = [
  { slug: "suits", label: "Suits", blurb: "Business, black tie and wedding suits, two- and three-piece" },
  { slug: "shirts", label: "Shirts", blurb: "Dress, business and evening shirts" },
  { slug: "accessories", label: "Accessories", blurb: "Ties, bow ties, pocket squares and cufflinks" },
  { slug: "african-attire", label: "African Attire", blurb: "Traditional ensembles for ceremonies and celebrations" },
] as const;

export const categoryLabel = (slug: string) =>
  CATEGORIES.find((c) => c.slug === slug)?.label ?? slug.replace(/-/g, " ");
