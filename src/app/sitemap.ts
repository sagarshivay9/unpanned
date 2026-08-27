import type { MetadataRoute } from "next";
import { getAllReviews, getAllComparisons, getAllBuyingGuides, getAllInformational } from "@/lib/content";
import { categories } from "@/data/categories";

const BASE_URL = "https://unpanned.com";

// Only indexable, canonical URLs — no admin pages, search results, or empty
// categories (blueprint §60).
export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE_URL, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE_URL}/reviews`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${BASE_URL}/comparisons`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${BASE_URL}/buying-guides`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${BASE_URL}/about`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${BASE_URL}/how-we-review`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${BASE_URL}/editorial-policy`, changeFrequency: "monthly", priority: 0.3 },
    { url: `${BASE_URL}/contact`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE_URL}/privacy-policy`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${BASE_URL}/terms`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${BASE_URL}/affiliate-disclosure`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${BASE_URL}/cookie-policy`, changeFrequency: "yearly", priority: 0.2 },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = categories.map((c) => ({
    url: `${BASE_URL}/${c.slug}`,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const reviewRoutes: MetadataRoute.Sitemap = getAllReviews().map((r) => ({
    url: `${BASE_URL}/reviews/${r.frontmatter.slug}`,
    lastModified: r.frontmatter.updatedDate,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const comparisonRoutes: MetadataRoute.Sitemap = getAllComparisons().map((c) => ({
    url: `${BASE_URL}/comparisons/${c.frontmatter.slug}`,
    lastModified: c.frontmatter.updatedDate,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const guideRoutes: MetadataRoute.Sitemap = getAllBuyingGuides().map((g) => ({
    url: `${BASE_URL}/buying-guides/${g.frontmatter.slug}`,
    lastModified: g.frontmatter.updatedDate,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const informationalRoutes: MetadataRoute.Sitemap = getAllInformational().map((i) => ({
    url: `${BASE_URL}/${i.frontmatter.category}/${i.frontmatter.slug}`,
    lastModified: i.frontmatter.updatedDate,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [
    ...staticRoutes,
    ...categoryRoutes,
    ...reviewRoutes,
    ...comparisonRoutes,
    ...guideRoutes,
    ...informationalRoutes,
  ];
}
