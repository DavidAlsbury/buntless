"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { LockerToolStat, ToolCategory } from "@/lib/types";

interface LockerRoomClientProps {
  stats: LockerToolStat[];
  initialToolSlug?: string;
}

const CATEGORIES: Array<"All" | ToolCategory> = [
  "All",
  "Framework",
  "Database & Auth",
  "AI & Media",
  "Payments & Comms",
  "Infrastructure",
  "Native macOS",
];

export function LockerRoomClient({
  stats,
  initialToolSlug,
}: LockerRoomClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ToolCategory
  >("All");

  const filtered = useMemo(() => {
    if (selectedCategory === "All") return stats;
    return stats.filter((item) => item.category === selectedCategory);
  }, [stats, selectedCategory]);

  return (
    <div className="space-y-6">
      {/* Category Filter Strip */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`min-h-[44px] rounded-md px-3.5 py-2 font-display text-xs font-bold uppercase tracking-wider transition ${
              selectedCategory === cat
                ? "bg-[#1F4E3D] text-[#FAF6EE]"
                : "border border-[#C9BCA3] bg-[#FFFFFF] text-[#1C2421] hover:border-[#1F4E3D]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Leaderboard Cards Grid */}
      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((item, idx) => {
          const highlighted =
            initialToolSlug && item.slug === initialToolSlug.toLowerCase();
          return (
            <article
              key={item.slug}
              className={`rounded-2xl border-2 bg-[#FFFFFF] p-5 shadow-xs transition ${
                highlighted
                  ? "border-[#C63D2F] ring-2 ring-[#C63D2F]/20"
                  : "border-[#DED4C0] hover:border-[#1F4E3D]"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[#9B7727]">
                      #{idx + 1}
                    </span>
                    <span className="rounded bg-[#FAF6EE] px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#1F4E3D] border border-[#DED4C0]">
                      {item.category}
                    </span>
                  </div>
                  <h2 className="mt-1.5 font-serif text-xl font-black text-[#1C2421]">
                    {item.tool}
                  </h2>
                </div>

                <div className="rounded-xl border border-[#C9A24B] bg-[#FAF6EE] px-3 py-2 text-center">
                  <p className="font-mono text-[10px] font-bold uppercase text-[#6C7872]">
                    AVG BUILD
                  </p>
                  <p className="font-display text-2xl font-black leading-none text-[#1F4E3D] tabular-nums">
                    {item.avgOverall}
                  </p>
                </div>
              </div>

              {/* Dynamic Aggregate Metrics */}
              <div className="mt-4 grid grid-cols-3 divide-x divide-[#DED4C0] rounded-lg border border-[#DED4C0] bg-[#FAF6EE] py-2 text-center font-mono text-xs">
                <div>
                  <p className="text-[10px] uppercase text-[#6C7872]">CARDS</p>
                  <p className="font-bold text-[#1C2421] tabular-nums">
                    {item.cardCount}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase text-[#6C7872]">
                    AVG SHIP
                  </p>
                  <p className="font-bold text-[#1F4E3D] tabular-nums">
                    {item.avgShip}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase text-[#6C7872]">
                    AVG EFF
                  </p>
                  <p className="font-bold text-[#C63D2F] tabular-nums">
                    {item.avgEfficiency}
                  </p>
                </div>
              </div>

              {/* Cards using this tool */}
              <div className="mt-4">
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#6C7872]">
                  Verified Builds Using {item.tool}
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {item.cards.map((c) => (
                    <Link
                      key={c.slug}
                      href={`/cards/${c.slug}`}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[#C9BCA3] bg-[#FAF6EE] px-3 py-1.5 text-xs font-semibold text-[#1C2421] transition hover:border-[#1F4E3D] hover:bg-[#1F4E3D] hover:text-[#FAF6EE]"
                    >
                      <span className="font-mono text-[11px] opacity-80">
                        #{c.cardNumber}
                      </span>
                      <span>{c.name}</span>
                      <span className="font-mono font-bold">({c.overall})</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
