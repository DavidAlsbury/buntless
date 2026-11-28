"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin, RotateCw, ShieldAlert } from "lucide-react";
import { getFarmTierVisual, getGradeTier } from "@/lib/scoring";
import type { TradingCard } from "@/lib/types";

interface TradingCard3DProps {
  card: TradingCard;
  showDossierLink?: boolean;
  defaultFlipped?: boolean;
}

const TOOL_ROWS: Array<{
  key: keyof TradingCard["grades"];
  label: string;
}> = [
  { key: "ship", label: "SHIP" },
  { key: "marketFit", label: "FIT" },
  { key: "reach", label: "REACH" },
  { key: "stage", label: "STAGE" },
  { key: "efficiency", label: "EFF" },
];

export function TradingCard3D({
  card,
  showDossierLink = true,
  defaultFlipped = false,
}: TradingCard3DProps) {
  const [flipped, setFlipped] = useState(defaultFlipped);
  const tier = getGradeTier(card.grades.overall);
  const farm = getFarmTierVisual(card.farmTier);

  const toggleFlip = () => setFlipped((prev) => !prev);

  return (
    <div className="card-scene h-[520px] w-full select-none">
      <div
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-label={`${card.name} trading card #${card.cardNumber}, ${card.farmTier}. Press Enter or click to flip between collector front and verified stat-line back.`}
        onClick={toggleFlip}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggleFlip();
          }
        }}
        className={`card-inner cursor-pointer rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C63D2F] ${
          flipped ? "is-flipped" : ""
        }`}
      >
        {/* ================= COLLECTOR FRONT ================= */}
        <article
          className={`card-face flex flex-col justify-between overflow-hidden rounded-2xl p-2.5 ${farm.outerBorderClass}`}
        >
          {/* Vintage Cream Cardstock Inner Frame */}
          <div className="flex h-full flex-col justify-between rounded-xl border border-[#C9A24B]/80 bg-[#FAF6EE] p-4">
            {/* Top Ribbon: Card # + Farm Tier Badge + Gold Foil Seal */}
            <div className="flex items-start justify-between gap-2">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="inline-flex items-center rounded bg-[#1F4E3D] px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#FAF6EE]">
                    #{card.cardNumber}
                  </span>
                  <span
                    className={`inline-flex items-center rounded px-2 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wider ${farm.badgeClass}`}
                  >
                    {card.farmTier}
                  </span>
                </div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#C63D2F]">
                  {card.division}
                </p>
              </div>

              {/* Brushed Gold Foil Overall Seal */}
              <div
                className={`flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-full border-2 border-[#FAF6EE] text-[#1C2421] ${
                  tier.isGoldFoil
                    ? "gold-foil-seal"
                    : "border-[#C9A24B] bg-[#F2EBDC] shadow-xs"
                }`}
              >
                <span className="font-mono text-[9px] font-extrabold uppercase tracking-[0.14em]">
                  OVR
                </span>
                <span className="font-display text-2xl font-black leading-none tabular-nums">
                  {card.grades.overall}
                </span>
              </div>
            </div>

            {/* Center Vintage Diamond Emblem Field */}
            <div className="relative my-2.5 flex flex-1 flex-col items-center justify-center rounded-lg border border-[#DED4C0] bg-[#FFFFFF] px-4 py-3.5 text-center">
              <span className="absolute left-2 top-2 h-1.5 w-1.5 rounded-full bg-[#C9A24B]" />
              <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#C9A24B]" />
              <span className="absolute bottom-2 left-2 h-1.5 w-1.5 rounded-full bg-[#C9A24B]" />
              <span className="absolute bottom-2 right-2 h-1.5 w-1.5 rounded-full bg-[#C9A24B]" />

              <div className="mb-2.5 flex h-14 w-14 items-center justify-center rounded-xl border-2 border-[#1F4E3D] bg-[#FAF6EE] shadow-inner">
                <span className="font-display text-xl font-black tracking-tight text-[#1F4E3D]">
                  {card.cardMonogram}
                </span>
              </div>

              <h3 className="font-serif text-xl font-black leading-tight text-[#1C2421]">
                {card.name}
              </h3>
              <p className="mt-1 line-clamp-2 text-xs leading-snug text-[#4E5B55]">
                {card.subtitle}
              </p>

              {/* Conference + Hometown Tag */}
              <div className="mt-2.5 flex flex-wrap items-center justify-center gap-1.5">
                <span className="inline-flex items-center rounded-full border border-[#1F4E3D]/30 bg-[#FAF6EE] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#1F4E3D]">
                  {card.archetype}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-[#DED4C0] bg-[#FAF6EE] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#4E5B55]">
                  <MapPin className="h-3 w-3 text-[#C63D2F]" />
                  {card.conference} &middot; {card.hometown}
                </span>
              </div>
            </div>

            {/* Bottom Builder & Mini Box Score Strip */}
            <div className="space-y-2.5">
              <div className="grid grid-cols-3 divide-x divide-[#DED4C0] rounded-lg border border-[#DED4C0] bg-[#FFFFFF] py-2 text-center">
                <div>
                  <p className="font-mono text-[10px] uppercase text-[#6C7872]">
                    {card.telemetry.seoScore !== null ? "SEO / GEO" : "TESTS"}
                  </p>
                  <p className="font-mono text-xs font-bold text-[#1F4E3D] tabular-nums">
                    {card.telemetry.seoScore !== null
                      ? `${card.telemetry.seoScore}/${card.telemetry.geoScore}`
                      : card.telemetry.testsSummary.replace(" passing", "")}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase text-[#6C7872]">
                    TIER
                  </p>
                  <p className="font-mono text-xs font-bold text-[#1C2421]">
                    {farm.finishLabel}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase text-[#6C7872]">
                    BURN
                  </p>
                  <p className="font-mono text-xs font-bold text-[#C63D2F] tabular-nums">
                    {card.telemetry.burnDisplay}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="truncate font-semibold text-[#1C2421]">
                  {showDossierLink ? (
                    <Link
                      href={`/players/${card.builderSlug}`}
                      onClick={(e) => e.stopPropagation()}
                      className="underline decoration-[#C9A24B] underline-offset-2 hover:text-[#C63D2F]"
                    >
                      {card.builder}
                    </Link>
                  ) : (
                    card.builder
                  )}
                  <span className="font-normal text-[#6C7872]">
                    {" "}
                    &middot; {card.studio}
                  </span>
                </span>
                <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] font-bold uppercase text-[#1F4E3D]">
                  <RotateCw className="h-3.5 w-3.5" />
                  Flip
                </span>
              </div>
            </div>
          </div>
        </article>

        {/* ================= VINTAGE STAT-LINE BACK ================= */}
        <article
          className={`card-face card-face-back flex flex-col justify-between overflow-hidden rounded-2xl p-2.5 ${farm.outerBorderClass}`}
        >
          <div className="flex h-full flex-col justify-between rounded-xl border border-[#1F4E3D]/40 bg-[#FAF6EE] p-4">
            {/* Stat Back Header */}
            <div className="flex items-center justify-between border-b-2 border-[#1F4E3D] pb-2">
              <div className="min-w-0">
                <p className="truncate font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#C63D2F]">
                  #{card.cardNumber} &middot; {card.farmTier} &middot;{" "}
                  {card.conference}
                </p>
                <h3 className="truncate font-serif text-base font-black text-[#1C2421]">
                  {card.name}
                </h3>
              </div>
              <span className="shrink-0 rounded bg-[#1F4E3D] px-2 py-1 font-mono text-xs font-bold text-[#E2C374] tabular-nums">
                {card.grades.overall} OVR
              </span>
            </div>

            {/* 0-100 5-Tool Stat Bars */}
            <div className="my-2 space-y-1.5">
              {TOOL_ROWS.map((row) => {
                const score = card.grades[row.key];
                return (
                  <div
                    key={row.key}
                    className="grid grid-cols-[48px_1fr_30px] items-center gap-2 font-mono text-[11px]"
                  >
                    <span className="font-bold text-[#1F4E3D]">{row.label}</span>
                    <div className="h-2 overflow-hidden rounded-full bg-[#DED4C0]">
                      <div
                        className="h-full rounded-full bg-[#1F4E3D]"
                        style={{ width: `${score}%` }}
                      />
                    </div>
                    <span className="text-right font-bold text-[#1C2421] tabular-nums">
                      {score}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Locker Bag Strip */}
            <div>
              <p className="mb-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#4E5B55]">
                The Locker Bag &middot; {card.fundingStatus} ({card.outsideCapitalRaised})
              </p>
              <div className="flex flex-wrap gap-1">
                {card.lockerBag.map((tool) => (
                  <span
                    key={tool}
                    className="rounded border border-[#C9BCA3] bg-[#FFFFFF] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#1C2421]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* AI Evaluator Report + Honest Bear Case */}
            <div className="my-2 rounded-lg border border-[#C63D2F]/35 bg-[#FFFFFF] p-2.5">
              <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#C63D2F]">
                <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
                <span>AI Evaluator &middot; Honest Bear Case</span>
              </div>
              <p className="mt-1 line-clamp-3 text-[11px] leading-snug text-[#4E5B55]">
                {card.bearCase}
              </p>
            </div>

            {/* Footer Controls */}
            <div className="flex items-center justify-between gap-2 pt-1">
              <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase text-[#1F4E3D]">
                <RotateCw className="h-3 w-3" />
                Flip Front
              </span>
              {showDossierLink && (
                <Link
                  href={`/cards/${card.slug}`}
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex min-h-[44px] items-center gap-1 rounded-md bg-[#1F4E3D] px-3 py-2 font-display text-xs font-bold uppercase tracking-wider text-[#FAF6EE] transition hover:bg-[#163A2D]"
                >
                  <span>Full Dossier</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
