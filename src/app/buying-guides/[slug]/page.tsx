import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllBuyingGuides, getBuyingGuideBySlug } from "@/lib/content";
import { getCategory } from "@/data/categories";
import Breadcrumbs from "@/components/Breadcrumbs";
import CatChip from "@/components/CatChip";
import SampleBanner from "@/components/SampleBanner";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, articleSchema } from "@/lib/schema";
import AffiliateButton from "@/components/AffiliateButton";

const mdxComponents = { AffiliateButton };

export function generateStaticParams() {
  return getAllBuyingGuides().map((entry) => ({ slug: entry.frontmatter.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = getBuyingGuideBySlug(slug);
  if (!entry) return {};
  return {
    title: entry.frontmatter.title,
    description: entry.frontmatter.intro,
    alternates: { canonical: `/buying-guides/${slug}` },
    openGraph: {
      title: entry.frontmatter.title,
      description: entry.frontmatter.intro,
      url: `/buying-guides/${slug}`,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: entry.frontmatter.title,
      description: entry.frontmatter.intro,
    },
  };
}

export default async function BuyingGuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = getBuyingGuideBySlug(slug);
  if (!entry) notFound();

  const { frontmatter, content } = entry;
  const category = getCategory(frontmatter.category);
  const crumbs = [
    { label: "Home", href: "/" },
    { label: category?.name ?? frontmatter.category, href: `/${frontmatter.category}` },
    { label: "Buying Guides", href: "/buying-guides" },
    { label: frontmatter.title },
  ];
  const article = articleSchema({
    sample: frontmatter.sample,
    headline: frontmatter.title,
    author: frontmatter.author,
    publishedDate: frontmatter.publishedDate,
    updatedDate: frontmatter.updatedDate,
    url: `/buying-guides/${slug}`,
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

      <p className="mb-10 text-lg text-ink-soft">{frontmatter.intro}</p>

      <article className="prose prose-neutral max-w-none prose-headings:font-display prose-headings:font-bold prose-a:text-coral-ink">
        <MDXRemote source={content} components={mdxComponents} />
      </article>
    </main>
  );
}
