import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllReviews, getReviewBySlug } from "@/lib/content";
import { getCategory } from "@/data/categories";
import Breadcrumbs from "@/components/Breadcrumbs";
import CatChip from "@/components/CatChip";
import HypeMeter from "@/components/HypeMeter";
import SampleBanner from "@/components/SampleBanner";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, reviewSchema } from "@/lib/schema";
import { AdSlotInArticle } from "@/components/AdSlots";
import AffiliateButton from "@/components/AffiliateButton";

const mdxComponents = { AffiliateButton };

export function generateStaticParams() {
  return getAllReviews().map((entry) => ({ slug: entry.frontmatter.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = getReviewBySlug(slug);
  if (!entry) return {};
  return {
    title: entry.frontmatter.title,
    description: entry.frontmatter.verdict,
    alternates: { canonical: `/reviews/${slug}` },
    openGraph: {
      title: entry.frontmatter.title,
      description: entry.frontmatter.verdict,
      url: `/reviews/${slug}`,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: entry.frontmatter.title,
      description: entry.frontmatter.verdict,
    },
  };
}

const ratingLabels: Record<string, string> = {
  performance: "Performance",
  easeOfUse: "Ease of Use",
  buildQuality: "Build Quality",
  features: "Features",
  value: "Value",
  design: "Design",
};

export default async function ReviewPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = getReviewBySlug(slug);
  if (!entry) notFound();

  const { frontmatter, content } = entry;
  const category = getCategory(frontmatter.category);
  const crumbs = [
    { label: "Home", href: "/" },
    { label: category?.name ?? frontmatter.category, href: `/${frontmatter.category}` },
    { label: "Reviews", href: "/reviews" },
    { label: frontmatter.productName },
  ];
  const review = reviewSchema(frontmatter, `/reviews/${slug}`);

  return (
    <main className="mx-auto max-w-[850px] px-7 py-12">
      <JsonLd data={breadcrumbSchema(crumbs)} />
      {review && <JsonLd data={review} />}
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

      {/* Quick verdict */}
      <div className="mb-10 rounded-2xl border border-line bg-paper-alt p-7 shadow-[var(--shadow-card)]">
        <h2 className="mb-2 font-display text-xl font-bold">Our Verdict</h2>
        <p className="text-[15px] text-ink-soft">{frontmatter.verdict}</p>

        <HypeMeter score={frontmatter.overallScore} />
        <div className="flex items-baseline gap-2">
          <span className="font-display text-4xl text-coral-ink">{frontmatter.overallScore}</span>
          <span className="text-sm text-ink-soft">/ 10</span>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-x-8 gap-y-3 sm:grid-cols-3">
          {Object.entries(frontmatter.ratings).map(([key, val]) => (
            <div key={key} className="flex items-center justify-between text-sm">
              <span className="text-ink-soft">{ratingLabels[key] ?? key}</span>
              <span className="font-mono font-semibold">{val}/10</span>
            </div>
          ))}
        </div>
      </div>

      {/* Who it's for / who should skip it */}
      <div className="mb-10 grid gap-6 sm:grid-cols-2">
        <div className="rounded-xl border border-line bg-home-tint p-5">
          <h3 className="mb-2 font-display text-lg font-bold">Best For</h3>
          <p className="text-sm text-ink-soft">{frontmatter.bestFor}</p>
        </div>
        <div className="rounded-xl border border-line bg-kitchen-tint p-5">
          <h3 className="mb-2 font-display text-lg font-bold">Skip If</h3>
          <p className="text-sm text-ink-soft">{frontmatter.skipIf}</p>
        </div>
      </div>

      {/* Pros / cons */}
      <div className="mb-10 grid gap-6 sm:grid-cols-2">
        <div>
          <h3 className="mb-3 font-display text-lg font-bold text-home">Pros</h3>
          <ul className="space-y-2 text-sm">
            {frontmatter.pros.map((pro) => (
              <li key={pro} className="flex gap-2">
                <span className="text-home">+</span>
                <span>{pro}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-3 font-display text-lg font-bold text-coral-ink">Cons</h3>
          <ul className="space-y-2 text-sm">
            {frontmatter.cons.map((con) => (
              <li key={con} className="flex gap-2">
                <span className="text-coral-ink">–</span>
                <span>{con}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Body content (detailed analysis, alternatives, comparison, FAQ, final verdict) */}
      <article className="prose prose-neutral max-w-none prose-headings:font-display prose-headings:font-bold prose-a:text-coral-ink">
        <MDXRemote source={content} components={mdxComponents} />
      </article>

      <div className="mt-10">
        <AdSlotInArticle />
      </div>
    </main>
  );
}
