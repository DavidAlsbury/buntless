import type { Metadata } from "next";
import Link from "next/link";
import {
  Calendar,
  Crown,
  ExternalLink,
  Flame,
  Lock,
  Radar,
  Trophy,
} from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { OwnersBoxApplyForm } from "@/components/OwnersBoxApplyForm";
import { SERIES_1_CARDS } from "@/lib/cards";
import { buildPageGraph } from "@/lib/schema";
import { computeFranchiseStandings, getFarmTierVisual } from "@/lib/scoring";
import {
  canonicalUrl,
  SEASON_LABEL,
  SPONSOR_BOOKING_URL,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Team Owners & The Owner's Box — Franchise Standings",
  description:
    "Live Buntless Franchise Pennant Standings, VIP Skybox perks, First-Look Bird Dog Radar, Private Draft Board, and Live Walk-Off Grants.",
  alternates: {
    canonical: canonicalUrl("/owners-box"),
  },
};

const VIP_PERKS = [
  {
    icon: Radar,
    title: "First-Look Bird Dog Radar",
    description:
      "Receive curated alerts the moment Autonomous AI Bird Dogs or top Human Bird Dogs flag a 90+ Overall sleeper build before public Demo Day.",
  },
  {
    icon: Lock,
    title: "Private Draft Board",
    description:
      "Track watchlists across Farm Tiers, Divisions, and Regional Conferences with full burn telemetry, test suites, and honest Bear Case notes.",
  },
  {
    icon: Flame,
    title: "Live Walk-Off Grants During Derbies",
    description:
      "Award instant non-dilutive Walk-Off Grants ($2.5k–$10k) or first-check term sheets live as the 48-hour Derby Pitch Clock strikes zero.",
  },
];

export default function OwnersBoxPage() {
  const standings = computeFranchiseStandings(SERIES_1_CARDS);

  return (
    <div className="space-y-12">
      <JsonLd
        data={buildPageGraph({
          pathname: "/owners-box",
          title: "Team Owners & The Owner's Box — Buntless",
          description:
            "Live Franchise Pennant Standings and VIP Owner's Box Skybox access for venture studios, seed funds, and strategic acquirers.",
        })}
      />

      {/* Hero */}
      <section className="scoreboard-plate rounded-3xl border-2 border-[#C9A24B] p-7 text-[#FAF6EE] shadow-md sm:p-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C9A24B] bg-[#163A2D] px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#E2C374]">
              <Crown className="h-3.5 w-3.5 text-[#E2C374]" />
              <span>{SEASON_LABEL} &middot; VIP Skybox</span>
            </div>
            <h1 className="mt-4 font-serif text-4xl font-black leading-tight text-[#FAF6EE] sm:text-5xl">
              Team Owners &amp; The Owner&apos;s Box
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#FAF6EE]/90 sm:text-lg">
              Venture studios, micro-funds, and strategic operators compete in
              live <strong>Franchise Pennant Standings</strong> rolled up from
              their builders&apos; verified cards — and unlock The Owner&apos;s
              Box VIP Skybox for First-Look Bird Dog Radar and Live Walk-Off
              Grants.
            </p>
          </div>

          <a
            href={SPONSOR_BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#C63D2F] px-6 py-3 font-display text-sm font-bold uppercase tracking-wider text-[#FFFFFF] shadow-sm transition hover:bg-[#A53024]"
          >
            <Calendar className="h-4 w-4" />
            <span>Reserve an Owner&apos;s Box Seat</span>
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </section>

      {/* Live Franchise Pennant Standings */}
      <section aria-labelledby="franchise-standings-heading" className="space-y-5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#C63D2F]">
              Computed Dynamically From All Verified Roster Cards
            </p>
            <h2
              id="franchise-standings-heading"
              className="mt-1 font-serif text-3xl font-black text-[#1C2421]"
            >
              Franchise Pennant Standings
            </h2>
          </div>
          <span className="font-mono text-xs text-[#4E5B55]">
            Ranked by Combined Team Build WAR
          </span>
        </div>

        <div className="overflow-hidden rounded-2xl border-2 border-[#1F4E3D] bg-[#FFFFFF] shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[740px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b-2 border-[#1F4E3D] bg-[#F2EBDC] font-mono text-xs uppercase tracking-wider text-[#1F4E3D]">
                  <th className="px-4 py-3">Rank / Franchise</th>
                  <th className="px-4 py-3">Conference</th>
                  <th className="px-4 py-3 text-right">Roster</th>
                  <th className="px-4 py-3 text-right">Avg Score</th>
                  <th className="px-4 py-3 text-right">Team Build WAR</th>
                  <th className="px-4 py-3">Peak Tier &amp; Flagship</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DED4C0]">
                {standings.map((team) => {
                  const peakVisual = getFarmTierVisual(team.peakFarmTier);
                  return (
                    <tr key={team.slug} className="hover:bg-[#FAF6EE]">
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          <span className="gold-foil-seal flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-mono text-xs font-extrabold text-[#1C2421]">
                            #{team.rank}
                          </span>
                          <div>
                            <p className="font-serif text-lg font-black text-[#1C2421]">
                              {team.name}
                            </p>
                            <p className="font-mono text-[11px] text-[#6C7872]">
                              Combined Burn: ${team.combinedBurnUsd.toFixed(2)}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4 font-mono text-xs text-[#4E5B55]">
                        {team.conference} &middot; {team.hometown}
                      </td>
                      <td className="px-4 py-4 text-right font-mono text-sm font-bold text-[#1C2421] tabular-nums">
                        {team.rosterCount} Cards
                      </td>
                      <td className="px-4 py-4 text-right font-mono text-sm font-extrabold text-[#1F4E3D] tabular-nums">
                        {team.avgScore.toFixed(1)}
                      </td>
                      <td className="px-4 py-4 text-right">
                        <span className="inline-flex rounded-md bg-[#1F4E3D] px-2.5 py-1 font-mono text-sm font-extrabold text-[#E2C374] tabular-nums">
                          {team.teamBuildWar.toFixed(1)} WAR
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`rounded px-2 py-0.5 font-mono text-[10px] font-bold uppercase ${peakVisual.badgeClass}`}
                          >
                            {team.peakFarmTier}
                          </span>
                          <Link
                            href={`/cards/${team.topCardSlug}`}
                            className="font-mono text-xs font-bold text-[#1F4E3D] underline decoration-[#C9A24B] underline-offset-2 hover:text-[#C63D2F]"
                          >
                            {team.topCardName}
                          </Link>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* VIP Skybox Perks */}
      <section aria-labelledby="vip-perks-heading" className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#1F4E3D]">
              Owner&apos;s Box VIP Skybox Perks
            </p>
            <h2
              id="vip-perks-heading"
              className="mt-1 font-serif text-3xl font-black text-[#1C2421]"
            >
              Built for High-Conviction Early Capital
            </h2>
          </div>
          <Trophy className="h-7 w-7 text-[#9B7727]" />
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {VIP_PERKS.map((perk) => {
            const Icon = perk.icon;
            return (
              <article
                key={perk.title}
                className="rounded-2xl border-2 border-[#C9A24B] bg-[#FAF6EE] p-6 shadow-xs"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1F4E3D] text-[#E2C374]">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-serif text-xl font-black text-[#1C2421]">
                  {perk.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4E5B55]">
                  {perk.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Franchise Application Form */}
      <section className="mx-auto max-w-4xl">
        <OwnersBoxApplyForm />
      </section>
    </div>
  );
}
