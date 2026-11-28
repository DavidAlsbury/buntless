"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUp, Search } from "lucide-react";
import {
  FARM_TIERS,
  FUNDING_STATUSES,
  LEAGUE_DIVISIONS,
  REGIONAL_CONFERENCES,
} from "@/lib/cards";
import {
  getFarmTierVisual,
  getGradeTier,
  sortLeagueLeaders,
} from "@/lib/scoring";
import type {
  FarmTier,
  FundingStatus,
  LeagueDivision,
  RegionalConference,
  SortMetric,
  TradingCard,
} from "@/lib/types";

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
  const [farmTier, setFarmTier] = useState<"All" | FarmTier>("All");
  const [division, setDivision] = useState<"All" | LeagueDivision>("All");
  const [conference, setConference] = useState<"All" | RegionalConference>(
    "All"
  );
  const [fundingStatus, setFundingStatus] = useState<"All" | FundingStatus>(
    "All"
  );
  const [query, setQuery] = useState<string>("");

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = cards.filter((c) => {
      if (farmTier !== "All" && c.farmTier !== farmTier) return false;
      if (division !== "All" && c.division !== division) return false;
      if (conference !== "All" && c.conference !== conference) return false;
      if (fundingStatus !== "All" && c.fundingStatus !== fundingStatus)
        return false;
      if (!q) return true;
      return [
        c.name,
        c.builder,
        c.division,
        c.conference,
        c.hometown,
        c.farmTier,
        c.fundingStatus,
        c.archetype,
        ...c.lockerBag,
      ]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
    return sortLeagueLeaders(filtered, sortBy, direction);
  }, [cards, farmTier, division, conference, fundingStatus, query, sortBy, direction]);

  const handleSort = (metric: SortMetric) => {
    if (sortBy === metric) {
      setDirection((d) => (d === "desc" ? "asc" : "desc"));
    } else {
      setSortBy(metric);
      setDirection("desc");
    }
  };

  const hasActiveFilters =
    farmTier !== "All" ||
    division !== "All" ||
    conference !== "All" ||
    fundingStatus !== "All" ||
    query.trim().length > 0;

  return (
    <div className="rounded-2xl border-2 border-[#1F4E3D] bg-[#FFFFFF] shadow-sm">
      {/* Farm Tier, Division, Conference & Search Filter Bar */}
      <div className="space-y-3 border-b border-[#DED4C0] bg-[#FAF6EE] p-4">
        {/* Farm System Tier Pills */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#1F4E3D]">
            Farm Tier:
          </span>
          {(["All", ...FARM_TIERS] as const).map((tier) => (
            <button
              key={tier}
              type="button"
              onClick={() => setFarmTier(tier)}
              className={`min-h-[44px] rounded-md px-3 py-1.5 font-display text-xs font-bold uppercase tracking-wider transition ${
                farmTier === tier
                  ? "bg-[#1F4E3D] text-[#FAF6EE]"
                  : "border border-[#C9BCA3] bg-[#FFFFFF] text-[#1C2421] hover:border-[#1F4E3D]"
              }`}
            >
              {tier}
            </button>
          ))}
        </div>

        {/* Funding Status Quick Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#1F4E3D]">
            Funding:
          </span>
          {(["All", ...FUNDING_STATUSES] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setFundingStatus(status)}
              className={`min-h-[44px] rounded-md px-3 py-1.5 font-display text-xs font-bold uppercase tracking-wider transition ${
                fundingStatus === status
                  ? "bg-[#C63D2F] text-[#FFFFFF]"
                  : "border border-[#C9BCA3] bg-[#FFFFFF] text-[#1C2421] hover:border-[#1F4E3D]"
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        {/* Division, Conference & Search Row */}
        <div className="grid gap-3 md:grid-cols-3">
          <label className="block">
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#4E5B55]">
              Division
            </span>
            <select
              aria-label="Filter by League Division"
              value={division}
              onChange={(e) =>
                setDivision(e.target.value as "All" | LeagueDivision)
              }
              className="mt-1 min-h-[44px] w-full rounded-md border border-[#C9BCA3] bg-[#FFFFFF] px-3 py-2 text-sm text-[#1C2421] focus:border-[#1F4E3D] focus:outline-none"
            >
              <option value="All">All 6 Divisions</option>
              {LEAGUE_DIVISIONS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#4E5B55]">
              Regional Conference
            </span>
            <select
              aria-label="Filter by Regional Conference"
              value={conference}
              onChange={(e) =>
                setConference(e.target.value as "All" | RegionalConference)
              }
              className="mt-1 min-h-[44px] w-full rounded-md border border-[#C9BCA3] bg-[#FFFFFF] px-3 py-2 text-sm text-[#1C2421] focus:border-[#1F4E3D] focus:outline-none"
            >
              <option value="All">All 5 Conferences</option>
              {REGIONAL_CONFERENCES.map((c) => (
                <option key={c} value={c}>
                  {c} Conference
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#4E5B55]">
              Search Cards or Stack
            </span>
            <div className="relative mt-1 flex min-h-[44px] items-center">
              <Search className="pointer-events-none absolute left-3 h-4 w-4 text-[#6C7872]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search McKinney, Swift, Next.js..."
                className="min-h-[44px] w-full rounded-md border border-[#C9BCA3] bg-[#FFFFFF] py-2 pl-9 pr-3 text-sm text-[#1C2421] placeholder:text-[#6C7872] focus:border-[#1F4E3D] focus:outline-none"
              />
            </div>
          </label>
        </div>

        {hasActiveFilters && (
          <div className="flex items-center justify-between pt-1 text-xs">
            <span className="font-mono text-[#4E5B55]">
              Showing {rows.length} of {cards.length} verified cards
            </span>
            <button
              type="button"
              onClick={() => {
                setFarmTier("All");
                setDivision("All");
                setConference("All");
                setFundingStatus("All");
                setQuery("");
              }}
              className="min-h-[44px] rounded px-3 py-1 font-mono text-xs font-bold uppercase text-[#C63D2F] hover:bg-[#FFFFFF]"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </div>

      {/* Responsive Sortable Box Score Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[880px] border-collapse text-left">
          <thead>
            <tr className="border-b-2 border-[#1F4E3D] bg-[#F2EBDC] font-mono text-xs uppercase tracking-wider text-[#1F4E3D]">
              <th className="px-4 py-3">Rank / Card</th>
              <th className="px-4 py-3">Farm / Division / Conf</th>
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
              const farm = getFarmTierVisual(card.farmTier);
              return (
                <tr key={card.slug} className="transition hover:bg-[#FAF6EE]">
                  <td className="px-4 py-3.5">
                    <div className="flex min-h-[44px] items-center gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#C9A24B] bg-[#FAF6EE] font-mono text-xs font-bold text-[#1F4E3D]">
                        {index + 1}
                      </span>
                      <div>
                        <Link
                          href={`/cards/${card.slug}`}
                          className="font-serif text-base font-bold text-[#1C2421] hover:text-[#C63D2F]"
                        >
                          {card.name}
                        </Link>
                        <p className="font-mono text-[11px] text-[#6C7872]">
                          Card #{card.cardNumber} &middot;{" "}
                          <Link
                            href={`/players/${card.builderSlug}`}
                            className="font-semibold text-[#1F4E3D] underline decoration-[#C9A24B] underline-offset-2 hover:text-[#C63D2F]"
                          >
                            {card.builder}
                          </Link>
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={`rounded px-2 py-0.5 font-mono text-[10px] font-bold uppercase ${farm.badgeClass}`}
                      >
                        {card.farmTier}
                      </span>
                      <span className="rounded border border-[#C9A24B] bg-[#FAF6EE] px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-[#1F4E3D]">
                        {card.fundingStatus}
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-[#1C2421]">
                        {card.division}
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-[11px] text-[#4E5B55]">
                      {card.conference} Conference &middot; {card.hometown}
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
                  No verified Series 1 cards matched those Division, Conference,
                  or Farm Tier filters yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
