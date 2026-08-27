import type { Metadata } from "next";
import Link from "next/link";
import LegalPageLayout from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Editorial Policy",
  description: "How Unpanned selects products, conducts research, and handles affiliate relationships.",
};

export default function EditorialPolicyPage() {
  return (
    <LegalPageLayout title="Editorial Policy" lastUpdated="August 24, 2026">
      <p>
        <strong>Affiliate relationships do not determine editorial recommendations.</strong>{" "}
        This page explains how Unpanned researches, evaluates, and recommends products.
      </p>

      <h2>How Products Are Selected</h2>
      <p>
        We prioritize products that are widely available to US shoppers, relevant to real
        buying decisions our readers are making, and represent a meaningful comparison or
        trade-off worth explaining — not simply the products with the highest commission
        rates.
      </p>

      <h2>How Research Is Conducted</h2>
      <p>
        Research draws on manufacturer specifications, publicly available performance data,
        firsthand testing where noted, and analysis of how a product fits real use cases. See
        our <Link href="/how-we-review">Review Methodology</Link> for the full breakdown of
        evaluation factors.
      </p>

      <h2>How Comparisons Are Performed</h2>
      <p>
        Comparisons focus on meaningful differences that affect a buying decision — price,
        capacity, ease of use, build quality, and suitability for specific needs — rather than
        exhaustive spec-sheet reproduction.
      </p>

      <h2>How Affiliate Relationships Work</h2>
      <p>
        Some links on Unpanned are affiliate links, meaning we may earn a commission if you
        make a purchase, at no additional cost to you. Affiliate relationships are disclosed
        on every applicable page and in our{" "}
        <Link href="/affiliate-disclosure">Affiliate Disclosure</Link>. Whether a product has an
        affiliate program has no bearing on whether — or how positively — we recommend it.
      </p>

      <h2>How Corrections Are Handled</h2>
      <p>
        If we publish inaccurate information, we correct it as soon as we&apos;re made aware.
        Substantive corrections are noted with an updated date on the article. Readers can flag
        an issue via our <Link href="/contact">Contact page</Link>.
      </p>

      <h2>How Content Is Updated</h2>
      <p>
        Commercial content (reviews, comparisons, buying guides) is reviewed periodically for
        changes in product availability, pricing, specifications, and alternatives. We do not
        change an article&apos;s &ldquo;updated&rdquo; date without making an actual
        substantive update.
      </p>

      <h2>How Sponsored Relationships Are Handled</h2>
      <p>
        If Unpanned ever publishes sponsored content, it will be clearly and prominently
        labeled as sponsored, and will be held to the same standard of honesty as our
        independent content. Sponsorship never guarantees a positive review.
      </p>
    </LegalPageLayout>
  );
}
