import type { Metadata } from "next";
import Link from "next/link";
import { Bot, Compass, Radar, UserCheck } from "lucide-react";
import { BirdDogNominationForm } from "@/components/BirdDogNominationForm";
import { JsonLd } from "@/components/JsonLd";
import { INITIAL_BIRD_DOG_STANDINGS } from "@/lib/cards";
import { buildPageGraph } from "@/lib/schema";
import { canonicalUrl, SEASON_LABEL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Buntless Bird Dogs — Sleeper Build Discovery Network",
  description:
    "Autonomous AI Bird Dogs draft Unclaimed Rookie Cards while Human Bird Dogs nominate sleeper builds and build a verified Bird Dog Hit Rate.",
  alternates: {
    canonical: canonicalUrl("/bird-dogs"),
  },
};

export default function BirdDogsPage() {
  return (
    <div className="space-y-12">
      <JsonLd
        data={buildPageGraph({
          pathname: "/bird-dogs",
          title: "Buntless Bird Dogs — Sleeper Build Discovery Network",
          description:
            "Autonomous AI Bird Dogs and Human Bird Dogs uncover sleeper software launches, draft Unclaimed Rookie Cards, and track verified Bird Dog Hit Rates.",
        })}
      />

      {/* Hero */}
      <section className="rounded-3xl border-2 border-[#1F4E3D] bg-[#FFFFFF] p-7 shadow-sm sm:p-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#C9A24B] bg-[#FAF6EE] px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#1F4E3D]">
          <Radar className="h-3.5 w-3.5 text-[#C63D2F]" />
          <span>{SEASON_LABEL} &middot; Talent Discovery Network</span>
        </div>
        <h1 className="mt-4 font-serif text-4xl font-black text-[#1C2421] sm:text-5xl">
          Buntless Bird Dogs
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#4E5B55] sm:text-lg">
          In classic baseball culture, Bird Dogs are the sharp eyes in small
          towns and sandlots who spot breakout talent before anyone else pays
          attention. On Buntless, both <strong>Autonomous AI Bird Dogs</strong>{" "}
          and <strong>Human Bird Dogs</strong> uncover high-signal sleeper
          builds, draft Unclaimed Rookie Cards, and earn a verified Bird Dog Hit
          Rate.
        </p>
      </section>

      {/* Two Bird Dog Tracks */}
      <section className="grid gap-6 md:grid-cols-2">
        <article className="rounded-2xl border-2 border-[#1F4E3D] bg-[#FFFFFF] p-6 shadow-xs">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1F4E3D] text-[#E2C374]">
              <Bot className="h-6 w-6" />
            </span>
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#C63D2F]">
                Always-On Indexing
              </p>
              <h2 className="font-serif text-2xl font-black text-[#1C2421]">
                Autonomous AI Bird Dogs
              </h2>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-[#4E5B55]">
            Coordinated by The GM Agent, Autonomous AI Bird Dogs watch live
            launches, GitHub releases, and fresh production URLs, run automated
            Beebopaloola 30-check SEO &amp; GEO scans, and draft{" "}
            <strong className="text-[#1C2421]">Unclaimed Rookie Cards</strong>{" "}
            ready for builders to claim with their real burn and Locker Bag
            telemetry.
          </p>
          <ul className="mt-4 space-y-2 border-t border-[#DED4C0] pt-4 font-mono text-xs text-[#1F4E3D]">
            <li>&bull; Spots live HTTP 200 launches &amp; native release tags</li>
            <li>&bull; Pre-computes 30-check Reach &amp; Stage baseline</li>
            <li>&bull; Publishes honest Unclaimed Rookie Card draft</li>
          </ul>
        </article>

        <article className="rounded-2xl border-2 border-[#C9A24B] bg-[#FAF6EE] p-6 shadow-xs">
          <div className="flex items-center gap-3">
            <span className="gold-foil-seal flex h-11 w-11 items-center justify-center rounded-xl text-[#1C2421]">
              <UserCheck className="h-6 w-6" />
            </span>
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#1F4E3D]">
                Community Track Record
              </p>
              <h2 className="font-serif text-2xl font-black text-[#1C2421]">
                Human Bird Dogs
              </h2>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-[#4E5B55]">
            Founders, operators, and indie builders nominate underrated sleeper
            products before the crowd notices. Every nomination that passes
            Umpire verification at 85+ Overall or promotes to Double-A+ lifts
            your public{" "}
            <strong className="text-[#1C2421]">Bird Dog Hit Rate</strong> on the
            League leaderboard.
          </p>
          <ul className="mt-4 space-y-2 border-t border-[#DED4C0] pt-4 font-mono text-xs text-[#1F4E3D]">
            <li>&bull; Nominate live sleeper builds with one public URL</li>
            <li>&bull; Earn permanent Bird Dog credit on the minted Card</li>
            <li>&bull; Top Hit Rate Bird Dogs receive Owner&apos;s Box invitations</li>
          </ul>
        </article>
      </section>

      {/* Nominate a Build Form + Bird Dog Standings */}
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <BirdDogNominationForm />

        <section className="rounded-2xl border-2 border-[#1F4E3D] bg-[#FFFFFF] p-6 shadow-sm">
          <div className="flex items-center justify-between gap-2 border-b border-[#DED4C0] pb-4">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#1F4E3D]">
                Verified Hit Rate Leaderboard
              </p>
              <h2 className="mt-1 font-serif text-2xl font-black text-[#1C2421]">
                Bird Dog Standings
              </h2>
            </div>
            <Compass className="h-6 w-6 text-[#C9A24B]" />
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[420px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b-2 border-[#1F4E3D] bg-[#FAF6EE] font-mono text-[11px] uppercase tracking-wider text-[#1F4E3D]">
                  <th className="px-3 py-2.5">Bird Dog</th>
                  <th className="px-3 py-2.5 text-right">Noms</th>
                  <th className="px-3 py-2.5 text-right">Hit Rate</th>
                  <th className="px-3 py-2.5">Notable Find</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DED4C0]">
                {INITIAL_BIRD_DOG_STANDINGS.map((row) => (
                  <tr key={row.handle} className="hover:bg-[#FAF6EE]">
                    <td className="px-3 py-3">
                      <p className="font-serif font-bold text-[#1C2421]">
                        {row.name}
                      </p>
                      <p className="font-mono text-[11px] text-[#6C7872]">
                        {row.handle} &middot; {row.type}
                      </p>
                    </td>
                    <td className="px-3 py-3 text-right font-mono font-bold text-[#1C2421] tabular-nums">
                      {row.verifiedHits}/{row.nominations}
                    </td>
                    <td className="px-3 py-3 text-right">
                      <span className="rounded bg-[#1F4E3D] px-2 py-0.5 font-mono text-xs font-bold text-[#E2C374] tabular-nums">
                        {row.hitRatePct}%
                      </span>
                    </td>
                    <td className="px-3 py-3">
                      <Link
                        href={`/cards/${row.notableSlug}`}
                        className="font-mono text-xs font-bold text-[#1F4E3D] underline decoration-[#C9A24B] underline-offset-2 hover:text-[#C63D2F]"
                      >
                        {row.notableFind}
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-4 rounded-lg border border-[#DED4C0] bg-[#FAF6EE] p-3 text-xs leading-relaxed text-[#4E5B55]">
            Day-one Inaugural Season 2026 standings reflect only verified Series
            1 cards — zero fabricated Bird Dog records. Submit your first
            sleeper nomination to enter the table.
          </p>
        </section>
      </div>
    </div>
  );
}
