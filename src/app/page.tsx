import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Flame, ShieldCheck, Trophy, Users, Wrench } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { LeagueLeadersTable } from "@/components/LeagueLeadersTable";
import { TradingCard3D } from "@/components/TradingCard3D";
import { SERIES_1_CARDS } from "@/lib/cards";
import { buildHomeGraph } from "@/lib/schema";
import { canonicalUrl, DERBY_NAME, SEASON_LABEL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Buntless — Verified Startup & Builder Ranking League",
  description:
    "Flip verified 5-Tool startup trading cards, inspect live 30-check SEO & GEO Box Scores, enter Derby #1: The 48-Hour Slugfest, and scout Moneyball builders.",
  alternates: {
    canonical: canonicalUrl("/"),
  },
};

export default function HomePage() {
  const avgOverall = Math.round(
    SERIES_1_CARDS.reduce((sum, c) => sum + c.grades.overall, 0) /
      SERIES_1_CARDS.length
  );
  const totalBurn = SERIES_1_CARDS.reduce(
    (sum, c) => sum + c.telemetry.burnUsd,
    0
  );

  return (
    <div className="space-y-14">
      <JsonLd data={buildHomeGraph()} />

      {/* Outfield Hero Scoreboard Banner */}
      <section className="relative overflow-hidden rounded-3xl border-2 border-[#1F4E3D] bg-[#FFFFFF] p-6 shadow-sm sm:p-10">
        <div className="grid gap-8 lg:grid-cols-[1.35fr_0.95fr] lg:items-center">
          <div>
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#C9A24B] bg-[#FAF6EE] px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#1F4E3D]">
              <span>{SEASON_LABEL}</span>
              <span className="text-[#C63D2F]">&bull;</span>
              <span>Built by Yellow Brick Foundry</span>
            </div>

            <h1 className="mt-4 font-serif text-4xl font-black leading-[1.06] tracking-tight text-[#1C2421] sm:text-5xl lg:text-6xl">
              The Verified Outfield Scoreboard for Builders Who Ship.
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4E5B55] sm:text-lg">
              No hype launches or fabricated startups. Buntless prints flippable
              0–100 <strong>5-Tool Collector Cards</strong> backed by live
              30-check SEO &amp; GEO scans, disclosed Locker Bags, verified
              burn telemetry, and an honest AI Evaluator Bear Case on every
              card.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/submit"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[#C63D2F] px-6 py-3 font-display text-sm font-bold uppercase tracking-wider text-[#FFFFFF] shadow-xs transition hover:bg-[#A53024]"
              >
                <span>Grade Your Site Live</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/derby"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border-2 border-[#1F4E3D] bg-[#FAF6EE] px-6 py-3 font-display text-sm font-bold uppercase tracking-wider text-[#1F4E3D] transition hover:bg-[#1F4E3D] hover:text-[#FAF6EE]"
              >
                <Flame className="h-4 w-4 text-[#C63D2F]" />
                <span>{DERBY_NAME}</span>
              </Link>
              <Link
                href="/front-office"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-[#C9BCA3] bg-[#FFFFFF] px-5 py-3 font-display text-sm font-bold uppercase tracking-wider text-[#1C2421] transition hover:border-[#1F4E3D] hover:text-[#1F4E3D]"
              >
                <span>Scout Front Office</span>
              </Link>
            </div>
          </div>

          {/* Vintage Fenway Green Mechanical Summary Plate */}
          <div className="scoreboard-plate rounded-2xl border-2 border-[#C9A24B] p-6 text-[#FAF6EE]">
            <div className="flex items-center justify-between border-b border-[#FAF6EE]/20 pb-3">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#E2C374]">
                Series 1 Box Score
              </span>
              <span className="rounded bg-[#163A2D] px-2 py-0.5 font-mono text-[11px] font-bold text-[#FAF6EE] border border-[#C9A24B]/40">
                100% REAL BUILDS
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="scoreboard-digit rounded-lg border border-[#C9A24B]/30 p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#E2C374]">
                  Founding Cards
                </p>
                <p className="mt-1 font-display text-3xl font-black tabular-nums">
                  0{SERIES_1_CARDS.length}
                </p>
              </div>
              <div className="scoreboard-digit rounded-lg border border-[#C9A24B]/30 p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#E2C374]">
                  Avg Overall
                </p>
                <p className="mt-1 font-display text-3xl font-black text-[#E2C374] tabular-nums">
                  {avgOverall}
                </p>
              </div>
              <div className="scoreboard-digit rounded-lg border border-[#C9A24B]/30 p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#E2C374]">
                  Top SEO / GEO
                </p>
                <p className="mt-1 font-display text-3xl font-black tabular-nums">
                  100/100
                </p>
              </div>
              <div className="scoreboard-digit rounded-lg border border-[#C9A24B]/30 p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#E2C374]">
                  Combined Burn
                </p>
                <p className="mt-1 font-display text-3xl font-black tabular-nums">
                  &lt;${totalBurn + 15}
                </p>
              </div>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-[#FAF6EE]/85">
              Every card below is live-verified and clickable. Flip any card to
              inspect its 0–100 5-Tool grades, Locker Bag stack, and unfiltered
              AI Evaluator Bear Case.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Flippable 3D Trading Cards Row */}
      <section aria-labelledby="series-1-heading" className="space-y-5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#C63D2F]">
              Click Any Card to Flip &middot; Series 1 Founding Set
            </p>
            <h2
              id="series-1-heading"
              className="mt-1 font-serif text-3xl font-black text-[#1C2421]"
            >
              Series 1 Collector Trading Cards
            </h2>
          </div>
          <p className="font-mono text-xs text-[#4E5B55]">
            Front: Gold Grade Seal &middot; Back: 5-Tool Box Score &amp; Bear Case
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {SERIES_1_CARDS.map((card) => (
            <TradingCard3D key={card.slug} card={card} />
          ))}
        </div>
      </section>

      <div className="stitch-divider" />

      {/* Filterable & Sortable League Leaders Table */}
      <section aria-labelledby="league-leaders-heading" className="space-y-5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#1F4E3D]">
              Pennant Race Standings &middot; Sort by Any Tool
            </p>
            <h2
              id="league-leaders-heading"
              className="mt-1 font-serif text-3xl font-black text-[#1C2421]"
            >
              League Leaders Box Score
            </h2>
          </div>
          <Link
            href="/front-office"
            className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#1F4E3D] underline decoration-[#C9A24B] underline-offset-4 hover:text-[#C63D2F]"
          >
            Open Moneyball VC Filters &rarr;
          </Link>
        </div>

        <LeagueLeadersTable cards={SERIES_1_CARDS} />
      </section>

      {/* Ballpark Feature Strip */}
      <section
        aria-label="Explore Buntless Ballpark Arenas"
        className="grid gap-5 md:grid-cols-3"
      >
        <Link
          href="/derby"
          className="group rounded-2xl border-2 border-[#DED4C0] bg-[#FFFFFF] p-6 transition hover:border-[#1F4E3D]"
        >
          <Trophy className="h-7 w-7 text-[#C63D2F]" />
          <h2 className="mt-3 font-serif text-xl font-black text-[#1C2421] group-hover:text-[#1F4E3D]">
            The Slugfest Arena
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#4E5B55]">
            48-hour live production build sprints on the Pitch Clock. Zero slide
            decks — only live URLs, transparent burn, and permanent Rookie Cards.
          </p>
          <span className="mt-4 inline-flex font-mono text-xs font-bold uppercase tracking-wider text-[#1F4E3D]">
            View Derby #1 Rules &rarr;
          </span>
        </Link>

        <Link
          href="/gear"
          className="group rounded-2xl border-2 border-[#DED4C0] bg-[#FFFFFF] p-6 transition hover:border-[#1F4E3D]"
        >
          <Wrench className="h-7 w-7 text-[#1F4E3D]" />
          <h2 className="mt-3 font-serif text-xl font-black text-[#1C2421] group-hover:text-[#1F4E3D]">
            The Locker Room
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#4E5B55]">
            Dynamic dev-tool leaderboard computed straight from verified cards —
            see which frameworks, databases, and AI models post the highest Build
            Scores.
          </p>
          <span className="mt-4 inline-flex font-mono text-xs font-bold uppercase tracking-wider text-[#1F4E3D]">
            Inspect Stack Standings &rarr;
          </span>
        </Link>

        <Link
          href="/front-office"
          className="group rounded-2xl border-2 border-[#DED4C0] bg-[#FFFFFF] p-6 transition hover:border-[#1F4E3D]"
        >
          <Users className="h-7 w-7 text-[#9B7727]" />
          <h2 className="mt-3 font-serif text-xl font-black text-[#1C2421] group-hover:text-[#1F4E3D]">
            The Front Office
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#4E5B55]">
            Moneyball VC &amp; talent-hunter discovery index. Filter for Two-Way
            Builders, Solo Founders, Under $500 Burn, and 90+ Overall proof.
          </p>
          <span className="mt-4 inline-flex font-mono text-xs font-bold uppercase tracking-wider text-[#1F4E3D]">
            Launch Scout Filters &rarr;
          </span>
        </Link>
      </section>

      {/* Honesty Covenant Banner */}
      <section className="rounded-2xl border border-[#C9A24B] bg-[#F2EBDC] p-6 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-1 h-6 w-6 shrink-0 text-[#1F4E3D]" />
            <div>
              <h2 className="font-serif text-xl font-black text-[#1C2421]">
                The Sandlot Verification Covenant
              </h2>
              <p className="mt-1 max-w-2xl text-sm text-[#4E5B55]">
                Every web entry on Buntless is audited live through the 30-check
                Beebopaloola SEO &amp; GEO scanner, and every card publishes an
                honest Bear Case alongside its strengths.
              </p>
            </div>
          </div>
          <Link
            href="/submit"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-md bg-[#1F4E3D] px-5 py-2.5 font-display text-sm font-bold uppercase tracking-wider text-[#FAF6EE] hover:bg-[#163A2D]"
          >
            Preview Your Rookie Card
          </Link>
        </div>
      </section>
    </div>
  );
}
