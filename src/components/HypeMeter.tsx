interface HypeMeterProps {
  /** Score from 0–10. Only render when there is a legitimate editorial basis (blueprint §20, §75). */
  score: number;
  variant?: "full" | "mini";
}

export default function HypeMeter({ score, variant = "full" }: HypeMeterProps) {
  const pct = Math.max(0, Math.min(100, (score / 10) * 100));

  if (variant === "mini") {
    return (
      <div className="relative my-3 h-2 rounded-full hype-track-gradient">
        <div
          className="absolute -top-[3px] h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 border-paper-alt bg-ink"
          style={{ left: `${pct}%` }}
        />
      </div>
    );
  }

  return (
    <div className="my-4">
      <div className="relative h-3.5 rounded-full hype-track-gradient">
        <div
          className="absolute -top-[6px] h-[26px] w-[26px] -translate-x-1/2 rounded-full border-[3px] border-paper-alt bg-ink shadow-md"
          style={{ left: `${pct}%` }}
        />
      </div>
      <div className="mt-2 flex justify-between font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-soft">
        <span>Hype</span>
        <span>Worth It</span>
      </div>
    </div>
  );
}
