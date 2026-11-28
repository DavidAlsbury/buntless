import type { Metadata } from "next";
import { FrontOfficeClient } from "@/components/FrontOfficeClient";
import { JsonLd } from "@/components/JsonLd";
import { SERIES_1_CARDS } from "@/lib/cards";
import { buildPageGraph } from "@/lib/schema";
import { canonicalUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "The Front Office — Moneyball VC & Talent Discovery",
  description:
    "Moneyball VC and talent-hunter discovery index on Buntless. Filter verified builds for Two-Way Builders, Solo Founders, Under $500 Burn, 90+ Overall, and Open to Seed or Acquisition.",
  alternates: {
    canonical: canonicalUrl("/front-office"),
  },
};

export default function FrontOfficePage() {
  return (
    <div className="space-y-8">
      <JsonLd
        data={buildPageGraph({
          pathname: "/front-office",
          title: "The Front Office — Moneyball VC & Talent Discovery | Buntless",
          description:
            "Filter verified Buntless builders by capital efficiency, solo output, 90+ Overall proof, and seed or acquisition openness.",
        })}
      />

      <section className="rounded-2xl border-2 border-[#1F4E3D] bg-[#FFFFFF] p-6 sm:p-8">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#C63D2F]">
          Scouting Department &middot; Capital-Efficiency Discovery
        </p>
        <h1 className="mt-2 font-serif text-3xl font-black text-[#1C2421] sm:text-4xl">
          The Front Office &mdash; Moneyball Talent Index
        </h1>
        <p className="mt-2.5 max-w-3xl text-base leading-relaxed text-[#4E5B55]">
          Skip pitch-deck theater. Filter verified Inaugural Season 2026
          builders by hard Box Score telemetry: Two-Way Builders who ship both
          engineering and distribution, Solo Founders operating under $500 total
          burn, 90+ Overall proof, and honest Bear Case disclosure.
        </p>
      </section>

      <FrontOfficeClient cards={SERIES_1_CARDS} />
    </div>
  );
}
