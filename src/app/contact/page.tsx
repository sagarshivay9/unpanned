import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the Unpanned editorial team.",
};

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-[700px] px-7 py-12">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
      <h1 className="mb-3 font-display text-[clamp(30px,4vw,42px)] font-bold">Contact Unpanned</h1>
      <p className="mb-10 text-ink-soft">
        Have a general question, an editorial correction, a partnership idea, or an affiliate
        inquiry? Send us a message below.
      </p>
      <ContactForm />
    </main>
  );
}
