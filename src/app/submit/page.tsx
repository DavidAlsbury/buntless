import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { SubmitGraderClient } from "@/components/SubmitGraderClient";
import { buildPageGraph } from "@/lib/schema";
import { canonicalUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Live Grader & Submit a Build",
  description:
    "Run a live 30-check SEO & GEO scan via Beebopaloola, preview your 0-100 5-Tool Buntless Rookie Card instantly, and submit your build to the review queue.",
  alternates: {
    canonical: canonicalUrl("/submit"),
  },
};

export default function SubmitPage() {
  return (
    <div className="space-y-8">
      <JsonLd
        data={buildPageGraph({
          pathname: "/submit",
          title: "Live Grader & Submit a Build — Buntless",
          description:
            "Grade any live URL against Beebopaloola's 30-check SEO & GEO engine and preview an instant Buntless Rookie Card before submitting to the Front Office review queue.",
        })}
      />

      <section className="rounded-2xl border-2 border-[#1F4E3D] bg-[#FFFFFF] p-6 sm:p-8">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#C63D2F]">
          The Sandlot Intake &middot; Powered by Beebopaloola 30-Check API
        </p>
        <h1 className="mt-2 font-serif text-3xl font-black text-[#1C2421] sm:text-4xl">
          Live Grader &amp; Submit a Build
        </h1>
        <p className="mt-2.5 max-w-3xl text-base leading-relaxed text-[#4E5B55]">
          Enter your live production URL, Locker Bag stack, team size, hours, and
          cash burn. Our server-side grader calls{" "}
          <span className="font-mono text-sm text-[#1F4E3D]">
            beebopaloola.com/api/public/rate-site
          </span>{" "}
          to compute real 30-check SEO &amp; GEO telemetry and print an instant
          flippable Rookie Card preview.
        </p>
      </section>

      <SubmitGraderClient />
    </div>
  );
}
