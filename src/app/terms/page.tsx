import type { Metadata } from "next";
import Link from "next/link";
import LegalPageLayout from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms governing use of the Unpanned website.",
};

/**
 * TEMPLATE CONTENT — starting point only, not legal advice. Needs review by a
 * qualified attorney before launch (blueprint §50). Replace bracketed
 * placeholders (governing jurisdiction, business entity name) with real values.
 */
export default function TermsPage() {
  return (
    <LegalPageLayout title="Terms & Conditions" lastUpdated="August 24, 2026">
      <p>
        By accessing or using unpanned.com (the &ldquo;Site&rdquo;), you agree to be bound by
        these Terms &amp; Conditions. If you do not agree, please do not use the Site.
      </p>

      <h2>Use of the Site</h2>
      <p>
        The Site is provided for personal, non-commercial use. You agree not to misuse the
        Site, interfere with its normal operation, or attempt to access it using a method
        other than the interface we provide.
      </p>

      <h2>Content and Accuracy</h2>
      <p>
        Unpanned publishes independent product research, reviews, comparisons, and buying
        guides. While we aim for accuracy, product specifications, pricing, and availability
        change frequently and are ultimately controlled by manufacturers and retailers, not
        Unpanned. Always verify current details on the retailer&apos;s own product page before
        purchasing.
      </p>

      <h2>Affiliate Relationships</h2>
      <p>
        Some links on the Site are affiliate links. Unpanned may earn a commission on
        qualifying purchases at no additional cost to you. See our{" "}
        <Link href="/affiliate-disclosure">Affiliate Disclosure</Link> and{" "}
        <Link href="/editorial-policy">Editorial Policy</Link> for details on how this does — and
        does not — influence our recommendations.
      </p>

      <h2>No Professional Advice</h2>
      <p>
        Content on the Site is for general informational purposes only and does not
        constitute professional, medical, safety, financial, or legal advice.
      </p>

      <h2>Intellectual Property</h2>
      <p>
        Unless otherwise noted, the text, graphics, and design of the Site are owned by
        Unpanned and may not be reproduced without permission. Product names, logos, and
        images remain the property of their respective owners.
      </p>

      <h2>Limitation of Liability</h2>
      <p>
        The Site and its content are provided &ldquo;as is&rdquo; without warranties of any
        kind. To the fullest extent permitted by law, Unpanned is not liable for any damages
        arising from your use of the Site or reliance on its content, including purchase
        decisions made based on our reviews or guides.
      </p>

      <h2>Third-Party Links</h2>
      <p>
        The Site contains links to third-party retailer and brand websites. We are not
        responsible for the content, policies, or practices of those third-party sites.
      </p>

      <h2>Changes to These Terms</h2>
      <p>
        We may revise these Terms from time to time. Continued use of the Site after changes
        are posted constitutes acceptance of the updated Terms.
      </p>

      <h2>Governing Law</h2>
      <p>These Terms are governed by the laws of [State/Jurisdiction — to be specified].</p>

      <h2>Contact Us</h2>
      <p>
        Questions about these Terms can be sent via our <Link href="/contact">Contact page</Link>.
      </p>
    </LegalPageLayout>
  );
}
