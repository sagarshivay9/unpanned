import type { Metadata } from "next";
import { getAllReviews } from "@/lib/content";
import Breadcrumbs from "@/components/Breadcrumbs";
import SectionHead from "@/components/SectionHead";
import ReviewCard from "@/components/ReviewCard";

export const metadata: Metadata = {
  title: "Reviews",
  description: "Independent product reviews from Unpanned, across Home, Kitchen, and Tech.",
};

export default function ReviewsIndexPage() {
  const reviews = getAllReviews();

  return (
    <main className="px-7 py-12">
      <div className="mx-auto max-w-[1180px]">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Reviews" }]} />
        <SectionHead eyebrow="Fresh off the test bench" title="All reviews" />

        {reviews.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {reviews.map((r) => (
              <ReviewCard
                key={r.frontmatter.slug}
                href={`/reviews/${r.frontmatter.slug}`}
                category={r.frontmatter.category}
                title={r.frontmatter.productName}
                score={r.frontmatter.overallScore}
                verdictLabel={r.frontmatter.overallScore >= 8.5 ? "Worth It" : r.frontmatter.overallScore >= 6.5 ? "Solid" : "Mostly Hype"}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-line p-10 text-center text-sm text-ink-soft">
            No reviews published yet.
          </div>
        )}
      </div>
    </main>
  );
}
