import type { Metadata } from "next";
import Link from "next/link";
import LegalPageLayout from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "How Unpanned uses cookies and similar technologies.",
};

export default function CookiePolicyPage() {
  return (
    <LegalPageLayout title="Cookie Policy" lastUpdated="August 24, 2026">
      <p>
        This Cookie Policy explains how Unpanned uses cookies and similar tracking
        technologies on unpanned.com.
      </p>

      <h2>What Are Cookies?</h2>
      <p>
        Cookies are small text files stored on your device when you visit a website. They help
        the site function properly, remember your preferences, and provide analytics or
        advertising insights.
      </p>

      <h2>Types of Cookies We Use</h2>
      <ul>
        <li>
          <strong>Essential cookies</strong> — required for the Site to function (e.g.,
          remembering your cookie consent choice).
        </li>
        <li>
          <strong>Analytics cookies</strong> — help us understand how visitors use the Site
          (e.g., Google Analytics), so we can improve content and navigation.
        </li>
        <li>
          <strong>Advertising cookies</strong> — used by third-party ad networks, including
          Google AdSense, to serve relevant ads and measure their performance. See our{" "}
          <Link href="/privacy-policy">Privacy Policy</Link> for details on how Google uses this
          data.
        </li>
      </ul>

      <h2>Managing Cookies</h2>
      <p>
        Most browsers let you control cookies through their settings, including blocking or
        deleting them. Blocking essential cookies may affect how the Site functions. You can
        also opt out of personalized advertising via{" "}
        <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">
          Google Ads Settings
        </a>{" "}
        or{" "}
        <a href="https://www.aboutads.info" target="_blank" rel="noopener noreferrer">
          aboutads.info
        </a>
        .
      </p>

      <h2>Changes to This Policy</h2>
      <p>We may update this Cookie Policy from time to time as our use of cookies changes.</p>

      <h2>Contact Us</h2>
      <p>
        Questions about this policy can be sent via our <Link href="/contact">Contact page</Link>.
      </p>
    </LegalPageLayout>
  );
}
