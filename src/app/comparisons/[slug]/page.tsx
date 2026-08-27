import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllComparisons, getComparisonBySlug } from "@/lib/content";
import { getCategory } from "@/data/categories";
import Breadcrumbs from "@/components/Breadcrumbs";
import CatChip from "@/components/CatChip";
import SampleBanner from "@/components/SampleBanner";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, articleSchema } from "@/lib/schema";
import AffiliateButton from "@/components/AffiliateButton";

const mdxComponents = { AffiliateButton };

export function generateStaticParams() {
  return getAllComparisons().map((entry) => ({ slug: entry.frontmatter.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = getComparisonBySlug(slug);
  if (!entry) return {};
  return {
    title: entry.frontmatter.title,
    description: entry.frontmatter.quickAnswer,
    alternates: { canonical: `/comparisons/${slug}` },
    openGraph: {
      title: entry.frontmatter.title,
      description: entry.frontmatter.quickAnswer,
      url: `/comparisons/${slug}`,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: entry.frontmatter.title,
      description: entry.frontmatter.quickAnswer,
    },
  };
}

export default async function ComparisonPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = getComparisonBySlug(slug);
  if (!entry) notFound();

  const { frontmatter, content } = entry;
  const category = getCategory(frontmatter.category);
  const crumbs = [
    { label: "Home", href: "/" },
    { label: category?.name ?? frontmatter.category, href: `/${frontmatter.category}` },
    { label: "Comparisons", href: "/comparisons" },
    { label: `${frontmatter.productA} vs ${frontmatter.productB}` },
  ];
  const article = articleSchema({
    sample: frontmatter.sample,
    headline: frontmatter.title,
    author: frontmatter.author,
    publishedDate: frontmatter.publishedDate,
    updatedDate: frontmatter.updatedDate,
    url: `/comparisons/${slug}`,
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

      <div className="mb-10 rounded-2xl bg-ink p-7 text-paper">
        <h2 className="mb-2 font-display text-xl font-bold">Quick Answer</h2>
        <p className="text-[15px] text-paper/75">{frontmatter.quickAnswer}</p>
      </div>

      <div className="mb-10 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-line bg-paper-alt p-6 text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-soft">
            Product A
          </span>
          <h3 className="mt-2 font-display text-2xl font-bold">{frontmatter.productA}</h3>
        </div>
        <div className="rounded-xl border border-line bg-paper-alt p-6 text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-soft">
            Product B
          </span>
          <h3 className="mt-2 font-display text-2xl font-bold">{frontmatter.productB}</h3>
        </div>
      </div>

      <article className="prose prose-neutral max-w-none prose-headings:font-display prose-headings:font-bold prose-a:text-coral-ink">
        <MDXRemote source={content} components={mdxComponents} />
      </article>
    </main>
  );
}
