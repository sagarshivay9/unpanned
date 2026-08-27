import { NextResponse } from "next/server";
import {
  getAllReviews,
  getAllComparisons,
  getAllBuyingGuides,
  getAllInformational,
} from "@/lib/content";
import { categories } from "@/data/categories";

// Content behind this endpoint only changes at build time (it's read from
// local MDX files), so force static generation — served as a plain static
// JSON file rather than invoked as a serverless function on every request.
// Matches blueprint §36: "Use static generation wherever possible."
export const dynamic = "force-static";

export interface SearchIndexEntry {
  title: string;
  category: string;
  type: "Review" | "Comparison" | "Buying Guide" | "Guide" | "Category";
  excerpt: string;
  url: string;
}

// Builds the search index from the same content sources everything else on
// the site reads from (blueprint §40: "Search should index: Articles,
// Reviews, Comparisons, Buying guides, Categories"). No fs access happens
// client-side — this route runs at build time and the result is served as
// static JSON, so the client just fetches one small file and filters it
// in-browser (blueprint: "avoid loading a large search library unnecessarily
// if a lightweight solution is sufficient").
function buildIndex(): SearchIndexEntry[] {
  const reviews: SearchIndexEntry[] = getAllReviews().map((r) => ({
    title: r.frontmatter.productName,
    category: r.frontmatter.category,
    type: "Review",
    excerpt: r.frontmatter.verdict,
    url: `/reviews/${r.frontmatter.slug}`,
  }));

  const comparisons: SearchIndexEntry[] = getAllComparisons().map((c) => ({
    title: c.frontmatter.title,
    category: c.frontmatter.category,
    type: "Comparison",
    excerpt: c.frontmatter.quickAnswer,
    url: `/comparisons/${c.frontmatter.slug}`,
  }));

  const guides: SearchIndexEntry[] = getAllBuyingGuides().map((g) => ({
    title: g.frontmatter.title,
    category: g.frontmatter.category,
    type: "Buying Guide",
    excerpt: g.frontmatter.intro,
    url: `/buying-guides/${g.frontmatter.slug}`,
  }));

  const informational: SearchIndexEntry[] = getAllInformational().map((i) => ({
    title: i.frontmatter.title,
    category: i.frontmatter.category,
    type: "Guide",
    excerpt: i.frontmatter.directAnswer,
    url: `/${i.frontmatter.category}/${i.frontmatter.slug}`,
  }));

  const categoryEntries: SearchIndexEntry[] = categories.map((c) => ({
    title: c.name,
    category: c.slug,
    type: "Category",
    excerpt: c.description,
    url: `/${c.slug}`,
  }));

  return [...categoryEntries, ...guides, ...reviews, ...comparisons, ...informational];
}

export async function GET() {
  return NextResponse.json(buildIndex());
}
