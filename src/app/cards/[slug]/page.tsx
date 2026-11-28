import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  MapPin,
  ShieldAlert,
  Sparkles,
  Wrench,
} from "lucide-react";
import { BeebopaloolaFixCallout } from "@/components/BeebopaloolaFixCallout";
import { BleachersSection } from "@/components/BleachersSection";
import { JsonLd } from "@/components/JsonLd";
import { ShareCardButton } from "@/components/ShareCardButton";
import { TradingCard3D } from "@/components/TradingCard3D";
import { getCardBySlug, SERIES_1_CARDS } from "@/lib/cards";
import { buildCardGraph } from "@/lib/schema";
import { getFarmTierVisual, getGradeTier, slugifyTool } from "@/lib/scoring";
import { canonicalUrl } from "@/lib/site";

export function generateStaticParams() {
  return SERIES_1_CARDS.map((card) => ({ slug: card.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const card = getCardBySlug(slug);
  if (!card) {
    return { title: "Card Not Found" };
  }
  return {
    title: `${card.name} (#${card.cardNumber}) — ${card.farmTier} Card Dossier`,
    description: `${card.name} (${card.farmTier}, ${card.division}, ${card.conference} Conference — ${card.hometown}): Overall ${card.grades.overall}/100, Burn ${card.telemetry.burnDisplay}.`,
    alternates: {
      canonical: canonicalUrl(`/cards/${card.slug}`),
    },
  };
}

export default async function CardDossierPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const card = getCardBySlug(slug);
  if (!card) {
    notFound();
  }

  const tier = getGradeTier(card.grades.overall);
  const farm = getFarmTierVisual(card.farmTier);
  const fiveTools = [
    {
      label: "Ship",
      score: card.grades.ship,
      note: "Live execution depth, working product proof & test coverage",
    },
    {
      label: "Market Fit",
      score: card.grades.marketFit,
      note: "Buyer pain clarity, pricing wedge & honest stage pull",
    },
    {
      label: "Reach",
      score: card.grades.reach,
      note: "30-check SEO & GEO discoverability and distribution footprint",
    },
    {
      label: "Stage",
      score: card.grades.stage,
      note: "Security headers, auth/RLS hygiene & release readiness",
    },
    {
      label: "Efficiency",
      score: card.grades.efficiency,
      note: "Output per builder-hour and verified Moneyball cash burn",
    },
  ];

  const passChecks = card.seoGeoChecks.filter((c) => c.status === "pass").length;

  return (
    <div className="space-y-10">
      <JsonLd data={buildCardGraph(card)} />

      {/* Breadcrumb Back Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#C9BCA3] bg-[#FFFFFF] px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-[#1F4E3D] hover:border-[#1F4E3D]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Outfield Scoreboard</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`rounded px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider ${farm.badgeClass}`}
          >
            {card.farmTier} &middot; {farm.finishLabel}
          </span>
          <span className="rounded border border-[#C9A24B] bg-[#FAF6EE] px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#1F4E3D]">
            {card.fundingStatus} &middot; {card.outsideCapitalRaised} Raised
          </span>
          <span className="rounded bg-[#1F4E3D] px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#E2C374]">
            Card #{card.cardNumber}
          </span>
          {card.liveUrl && (
            <a
              href={card.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border-2 border-[#1F4E3D] bg-[#FFFFFF] px-4 py-2 font-display text-xs font-bold uppercase tracking-wider text-[#1F4E3D] hover:bg-[#1F4E3D] hover:text-[#FAF6EE]"
            >
              <span>Visit Live Build</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>

      {/* Top Dossier Hero Grid: Interactive Flippable Card + Summary & 5-Tool Breakdown */}
      <section className="grid gap-8 lg:grid-cols-[360px_1fr]">
        {/* Left: Flippable 3D Card + Canvas PNG Export */}
        <div className="space-y-4">
          <TradingCard3D card={card} showDossierLink={false} />
          <ShareCardButton card={card} />
          <p className="text-center font-mono text-[11px] text-[#6C7872]">
            Click the card above to flip between Collector Front &amp; Stat-Line
            Back, or export a 1080&times;1440 PNG.
          </p>
        </div>

        {/* Right: Title, Telemetry, 5-Tool Breakdown */}
        <div className="space-y-6">
          <div className="rounded-2xl border-2 border-[#1F4E3D] bg-[#FFFFFF] p-6 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#C63D2F]">
                  {card.division} &middot; {card.platformType}
                </p>
                <h1 className="mt-1.5 font-serif text-3xl font-black text-[#1C2421] sm:text-4xl">
                  {card.name}
                </h1>
                <p className="mt-1 text-base text-[#4E5B55]">{card.subtitle}</p>
                <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-[#1F4E3D]">
                  <span>
                    Builder:{" "}
                    <Link
                      href={`/players/${card.builderSlug}`}
                      className="font-bold underline decoration-[#C9A24B] underline-offset-4 hover:text-[#C63D2F]"
                    >
                      {card.builder}
                    </Link>{" "}
                    ({card.studio})
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-[#C63D2F]" />
                    <strong>{card.conference} Conference</strong> &middot;{" "}
                    {card.hometown}
                  </span>
                </div>
                <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                  <span className="rounded border border-[#1F4E3D]/30 bg-[#FAF6EE] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#1F4E3D]">
                    Funding: {card.fundingStatus} ({card.outsideCapitalRaised} outside capital)
                  </span>
                  {card.openTo.map((item) => (
                    <span
                      key={item}
                      className="rounded border border-[#C9A24B] bg-[#FFFFFF] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#9B7727]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div
                className={`flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-full border-2 border-[#FAF6EE] ${
                  tier.isGoldFoil
                    ? "gold-foil-seal text-[#1C2421]"
                    : "border-[#C9A24B] bg-[#F2EBDC] text-[#1F4E3D]"
                }`}
              >
                <span className="font-mono text-[10px] font-bold uppercase">
                  OVERALL
                </span>
                <span className="font-display text-3xl font-black leading-none tabular-nums">
                  {card.grades.overall}
                </span>
              </div>
            </div>

            <p className="mt-4 border-t border-[#DED4C0] pt-4 text-sm leading-relaxed text-[#1C2421]">
              {card.evaluatorSummary}
            </p>
          </div>

          {/* Build Telemetry Grid */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {[
              { label: "Headcount", value: `${card.telemetry.teamSize} Builder` },
              { label: "Days", value: `${card.telemetry.daysToShip}d` },
              { label: "Hours", value: `${card.telemetry.hoursLogged}h` },
              { label: "Cash Burn", value: card.telemetry.burnDisplay },
              { label: "Tests", value: card.telemetry.testsSummary },
              {
                label: "SEO / GEO",
                value:
                  card.telemetry.seoScore !== null
                    ? `${card.telemetry.seoScore} / ${card.telemetry.geoScore}`
                    : "Native App",
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-[#DED4C0] bg-[#FFFFFF] p-3.5 text-center"
              >
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#6C7872]">
                  {stat.label}
                </p>
                <p className="mt-1 font-mono text-sm font-extrabold text-[#1F4E3D] tabular-nums">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>

          {/* Complete 0-100 5-Tool Breakdown */}
          <div className="rounded-2xl border border-[#DED4C0] bg-[#FFFFFF] p-6">
            <h2 className="font-serif text-xl font-black text-[#1C2421]">
              Complete 0–100 5-Tool Grade Breakdown
            </h2>
            <div className="mt-4 space-y-4">
              {fiveTools.map((item) => (
                <div key={item.label} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <div>
                      <span className="font-display text-base font-bold uppercase tracking-wider text-[#1F4E3D]">
                        {item.label}
                      </span>
                      <span className="ml-2 hidden text-xs text-[#6C7872] sm:inline">
                        &mdash; {item.note}
                      </span>
                    </div>
                    <span className="font-mono text-base font-extrabold text-[#1C2421] tabular-nums">
                      {item.score}/100
                    </span>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-[#F2EBDC]">
                    <div
                      className={`h-full rounded-full ${
                        item.score >= 90 ? "bg-[#1F4E3D]" : "bg-[#C9A24B]"
                      }`}
                      style={{ width: `${item.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Clickable Locker Bag Tool Badges */}
      <section className="rounded-2xl border border-[#DED4C0] bg-[#FFFFFF] p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Wrench className="h-5 w-5 text-[#1F4E3D]" />
            <h2 className="font-serif text-xl font-black text-[#1C2421]">
              The Locker Bag (Verified Stack)
            </h2>
          </div>
          <Link
            href="/gear"
            className="font-mono text-xs font-bold uppercase tracking-wider text-[#1F4E3D] underline decoration-[#C9A24B] underline-offset-4 hover:text-[#C63D2F]"
          >
            Compare All Tools in The Locker Room &rarr;
          </Link>
        </div>
        <div className="mt-4 flex flex-wrap gap-2.5">
          {card.lockerBag.map((tool) => (
            <Link
              key={tool}
              href={`/gear?tool=${slugifyTool(tool)}`}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border-2 border-[#1F4E3D]/30 bg-[#FAF6EE] px-4 py-2 font-mono text-xs font-bold text-[#1F4E3D] transition hover:border-[#1F4E3D] hover:bg-[#1F4E3D] hover:text-[#FAF6EE]"
            >
              <span>{tool}</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Honest AI Evaluator Report: Strengths vs Watch Items Bear Case */}
      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border-2 border-[#1F4E3D] bg-[#FFFFFF] p-6">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-[#1F4E3D]" />
            <h2 className="font-serif text-xl font-black text-[#1C2421]">
              Verified Strengths
            </h2>
          </div>
          <ul className="mt-4 space-y-3">
            {card.strengths.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-[#1C2421]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1F4E3D]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border-2 border-[#C63D2F] bg-[#FFFFFF] p-6">
          <div className="flex items-center gap-2">
            <ShieldAlert className="h-5 w-5 text-[#C63D2F]" />
            <h2 className="font-serif text-xl font-black text-[#1C2421]">
              Watch Items &mdash; Honest Bear Case
            </h2>
          </div>
          <p className="mt-3 rounded-lg border border-[#C63D2F]/30 bg-[#FAF6EE] p-3.5 text-sm font-medium leading-relaxed text-[#1C2421]">
            {card.bearCase}
          </p>
          <ul className="mt-4 space-y-2.5">
            {card.watchItems.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-[#4E5B55]"
              >
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#C63D2F]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* The Bleachers — Baseball Reactions & Banter */}
      <BleachersSection
        cardSlug={card.slug}
        cardName={card.name}
        initialReactions={card.bleachers.reactions}
        initialComments={card.bleachers.comments}
      />

      {/* Workflow Playbook */}
      <section className="rounded-2xl border border-[#DED4C0] bg-[#FFFFFF] p-6">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#1F4E3D]">
          How It Was Built
        </p>
        <h2 className="mt-1 font-serif text-2xl font-black text-[#1C2421]">
          Ship Playbook
        </h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {card.playbook.map((step) => (
            <div
              key={step.inning}
              className="rounded-xl border border-[#DED4C0] bg-[#FAF6EE] p-4"
            >
              <span className="inline-block rounded bg-[#1F4E3D] px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase text-[#E2C374]">
                {step.inning}
              </span>
              <h3 className="mt-2.5 font-serif text-lg font-bold text-[#1C2421]">
                {step.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4E5B55]">
                {step.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 30-Check SEO & GEO Breakdown */}
      <section className="rounded-2xl border-2 border-[#1F4E3D] bg-[#FFFFFF] p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DED4C0] pb-4">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#C63D2F]">
              Beebopaloola Technical &amp; AI Visibility Ledger
            </p>
            <h2 className="mt-1 font-serif text-2xl font-black text-[#1C2421]">
              {card.telemetry.seoScore !== null
                ? "30-Check SEO & GEO Verification Breakdown"
                : "Native macOS Verification Checklist"}
            </h2>
          </div>
          <div className="flex items-center gap-2 font-mono text-xs font-bold">
            <span className="rounded bg-[#1F4E3D] px-3 py-1.5 text-[#FAF6EE]">
              {passChecks}/{card.seoGeoChecks.length} PASSING
            </span>
            {card.telemetry.seoScore !== null && (
              <span className="rounded bg-[#C9A24B] px-3 py-1.5 text-[#1C2421]">
                SEO {card.telemetry.seoScore} &middot; GEO{" "}
                {card.telemetry.geoScore}
              </span>
            )}
          </div>
        </div>

        <BeebopaloolaFixCallout
          seoScore={card.telemetry.seoScore}
          geoScore={card.telemetry.geoScore}
          variant="dossier"
          className="mt-4"
        />

        <div className="mt-4 grid gap-2.5 md:grid-cols-2">
          {card.seoGeoChecks.map((check) => (
            <div
              key={check.id}
              className="flex items-start gap-3 rounded-lg border border-[#DED4C0] bg-[#FAF6EE] p-3.5"
            >
              {check.status === "pass" ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1F4E3D]" />
              ) : (
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#C63D2F]" />
              )}
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-bold text-[#1C2421]">
                    #{check.checkNumber} {check.title}
                  </p>
                  <span className="rounded border border-[#DED4C0] bg-[#FFFFFF] px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#1F4E3D]">
                    {check.track.toUpperCase()}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-snug text-[#4E5B55]">
                  {check.evidence}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
