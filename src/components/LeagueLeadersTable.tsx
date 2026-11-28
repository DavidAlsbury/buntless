"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUp, Search } from "lucide-react";
import { getGradeTier, sortLeagueLeaders } from "@/lib/scoring";
import type { SortMetric, TradingCard } from "@/lib/types";

interface LeagueLeadersTableProps {
  cards: TradingCard[];
}

const SORT_COLUMNS: Array<{ key: SortMetric; label: string }> = [
  { key: "overall", label: "Overall" },
  { key: "ship", label: "Ship" },
  { key: "marketFit", label: "Market Fit" },
  { key: "reach", label: "Reach" },
  { key: "stage", label: "Stage" },
  { key: "efficiency", label: "Efficiency" },
];

export function LeagueLeadersTable({ cards }: LeagueLeadersTableProps) {
  const [sortBy, setSortBy] = useState<SortMetric>("overall");
  const [direction, setDirection] = useState<"desc" | "asc">("desc");
  const [category, setCategory] = useState<string>("All");
  const [query, setQuery] = useState<string>("");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(cards.map((c) => c.category)));
    return ["All", ...unique];
  }, [cards]);

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = cards.filter((c) => {
      if (category !== "All" && c.category !== category) return false;
      if (!q) return true;
      return [c.name, c.builder, c.category, c.archetype, ...c.lockerBag]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
    return sortLeagueLeaders(filtered, sortBy, direction);
  }, [cards, category, query, sortBy, direction]);

  const handleSort = (metric: SortMetric) => {
    if (sortBy === metric) {
      setDirection((d) => (d === "desc" ? "asc" : "desc"));
    } else {
      setSortBy(metric);
      setDirection("desc");
    }
  };

  return (
    <div className="rounded-2xl border-2 border-[#1F4E3D] bg-[#FFFFFF] shadow-sm">
      {/* Filter & Search Bar */}
      <div className="flex flex-col gap-3 border-b border-[#DED4C0] bg-[#FAF6EE] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`min-h-[44px] rounded-md px-3.5 py-2 font-display text-xs font-bold uppercase tracking-wider transition ${
                category === cat
                  ? "bg-[#1F4E3D] text-[#FAF6EE]"
                  : "border border-[#C9BCA3] bg-[#FFFFFF] text-[#1C2421] hover:border-[#1F4E3D]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <label className="relative flex min-h-[44px] w-full items-center sm:w-64">
          <span className="sr-only">Filter league leaders by name or tool</span>
          <Search className="pointer-events-none absolute left-3 h-4 w-4 text-[#6C7872]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search cards or tools..."
            className="min-h-[44px] w-full rounded-md border border-[#C9BCA3] bg-[#FFFFFF] py-2 pl-9 pr-3 text-sm text-[#1C2421] placeholder:text-[#6C7872] focus:border-[#1F4E3D] focus:outline-none"
          />
        </label>
      </div>

      {/* Responsive Sortable Box Score Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[780px] border-collapse text-left">
          <thead>
            <tr className="border-b-2 border-[#1F4E3D] bg-[#F2EBDC] font-mono text-xs uppercase tracking-wider text-[#1F4E3D]">
              <th className="px-4 py-3">Rank / Card</th>
              <th className="px-4 py-3">Builder &amp; Category</th>
              <th className="px-4 py-3">Burn</th>
              {SORT_COLUMNS.map((col) => {
                const active = sortBy === col.key;
                return (
                  <th key={col.key} className="px-2 py-2 text-right">
                    <button
                      type="button"
                      onClick={() => handleSort(col.key)}
                      className={`inline-flex min-h-[44px] items-center gap-1 rounded px-2 py-1 font-mono text-xs font-bold uppercase tracking-wider transition ${
                        active
                          ? "bg-[#1F4E3D] text-[#E2C374]"
                          : "text-[#1F4E3D] hover:bg-[#DED4C0]/60"
                      }`}
                    >
                      <span>{col.label}</span>
                      {active &&
                        (direction === "desc" ? (
                          <ArrowDown className="h-3.5 w-3.5" />
                        ) : (
                          <ArrowUp className="h-3.5 w-3.5" />
                        ))}
                    </button>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#DED4C0] text-sm">
            {rows.map((card, index) => {
              const tier = getGradeTier(card.grades.overall);
              return (
                <tr
                  key={card.slug}
                  className="transition hover:bg-[#FAF6EE]"
                >
                  <td className="px-4 py-3.5">
                    <Link
                      href={`/cards/${card.slug}`}
                      className="group flex min-h-[44px] items-center gap-3"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#C9A24B] bg-[#FAF6EE] font-mono text-xs font-bold text-[#1F4E3D]">
                        {index + 1}
                      </span>
                      <div>
                        <p className="font-serif text-base font-bold text-[#1C2421] group-hover:text-[#C63D2F]">
                          {card.name}
                        </p>
                        <p className="font-mono text-[11px] text-[#6C7872]">
                          Card #{card.cardNumber} &middot; {tier.label}
                        </p>
                      </div>
                    </Link>
                  </td>
                  <td className="px-4 py-3.5">
                    <p className="font-medium text-[#1C2421]">{card.builder}</p>
                    <p className="font-mono text-xs text-[#4E5B55]">
                      {card.category} &middot; {card.archetype}
                    </p>
                  </td>
                  <td className="px-4 py-3.5 font-mono text-xs font-bold text-[#C63D2F] tabular-nums">
                    {card.telemetry.burnDisplay}
                  </td>
                  <td className="px-3 py-3.5 text-right">
                    <span
                      className={`inline-flex min-w-[44px] justify-center rounded-md px-2 py-1 font-mono text-sm font-extrabold tabular-nums ${
                        tier.isGoldFoil
                          ? "gold-foil-seal text-[#1C2421]"
                          : "bg-[#F2EBDC] text-[#1F4E3D]"
                      }`}
                    >
                      {card.grades.overall}
                    </span>
                  </td>
                  <td className="px-3 py-3.5 text-right font-mono font-semibold text-[#1C2421] tabular-nums">
                    {card.grades.ship}
                  </td>
                  <td className="px-3 py-3.5 text-right font-mono font-semibold text-[#1C2421] tabular-nums">
                    {card.grades.marketFit}
                  </td>
                  <td className="px-3 py-3.5 text-right font-mono font-semibold text-[#1C2421] tabular-nums">
                    {card.grades.reach}
                  </td>
                  <td className="px-3 py-3.5 text-right font-mono font-semibold text-[#1C2421] tabular-nums">
                    {card.grades.stage}
                  </td>
                  <td className="px-3 py-3.5 text-right font-mono font-semibold text-[#1F4E3D] tabular-nums">
                    {card.grades.efficiency}
                  </td>
                </tr>
              );
            })}

            {rows.length === 0 && (
              <tr>
                <td
                  colSpan={9}
                  className="px-4 py-8 text-center text-sm text-[#4E5B55]"
                >
                  No verified Series 1 cards matched &ldquo;{query}&rdquo;.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
