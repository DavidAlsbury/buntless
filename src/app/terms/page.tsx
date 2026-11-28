import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { buildPageGraph } from "@/lib/schema";
import { canonicalUrl, STUDIO_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Buntless League terms of use, independent evaluation standards, open baseball culture notice, and Derby #1 participation terms.",
  alternates: {
    canonical: canonicalUrl("/terms"),
  },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <JsonLd
        data={buildPageGraph({
          pathname: "/terms",
          title: "Terms of Use — Buntless",
          description:
            "Participation rules, independent grading standards, and intellectual property terms for Buntless.",
        })}
      />

      <article className="space-y-5 rounded-2xl border-2 border-[#1F4E3D] bg-[#FFFFFF] p-6 sm:p-8">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#1F4E3D]">
          Effective November 28, 2026 &middot; {STUDIO_NAME}
        </p>
        <h1 className="font-serif text-3xl font-black text-[#1C2421]">
          Terms of Use
        </h1>
        <p className="text-sm leading-relaxed text-[#4E5B55]">
          Buntless is an independent software builder ranking league operated by{" "}
          {STUDIO_NAME}. All 0–100 5-Tool Grades, Verified Box Scores, and AI
          Evaluator Bear Cases are published for informational and technical
          discovery purposes and do not constitute financial or investment
          advice.
        </p>
        <h2 className="font-serif text-xl font-bold text-[#1C2421]">
          Truthful Telemetry Submissions
        </h2>
        <p className="text-sm leading-relaxed text-[#4E5B55]">
          Builders submitting a project to the review queue or Derby #1 warrant
          that submitted live URLs, team headcount, build hours, and cash burn
          figures are accurate and authorized for public listing.
        </p>
        <h2 className="font-serif text-xl font-bold text-[#1C2421]">
          Independent Open Ballpark Terminology
        </h2>
        <p className="text-sm leading-relaxed text-[#4E5B55]">
          Buntless is an independent software platform using open sandlot and
          ballpark culture terminology and is not affiliated with or endorsed by
          any professional sports league.
        </p>
      </article>
    </div>
  );
}
