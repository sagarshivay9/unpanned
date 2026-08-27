import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { CategorySlug } from "@/data/categories";

const CONTENT_DIR = path.join(process.cwd(), "src", "content");

// --- Shared fields -----------------------------------------------------

interface BaseFrontmatter {
  title: string;
  slug: string;
  category: CategorySlug;
  publishedDate: string;
  updatedDate: string;
  author: string;
  /**
   * True for placeholder entries created only to prove out a template.
   * Rendered with a visible banner — see SampleBanner component.
   * Must be set to false (or removed) before an entry is real editorial content.
   */
  sample: boolean;
}

// --- Reviews (blueprint §10, §11) --------------------------------------

export interface RatingBreakdown {
  performance: number;
  easeOfUse: number;
  buildQuality: number;
  features: number;
  value: number;
  design: number;
}

export interface ReviewFrontmatter extends BaseFrontmatter {
  type: "review";
  brand: string;
  productName: string;
  overallScore: number;
  ratings: RatingBreakdown;
  verdict: string;
  bestFor: string;
  skipIf: string;
  pros: string[];
  cons: string[];
}

// --- Comparisons (blueprint §12) ---------------------------------------

export interface ComparisonFrontmatter extends BaseFrontmatter {
  type: "comparison";
  productA: string;
  productB: string;
  quickAnswer: string;
}

// --- Buying guides (blueprint §13) --------------------------------------

export interface BuyingGuideFrontmatter extends BaseFrontmatter {
  type: "buying-guide";
  intro: string;
}

// --- Informational / problem-solution (blueprint §14) --------------------
// Lives under /[category]/[slug] per blueprint §18's own URL example
// (`/home/best-vacuum-for-pet-hair/`), unlike reviews/comparisons/buying-guides
// which have their own top-level namespace.

export interface InformationalFrontmatter extends BaseFrontmatter {
  type: "informational";
  /** The direct, up-front answer to the question posed in the title (blueprint §14: "Direct answer") */
  directAnswer: string;
}

export type Frontmatter =
  | ReviewFrontmatter
  | ComparisonFrontmatter
  | BuyingGuideFrontmatter
  | InformationalFrontmatter;

export interface ContentEntry<T extends Frontmatter> {
  frontmatter: T;
  content: string; // raw MDX body
}

// --- Generic readers -----------------------------------------------------

function readDir<T extends Frontmatter>(subdir: string): ContentEntry<T>[] {
  const dir = path.join(CONTENT_DIR, subdir);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(dir, file), "utf-8");
      const { data, content } = matter(raw);
      return { frontmatter: data as T, content };
    });
}

function readOne<T extends Frontmatter>(subdir: string, slug: string): ContentEntry<T> | undefined {
  return readDir<T>(subdir).find((entry) => entry.frontmatter.slug === slug);
}

export const getAllReviews = () => readDir<ReviewFrontmatter>("reviews");
export const getReviewBySlug = (slug: string) => readOne<ReviewFrontmatter>("reviews", slug);

export const getAllComparisons = () => readDir<ComparisonFrontmatter>("comparisons");
export const getComparisonBySlug = (slug: string) => readOne<ComparisonFrontmatter>("comparisons", slug);

export const getAllBuyingGuides = () => readDir<BuyingGuideFrontmatter>("buying-guides");
export const getBuyingGuideBySlug = (slug: string) => readOne<BuyingGuideFrontmatter>("buying-guides", slug);

export const getAllInformational = () => readDir<InformationalFrontmatter>("informational");
export const getInformationalBySlug = (slug: string) =>
  readOne<InformationalFrontmatter>("informational", slug);

/** All content entries (any type) belonging to a given category — used on category pages. */
export function getContentByCategory(category: CategorySlug) {
  return [
    ...getAllReviews(),
    ...getAllComparisons(),
    ...getAllBuyingGuides(),
    ...getAllInformational(),
  ].filter((entry) => entry.frontmatter.category === category);
}
