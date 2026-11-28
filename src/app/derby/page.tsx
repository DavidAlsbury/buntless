import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Flame, Trophy } from "lucide-react";
import { CalledYourShotBracket } from "@/components/CalledYourShotBracket";
import { DerbyWaitlistForm } from "@/components/DerbyWaitlistForm";
import { JsonLd } from "@/components/JsonLd";
import { PitchClock } from "@/components/PitchClock";
import { DERBY_RULES, DERBY_SPONSOR_TIERS } from "@/lib/cards";
import { buildDerbyGraph } from "@/lib/schema";
import { canonicalUrl, DERBY_NAME, SEASON_LABEL } from "@/lib/site";

export const metadata: Metadata = {
  title: `${DERBY_NAME} — The Slugfest Arena`,
  description:
    "Compete in Derby #1: The 48-Hour Slugfest. Live Pitch Clock countdown, free play-money Called Your Shot Pick Em bracket, sprint rules, sponsor tiers, and waitlist.",
  alternates: {
    canonical: canonicalUrl("/derby"),
  },
};

export default function DerbyPage() {
  return (
    <div className="space-y-12">
      <JsonLd data={buildDerbyGraph()} />

      {/* Mechanical Green Arena Hero */}
      <section className="scoreboard-plate relative overflow-hidden rounded-3xl border-2 border-[#C9A24B] p-7 text-[#FAF6EE] shadow-md sm:p-10">
        <div className="grid gap-8 lg:grid-cols-[1.25fr_0.95fr] lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C9A24B] bg-[#163A2D] px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#E2C374]">
              <Flame className="h-3.5 w-3.5 text-[#C63D2F]" />
              <span>{SEASON_LABEL} &middot; Timed Build Arena</span>
            </div>
            <h1 className="mt-4 font-serif text-4xl font-black leading-tight text-[#FAF6EE] sm:text-5xl">
              {DERBY_NAME}
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#FAF6EE]/90">
              48 hours on the Pitch Clock. Ship a real production URL from
              scratch, disclose your full Locker Bag and cash burn, pass the live
              30-check Beebopaloola SEO &amp; GEO scan, and earn a permanent
              verified Rookie Card in The League.
            </p>
          </div>

          <div className="rounded-2xl border border-[#C9A24B]/60 bg-[#163A2D]/90 p-6 text-center">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#E2C374]">
              Opening Pitch Clock Countdown
            </p>
            <div className="mt-4 flex justify-center">
              <PitchClock variant="arena" />
            </div>
            <p className="mt-4 font-mono text-xs text-[#FAF6EE]/80">
              48-Hour Live Production Sprint &middot; Global Remote Ballpark
            </p>
          </div>
        </div>
      </section>

      {/* Free Play-Money Called Your Shot Pick Em Bracket */}
      <CalledYourShotBracket />

      {/* Derby #1 Sprint Rules */}
      <section aria-labelledby="derby-rules-heading" className="space-y-5">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#C63D2F]">
            Official Ground Rules
          </p>
          <h2
            id="derby-rules-heading"
            className="mt-1 font-serif text-3xl font-black text-[#1C2421]"
          >
            How the 48-Hour Slugfest Works
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {DERBY_RULES.map((rule) => (
            <article
              key={rule.number}
              className="rounded-2xl border border-[#DED4C0] bg-[#FFFFFF] p-5 shadow-xs"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-[#1F4E3D] font-mono text-sm font-bold text-[#E2C374]">
                {rule.number}
              </span>
              <h3 className="mt-3 font-serif text-lg font-black text-[#1C2421]">
                {rule.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4E5B55]">
                {rule.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <div className="stitch-divider" />

      {/* Sponsor Ballpark Tier Cards */}
      <section aria-labelledby="sponsor-tiers-heading" className="space-y-5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#1F4E3D]">
              Dev-Tool Ballpark Partnerships
            </p>
            <h2
              id="sponsor-tiers-heading"
              className="mt-1 font-serif text-3xl font-black text-[#1C2421]"
            >
              Sponsor Ballpark Tiers
            </h2>
          </div>
          <Link
            href="/sponsors"
            className="inline-flex min-h-[44px] items-center font-mono text-xs font-bold uppercase tracking-wider text-[#1F4E3D] underline decoration-[#C9A24B] underline-offset-4 hover:text-[#C63D2F]"
          >
            Explore All 5 Sponsor Packages on /sponsors &rarr;
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {DERBY_SPONSOR_TIERS.map((tier) => {
            const featured = tier.id === "scoreboard-title";
            return (
              <article
                key={tier.id}
                className={`flex flex-col justify-between rounded-2xl border-2 p-6 shadow-xs ${
                  featured
                    ? "border-[#C9A24B] bg-[#FAF6EE] ring-2 ring-[#C9A24B]/30"
                    : "border-[#DED4C0] bg-[#FFFFFF]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded bg-[#1F4E3D] px-2.5 py-1 font-mono text-[11px] font-bold uppercase text-[#E2C374]">
                      {tier.slotsAvailable} Slot
                      {tier.slotsAvailable > 1 ? "s" : ""} Open
                    </span>
                    <Trophy
                      className={`h-5 w-5 ${
                        featured ? "text-[#9B7727]" : "text-[#1F4E3D]"
                      }`}
                    />
                  </div>
                  <h3 className="mt-3 font-serif text-2xl font-black text-[#1C2421]">
                    {tier.name}
                  </h3>
                  <p className="mt-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#C63D2F]">
                    {tier.placement}
                  </p>
                  <p className="mt-3 font-display text-3xl font-black text-[#1F4E3D]">
                    {tier.priceLabel}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#4E5B55]">
                    {tier.tagline}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-[#DED4C0] pt-4">
                    {tier.perks.map((perk) => (
                      <li
                        key={perk}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[#1C2421]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1F4E3D]" />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/sponsors"
                  className={`mt-6 inline-flex min-h-[44px] items-center justify-center rounded-md px-4 py-2.5 font-display text-xs font-bold uppercase tracking-wider transition ${
                    featured
                      ? "bg-[#C63D2F] text-[#FFFFFF] hover:bg-[#A53024]"
                      : "border-2 border-[#1F4E3D] bg-[#FFFFFF] text-[#1F4E3D] hover:bg-[#1F4E3D] hover:text-[#FAF6EE]"
                  }`}
                >
                  Reserve {tier.name}
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      {/* Registration Waitlist Form */}
      <section id="derby-waitlist" className="mx-auto max-w-3xl">
        <DerbyWaitlistForm />
      </section>
    </div>
  );
}
