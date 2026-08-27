import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllInformational, getInformationalBySlug } from "@/lib/content";
import { getCategory } from "@/data/categories";
import Breadcrumbs from "@/components/Breadcrumbs";
import CatChip from "@/components/CatChip";
import SampleBanner from "@/components/SampleBanner";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, articleSchema } from "@/lib/schema";

// Only generate params for entries that actually exist — this route is
// nested under /[category], so a slug must belong to the category it's
// being requested under.
export function generateStaticParams() {
  return getAllInformational().map((entry) => ({
    category: entry.frontmatter.category,
    slug: entry.frontmatter.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}): Promise<Metadata> {
  const { category, slug } = await params;
  const entry = getInformationalBySlug(slug);
  if (!entry || entry.frontmatter.category !== category) return {};
  return {
    title: entry.frontmatter.title,
    description: entry.frontmatter.directAnswer,
    alternates: { canonical: `/${category}/${slug}` },
    openGraph: {
      title: entry.frontmatter.title,
      description: entry.frontmatter.directAnswer,
      url: `/${category}/${slug}`,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: entry.frontmatter.title,
      description: entry.frontmatter.directAnswer,
    },
  };
}

export default async function InformationalPage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category: categorySlug, slug } = await params;

  // Guard: if this segment matches a known category (home/kitchen/tech) AND
  // an informational entry exists with that slug AND category, render it.
  // Otherwise this isn't an informational article route — 404 rather than
  // guessing, since /[category] is also a valid single-segment category hub.
  const category = getCategory(categorySlug);
  const entry = getInformationalBySlug(slug);
  if (!category || !entry || entry.frontmatter.category !== categorySlug) notFound();

  const { frontmatter, content } = entry;
  const crumbs = [
    { label: "Home", href: "/" },
    { label: category.name, href: `/${category.slug}` },
    { label: frontmatter.title },
  ];
  const article = articleSchema({
    sample: frontmatter.sample,
    headline: frontmatter.title,
    author: frontmatter.author,
    publishedDate: frontmatter.publishedDate,
    updatedDate: frontmatter.updatedDate,
    url: `/${categorySlug}/${slug}`,
  });

  return (
    <main className="mx-auto max-w-[850px] px-7 py-12">
      <JsonLd data={breadcrumbSchema(crumbs)} />
      {article && <JsonLd data={article} />}
      <Breadcrumbs items={crumbs} />

      {frontmatter.sample && <SampleBanner />}

      <CatChip category={frontmatter.category} />
      <h1 className="mt-3 font-display text-[clamp(30px,4vw,44px)] font-bold leading-tight">
        {frontmatter.title}
      </h1>

      <div className="mt-3 mb-8 flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink-soft">
        <span>Written by {frontmatter.author}</span>
        <span>·</span>
        <span>Updated {frontmatter.updatedDate}</span>
      </div>

      {/* Direct answer — informational articles lead with this, per blueprint §14 */}
      <div className="mb-10 rounded-2xl border-2 border-coral bg-paper-alt p-7">
        <span className="mb-2 block font-mono text-xs font-semibold uppercase tracking-wider text-coral-ink">
          Quick Answer
        </span>
        <p className="text-lg">{frontmatter.directAnswer}</p>
      </div>

      {/* Body content — explanation, size comparison, examples, buying
          considerations, recommended products, FAQ, related guides. */}
      <article className="prose prose-neutral max-w-none prose-headings:font-display prose-headings:font-bold prose-a:text-coral-ink">
        <MDXRemote source={content} />
      </article>

      {/* Deliberately no AdSlotInArticle / AffiliateButton here — blueprint §14:
          "These articles should not be aggressively monetized." */}
    </main>
  );
}
