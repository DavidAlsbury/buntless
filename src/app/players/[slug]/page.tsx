import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Award, MapPin, Wrench } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { TradingCard3D } from "@/components/TradingCard3D";
import { SERIES_1_CARDS } from "@/lib/cards";
import { buildPageGraph } from "@/lib/schema";
import {
  computePlayerCareers,
  getFarmTierVisual,
  getPlayerCareerBySlug,
  slugifyTool,
} from "@/lib/scoring";
import { canonicalUrl } from "@/lib/site";

export function generateStaticParams() {
  return computePlayerCareers(SERIES_1_CARDS).map((player) => ({
    slug: player.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const player = getPlayerCareerBySlug(SERIES_1_CARDS, slug);
  if (!player) {
    return { title: "Player Not Found" };
  }
  return {
    title: `${player.name} — Player Career Card (${player.shippedGp} GP)`,
    description: `${player.name} Career Card: ${player.shippedGp} Shipped GP, ${player.careerAvgScore.toFixed(1)} Career Avg, ${player.careerBuildWar.toFixed(1)} Build WAR, Peak ${player.peakFarmTier}.`,
    alternates: {
      canonical: canonicalUrl(`/players/${player.slug}`),
    },
  };
}

export default async function PlayerCareerDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const player = getPlayerCareerBySlug(SERIES_1_CARDS, slug);
  if (!player) {
    notFound();
  }

  const peakVisual = getFarmTierVisual(player.peakFarmTier);

  return (
    <div className="space-y-10">
      <JsonLd
        data={buildPageGraph({
          pathname: `/players/${player.slug}`,
          title: `${player.name} — Buntless Player Career Card`,
          description: `${player.name} (${player.studio}, ${player.conference} Conference — ${player.hometown}) Career Box Score across ${player.shippedGp} verified builds.`,
          extraNodes: [
            {
              "@type": "Person",
              name: player.name,
              alternateName: player.handle,
              affiliation: {
                "@type": "Organization",
                name: player.studio,
              },
              url: canonicalUrl(`/players/${player.slug}`),
            },
          ],
        })}
      />

      {/* Breadcrumb Back */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/players"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#C9BCA3] bg-[#FFFFFF] px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-[#1F4E3D] hover:border-[#1F4E3D]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>All Player Career Cards</span>
        </Link>

        <Link
          href="/owners-box"
          className="inline-flex min-h-[44px] items-center rounded-md border border-[#C9A24B] bg-[#FAF6EE] px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-[#1F4E3D] hover:bg-[#1F4E3D] hover:text-[#FAF6EE]"
        >
          Franchise: {player.studio} &rarr;
        </Link>
      </div>

      {/* Vintage Career Player Card Header */}
      <section className={`rounded-3xl p-3 ${peakVisual.outerBorderClass}`}>
        <div className="rounded-2xl border border-[#C9A24B] bg-[#FAF6EE] p-6 sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`rounded px-3 py-1 font-mono text-xs font-extrabold uppercase tracking-wider ${peakVisual.badgeClass}`}
                >
                  Peak Farm Tier: {player.peakFarmTier}
                </span>
                <span className="inline-flex items-center gap-1 rounded border border-[#DED4C0] bg-[#FFFFFF] px-3 py-1 font-mono text-xs font-semibold text-[#1F4E3D]">
                  <MapPin className="h-3.5 w-3.5 text-[#C63D2F]" />
                  {player.conference} Conference &middot; {player.hometown}
                </span>
              </div>

              <h1 className="mt-3 font-serif text-4xl font-black text-[#1C2421] sm:text-5xl">
                {player.name}
              </h1>
              <p className="mt-1 font-mono text-sm text-[#4E5B55]">
                {player.handle} &middot; Studio Franchise:{" "}
                <strong className="text-[#1F4E3D]">{player.studio}</strong>{" "}
                &middot; Combined Career Burn: $
                {player.totalBurnUsd.toFixed(2)}
              </p>
            </div>

            {/* Career Build WAR Seal */}
            <div className="gold-foil-seal flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-full border-2 border-[#FAF6EE] text-[#1C2421]">
              <span className="font-mono text-[10px] font-extrabold uppercase tracking-wider">
                BUILD WAR
              </span>
              <span className="font-display text-3xl font-black leading-none tabular-nums">
                {player.careerBuildWar.toFixed(1)}
              </span>
            </div>
          </div>

          {/* Official Career Stat Line */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {[
              { label: "Shipped GP", value: String(player.shippedGp) },
              {
                label: "Career Avg Score",
                value: player.careerAvgScore.toFixed(1),
              },
              {
                label: "Career Build WAR",
                value: player.careerBuildWar.toFixed(1),
              },
              { label: "Peak Farm Tier", value: player.peakFarmTier },
              { label: "Derby Record", value: player.derbyRecord },
              { label: "Durability", value: player.durabilityLabel },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-[#DED4C0] bg-[#FFFFFF] p-4"
              >
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#6C7872]">
                  {stat.label}
                </p>
                <p className="mt-1 font-mono text-base font-extrabold text-[#1F4E3D] tabular-nums">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>

          {/* Auto-Computed Player Archetype Badges */}
          <div className="mt-6 border-t border-[#DED4C0] pt-5">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#C63D2F]">
              Auto-Computed Player Archetype Badges (Zero Manual Overrides)
            </p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {player.archetypeBadges.map((item) => (
                <div
                  key={item.badge}
                  className="rounded-xl border-2 border-[#C9A24B] bg-[#FFFFFF] p-3.5"
                >
                  <div className="flex items-center gap-2">
                    <Award className="h-4 w-4 shrink-0 text-[#9B7727]" />
                    <span className="font-display text-sm font-bold uppercase tracking-wider text-[#1F4E3D]">
                      {item.badge}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-[11px] text-[#4E5B55]">
                    {item.criteria}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Career 5-Tool Averages & Go-To Locker Bag */}
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#DED4C0] bg-[#FFFFFF] p-6">
          <h2 className="font-serif text-xl font-black text-[#1C2421]">
            Career 5-Tool Averages
          </h2>
          <div className="mt-4 space-y-3">
            {[
              { label: "Ship", score: player.avgGrades.ship },
              { label: "Market Fit", score: player.avgGrades.marketFit },
              { label: "Reach", score: player.avgGrades.reach },
              { label: "Stage", score: player.avgGrades.stage },
              { label: "Efficiency", score: player.avgGrades.efficiency },
            ].map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-[100px_1fr_40px] items-center gap-3 font-mono text-xs"
              >
                <span className="font-bold uppercase text-[#1F4E3D]">
                  {row.label}
                </span>
                <div className="h-2.5 overflow-hidden rounded-full bg-[#F2EBDC]">
                  <div
                    className="h-full rounded-full bg-[#1F4E3D]"
                    style={{ width: `${row.score}%` }}
                  />
                </div>
                <span className="text-right font-extrabold text-[#1C2421] tabular-nums">
                  {row.score}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-[#DED4C0] bg-[#FFFFFF] p-6">
          <div className="flex items-center gap-2">
            <Wrench className="h-5 w-5 text-[#1F4E3D]" />
            <h2 className="font-serif text-xl font-black text-[#1C2421]">
              Signature Locker Bag Tools
            </h2>
          </div>
          <p className="mt-1 text-sm text-[#4E5B55]">
            Most frequently shipped stack tools across {player.name}&apos;s{" "}
            {player.shippedGp} verified cards.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {player.topTools.map((tool) => (
              <Link
                key={tool}
                href={`/gear?tool=${slugifyTool(tool)}`}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border-2 border-[#1F4E3D]/30 bg-[#FAF6EE] px-4 py-2 font-mono text-xs font-bold text-[#1F4E3D] transition hover:border-[#1F4E3D] hover:bg-[#1F4E3D] hover:text-[#FAF6EE]"
              >
                <span>{tool}</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Shipped Card Portfolio */}
      <section aria-labelledby="shipped-portfolio-heading" className="space-y-5">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#C63D2F]">
            Verified Career Log &middot; Click Any Card to Flip
          </p>
          <h2
            id="shipped-portfolio-heading"
            className="mt-1 font-serif text-3xl font-black text-[#1C2421]"
          >
            {player.name}&apos;s Shipped Cards ({player.shippedGp})
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {player.cards.map((card) => (
            <TradingCard3D key={card.slug} card={card} />
          ))}
        </div>
      </section>
    </div>
  );
}
