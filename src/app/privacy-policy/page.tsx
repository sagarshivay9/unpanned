import type { Metadata } from "next";
import Link from "next/link";
import LegalPageLayout from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Unpanned collects, uses, and protects visitor data.",
};

/**
 * TEMPLATE CONTENT — drafted to cover Google AdSense's stated privacy-policy
 * requirements (disclosure of data collection, third-party/advertising cookies,
 * a link to Google's page on how it uses data from partner sites) plus common
 * GDPR/CCPA disclosure points. This is a starting point, not legal advice —
 * blueprint §50 explicitly calls for professional legal review before launch,
 * and this has NOT been reviewed by a lawyer. Replace bracketed placeholders
 * with real details (business address/entity, DPO contact if applicable, etc.)
 * before publishing.
 */
export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout title="Privacy Policy" lastUpdated="August 24, 2026">
      <p>
        This Privacy Policy explains how Unpanned (&ldquo;Unpanned,&rdquo; &ldquo;we,&rdquo;
        &ldquo;us,&rdquo; or &ldquo;our&rdquo;) collects, uses, and shares information when you
        visit unpanned.com (the &ldquo;Site&rdquo;).
      </p>

      <h2>Information We Collect</h2>
      <p>We collect information in the following ways:</p>
      <ul>
        <li>
          <strong>Information you provide directly</strong>, such as your email address when
          you subscribe to our newsletter, or your name, email, and message when you contact
          us through our Contact page.
        </li>
        <li>
          <strong>Automatically collected information</strong>, such as your IP address,
          browser type, device information, pages visited, and time spent on the Site,
          collected via cookies and similar technologies.
        </li>
      </ul>

      <h2>Cookies and Similar Technologies</h2>
      <p>
        We use cookies and similar tracking technologies to operate the Site, remember your
        preferences, analyze traffic, and — where applicable — serve advertising. You can
        control or disable cookies through your browser settings; note that some parts of the
        Site may not function properly without them.
      </p>

      <h2>Advertising and Third-Party Vendors</h2>
      <p>
        We may use third-party advertising companies, including Google, to serve ads when you
        visit the Site. These companies may use information about your visits to this and
        other websites (not including your name, address, email address, or telephone number)
        to provide advertisements about goods and services of interest to you.
      </p>
      <p>
        Google, as a third-party vendor, uses cookies to serve ads on the Site. Google&apos;s
        use of advertising cookies enables it and its partners to serve ads based on your
        visits to this Site and/or other sites on the Internet. You may opt out of
        personalized advertising by visiting{" "}
        <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">
          Google Ads Settings
        </a>
        . You can also learn more about how Google uses data when you use our partners&apos;
        sites or apps at{" "}
        <a
          href="https://policies.google.com/technologies/partner-sites"
          target="_blank"
          rel="noopener noreferrer"
        >
          policies.google.com/technologies/partner-sites
        </a>
        .
      </p>

      <h2>Affiliate Links</h2>
      <p>
        Unpanned may earn a commission when you click certain links to retailer websites and
        make a purchase. This does not affect the price you pay. See our{" "}
        <Link href="/affiliate-disclosure">Affiliate Disclosure</Link> for more information.
      </p>

      <h2>How We Use Information</h2>
      <ul>
        <li>To operate, maintain, and improve the Site</li>
        <li>To respond to inquiries submitted through the Contact page</li>
        <li>To send newsletter content, if you have subscribed</li>
        <li>To analyze Site usage and traffic patterns</li>
        <li>To serve and measure advertising, where applicable</li>
      </ul>

      <h2>Third-Party Services We Use</h2>
      <ul>
        <li>Google AdSense (advertising)</li>
        <li>Google Analytics (site analytics)</li>
        <li>Mailchimp (newsletter/email delivery)</li>
        <li>Netlify (hosting and form submission handling)</li>
      </ul>

      <h2>Your Rights (EU/EEA/UK Visitors)</h2>
      <p>
        If you are located in the European Economic Area or United Kingdom, you have the right
        to access, correct, delete, or restrict our use of your personal data, and to lodge a
        complaint with your local data protection authority. To exercise these rights, contact
        us using the details below.
      </p>

      <h2>Your Rights (California Residents)</h2>
      <p>
        If you are a California resident, you may have rights under the California Consumer
        Privacy Act (CCPA), including the right to know what personal information we collect,
        request deletion of that information, and opt out of the &ldquo;sale&rdquo; or
        &ldquo;sharing&rdquo; of personal information for targeted advertising. Unpanned does
        not sell personal information for money; some cookie-based advertising may be
        considered a &ldquo;sale&rdquo; or &ldquo;share&rdquo; under CCPA&apos;s broad
        definition — see the Cookies section above for opt-out options.
      </p>

      <h2>Children&apos;s Privacy</h2>
      <p>
        The Site is not directed at children under 13, and we do not knowingly collect
        personal information from children under 13.
      </p>

      <h2>Changes to This Policy</h2>
      <p>
        We may update this Privacy Policy from time to time. The &ldquo;Last updated&rdquo;
        date at the top of this page reflects the most recent revision.
      </p>

      <h2>Contact Us</h2>
      <p>
        Questions about this Privacy Policy can be sent via our{" "}
        <Link href="/contact">Contact page</Link>, or to [privacy@unpanned.com — replace with real
        address before launch].
      </p>
    </LegalPageLayout>
  );
}
