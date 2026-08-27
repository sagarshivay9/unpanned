import Link from "next/link";

interface SectionHeadProps {
  eyebrow: string;
  title: string;
  seeAllHref?: string;
  seeAllLabel?: string;
}

export default function SectionHead({ eyebrow, title, seeAllHref, seeAllLabel }: SectionHeadProps) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
      <div>
        <span className="mb-2 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-ink-soft before:block before:h-0.5 before:w-4 before:bg-coral">
          {eyebrow}
        </span>
        <h2 className="font-display text-[clamp(26px,3vw,34px)] font-bold leading-tight">{title}</h2>
      </div>
      {seeAllHref && (
        <Link href={seeAllHref} className="whitespace-nowrap text-sm font-semibold text-coral-ink">
          {seeAllLabel ?? "See all"} →
        </Link>
      )}
    </div>
  );
}
