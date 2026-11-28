import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Award, MapPin, ShieldCheck } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { SERIES_1_CARDS } from "@/lib/cards";
import { buildPageGraph } from "@/lib/schema";
import { computePlayerCareers, getFarmTierVisual } from "@/lib/scoring";
import { canonicalUrl, SEASON_LABEL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Player Career Cards — Verified Builder Roster",
  description:
    "Explore Buntless Player Career Cards rolling up Shipped GP, Career Avg Score, Career Build WAR, Peak Farm Tier, and auto-earned Archetype badges.",
  alternates: {
    canonical: canonicalUrl("/players"),
  },
};

export default function PlayersDirectoryPage() {
  const players = computePlayerCareers(SERIES_1_CARDS);

  return (
    <div className="space-y-10">
      <JsonLd
        data={buildPageGraph({
          pathname: "/players",
          title: "Player Career Cards — Buntless Verified Builder Roster",
          description:
            "Career Box Scores rolled up automatically across every verified card shipped by each builder on Buntless.",
          extraNodes: [
            {
              "@type": "ItemList",
              name: "Buntless Verified Player Career Cards",
              numberOfItems: players.length,
              itemListElement: players.map((p, idx) => ({
                "@type": "ListItem",
                position: idx + 1,
                name: p.name,
                url: canonicalUrl(`/players/${p.slug}`),
              })),
            },
          ],
        })}
      />

      {/* Directory Hero */}
      <section className="rounded-3xl border-2 border-[#1F4E3D] bg-[#FFFFFF] p-7 shadow-sm sm:p-10">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#C63D2F]">
          {SEASON_LABEL} &middot; Automated Career Rollups
        </p>
        <h1 className="mt-2 font-serif text-4xl font-black text-[#1C2421] sm:text-5xl">
          Player Career Cards
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#4E5B55]">
          Every builder&apos;s Career Player Card rolls up automatically from
          their verified product cards — Shipped GP, Career Avg Score, Career
          Build WAR, Peak Farm Tier, Derby Record, Durability, and deterministic
          Player Archetype badges with zero manual overrides.
        </p>

        {/* Auto-Computed Archetype Legend */}
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              badge: "Two-Way Player",
              rule: "Career Ship & Reach/Stage avg 85+",
            },
            {
              badge: "Heavy Hitter",
              rule: "Verified card Market Fit 88+",
            },
            {
              badge: "Gold Glove",
              rule: "Verified card Ship score 94+",
            },
            {
              badge: "Speedster",
              rule: "Career Efficiency avg 95+",
            },
          ].map((item) => (
            <div
              key={item.badge}
              className="rounded-xl border border-[#DED4C0] bg-[#FAF6EE] p-3.5"
            >
              <p className="font-display text-sm font-bold uppercase tracking-wider text-[#1F4E3D]">
                {item.badge}
              </p>
              <p className="mt-1 font-mono text-[11px] text-[#4E5B55]">
                {item.rule}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Player Career Cards Grid */}
      <section aria-label="Active Player Career Cards" className="grid gap-6">
        {players.map((player) => {
          const peakVisual = getFarmTierVisual(player.peakFarmTier);
          return (
            <article
              key={player.slug}
              className={`rounded-3xl p-2.5 ${peakVisual.outerBorderClass}`}
            >
              <div className="rounded-2xl border border-[#C9A24B]/80 bg-[#FAF6EE] p-6 sm:p-8">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded px-2.5 py-0.5 font-mono text-[11px] font-extrabold uppercase tracking-wider ${peakVisual.badgeClass}`}
                      >
                        Peak: {player.peakFarmTier}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded border border-[#DED4C0] bg-[#FFFFFF] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#1F4E3D]">
                        <MapPin className="h-3 w-3 text-[#C63D2F]" />
                        {player.conference} Conference &middot; {player.hometown}
                      </span>
                    </div>

                    <h2 className="font-serif text-3xl font-black text-[#1C2421]">
                      <Link
                        href={`/players/${player.slug}`}
                        className="hover:text-[#C63D2F]"
                      >
                        {player.name}
                      </Link>
                    </h2>
                    <p className="font-mono text-xs text-[#4E5B55]">
                      {player.handle} &middot; Franchise:{" "}
                      <strong className="text-[#1F4E3D]">{player.studio}</strong>
                    </p>

                    {/* Auto-Computed Archetype Badges */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      {player.archetypeBadges.map((ab) => (
                        <span
                          key={ab.badge}
                          title={ab.criteria}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A24B] bg-[#FFFFFF] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#1F4E3D]"
                        >
                          <Award className="h-3.5 w-3.5 text-[#9B7727]" />
                          {ab.badge}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Link
                    href={`/players/${player.slug}`}
                    className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#1F4E3D] px-5 py-3 font-display text-sm font-bold uppercase tracking-wider text-[#FAF6EE] transition hover:bg-[#163A2D]"
                  >
                    <span>Open Career Card</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>

                {/* Career Stat Line Strip */}
                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                  {[
                    { label: "Shipped GP", value: String(player.shippedGp) },
                    {
                      label: "Career Avg",
                      value: player.careerAvgScore.toFixed(1),
                    },
                    {
                      label: "Build WAR",
                      value: player.careerBuildWar.toFixed(1),
                    },
                    { label: "Peak Tier", value: player.peakFarmTier },
                    { label: "Derby Record", value: player.derbyRecord },
                    { label: "Durability", value: player.durabilityLabel },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-xl border border-[#DED4C0] bg-[#FFFFFF] p-3.5"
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
              </div>
            </article>
          );
        })}
      </section>

      {/* Builder Invite Banner */}
      <section className="rounded-2xl border border-[#C9A24B] bg-[#F2EBDC] p-6 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-1 h-6 w-6 shrink-0 text-[#1F4E3D]" />
            <div>
              <h2 className="font-serif text-xl font-black text-[#1C2421]">
                Mint Your Career Player Card
              </h2>
              <p className="mt-1 text-sm text-[#4E5B55]">
                Submit your first verified build on /submit and Buntless
                automatically opens your Career Player Card with live WAR and
                Archetype tracking.
              </p>
            </div>
          </div>
          <Link
            href="/submit"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-md bg-[#C63D2F] px-5 py-2.5 font-display text-xs font-bold uppercase tracking-wider text-[#FFFFFF] hover:bg-[#A53024]"
          >
            Submit Your First Build
          </Link>
        </div>
      </section>
    </div>
  );
}
