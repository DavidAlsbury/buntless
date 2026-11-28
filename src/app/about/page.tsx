import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { GUIDE_RUBRIC } from "@/lib/cards";
import { buildPageGraph } from "@/lib/schema";
import { canonicalUrl, STUDIO_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Buntless",
  description:
    "How Yellow Brick Foundry built Buntless to replace startup hype with verified 0-100 5-Tool Box Scores, honest Bear Cases, and 48-hour live build sprints.",
  alternates: {
    canonical: canonicalUrl("/about"),
  },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <JsonLd
        data={buildPageGraph({
          pathname: "/about",
          title: "About Buntless — Yellow Brick Foundry",
          description:
            "Mission, 5-Tool verification methodology, and editorial independence of the Buntless builder ranking league.",
        })}
      />

      <section className="rounded-2xl border-2 border-[#1F4E3D] bg-[#FFFFFF] p-6 sm:p-8">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#C63D2F]">
          League Charter &middot; {STUDIO_NAME}
        </p>
        <h1 className="mt-2 font-serif text-3xl font-black text-[#1C2421] sm:text-4xl">
          About Buntless
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#4E5B55]">
          Buntless is a vintage-ballpark verified startup and builder ranking
          league created by{" "}
          <strong className="text-[#1C2421]">{STUDIO_NAME}</strong>. Every
          product listed in The League earns a flippable collector trading card
          backed by verifiable production proof — live 30-check SEO &amp; GEO
          scans, test counts, headcount, hours, cash burn, and an unfiltered AI
          Evaluator Bear Case.
        </p>
        <p className="mt-3 text-base leading-relaxed text-[#4E5B55]">
          We start Series 1 with four honest, real products shipped by David
          Alsbury at Yellow Brick Foundry — zero fabricated startups, zero
          vanity badges, and zero pay-to-play rankings.
        </p>
      </section>

      <section className="rounded-2xl border border-[#DED4C0] bg-[#FFFFFF] p-6 sm:p-8">
        <h2 className="font-serif text-2xl font-black text-[#1C2421]">
          The 5-Tool Grading Standard
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {GUIDE_RUBRIC.map((item) => (
            <div
              key={item.tool}
              className="rounded-xl border border-[#DED4C0] bg-[#FAF6EE] p-4"
            >
              <p className="font-display text-base font-bold uppercase tracking-wider text-[#1F4E3D]">
                {item.tool} ({item.weight})
              </p>
              <p className="mt-1 text-sm text-[#1C2421]">{item.summary}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/submit"
            className="inline-flex min-h-[44px] items-center rounded-md bg-[#C63D2F] px-5 py-2.5 font-display text-xs font-bold uppercase tracking-wider text-[#FFFFFF]"
          >
            Submit Your Build
          </Link>
          <Link
            href="/contact"
            className="inline-flex min-h-[44px] items-center rounded-md border-2 border-[#1F4E3D] px-5 py-2.5 font-display text-xs font-bold uppercase tracking-wider text-[#1F4E3D]"
          >
            Contact Front Office
          </Link>
        </div>
      </section>
    </div>
  );
}
