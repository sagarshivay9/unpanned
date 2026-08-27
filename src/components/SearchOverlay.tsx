"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { SearchIndexEntry } from "@/app/search-index.json/route";

const tint: Record<string, string> = {
  home: "bg-home-tint text-[#0b7a5f]",
  kitchen: "bg-kitchen-tint text-[#8a5a00]",
  tech: "bg-tech-tint text-[#5c3fd6]",
};

const typeBadge: Record<SearchIndexEntry["type"], string> = {
  Review: "bg-coral/10 text-coral-ink",
  Comparison: "bg-ink text-paper",
  "Buying Guide": "bg-kitchen-tint text-[#8a5a00]",
  Guide: "bg-home-tint text-[#0b7a5f]",
  Category: "bg-tech-tint text-tech",
};

function score(entry: SearchIndexEntry, query: string): number {
  const q = query.toLowerCase();
  const title = entry.title.toLowerCase();
  if (title.startsWith(q)) return 3;
  if (title.includes(q)) return 2;
  if (entry.excerpt.toLowerCase().includes(q)) return 1;
  if (entry.category.toLowerCase().includes(q)) return 1;
  return 0;
}

export default function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [index, setIndex] = useState<SearchIndexEntry[] | null>(null);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open && index === null) {
      fetch("/search-index.json")
        .then((res) => res.json())
        .then((data: SearchIndexEntry[]) => setIndex(data))
        .catch(() => setIndex([]));
    }
  }, [open, index]);

  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  function handleClose() {
    setQuery("");
    onClose();
  }

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") handleClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onClose]);

  if (!open) return null;

  const results =
    query.trim().length > 0 && index
      ? index
          .map((entry) => ({ entry, s: score(entry, query.trim()) }))
          .filter((r) => r.s > 0)
          .sort((a, b) => b.s - a.s)
          .slice(0, 20)
          .map((r) => r.entry)
      : [];

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center bg-ink/50 px-4 pt-[10vh] backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div
        className="w-full max-w-[600px] overflow-hidden rounded-[22px] bg-paper-alt shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-label="Site search"
      >
        <div className="flex items-center gap-3 border-b border-line px-5 py-4">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 text-ink-soft">
            <circle cx="11" cy="11" r="7" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search reviews, comparisons, buying guides..."
            className="flex-1 bg-transparent text-[15px] outline-none placeholder:text-ink-soft"
          />
          <button
            onClick={handleClose}
            aria-label="Close search"
            className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full text-ink-soft hover:bg-paper"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto">
          {query.trim().length === 0 && (
            <div className="px-5 py-10 text-center text-sm text-ink-soft">
              Start typing to search Unpanned.
            </div>
          )}

          {query.trim().length > 0 && index === null && (
            <div className="px-5 py-10 text-center text-sm text-ink-soft">Loading…</div>
          )}

          {query.trim().length > 0 && index !== null && results.length === 0 && (
            <div className="px-5 py-10 text-center text-sm text-ink-soft">
              No results for &ldquo;{query}&rdquo;.
            </div>
          )}

          {results.map((r) => (
            <Link
              key={r.url}
              href={r.url}
              onClick={handleClose}
              className="flex items-center gap-4 border-b border-line px-5 py-3.5 last:border-none hover:bg-paper"
            >
              <span
                className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg text-[10px] font-mono font-semibold ${tint[r.category] ?? "bg-paper text-ink-soft"}`}
              >
                {r.category.slice(0, 2).toUpperCase()}
              </span>
              <div className="min-w-0 flex-1">
                <div className="mb-1 flex items-center gap-2">
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide ${typeBadge[r.type]}`}
                  >
                    {r.type}
                  </span>
                  <h3 className="truncate text-[14.5px] font-semibold">{r.title}</h3>
                </div>
                <p className="truncate text-[13px] text-ink-soft">{r.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
