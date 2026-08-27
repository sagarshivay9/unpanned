import type { Metadata } from "next";
import Link from "next/link";
import LegalPageLayout from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Affiliate Disclosure",
  description: "How Unpanned's affiliate relationships work.",
};

// NOTE: intentionally written in general terms rather than naming specific
// affiliate programs (e.g. "we are a participant in the Amazon Associates
// Program") since actual approval status for those programs hasn't been
// confirmed. Update with specific program names once enrollment is confirmed.
export default function AffiliateDisclosurePage() {
  return (
    <LegalPageLayout title="Affiliate Disclosure" lastUpdated="August 24, 2026">
      <p>
        In accordance with the U.S. Federal Trade Commission&apos;s guidelines on endorsements
        and testimonials, Unpanned discloses the following:
      </p>

      <h2>We May Earn Commissions</h2>
      <p>
        Unpanned participates in affiliate marketing programs, which means some links on this
        Site are affiliate links. If you click one of these links and make a purchase, we may
        earn a commission from the retailer. This comes at{" "}
        <strong>no additional cost to you</strong> — the price you pay is the same whether or
        not you use our link.
      </p>

      <h2>Affiliate relationships may include, where applicable</h2>
      <ul>
        <li>Amazon and other major retailers</li>
        <li>Affiliate networks such as ShareASale, Awin, CJ Affiliate, and Impact</li>
        <li>Direct brand and manufacturer affiliate programs</li>
      </ul>
      <p>
        Not every product mentioned on the Site is part of an affiliate relationship, and not
        every link is an affiliate link.
      </p>

      <h2>Affiliate Relationships Do Not Determine Our Recommendations</h2>
      <p>
        Our editorial recommendations are based on independent research, not on which products
        have affiliate programs or pay the highest commission. See our{" "}
        <Link href="/editorial-policy">Editorial Policy</Link> for more on how we select and
        evaluate products.
      </p>

      <h2>Questions</h2>
      <p>
        If you have questions about a specific link or our affiliate relationships, contact us
        via our <Link href="/contact">Contact page</Link>.
      </p>
    </LegalPageLayout>
  );
}
