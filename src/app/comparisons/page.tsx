import type { Metadata } from "next";
import { getAllComparisons } from "@/lib/content";
import Breadcrumbs from "@/components/Breadcrumbs";
import SectionHead from "@/components/SectionHead";
import CompareCard from "@/components/CompareCard";

export const metadata: Metadata = {
  title: "Comparisons",
  description: "Head-to-head product comparisons from Unpanned, across Home, Kitchen, and Tech.",
};

export default function ComparisonsIndexPage() {
  const comparisons = getAllComparisons();

  return (
    <main className="px-7 py-12">
      <div className="mx-auto max-w-[1180px]">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Comparisons" }]} />
        <SectionHead eyebrow="Head to head" title="All comparisons" />

        {comparisons.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {comparisons.map((c) => (
              <CompareCard
                key={c.frontmatter.slug}
                href={`/comparisons/${c.frontmatter.slug}`}
                category={c.frontmatter.category}
                productA={c.frontmatter.productA}
                productB={c.frontmatter.productB}
                description={c.frontmatter.quickAnswer}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-line p-10 text-center text-sm text-ink-soft">
            No comparisons published yet.
          </div>
        )}
      </div>
    </main>
  );
}
