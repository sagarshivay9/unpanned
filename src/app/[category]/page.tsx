import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { categories, getCategory, type CategorySlug } from "@/data/categories";
import { getContentByCategory } from "@/lib/content";
import SectionHead from "@/components/SectionHead";
import GuideCard from "@/components/GuideCard";
import ReviewCard from "@/components/ReviewCard";
import CompareCard from "@/components/CompareCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};
  return {
    title: `Best ${category.name} Products & Buying Guides`,
    description: category.description,
    alternates: { canonical: `/${slug}` },
    openGraph: {
      title: `Best ${category.name} Products & Buying Guides | Unpanned`,
      description: category.description,
      url: `/${slug}`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `Best ${category.name} Products & Buying Guides | Unpanned`,
      description: category.description,
    },
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const entries = getContentByCategory(slug as CategorySlug);
  const guides = entries.filter((e) => e.frontmatter.type === "buying-guide");
  const reviews = entries.filter((e) => e.frontmatter.type === "review");
  const comparisons = entries.filter((e) => e.frontmatter.type === "comparison");
  const informational = entries.filter((e) => e.frontmatter.type === "informational");

  return (
    <main>
      <JsonLd data={breadcrumbSchema([{ label: "Home", href: "/" }, { label: category.name }])} />
      <section className="px-7 pb-10 pt-12">
        <div className="mx-auto max-w-[1180px]">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: category.name }]} />
          <h1 className="font-display text-[clamp(30px,4.5vw,48px)] font-bold">
            {category.name} Products Worth Considering
          </h1>
          <p className="mt-3 max-w-[560px] text-lg text-ink-soft">{category.description}</p>

          <div className="mt-6 flex flex-wrap gap-2">
            {category.subcategories.map((sub) => (
              <span
                key={sub}
                className="rounded-full border border-line bg-paper-alt px-3.5 py-1.5 text-[13px] font-medium text-ink-soft"
              >
                {sub}
              </span>
            ))}
          </div>
        </div>
      </section>

      {guides.length > 0 && (
        <section className="px-7 py-12">
          <div className="mx-auto max-w-[1180px]">
            <SectionHead eyebrow="Start here" title="Buying guides" />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {guides.map((g) => (
                <GuideCard
                  key={g.frontmatter.slug}
                  href={`/buying-guides/${g.frontmatter.slug}`}
                  category={category.slug}
                  title={g.frontmatter.title}
                  description={"intro" in g.frontmatter ? g.frontmatter.intro : ""}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {reviews.length > 0 && (
        <section className="px-7 py-12">
          <div className="mx-auto max-w-[1180px]">
            <SectionHead eyebrow="Fresh off the test bench" title="Reviews" />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {reviews.map((r) =>
                "overallScore" in r.frontmatter ? (
                  <ReviewCard
                    key={r.frontmatter.slug}
                    href={`/reviews/${r.frontmatter.slug}`}
                    category={category.slug}
                    title={r.frontmatter.productName}
                    score={r.frontmatter.overallScore}
                    verdictLabel={r.frontmatter.overallScore >= 8.5 ? "Worth It" : "Solid"}
                  />
                ) : null
              )}
            </div>
          </div>
        </section>
      )}

      {comparisons.length > 0 && (
        <section className="px-7 py-12">
          <div className="mx-auto max-w-[1180px]">
            <SectionHead eyebrow="Head to head" title="Comparisons" />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {comparisons.map((c) =>
                "productA" in c.frontmatter ? (
                  <CompareCard
                    key={c.frontmatter.slug}
                    href={`/comparisons/${c.frontmatter.slug}`}
                    category={category.slug}
                    productA={c.frontmatter.productA}
                    productB={c.frontmatter.productB}
                    description={c.frontmatter.quickAnswer}
                  />
                ) : null
              )}
            </div>
          </div>
        </section>
      )}

      {entries.length === 0 && (
        <section className="px-7 py-16">
          <div className="mx-auto max-w-[1180px] rounded-2xl border border-dashed border-line p-10 text-center text-sm text-ink-soft">
            No {category.name.toLowerCase()} content published yet.
          </div>
        </section>
      )}

      {informational.length > 0 && (
        <section className="px-7 py-12">
          <div className="mx-auto max-w-[1180px]">
            <SectionHead eyebrow="Common questions" title="Guides & explainers" />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {informational.map((i) =>
                "directAnswer" in i.frontmatter ? (
                  <GuideCard
                    key={i.frontmatter.slug}
                    href={`/${category.slug}/${i.frontmatter.slug}`}
                    category={category.slug}
                    title={i.frontmatter.title}
                    description={i.frontmatter.directAnswer}
                  />
                ) : null
              )}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
