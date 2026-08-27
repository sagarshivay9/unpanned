import Breadcrumbs from "@/components/Breadcrumbs";

interface LegalPageLayoutProps {
  title: string;
  lastUpdated: string;
  children: React.ReactNode;
}

export default function LegalPageLayout({ title, lastUpdated, children }: LegalPageLayoutProps) {
  return (
    <main className="mx-auto max-w-[850px] px-7 py-12">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: title }]} />
      <h1 className="mb-2 font-display text-[clamp(30px,4vw,42px)] font-bold">{title}</h1>
      <p className="mb-10 text-sm text-ink-soft">Last updated: {lastUpdated}</p>
      <article className="prose prose-neutral max-w-none prose-headings:font-display prose-headings:font-bold prose-a:text-coral-ink">
        {children}
      </article>
    </main>
  );
}
