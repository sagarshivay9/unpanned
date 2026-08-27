import Link from "next/link";
import { footerColumns, footerDisclosure } from "@/data/site";

export default function Footer() {
  return (
    <footer className="mt-10 border-t border-line px-7 pb-8 pt-14">
      <div className="mx-auto max-w-[1180px]">
        <div className="mb-6 rounded-xl border border-line bg-paper-alt px-5 py-4 text-[13px] text-ink-soft">
          {footerDisclosure}
        </div>

        <div className="mb-11 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="mb-3 inline-block font-display text-2xl font-bold">
              UNPANNED<span className="text-coral">.</span>
            </Link>
            <p className="max-w-[260px] text-sm text-ink-soft">
              Independent product research for smarter purchases. Home, Kitchen, and Tech — cut
              clean of the hype.
            </p>
          </div>

          {footerColumns.map((col) => (
            <div key={col.heading}>
              <h5 className="mb-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-ink-soft">
                {col.heading}
              </h5>
              <ul>
                {col.links.map((link) => (
                  <li key={link.href} className="mb-2.5">
                    <Link
                      href={link.href}
                      className="text-sm text-ink transition-colors hover:text-coral-ink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap justify-between gap-3 text-xs text-ink-soft">
          <span>© 2026 Unpanned. All rights reserved.</span>
          <span>Made for shoppers who read past the headline.</span>
        </div>
      </div>
    </footer>
  );
}
