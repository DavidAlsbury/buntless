import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { LockerRoomClient } from "@/components/LockerRoomClient";
import { SERIES_1_CARDS } from "@/lib/cards";
import { buildGearGraph } from "@/lib/schema";
import { computeLockerRoomStats } from "@/lib/scoring";
import { canonicalUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "The Locker Room — Dev-Tool & Stack Leaderboard",
  description:
    "Dynamic League-wide dev-tool leaderboard computed from all verified Buntless cards, showing which frameworks, databases, and AI tools post the highest Build Scores.",
  alternates: {
    canonical: canonicalUrl("/gear"),
  },
};

export default async function GearPage({
  searchParams,
}: {
  searchParams: Promise<{ tool?: string }>;
}) {
  const params = await searchParams;
  const stats = computeLockerRoomStats(SERIES_1_CARDS);
  const topTool = stats[0];

  return (
    <div className="space-y-8">
      <JsonLd data={buildGearGraph()} />

      <section className="rounded-2xl border-2 border-[#1F4E3D] bg-[#FFFFFF] p-6 sm:p-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#C63D2F]">
              Computed Live From All Verified Cards
            </p>
            <h1 className="mt-2 font-serif text-3xl font-black text-[#1C2421] sm:text-4xl">
              The Locker Room &mdash; Dev-Tool Leaderboard
            </h1>
            <p className="mt-2.5 max-w-2xl text-base leading-relaxed text-[#4E5B55]">
              Every tool disclosed in a verified card&apos;s Locker Bag is rolled
              up dynamically to reveal which frameworks, databases, AI models,
              and native Apple SDKs are putting up the highest Build Scores and
              capital efficiency.
            </p>
          </div>

          {topTool && (
            <div className="rounded-xl border-2 border-[#C9A24B] bg-[#FAF6EE] px-5 py-3.5 text-left lg:text-right">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#9B7727]">
                Series 1 Batting Leader
              </p>
              <p className="font-serif text-xl font-black text-[#1C2421]">
                {topTool.tool}
              </p>
              <p className="font-mono text-xs font-bold text-[#1F4E3D]">
                Avg Build Score {topTool.avgOverall} &middot; {topTool.cardCount}{" "}
                card{topTool.cardCount > 1 ? "s" : ""}
              </p>
            </div>
          )}
        </div>
      </section>

      <LockerRoomClient stats={stats} initialToolSlug={params.tool} />
    </div>
  );
}
