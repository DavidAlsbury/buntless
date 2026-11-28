"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Filter, Search, ShieldAlert } from "lucide-react";
import { filterFrontOfficeCards, getGradeTier } from "@/lib/scoring";
import type { FrontOfficeFilters, TradingCard } from "@/lib/types";

interface FrontOfficeClientProps {
  cards: TradingCard[];
}

const TOGGLE_META: Array<{
  key: Exclude<keyof FrontOfficeFilters, "query">;
  label: string;
  hint: string;
}> = [
  {
    key: "twoWayBuilders",
    label: "Two-Way Builders",
    hint: "Ships product + GTM/SEO",
  },
  {
    key: "soloFounders",
    label: "Solo Founders",
    hint: "Team size = 1",
  },
  {
    key: "under500Burn",
    label: "Under $500 Burn",
    hint: "Moneyball efficiency",
  },
  {
    key: "ninetyPlusOverall",
    label: "90+ Overall",
    hint: "Gold Foil tier",
  },
  {
    key: "openToSeedOrAcquisition",
    label: "Open to Seed or Acquisition",
    hint: "Active deal availability",
  },
];

export function FrontOfficeClient({ cards }: FrontOfficeClientProps) {
  const [filters, setFilters] = useState<FrontOfficeFilters>({
    twoWayBuilders: false,
    soloFounders: false,
    under500Burn: false,
    ninetyPlusOverall: false,
    openToSeedOrAcquisition: false,
    query: "",
  });

  const toggle = (key: Exclude<keyof FrontOfficeFilters, "query">) => {
    setFilters((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const resetFilters = () => {
    setFilters({
      twoWayBuilders: false,
      soloFounders: false,
      under500Burn: false,
      ninetyPlusOverall: false,
      openToSeedOrAcquisition: false,
      query: "",
    });
  };

  const matches = useMemo(
    () => filterFrontOfficeCards(cards, filters),
    [cards, filters]
  );

  const activeCount = TOGGLE_META.filter((t) => filters[t.key]).length;

  return (
    <div className="space-y-6">
      {/* Moneyball Scout Filter Panel */}
      <div className="rounded-2xl border-2 border-[#1F4E3D] bg-[#FFFFFF] p-5 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <Filter className="h-5 w-5 text-[#1F4E3D]" />
            <h2 className="font-serif text-lg font-black text-[#1C2421]">
              Moneyball Talent &amp; Deal Filters
            </h2>
            <span className="rounded bg-[#FAF6EE] px-2.5 py-0.5 font-mono text-xs font-bold text-[#1F4E3D] border border-[#DED4C0]">
              {matches.length} of {cards.length} matching
            </span>
          </div>

          {activeCount > 0 && (
            <button
              type="button"
              onClick={resetFilters}
              className="min-h-[44px] self-start rounded-md border border-[#C63D2F] px-3 py-1.5 font-mono text-xs font-bold uppercase text-[#C63D2F] hover:bg-[#C63D2F] hover:text-[#FFFFFF] sm:self-auto"
            >
              Clear {activeCount} Filter{activeCount > 1 ? "s" : ""}
            </button>
          )}
        </div>

        {/* Filter Toggle Pills */}
        <div className="mt-4 flex flex-wrap gap-2.5">
          {TOGGLE_META.map((item) => {
            const active = filters[item.key];
            return (
              <button
                key={item.key}
                type="button"
                aria-pressed={active}
                onClick={() => toggle(item.key)}
                className={`flex min-h-[48px] flex-col items-start justify-center rounded-lg border-2 px-4 py-2 text-left transition ${
                  active
                    ? "border-[#1F4E3D] bg-[#1F4E3D] text-[#FAF6EE]"
                    : "border-[#DED4C0] bg-[#FAF6EE] text-[#1C2421] hover:border-[#1F4E3D]"
                }`}
              >
                <span className="font-display text-xs font-bold uppercase tracking-wider">
                  {item.label}
                </span>
                <span
                  className={`font-mono text-[10px] ${
                    active ? "text-[#E2C374]" : "text-[#6C7872]"
                  }`}
                >
                  {item.hint}
                </span>
              </button>
            );
          })}
        </div>

        <label className="relative mt-4 flex min-h-[44px] items-center">
          <span className="sr-only">Search Front Office roster</span>
          <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#6C7872]" />
          <input
            type="search"
            value={filters.query}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, query: e.target.value }))
            }
            placeholder="Search by builder, category, Swift, Supabase, Next.js..."
            className="min-h-[44px] w-full rounded-md border border-[#C9BCA3] bg-[#FAF6EE] py-2 pl-10 pr-4 text-sm text-[#1C2421] focus:border-[#1F4E3D] focus:bg-[#FFFFFF] focus:outline-none"
          />
        </label>
      </div>

      {/* Scouting Dossiers */}
      <div className="grid gap-5 lg:grid-cols-2">
        {matches.map((card) => {
          const tier = getGradeTier(card.grades.overall);
          return (
            <article
              key={card.slug}
              className="flex flex-col justify-between rounded-2xl border-2 border-[#DED4C0] bg-[#FFFFFF] p-6 shadow-xs transition hover:border-[#1F4E3D]"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded bg-[#1F4E3D] px-2 py-0.5 font-mono text-[11px] font-bold text-[#FAF6EE]">
                        #{card.cardNumber}
                      </span>
                      <span className="rounded border border-[#C9A24B] bg-[#FAF6EE] px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-[#9B7727]">
                        {card.frontOffice.availabilityLabel}
                      </span>
                    </div>
                    <h3 className="mt-2 font-serif text-2xl font-black text-[#1C2421]">
                      {card.name}
                    </h3>
                    <p className="text-sm text-[#4E5B55]">
                      {card.builder} &middot; {card.archetype} &middot;{" "}
                      {card.category}
                    </p>
                  </div>

                  <div
                    className={`flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-full border-2 border-[#FAF6EE] ${
                      tier.isGoldFoil
                        ? "gold-foil-seal text-[#1C2421]"
                        : "bg-[#F2EBDC] border-[#C9A24B] text-[#1F4E3D]"
                    }`}
                  >
                    <span className="font-mono text-[9px] font-bold uppercase">
                      OVR
                    </span>
                    <span className="font-display text-2xl font-black leading-none">
                      {card.grades.overall}
                    </span>
                  </div>
                </div>

                {/* Capital Efficiency Box */}
                <div className="mt-4 grid grid-cols-4 divide-x divide-[#DED4C0] rounded-lg border border-[#DED4C0] bg-[#FAF6EE] py-2.5 text-center font-mono text-xs">
                  <div>
                    <p className="text-[10px] text-[#6C7872]">BURN</p>
                    <p className="font-bold text-[#C63D2F]">
                      {card.telemetry.burnDisplay}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] text-[#6C7872]">TEAM</p>
                    <p className="font-bold text-[#1C2421]">
                      {card.telemetry.teamSize}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] text-[#6C7872]">SHIP</p>
                    <p className="font-bold text-[#1F4E3D]">{card.grades.ship}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-[#6C7872]">EFF</p>
                    <p className="font-bold text-[#1F4E3D]">
                      {card.grades.efficiency}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#4E5B55]">
                  {card.frontOffice.capitalEfficiencyNote}
                </p>

                {/* Honest Bear Case */}
                <div className="mt-3 rounded-lg border border-[#C63D2F]/35 bg-[#FAF6EE] p-3">
                  <p className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#C63D2F]">
                    <ShieldAlert className="h-3.5 w-3.5" />
                    Honest Watch Item (Bear Case)
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#1C2421]">
                    {card.bearCase}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#DED4C0] pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {card.lockerBag.slice(0, 4).map((tool) => (
                    <span
                      key={tool}
                      className="rounded border border-[#DED4C0] bg-[#FAF6EE] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#1C2421]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/cards/${card.slug}`}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md bg-[#1F4E3D] px-4 py-2 font-display text-xs font-bold uppercase tracking-wider text-[#FAF6EE] transition hover:bg-[#163A2D]"
                >
                  <span>Inspect Dossier</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          );
        })}

        {matches.length === 0 && (
          <div className="rounded-2xl border border-[#DED4C0] bg-[#FFFFFF] p-8 text-center lg:col-span-2">
            <p className="font-serif text-lg font-bold text-[#1C2421]">
              No Series 1 builds match that exact filter combination.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-3 inline-flex min-h-[44px] items-center rounded-md bg-[#1F4E3D] px-4 py-2 font-display text-xs font-bold uppercase tracking-wider text-[#FAF6EE]"
            >
              Reset Scout Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
