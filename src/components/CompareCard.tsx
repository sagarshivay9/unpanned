import Link from "next/link";

const accents: Record<string, string> = {
  home: "#0EA37D",
  kitchen: "#FFB020",
  tech: "#7C5CFF",
};

interface CompareCardProps {
  href: string;
  category: "home" | "kitchen" | "tech";
  productA: string;
  productB: string;
  description: string;
}

export default function CompareCard({ href, category, productA, productB, description }: CompareCardProps) {
  const accent = accents[category];
  return (
    <Link
      href={href}
      className="relative overflow-hidden rounded-[22px] bg-ink p-[26px] text-paper"
      style={{ ["--accent" as string]: accent }}
    >
      <div
        className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-35"
        style={{ background: `radial-gradient(circle, ${accent} 0%, transparent 70%)` }}
      />
      <div className="relative z-10 mb-[18px] flex items-center gap-3 font-display">
        <span className="text-[15px]">{productA}</span>
        <span className="font-mono text-xs font-bold" style={{ color: accent }}>
          VS
        </span>
        <span className="text-[15px]">{productB}</span>
      </div>
      <p className="relative z-10 mb-[18px] text-[13.5px] text-paper/65">{description}</p>
      <span className="relative z-10 text-[13.5px] font-semibold">See the comparison →</span>
    </Link>
  );
}
