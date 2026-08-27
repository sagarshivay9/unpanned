import type { ReviewFrontmatter } from "@/lib/content";

const SITE_URL = "https://unpanned.com";
const SITE_NAME = "Unpanned";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    description:
      "Unpanned helps shoppers cut through product hype and make better buying decisions through independent research, comparisons, reviews, and practical buying guides.",
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
  };
}

export function breadcrumbSchema(items: { label: string; href?: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      ...(item.href ? { item: `${SITE_URL}${item.href}` } : {}),
    })),
  };
}

/**
 * Review/Product schema. Deliberately returns null for sample/placeholder
 * entries (frontmatter.sample === true) — blueprint §20 explicitly prohibits
 * fake reviews or ratings, and emitting rich-result markup for a placeholder
 * would do exactly that. Only wire this up for real, published reviews.
 */
export function reviewSchema(frontmatter: ReviewFrontmatter, url: string) {
  if (frontmatter.sample) return null;

  return {
    "@context": "https://schema.org",
    "@type": "Review",
    itemReviewed: {
      "@type": "Product",
      name: frontmatter.productName,
      brand: { "@type": "Brand", name: frontmatter.brand },
    },
    reviewRating: {
      "@type": "Rating",
      ratingValue: frontmatter.overallScore,
      bestRating: 10,
      worstRating: 0,
    },
    author: { "@type": "Organization", name: frontmatter.author },
    datePublished: frontmatter.publishedDate,
    dateModified: frontmatter.updatedDate,
    url: `${SITE_URL}${url}`,
  };
}

/** Article schema for comparisons/buying-guides. Also skipped for sample entries. */
export function articleSchema(params: {
  sample: boolean;
  headline: string;
  author: string;
  publishedDate: string;
  updatedDate: string;
  url: string;
}) {
  if (params.sample) return null;

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: params.headline,
    author: { "@type": "Organization", name: params.author },
    datePublished: params.publishedDate,
    dateModified: params.updatedDate,
    url: `${SITE_URL}${params.url}`,
    publisher: { "@type": "Organization", name: SITE_NAME },
  };
}
