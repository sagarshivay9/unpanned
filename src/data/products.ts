import type { CategorySlug } from "@/data/categories";

/**
 * Product data architecture per blueprint §21 — kept separate from editorial
 * MDX content so affiliate networks, URLs, and product info can change
 * without touching article text.
 *
 * No real product entries are populated yet: affiliateLinks are intentionally
 * left empty rather than fabricated (blueprint §23 — never fabricate retailer
 * availability). Populate real entries here once actual affiliate
 * relationships and links exist.
 */
export interface AffiliateLinks {
  amazon?: string;
  walmart?: string;
  brand?: string;
}

export interface Product {
  slug: string;
  name: string;
  brand: string;
  category: CategorySlug;
  image?: string;
  rating?: number;
  priceRange?: string;
  affiliateLinks: AffiliateLinks;
  pros: string[];
  cons: string[];
  specifications: Record<string, string>;
  bestFor?: string;
  reviewDate?: string;
}

// Intentionally empty — no real affiliate relationships or product data exist
// yet to populate this with. Add entries here as real products are researched
// and affiliate links become available.
export const products: Product[] = [];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
